(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. SEMIOLOGIA PSÍQUICA & EXAME DO ESTADO MENTAL (20 Q: 7F, 7M, 6D)
  // =========================================================================
  add("pat-teoria-semiologia", [
    {
      id: "pat-teoria-semiologia-e01",
      difficulty: "facil",
      question: "Na semiologia da consciência descrita por Paulo Dalgalarrondo, qual sequência ordena corretamente os níveis de rebaixamento quantitativo do menos grave ao mais profundo?",
      options: [
        "Obnubilação (turvação), sopor (estupor orgânico) e coma profundo.",
        "Estado crepuscular, lucidez preservada, estado segundo e estupor.",
        "Coma superficial, obnubilação, sonambulismo e hipervigilância plena.",
        "Sopor leve, amnésia lacunar, estado de transe e turvação afetiva."
      ],
      correctIndex: 0,
      explanation: "Segundo Dalgalarrondo, as alterações quantitativas do nível de consciência evoluem num contínuo de rebaixamento da lucidez normal para obnubilação (lentificação e turvação), sopor (despertar apenas mediante estímulo intenso) e coma (ausência de resposta consciente). Estado crepuscular e transe correspondem a alterações qualitativas do campo da consciência."
    },
    {
      id: "pat-teoria-semiologia-e02",
      difficulty: "facil",
      question: "Ao observar nuvens no céu e enxergar espontaneamente a figura de um rosto humano, sabendo perfeitamente tratar-se apenas de vapor d'água, que fenômeno sensoperceptivo fisiológico ocorre?",
      options: [
        "Alucinação visual verdadeira sem objeto externo.",
        "Pareidolia, imagem criada sobre estímulo ambíguo com crítica íntegra.",
        "Pseudoalucinação projetada no espaço imaginário interno.",
        "Percepção delirante primária com ruptura do juízo de realidade."
      ],
      correctIndex: 1,
      explanation: "Na semiologia da sensopercepção (Dalgalarrondo), a pareidolia é uma experiência voluntária ou semivoluntária na qual o sujeito projeta imagens reconhecíveis sobre estímulos reais imprecisos (nuvens, manchas, chamas), mantendo plena crítica de que são criações da imaginação. Difere da ilusão patológica e da alucinação."
    },
    {
      id: "pat-teoria-semiologia-e03",
      difficulty: "facil",
      question: "Qual distinção técnica separa a amnésia anterógrada da amnésia retrógrada na avaliação semiológica da memória?",
      options: [
        "A anterógrada restringe-se à infância remota; a retrógrada envolve exclusivamente falhas na atenção imediata.",
        "A anterógrada é sempre de origem psicogênica; a retrógrada decorre unicamente de intoxicação alcoólica aguda.",
        "A anterógrada impede fixar novas memórias após o evento; a retrógrada apaga lembranças anteriores ao evento.",
        "A anterógrada substitui lacunas por histórias inventadas; a retrógrada causa sensação de familiaridade indevida."
      ],
      correctIndex: 2,
      explanation: "Conforme Dalgalarrondo, a amnésia anterógrada compromete a consolidação e fixação de informações novas ocorridas depois do trauma ou lesão, enquanto a amnésia retrógrada prejudica a evocação de eventos prévios ao insulto. A quarta opção remete à confabulação e ao fenômeno déjà vu."
    },
    {
      id: "pat-teoria-semiologia-e04",
      difficulty: "facil",
      question: "Durante o Exame do Estado Mental, como se distingue semiologicamente o 'taquipsiquismo' do 'bradipsiquismo' no curso do pensamento?",
      options: [
        "Taquipsiquismo indica perda da lógica associativa; bradipsiquismo indica repetição estereotipada de palavras.",
        "Taquipsiquismo refere-se ao aumento do volume da voz; bradipsiquismo refere-se à ausência total de fala.",
        "Taquipsiquismo é a criação de palavras inéditas; bradipsiquismo é a inserção excessiva de detalhes acessórios.",
        "Taquipsiquismo é a aceleração do ritmo ideativo; bradipsiquismo é a lentificação acentuada do fluxo mental."
      ],
      correctIndex: 3,
      explanation: "Na semiologia do pensamento de Dalgalarrondo, o curso refere-se à velocidade e ao ritmo com que as ideias fluem: taquipsiquismo designa aceleração marcante (comum na mania e ansiedade intensa) e bradipsiquismo designa lentificação (típica da depressão grave, hipotireoidismo e quadros confusionais)."
    },
    {
      id: "pat-teoria-semiologia-e05",
      difficulty: "facil",
      question: "Na semiologia da afetividade sistematizada por Dalgalarrondo, o que caracteriza clinicamente a 'disforia'?",
      options: [
        "Um estado de humor tonalizado por desconforto, irritabilidade, amargura e desgosto difuso.",
        "Um estado de serenidade afetiva equilibrada compatível com a linha basal saudável do sujeito.",
        "Um sentimento súbito de êxtase místico e bem-estar grandioso incompatível com o contexto atual.",
        "A incapacidade completa de reconhecer expressões faciais emocionais em pessoas desconhecidas."
      ],
      correctIndex: 0,
      explanation: "Dalgalarrondo define disforia como um humor de tonalidade desagradável, irritável, tensa e mal-humorada, frequente em estados mistos, depressões agitadas, abstinência e crises de estresse. A segunda opção define eutimia, e a terceira remete à elação ou hipertimia expansiva."
    },
    {
      id: "pat-teoria-semiologia-e06",
      difficulty: "facil",
      question: "Um paciente repete mecanicamente, como um eco, as últimas palavras ou frases ditas pelo entrevistador sem intenção irônica nem finalidade comunicativa. Que alteração da linguagem está presente?",
      options: [
        "Mussitação murmurada e ininteligível.",
        "Ecolalia por repetição automática da fala alheia.",
        "Logorreia com produção verbal incessante.",
        "Parafasia semântica com troca de vocábulos."
      ],
      correctIndex: 1,
      explanation: "Na semiologia da linguagem (Dalgalarrondo), a ecolalia é a repetição automática e sem propósito comunicativo de palavras ou frases pronunciadas por terceiros, observada na catatonia, esquizofrenia, autismo e síndromes frontais. Seu equivalente motor na psicomotricidade denomina-se ecopraxia."
    },
    {
      id: "pat-teoria-semiologia-e07",
      difficulty: "facil",
      question: "Na avaliação da psicomotricidade, qual critério distingue um 'ato impulsivo' de um 'ato compulsivo' segundo a semiologia psicopatológica clássica?",
      options: [
        "O ato impulsivo é sempre precedido de longa luta interna; o ato compulsivo ocorre sem qualquer desconforto prévio.",
        "O ato impulsivo restringe-se à fala acelerada; o ato compulsivo limita-se exclusivamente a tiques faciais breves.",
        "O ato impulsivo irrompe sem deliberação prévia com baixa reflexão; o compulsivo surge após tensão e tentativa de resistir.",
        "O ato impulsivo alivia obsessões egodistônicas; o ato compulsivo busca gratificação imediata sem planejamento."
      ],
      correctIndex: 2,
      explanation: "Dalgalarrondo diferencia o ato impulsivo — súbito, pouco refletido, frequentemente voltado à descarga imediata ou gratificação — do ato compulsivo, que é sentido como imposição angustiante frente à qual o sujeito tenta resistir, executando-o para neutralizar mal-estar ou evitar dano temido."
    },
    {
      id: "pat-teoria-semiologia-e08",
      difficulty: "medio",
      question: "Na semiologia da atenção, qual distinção conceitual separa a 'distração' (ex.: do estudioso concentrado) da 'distraibilidade' clínica?",
      options: [
        "A distração decorre sempre de lesão frontal; a distraibilidade constitui variação normal sem impacto funcional.",
        "A distração indica hipervigilância extrema; a distraibilidade indica concentração rígida imune a ruídos externos.",
        "A distração ocorre apenas no delirium agudo; a distraibilidade restringe-se exclusivamente a quadros demenciais.",
        "A distração revela hipertenacidade num único foco ignorando o entorno; a distraibilidade revela instabilidade do foco."
      ],
      correctIndex: 3,
      explanation: "Dalgalarrondo adverte que 'distração' não equivale a 'distraibilidade': o sujeito distraído (como o cientista absorvido) tem tenacidade altíssima voltada a um objeto e hipovigilância ao redor, enquanto na distraibilidade (TDAH, mania) a atenção é instável e desliza incessantemente entre estímulos."
    },
    {
      id: "pat-teoria-semiologia-e09",
      difficulty: "medio",
      question: "Ao adormecer ou logo ao despertar, uma pessoa saudável ouve brevemente seu nome ser chamado com nitidez sensorial, sem outros sintomas psicóticos nem prejuízo diurno. Como a semiologia classifica esses fenômenos?",
      options: [
        "Alucinações hipnagógicas (ao adormecer) e hipnopômpicas (ao despertar), frequentemente fisiológicas.",
        "Alucinações extracampinas patognomônicas de esquizofrenia de início precoce.",
        "Pseudoalucinações auditivas crônicas indicativas de transtorno delirante estruturado.",
        "Alucinoses orgânicas persistentes secundárias à privação sensorial prolongada."
      ],
      correctIndex: 0,
      explanation: "As alucinações hipnagógicas (transição vigília-sono) e hipnopômpicas (transição sono-vigília) ocorrem com frequência na população geral e na narcolepsia, não indicando psicose primária quando isoladas (Dalgalarrondo). O examinador deve sempre investigar a relação temporal com o ciclo sono-vigília."
    },
    {
      id: "pat-teoria-semiologia-e10",
      difficulty: "medio",
      question: "Um paciente afirma ouvir vozes vindas de um apartamento situado a três quilômetros de distância e sentir que seus intestinos estão sendo torcidos por raios invisíveis. Quais modalidades alucinatórias ilustram, respectivamente, essas duas vivências?",
      options: [
        "Alucinação visual elementar e ilusão pareidólica somática.",
        "Alucinação extracampina e alucinação cenestésica visceral.",
        "Alucinose auditiva crítica e sinestesia tátil fisiológica.",
        "Alucinação funcional reflexa e cinestesia muscular voluntária."
      ],
      correctIndex: 1,
      explanation: "Na semiologia de Dalgalarrondo, alucinações extracampinas ocorrem fora do alcance fisiológico possível do órgão sensorial (como ouvir ou ver a quilômetros ou atrás da cabeça), enquanto alucinações cenestésicas envolvem sensações corporais internas anômalas (órgãos queimando, torcendo ou petrificando)."
    },
    {
      id: "pat-teoria-semiologia-e11",
      difficulty: "medio",
      question: "Segundo a Lei de Ribot na semiologia da memória, qual padrão de deterioração mnêmica costuma ser observado em processos demenciais progressivos como a Doença de Alzheimer?",
      options: [
        "Perdem-se primeiro as memórias emocionais da infância e preservam-se intactos os fatos ocorridos minutos antes.",
        "A memória semântica verbal desaparece de modo súbito antes de qualquer falha na memória episódica recente.",
        "Perdem-se primeiro as memórias mais recentes e complexas, preservando-se por mais tempo as antigas e consolidadas.",
        "Todas as memórias biográficas apagam-se de forma uniforme e simultânea em menos de vinte e quatro horas."
      ],
      correctIndex: 2,
      explanation: "A Lei de Ribot (ou lei da regressão mnêmica), citada por Dalgalarrondo, estabelece que a dissolução da memória tende a caminhar do mais recente para o mais antigo, do menos organizado para o mais consolidado e do menos afetivo para o mais emocionalmente enraizado."
    },
    {
      id: "pat-teoria-semiologia-e12",
      difficulty: "medio",
      question: "Na semiologia das alterações da linguagem no Exame do Estado Mental, como se diferenciam a 'afasia de Broca' e a 'afasia de Wernicke'?",
      options: [
        "Na afasia de Broca há fala fluente e vazia com compreensão gravemente prejudicada; na de Wernicke a fala é não fluente.",
        "Ambas resultam de bloqueio emocional dissociativo sem correlação anatômica com o hemisfério cerebral dominante.",
        "Na afasia de Broca o sujeito cria neologismos delirantes com consciência plena; na de Wernicke há mutismo eletivo.",
        "Na afasia de Broca a fala é não fluente e laboriosa com compreensão relativamente preservada; na de Wernicke é fluente mas sem sentido."
      ],
      correctIndex: 3,
      explanation: "A afasia de Broca (expressiva, lesão frontal inferior dominante) cursa com discurso lento, agramático e esforço articulatório, preservando razoavelmente a compreensão. Já a afasia de Wernicke (receptiva, área temporal posterior) apresenta fala fluente com parafasias/jargão e grave prejuízo da compreensão."
    },
    {
      id: "pat-teoria-semiologia-e13",
      difficulty: "medio",
      question: "Um paciente em crise psicótica cria a palavra inédita 'telecraniometria' para nomear um suposto aparelho invisível que extrai suas memórias. Como a semiologia da linguagem e do pensamento classifica esse achado?",
      options: [
        "Neologismo patológico, condensando significados idiossincráticos e privados.",
        "Perseveração silábica secundária a rigidez motora extrapiramidal.",
        "Parafasia fonêmica por substituição acidental de uma consoante.",
        "Glossolalia ritualística compartilhada por uma comunidade religiosa."
      ],
      correctIndex: 0,
      explanation: "Dalgalarrondo define neologismo como a criação de vocábulo novo ou atribuição de sentido inteiramente privado a palavra existente, frequente na esquizofrenia. Difere da parafasia fonêmica (troca involuntária de fonemas em afasias) e da glossolalia culturalmente compartilhada."
    },
    {
      id: "pat-teoria-semiologia-e14",
      difficulty: "medio",
      question: "No Exame do Estado Mental, qual diferença semiológica distingue o 'negativismo passivo' do 'negativismo ativo' na avaliação da volição e psicomotricidade?",
      options: [
        "No passivo o paciente recusa apenas alimentos sólidos; no ativo ele repete os gestos exatos do examinador.",
        "No passivo há resistência omissiva sem cumprir solicitações; no ativo o paciente executa exatamente o oposto do pedido.",
        "No passivo há pessimismo verbal frente ao futuro; no ativo há agitação agressiva voltada contra objetos da sala.",
        "No passivo o corpo permanece moldável em qualquer posição; no ativo ocorre paralisia flácida dos membros."
      ],
      correctIndex: 1,
      explanation: "Na semiologia de Dalgalarrondo, o negativismo (clássico da catatonia) é a oposição involuntária a solicitações: no passivo o paciente simplesmente não atende (fecha os olhos, cala-se, permanece imóvel), enquanto no ativo faz o movimento contrário ao pedido (afasta a mão quando solicitada a estendê-la)."
    },
    {
      id: "pat-teoria-semiologia-e15",
      difficulty: "dificil",
      question: "Na semiologia qualitativa da consciência (Dalgalarrondo; Jaspers), o que caracteriza o 'estado crepuscular' observado em epilepsias do lobo temporal e estados dissociativos agudos?",
      options: [
        "Rebaixamento profundo e uniforme do alerta com imobilidade absoluta e ausência total de atos motores organizados.",
        "Elevação artificial da lucidez com ampliação da acuidade sensorial provocada por estimulantes adrenérgicos.",
        "Estreitamento transitório do campo da consciência que preserva atos motores automáticos, seguido de amnésia parcial ou total.",
        "Flutuação diurna exclusiva da atenção mantida em vigília plena sem qualquer repercussão sobre a memória posterior."
      ],
      correctIndex: 2,
      explanation: "O estado crepuscular é uma alteração qualitativa marcada pelo estreitamento ('afunilamento') do campo da consciência: o indivíduo pode executar ações motoras relativamente coordenadas e complexas de modo automático ou crepuscular, frequentemente seguidas por amnésia lacunar do episódio."
    },
    {
      id: "pat-teoria-semiologia-e16",
      difficulty: "dificil",
      question: "Ao olhar um semáforo mudar de verde para amarelo — percepção real e nítida —, um paciente conclui imediatamente, com certeza inabalável e sem elo lógico, que aquilo revela que o exército o escolheu para governar o planeta. Segundo Kurt Schneider e Karl Jaspers, esse fenômeno é:",
      options: [
        "Ilusão visual afetiva com deformação do estímulo físico luminoso.",
        "Ideia prevalente compreensível derivada de frustração política recente.",
        "Intuição delirante pura desvinculada de qualquer estímulo sensorial externo.",
        "Percepção delirante: atribuição súbita de significado anormal e autorreferente a percepção real."
      ],
      correctIndex: 3,
      explanation: "Para Jaspers e Schneider, a percepção delirante articula dois elos: uma percepção sensorial íntegra de um objeto real (o semáforo amarelo) recebe imediatamente uma significação delirante autorreferente e incompreensível. Difere da ilusão (que deforma o estímulo) e da intuição delirante (que dispensa percepção externa)."
    },
    {
      id: "pat-teoria-semiologia-e17",
      difficulty: "dificil",
      question: "Um paciente afirma convictamente que sua esposa foi substituída por uma sósia idêntica enviada por espiões; outro acredita que o enfermeiro, o motorista de ônibus e o vizinho são na verdade a mesma pessoa disfarçada. Quais síndromes delirantes de falsa identificação correspondem a esses dois casos?",
      options: [
        "Síndrome de Capgras (impostor idêntico) e Síndrome de Frégoli (mesma pessoa sob disfarces distintos).",
        "Síndrome de Cotard (negação orgânica) e Síndrome de Clérambault (delírio erotomaníaco).",
        "Síndrome de Frégoli (impostor idêntico) e Síndrome de Capgras (mesma pessoa sob disfarces distintos).",
        "Síndrome de Korsakoff (confabulação mnêmica) e Síndrome de Ganser (respostas aproximadas)."
      ],
      correctIndex: 0,
      explanation: "Nas síndromes delirantes de falsa identificação (Dalgalarrondo), a Síndrome de Capgras envolve a convicção de que pessoas íntimas foram substituídas por duplos impostores (hipoidentificação afetiva), enquanto a Síndrome de Frégoli envolve acreditar que estranhos diferentes são um mesmo perseguidor disfarçado (hiperidentificação)."
    },
    {
      id: "pat-teoria-semiologia-e18",
      difficulty: "dificil",
      question: "Karl Jaspers sistematizou quatro caracteres formais da consciência do Eu (atividade, unidade, identidade e oposição/limites). Qual alteração semiológica ilustra especificamente a ruptura da 'consciência de atividade do Eu'?",
      options: [
        "Duvidar se a própria fotografia da infância pertence realmente à mesma pessoa atual.",
        "Vivenciar os próprios pensamentos, gestos ou emoções como fabricados ou comandados por força externa.",
        "Sentir que a sala de entrevista subitamente parece bidimensional e distante como cenário teatral.",
        "Esquecer temporariamente o próprio nome e endereço após um choque emocional intenso."
      ],
      correctIndex: 1,
      explanation: "Para Jaspers, a consciência de atividade garante o senso de agência ('sou eu quem pensa e age'); sua ruptura origina vivências de passividade/influência (inserção do pensamento, atos impostos). A primeira opção remete à identidade do Eu no tempo, e a terceira à desrealização."
    },
    {
      id: "pat-teoria-semiologia-e19",
      difficulty: "dificil",
      question: "Na semiologia das paramnésias descrita por Paulo Dalgalarrondo, o que diferencia a 'criptomnésia' da 'ecmnésia'?",
      options: [
        "A criptomnésia é perda total da memória verbal; a ecmnésia é invenção voluntária de fatos para ganho legal.",
        "A criptomnésia ocorre apenas na infância escolar; a ecmnésia limita-se a episódios de estresse pós-traumático.",
        "Na criptomnésia uma lembrança antiga surge como ideia inédita; na ecmnésia o passado é revivido intensamente como presente.",
        "Na criptomnésia um local inédito parece familiar; na ecmnésia um rosto conhecido parece completamente estranho."
      ],
      correctIndex: 2,
      explanation: "Dalgalarrondo define criptomnésia como o retorno de uma memória real sem o reconhecimento de sua origem mnêmica (levando ao 'plágio involuntário'), e ecmnésia como a revivescência panorâmica e alucinatória de cenas passadas vividas como se fossem o momento atual. A quarta opção define déjà vu e jamais vu."
    },
    {
      id: "pat-teoria-semiologia-e20",
      difficulty: "dificil",
      question: "Na semiologia do juízo crítico (insight), por que autores contemporâneos diferenciam a 'falta de insight clínica (anosognosia neurocognitiva)' da 'negação psicológica defensiva'?",
      options: [
        "Porque ambas possuem exatamente o mesmo mecanismo psicodinâmico e cedem igualmente à confrontação verbal direta.",
        "Porque a anosognosia ocorre apenas em transtornos de ansiedade leve, enquanto a negação é exclusiva de lesões parietais.",
        "Porque a presença de falta de insight impede eticamente a construção de qualquer aliança terapêutica em psicologia.",
        "Porque a anosognosia envolve déficit neurocognitivo de automonitoramento, enquanto a negação protege contra dor e estigma."
      ],
      correctIndex: 3,
      explanation: "Avaliar o insight no Exame do Estado Mental exige multidimensionalidade (reconhecer sintomas, atribuí-los ao adoecimento e aceitar cuidado): déficits neurocognitivos de automonitoramento (anosognosia, comuns na psicose e demências) diferem da negação defensiva contra estigma e medo, exigindo abordagem empática colaborativa em vez de embate."
    }
  ]);

  // =========================================================================
  // 2. DSM-5-TR, CID-11, NORMALIDADE & FENOMENOLOGIA (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-teoria-sistemas", [
    {
      id: "pat-teoria-sistemas-e01",
      difficulty: "facil",
      question: "Qual médico alemão estruturou no final do século XIX o método nosológico longitudinal, diferenciando 'demência precoce' e 'psicose maníaco-depressiva' pelo curso e desfecho?",
      options: [
        "Emil Kraepelin, marco fundador da nosologia psiquiátrica moderna.",
        "Philippe Pinel, reformador do tratamento moral nos asilos franceses.",
        "Kurt Schneider, formulador dos sintomas de primeira ordem na psicose.",
        "Georges Canguilhem, filósofo da normatividade vital biológica."
      ],
      correctIndex: 0,
      explanation: "Emil Kraepelin superou classificações puramente transversais ao acompanhar centenas de pacientes ao longo dos anos, separando a demência precoce (futura esquizofrenia) da psicose maníaco-depressiva (espectro bipolar/afetivo) com base no curso evolutivo e prognóstico."
    },
    {
      id: "pat-teoria-sistemas-e02",
      difficulty: "facil",
      question: "Qual importante modificação estrutural foi introduzida no DSM-5 (e mantida no DSM-5-TR) em relação ao formato diagnóstico do DSM-IV-TR?",
      options: [
        "A ampliação do sistema multiaxial de cinco para sete eixos diagnósticos obrigatórios.",
        "A abolição do sistema multiaxial, integrando transtornos mentais, condições médicas e fatores contextuais.",
        "A substituição completa de todos os critérios descritivos por escores de neuroimagem funcional.",
        "A retirada definitiva dos capítulos de transtornos do neurodesenvolvimento e do sono."
      ],
      correctIndex: 1,
      explanation: "O DSM-5 (2013) e o DSM-5-TR (2022) abandonaram o antigo sistema de cinco eixos (Eixo I–V) para aproximar-se da CID e eliminar a falsa cisão entre transtornos 'clínicos' e de 'personalidade' ou médicos, passando a listar diagnósticos com códigos contextuais (Z) e avaliação de incapacidade (WHODAS)."
    },
    {
      id: "pat-teoria-sistemas-e03",
      difficulty: "facil",
      question: "Em psicometria e nosologia psiquiátrica, qual distinção básica separa 'confiabilidade' de 'validade' de uma categoria diagnóstica?",
      options: [
        "Confiabilidade indica se o transtorno tem causa biológica; validade indica se dois clínicos concordam no código.",
        "Confiabilidade mede a eficácia da psicoterapia; validade mede o número de sintomas listados no critério A.",
        "Confiabilidade mede a concordância consistente entre avaliadores; validade mede se o construto corresponde à realidade clínica.",
        "Confiabilidade aplica-se apenas a escalas dimensionais; validade aplica-se exclusivamente a sistemas categóricos."
      ],
      correctIndex: 2,
      explanation: "A confiabilidade entre avaliadores (frequentemente estimada pelo coeficiente kappa) verifica se diferentes clínicos chegam ao mesmo diagnóstico diante do mesmo caso, enquanto a validade (Robins & Guze; Kendler) avalia se a categoria delimita um fenômeno real com curso, resposta e mecanismos coerentes."
    },
    {
      id: "pat-teoria-sistemas-e04",
      difficulty: "facil",
      question: "Entre os critérios de normalidade sintetizados por Paulo Dalgalarrondo, qual limitação central recai sobre o critério de 'normalidade como ausência de doença'?",
      options: [
        "Confundir saúde com a média aritmética populacional observada em escalas psicométricas.",
        "Exigir obrigatoriamente que o paciente se declare plenamente feliz em todas as áreas da vida.",
        "Desconsiderar qualquer sinal somático ou neurológico durante o exame clínico inicial.",
        "Definir a saúde apenas pela negativa (o que não é), sem esclarecer positivamente o que constitui saúde."
      ],
      correctIndex: 3,
      explanation: "Dalgalarrondo observa que definir normalidade simplesmente como 'ausência de sintomas ou doença' é tautológico e redutor: não explica o que caracteriza o funcionamento saudável nem captura estados intermediários de vulnerabilidade ou sofrimento existencial sem nosologia definida."
    },
    {
      id: "pat-teoria-sistemas-e05",
      difficulty: "facil",
      question: "A definição clássica de saúde da Organização Mundial da Saúde ('completo bem-estar físico, mental e social') costuma ser criticada na psicopatologia (Dalgalarrondo; Canguilhem) sobretudo por:",
      options: [
        "Aproximar-se de um critério utópico de perfeição estática, incompatível com as frustrações inerentes à vida.",
        "Reduzir a saúde humana exclusivamente à ausência de infecções e alterações laboratoriais objetivas.",
        "Ignorar completamente a dimensão social e relacional no processo de adoecimento e cuidado.",
        "Proibir o uso de critérios funcionais na avaliação de transtornos mentais na atenção primária."
      ],
      correctIndex: 0,
      explanation: "Embora historicamente importante por superar o modelo estritamente biomédico, o ideal de 'completo bem-estar' aproxima-se do critério utópico criticado por Dalgalarrondo e Canguilhem: ninguém permanece em plenitude constante, e viver implica atravessar conflitos, perdas e instabilidades."
    },
    {
      id: "pat-teoria-sistemas-e06",
      difficulty: "facil",
      question: "Qual é o objetivo central da Revisão de Texto publicada em 2022 no DSM-5-TR em relação ao DSM-5 original de 2013?",
      options: [
        "Substituir integralmente todas as categorias descritivas pelo modelo dimensional do HiTOP.",
        "Atualizar textos epidemiológicos, esclarecer critérios, incluir Luto Prolongado e revisar linguagem sobre raça e cultura.",
        "Reintroduzir o sistema multiaxial de cinco eixos e os subtipos clássicos da esquizofrenia.",
        "Fundir oficialmente o manual da Associação Americana de Psiquiatria com o código CID-10 da OMS."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR (APA, 2022) manteve a arquitetura geral do DSM-5, mas revisou extensamente dados epidemiológicos, incluiu o Transtorno do Luto Prolongado, adicionou códigos para comportamento suicida e autolesão não suicida, e promoveu revisão sistemática sobre determinantes raciais, étnicos e culturais."
    },
    {
      id: "pat-teoria-sistemas-e07",
      difficulty: "facil",
      question: "Na organização da CID-11 pela Organização Mundial da Saúde, qual princípio prático orientou prioritariamente a elaboração das Diretrizes Clínicas e Requisitos Diagnósticos (CDDR)?",
      options: [
        "Maximizar o número de especificadores numéricos estritos voltados apenas a ensaios farmacológicos.",
        "Restringir o uso do manual exclusivamente a médicos psiquiatras de centros universitários.",
        "Priorizar a utilidade clínica global em serviços diversos (inclusive atenção primária) com protótipos claros.",
        "Eliminar toda referência ao desenvolvimento infantil e às variações culturais na apresentação clínica."
      ],
      correctIndex: 2,
      explanation: "A OMS desenvolveu a CID-11 com forte foco em utilidade clínica global (Reed et al.), oferecendo descrições essenciais flexíveis (evitando contagens excessivamente rígidas quando desnecessárias) para facilitar sua aplicação por equipes multiprofissionais em países de alta, média e baixa renda."
    },
    {
      id: "pat-teoria-sistemas-e08",
      difficulty: "facil",
      question: "Na formulação de caso em psicopatologia clínica, qual é a diferença entre emitir um 'diagnóstico nosológico' e construir uma 'formulação clínica biopsicossocial'?",
      options: [
        "O diagnóstico nosológico dispensa o exame semiológico; a formulação clínica dispensa o histórico biográfico.",
        "Ambos são termos equivalentes que se limitam a registrar um código da CID-11 no prontuário do serviço.",
        "A formulação biopsicossocial serve apenas para pesquisas populacionais sem impacto na escolha terapêutica.",
        "O diagnóstico nosológico classifica a síndrome; a formulação integra fatores predisponentes, precipitantes, mantenedores e protetivos."
      ],
      correctIndex: 3,
      explanation: "Enquanto o diagnóstico nosológico categoriza o padrão sindrômico para comunicação técnica, a formulação clínica (modelo dos '4 Ps' + fatores protetivos e culturais) articula história singular, vulnerabilidades, estressores atuais, mecanismos mantenedores e recursos da rede para orientar o plano terapêutico."
    },
    {
      id: "pat-teoria-sistemas-e09",
      difficulty: "facil",
      question: "O que caracteriza o critério de 'normalidade como processo' (ou dinâmica evolutiva) na sistematização de Paulo Dalgalarrondo?",
      options: [
        "Compreender saúde e adoecimento como trajetórias dinâmicas de transformação ao longo do ciclo vital.",
        "Definir saúde exclusivamente pela permanência imutável dos mesmos hábitos desde a infância até a velhice.",
        "Restringir o diagnóstico clínico à análise estatística de sintomas colhidos num único encontro transversal.",
        "Identificar o patológico unicamente pela presença de sofrimento intenso relatado de modo espontâneo."
      ],
      correctIndex: 0,
      explanation: "O critério dinâmico ou de processo (Dalgalarrondo) enfatiza que a saúde mental não é uma fotografia estática, mas um movimento contínuo de desenvolvimento, crises normativas, adaptações e rearranjos ao longo das fases da vida (infância, adolescência, adultez, envelhecimento)."
    },
    {
      id: "pat-teoria-sistemas-e10",
      difficulty: "medio",
      question: "Qual foi o papel histórico dos 'Critérios de Feighner' (1972) e dos 'Research Diagnostic Criteria' (RDC, Spitzer et al.) na história da classificação psiquiátrica?",
      options: [
        "Consolidaram a psicopatologia psicanalítica francesa dentro dos manuais oficiais norte-americanos.",
        "Forneceram a base operacional neo-kraepeliniana que estruturou os critérios explícitos do DSM-III (1980).",
        "Introduziram a matriz dimensional neurobiológica posteriormente renomeada como projeto RDoC.",
        "Aboliram a distinção entre transtornos psicóticos primários e transtornos afetivos na pesquisa clínica."
      ],
      correctIndex: 1,
      explanation: "Diante das baixíssimas taxas de concordância diagnóstica das décadas de 1950–60 (como o estudo US-UK), o grupo neo-kraepeliniano de St. Louis (Feighner, Robins, Guze) e Robert Spitzer (RDC) criaram critérios operacionais de inclusão e exclusão que revolucionaram o DSM-III em 1980."
    },
    {
      id: "pat-teoria-sistemas-e11",
      difficulty: "medio",
      question: "Na metodologia fenomenológica de Karl Jaspers, qual diferença separa a 'compreensão estática' da 'compreensão genética'?",
      options: [
        "A compreensão estática investiga genes hereditários; a genética avalia apenas o ambiente familiar atual.",
        "A compreensão estática explica causas cerebrais orgânicas; a genética interpreta símbolos inconscientes.",
        "A compreensão estática descreve empaticamente o estado psíquico atual; a genética apreende como uma vivência gera outra.",
        "A compreensão estática aplica escalas padronizadas; a genética limita-se ao estudo de delírios primários."
      ],
      correctIndex: 2,
      explanation: "Em Psicopatologia Geral (1913), Jaspers define a compreensão estática (fenomenologia propriamente dita) como a apreensão vívida e descritiva do que o paciente vivencia no presente, e a compreensão genética como a captação empática do encadeamento motivacional ('como o psíquico emerge do psíquico')."
    },
    {
      id: "pat-teoria-sistemas-e12",
      difficulty: "medio",
      question: "Na pesquisa empírica contemporânea em psicopatologia (Caspi et al., 2014; HiTOP), o que representa o chamado 'fator p' (fator geral de psicopatologia)?",
      options: [
        "Um marcador laboratorial específico responsável exclusivamente pela vulnerabilidade à psicose aguda.",
        "O índice estatístico utilizado para calcular o peso relativo dos transtornos de personalidade no DSM-5-TR.",
        "A medida isolada de gravidade dos sintomas somatoformes em serviços de atenção primária à saúde.",
        "Uma dimensão geral transdiagnóstica de vulnerabilidade compartilhada que explica parte da covariância entre transtornos."
      ],
      correctIndex: 3,
      explanation: "Análogo ao fator g na inteligência, o fator p (Caspi et al., 2014; integrado ao topo da hierarquia do HiTOP) expressa uma propensão geral e transdiagnóstica ao sofrimento psicopatológico, explicando por que diferentes transtornos (internalizantes, externalizantes e do pensamento) coocorrem muito acima do acaso."
    },
    {
      id: "pat-teoria-sistemas-e13",
      difficulty: "medio",
      question: "Na arquitetura do modelo HiTOP (Kotov et al., 2017), quais grandes espectros compõem o nível intermediário acima das síndromes e sintomas específicos?",
      options: [
        "Somatoforme, Internalizante, Transtorno do Pensamento, Desapego, Externalizante Desinibido e Externalizante Antagônico.",
        "Neurose Clássica, Psicose Endógena, Perversão Estrutural e Debilidade Orgânica Crônica.",
        "Eixo Clínico Agudo, Eixo de Personalidade, Eixo Médico Geral, Eixo Psicossocial e Eixo Global.",
        "Circuito Dopaminérgico, Circuito Serotoninérgico, Circuito Noradrenérgico e Circuito Glutamatérgico."
      ],
      correctIndex: 0,
      explanation: "O HiTOP agrupa empiricamente componentes de sintomas e traços em síndromes, subfatores e seis espectros principais (Somatoforme, Internalizante, Transtorno do Pensamento, Desapego, Externalizante Desinibido e Antagônico), subordinados a superespectros e ao fator geral p."
    },
    {
      id: "pat-teoria-sistemas-e14",
      difficulty: "medio",
      question: "Na psicopatologia fenomenológica alemã, o psiquiatra Wolfgang Blankenburg descreveu a 'perda da evidência natural' como núcleo experiencial fundamental de qual condição?",
      options: [
        "Do Transtorno de Pânico com agorafobia secundária.",
        "Da Esquizofrenia (especialmente em formas iniciais e pauci-sintomáticas).",
        "Do Transtorno Depressivo Maior com padrão sazonal recorrente.",
        "Do Transtorno de Adaptação diante de estressores ocupacionais."
      ],
      correctIndex: 1,
      explanation: "Em A Perda da Evidência Natural (1971), Blankenburg mostrou como pacientes esquizofrênicos perdem a familiaridade pré-reflexiva e tácita com o mundo cotidiano ('senso comum'), precisando refletir esforçadamente sobre regras sociais e gestos que para outros são autoevidentes."
    },
    {
      id: "pat-teoria-sistemas-e15",
      difficulty: "medio",
      question: "Em sua análise crítica sobre o normal e o patológico, por que Georges Canguilhem enfatiza a noção de 'infidelidade do meio'?",
      options: [
        "Para demonstrar que o organismo saudável deve viver em ambiente estéril e imutável sem variações externas.",
        "Para justificar a redução integral dos sofrimentos psíquicos a desajustes puramente genéticos fixos.",
        "Porque o ambiente muda e impõe imprevistos constantes, exigindo do organismo margem plástica para criar novas normas.",
        "Para sustentar que a doença resulta exclusivamente de falhas morais na adesão às normas culturais vigentes."
      ],
      correctIndex: 2,
      explanation: "Para Canguilhem, o meio biológico e social é constitutivamente 'infiel' — apresenta variações, acidentes e rupturas. A saúde manifesta-se na capacidade normativa do vivente de absorver essas oscilações e reinventar normas, enquanto o adoecimento estreita essa margem de tolerância."
    },
    {
      id: "pat-teoria-sistemas-e16",
      difficulty: "medio",
      question: "Na crítica sociológica e epistemológica à expansão nosológica, o que designa o conceito de 'disease mongering' (promoção ou mercantilização de doenças)?",
      options: [
        "O financiamento público de campanhas de prevenção do suicídio e ampliação de serviços comunitários na RAPS.",
        "A validação psicométrica rigorosa de entrevistas estruturadas para reduzir falsos positivos na pesquisa clínica.",
        "A recusa sistemática da medicina em reconhecer condições graves como esquizofrenia e transtorno bipolar.",
        "A ampliação artificial das fronteiras diagnósticas por interesses comerciais para expandir mercados de tratamentos."
      ],
      correctIndex: 3,
      explanation: "Discutido na saúde coletiva e na psicopatologia crítica (Banzato & Zorzanelli; Frances), o disease mongering consiste em transformar variações normais da vida — timidez, tristeza transitória, agitação infantil leve — em transtornos tratáveis, frequentemente impulsionado por marketing farmacêutico."
    },
    {
      id: "pat-teoria-sistemas-e17",
      difficulty: "medio",
      question: "Na psicopatologia fenomenológica, qual característica central define a abordagem da Daseinsanalyse desenvolvida por Ludwig Binswanger?",
      options: [
        "Compreender o transtorno mental como modo singular de 'ser-no-mundo', analisando espacialidade, temporalidade e projeto.",
        "Reduzir o exame psíquico à contagem estatística de critérios operacionais voltados à padronização farmacológica.",
        "Investigar exclusivamente alterações hormonais e marcadores inflamatórios associados aos transtornos do humor.",
        "Substituir a escuta fenomenológica por protocolos padronizados de condicionamento respondente em laboratório."
      ],
      correctIndex: 0,
      explanation: "Dialogando com a analítica existencial de Martin Heidegger, Binswanger propôs a Daseinsanalyse (análise existencial), compreendendo a melancolia, a mania e a esquizofrenia não como coleções isoladas de defeitos, mas como transformações globais da estrutura do ser-no-mundo (tempo, espaço, corporeidade e encontro)."
    },
    {
      id: "pat-teoria-sistemas-e18",
      difficulty: "medio",
      question: "Na matriz de pesquisa RDoC (NIMH), qual limitação metodológica impede atualmente que ela substitua o DSM-5-TR ou a CID-11 no consultório clínico cotidiano?",
      options: [
        "O RDoC rejeita completamente qualquer estudo sobre cognição, emoção ou circuitos neurais.",
        "O RDoC é um arcabouço heurístico de pesquisa sem limiares diagnósticos validados para decisão clínica individual.",
        "O RDoC restringe-se apenas a crianças menores de seis anos com transtornos do neurodesenvolvimento.",
        "O RDoC proíbe a coleta de dados comportamentais e relatos subjetivos em seus protocolos experimentais."
      ],
      correctIndex: 1,
      explanation: "Como destacam seus próprios formuladores (Insel et al., 2010; Cuthbert), o RDoC foi desenhado para reorientar a pesquisa translacional por sistemas funcionais e níveis de análise, mas não fornece critérios operacionais nem pontos de corte práticos para orientar diagnóstico, direitos sociais ou tratamento imediato."
    },
    {
      id: "pat-teoria-sistemas-e19",
      difficulty: "dificil",
      question: "Em 1970, Eli Robins e Samuel Guze propuseram cinco fases clássicas para estabelecer a 'validade diagnóstica' em psiquiatria. Quais elementos integram esse modelo?",
      options: [
        "Consenso político, baixa prevalência populacional, resposta exclusiva à psicanálise, idade fixa e teste projetivo.",
        "Apenas concordância kappa acima de 0,80 entre avaliadores e aprovação por comitê editorial da APA.",
        "Descrição clínica, estudos laboratoriais, delimitação de outros transtornos, seguimento longitudinal e estudos familiares.",
        "Análise fenomenológica intuitiva, ausência de comorbidade, duração inferior a um mês e relato autobiográfico."
      ],
      correctIndex: 2,
      explanation: "Os validadores de Robins & Guze (1970) — posteriormente expandidos por Kendler com validadores antecedentes, concorrentes e preditivos — constituíram o padrão clássico para testar se uma categoria clínica é válida: descrição clínica consistente, achados biológicos/psicológicos, delimitação diferencial, curso de seguimento e agregação familiar."
    },
    {
      id: "pat-teoria-sistemas-e20",
      difficulty: "dificil",
      question: "Na distinção conceitual de Karl Jaspers entre 'reação', 'desenvolvimento' e 'processo', qual formulação descreve corretamente o conceito de 'processo psíquico'?",
      options: [
        "Resposta emocional proporcional e reversível diretamente ligada a uma perda ou frustração recente.",
        "Desdobramento contínuo e compreensível de traços de personalidade presentes desde a juventude.",
        "Qualquer melhora terapêutica progressiva obtida por meio da compreensão empática na psicoterapia.",
        "Ruptura nova e heterogênea na biografia que altera duradouramente a personalidade sem derivação compreensível prévia."
      ],
      correctIndex: 3,
      explanation: "Jaspers distingue três modos de evolução: reação (resposta compreensível a vivência desencadeante), desenvolvimento (desdobramento contínuo da personalidade) e processo (interrupção brusca ou insidiosa da continuidade biográfica por algo novo e incompreensível — clássico na esquizofrenia e quadros orgânicos)."
    },
    {
      id: "pat-teoria-sistemas-e21",
      difficulty: "dificil",
      question: "Na psicopatologia fenomenológica da depressão, o psiquiatra Hubertus Tellenbach formulou o conceito de 'typus melancholicus'. O que caracteriza essa estrutura pré-mórbida?",
      options: [
        "Apego rígido à ordem, conscienciosidade extrema, intolerância à dívida/culpa e vulnerabilidade diante de rupturas da rotina.",
        "Impulsividade errática, busca incessante de novidades, desrespeito a regras e labilidade afetiva fugaz.",
        "Distanciamento frio dos vínculos familiares, indiferença a normas sociais e pensamento mágico excêntrico.",
        "Teatralidade sedutora, sugestionabilidade elevada e necessidade constante de ser o centro das atenções."
      ],
      correctIndex: 0,
      explanation: "Em Melancolia (1961), Tellenbach identificou no typus melancholicus uma personalidade pré-mórbida marcada por hipernomia (adesão rígida à ordem e ao dever), temor de ficar em dívida com o outro e fragilidade diante de situações de 'includência' ou 'remanência' (como aposentadoria ou mudança) que precipitam a crise melancólica."
    },
    {
      id: "pat-teoria-sistemas-e22",
      difficulty: "dificil",
      question: "Na fenomenologia contemporânea da psicose, Josef Parnas, Louis Sass e colaboradores desenvolveram a entrevista EASE para investigar 'perturbações da ipseidade' (self-disorders). O que designa esse construto?",
      options: [
        "Distorções cognitivas superficiais sobre desempenho profissional facilmente corrigidas por reestruturação verbal.",
        "Alterações sutis e pré-reflexivas no senso básico de ser sujeito de primeira pessoa (hiperreflexividade e presença diminuída).",
        "Alternância abrupta entre múltiplas identidades autobiográficas separadas por amnésia dissociativa severa.",
        "Déficits isolados de memória de trabalho espacial detectáveis apenas em tarefas computadorizadas de laboratório."
      ],
      correctIndex: 1,
      explanation: "A pesquisa fenomenológica de Parnas, Sass & Henriksen (escala EASE) demonstra que perturbações da ipseidade — diminuição do senso tácito de auto-presença e hiperreflexividade — precedem frequentemente os sintomas psicóticos francos, apresentando alta especificidade para o espectro esquizofrênico."
    },
    {
      id: "pat-teoria-sistemas-e23",
      difficulty: "dificil",
      question: "Nos debates epistemológicos contemporâneos, qual crítica é dirigida ao uso da 'teoria da rede' (network approach, Borsboom & Cramer) como alternativa ao modelo biomédico de 'causa latente comum' do DSM?",
      options: [
        "O modelo de rede defende que cada sintoma decorre de uma única lesão cerebral latente independente dos outros sintomas.",
        "O modelo de rede afirma que sintomas jamais interagem entre si, tornando irrelevante o monitoramento longitudinal.",
        "O modelo de rede propõe que transtornos emergem de interações causais diretas entre sintomas (ex.: insônia -> fadiga -> anedonia), desafiando a reificação.",
        "O modelo de rede rejeita a psicometria quantitativa e limita-se a análises literárias de autobiografias clínicas."
      ],
      correctIndex: 2,
      explanation: "Borsboom e Cramer (2013) criticam o pressuposto de doença latente (em que 'depressão' causaria sintomas como um vírus causa febre), propondo que os transtornos emergem de redes causais autorreforçadoras entre sintomas (ex.: insônia gera fadiga, que prejudica concentração e agrava culpa), abrindo intervenções focadas em nós centrais."
    },
    {
      id: "pat-teoria-sistemas-e24",
      difficulty: "dificil",
      question: "Ao comparar a validade transcultural dos manuais diagnósticos, por que o DSM-5-TR substituiu a antiga expressão 'síndromes ligadas à cultura' por três conceitos mais precisos ('síndromes culturais', 'idiomas de sofrimento' e 'explicações culturais')?",
      options: [
        "Para demonstrar que apenas culturas não ocidentais possuem influências culturais sobre o sofrimento psíquico.",
        "Para extinguir a necessidade de investigar crenças espirituais e redes comunitárias na Entrevista de Formulação Cultural.",
        "Para provar que todos os transtornos ocidentais são universais e livres de moldagem histórica ou linguística.",
        "Para reconhecer que toda experiência de sofrimento — inclusive nos países ocidentais — é mediada culturalmente em sua expressão e sentido."
      ],
      correctIndex: 3,
      explanation: "O termo antigo ('síndromes ligadas à cultura') reforçava o viés etnocêntrico de tratar transtornos do DSM como universais biológicos e quadros de outros povos como 'exóticos'. Os novos conceitos do DSM-5/5-TR reconhecem que toda psicopatologia é atravessada por idiomas culturais de aflição e modelos explicativos locais."
    },
    {
      id: "pat-teoria-sistemas-e25",
      difficulty: "dificil",
      question: "Por que o conceito de 'heterogeneidade intracategórica' representa um dos argumentos empíricos mais contundentes contra o modelo politético categórico do DSM-5-TR?",
      options: [
        "Porque critérios politéticos permitem que duas pessoas com o mesmo diagnóstico (ex.: TDM ou TEPT) partilhem pouquíssimos sintomas.",
        "Porque os critérios do DSM-5-TR exigem que todos os pacientes de uma categoria apresentem exatamente o mesmo conjunto idêntico de sintomas.",
        "Porque a heterogeneidade intracategórica ocorre exclusivamente nos transtornos do neurodesenvolvimento infantil.",
        "Porque os modelos categóricos impedem completamente que um clínico registre especificadores de gravidade."
      ],
      correctIndex: 0,
      explanation: "Em categorias politéticas (como '5 de 9' no TDM ou combinações de clusters no TEPT), existem centenas — ou centenas de milhares — de perfis sintomáticos distintos sob o mesmo rótulo (Fried & Nesse, 2015). Essa heterogeneidade compromete a busca por mecanismos únicos e motiva abordagens dimensionais e centradas em sintomas."
    },
    {
      id: "pat-teoria-sistemas-e26",
      difficulty: "dificil",
      question: "Na clínica psicopatológica em serviços públicos (como CAPS e atenção primária), como se articulam eticamente o rigor classificatório (CID-11/DSM-5-TR) e a crítica de Canguilhem e da fenomenologia?",
      options: [
        "Abandonando completamente o exame semiológico e qualquer hipótese diagnóstica para preservar a singularidade do sujeito.",
        "Utilizando a nosologia como ferramenta comunicacional provisória e crítica, subordinada à singularidade, autonomia e normatividade do sujeito.",
        "Aplicando checklists diagnósticos fechados como critério único e imutável para definir projetos terapêuticos padronizados.",
        "Restringindo o diálogo entre psicopatologia fenomenológica e sistemas operacionais exclusivamente ao campo filosófico."
      ],
      correctIndex: 1,
      explanation: "Uma psicopatologia eticamente rigorosa (Dalgalarrondo; Canguilhem; Jaspers) recusa tanto o reducionismo reificante dos códigos quanto o abandono antitécnico da semiologia: usa a classificação como hipótese revisável a serviço do cuidado, dos direitos e da ampliação da normatividade vital do sujeito."
    }
  ]);

  // =========================================================================
  // 3. TRANSTORNOS DEPRESSIVOS — DSM-5-TR (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-depressao", [
    {
      id: "pat-problema-depressao-e01",
      difficulty: "facil",
      question: "No Critério A do Episódio Depressivo Maior no DSM-5-TR, qual exigência específica acompanha o sintoma de agitação ou retardo psicomotor?",
      options: [
        "Precisa ser suficientemente evidente para ser observável por outras pessoas, e não apenas sensação subjetiva.",
        "Basta que o paciente relate sentir-se subjetivamente mais inquieto ou cansado ao final da tarde.",
        "Deve vir acompanhado obrigatoriamente de rigidez catatônica com flexibilidade cérea e mutismo.",
        "Aplica-se exclusivamente a pacientes idosos acima de sessenta e cinco anos com queixas mnêmicas."
      ],
      correctIndex: 0,
      explanation: "O DSM-5-TR explicita que o item de agitação ou retardo psicomotor no Episódio Depressivo Maior deve ser observável por terceiros (lentificação visível na fala e nos movimentos ou inquietação motora objetiva), não bastando a mera sensação interna de inquietação ou lentidão."
    },
    {
      id: "pat-problema-depressao-e02",
      difficulty: "facil",
      question: "Para que a variação involuntária de peso corporal satisfaça o Critério A do Episódio Depressivo Maior no DSM-5-TR (sem dieta), qual parâmetro quantitativo o manual indica como referência?",
      options: [
        "Alteração mínima de 1% do peso corporal em um período de seis meses.",
        "Alteração superior a 20% do peso corporal exclusivamente acompanhada de vômitos.",
        "Alteração superior a 5% do peso corporal no intervalo de um mês (ou mudança diária do apetite).",
        "Apenas perda de peso, uma vez que ganho ponderal nunca integra critérios de episódios depressivos."
      ],
      correctIndex: 2,
      explanation: "No DSM-5-TR, o critério neurovegetativo contempla perda ou ganho significativo de peso sem estar em dieta (referência prática: >5% do peso corporal em 1 mês), redução ou aumento do apetite quase todos os dias — ou, em crianças, incapacidade de atingir o ganho de peso esperado."
    },
    {
      id: "pat-problema-depressao-e03",
      difficulty: "facil",
      question: "Segundo o DSM-5-TR, qual critério temporal separa dois Episódios Depressivos Maiores distintos para classificar o Transtorno Depressivo Maior como 'recorrente'?",
      options: [
        "Um intervalo de ao menos 7 dias consecutivos sem humor triste durante o mês.",
        "Um intervalo de ao menos 2 meses consecutivos em que não são preenchidos os critérios para episódio depressivo.",
        "Um intervalo mínimo de 2 anos de plena eutimia sem uso de qualquer psicofármaco.",
        "A simples mudança do especificador de gravidade de leve para moderado na mesma semana."
      ],
      correctIndex: 1,
      explanation: "Para ser considerado um episódio distinto (Transtorno Depressivo Maior Recorrente) e também para definir 'em remissão completa' no DSM-5-TR, exige-se um período de pelo menos 2 meses consecutivos sem sinais ou sintomas significativos da perturbação."
    },
    {
      id: "pat-problema-depressao-e04",
      difficulty: "facil",
      question: "Na semiologia do sono em transtornos depressivos (Dalgalarrondo), qual tipo de insônia é mais classicamente associado à depressão melancólica?",
      options: [
        "Sonambulismo frequente na primeira hora após o início do sono profundo.",
        "Hipersonia prolongada acompanhada de paralisia de chumbo ao longo do dia.",
        "Insônia inicial isolada associada exclusivamente ao uso vespertino de cafeína.",
        "Insônia terminal (despertar precoce na madrugada, ≥2h antes do habitual, sem conseguir retomar o sono)."
      ],
      correctIndex: 3,
      explanation: "Embora a depressão possa cursar com insônia inicial, intermediária ou hipersonia, o despertar precoce na madrugada (insônia terminal) com impossibilidade de voltar a dormir e piora matinal do humor é um marcador clássico do especificador melancólico no DSM-5-TR."
    },
    {
      id: "pat-problema-depressao-e05",
      difficulty: "facil",
      question: "Incluído no capítulo dos Transtornos Depressivos do DSM-5-TR, qual quadro infantil caracteriza-se por explosões graves e recorrentes de raiva somadas a humor persistentemente irritável entre as crises?",
      options: [
        "Transtorno Disruptivo da Desregulação do Humor (TDDH).",
        "Transtorno Disfórico Pré-Menstrual de início precoce.",
        "Transtorno Depressivo Persistente com padrão sazonal.",
        "Transtorno de Adaptação com ansiedade situacional breve."
      ],
      correctIndex: 0,
      explanation: "O Transtorno Disruptivo da Desregulação do Humor (TDDH) foi inserido nos Transtornos Depressivos do DSM-5/5-TR para abarcar crianças e adolescentes com irritabilidade grave, crônica e não episódica entre explosões frequentes (≥3x/semana por ≥12 meses), evitando o sobrediagnóstico de bipolaridade infantil."
    },
    {
      id: "pat-problema-depressao-e06",
      difficulty: "facil",
      question: "Qual distinção conceitual importante deve ser feita na avaliação clínica entre 'Autolesão Não Suicida' (ALNS) e 'tentativa de suicídio' em pacientes deprimidos?",
      options: [
        "A ALNS jamais ocorre em pacientes com depressão, restringindo-se a transtornos psicóticos agudos.",
        "A ALNS não oferece qualquer risco futuro, dispensando avaliação longitudinal de segurança clínica.",
        "Na ALNS o dano corporal visa aliviar dor emocional sem intenção de morrer; na tentativa há intenção letal.",
        "Ambas exigem intenção explícita de morte, diferindo apenas pela profundidade física da lesão causada."
      ],
      correctIndex: 2,
      explanation: "O DSM-5-TR destaca essa diferença: na Autolesão Não Suicida (cortes, queimaduras), a função habitual é regular emoção intolerável, punir-se ou interromper entorpecimento sem intenção de morrer; contudo, a ALNS recorrente é forte fator de risco para tentativas futuras de suicídio e exige manejo clínico cuidadoso."
    },
    {
      id: "pat-problema-depressao-e07",
      difficulty: "facil",
      question: "No modelo cognitivo de Aaron Beck para a depressão, quais três elementos compõem a chamada 'tríade cognitiva negativa'?",
      options: [
        "Medo de contaminação, intolerância à incerteza e fusão pensamento-ação moral.",
        "Visão negativa de si mesmo, visão negativa do mundo/experiências e visão negativa do futuro.",
        "Hipervigilância ambiental, esquiva de memórias traumáticas e dissociação somática.",
        "Grandiosidade pessoal, desconfiança persecutória e aceleração do curso associativo."
      ],
      correctIndex: 1,
      explanation: "Aaron Beck descreveu a tríade cognitiva da depressão como padrões negativos e rígidos acerca de si ('sou incapaz/inútil'), do mundo ('tudo é hostil e exigente demais') e do futuro ('nada vai melhorar' — desesperança, forte preditor de risco suicida)."
    },
    {
      id: "pat-problema-depressao-e08",
      difficulty: "facil",
      question: "Qual objetivo central orienta a 'Ativação Comportamental' (Martell, Dimidjian & Herman-Dunn), psicoterapia de primeira linha para o Transtorno Depressivo Maior?",
      options: [
        "Aguardar o desaparecimento espontâneo completo da anedonia antes de retomar qualquer atividade cotidiana.",
        "Debater abstratamente a filosofia existencial do sofrimento sem monitorar rotinas ou esquivas diárias.",
        "Incentivar o isolamento domiciliar prolongado para poupar energia diante da fadiga depressiva.",
        "Quebrar o ciclo de esquiva e retração reengajando gradualmente o paciente em atividades alinhadas a valores."
      ],
      correctIndex: 3,
      explanation: "A Ativação Comportamental parte da análise funcional da depressão: a retração e a inatividade reduzem drasticamente o contato com reforçadores naturais, aprofundando o humor deprimido. Agendar ações graduais guiadas por valores ('agir de fora para dentro') tem eficácia equivalente à TCC completa e à farmacoterapia em depressões graves."
    },
    {
      id: "pat-problema-depressao-e09",
      difficulty: "facil",
      question: "Como o DSM-5-TR classifica a gravidade atual de um Episódio Depressivo Maior (leve, moderado ou grave)?",
      options: [
        "Pelo número de sintomas acima do mínimo, sua intensidade angustiante e o grau de prejuízo funcional.",
        "Exclusivamente pela idade de início do primeiro episódio depressivo ao longo do ciclo vital.",
        "Unicamente pela quantidade de antidepressivos prescritos sem resposta nos últimos três anos.",
        "Apenas pela pontuação isolada de ideação de morte, independentemente dos demais oito sintomas."
      ],
      correctIndex: 0,
      explanation: "No DSM-5-TR, o especificador de gravidade atual considera conjuntamente o número de sintomas presentes além do limiar mínimo de cinco, o grau de sofrimento subjetivo que causam e o nível de comprometimento social e ocupacional (leve: manejável com esforço; moderado: intermediário; grave: prejuízo acentuado)."
    },
    {
      id: "pat-problema-depressao-e10",
      difficulty: "medio",
      question: "No DSM-5-TR, o Transtorno Depressivo Persistente (distimia) unificou a antiga distimia e a depressão maior crônica. Quais especificadores de curso longitudinal distinguem suas apresentações?",
      options: [
        "Apenas com padrão sazonal ou com início no periparto, excluindo episódios depressivos maiores.",
        "Com síndrome distímica pura, com episódio depressivo maior persistente ou com episódios maiores intermitentes.",
        "Com características maníacas plenas, com ciclagem rápida ou com sintomas negativos primários.",
        "Com duração aguda inferior a seis meses, subaguda de um ano ou residual pós-traumática."
      ],
      correctIndex: 1,
      explanation: "Ao consolidar o Transtorno Depressivo Persistente (≥2 anos em adultos), o DSM-5-TR permite especificar exatamente a trajetória nos últimos 2 anos: síndrome distímica pura (sem fechar TDM), com Episódio Depressivo Maior persistente (2 anos contínuos fechando TDM) ou com EDMs intermitentes ('depressão dupla')."
    },
    {
      id: "pat-problema-depressao-e11",
      difficulty: "medio",
      question: "Para fechar o diagnóstico de Transtorno Disruptivo da Desregulação do Humor (TDDH) no DSM-5-TR, quais parâmetros etários e contextuais são obrigatórios?",
      options: [
        "Diagnóstico aplicável a qualquer adulto com irritabilidade crônica iniciada após os 25 anos.",
        "Sintomas presentes apenas no ambiente escolar por 3 meses, mantendo calma plena em casa e com amigos.",
        "Diagnóstico entre 6 e 18 anos, início antes dos 10 anos, duração ≥12 meses e presença em ≥2 contextos.",
        "Explosões de raiva acompanhadas obrigatoriamente de episódios discretos de euforia e menor necessidade de sono."
      ],
      correctIndex: 2,
      explanation: "O DSM-5-TR restringe o diagnóstico inicial de TDDH à faixa de 6 a 18 anos, exige início dos sintomas antes dos 10 anos, persistência por ≥12 meses (sem período livre ≥3 meses) e manifestação em ao menos dois ambientes (casa, escola, pares), sendo grave em ao menos um deles. Episódios discretos de euforia/mania excluem o TDDH."
    },
    {
      id: "pat-problema-depressao-e12",
      difficulty: "medio",
      question: "No diagnóstico de Transtorno Disfórico Pré-Menstrual (TDPM) pelo DSM-5-TR, quantos sintomas totais devem estar presentes na semana anterior à menstruação, e o que precisa integrar o núcleo afetivo (Critério B)?",
      options: [
        "Apenas sintomas físicos como cólica e inchaço mamário bastam para fechar o diagnóstico de TDPM.",
        "Ao menos dois sintomas quaisquer durante a menstruação, sem necessidade de remissão na fase folicular.",
        "Dez sintomas obrigatórios acompanhados de delírios somáticos congruentes com o ciclo hormonal.",
        "Ao menos 5 sintomas no total, incluindo ≥1 nuclear afetivo (labilidade, irritabilidade, humor deprimido ou ansiedade)."
      ],
      correctIndex: 3,
      explanation: "O TDPM exige ≥5 sintomas na semana final antes da menstruação (melhorando após o início do fluxo e tornando-se mínimos/ausentes na semana pós-menstrual): ao menos um do Critério B (labilidade afetiva, irritabilidade/raiva, humor deprimido/desesperança ou ansiedade/tensão) somado a itens do Critério C (anedonia, desconcentração, letargia, apetite, sono, sobrecarga ou sintomas físicos)."
    },
    {
      id: "pat-problema-depressao-e13",
      difficulty: "medio",
      question: "Um paciente desenvolve síndrome depressiva intensa duas semanas após iniciar altas doses de corticoide sistêmico (ou interferon-alfa) para doença clínica, sem histórico psiquiátrico prévio. Como o DSM-5-TR enquadra esse quadro?",
      options: [
        "Transtorno Depressivo Induzido por Substância/Medicamento, exigindo articulação direta com a equipe médica.",
        "Transtorno Depressivo Maior primário recorrente, pois medicamentos clínicos não causam depressão.",
        "Transtorno de Adaptação leve, uma vez que não houve evento traumático de ameaça de morte.",
        "Simulação somática transitória incompatível com avaliação psicopatológica ou psiquiátrica."
      ],
      correctIndex: 0,
      explanation: "Corticosteroides, interferon-alfa, abstinência de estimulantes e uso crônico de álcool podem desencadear diretamente síndromes depressivas graves (Transtorno Depressivo Induzido por Substância/Medicamento no DSM-5-TR). Identificar a etiologia farmacológica orienta o manejo médico e a proteção contra suicídio."
    },
    {
      id: "pat-problema-depressao-e14",
      difficulty: "medio",
      question: "Entre as condições neurológicas e endócrinas que figuram no diagnóstico diferencial como causas de 'Transtorno Depressivo Devido a Outra Condição Médica', quais exemplos são classicamente destacados pelo DSM-5-TR?",
      options: [
        "Miopia refrativa leve, rinite alérgica sazonal e gastrite superficial sem repercussão sistêmica.",
        "Acidente Vascular Cerebral (especialmente frontal esquerdo), Doença de Parkinson, hipotireoidismo e Síndrome de Cushing.",
        "Exclusivamente traumatismos ortopédicos periféricos de membros inferiores sem acometimento sistêmico.",
        "Apenas alterações dermatológicas benignas restritas à infância e adolescência inicial."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR destaca forte associação fisiopatológica direta entre síndromes depressivas e AVC (notadamente polo frontal anterior esquerdo), Doença de Parkinson, Doença de Huntington, hipotireoidismo, Síndrome de Cushing e deficiência grave de vitamina B12, demandando avaliação médica integrada."
    },
    {
      id: "pat-problema-depressao-e15",
      difficulty: "medio",
      question: "Qual diferença clínica ajuda a distinguir o 'Transtorno do Luto Prolongado' (DSM-5-TR) tanto do Transtorno Depressivo Maior quanto do TEPT após a morte de um ente querido?",
      options: [
        "No Luto Prolongado não existe tristeza nem saudade, predominando apenas hipervigilância a ruídos urbanos.",
        "O Luto Prolongado diagnostica-se automaticamente com 30 dias de óbito, enquanto o TDM exige 12 meses.",
        "No Luto Prolongado o núcleo é o anseio/preocupação focalizada no falecido (≥12 meses); no TDM é anedonia global e no TEPT é ameaça/medo.",
        "O Transtorno do Luto Prolongado exclui a possibilidade de comorbidade com Episódio Depressivo Maior."
      ],
      correctIndex: 2,
      explanation: "Enquanto o TDM caracteriza-se por humor deprimido e anedonia pervasivos com desvalia global, e o TEPT gira em torno de ameaça, medo e revivência do evento traumático, o Transtorno do Luto Prolongado centra-se em anseio doloroso persistente e preocupação constante com a pessoa falecida por ≥12 meses em adultos (≥6 meses em jovens)."
    },
    {
      id: "pat-problema-depressao-e16",
      difficulty: "medio",
      question: "Na Terapia Interpessoal (TIP — Klerman & Weissman), psicoterapia estruturada com sólida evidência para o TDM, quais quatro áreas-problema relacionais costumam organizar o foco clínico?",
      options: [
        "Exposição a germes, prevenção de rituais, treino de memória de trabalho e biofeedback cardíaco.",
        "Interpretação de sonhos arquetípicos, associação livre irrestrita, regressão infantil e neutralidade rígida.",
        "Treinamento de assertividade escolar, reversão de hábitos motores, economia de fichas e extinção.",
        "Luto complicado, disputas interpessoais de papéis, transições de papéis e déficits interpessoais."
      ],
      correctIndex: 3,
      explanation: "A Terapia Interpessoal (TIP) é uma psicoterapia breve baseada em evidências recomendada por diretrizes internacionais para o TDM (inclusive periparto e em adolescentes), focalizando o vínculo entre o episódio depressivo e quatro eixos relacionais: luto, disputas de papéis, transições de papéis e isolamento/déficits interpessoais."
    },
    {
      id: "pat-problema-depressao-e17",
      difficulty: "medio",
      question: "Na prevenção clínica do suicídio em transtornos depressivos, o que propõe o 'Plano de Segurança' colaborativo desenvolvido por Barbara Stanley e Gregory Brown?",
      options: [
        "Um roteiro escrito e hierarquizado com sinais de alerta, estratégias internas, contatos de distração, rede de apoio, urgências e restrição de meios.",
        "Um contrato legal assinado pelo paciente prometendo jamais tentar suicídio ('contrato de não suicídio') como medida suficiente.",
        "O encaminhamento exclusivo para internação compulsória prolongada diante de qualquer ideação passiva de morte.",
        "A proibição de discutir pensamentos de morte entre sessões para evitar ativar gatilhos emocionais."
      ],
      correctIndex: 0,
      explanation: "Diferentemente dos antigos 'contratos de não suicídio' (sem eficácia empírica e potencialmente coercitivos), o Plano de Segurança de Stanley & Brown (2012) é uma intervenção colaborativa breve de seis passos comprovadamente eficaz na redução de comportamento suicida, incluindo restrição de acesso a meios letais."
    },
    {
      id: "pat-problema-depressao-e18",
      difficulty: "medio",
      question: "Na avaliação clínica do risco de suicídio na depressão, qual é a diferença prática entre 'fatores de risco distais' e 'fatores de risco proximais (ou sinais de alerta agudos)'?",
      options: [
        "Fatores distais exigem ação nas próximas horas; fatores proximais referem-se apenas à genética familiar.",
        "Fatores distais refletem vulnerabilidades de base (histórico familiar, trauma precoce); proximais sinalizam crise iminente (plano, desesperança aguda, agitação).",
        "Fatores distais eliminam a necessidade de investigar planos atuais; fatores proximais têm baixo valor clínico.",
        "Ambos avaliam unicamente características sociodemográficas fixas sem utilidade para o plano de segurança."
      ],
      correctIndex: 1,
      explanation: "Fatores distais (história familiar de suicídio, adversidade precoce, tentativa remota) informam vulnerabilidade longitudinal, enquanto fatores proximais (plano estruturado, acesso a meios letais, desesperança extrema, dor psíquica intolerável, insônia grave, agitação e uso recente de álcool) orientam decisões imediatas de proteção."
    },
    {
      id: "pat-problema-depressao-e19",
      difficulty: "dificil",
      question: "Um paciente em Episódio Depressivo Maior grave desenvolve delírio persecutório de que vizinhos monitoram seu apartamento por satélites — tema sem relação com culpa, ruína ou punição —, ocorrendo estritamente durante o episódio depressivo. Como o DSM-5-TR classifica o caso?",
      options: [
        "Esquizofrenia paranoide, pois delírios persecutórios são incompatíveis com o diagnóstico de TDM.",
        "Transtorno Esquizoafetivo tipo depressivo, pois delírios incongruentes dispensam psicose fora do humor.",
        "Episódio Depressivo Maior com características psicóticas incongruentes com o humor.",
        "Transtorno Delirante persistente associado a humor rebaixado meramente reativo."
      ],
      correctIndex: 2,
      explanation: "O DSM-5-TR prevê dois especificadores psicóticos no TDM: 'congruentes com o humor' (temas de culpa, doença, ruína, morte, punição) e 'incongruentes com o humor' (temas sem ligação depressiva típica, como perseguição tecnológica ou inserção de pensamento). Desde que restritos ao episódio depressivo, pertencem ao TDM, e não à Esquizofrenia nem ao Esquizoafetivo."
    },
    {
      id: "pat-problema-depressao-e20",
      difficulty: "dificil",
      question: "Nas primeiras semanas após iniciar farmacoterapia antidepressiva (ou melhora inicial parcial) em um paciente com depressão grave e retardo psicomotor intenso, por que o monitoramento do risco suicida deve ser redobrado?",
      options: [
        "Porque todos os antidepressivos eliminam imediatamente a ideação suicida nas primeiras 48 horas de uso.",
        "Porque a psicoterapia de apoio não pode ser mantida simultaneamente ao uso de inibidores de recaptação.",
        "Porque a melhora do sono noturno costuma desencadear automaticamente delírios niilistas agudos.",
        "Porque a recuperação da energia e iniciativa motora pode preceder a melhora da dor psíquica e da desesperança."
      ],
      correctIndex: 3,
      explanation: "Classicamente descrito na clínica psicopatológica e farmacológica, o paciente profundamente inibido (abulia/retardo severo) pode recuperar energia motora e volição antes que cedam a desesperança e a ideação suicida — além de eventual ativação/acatisia inicial — criando uma janela vulnerável que exige seguimento próximo."
    },
    {
      id: "pat-problema-depressao-e21",
      difficulty: "dificil",
      question: "Qual mecanismo explica por que a 'restrição de meios letais' (ex.: afastar armas de fogo, estocar medicações sob custódia familiar, instalar redes de proteção) reduz significativamente mortes por suicídio na depressão?",
      options: [
        "A crise suicida aguda costuma ser transitória e ambivalente; atrasar o acesso a métodos de alta letalidade salva vidas sem substituição equivalente.",
        "A restrição de meios elimina instantaneamente a depressão maior sem necessidade de psicoterapia ou medicação.",
        "Pessoas em crise suicida sempre substituem integralmente qualquer método indisponível por outro igualmente letal em minutos.",
        "A medida possui eficácia demonstrada apenas em pesquisas laboratoriais, sem impacto em dados de saúde pública."
      ],
      correctIndex: 0,
      explanation: "Evidências epidemiológicas robustas refutam o mito da 'substituição total de meios': crises suicidas agudas têm pico intenso porém frequentemente breve. Criar barreiras físicas e temporais frente a meios altamente letais (armas, pesticidas, medicações) permite atravessar o pico de crise e reduz efetivamente a mortalidade."
    },
    {
      id: "pat-problema-depressao-e22",
      difficulty: "dificil",
      question: "Uma criança de 9 anos apresenta há 18 meses explosões verbais e físicas intensas quase diariamente na escola e em casa, mantendo humor persistentemente irritável entre as crises, sem episódios discretos de euforia, grandiosidade ou menor necessidade de sono. Qual diagnóstico diferencial do DSM-5-TR se sobrepõe ao Transtorno de Oposição Desafiante (TOD)?",
      options: [
        "Transtorno Bipolar Tipo I pediátrico, que exige irritabilidade contínua sem episodicidade.",
        "Transtorno Disruptivo da Desregulação do Humor (TDDH), cuja hierarquia no DSM-5-TR prevalece sobre o TOD.",
        "Transtorno de Oposição Desafiante isolado, pois o TDDH só pode ser diagnosticado após os 18 anos.",
        "Transtorno Depressivo Maior com características atípicas por apresentar reatividade emocional."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR estabelece uma regra hierárquica explícita: quando uma criança preenche critérios tanto para TDDH quanto para Transtorno de Oposição Desafiante (TOD), atribui-se apenas o diagnóstico de TDDH. Além disso, a ausência de episodicidade e sintomas cardinais de mania diferencia o TDDH do Transtorno Bipolar."
    },
    {
      id: "pat-problema-depressao-e23",
      difficulty: "dificil",
      question: "Um paciente de 62 anos em Episódio Depressivo Maior grave apresenta mutismo há 5 dias, estupor imóvel, negativismo ao recusar abertura ocular e manutenção rígida de posturas desconfortáveis. Como o DSM-5-TR classifica essa complicação?",
      options: [
        "Esquizofrenia catatônica de início tardio, pois catatonia exclui transtorno depressivo.",
        "Simulação conversiva voluntária para evitar responsabilidades familiares durante a depressão.",
        "Episódio Depressivo Maior com catatonia — especificador transversal que demanda urgência psiquiátrica.",
        "Demência frontotemporal irreversível caracterizada por perda definitiva da motricidade."
      ],
      correctIndex: 2,
      explanation: "A catatonia ocorre com frequência em transtornos do humor graves (tanto TDM quanto Transtorno Bipolar). No DSM-5-TR, registra-se o especificador 'com catatonia' (≥3 de 12 sinais psicomotores), configurando emergência clínica pelos riscos de desidratação, trombose e complicações autonômicas, com ótima resposta a benzodiazepínicos (lorazepam) ou ECT."
    },
    {
      id: "pat-problema-depressao-e24",
      difficulty: "dificil",
      question: "Nos modelos contemporâneos de depressão resistente ao tratamento (DRT), qual etapa diagnóstica inicial deve preceder a conclusão de que o paciente é verdadeiramente refratário?",
      options: [
        "Aumentar imediatamente múltiplos psicofármacos sem revisar o diagnóstico inicial ou a adesão.",
        "Suspender integralmente a psicoterapia sob a premissa de que quadros resistentes são apenas biológicos.",
        "Encerrar o seguimento ambulatorial por ausência de alternativas terapêuticas baseadas em evidências.",
        "Revisar pseudo-resistência: checar diagnóstico diferencial (bipolaridade oculta, causas médicas), adesão, dose/tempo e comorbidades."
      ],
      correctIndex: 3,
      explanation: "Antes de definir depressão resistente (geralmente falha a ≥2 ensaios adequados de antidepressivos em dose e duração suficientes), é indispensável descartar pseudo-resistência: depressão bipolar não reconhecida, uso de álcool/substâncias, hipotireoidismo, apneia do sono, baixa adesão, interações medicamentosas e estressores psicossociais crônicos."
    },
    {
      id: "pat-problema-depressao-e25",
      difficulty: "dificil",
      question: "Na psicopatologia contemporânea, o que distingue clinicamente a 'anedonia antecipatória' da 'anedonia consumatória' no Transtorno Depressivo Maior?",
      options: [
        "A antecipatória compromete prever prazer futuro e motivar-se a agir; a consumatória reduz o prazer sentido durante a experiência em si.",
        "A antecipatória ocorre apenas no Transtorno Bipolar; a consumatória ocorre exclusivamente no Transtorno Depressivo Persistente.",
        "A antecipatória refere-se à perda do apetite alimentar; a consumatória refere-se exclusivamente à redução da libido.",
        "A antecipatória indica melhora clínica espontânea; a consumatória indica ausência total de resposta à Ativação Comportamental."
      ],
      correctIndex: 0,
      explanation: "Estudos neuropsicológicos e clínicos (Treadway & Zald) mostram que muitos pacientes deprimidos exibem déficit marcante na anedonia antecipatória ('não vai valer a pena sair de casa'), bloqueando a iniciativa, mesmo quando ainda experimentam algum alívio ou prazer consumatório ao realizar a atividade — fundamento direto da Ativação Comportamental."
    },
    {
      id: "pat-problema-depressao-e26",
      difficulty: "dificil",
      question: "Na neurobiologia integrativa do Transtorno Depressivo Maior, qual achado fisiopatológico consistente liga o estresse crônico severo à vulnerabilidade e recorrência depressiva?",
      options: [
        "Atrofia irreversível exclusiva do cerebelo causada por déficit isolado de serotonina sináptica.",
        "Hiperatividade sustentada do eixo HPA (cortisol elevado), resposta inflamatória aumentada e redução da neuroplasticidade hipocampal.",
        "Bloqueio completo da transmissão dopaminérgica no tronco encefálico idêntico ao parkinsonismo avançado.",
        "Aumento permanente da espessura do córtex pré-frontal dorsolateral acompanhado de hipoatividade da amígdala."
      ],
      correctIndex: 1,
      explanation: "Superando a hipótese simplista do 'mero desequilíbrio de serotonina', a pesquisa contemporânea aponta interação multifatorial envolvendo desregulação do eixo hipotálamo-hipófise-adrenal (hipercortisolemia), citocinas pró-inflamatórias, redução de fatores neurotróficos (como BDNF) e alterações na conectividade pré-frontal-límbica moduláveis por psicoterapia e fármacos."
    }
  ]);

  // =========================================================================
  // 4. TRANSTORNO BIPOLAR — DSM-5-TR (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-bipolar", [
    {
      id: "pat-problema-bipolar-e01",
      difficulty: "facil",
      question: "Qual exigência crucial foi adicionada ao Critério A dos Episódios Maníaco e Hipomaníaco a partir do DSM-5 (mantida no DSM-5-TR) para elevar a especificidade diagnóstica?",
      options: [
        "Exigir obrigatoriamente a presença simultânea de alucinações auditivas de grandeza desde o primeiro dia.",
        "Além de humor elevado, expansivo ou irritável, exigir aumento anormal e persistente de energia ou atividade.",
        "Exigir que o paciente possua obrigatoriamente histórico prévio de dois episódios depressivos maiores.",
        "Exigir comprovação de alteração eletroencefalográfica antes de registrar hipótese de episódio maníaco."
      ],
      correctIndex: 1,
      explanation: "A partir do DSM-5 (e mantido no DSM-5-TR), não basta o humor elevado ou irritável: o Critério A exige concomitantemente aumento anormal e persistente da atividade ou da energia na maior parte do dia, reduzindo falsos positivos diante de oscilações puramente reativas do humor."
    },
    {
      id: "pat-problema-bipolar-e02",
      difficulty: "facil",
      question: "No Critério C e D do Episódio Hipomaníaco segundo o DSM-5-TR, qual requisito envolvendo terceiros ajuda a confirmar o diagnóstico?",
      options: [
        "O episódio deve causar hospitalização imediata ou ruptura completa do teste de realidade.",
        "O episódio deve permanecer totalmente imperceptível para familiares, colegas e amigos próximos.",
        "A mudança inequívoca no funcionamento e no humor precisa ser claramente observável por outras pessoas.",
        "A confirmação depende de que o paciente relate intenso sofrimento subjetivo com o aumento de energia."
      ],
      correctIndex: 2,
      explanation: "Na hipomania, o DSM-5-TR exige que o episódio esteja associado a uma mudança inequívoca do funcionamento que não é característica do indivíduo quando assintomático e que essa alteração do humor e do funcionamento seja observável por terceiros — sem atingir prejuízo acentuado, internação ou psicose."
    },
    {
      id: "pat-problema-bipolar-e03",
      difficulty: "facil",
      question: "No Transtorno Ciclotímico (DSM-5-TR), qual é o tempo máximo contínuo sem sintomas que o paciente pode apresentar durante os 2 anos iniciais (ou 1 ano em jovens) sem invalidar o diagnóstico?",
      options: [
        "No máximo 2 meses consecutivos livres de sintomas hipomaníacos e depressivos subsindrômicos.",
        "No máximo 6 meses consecutivos de eutimia plena entre episódios maníacos graves.",
        "No máximo 7 dias sem sintomas ao longo de todo o período de dois anos observados.",
        "Não existe limite para períodos livres de sintomas desde que ocorram duas crises anuais."
      ],
      correctIndex: 0,
      explanation: "No Transtorno Ciclotímico, os períodos de sintomas hipomaníacos e depressivos subsindrômicos devem estar presentes por pelo menos metade do tempo durante ≥2 anos em adultos (≥1 ano em crianças/adolescentes), e o indivíduo não pode ter permanecido sem sintomas por mais de 2 meses consecutivos."
    },
    {
      id: "pat-problema-bipolar-e04",
      difficulty: "facil",
      question: "Qual característica clínica define a chamada 'pressão de fala' observada frequentemente em episódios maníacos e hipomaníacos?",
      options: [
        "Dificuldade motora para articular consoantes associada a silêncio prolongado na entrevista.",
        "Repetição mecânica involuntária das últimas palavras proferidas pelo entrevistador.",
        "Tom de voz sussurrado e monótono com respostas restritas a monossílabos curtos.",
        "Fala acelerada, volumosa, incessante e difícil de interromper, refletindo aceleração do pensamento."
      ],
      correctIndex: 3,
      explanation: "A pressão de fala (logorreia pressionada) reflete o taquipsiquismo maníaco: o paciente fala rapidamente, com urgência interna e grande dificuldade de ser interrompido pelo clínico, frequentemente encadeando temas sem pausas conversacionais naturais (Dalgalarrondo; DSM-5-TR)."
    },
    {
      id: "pat-problema-bipolar-e05",
      difficulty: "facil",
      question: "Por que a privação aguda de sono (como virar noites estudando, trabalhando em turnos ou em viagens transcontinentais) recebe atenção prioritária na psicoeducação do Transtorno Bipolar?",
      options: [
        "Porque funciona como potente gatilho fisiológico capaz de precipitar episódios maníacos ou hipomaníacos.",
        "Porque a privação de sono estabiliza naturalmente o humor e previne recaídas em pacientes bipolares.",
        "Porque alterações do sono ocorrem exclusivamente em transtornos depressivos unipolares.",
        "Porque no Transtorno Bipolar o ciclo circadiano permanece imune a mudanças de fuso horário e rotina."
      ],
      correctIndex: 0,
      explanation: "A vulnerabilidade circadiana é um traço central do Transtorno Bipolar (Goodwin & Jamison; Frank): a redução abrupta do sono pode tanto ser o primeiro pródromo quanto atuar diretamente como desencadeante de virada maníaca, tornando a higiene rigorosa do sono eixo essencial do tratamento."
    },
    {
      id: "pat-problema-bipolar-e06",
      difficulty: "facil",
      question: "Na avaliação dos riscos comportamentais durante um Episódio Maníaco (Critério B7 do DSM-5-TR), quais condutas ilustram o envolvimento excessivo em atividades com alto potencial de consequências dolorosas?",
      options: [
        "Revisar fechaduras repetidamente por medo obsessivo de invasão domiciliar durante a noite.",
        "Compras desenfreadas, investimentos financeiros ruinosos, indiscrições sexuais de risco e direção temerária.",
        "Evitar sair de casa por receio intenso de sofrer avaliação negativa em ambientes sociais lotados.",
        "Acumular jornais antigos por apego sentimental intenso sem conseguir descartar nenhum item."
      ],
      correctIndex: 1,
      explanation: "A combinação de grandiosidade, otimismo irrealista, aumento de energia e redução do juízo crítico na mania leva frequentemente a comportamentos impulsivos de alto risco — endividamento grave, negócios insensatos, exposição sexual sem proteção ou direção perigosa — com forte impacto psicossocial posterior."
    },
    {
      id: "pat-problema-bipolar-e07",
      difficulty: "facil",
      question: "Qual é o papel clínico da 'Terapia Interpessoal e de Ritmos Sociais' (IPSRT), desenvolvida por Ellen Frank, no manejo psicoterápico do Transtorno Bipolar?",
      options: [
        "Substituir integralmente estabilizadores de humor por relaxamento muscular progressivo.",
        "Induzir exposição prolongada a memórias traumáticas infantis durante fases maníacas agudas.",
        "Estabilizar marcadores diários de rotina (sono, refeições, trabalho e contatos sociais) e resolver conflitos interpessoais.",
        "Focar exclusivamente no debate filosófico sobre criatividade sem monitorar horários de despertar."
      ],
      correctIndex: 2,
      explanation: "A IPSRT (Ellen Frank) parte da hipótese dos zeitgebers sociais no Transtorno Bipolar: regularizar horários de dormir, acordar, alimentar-se e interagir socialmente (via Métrica de Ritmo Social), somado ao manejo de transições e conflitos interpessoais, prolonga a eutimia e reduz recaídas."
    },
    {
      id: "pat-problema-bipolar-e08",
      difficulty: "facil",
      question: "Qual afirmação descreve corretamente o papel da psicoterapia baseada em evidências no tratamento longitudinal do Transtorno Bipolar?",
      options: [
        "A psicoterapia substitui completamente a farmacoterapia estabilizadora na quase totalidade dos casos de TB Tipo I.",
        "A psicoterapia é contraindicada no Transtorno Bipolar por não apresentar benefício adicional sobre a medicação.",
        "A psicoterapia deve ser aplicada somente durante a internação hospitalar, encerrando-se logo após a alta.",
        "Atua como adjuvante essencial à farmacoterapia, melhorando adesão, detecção de pródromos, rotinas e funcionalidade."
      ],
      correctIndex: 3,
      explanation: "Diretrizes internacionais (CANMAT, NICE) e a metanálise de Miklowitz et al. (2021) demonstram que a farmacoterapia estabilizadora é a base do manejo do TB, mas combiná-la a psicoterapias estruturadas (Psicoeducação, IPSRT, FFT, TCC) reduz significativamente taxas de recaída, hospitalização e prejuízo funcional."
    },
    {
      id: "pat-problema-bipolar-e09",
      difficulty: "facil",
      question: "Qual comorbidade psiquiátrica apresenta altíssima prevalência no Transtorno Bipolar e associa-se diretamente a pior adesão, ciclagem mais grave e maior risco de suicídio?",
      options: [
        "Transtornos por Uso de Substâncias (especialmente álcool e estimulantes) e Transtornos de Ansiedade.",
        "Transtorno de Ruminação alimentar infantil sem impacto na vida adulta.",
        "Transtorno de Escoriação isolado sem alteração do sono ou impulsividade.",
        "Transtorno Específico da Aprendizagem restrito ao cálculo aritmético simples."
      ],
      correctIndex: 0,
      explanation: "Estudos epidemiológicos mostram altíssima comorbidade do Transtorno Bipolar com Transtornos por Uso de Substâncias (álcool, cannabis, cocaína — frequentemente como tentativa disfuncional de modular energia ou disforia) e Transtornos de Ansiedade, exigindo avaliação e tratamento integrados."
    },
    {
      id: "pat-problema-bipolar-e10",
      difficulty: "medio",
      question: "Ao avaliar um paciente em Episódio Depressivo Maior atual sem relato espontâneo de mania, qual conjunto de 'pistas clínicas' aumenta a suspeita de depressão bipolar subjacente (Goodwin & Jamison; Grande et al.)?",
      options: [
        "Início após os 55 anos, episódio único prolongado sem histórico familiar e ótima resposta ao primeiro ISRS.",
        "Início precoce (<25 anos), episódios recorrentes breves, características atípicas (hipersonia/hiperfagia), história familiar de TB e psicose puerperal.",
        "Presença exclusiva de medo específico de altura acompanhado de rituais de lavagem de mãos.",
        "Ausência total de alterações do sono ou apetite com curso linear estável há mais de dez anos."
      ],
      correctIndex: 1,
      explanation: "Embora não fechem sozinhas o diagnóstico (que exige hipomania ou mania confirmada), pistas como início precoce, múltiplos episódios depressivos, padrão atípico ou melancólico grave, episódios pós-parto, parentes de 1º grau com TB e agitação/insônia paradoxal com antidepressivos obrigam rastreio longitudinal minucioso de bipolaridade."
    },
    {
      id: "pat-problema-bipolar-e11",
      difficulty: "medio",
      question: "Na aplicação do DSM-5-TR ao Episódio Hipomaníaco, o que ocorre com o número mínimo de sintomas do Critério B quando o humor predominante é apenas irritável (em vez de elevado/expansivo)?",
      options: [
        "O diagnóstico de hipomania torna-se proibido quando o humor é irritável.",
        "Exige-se apenas 1 sintoma adicional do Critério B devido à gravidade da irritabilidade.",
        "O limiar mínimo sobe de 3 para 4 sintomas do Critério B, da mesma forma que no Episódio Maníaco.",
        "O tempo mínimo necessário reduz-se automaticamente de 4 dias para 24 horas consecutivas."
      ],
      correctIndex: 2,
      explanation: "Tanto no Episódio Maníaco quanto no Episódio Hipomaníaco do DSM-5-TR, exige-se ao menos 3 sintomas do Critério B quando o humor é elevado/expansivo, mas ao menos 4 sintomas simultâneos quando o humor é exclusivamente irritável — salvaguarda essencial contra falsos positivos."
    },
    {
      id: "pat-problema-bipolar-e12",
      difficulty: "medio",
      question: "Qual distinção clínica separa uma 'mania disfórica' de uma 'mania eufórica clássica' dentro do Transtorno Bipolar Tipo I?",
      options: [
        "A mania disfórica nunca preenche critérios para Bipolar Tipo I, sendo sempre classificada como ciclotimia.",
        "Na mania disfórica há redução extrema da energia e hipersonia prolongada sem irritabilidade.",
        "A mania eufórica ocorre exclusivamente em mulheres jovens; a mania disfórica restringe-se a idosos.",
        "Na mania disfórica predominam irritabilidade intensa, tensão, hostilidade ou sintomas depressivos concomitantes, mantendo energia elevada."
      ],
      correctIndex: 3,
      explanation: "Muitos episódios maníacos não são 'alegres': na mania disfórica (frequentemente qualificada com características mistas), o paciente exibe intensa irritabilidade, agressividade verbal, angústia e sofrimento subjetivo acoplados à aceleração ideativa, agitação e redução da necessidade de sono, com risco elevado de conflitos e suicídio."
    },
    {
      id: "pat-problema-bipolar-e13",
      difficulty: "medio",
      question: "Na psicose pós-parto (episódio agudo grave nas primeiras semanas após o parto com confusão, insônia severa, labilidade extrema e delírios frequentemente envolvendo o bebê), qual relação diagnóstica é mais fortemente apoiada pela literatura?",
      options: [
        "Forte associação com o espectro bipolar (frequente manifestação inaugural ou recidiva de TB), sendo emergência psiquiátrica.",
        "Trata-se de variação prolongada e benigna do baby blues sem risco para a mãe ou para o recém-nascido.",
        "Corresponde exclusivamente a obsessões egodistônicas de dano típicas do TOC perinatal com crítica íntegra.",
        "Indica invariavelmente Transtorno da Personalidade Histriônica desencadeado pelo estresse do puerpério."
      ],
      correctIndex: 0,
      explanation: "A psicose puerperal (início frequentemente nos primeiros dias a semanas pós-parto) está intimamente vinculada ao Transtorno Bipolar (e histórico prévio eleva drasticamente o risco em gestações futuras). Por acarretar risco real de suicídio e infanticídio delirante, exige manejo psiquiátrico emergencial imediato."
    },
    {
      id: "pat-problema-bipolar-e14",
      difficulty: "medio",
      question: "Na psicoeducação estruturada para Transtorno Bipolar (Colom & Vieta), qual é o objetivo prático de mapear com o paciente e familiares sua 'assinatura de recaída' (pródromos individuais)?",
      options: [
        "Substituir a consulta psiquiátrica por autoajuste livre de doses medicamentosas sem supervisão.",
        "Reconhecer sinais precoces específicos de cada polo (ex.: dormir 1h a menos, irritabilidade súbita) para ativar plano de ação antes da crise plena.",
        "Provar ao paciente que ele jamais alcançará períodos prolongados de eutimia ou autonomia laboral.",
        "Concentrar o monitoramento unicamente em episódios depressivos, ignorando sinais sutis de hipomania."
      ],
      correctIndex: 1,
      explanation: "Cada pessoa com TB tende a repetir padrões prodrômicos idiossincráticos antes de uma virada (como redução súbita do sono, aumento de compras, música em volume alto ou maior impaciência). Identificá-los precocemente com a rede de apoio permite intervenção rápida antes que o insight se deteriore na mania plena."
    },
    {
      id: "pat-problema-bipolar-e15",
      difficulty: "medio",
      question: "Qual mecanismo psicológico explica frequentemente a baixa adesão ao tratamento de manutenção no Transtorno Bipolar durante períodos de eutimia ou hipomania leve?",
      options: [
        "Apenas esquecimento aleatório sem qualquer vínculo com crenças sobre o transtorno ou efeitos subjetivos.",
        "A comprovação científica de que estabilizadores de humor só funcionam durante 30 dias após a crise.",
        "A vivência egossintônica da hipomania (saudade da energia/criatividade), estigma, negação na eutimia e efeitos adversos.",
        "A ausência completa de benefícios preventivos dos estabilizadores de humor após o primeiro episódio maníaco."
      ],
      correctIndex: 2,
      explanation: "A não adesão no TB (que atinge 40–50% dos pacientes em algum momento) é multifatorial: inclui ambivalência pela perda da euforia/produtividade hipomaníaca, sensação de 'estar curado' na eutimia, receio de estigma e efeitos colaterais. Entrevista Motivacional e Psicoeducação abordam abertamente esses fatores sem moralismo."
    },
    {
      id: "pat-problema-bipolar-e16",
      difficulty: "medio",
      question: "Em relação ao padrão sazonal no Transtorno Bipolar (DSM-5-TR), qual ciclicidade climática é mais frequentemente observada em estudos epidemiológicos?",
      options: [
        "Episódios maníacos concentrados exclusivamente em feriados comerciais sem relação com fotoperíodo.",
        "Ausência total de qualquer variação sazonal no Transtorno Bipolar, sendo o especificador restrito ao TDM.",
        "Piora simultânea de mania e depressão apenas durante dias chuvosos isolados no meio do verão.",
        "Maior incidência de episódios depressivos no outono/inverno e picos de mania/hipomania na primavera/verão."
      ],
      correctIndex: 3,
      explanation: "O especificador 'com padrão sazonal' aplica-se tanto ao TDM recorrente quanto aos Transtornos Bipolares I e II (em relação a ao menos um tipo de episódio). Variações no fotoperíodo (luz solar) influenciam diretamente o núcleo supraquiasmático e ritmos circadianos, associando-se a picos maníacos na primavera/verão e depressivos no outono/inverno."
    },
    {
      id: "pat-problema-bipolar-e17",
      difficulty: "medio",
      question: "Na Terapia Focada na Família (FFT) para o Transtorno Bipolar desenvolvida por David Miklowitz, quais componentes estruturam a intervenção familiar?",
      options: [
        "Psicoeducação sobre o TB, treino de comunicação clara não hostil e treino colaborativo de resolução de problemas.",
        "Afastamento temporário de todos os parentes por doze meses para evitar estímulos afetivos.",
        "Confrontação direta dos erros passados do paciente em sessões abertas para aumentar sua culpa produtiva.",
        "Delegação integral do controle financeiro e das decisões pessoais do adulto eutímico aos familiares."
      ],
      correctIndex: 0,
      explanation: "A FFT de Miklowitz (eficaz em adultos e adolescentes bipolares) reduz níveis de alta Emoção Expressa familiar (crítica, hostilidade e superenvolvimento) por meio de psicoeducação compartilhada, treinamento de comunicação construtiva e resolução conjunta de problemas cotidianos."
    },
    {
      id: "pat-problema-bipolar-e18",
      difficulty: "medio",
      question: "Qual critério separa o Transtorno Ciclotímico do Transtorno Bipolar Tipo II caso um adulto com 3 anos de ciclotimia desenvolva pela primeira vez um Episódio Depressivo Maior completo?",
      options: [
        "Mantém-se exclusivamente o diagnóstico de Transtorno Ciclotímico vitalício sem atualização diagnóstica.",
        "O diagnóstico muda conforme o episódio pleno surgido (um TDM após ciclotimia pode configurar TDM sobreposto ou, havendo hipomania plena, Bipolar II).",
        "O paciente passa automaticamente para Transtorno Bipolar Tipo I mesmo sem jamais ter tido mania.",
        "A ocorrência de TDM anula o histórico ciclotímico prévio e comprova ausência de espectro bipolar."
      ],
      correctIndex: 1,
      explanation: "No DSM-5-TR, o Transtorno Ciclotímico exige que NÃO tenham ocorrido episódios completos de mania, hipomania ou depressão maior durante os primeiros 2 anos (1 ano em jovens). Após esse período inicial, caso sobrevenha mania plena muda-se para TB I; se sobrevier hipomania + TDM, configura-se TB II (sendo o risco vitalício de progressão da ciclotimia para TB I/II de 15–50%)."
    },
    {
      id: "pat-problema-bipolar-e19",
      difficulty: "dificil",
      question: "Durante um Episódio Maníaco franco, um paciente de 29 anos afirma convictamente que agentes secretos controlam seus movimentos por ondas de rádio (delírio incongruente com o humor), sintoma que desaparece integralmente assim que a mania remite. Como o DSM-5-TR classifica o caso?",
      options: [
        "Esquizofrenia aguda, porque delírios de controle (passividade) são exclusivos do espectro esquizofrênico.",
        "Transtorno Esquizoafetivo tipo bipolar, independentemente de haver psicose fora do episódio maníaco.",
        "Transtorno Bipolar Tipo I, episódio maníaco com características psicóticas incongruentes com o humor.",
        "Transtorno Delirante persecutório comórbido a um episódio hipomaníaco leve."
      ],
      correctIndex: 2,
      explanation: "Tanto delírios congruentes (grandeza, poderes especiais) quanto incongruentes com o humor (perseguição bizarra, inserção/controle do pensamento) podem ocorrer na mania psicótica do TB Tipo I. Como a psicose restringiu-se estritamente ao episódio maníaco (sem ≥2 semanas de psicose em eutimia), o diagnóstico permanece Transtorno Bipolar Tipo I."
    },
    {
      id: "pat-problema-bipolar-e20",
      difficulty: "dificil",
      question: "O que as evidências neuropsicológicas longitudinais demonstram sobre o funcionamento cognitivo de pacientes com Transtorno Bipolar durante os períodos de eutimia?",
      options: [
        "Todos os pacientes bipolares recuperam invariavelmente 100% da performance cognitiva basal logo após a remissão.",
        "O Transtorno Bipolar provoca deterioração intelectual uniforme e rápida equivalente à Doença de Alzheimer em cinco anos.",
        "Déficits cognitivos na bipolaridade surgem exclusivamente como efeito colateral agudo de psicoterapias verbais.",
        "Parcela relevante apresenta déficits residuais sutis a moderados (atenção sustentada, memória verbal, funções executivas) associados ao número de episódios."
      ],
      correctIndex: 3,
      explanation: "Pesquisas contemporâneas (Vieta; Kapczinski; Torres et al.) demonstram que, embora muitos pacientes mantenham excelente funcionamento, uma proporção significativa exibe déficits neurocognitivos persistentes na eutimia (atenção, memória verbal e controle executivo), correlacionados à recorrência de episódios (carga alostática), reforçando a importância da profilaxia precoce e remediação funcional."
    },
    {
      id: "pat-problema-bipolar-e21",
      difficulty: "dificil",
      question: "Qual distinção diagnóstica fundamental separa o Transtorno Bipolar pediátrico clássico do Transtorno Disruptivo da Desregulação do Humor (TDDH) em crianças e adolescentes?",
      options: [
        "O TB pediátrico apresenta episódios discretos claros (mudança nítida da linha basal com euforia/grandiosidade e menor sono); o TDDH é irritabilidade crônica não episódica.",
        "O TDDH evolui quase invariavelmente para Transtorno Bipolar Tipo I na vida adulta jovem.",
        "O TB pediátrico exige apenas explosões de raiva frequentes sem qualquer alteração do sono ou da energia.",
        "Ambos respondem identicamente aos mesmos critérios longitudinais, diferindo apenas pelo sexo biológico da criança."
      ],
      correctIndex: 0,
      explanation: "Estudos longitudinais de Ellen Leibenluft mostraram que crianças com irritabilidade grave crônica e não episódica (TDDH) evoluem muito mais para transtornos depressivos e ansiosos na vida adulta do que para Transtorno Bipolar, ao passo que o TB pediátrico verdadeiro marca episódios discretos com mudança clara frente ao estado basal."
    },
    {
      id: "pat-problema-bipolar-e22",
      difficulty: "dificil",
      question: "Um homem de 58 anos, sem histórico psiquiátrico pessoal ou familiar, desenvolve abruptamente euforia desinibida, pressão de fala, grandiosidade e gastos impulsivos duas semanas após sofrer lesão vascular no lobo frontal direito. Qual hipótese diagnóstica do DSM-5-TR é prioritária?",
      options: [
        "Transtorno Bipolar Tipo I primário de início tardio sem vínculo causal com o evento neurológico.",
        "Transtorno Bipolar e Transtorno Relacionado Devido a Outra Condição Médica (mania secundária a lesão frontal direita).",
        "Transtorno da Personalidade Antissocial de início geriátrico desencadeado por estresse hospitalar.",
        "Transtorno Ciclotímico agudo exigindo observação por dois anos antes de qualquer investigação neurológica."
      ],
      correctIndex: 1,
      explanation: "Um primeiro episódio maníaco acima dos 50 anos ('mania de início tardio') obriga intensa investigação orgânica: lesões frontais/temporais direitas (AVC, tumores), esclerose múltipla, neurosífilis, hipertireoidismo e corticoides podem causar Transtorno Bipolar Devido a Outra Condição Médica ou Induzido por Medicamento."
    },
    {
      id: "pat-problema-bipolar-e23",
      difficulty: "dificil",
      question: "Em relação à epidemiologia e prevenção do suicídio no Transtorno Bipolar, qual evidência clínica tem maior destaque na literatura especializada (Goodwin & Jamison; Cipriani et al.)?",
      options: [
        "O risco de suicídio no Transtorno Bipolar é irrelevante quando comparado ao da população geral.",
        "A maioria das tentativas fatais no Transtorno Bipolar ocorre durante episódios hipomaníacos puramente eufóricos.",
        "O risco suicida é muito elevado (sobretudo na depressão e estados mistos), e o lítio apresenta robusta evidência de efeito antissuicida.",
        "A prescrição isolada de antidepressivos tricíclicos constitui a medida mais segura para reduzir suicídio bipolar."
      ],
      correctIndex: 2,
      explanation: "O Transtorno Bipolar figura entre as condições psiquiátricas com maior taxa de suicídio (especialmente em episódios depressivos, características mistas e logo após alta hospitalar). Metanálises (Cipriani et al.) consolidam o lítio como fármaco com efeito antissuicida consistente, associado a seguimento psicossocial contínuo e plano de segurança."
    },
    {
      id: "pat-problema-bipolar-e24",
      difficulty: "dificil",
      question: "Na prática psicológica com um paciente em mania moderada que apresenta insight severamente comprometido e se irrita ao ouvir que 'está em surto', qual postura técnica inicial melhor preserva a segurança e o vínculo?",
      options: [
        "Entrar em debate lógico prolongado até convencê-lo verbalmente de que todas as suas ideias são grandiosas e falsas.",
        "Incentivar seus projetos empresariais impulsivos para demonstrar empatia irrestrita e evitar frustração.",
        "Aplicar imediatamente técnicas intensas de exposição a traumas infantis para canalizar sua energia elevada.",
        "Manter ambiente calmo com poucos estímulos, validar desconfortos concretos (ex.: cansaço, conflitos), evitar embate e articular rede médica/familiar."
      ],
      correctIndex: 3,
      explanation: "Na fase maníaca aguda, a capacidade de insight e abstração crítica está comprometida e confrontos diretos escalam agitação e ruptura de vínculo. A conduta clínica recomendada prioriza redução de estimulação, comunicação clara e não confrontativa, foco em objetivos concretos compartilhados (como recuperar sono/tranquilidade) e articulação imediata com psiquiatria e rede de proteção."
    },
    {
      id: "pat-problema-bipolar-e25",
      difficulty: "dificil",
      question: "Uma paciente de 31 anos relata 'alternar de humor várias vezes no mesmo dia — acordo eufórica, fico furiosa às 14h quando meu namorado demora a responder e choro sentindo vazio às 19h', sem jamais ter ficado dias sem dormir com energia elevada. Por que NÃO aplicar o especificador 'ciclagem rápida' do Transtorno Bipolar?",
      options: [
        "Porque ciclagem rápida exige ≥4 episódios completos de humor em 12 meses (mania ≥7d, hipomania ≥4d ou TDM ≥14d), e esse padrão sugere reatividade afetiva de TPB.",
        "Porque ciclagem rápida só pode ser diagnosticada em pacientes acima de 50 anos com mais de dez internações.",
        "Porque o DSM-5-TR removeu completamente o especificador de ciclagem rápida na revisão de texto de 2022.",
        "Porque oscilações dentro de 24 horas definem automaticamente Transtorno Ciclotímico grave."
      ],
      correctIndex: 0,
      explanation: "Um dos erros diagnósticos mais comuns na clínica é rotular labilidade afetiva intradiária reativa a eventos interpessoais (característica do Transtorno da Personalidade Borderline) como 'bipolaridade de ciclagem rápida'. No DSM-5-TR, ciclagem rápida exige pelo menos 4 episódios sindrômicos plenos distintos ao longo de 12 meses."
    },
    {
      id: "pat-problema-bipolar-e26",
      difficulty: "dificil",
      question: "Por que o DSM-5-TR estipula que sintomas sobrepostos (como irritabilidade, distraibilidade e agitação psicomotora) NÃO devem ser contados isoladamente para preencher o especificador 'com características mistas' na mania ou depressão?",
      options: [
        "Porque irritabilidade e distraibilidade nunca ocorrem em episódios afetivos mistos na prática clínica.",
        "Porque são sintomas inespecíficos presentes em ambos os polos; o especificador exige ao menos 3 sintomas distintivos do polo oposto.",
        "Porque o especificador 'com características mistas' aplica-se exclusivamente à presença de alucinações visuais.",
        "Porque a contagem desses sintomas inespecíficos é reservada apenas para o diagnóstico de TDAH no adulto."
      ],
      correctIndex: 1,
      explanation: "Para evitar inflação de diagnósticos mistos por mera sobreposição sintomática, o DSM-5-TR exclui sintomas ambíguos compartilhados pelos dois polos (irritabilidade, insônia, distraibilidade, agitação) da contagem do polo oposto, exigindo ≥3 sintomas verdadeiramente específicos do polo contrário (ex.: grandiosidade, pressão de fala, fuga de ideias ou menor necessidade de sono durante a depressão)."
    }
  ]);

  // =========================================================================
  // 5. TRANSTORNO OBSESSIVO-COMPULSIVO E ESPECTRO — DSM-5-TR (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-toc", [
    {
      id: "pat-problema-toc-e01",
      difficulty: "facil",
      question: "Estudos fatoriais clássicos do Transtorno Obsessivo-Compulsivo (Mataix-Cols; Cordioli) agrupam a maioria das apresentações clínicas em quatro grandes dimensões temáticas. Quais são elas?",
      options: [
        "Contaminação/limpeza, dúvida/checagem, simetria/ordenação e pensamentos inaceitáveis ou tabus.",
        "Euforia grandiosa, fuga de ideias, hipersexualidade e gastos financeiros impulsivos.",
        "Flashbacks intrusivos, hipervigilância urbana, pesadelos recorrentes e amnésia lacunar.",
        "Alogia persistente, embotamento afetivo, flexibilidade cérea e vozes dialogantes."
      ],
      correctIndex: 0,
      explanation: "A heterogeneidade do TOC organiza-se empiricamente em quatro dimensões predominantes: contaminação/lavagem, dúvida/verificação de dano, simetria/ordenação/contagem e obsessões inaceitáveis (agressivas, sexuais ou religiosas) geralmente acopladas a rituais mentais ou checagens."
    },
    {
      id: "pat-problema-toc-e02",
      difficulty: "facil",
      question: "Qual instrumento clínico semiestruturado é considerado o padrão-ouro internacional para mensurar a gravidade e acompanhar a resposta terapêutica no TOC?",
      options: [
        "Escala de Depressão de Hamilton (HAM-D).",
        "Escala de Obsessões e Compulsões de Yale-Brown (Y-BOCS).",
        "Escala das Síndromes Positiva e Negativa (PANSS).",
        "Lista de Verificação de Psicopatia Revisada (PCL-R)."
      ],
      correctIndex: 1,
      explanation: "A Yale-Brown Obsessive-Compulsive Scale (Y-BOCS, Goodman et al.) avalia separadamente obsessões e compulsões quanto ao tempo consumido, interferência funcional, sofrimento, resistência e controle, sendo o instrumento de referência mundial na clínica e em ensaios sobre o TOC."
    },
    {
      id: "pat-problema-toc-e03",
      difficulty: "facil",
      question: "Na clínica do TOC, o que caracteriza o subtipo temático conhecido como 'escrupulosidade obsessiva'?",
      options: [
        "Prática religiosa comunitária regular que promove acolhimento e senso de pertencimento saudável.",
        "Obsessões exclusivamente voltadas à limpeza de superfícies metálicas e lavagem de roupas.",
        "Obsessões angustiantes e egodistônicas de pecado, blasfêmia ou falha moral acompanhadas de rituais de expiação.",
        "Rigidez ética egossintônica acompanhada de avareza e recusa em delegar tarefas no ambiente laboral."
      ],
      correctIndex: 2,
      explanation: "Na escrupulosidade do TOC, o paciente sofre com intrusões indesejadas de caráter blasfemo ou moral, reagindo com compulsões repetitivas (rezas exatas, confissões incessantes, pedido compulsivo de perdão) que excedem as normas de sua própria comunidade religiosa. A quarta opção remete ao TPOC."
    },
    {
      id: "pat-problema-toc-e04",
      difficulty: "facil",
      question: "Qual especificador específico o DSM-5-TR inclui no Transtorno Dismórfico Corporal (TDC) para designar a preocupação obsessiva de que a própria estrutura física é pequena demais ou insuficientemente musculosa?",
      options: [
        "Especificador com padrão restritivo calórico.",
        "Especificador com aquisição excessiva de suplementos.",
        "Especificador relacionado a tiques motores.",
        "Especificador com dismorfia muscular."
      ],
      correctIndex: 3,
      explanation: "O especificador 'com dismorfia muscular' do TDC (mais prevalente em homens, embora ocorra em todos os gêneros) caracteriza-se pela preocupação angustiante de parecer franzino ou pouco musculoso mesmo tendo corpo normal ou hipertrofiado, associando-se a dietas rígidas, treinos compulsivos e risco de abuso de esteroides anabolizantes."
    },
    {
      id: "pat-problema-toc-e05",
      difficulty: "facil",
      question: "No DSM-5-TR, qual especificador comportamental frequentemente acompanha o diagnóstico de Transtorno de Acumulação, além do especificador de nível de insight?",
      options: [
        "Com aquisição excessiva (compra compulsiva ou coleta de itens gratuitos desnecessários).",
        "Com características melancólicas e despertar precoce matinal.",
        "Com início restrito ao período do periparto nas primeiras quatro semanas.",
        "Com sintomas dissociativos de despersonalização e desrealização."
      ],
      correctIndex: 0,
      explanation: "Cerca de 80–90% dos indivíduos com Transtorno de Acumulação apresentam o especificador 'com aquisição excessiva', adquirindo compulsivamente objetos comprados, itens gratuitos ou até retirados do lixo para os quais não há espaço disponível nem utilidade prática real."
    },
    {
      id: "pat-problema-toc-e06",
      difficulty: "facil",
      question: "Na clínica da Tricotilomania e do Transtorno de Escoriação (skin-picking), o que diferencia o padrão comportamental 'focado' do padrão 'automático'?",
      options: [
        "O focado ocorre apenas durante o sono profundo; o automático ocorre somente diante de espelhos iluminados.",
        "O focado envolve atenção consciente para regular tensão ou buscar fio/imperfeição; o automático ocorre distraidamente durante tarefas passivas.",
        "O focado caracteriza intenção suicida direta; o automático caracteriza delírio parasitário de infestação.",
        "O focado remite espontaneamente sem terapia; o automático responde exclusivamente a cirurgias plásticas."
      ],
      correctIndex: 1,
      explanation: "Na maioria dos pacientes com Tricotilomania ou Transtorno de Escoriação coexistem dois estilos: o estilo focado (intencional, visando aliviar tensão, ansiedade ou simetria tátil) e o estilo automático (sem consciência plena, ao assistir TV, dirigir ou ler), orientando estratégias distintas na reversão de hábitos."
    },
    {
      id: "pat-problema-toc-e07",
      difficulty: "facil",
      question: "Além das compulsões ativas, qual papel funcional desempenha a 'esquiva passiva' (como evitar facas, banheiros públicos ou noticiários violentos) no curso do TOC?",
      options: [
        "Atua como proteção saudável definitiva que promove extinção espontânea das obsessões em poucas semanas.",
        "Não interfere na gravidade do TOC, motivo pelo qual não precisa ser incluída na hierarquia terapêutica.",
        "Funciona como reforço negativo que impede o enfrentamento dos gatilhos, mantendo o medo e estreitando a vida.",
        "Indica automaticamente transição do TOC para um diagnóstico de Transtorno da Personalidade Esquizoide."
      ],
      correctIndex: 2,
      explanation: "No TOC, evitar estímulos disparadores (esquiva passiva) tem a mesma função mantenedora das compulsões: alivia a angústia a curto prazo, mas impede a desconfirmação da ameaça e amplia progressivamente o repertório de restrições cotidianas, devendo ser mapeada e enfrentada na EPR."
    },
    {
      id: "pat-problema-toc-e08",
      difficulty: "facil",
      question: "Qual circuito neuroanatômico é mais consistentemente implicado pelos estudos de neuroimagem funcional na fisiopatologia do Transtorno Obsessivo-Compulsivo?",
      options: [
        "Circuito exclusivo do bulbo olfatório e tronco encefálico posterior.",
        "Circuito motor periférico restrito à medula espinal cervical e cerebelo.",
        "Circuito visual primário do lobo occipital sem participação pré-frontal.",
        "Circuito cortico-estriado-tálamo-cortical (CETC), envolvendo córtex orbitofrontal, cingulado anterior e estriado."
      ],
      correctIndex: 3,
      explanation: "Estudos de neuroimagem funcional (Baxter; Saxena; Rauch) associam consistentemente o TOC à hiperatividade do circuito cortico-estriado-tálamo-cortical (CETC) — especialmente córtex orbitofrontal, giro cingulado anterior e núcleo caudado — com normalização parcial documentada após TCC/EPR ou ISRS."
    },
    {
      id: "pat-problema-toc-e09",
      difficulty: "facil",
      question: "Na avaliação clínica de pacientes com Tricotilomania, por que é indispensável investigar ativamente o comportamento de ingerir os fios arrancados (tricofagia)?",
      options: [
        "Pelo risco médico potencialmente grave de formação de tricobezoar (massa capilar gastrointestinal) e obstrução intestinal.",
        "Porque a tricofagia exclui automaticamente o diagnóstico de Tricotilomania no DSM-5-TR.",
        "Porque ingerir cabelos comprova a presença de Esquizofrenia hebefrênica de início infantil.",
        "Porque indica que o transtorno é puramente estético e não requer avaliação multidisciplinar."
      ],
      correctIndex: 0,
      explanation: "Uma parcela dos pacientes com Tricotilomania manipula oralmente ou ingere os fios (tricofagia), podendo desenvolver tricobezoares no estômago ou intestino (como na Síndrome de Rapunzel), complicação cirúrgica grave que exige investigação médica imediata e acompanhamento psicológico integrado."
    },
    {
      id: "pat-problema-toc-e10",
      difficulty: "medio",
      question: "No modelo cognitivo do TOC proposto por Paul Salkovskis (1985), qual avaliação disfuncional transforma pensamentos intrusivos normais (que quase todos têm) em obsessões clínicas angustiantes?",
      options: [
        "A atribuição da origem do pensamento a ondas eletromagnéticas emitidas por terceiros.",
        "A interpretação de responsabilidade pessoal inflada pelo dano potencial e pelo dever absoluto de preveni-lo.",
        "A indiferença afetiva frente ao conteúdo do pensamento sem qualquer tentativa de neutralização.",
        "A certeza otimista de que nenhum acidente poderá jamais ocorrer no ambiente doméstico."
      ],
      correctIndex: 1,
      explanation: "Salkovskis demonstrou que intrusões cognitivas são universais na população geral; no TOC, o paciente avalia o pensamento intrusivo sob o prisma da 'responsabilidade inflada' ('se pensei nisso e não agir para impedir, serei inteiramente culpado pela tragédia'), disparando angústia e compulsões."
    },
    {
      id: "pat-problema-toc-e11",
      difficulty: "medio",
      question: "O Grupo de Trabalho sobre Cognições Obsessivas (OCCWG) sintetizou seis domínios centrais de crenças mantenedoras no TOC. Qual opção reúne domínios pertencentes a esse modelo?",
      options: [
        "Grandiosidade irrestrita, senso de direito interpessoal, desconfiança paranoide e impulsividade eufórica.",
        "Tríade cognitiva de desamparo, autodepreciação melancólica, retardo motor e piora matinal.",
        "Responsabilidade inflada, superestimação da ameaça, intolerância à incerteza, perfeccionismo e controle dos pensamentos.",
        "Esquema de abandono, medo de rejeição amorosa, vazio crônico e idealização instável de terceiros."
      ],
      correctIndex: 2,
      explanation: "O Obsessive Compulsive Cognitions Working Group (OCCWG) validou seis domínios nucleares de crenças obsessivas (avaliados pelo OBQ-44): responsabilidade inflada, superestimação da ameaça, perfeccionismo, intolerância à incerteza, importância excessiva atribuída aos pensamentos (incluindo FPA) e necessidade rígida de controlá-los."
    },
    {
      id: "pat-problema-toc-e12",
      difficulty: "medio",
      question: "Na clínica do TOC de início precoce (especialmente no subtipo relacionado a tiques), o que são os chamados 'fenômenos sensoriais' descritos por Miguel et al.?",
      options: [
        "Alucinações auditivas dialogantes que comentam o comportamento do paciente em terceira pessoa.",
        "Perdas súbitas da visão periférica ou da audição sem causa neurológica identificável.",
        "Delírios somáticos fixos de que órgãos internos pararam de funcionar permanentemente.",
        "Sensações físicas desconfortáveis, urgências táteis ou percepção de incompletude ('not just right') que precedem a compulsão."
      ],
      correctIndex: 3,
      explanation: "Pesquisadores brasileiros e internacionais (Eurípedes Miguel et al.) descreveram os fenômenos sensoriais como sensações corporais desconfortáveis, energia acumulada ou sensação de incompletude ('não está exatamente certo') que antecedem compulsões de simetria/toque mesmo sem medo catastrófico explícito, sendo muito prevalentes no TOC relacionado a tiques."
    },
    {
      id: "pat-problema-toc-e13",
      difficulty: "medio",
      question: "Qual alteração diagnóstica relevante foi promovida pelo DSM-5 (e mantida no DSM-5-TR) nos critérios da Tricotilomania em comparação com o DSM-IV?",
      options: [
        "Retirou-se a exigência obrigatória de tensão crescente antes e alívio/prazer após arrancar os fios, além de movê-la para o capítulo do TOC.",
        "Passou-se a exigir que o paciente arranque cabelos apenas na presença de familiares para confirmar o diagnóstico.",
        "Transferiu-se a Tricotilomania do espectro obsessivo para o capítulo dos Transtornos Psicóticos Breves.",
        "Exigiu-se que a perda capilar decorra obrigatoriamente de delírios somáticos sobre parasitas no couro cabeludo."
      ],
      correctIndex: 0,
      explanation: "Estudos empíricos mostraram que parcela expressiva dos pacientes com Tricotilomania arranca cabelos de modo automático sem relatar o ciclo clássico de tensão-alívio; por isso o DSM-5/5-TR eliminou esse requisito obrigatório e realocou o transtorno dos Transtornos do Controle de Impulsos para o espectro do TOC."
    },
    {
      id: "pat-problema-toc-e14",
      difficulty: "medio",
      question: "Uma jovem com Transtorno Dismórfico Corporal (TDC) acredita que sua pele possui cicatrizes horríveis (imperceptíveis a terceiros) e tem certeza de que estranhos no metrô riem especificamente do seu rosto (ideias de referência). Como o DSM-5-TR classifica esse quadro sem outros sintomas psicóticos?",
      options: [
        "Esquizofrenia paranoide, pois ideias de referência excluem automaticamente o diagnóstico de TDC.",
        "Transtorno Dismórfico Corporal com insight ausente/crenças delirantes, sem exigir diagnóstico psicótico separado.",
        "Transtorno de Ansiedade Social leve, uma vez que não existe defeito físico objetivo observável.",
        "Transtorno Delirante persecutório puro independente da preocupação com a aparência física."
      ],
      correctIndex: 1,
      explanation: "Ideias ou delírios de referência centrados no suposto defeito físico são muito frequentes no TDC (Phillips). O DSM-5-TR determina que, mesmo quando a convicção sobre a falha corporal atinge grau delirante, o caso deve ser codificado como 'TDC com insight ausente/crenças delirantes', e não como Esquizofrenia ou Transtorno Delirante."
    },
    {
      id: "pat-problema-toc-e15",
      difficulty: "medio",
      question: "Ao avaliar lesões cutâneas repetitivas compatíveis com Transtorno de Escoriação (skin-picking), qual diagnóstico diferencial médico e psiquiátrico precisa ser descartado criteriosamente?",
      options: [
        "Apenas alergia sazonal leve sem prurido ou lesão dermatológica ativa.",
        "Exclusivamente Transtorno da Personalidade Dependente em crise de separação.",
        "Condições dermatológicas (escabiose, eczema), uso de estimulantes (cocaína/metanfetamina) e delírio de infestação parasitária.",
        "Apenas deficiência visual periférica que impeça o paciente de inspecionar a própria pele."
      ],
      correctIndex: 2,
      explanation: "O Critério D do Transtorno de Escoriação no DSM-5-TR exige excluir causas dermatológicas pruriginosas (escabiose, psoríase, dermatite), efeitos fisiológicos de substâncias (cocaína/anfetaminas causam formigamento/escoriação) e outros transtornos mentais — especialmente delírios/alucinações táteis de infestação parasitária (Síndrome de Ekbom) e tentativas de 'corrigir defeito' no TDC."
    },
    {
      id: "pat-problema-toc-e16",
      difficulty: "medio",
      question: "Qual critério clínico separa o Transtorno de Acumulação primário do acúmulo residencial observado em um paciente com Depressão Maior grave ou Demência avançada?",
      options: [
        "No Transtorno de Acumulação primário a casa permanece limpa e vazia, diferindo dos outros quadros.",
        "Na Demência e na Depressão o paciente sente pavor intenso ao descartar itens por apego utilitário consciente.",
        "Não há diferença clínica prática, pois qualquer imóvel desorganizado fecha critérios de Transtorno de Acumulação.",
        "No Transtorno de Acumulação há dificuldade ativa e angustiante em descartar; na depressão/demência há acúmulo passivo por abulia ou déficit executivo."
      ],
      correctIndex: 3,
      explanation: "No Transtorno de Acumulação primário (Frost & Hartl; DSM-5-TR), o acúmulo é ativo e sustentado por intenso sofrimento frente ao descarte, apego emocional ou crenças de utilidade/responsabilidade sobre os objetos; já na depressão grave (abulia/fadiga) ou demência, ocorre negligência passiva sem angústia específica ao jogar lixo fora."
    },
    {
      id: "pat-problema-toc-e17",
      difficulty: "medio",
      question: "Em comparação com o tratamento farmacológico do Transtorno Depressivo Maior, quais duas particularidades caracterizam o uso de ISRS (ou clomipramina) no TOC segundo diretrizes clínicas (APA, NICE, Cordioli)?",
      options: [
        "Costumam exigir doses mais elevadas e período maior de avaliação da resposta (cerca de 8 a 12 semanas em dose plena).",
        "Exigem doses sub-terapêuticas mínimas com remissão completa esperada nas primeiras 72 horas de uso.",
        "São contraindicados em combinação com Exposição e Prevenção de Respostas por anularem a aprendizagem.",
        "Devem ser substituídos de imediato por benzodiazepínicos em monoterapia após duas semanas sem melhora."
      ],
      correctIndex: 0,
      explanation: "A farmacoterapia de primeira linha para o TOC (ISRS e, como segunda linha pela tolerabilidade, clomipramina) apresenta perfil dose-resposta diferente da depressão: frequentemente demanda doses mais altas (faixa superior aprovada) e latência de 8 a 12 semanas para avaliar eficácia adequada, sendo sinérgica com a TCC/EPR."
    },
    {
      id: "pat-problema-toc-e18",
      difficulty: "medio",
      question: "Um paciente teme contrair uma doença fatal ao encostar em maçanetas, mas relata que basta lavar as mãos exatamente sete vezes com sabão neutro pensando em uma cor pura para se sentir temporariamente protegido, mantendo vida restrita por rituais diários. Como distinguir esse quadro de uma Fobia Específica ou do Transtorno de Ansiedade de Doença?",
      options: [
        "Trata-se de Fobia Específica pura, pois envolve medo de estímulo ambiental concreto.",
        "A presença de rituais neutralizadores mágicos/excessivos e obsessões intrusivas de contaminação caracteriza TOC.",
        "Configura Transtorno de Ansiedade de Doença porque o temor final envolve adoecimento físico.",
        "Configura Transtorno de Sintomas Somáticos pela presença de preocupação relacionada à saúde."
      ],
      correctIndex: 1,
      explanation: "No Transtorno de Ansiedade de Doença (antiga hipocondria), a preocupação foca ter ou contrair doença grave com checagens corporais/médicas sem rituais mágicos ou contagens rígidas; na Fobia Específica predomina esquiva situacional sem compulsões elaboradas. Obsessões intrusivas acopladas a rituais neutralizadores excessivos/mágicos definem TOC."
    },
    {
      id: "pat-problema-toc-e19",
      difficulty: "dificil",
      question: "À luz do Modelo de Aprendizagem Inibitória de Michelle Craske aplicado à Exposição e Prevenção de Respostas (EPR) no TOC, qual mudança técnica supera a antiga dependência exclusiva da 'habituação da ansiedade dentro da sessão'?",
      options: [
        "Encerrar a exposição somente quando a ansiedade do paciente chegar obrigatoriamente a zero em todas as tentativas.",
        "Fornecer reasseguramento verbal contínuo durante a exposição para manter a ansiedade abaixo de 20 na escala SUDS.",
        "Focar na violação máxima das expectativas catastróficas, tolerância à incerteza e variabilidade de contextos sem rituais.",
        "Substituir todas as exposições comportamentais por técnicas de respiração profunda para eliminar qualquer desconforto."
      ],
      correctIndex: 2,
      explanation: "Craske et al. (2014) demonstraram que a redução da ansiedade durante a sessão não prediz isoladamente a melhora a longo prazo; o mecanismo crítico é construir novas associações inibitórias fortes mediante violação de expectativas ('não lavei e o desastre não ocorreu' / 'suporto a dúvida sem ritualizar'), remoção de sinais de segurança e prática em contextos variados."
    },
    {
      id: "pat-problema-toc-e20",
      difficulty: "dificil",
      question: "Por que a tentativa esforçada de um paciente com TOC de 'expulsar ou suprimir voluntariamente' pensamentos obsessivos tabus tende a agravar o quadro, segundo a psicologia experimental de Daniel Wegner?",
      options: [
        "Porque a supressão voluntária apaga memórias autobiográficas antigas gerando confabulação compensatória.",
        "Porque pensamentos suprimidos transformam-se irreversivelmente em alucinações auditivas verdadeiras.",
        "Porque o esforço mental de supressão reduz o consumo de energia cortical e induz hipersonia diurna.",
        "Pelo 'efeito rebote' do processo irônico: monitorar continuamente se o pensamento voltou mantém o conteúdo hiperacessível."
      ],
      correctIndex: 3,
      explanation: "No clássico paradigma do 'urso branco' de Daniel Wegner, o sistema cognitivo de monitoramento inconsciente precisa checar constantemente se o pensamento proibido está ausente — o que paradoxalmente o reativa com maior frequência e intensidade (efeito rebote), reforçando a crença do TOC de 'perda de controle mental'."
    },
    {
      id: "pat-problema-toc-e21",
      difficulty: "dificil",
      question: "Qual critério diferencial fino separa a ruminação típica do Transtorno Depressivo Maior das obsessões mentais (especialmente de dúvida ou culpa) no Transtorno Obsessivo-Compulsivo?",
      options: [
        "Na depressão a ruminação é mais egossintônica e focada em perdas/fracassos passados sem compulsões neutralizadoras; no TOC é intrusiva, egodistônica e acoplada a rituais.",
        "Na depressão a ruminação envolve exclusivamente imagens visuais violentas; no TOC restringe-se a queixas sobre sono.",
        "O DSM-5-TR impede que TOC e Episódio Depressivo Maior coexistam no mesmo paciente em qualquer momento.",
        "No TOC não há envolvimento emocional negativo diante dos pensamentos, ao contrário da ruminação depressiva."
      ],
      correctIndex: 0,
      explanation: "Embora TOC e TDM apresentem altíssima comorbidade (frequentemente a depressão surge secundariamente ao desgaste do TOC), a ruminação depressiva é vivida como reflexão congruente com o humor sobre fracassos e desvalor, enquanto as obsessões do TOC irrompem como intrusões egodistônicas que disparam urgência de neutralização compulsiva."
    },
    {
      id: "pat-problema-toc-e22",
      difficulty: "dificil",
      question: "Na abordagem clínica e intersetorial do Transtorno de Acumulação grave, por que intervenções abruptas de 'limpeza compulsória' (esvaziar a residência à força sem engajamento terapêutico) são fortemente desaconselhadas?",
      options: [
        "Porque promovem cura definitiva imediata, dispensando acompanhamento psicológico posterior.",
        "Porque provocam sofrimento traumático intenso, ruptura da aliança e quase sempre rápida reacumulação se não houver TCC focada em descarte e redução de danos.",
        "Porque o Transtorno de Acumulação responde exclusivamente a altas doses de antipsicóticos sedativos.",
        "Porque objetos acumulados nunca oferecem riscos sanitários ou de incêndio, dispensando qualquer plano de segurança."
      ],
      correctIndex: 1,
      explanation: "Estudos clínicos de Frost & Steketee demonstram que mutirões de limpeza forçada sem consentimento violam o vínculo terapêutico, geram desespero agudo e raramente impedem a reacumulação meses depois. O manejo eficaz combina Entrevista Motivacional, TCC específica para acumulação, treino de tomada de decisão/descarte e estratégia intersetorial de redução de danos."
    },
    {
      id: "pat-problema-toc-e23",
      difficulty: "dificil",
      question: "Qual intervenção comportamental estruturada constitui a primeira linha psicoterápica baseada em evidências para Tricotilomania e Transtorno de Escoriação (skin-picking)?",
      options: [
        "Exposição a germes com prevenção de lavagem de mãos durante sessões diárias.",
        "Psicoeducação isolada sem automonitoramento ou modificação de gatilhos ambientais.",
        "Treinamento de Reversão de Hábitos (HRT — conscientização, resposta competitiva e suporte) frequentemente integrado ao modelo ComB ou ACT.",
        "Interpretação simbólica de sonhos combinada à suspensão de qualquer registro de frequência do hábito."
      ],
      correctIndex: 2,
      explanation: "Diferentemente do TOC clássico (EPR), a primeira linha psicoterápica para BFRBs (Tricotilomania e Escoriação) é o Treinamento de Reversão de Hábitos (Azrin & Nunn) — treino de conscientização de sinais precursores, resposta competitiva fisicamente incompatível (ex.: fechar punhos por 1 minuto) e controle de estímulos — frequentemente ampliado pelo modelo ComB (Mansueto) e ACT."
    },
    {
      id: "pat-problema-toc-e24",
      difficulty: "dificil",
      question: "Na avaliação clínica de um paciente que apresenta movimentos repetitivos complexos (tocar objetos três vezes e alinhar ombros), qual critério ajuda a diferenciar 'tiques complexos' (Síndrome de Tourette) de 'compulsões motoras do TOC'?",
      options: [
        "Tiques complexos ocorrem exclusivamente durante o sono; compulsões ocorrem apenas sob observação médica.",
        "Tiques complexos exigem obrigatoriamente delírios persecutórios; compulsões ocorrem sem ansiedade alguma.",
        "Não existe diferença semiológica nem neurobiológica, sendo os dois termos sinônimos exatos no DSM-5-TR.",
        "Tiques são geralmente mais breves, estereotipados e guiados por urgência sensorial premonitória sem pensamento temático; compulsões seguem obsessão ou regra rígida."
      ],
      correctIndex: 3,
      explanation: "Embora ambos possam coexistir no TOC relacionado a tiques, os tiques complexos tendem a ser menos elaborados, mais súbitos e desencadeados por urgência física premonitória localizada (como um 'comichão' interno) sem narrativa cognitiva catastrófica, enquanto compulsões clássicas têm caráter intencional voltado a neutralizar obsessão ou cumprir regra rígida."
    },
    {
      id: "pat-problema-toc-e25",
      difficulty: "dificil",
      question: "Qual critério fenomenológico e funcional separa o TOC de transtornos impulsivos ou aditivos (como Transtorno do Jogo ou Cleptomania), impedindo confundir 'compulsão' no sentido popular com a compulsão clínica do TOC?",
      options: [
        "No TOC a compulsão é egodistônica e visa neutralizar medo/desconforto (reforço negativo); nas adições/impulsos busca-se inicialmente prazer, excitação ou gratificação (reforço positivo).",
        "No Transtorno do Jogo há sempre medo obsessivo de contaminação microbiana precedendo cada aposta.",
        "No TOC o paciente sente euforia prazerosa intensa durante a execução de seus rituais de lavagem ou checagem.",
        "O DSM-5-TR classifica o Transtorno do Jogo e a Cleptomania dentro do capítulo do TOC e Transtornos Relacionados."
      ],
      correctIndex: 0,
      explanation: "No uso cotidiano chama-se qualquer excesso de 'compulsão' (jogos, compras, comida), mas na psicopatologia (DSM-5-TR; Cordioli) as compulsões do TOC não são prazerosas em si: funcionam por reforço negativo para aliviar angústia obsessiva ou incompletude, diferindo do ciclo de recompensa/excitação inicial de adições e transtornos de controle de impulsos."
    },
    {
      id: "pat-problema-toc-e26",
      difficulty: "dificil",
      question: "No espectro do Transtorno Dismórfico Corporal (TDC), o que caracteriza a apresentação clínica conhecida como 'TDC por procuração' (BDD by proxy), descrita no DSM-5-TR?",
      options: [
        "A falsificação deliberada de lesões dermatológicas em terceiros para obter atenção em serviços hospitalares.",
        "A preocupação obsessiva e angustiante com um defeito físico percebido (mínimo ou inexistente) na aparência de outra pessoa, como filho ou cônjuge.",
        "A recusa absoluta em olhar para o rosto de outras pessoas durante entrevistas clínicas ou encontros sociais.",
        "A delegação do diagnóstico dermatológico exclusivamente a familiares sem avaliação psicológica prévia."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR descreve o TDC por procuração (BDD by proxy) como uma forma em que o indivíduo fica obsessivamente preocupado com supostos defeitos na aparência de outra pessoa (frequentemente cônjuge, filho ou parente), realizando checagens, comparações e pressões por procedimentos estéticos que geram intenso sofrimento e conflito relacional."
    }
  ]);

  // =========================================================================
  // 6. ESQUIZOFRENIA & ESPECTRO DA PSICOSE — DSM-5-TR (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-esquizofrenia", [
    {
      id: "pat-problema-esquizofrenia-e01",
      difficulty: "facil",
      question: "Ao cunhar o termo 'Esquizofrenia' em 1911, quais quatro 'sintomas fundamentais' (os clássicos '4 As') foram descritos por Eugen Bleuler como núcleo do transtorno?",
      options: [
        "Alucinações visuais, agitação motora, amnésia lacunar e ansiedade fóbica.",
        "Aprosexia global, anosognosia total, apraxia ideomotora e afasia receptiva.",
        "Afrouxamento das Associações, alteração do Afeto, Ambivalência e Autismo (retraimento ao mundo interno).",
        "Acatisia intensa, anorexia melancólica, abulia transitória e alucinose crítica."
      ],
      correctIndex: 2,
      explanation: "Eugen Bleuler considerava delírios e alucinações sintomas 'acessórios' (pois ocorrem também em outras psicoses) e definiu os 4 As como sintomas fundamentais da esquizofrenia: desorganização das Associações, embotamento/incongruência do Afeto, Ambivalência afetivo-volitiva e Autismo (desconexão da realidade compartilhada)."
    },
    {
      id: "pat-problema-esquizofrenia-e02",
      difficulty: "facil",
      question: "O que exige o Critério B da Esquizofrenia no DSM-5-TR em relação ao impacto funcional do transtorno?",
      options: [
        "Preservação integral do desempenho profissional e acadêmico durante toda a fase ativa da doença.",
        "Declínio acentuado em trabalho, relações ou autocuidado abaixo do nível prévio (ou falha em atingir o esperado na juventude).",
        "Incapacidade laboral irreversível e permanente que proíbe qualquer reinserção comunitária futura.",
        "Comprovação obrigatória de queda superior a trinta pontos no quociente intelectual em teste padronizado."
      ],
      correctIndex: 1,
      explanation: "O Critério B do DSM-5-TR exige comprometimento funcional relevante em uma ou mais áreas principais (trabalho, relações interpessoais ou autocuidado) acentuadamente abaixo do nível anterior ao início — ou, quando o início ocorre na infância/adolescência, incapacidade de alcançar o nível esperado de desenvolvimento."
    },
    {
      id: "pat-problema-esquizofrenia-e03",
      difficulty: "facil",
      question: "Entre os cinco domínios de sintomas negativos da Esquizofrenia, como se definem respectivamente 'avolição' e 'alogia'?",
      options: [
        "Avolição é o excesso de fala acelerada; alogia é a criação de palavras inéditas e bizarras.",
        "Avolição é o medo de ambientes abertos; alogia é a repetição automática das falas do entrevistador.",
        "Avolição é a perda da memória recente; alogia é a convicção delirante de ser perseguido.",
        "Avolição é a redução marcante de iniciativa em atividades dirigidas a metas; alogia é o empobrecimento da produção verbal."
      ],
      correctIndex: 3,
      explanation: "No DSM-5-TR e em Dalgalarrondo, a avolição traduz redução severa da motivação e iniciação espontânea de atividades com propósito (o paciente permanece longos períodos inativo), enquanto a alogia manifesta-se por redução da fluência e produtividade do discurso (respostas muito breves, lacônicas e vazias)."
    },
    {
      id: "pat-problema-esquizofrenia-e04",
      difficulty: "facil",
      question: "Na comparação entre o DSM-5-TR e a CID-11 para o diagnóstico de Esquizofrenia, qual é a principal diferença no requisito de duração total dos sintomas?",
      options: [
        "O DSM-5-TR exige ≥6 meses totais (com ≥1 mês ativo); a CID-11 exige ≥1 mês de sintomas característicos.",
        "A CID-11 exige ≥2 anos contínuos de sintomas; o DSM-5-TR exige apenas 7 dias consecutivos.",
        "O DSM-5-TR dispensa qualquer critério temporal; a CID-11 exige obrigatoriamente internação prévia.",
        "Ambos os manuais exigem exatamente 12 meses contínuos de delírios e alucinações sem tratamento."
      ],
      correctIndex: 0,
      explanation: "Essa é uma diferença clássica entre os dois sistemas: o DSM-5-TR mantém o prazo total de 6 meses (classificando quadros de 1 a <6 meses como Transtorno Esquizofreniforme), enquanto a CID-11 elimina a categoria 'esquizofreniforme' e permite o diagnóstico de Esquizofrenia após ≥1 mês de sintomas característicos."
    },
    {
      id: "pat-problema-esquizofrenia-e05",
      difficulty: "facil",
      question: "No DSM-5-TR, quais especificadores de contexto podem acompanhar o diagnóstico de Transtorno Psicótico Breve (duração de ≥1 dia e <1 mês com recuperação plena)?",
      options: [
        "Com padrão sazonal, com ciclagem rápida e com dismorfia muscular.",
        "Com estressor(es) marcante(s) ('psicose reativa breve'), sem estressor(es) marcante(s) ou com início no periparto.",
        "Com insight excelente, com tiques vocais e com aquisição excessiva.",
        "Com características melancólicas, com hipersonia atípica e com agorafobia."
      ],
      correctIndex: 1,
      explanation: "O Transtorno Psicótico Breve no DSM-5-TR pode ser especificado como 'com estressor(es) marcante(s)' (tradicionalmente chamada psicose reativa breve), 'sem estressor(es) marcante(s)' ou 'com início no periparto' (durante a gestação ou até 4 semanas pós-parto), além de poder cursar com catatonia."
    },
    {
      id: "pat-problema-esquizofrenia-e06",
      difficulty: "facil",
      question: "No Transtorno Delirante do DSM-5-TR, um paciente tem convicção inabalável de que uma celebridade de televisão está secretamente apaixonada por ele e lhe envia sinais velados no telejornal. Qual subtipo descreve esse delírio?",
      options: [
        "Subtipo ciumento (Síndrome de Otelo).",
        "Subtipo somático (delírio hipocondríaco/infestação).",
        "Subtipo erotomaníaco (Síndrome de Clérambault).",
        "Subtipo persecutório sistematizado clássico."
      ],
      correctIndex: 2,
      explanation: "No Transtorno Delirante tipo erotomaníaco (classicamente descrito como Síndrome de Clérambault), o tema central é a convicção delirante de que outra pessoa — frequentemente de status elevado ou celebridade — está apaixonada pelo sujeito, podendo gerar tentativas persistentes de contato ou vigilância."
    },
    {
      id: "pat-problema-esquizofrenia-e07",
      difficulty: "facil",
      question: "Qual mudança histórica importante separa a concepção original de Emil Kraepelin ('demência precoce') da compreensão científica atual sobre o prognóstico da Esquizofrenia?",
      options: [
        "Comprovou-se que todos os pacientes evoluem inevitavelmente para demência cortical irreversível em dois anos.",
        "Confirmou-se que a esquizofrenia ocorre apenas em adolescentes com menos de quinze anos de idade.",
        "Verificou-se que os antipsicóticos curam definitivamente a condição após trinta dias de uso contínuo.",
        "Estudos longitudinais mostraram curso heterogêneo: muitos alcançam remissão parcial/plena e autonomia com cuidado integrado."
      ],
      correctIndex: 3,
      explanation: "Embora Kraepelin tenha criado um marco nosológico vital, sua visão de deterioração progressiva inevitável ('demência precoce') foi refutada por coortes longitudinais (como os estudos da OMS e de Harding): o curso é heterogêneo, e cuidado precoce, psicossocial e contínuo viabiliza recuperação clínica e funcional significativa."
    },
    {
      id: "pat-problema-esquizofrenia-e08",
      difficulty: "facil",
      question: "Na organização da Rede de Atenção Psicossocial (RAPS) brasileira no SUS, qual é o papel estratégico dos Centros de Atenção Psicossocial (CAPS) no cuidado de pessoas com Esquizofrenia?",
      options: [
        "Oferecer cuidado territorial comunitário multiprofissional, projeto terapêutico singular, suporte à crise e reinserção social.",
        "Promover isolamento asilar de longa permanência para afastar pacientes psicóticos do convívio familiar e comunitário.",
        "Restringir o atendimento exclusivamente à renovação de receitas médicas sem oficinas, escuta ou apoio familiar.",
        "Substituir as unidades de emergência clínica geral no tratamento de infecções agudas e traumatismos."
      ],
      correctIndex: 0,
      explanation: "Alinhados à Reforma Psiquiátrica (Lei 10.216/2001) e às evidências de reabilitação psicossocial, os CAPS articulam cuidado em liberdade por meio de Projetos Terapêuticos Singulares (PTS), acompanhamento multiprofissional, grupos familiares, matriciamento e promoção de cidadania e autonomia."
    },
    {
      id: "pat-problema-esquizofrenia-e09",
      difficulty: "facil",
      question: "No Critério A4 da Esquizofrenia (DSM-5-TR), quais manifestações exemplificam corretamente o 'comportamento motor grosseiramente desorganizado'?",
      options: [
        "Manter rotina diária estruturada com leve preferência por horários fixos de estudo.",
        "Condutas pueris imprevisíveis, agitação sem propósito, vestimenta inadequada ao clima e dificuldade grave em metas cotidianas.",
        "Lavar as mãos repetidamente seguindo contagem mental exata para neutralizar medo de germes.",
        "Evitar locais movimentados após vivenciar um assalto armado na mesma avenida."
      ],
      correctIndex: 1,
      explanation: "O comportamento grosseiramente desorganizado varia de tolices infantilizadas e roupas múltiplas em calor extremo até agitação imprevisível sem gatilho, comprometendo a organização de tarefas básicas (higiene, alimentação, deslocamento). A terceira opção descreve compulsão do TOC e a quarta descreve esquiva do TEPT."
    },
    {
      id: "pat-problema-esquizofrenia-e10",
      difficulty: "medio",
      question: "Por que o DSM-5 e o DSM-5-TR eliminaram a regra anterior do DSM-IV que permitia fechar o Critério A da Esquizofrenia com apenas UM sintoma se houvesse delírio bizarro ou vozes comentadoras/dialogantes (sintomas de 1ª ordem de Schneider)?",
      options: [
        "Porque vozes comentadoras deixaram de existir nos pacientes com esquizofrenia no século XXI.",
        "Porque todos os sintomas schneiderianos passaram a ser considerados variações psicológicas normais.",
        "Porque estudos empíricos mostraram baixa especificidade diagnóstica (ocorrem também na mania/depressão psicótica) e baixa confiabilidade em definir 'bizarro'.",
        "Porque o DSM-5-TR decidiu exigir obrigatoriamente todos os cinco sintomas do Critério A simultaneamente."
      ],
      correctIndex: 2,
      explanation: "Estudos de campo do DSM-5 demonstraram que os sintomas de primeira ordem de Kurt Schneider ocorrem também em transtornos afetivos psicóticos e que avaliadores discordavam frequentemente sobre o que tornava um delírio 'bizarro'. Assim, passou-se a exigir sempre ≥2 sintomas do Critério A (sendo ≥1 positivo/desorganização)."
    },
    {
      id: "pat-problema-esquizofrenia-e11",
      difficulty: "medio",
      question: "No Transtorno Esquizofreniforme (duração entre 1 mês e <6 meses no DSM-5-TR), quais achados compõem o especificador 'com características de bom prognóstico' (exigindo ≥2 de 4)?",
      options: [
        "Início insidioso longo, isolamento desde a infância, embotamento afetivo grave e baixa escolaridade.",
        "Histórico familiar extenso de esquizofrenia crônica, uso diário de estimulantes e alogia intensa.",
        "Presença exclusiva de sintomas negativos primários sem qualquer confusão ou perplexidade aguda.",
        "Início psicótico agudo (≤4 semanas), confusão/perplexidade, bom funcionamento pré-mórbido e ausência de embotamento afetivo."
      ],
      correctIndex: 3,
      explanation: "No DSM-5-TR, o especificador 'com características de bom prognóstico' no Transtorno Esquizofreniforme reúne quatro indicadores favoráveis (≥2 presentes): início rápido dos sintomas psicóticos proeminentes em até 4 semanas da primeira mudança, confusão ou perplexidade no auge, bom funcionamento pré-mórbido e ausência de afeto embotado ou plano."
    },
    {
      id: "pat-problema-esquizofrenia-e12",
      difficulty: "medio",
      question: "Qual exigência adicional estabelece o Critério F da Esquizofrenia no DSM-5-TR quando o paciente já possui histórico prévio de Transtorno do Espectro Autista (TEA) ou transtorno da comunicação com início na infância?",
      options: [
        "O diagnóstico adicional de esquizofrenia só é feito se houver delírios ou alucinações proeminentes por ≥1 mês (além dos demais critérios).",
        "O diagnóstico de esquizofrenia é absolutamente proibido ao longo de toda a vida em pessoas com TEA.",
        "Basta observar retraimento social e discurso peculiar para fechar automaticamente esquizofrenia comórbida.",
        "Exige-se duração mínima de cinco anos ininterruptos de sintomas negativos antes de considerar psicose."
      ],
      correctIndex: 0,
      explanation: "Como déficits de interação social, prosódia peculiar e interesses restritos do TEA podem simular sintomas negativos ou desorganização leve, o Critério F do DSM-5-TR exige que haja delírios ou alucinações claramente proeminentes por ≥1 mês (ou menos, se tratados com êxito) para confirmar esquizofrenia comórbida."
    },
    {
      id: "pat-problema-esquizofrenia-e13",
      difficulty: "medio",
      question: "Na especificação dos subtipos do Transtorno Esquizoafetivo no DSM-5-TR, qual regra define se um paciente recebe o subtipo 'Tipo Bipolar' ou 'Tipo Depressivo'?",
      options: [
        "Se o paciente teve episódios depressivos e um único episódio maníaco, classifica-se como Tipo Depressivo.",
        "Havendo ao menos um episódio maníaco (com ou sem episódios depressivos), é Tipo Bipolar; havendo apenas episódios depressivos maiores, é Tipo Depressivo.",
        "O Tipo Bipolar aplica-se somente quando o paciente jamais apresentou episódios depressivos maiores.",
        "A escolha do subtipo depende exclusivamente da presença ou ausência de alucinações auditivas."
      ],
      correctIndex: 1,
      explanation: "No DSM-5-TR, o Transtorno Esquizoafetivo é especificado como 'Tipo Bipolar' sempre que um episódio maníaco faz parte da apresentação (mesmo que episódios depressivos maiores também ocorram), e como 'Tipo Depressivo' quando apenas episódios depressivos maiores ocorrem ao longo da evolução."
    },
    {
      id: "pat-problema-esquizofrenia-e14",
      difficulty: "medio",
      question: "Como a hipótese contemporânea do 'neurodesenvolvimento' explica a etiologia multifatorial e o pico típico de surgimento da Esquizofrenia no final da adolescência e início da vida adulta?",
      options: [
        "Atribui a esquizofrenia a um único gene dominante mendeliano que se ativa apenas após traumas conjugais.",
        "Sustenta que o transtorno é causado unicamente por comunicação familiar contraditória ('duplo vínculo').",
        "Integra vulnerabilidade genética poligênica, fatores pré/perinatais e poda sináptica excessiva pré-frontal na adolescência somados a estressores (ex.: cannabis, adversidade).",
        "Propõe que a esquizofrenia decorre exclusivamente de uma infecção bacteriana aguda adquirida aos vinte anos."
      ],
      correctIndex: 2,
      explanation: "O modelo do neurodesenvolvimento ('dois golpes' — Weinberger; Murray; Jauhar et al., 2022) integra risco poligênico e insultos precoces (complicações obstétricas, infecções gestacionais) à maturação cortical tardia (poda sináptica excessiva na adolescência), interagindo com fatores ambientais como trauma infantil, urbanicidade e uso intenso de cannabis de alta potência."
    },
    {
      id: "pat-problema-esquizofrenia-e15",
      difficulty: "medio",
      question: "Na neurobiologia integrativa da Esquizofrenia, qual padrão neuroquímico refinado (superando a antiga teoria simplista de 'excesso global de dopamina') relaciona circuitos cerebrais aos diferentes grupos sintomáticos?",
      options: [
        "Excesso uniforme de dopamina em todo o córtex pré-frontal causando exclusivamente sintomas negativos e alogia.",
        "Deficiência absoluta de serotonina periférica sem qualquer participação de dopamina ou glutamato.",
        "Hiperatividade exclusiva do cerebelo responsável pela gênese de todos os delírios persecutórios.",
        "Hiperatividade dopaminérgica subcortical/estriatal associada a sintomas positivos e hipoatividade pré-frontal + hipofunção glutamatérgica (NMDA) ligadas a sintomas negativos e cognitivos."
      ],
      correctIndex: 3,
      explanation: "As neurociências contemporâneas (Howes & Kapur; Jauhar et al., 2022) mostram desregulação regional: aumento da síntese/liberação de dopamina no estriado associativo relaciona-se aos sintomas positivos, enquanto hipofunção pré-frontal mesocortical e hipofunção de receptores glutamatérgicos NMDA explicam melhor sintomas negativos e déficits cognitivos."
    },
    {
      id: "pat-problema-esquizofrenia-e16",
      difficulty: "medio",
      question: "Quando devem ser aplicados os especificadores de curso longitudinal da Esquizofrenia no DSM-5-TR ('primeiro episódio', 'múltiplos episódios', 'contínuo', em episódio agudo ou remissão parcial/completa)?",
      options: [
        "Apenas após pelo menos 1 ano de duração do transtorno, desde que não contradigam os critérios de curso diagnóstico.",
        "Logo nas primeiras 48 horas após o surgimento da primeira alucinação auditiva no pronto-socorro.",
        "Somente após dez anos de internações repetidas sem resposta a nenhum antipsicótico atípico.",
        "Exclusivamente em pacientes que nunca utilizaram farmacoterapia ao longo de sua trajetória clínica."
      ],
      correctIndex: 0,
      explanation: "No DSM-5-TR, os especificadores de curso da Esquizofrenia (primeiro episódio vs. múltiplos episódios vs. contínuo, cada um qualificado como em episódio agudo, em remissão parcial ou em remissão completa) só são aplicados após decorrido no mínimo 1 ano de evolução, oferecendo retrato longitudinal mais útil que os antigos subtipos extintos."
    },
    {
      id: "pat-problema-esquizofrenia-e17",
      difficulty: "medio",
      question: "Na Seção III do DSM-5-TR ('Condições para Estudos Posteriores'), qual característica define a 'Síndrome de Psicose Atenuada' (alinhada ao conceito clínico de Estado Mental de Alto Risco)?",
      options: [
        "Delírios fixos e alucinações intensas diárias por mais de seis meses com perda completa do teste de realidade.",
        "Sintomas semelhantes a delírios, alucinações ou discurso desorganizado em forma atenuada, com teste de realidade relativamente intacto e sofrimento.",
        "Ausência total de qualquer alteração perceptiva ou cognitiva, baseada apenas em ter um parente com psicose.",
        "Episódio psicótico completo que dura menos de vinte e quatro horas durante intoxicação aguda por álcool."
      ],
      correctIndex: 1,
      explanation: "A Síndrome de Psicose Atenuada delimita jovens em sofrimento clínico com sintomas psicóticos sub-limiares (menos intensos ou frequentes, mantendo crítica relativa de que podem ser experiências da própria mente). Apenas uma parcela (cerca de 20–30% em 2–3 anos) transita para psicose franca, justificando intervenção precoce psicossocial e monitoramento cauteloso sem hipermedicação."
    },
    {
      id: "pat-problema-esquizofrenia-e18",
      difficulty: "medio",
      question: "Em substituição aos antigos subtipos categóricos da Esquizofrenia, qual recurso dimensional o DSM-5-TR (Seção III) propõe para mapear a heterogeneidade sintomática de cada paciente ao longo do tempo?",
      options: [
        "A classificação binária exclusiva entre 'esquizofrenia simples' e 'esquizofrenia paranoide clássica'.",
        "Um único escore dicotômico indicando apenas presença ou ausência de histórico de internação prévia.",
        "A avaliação dimensional de 8 domínios (escala 0–4): alucinações, delírios, discurso desorganizado, psicomotor, negativos, cognição, depressão e mania.",
        "A aplicação obrigatória de testes projetivos gráficos para classificar o nível de regressão estrutural."
      ],
      correctIndex: 2,
      explanation: "A 'Avaliação da Gravidade dos Sintomas das Dimensões da Psicose' (DSM-5-TR, Seção III) permite pontuar de 0 a 4 a gravidade atual de 8 dimensões distintas (cinco do Critério A + prejuízo cognitivo, depressão e mania), capturando a heterogeneidade de cada caso e acompanhando a resposta ao tratamento (de modo complementar a escalas como a PANSS)."
    },
    {
      id: "pat-problema-esquizofrenia-e19",
      difficulty: "dificil",
      question: "Uma mulher de 23 anos sem histórico psiquiátrico apresenta início subagudo em duas semanas de psicose florida, insônia severa, catatonia alternada com agitação, discinesias orofaciais, crises convulsivas e instabilidade autonômica. Qual diagnóstico diferencial orgânico urgente é prioritário?",
      options: [
        "Esquizofrenia de início agudo primária, dispensando exames neurológicos ou líquor.",
        "Transtorno Psicótico Breve reativo ao estresse universitário com boa evolução espontânea.",
        "Transtorno Dissociativo de Identidade simulando movimentos involuntários faciais.",
        "Encefalite autoimune anti-receptor NMDA (Transtorno Psicótico Devido a Outra Condição Médica)."
      ],
      correctIndex: 3,
      explanation: "A encefalite autoimune anti-NMDA (frequentemente associada a teratoma ovariano em mulheres jovens) mimetiza esquizofrenia aguda no início, mas cursa com sinais de alerta ('red flags'): evolução rápida, catatonia, discinesias orofaciais, convulsões, hipoventilação e disautonomia. Reconhecê-la rapidamente permite imunoterapia salvadora."
    },
    {
      id: "pat-problema-esquizofrenia-e20",
      difficulty: "dificil",
      question: "Na teoria psicobiológica de Shitij Kapur (2003), como o conceito de 'saliência aberrante' conecta a desregulação dopaminérgica à formação fenomenológica de delírios e alucinações?",
      options: [
        "Disparos dopaminérgicos desregulados atribuem importância extraordinária a estímulos neutros; o delírio surge como tentativa cognitiva de dar sentido a essa vivência.",
        "A dopamina produz diretamente o conteúdo cultural específico de cada delírio sem qualquer participação cognitiva.",
        "A redução aguda de dopamina elimina a percepção sensorial externa e gera silêncio absoluto da mente.",
        "A saliência aberrante explica exclusivamente os sintomas negativos primários de embotamento e alogia."
      ],
      correctIndex: 0,
      explanation: "Kapur (2003) propôs uma ponte elegante entre neurobiologia e fenomenologia: a dopamina medeia a atribuição de relevância motivacional ('saliência'). Na psicose, sua liberação caótica faz gestos banais ou ruídos comuns parecerem carregados de significado urgente; o delírio cristaliza-se como esquema explicativo de cima para baixo, e antipsicóticos atenuam a saliência aberrante sem 'apagar' ideias instantaneamente."
    },
    {
      id: "pat-problema-esquizofrenia-e21",
      difficulty: "dificil",
      question: "Na semiologia psiquiátrica clássica e no DSM-5-TR, como é conceituada a condição conhecida historicamente como 'folie à deux' (Transtorno Delirante Compartilhado)?",
      options: [
        "Presença simultânea de dois temas delirantes opostos na mesma pessoa durante um surto maníaco.",
        "Desenvolvimento de sintomas delirantes no parceiro em vínculo estreito com indivíduo delirante dominante (classificado em Outro Transtorno do Espectro da Esquizofrenia Especificado).",
        "Diagnóstico obrigatório de Esquizofrenia grave para ambos os familiares sem melhora mesmo após separação.",
        "Crença cultural religiosa compartilhada por toda uma comunidade tradicional rural."
      ],
      correctIndex: 1,
      explanation: "Na folie à deux (psicose induzida), um indivíduo psicótico dominante ('indutor') transmite seu sistema delirante a uma pessoa muito próxima e isolada socialmente ('induzido'), cujos delírios frequentemente cedem após separação e tratamento. No DSM-5-TR, é registrada dentro de 'Outro Transtorno do Espectro da Esquizofrenia e Outro Transtorno Psicótico Especificado'."
    },
    {
      id: "pat-problema-esquizofrenia-e22",
      difficulty: "dificil",
      question: "Na pesquisa clínica sobre heterogeneidade da Esquizofrenia, o que delimita a 'Síndrome Deficitária' proposta por William Carpenter e colaboradores?",
      options: [
        "Qualquer paciente com esquizofrenia que apresente baixa renda socioeconômica e desemprego recente.",
        "Sintomas negativos transitórios causados exclusivamente por doses altas de haloperidol ou depressão aguda.",
        "Um subgrupo marcado por sintomas negativos primários e duradouros (≥12 meses), presentes mesmo em períodos de estabilidade sem sintomas positivos intensos.",
        "Um episódio catatônico súbito de curta duração que responde integralmente ao teste com lorazepam."
      ],
      correctIndex: 2,
      explanation: "Carpenter et al. (1988) definiram a Síndrome Deficitária por ≥2 sintomas negativos primários (embotamento, pobreza de fala, interesse reduzido, avolição, reduzido impulso social) persistentes por ≥12 meses, não explicados por depressão, ansiedade, paranoia ou efeitos colaterais de fármacos — apresentando perfil neurobiológico e prognóstico funcional mais reservado."
    },
    {
      id: "pat-problema-esquizofrenia-e23",
      difficulty: "dificil",
      question: "Um paciente em tratamento com antipsicótico apresenta febre alta, rigidez muscular intensa ('em cano de chumbo'), confusão mental, sudorese profusa, taquicardia e elevação acentuada de creatinofosfoquinase (CPK). Qual emergência clínica precisa ser reconhecida imediatamente e diferenciada da catatonia maligna?",
      options: [
        "Discinesia tardia benigna de evolução crônica e afebril.",
        "Crise de pânico situacional desencadeada pelo ambiente hospitalar.",
        "Hipotensão ortostática leve resolvida com hidratação oral simples.",
        "Síndrome Neuroléptica Maligna (SNM), reação idiossincrática potencialmente fatal que exige suspensão imediata do antipsicótico e suporte intensivo."
      ],
      correctIndex: 3,
      explanation: "A Síndrome Neuroléptica Maligna (SNM) — caracterizada pela tétrade febre, rigidez muscular grave, alteração do estado mental e instabilidade autonômica com CPK elevada — é emergência médica ameaçadora à vida que compartilha sobreposição clínica com a catatonia maligna, exigindo suspensão imediata do antipsicótico e cuidados hospitalares intensivos."
    },
    {
      id: "pat-problema-esquizofrenia-e24",
      difficulty: "dificil",
      question: "Por que a 'acatisia' (efeito adverso extrapiramidal de antipsicóticos marcado por intensa inquietação subjetiva interna e necessidade irresistível de mover pernas ou andar) representa um risco clínico crítico se for mal interpretada?",
      options: [
        "Pode ser confundida com agitação psicótica, levando ao aumento indevido do antipsicótico, agravando sofrimento extremo e elevando risco suicida.",
        "Trata-se de sinal inequívoco de cura dos sintomas negativos, indicando manutenção da mesma dose crescente.",
        "Causa sonolência profunda imóvel semelhante ao estupor depressivo, sem desconforto subjetivo algum.",
        "Ocorre exclusivamente quando o paciente interrompe totalmente o uso de qualquer psicofármaco."
      ],
      correctIndex: 0,
      explanation: "A acatisia é uma vivência profundamente angustiante de tormento motor interno. Quando o profissional a confunde com agitação da própria esquizofrenia e eleva a dose do antipsicótico, o sofrimento escala dramaticamente — estando a acatisia não reconhecida associada a baixa adesão, impulsividade e comportamento suicida."
    },
    {
      id: "pat-problema-esquizofrenia-e25",
      difficulty: "dificil",
      question: "Qual critério diferencial distingue o Transtorno da Personalidade Esquizotípica da Esquizofrenia, embora ambos integrem o mesmo capítulo do espectro no DSM-5-TR?",
      options: [
        "A Personalidade Esquizotípica exige delírios fixos e alucinações auditivas comentadoras diárias por seis meses.",
        "Na Personalidade Esquizotípica predominam traços estáveis desde a juventude (ideias de referência, pensamento mágico, excentricidade) sem delírios firmes nem alucinações persistentes do Critério A.",
        "A Personalidade Esquizotípica não possui qualquer relação genética ou fenomenológica com a esquizofrenia.",
        "Na Esquizofrenia nunca ocorre fase prodrômica prévia semelhante a traços esquizotípicos."
      ],
      correctIndex: 1,
      explanation: "O Transtorno da Personalidade Esquizotípica figura no capítulo do espectro da esquizofrenia por partilhar vulnerabilidade genética e perturbações sutis do self/cognição; contudo, distingue-se da esquizofrenia por apresentar fenômenos sub-limiares estáveis (ideias de referência sem convicção delirante absoluta, ilusões perceptivas incomuns, excentricidade) sem psicose franca persistente."
    },
    {
      id: "pat-problema-esquizofrenia-e26",
      difficulty: "dificil",
      question: "Na atenção contemporânea às psicoses, qual diferença conceitual separa 'recuperação clínica' (remissão sintomática) de 'recovery pessoal' (William Anthony; movimento de usuários e familiares)?",
      options: [
        "O recovery pessoal exige abolição completa e definitiva de toda e qualquer voz ou sintoma residual antes de trabalhar ou estudar.",
        "A recuperação clínica dispensa qualquer avaliação semiológica, enquanto o recovery pessoal foca apenas exames de imagem.",
        "Recuperação clínica foca redução/remissão de sintomas medida por escalas; recovery pessoal foca reconstrução de sentido, autonomia, vínculos e cidadania mesmo com sintomas residuais.",
        "Ambos os conceitos opõem-se frontalmente, proibindo articular farmacoterapia criteriosa com projetos de vida no território."
      ],
      correctIndex: 2,
      explanation: "O paradigma do recovery pessoal (Anthony, 1993; Slade) amplia o horizonte tradicional da remissão sintomática: reconhece que uma pessoa com esquizofrenia pode construir vida significativa, autodeterminação, trabalho e laços sociais mesmo convivendo com vulnerabilidades ou sintomas residuais, integrando cuidado clínico e direitos humanos."
    }
  ]);

  // =========================================================================
  // 7. TRANSTORNOS DA PERSONALIDADE — DSM-5-TR & CID-11 (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-personalidade", [
    {
      id: "pat-problema-personalidade-e01",
      difficulty: "facil",
      question: "No Critério A geral dos Transtornos da Personalidade no DSM-5-TR, o padrão duradouro que desvia acentuadamente da cultura precisa manifestar-se em pelo menos duas de quais quatro áreas?",
      options: [
        "Cognição, afetividade, funcionamento interpessoal e controle de impulsos.",
        "Orientação alopsíquica, linguagem expressiva, memória remota e ciclo do sono.",
        "Sensopercepção visual, coordenação motora fina, apetite e vigilância noturna.",
        "Escolaridade formal, rendimento econômico, status conjugal e saúde cardiovascular."
      ],
      correctIndex: 0,
      explanation: "O Critério A geral dos Transtornos da Personalidade (DSM-5-TR) define um padrão persistente de experiência interna e comportamento que se expressa em ≥2 de 4 domínios: cognição (modos de perceber a si e aos outros), afetividade (amplitude, intensidade e labilidade), funcionamento interpessoal e controle de impulsos."
    },
    {
      id: "pat-problema-personalidade-e02",
      difficulty: "facil",
      question: "Quais três Transtornos da Personalidade integram o Cluster C (ansioso/medroso) na Seção II do DSM-5-TR?",
      options: [
        "Paranoide, Esquizoide e Esquizotípica.",
        "Evitativa, Dependente e Obsessivo-Compulsiva.",
        "Antissocial, Borderline e Narcisista.",
        "Histriônica, Evitativa e Paranoide."
      ],
      correctIndex: 1,
      explanation: "O Cluster C (ansioso/medroso) da Seção II do DSM-5-TR reúne Personalidade Evitativa (inibição social e hipersensibilidade à avaliação negativa), Dependente (necessidade excessiva de cuidado e submissão) e Obsessivo-Compulsiva (preocupação rígida com ordem, perfeccionismo e controle)."
    },
    {
      id: "pat-problema-personalidade-e03",
      difficulty: "facil",
      question: "Por que muitos indivíduos com Transtornos da Personalidade procuram acompanhamento clínico apenas diante de crises depressivas, ansiosas ou pressões de terceiros, e não pelos traços em si?",
      options: [
        "Porque transtornos da personalidade jamais geram conflitos conjugais ou prejuízos ocupacionais.",
        "Porque todos os pacientes com transtornos da personalidade apresentam amnésia dissociativa sobre seus atos.",
        "Porque os padrões costumam ser amplamente egossintônicos, percebidos como 'meu jeito de ser' ou culpa dos outros.",
        "Porque o DSM-5-TR proíbe o atendimento psicoterápico eletivo para transtornos da personalidade."
      ],
      correctIndex: 2,
      explanation: "Diferentemente de sintomas egodistônicos como obsessões do TOC ou ataques de pânico, os traços de personalidade costumam ser egossintônicos (integrados à autoimagem e frequentemente associados a atribuição externa dos conflitos), fazendo a demanda inicial surgir por comorbidades ou crises relacionais."
    },
    {
      id: "pat-problema-personalidade-e04",
      difficulty: "facil",
      question: "Qual conjunto de características descreve com fidelidade o Transtorno da Personalidade Histriônica (Cluster B) no DSM-5-TR?",
      options: [
        "Indiferença fria a críticas, preferência por atividades solitárias e ausência de desejo por intimidade.",
        "Rancor persistente, suspeição difusa de traição e leitura de significados ocultos em gestos banais.",
        "Rigidez moral extrema, acúmulo de objetos gastos e dificuldade em concluir tarefas por perfeccionismo.",
        "Busca difusa por ser centro das atenções, emocionalidade teatral e superficial, discurso impressionista e sugestionabilidade."
      ],
      correctIndex: 3,
      explanation: "O Transtorno da Personalidade Histriônica (≥5 de 8 critérios no DSM-5-TR) caracteriza-se por desconforto quando não é o centro das atenções, sedução inapropriada, emoções rapidamente mutáveis e superficiais, uso da aparência física para atenção, discurso impressionista carente de detalhes, dramatização, sugestionabilidade e superestimação da intimidade nos vínculos."
    },
    {
      id: "pat-problema-personalidade-e05",
      difficulty: "facil",
      question: "No Transtorno da Personalidade Borderline, como se manifesta o padrão interpessoal classicamente associado à defesa de 'clivagem' (splitting)?",
      options: [
        "Alternância abrupta e extrema entre superidealização ('é perfeito') e desvalorização intensa ('é cruel e me odeia') do outro.",
        "Manutenção fria e constante de indiferença emocional frente a qualquer pessoa próxima ou distante.",
        "Submissão passiva e silenciosa acompanhada de dificuldade extrema para discordar de qualquer opinião alheia.",
        "Desconfiança silenciosa de conspirações governamentais sem qualquer engajamento afetivo próximo."
      ],
      correctIndex: 0,
      explanation: "O 2º critério do TPB no DSM-5-TR descreve relacionamentos interpessoais instáveis e intensos caracterizados pela alternância entre extremos de idealização e desvalorização — expressão clínica da dificuldade de integrar aspectos bons e frustrantes do outro (clivagem, conforme Kernberg)."
    },
    {
      id: "pat-problema-personalidade-e06",
      difficulty: "facil",
      question: "Quantos dos nove critérios diagnósticos do DSM-5-TR são exigidos para o Transtorno da Personalidade Borderline, e qual implicação clínica decorre desse modelo politético?",
      options: [
        "Exigem-se todos os nove critérios simultaneamente, garantindo apresentações clínicas idênticas.",
        "Exigem-se ao menos 5 de 9 critérios, gerando elevada heterogeneidade clínica (256 combinações possíveis).",
        "Exigem-se apenas 2 de 9 critérios, tornando suficiente apresentar tristeza e raiva eventuais.",
        "Exigem-se 7 de 9 critérios, sendo obrigatório apresentar tentativas de suicídio para fechar o diagnóstico."
      ],
      correctIndex: 1,
      explanation: "O sistema politético '5 de 9' do TPB permite 256 combinações diagnósticas distintas — dois pacientes com TPB podem compartilhar apenas um único critério em comum. Além disso, embora autolesão/suicidalidade seja critério importante, não é obrigatório se outros cinco critérios estiverem presentes."
    },
    {
      id: "pat-problema-personalidade-e07",
      difficulty: "facil",
      question: "Qual perfil sintetiza corretamente o Transtorno da Personalidade Evitativa (Cluster C) segundo o DSM-5-TR?",
      options: [
        "Desinteresse genuíno em relações íntimas e preferência solitária sem preocupação com o olhar alheio.",
        "Grandiosidade manifesta, arrogância e busca constante de admiração por realizações superiores.",
        "Inibição social difusa, sentimentos persistentes de inadequação/inferioridade e hipersensibilidade à crítica ou rejeição.",
        "Impulsividade agressiva, violação de normas sociais e ausência de remorso desde a adolescência."
      ],
      correctIndex: 2,
      explanation: "O Transtorno da Personalidade Evitativa (≥4 de 7 critérios) caracteriza-se por esquiva de atividades ocupacionais e vínculos por medo intenso de crítica, desaprovação ou vergonha, autovisão de ser socialmente inapto ou inferior e relutância em assumir riscos pessoais — apesar do desejo genuíno de ser aceito."
    },
    {
      id: "pat-problema-personalidade-e08",
      difficulty: "facil",
      question: "Um homem de 46 anos, previamente calmo e responsável, passa a apresentar desinibição agressiva, apatia moral e impulsividade marcante logo após grave traumatismo cranioencefálico no córtex pré-frontal (análogo ao caso histórico de Phineas Gage). Qual categoria do DSM-5-TR se aplica?",
      options: [
        "Transtorno da Personalidade Antissocial primário de início tardio.",
        "Transtorno da Personalidade Borderline desencadeado pelo acidente.",
        "Transtorno da Personalidade Narcisista latente revelado pelo estresse.",
        "Mudança de Personalidade Devida a Outra Condição Médica (tipo desinibido/agressivo)."
      ],
      correctIndex: 3,
      explanation: "Os Transtornos da Personalidade primários iniciam-se na adolescência/adultez jovem (Critério D) e não decorrem de lesão orgânica (Critério F). Alterações duradouras do padrão prévio de personalidade causadas diretamente por TCE frontal, AVC, tumor, epilepsia ou demência frontotemporal classificam-se como 'Mudança de Personalidade Devida a Outra Condição Médica'."
    },
    {
      id: "pat-problema-personalidade-e09",
      difficulty: "facil",
      question: "Na arquitetura dimensional da CID-11 para a personalidade, o que designa o conceito de 'Dificuldade de Personalidade' (Personality Difficulty)?",
      options: [
        "Traços de personalidade pronunciados que causam problemas leves ou restritos a certas situações, sem atingir o limiar de Transtorno da Personalidade.",
        "Um sinônimo formal da categoria mais grave de Transtorno da Personalidade com risco iminente de violência.",
        "Uma categoria reservada exclusivamente a crianças menores de seis anos com atraso de linguagem.",
        "Um código administrativo usado apenas quando o paciente recusa responder a questionários de autorrelato."
      ],
      correctIndex: 0,
      explanation: "Alinhada ao modelo contínuo (Tyrer et al., 2019), a CID-11 incluiu 'Dificuldade de Personalidade' (código no capítulo de fatores que influenciam o estado de saúde, não um transtorno) para registrar traços rígidos ou problemas interpessoais mais circunscritos que afetam o cuidado clínico sem patologizá-los como transtorno pleno."
    },
    {
      id: "pat-problema-personalidade-e10",
      difficulty: "medio",
      question: "Na Teoria Biossocial de Marsha Linehan (fundamento da Terapia Comportamental Dialética — DBT), qual interação etiológica central explica o desenvolvimento do Transtorno da Personalidade Borderline?",
      options: [
        "Um gene único dominante responsável exclusivamente por explosões de raiva sem influência ambiental.",
        "A transação contínua entre vulnerabilidade emocional biológica (alta sensibilidade, reatividade e retorno lento) e um ambiente invalidante crônico.",
        "Apenas o excesso de permissividade escolar durante o ensino médio sem fatores biológicos ou afetivos.",
        "A presença exclusiva de lesão vascular no hipocampo impedindo a aprendizagem de normas sociais."
      ],
      correctIndex: 1,
      explanation: "Marsha Linehan (1993) propôs que o TPB emerge da interação transacional entre uma vulnerabilidade biológica à desregulação emocional (limiar baixo, intensidade alta e lento retorno à linha basal) e um ambiente persistentemente invalidante que pune, ignora ou trivializa as emoções da criança, impedindo-a de aprender regulação emocional eficaz."
    },
    {
      id: "pat-problema-personalidade-e11",
      difficulty: "medio",
      question: "No modelo da Terapia Baseada na Mentalização (MBT) de Anthony Bateman e Peter Fonagy para o Transtorno da Personalidade Borderline, o que ocorre durante crises interpessoais intensas?",
      options: [
        "Ocorre hiper-racionalização calma e objetiva que permite avaliar com precisão as intenções de todos os envolvidos.",
        "Desaparece completamente a necessidade de vínculo afetivo, transformando o quadro em personalidade esquizoide.",
        "A hiperativação do sistema de apego provoca colapso da mentalização, emergindo modos pré-mentalizadores como equivalência psíquica.",
        "Instala-se uma amnésia retrógrada definitiva que apaga todas as memórias autobiográficas da infância."
      ],
      correctIndex: 2,
      explanation: "Bateman & Fonagy definem mentalização como a capacidade imaginativa de compreender comportamentos próprios e alheios em termos de estados mentais (intenções, sentimentos, crenças). No TPB, o estresse de apego desativa a mentalização reflexiva, gerando modos pré-mentalizadores como 'equivalência psíquica' ('se sinto que você me odeia, é fato concreto') e 'modo teleológico' (só acreditar em ações concretas)."
    },
    {
      id: "pat-problema-personalidade-e12",
      difficulty: "medio",
      question: "Na concepção psicodinâmica estrutural de Otto Kernberg (base da Terapia Focada na Transferência — TFP), quais três critérios definem a 'Organização de Personalidade Borderline' (OPB)?",
      options: [
        "Identidade coesa integrada, defesas maduras centradas no recalque e perda completa do teste de realidade.",
        "Ausência total de angústia relacional, negação maníaca fixa e alucinações auditivas persistentes.",
        "Rigidez obsessiva egossintônica, formação reativa estável e perfeccionismo produtivo no trabalho.",
        "Difusão de identidade, predomínio de defesas primitivas baseadas na cisão (splitting) e teste de realidade geralmente preservado."
      ],
      correctIndex: 3,
      explanation: "Kernberg diferencia três organizações estruturais: neurótica (identidade integrada, recalque, teste de realidade intacto), borderline (difusão de identidade, defesas centradas na cisão/identificação projetiva, teste de realidade geralmente preservado com oscilações sob estresse) e psicótica (perda do teste de realidade)."
    },
    {
      id: "pat-problema-personalidade-e13",
      difficulty: "medio",
      question: "Como se diferenciam clinicamente a ansiedade social observada no Transtorno da Personalidade Esquizotípica (Cluster A) e aquela observada no Transtorno da Personalidade Evitativa (Cluster C)?",
      options: [
        "Na Esquizotípica a ansiedade social liga-se a temores paranoides e NÃO diminui com a familiaridade; na Evitativa tende a ceder quando há aceitação segura.",
        "Na Evitativa a ansiedade social acompanha-se sempre de pensamento mágico e ideias de referência; na Esquizotípica não.",
        "Na Esquizotípica o indivíduo anseia intensamente por popularidade; na Evitativa há indiferença total a críticas.",
        "Ambos os transtornos apresentam exatamente o mesmo curso de ansiedade social, sem diferença quanto à familiaridade."
      ],
      correctIndex: 0,
      explanation: "Um critério refinado do DSM-5-TR destaca que, na Personalidade Esquizotípica, a ansiedade social excessiva não diminui mesmo quando o sujeito se familiariza com o grupo, pois decorre de desconfiança paranoide — diferindo da Personalidade Evitativa e da Fobia Social, centradas no medo de avaliação negativa e vergonha."
    },
    {
      id: "pat-problema-personalidade-e14",
      difficulty: "medio",
      question: "Na avaliação de um adulto solitário e de expressão emocional restrita, qual conjunto de critérios ajuda a diferenciar o Transtorno da Personalidade Esquizoide do Transtorno do Espectro Autista (TEA) de nível 1 de suporte?",
      options: [
        "No TEA nunca existem dificuldades de reciprocidade socioemocional; no Esquizoide há estereotipias motoras desde os 2 anos.",
        "No TEA há início precoce no neurodesenvolvimento com déficits de comunicação social não verbal e interesses/padrões restritos ou sensoriais; no Esquizoide predominam desapego e anedonia social sem estereotipias precoces.",
        "O Transtorno da Personalidade Esquizoide exige delírios persecutórios estruturados para ser diferenciado do TEA.",
        "O DSM-5-TR considera TEA e Personalidade Esquizoide categorias perfeitamente intercambiáveis na vida adulta."
      ],
      correctIndex: 1,
      explanation: "Tanto adultos no espectro autista (sem déficit intelectual) quanto indivíduos com Personalidade Esquizoide podem exibir isolamento e expressão facial reduzida. O histórico desenvolvimental precoce (infância inicial), comunicação não verbal atípica, interesses restritos/intensos e hiper/hiporreatividade sensorial apontam para TEA, não Esquizoide."
    },
    {
      id: "pat-problema-personalidade-e15",
      difficulty: "medio",
      question: "Na Seção III do DSM-5-TR, o Modelo Alternativo para Transtornos da Personalidade (AMPD) manteve seis perfis diagnósticos específicos (além do TP-Especificado por Traços). Quais são esses seis transtornos?",
      options: [
        "Paranoide, Esquizoide, Histriônica, Dependente, Borderline e Antissocial.",
        "Apenas Borderline, Antissocial e Narcisista, extinguindo todos os transtornos dos Clusters A e C.",
        "Antissocial, Evitativa, Borderline, Narcisista, Obsessivo-Compulsiva e Esquizotípica.",
        "Esquizoide, Esquizotípica, Histriônica, Dependente, Evitativa e Paranoide."
      ],
      correctIndex: 2,
      explanation: "O AMPD (Seção III do DSM-5-TR) manteve seis diagnósticos híbridos específicos apoiados por maior evidência empírica — Antissocial, Evitativa, Borderline, Narcisista, Obsessivo-Compulsiva e Esquizotípica — enquanto apresentações antes chamadas de Paranoide, Esquizoide, Histriônica e Dependente são capturadas pelo 'TP-Especificado por Traços' (PD-TS)."
    },
    {
      id: "pat-problema-personalidade-e16",
      difficulty: "medio",
      question: "No Critério A do Modelo Alternativo (AMPD) do DSM-5-TR, a Escala de Nível de Funcionamento da Personalidade (LPFS) avalia o prejuízo do self e interpessoal em quais quatro componentes específicos?",
      options: [
        "Memória operacional, velocidade de processamento, atenção alternada e fluência verbal.",
        "Euforia expansiva, anedonia consumatória, hipervigilância traumática e ritualização motora.",
        "Abertura à experiência, extroversão, amabilidade e conscienciosidade adaptativa.",
        "Self: Identidade e Autodirecionamento; Interpessoal: Empatia e Intimidade."
      ],
      correctIndex: 3,
      explanation: "Na LPFS (Critério A do AMPD), o funcionamento da personalidade é avaliado num contínuo de 0 (sem/pouco prejuízo) a 4 (prejuízo extremo) em dois eixos desdobrados em quatro elementos: Self (Identidade e Autodirecionamento) e Interpessoal (Empatia e Intimidade), exigindo nível ≥2 (moderado) para diagnóstico."
    },
    {
      id: "pat-problema-personalidade-e17",
      difficulty: "medio",
      question: "Ao comparar os cinco domínios de traços patológicos da CID-11 com os cinco domínios do AMPD (DSM-5-TR), qual diferença estrutural distingue os dois sistemas dimensionais?",
      options: [
        "A CID-11 inclui o domínio 'Anancastia' (rigidez/perfeccionismo) e omite 'Psicoticismo' (alocando a esquizotipia no espectro da esquizofrenia).",
        "A CID-11 excluiu completamente o domínio de Afetividade Negativa e manteve apenas traços antissociais.",
        "O AMPD da Seção III do DSM-5-TR não utiliza domínios de traços, baseando-se exclusivamente em categorias puras.",
        "A CID-11 eliminou o qualificador de 'padrão borderline', mantendo apenas o qualificador histriônico."
      ],
      correctIndex: 0,
      explanation: "Enquanto o AMPD do DSM-5-TR usa Afetividade Negativa, Distanciamento, Antagonismo, Desinibição e Psicoticismo, a CID-11 adota Afetividade Negativa, Desapego, Dissocialidade, Desinibição e Anancastia (capturando traços obsessivo-compulsivos rígidos), mantendo o Transtorno Esquizotípico no espectro da esquizofrenia e oferecendo o especificador 'padrão borderline'."
    },
    {
      id: "pat-problema-personalidade-e18",
      difficulty: "medio",
      question: "Tanto o Transtorno da Personalidade Dependente quanto o Transtorno da Personalidade Borderline apresentam intenso medo de abandono. Como a reação comportamental diante da ameaça de separação diferencia clinicamente os dois quadros?",
      options: [
        "O Dependente reage com explosões de raiva e automutilação; o Borderline reage com obediência silenciosa e passiva.",
        "O Dependente reage com submissão crescente, apaziguamento e busca urgente de substituto; o Borderline reage com vazio, raiva intensa e exigências impulsivas.",
        "Nenhum dos dois transtornos envolve sofrimento significativo diante do rompimento de vínculos próximos.",
        "No Borderline há busca exclusiva de proteção financeira sem instabilidade afetiva nem desvalorização do outro."
      ],
      correctIndex: 1,
      explanation: "O DSM-5-TR destaca explicitamente essa distinção diferencial: diante do temor de abandono, o paciente com Personalidade Dependente intensifica submissão, concordância e procura apressadamente outro cuidador, enquanto o paciente com TPB vivencia vazio emocional extremo, raiva intensa, desespero e oscilações de idealização/desvalorização."
    },
    {
      id: "pat-problema-personalidade-e19",
      difficulty: "dificil",
      question: "Um homem de 28 anos com dependência grave de crack há cinco anos comete pequenos furtos, mente para familiares e perdeu empregos para sustentar o consumo; na infância e adolescência tinha boa conduta escolar e vínculos estáveis até os 22 anos. Por que NÃO diagnosticar Transtorno da Personalidade Antissocial?",
      options: [
        "Porque o DSM-5-TR proíbe diagnosticar Transtorno da Personalidade Antissocial em pessoas que usam substâncias.",
        "Porque furtos ligados à obtenção de drogas fecham automaticamente Transtorno da Personalidade Narcisista.",
        "Porque ausenta-se o critério obrigatório de Transtorno da Conduta antes dos 15 anos, e comportamentos restritos à busca de droga são secundários à dependência.",
        "Porque o Transtorno da Personalidade Antissocial só pode ser diagnosticado após os 40 anos de idade."
      ],
      correctIndex: 2,
      explanation: "No DSM-5-TR, o Transtorno da Personalidade Antissocial exige evidências de Transtorno da Conduta antes dos 15 anos (Critério C) e padrão pervasivo independente. Condutas ilícitas ou manipuladoras surgidas exclusivamente após o início de um Transtorno por Uso de Substâncias para financiar o consumo não configuram TP Antissocial primário."
    },
    {
      id: "pat-problema-personalidade-e20",
      difficulty: "dificil",
      question: "Na avaliação dimensional da CID-11, quais parâmetros clínicos determinam se um Transtorno da Personalidade deve ser classificado como 'leve', 'moderado' ou 'grave'?",
      options: [
        "Unicamente o número de categorias dos antigos Clusters A, B e C preenchidas simultaneamente pelo paciente.",
        "Exclusivamente a pontuação numérica em um teste projetivo gráfico de personalidade aplicado na triagem.",
        "Apenas o histórico de internações involuntárias em hospitais psiquiátricos nos últimos doze meses.",
        "Grau e pervasividade do prejuízo no funcionamento do self/interpessoal, rigidez emocional/cognitiva/comportamental, sofrimento funcional e risco de dano a si ou a terceiros."
      ],
      correctIndex: 3,
      explanation: "Conforme as diretrizes da CID-11 (OMS; Tyrer et al., 2019), a gravidade é o eixo principal do diagnóstico: leve (prejuízo em algumas áreas, sem dano grave), moderado (múltiplas áreas afetadas, conflitos crônicos, possível risco de dano) e grave (perturbação pervasiva grave da identidade e dos vínculos, frequentes distorções do teste de realidade sob estresse e risco acentuado de dano a si ou a outros)."
    },
    {
      id: "pat-problema-personalidade-e21",
      difficulty: "dificil",
      question: "Em relação aos vieses socioculturais e de gênero no diagnóstico dos Transtornos da Personalidade (DSM-5-TR), qual cuidado crítico previne erros diagnósticos frequentes na prática clínica?",
      options: [
        "Evitar patologizar cautela defensiva realista de grupos estigmatizados como 'TP Paranoide' e monitorar vieses de gênero que sobrediagnosticam TPB/Histriônica em mulheres e Antissocial em homens.",
        "Aplicar exatamente os mesmos critérios literais sem considerar contexto migratório, racismo estrutural ou normas de expressão emocional local.",
        "Assumir que homens nunca preenchem critérios de TP Borderline e mulheres nunca preenchem critérios de TP Antissocial.",
        "Substituir a avaliação de cultura e gênero por pressupostos biológicos fixos sobre temperamento masculino e feminino."
      ],
      correctIndex: 0,
      explanation: "O DSM-5-TR chama atenção explícita para vieses diagnósticos: imigrantes, minorias raciais ou pessoas expostas à violência urbana podem manifestar desconfiança protetiva confundida erroneamente com TP Paranoide, assim como estereótipos de gênero distorcem diagnósticos entre TPB/Histriônica e Antissocial/Narcisista diante de sintomas semelhantes."
    },
    {
      id: "pat-problema-personalidade-e22",
      difficulty: "dificil",
      question: "Na Terapia do Esquema desenvolvida por Jeffrey Young para Transtornos da Personalidade (como Borderline e Narcisista), o que são os 'modos esquemáticos' (ex.: Criança Vulnerável, Protetor Desligado, Crítico Punitivo, Adulto Saudável)?",
      options: [
        "Subtipos categóricos fixos que substituem integralmente os critérios do DSM-5-TR na perícia forense.",
        "Estados emocionais, cognitivos e de enfrentamento momentaneamente ativados no aqui-e-agora, que orientam intervenções experienciais e reparentalização limitada.",
        "Estágios psicossexuais infantis imutáveis acessíveis exclusivamente mediante hipnose regressiva.",
        "Escalas neurológicas utilizadas para medir efeitos adversos extrapiramidais de estabilizadores de humor."
      ],
      correctIndex: 1,
      explanation: "Jeffrey Young desenvolveu o trabalho com modos para lidar com pacientes (especialmente TPB e Narcisista) que alternam rapidamente estados emocionais e estilos de enfrentamento. Identificar modos (Criança Vulnerável/Zangada, Protetor Desligado, Crítico Punitivo) e fortalecer o modo Adulto Saudável via reparentalização limitada tem sólida evidência clínica."
    },
    {
      id: "pat-problema-personalidade-e23",
      difficulty: "dificil",
      question: "Segundo diretrizes baseadas em evidências (NICE; Cochrane — Storebø et al., 2020), qual é o papel e o limite da farmacoterapia no tratamento do Transtorno da Personalidade Borderline?",
      options: [
        "Benzodiazepínicos contínuos em doses altas constituem o tratamento definitivo de primeira linha para o vazio crônico.",
        "Antidepressivos e estabilizadores curam integralmente os padrões relacionais do TPB sem necessidade de psicoterapia.",
        "Nenhum psicofármaco trata o núcleo do TPB; psicoterapias estruturadas (DBT, MBT, TFP, Esquemas) são primeira linha, evitando polifarmácia iatrogênica e medicando apenas comorbidades claras.",
        "A farmacoterapia é formalmente proibida mesmo quando o paciente com TPB apresenta Episódio Depressivo Maior grave ou Transtorno Bipolar comórbido."
      ],
      correctIndex: 2,
      explanation: "As diretrizes NICE e revisões Cochrane são categóricas: não existe medicamento aprovado com eficácia sobre o núcleo estrutural do TPB. A psicoterapia especializada é o tratamento central; psicofármacos devem ser usados criteriosamente apenas para comorbidades bem definidas (como TDM grave ou TB) ou manejo brevíssimo de crises, combatendo a polifarmácia iatrogênica tão comum nesses pacientes."
    },
    {
      id: "pat-problema-personalidade-e24",
      difficulty: "dificil",
      question: "O que os grandes estudos prospectivos de longa duração (como o McLean Study of Adult Development — Zanarini et al. — e o CLPS) revelaram sobre a trajetória de 10 a 16 anos do Transtorno da Personalidade Borderline?",
      options: [
        "Piora progressiva irreversível em mais de noventa por cento dos casos, confirmando o mito antigo de cronicidade fixa.",
        "Recuperação instantânea de todos os domínios funcionais em menos de seis meses sem necessidade de suporte psicossocial.",
        "Conversão espontânea quase universal do TPB em Esquizofrenia crônica após os quarenta anos de idade.",
        "Altas taxas de remissão dos sintomas agudos (impulsividade, autolesão), mas recuperação mais lenta de traços temperamentais e funcionamento psicossocial pleno."
      ],
      correctIndex: 3,
      explanation: "Os estudos de Mary Zanarini (MSAD) e do Collaborative Longitudinal Personality Disorders Study (CLPS) revolucionaram o prognóstico dos TPs: cerca de 85–90% dos pacientes com TPB alcançam remissão sintomática sustentada em 10 anos, mas dificuldades afetivas sutis (vazio, sensibilidade à rejeição) e reinserção ocupacional/relacional plena demandam suporte contínuo."
    },
    {
      id: "pat-problema-personalidade-e25",
      difficulty: "dificil",
      question: "Dentro do Cluster B, qual diferenciação clínica fina separa o Transtorno da Personalidade Narcisista do Transtorno da Personalidade Antissocial, dado que ambos podem envolver baixa empatia e exploração de terceiros?",
      options: [
        "O Narcisista busca admiração, status e inveja sem exigir histórico de Transtorno da Conduta <15 anos ou criminalidade impulsiva; o Antissocial foca ganho material/poder com violação crônica de normas desde a adolescência.",
        "O Narcisista apresenta obrigatoriamente histórico de delitos violentos antes dos quinze anos; o Antissocial não.",
        "O Antissocial depende intensamente de elogios e validação estética constante; o Narcisista é totalmente indiferente à opinião alheia.",
        "Ambos pertencem ao Cluster C e distinguem-se apenas pelo nível de escolaridade formal atingido."
      ],
      correctIndex: 0,
      explanation: "Embora possam ocorrer em comorbidade (como no 'narcisismo maligno' descrito por Kernberg), o TP Antissocial exige Transtorno da Conduta antes dos 15 anos e caracteriza-se por desrespeito agressivo/impulsivo às leis e segurança alheia sem necessidade de admiração; o TP Narcisista centra-se em grandiosidade, inveja e necessidade constante de admiração."
    },
    {
      id: "pat-problema-personalidade-e26",
      difficulty: "dificil",
      question: "No Modelo Alternativo (AMPD) da Seção III do DSM-5-TR, qual especificador pode ser acrescentado ao Transtorno da Personalidade Antissocial para captar o perfil tradicional da 'psicopatia primária' (audácia, dominância social e baixa ansiedade)?",
      options: [
        "Especificador 'com padrão anancástico rígido'.",
        "Especificador 'com características psicopáticas' (baixos níveis de ansiedade e retraimento e alta busca de atenção).",
        "Especificador 'com labilidade afetiva reativa ao abandono'.",
        "Especificador 'com experiências perceptivas incomuns e pensamento mágico'."
      ],
      correctIndex: 1,
      explanation: "Para integrar a literatura sobre psicopatia (Cleckley; Hare; modelo triárquico de Patrick), o AMPD do DSM-5-TR criou o especificador 'com características psicopáticas' no TP Antissocial, definido pela combinação de baixa ansiedade, baixo retraimento (audácia/imunidade ao estresse) e alta busca de atenção (dominância interpessoal)."
    }
  ]);

  // =========================================================================
  // 8. TEPT & TRANSTORNOS RELACIONADOS A TRAUMA E ESTRESSORES (26 Q: 9F, 9M, 8D)
  // =========================================================================
  add("pat-problema-tept", [
    {
      id: "pat-problema-tept-e01",
      difficulty: "facil",
      question: "No Critério A3 do TEPT pelo DSM-5-TR (saber que um evento traumático ocorreu a um familiar ou amigo próximo), qual condição específica é exigida quando se trata de morte real ou ameaça de morte?",
      options: [
        "A morte ou ameaça de morte precisa ter sido de natureza violenta ou acidental (morte natural não preenche A3).",
        "Qualquer falecimento por doença crônica esperada na velhice preenche automaticamente o Critério A3.",
        "Exige-se apenas que o sujeito tenha assistido ao noticiário sobre a morte de uma figura pública admirada.",
        "Basta que o paciente tenha sentido tristeza prolongada após um término amoroso sem ameaça física."
      ],
      correctIndex: 0,
      explanation: "O DSM-5-TR estabelece explicitamente no Critério A3 que, nos casos de morte real ou ameaçada de um familiar ou amigo próximo, o evento deve ter sido violento ou acidental (ex.: homicídio, suicídio, acidente grave). Uma morte por causas naturais, embora dolorosa (podendo gerar luto ou Luto Prolongado), não satisfaz o Critério A do TEPT."
    },
    {
      id: "pat-problema-tept-e02",
      difficulty: "facil",
      question: "Em relação ao número mínimo de sintomas exigidos em cada um dos quatro agrupamentos (Critérios B, C, D e E) do TEPT para adultos e maiores de 6 anos no DSM-5-TR, qual combinação está correta?",
      options: [
        "B (Intrusão): ≥3; C (Esquiva): ≥2; D (Cognição/Humor): ≥1; E (Excitabilidade): ≥4.",
        "B (Intrusão): ≥1; C (Esquiva): ≥1; D (Cognição/Humor): ≥2; E (Excitabilidade): ≥2.",
        "Exige-se apenas um sintoma isolado de qualquer um dos quatro clusters por mais de duas semanas.",
        "Exigem-se todos os vinte sintomas dos quatro clusters simultaneamente por pelo menos seis meses."
      ],
      correctIndex: 1,
      explanation: "No DSM-5-TR, para indivíduos com mais de 6 anos, o TEPT requer exposição ao Critério A somada a: ≥1 sintoma de intrusão (Critério B, de 5), ≥1 de esquiva (Critério C, de 2), ≥2 de alterações negativas em cognições/humor (Critério D, de 7) e ≥2 de excitabilidade/reatividade (Critério E, de 6), por duração >1 mês."
    },
    {
      id: "pat-problema-tept-e03",
      difficulty: "facil",
      question: "Qual diferença estrutural separa a regra de contagem de sintomas do Transtorno de Estresse Agudo (3 dias a 1 mês) da regra em clusters do TEPT no DSM-5-TR?",
      options: [
        "O Transtorno de Estresse Agudo exige obrigatoriamente ao menos dois sintomas em cada um dos cinco domínios.",
        "O Transtorno de Estresse Agudo exige apenas hipervigilância isolada sem sintomas intrusivos ou dissociativos.",
        "O Transtorno de Estresse Agudo exige ≥9 de 14 sintomas de qualquer uma das 5 categorias, sem exigir obrigatoriamente um de cada.",
        "O Transtorno de Estresse Agudo não exige exposição a um evento traumático do Critério A."
      ],
      correctIndex: 2,
      explanation: "Como as reações pós-traumáticas precoces são altamente heterogêneas (alguns pacientes dissociam muito, outros têm sobretudo intrusões e insônia), o DSM-5/5-TR abandonou a exigência de clusters obrigatórios no TEA: bastam ≥9 dentre 14 sintomas (intrusão, humor negativo, dissociação, esquiva e excitabilidade) entre 3 dias e 1 mês após o trauma."
    },
    {
      id: "pat-problema-tept-e04",
      difficulty: "facil",
      question: "Na CID-11, a Organização Mundial da Saúde adotou uma definição mais enxuta para o TEPT clássico voltada à utilidade clínica global. Quais são seus três elementos nucleares?",
      options: [
        "Humor deprimido contínuo, anedonia matinal e despertar precoce na madrugada.",
        "Delírios persecutórios fixos, alucinações comentadoras e discurso incoerente.",
        "Obsessões de contaminação, compulsões de limpeza e intolerância à incerteza.",
        "Revivência do evento no presente, esquiva deliberada de lembretes e percepção persistente de ameaça atual elevada."
      ],
      correctIndex: 3,
      explanation: "Para reduzir a sobreposição inespecífica com depressão e ansiedade generalizada, a CID-11 concentrou o TEPT em três núcleos específicos (Maercker et al., 2022): revivência no aqui-e-agora (flashbacks ou pesadelos), esquiva de lembretes internos/externos e senso persistente de ameaça atual (hipervigilância ou sobressalto)."
    },
    {
      id: "pat-problema-tept-e05",
      difficulty: "facil",
      question: "Além do TEPT, Transtorno de Estresse Agudo, Transtorno de Adaptação e Luto Prolongado, quais dois transtornos da infância ligados a negligência social severa compõem o capítulo de Trauma e Estressores no DSM-5-TR?",
      options: [
        "Transtorno de Apego Reativo e Transtorno de Interação Social Desinibida.",
        "Transtorno de Oposição Desafiante e Transtorno da Conduta de início infantil.",
        "Transtorno de Ansiedade de Separação e Mutismo Seletivo escolar.",
        "Transtorno Disruptivo da Desregulação do Humor e TDAH predominantemente hiperativo."
      ],
      correctIndex: 0,
      explanation: "O capítulo de Transtornos Relacionados a Trauma e a Estressores do DSM-5-TR inclui dois quadros infantis cujo critério etiológico obrigatório é um padrão extremo de cuidados insuficientes/negligência social: o Transtorno de Apego Reativo (padrão inibido/retraído) e o Transtorno de Interação Social Desinibida (familiaridade indiscriminada com estranhos)."
    },
    {
      id: "pat-problema-tept-e06",
      difficulty: "facil",
      question: "Além de memórias intrusivas, pesadelos e flashbacks dissociativos, quais outras duas manifestações integram o Critério B (intrusão) do TEPT no DSM-5-TR?",
      options: [
        "Grandiosidade súbita e redução da necessidade de sono sem fadiga diurna.",
        "Sofrimento psicológico intenso/prolongado e reações fisiológicas marcantes frente a pistas ligadas ao trauma.",
        "Rituais mentais de contagem e busca compulsiva de reasseguramento junto a familiares.",
        "Fala acelerada com rimas sonoras e desinibição sexual em ambientes públicos."
      ],
      correctIndex: 1,
      explanation: "O Critério B do TEPT (DSM-5-TR) abrange cinco formas de revivência/intrusão: lembranças angustiantes recorrentes (B1), sonhos angustiantes ligados ao trauma (B2), reações dissociativas/flashbacks (B3), intenso sofrimento emocional diante de pistas internas ou externas simbolizando o trauma (B4) e reações fisiológicas marcantes (taquicardia, sudorese, tremor) frente a essas pistas (B5)."
    },
    {
      id: "pat-problema-tept-e07",
      difficulty: "facil",
      question: "Quais ações compõem os 'Primeiros Cuidados Psicológicos' (PCP), recomendados pela OMS nas primeiras horas e dias após desastres, emergências ou violências?",
      options: [
        "Forçar todos os sobreviventes a narrarem em detalhes o pior momento do trauma em grupo aberto.",
        "Prescrever benzodiazepínicos de longa duração de forma profilática para toda a comunidade afetada.",
        "Garantir segurança, escuta acolhedora sem pressão para relatar, necessidades básicas, conexão com rede de apoio e orientação prática.",
        "Aplicar imediatamente protocolos intensivos de exposição prolongada antes de assegurar abrigo e alimentação."
      ],
      correctIndex: 2,
      explanation: "Os Primeiros Cuidados Psicológicos (OMS, 2011) baseiam-se nos princípios 'Observar, Escutar e Conectar': promover calma e segurança, atender necessidades práticas imediatas, escutar sem coagir o relato emocional, reconectar familiares/rede comunitária e informar sobre acesso a serviços de saúde."
    },
    {
      id: "pat-problema-tept-e08",
      difficulty: "facil",
      question: "Na clínica do trauma (Dan Siegel; Pat Ogden), o que representa o conceito psicoeducativo de 'janela de tolerância'?",
      options: [
        "O prazo exato de 30 dias entre o evento traumático e o fechamento diagnóstico do TEPT.",
        "O limite máximo de sessões psicoterápicas cobertas por diretrizes internacionais para sobreviventes.",
        "A duração média de um pesadelo traumático durante a fase REM do ciclo de sono noturno.",
        "A faixa ótima de ativação autonômica em que o sujeito processa emoções sem entrar em hiperativação (pânico/luta-fuga) nem hipoativação (dissociação/colapso)."
      ],
      correctIndex: 3,
      explanation: "A 'janela de tolerância' (Daniel Siegel) auxilia sobreviventes de trauma a compreenderem suas respostas autonômicas: acima da janela predominam hiperexcitabilidade, pânico e raiva (luta/fuga); abaixo predominam entorpecimento, paralisia e dissociação (congelamento/colapso). O trabalho terapêutico amplia progressivamente essa zona de regulação."
    },
    {
      id: "pat-problema-tept-e09",
      difficulty: "facil",
      question: "Quais especificadores sintomáticos estão previstos no DSM-5-TR para qualificar a apresentação clínica do Transtorno de Adaptação?",
      options: [
        "Com humor deprimido, com ansiedade, misto de ansiedade e humor deprimido, com perturbação da conduta, misto de emoções/conduta ou não especificado.",
        "Com características melancólicas, com características atípicas, com padrão sazonal ou com ciclagem rápida.",
        "Com insight bom/razoável, com insight pobre, com insight ausente ou relacionado a tiques.",
        "Primeiro episódio agudo, múltiplos episódios em remissão parcial ou curso contínuo com catatonia."
      ],
      correctIndex: 0,
      explanation: "O Transtorno de Adaptação no DSM-5-TR especifica o perfil predominante da resposta desproporcional ao estressor: com humor deprimido, com ansiedade, com misto de ansiedade e humor deprimido, com perturbação da conduta, com perturbação mista das emoções e da conduta, ou não especificado."
    },
    {
      id: "pat-problema-tept-e10",
      difficulty: "medio",
      question: "No modelo cognitivo do TEPT proposto por Anke Ehlers e David Clark (2000), quais dois processos interligados explicam por que um evento passado continua sendo sentido como ameaça grave e iminente no presente?",
      options: [
        "Excesso de racionalização otimista e consolidação hiperorganizada da narrativa autobiográfica.",
        "Avaliações excessivamente negativas do trauma/sequelas e memória traumática mal elaborada/descontextualizada com forte disparo por pistas sensoriais.",
        "Redução permanente da sensibilidade a estímulos externos e perda completa de emoções negativas.",
        "Apenas condicionamento clássico simples sem participação de crenças cognitivas ou estratégias comportamentais."
      ],
      correctIndex: 1,
      explanation: "Ehlers & Clark (2000) mostraram que o TEPT persiste quando o sujeito processa o trauma de modo a produzir sensação de ameaça atual, sustentada por dois pilares: (1) avaliações distorcidas ('em lugar nenhum estou seguro', 'meus sintomas significam que enlouqueci') e (2) memória traumática pouco integrada no tempo autobiográfico, facilmente disparada por pistas sensoriais — mantida por esquiva e supressão."
    },
    {
      id: "pat-problema-tept-e11",
      difficulty: "medio",
      question: "Na Terapia de Exposição Prolongada (PE) para TEPT desenvolvida por Edna Foa (baseada na Teoria do Processamento Emocional), quais dois componentes práticos centrais promovem a modificação da estrutura patológica do medo?",
      options: [
        "Debriefing único obrigatório e prescrição contínua de sedativos antes de cada sessão clínica.",
        "Apenas treino de relaxamento muscular evitando sistematicamente mencionar qualquer detalhe do trauma.",
        "Exposição imaginal (revisitar e processar a memória traumática com segurança) e exposição in vivo gradual a situações seguras evitadas.",
        "Reconstrução hipotética de memórias reprimidas sem vinculação a nenhum gatilho atual do cotidiano."
      ],
      correctIndex: 2,
      explanation: "Foa, Hembree & Rothbaum (2019) estruturam a Exposição Prolongada em psicoeducação, respiração, exposição in vivo (enfrentamento gradual de locais/situações objetivamente seguros porém evitados) e exposição imaginal seguida de processamento emocional, permitindo organizar a narrativa, diferenciar memória de perigo atual e desconfirmar crenças de incompetência."
    },
    {
      id: "pat-problema-tept-e12",
      difficulty: "medio",
      question: "Na Terapia de Processamento Cognitivo (CPT) para TEPT desenvolvida por Patricia Resick, o que são os 'pontos de travamento' (stuck points) identificados e reestruturados com o paciente?",
      options: [
        "Bloqueios neurológicos focais no córtex motor que impedem movimentos voluntários dos membros.",
        "Momentos de silêncio normal durante o relato biográfico sem relevância para as crenças do paciente.",
        "Compulsões motoras de lavagem executadas para neutralizar medo de contaminação doméstica.",
        "Crenças rígidas assimiladas (ex.: autoculpa pelo trauma) ou superacomodadas (ex.: 'ninguém é confiável') que travam a recuperação natural."
      ],
      correctIndex: 3,
      explanation: "Na CPT (Resick et al.), os stuck points são crenças extremas que bloqueiam a recuperação pós-traumática — seja por assimilação ('eu deveria ter impedido o ataque; foi culpa minha') ou superacomodação ('o mundo é totalmente perigoso; nunca mais posso confiar em ninguém'), trabalhadas em cinco temas: segurança, confiança, poder/controle, estima e intimidade."
    },
    {
      id: "pat-problema-tept-e13",
      difficulty: "medio",
      question: "Qual distinção comportamental separa o Transtorno de Apego Reativo (TAR) do Transtorno de Interação Social Desinibida (TISD) na primeira infância, embora ambos decorram de negligência social severa?",
      options: [
        "No TAR a criança é inibida/retraída e raramente busca ou aceita conforto de cuidadores; no TISD aborda e acompanha adultos desconhecidos sem reticência.",
        "O TAR ocorre exclusivamente em adolescentes; o TISD restringe-se apenas a recém-nascidos abaixo de seis meses.",
        "No TISD a criança recusa qualquer contato visual ou social com adultos; no TAR busca intimidade imediata com estranhos.",
        "O TAR decorre de cuidados superprotetores; o TISD decorre exclusivamente de traumatismo craniano."
      ],
      correctIndex: 0,
      explanation: "O DSM-5/5-TR separou o antigo Transtorno de Apego Reativo em duas entidades distintas com trajetórias próprias: o TAR (fenótipo internalizante, inibido/retraído, ausência de busca de consolo e afeto positivo limitado) e o TISD (fenótipo externalizante/desinibido, familiaridade verbal/física excessiva e disposição para sair com estranhos sem checar o cuidador)."
    },
    {
      id: "pat-problema-tept-e14",
      difficulty: "medio",
      question: "Na adaptação dos critérios do TEPT no DSM-5-TR para crianças com 6 anos ou menos, qual modificação estrutural é feita em relação aos critérios C (esquiva) e D (cognições/humor) dos adultos?",
      options: [
        "Exige-se o dobro de sintomas cognitivos abstratos de autoculpa em crianças pequenas.",
        "Os critérios C (esquiva) e D (alterações negativas nas cognições/emoções) são combinados em um único critério exigindo ≥1 sintoma.",
        "Elimina-se completamente a exigência de exposição ao Critério A para crianças menores de seis anos.",
        "Exige-se duração mínima de dois anos contínuos antes de reconhecer TEPT na primeira infância."
      ],
      correctIndex: 1,
      explanation: "Baseado em pesquisas desenvolvimentais (Scheeringa et al.), o DSM-5/5-TR criou critérios específicos para ≤6 anos combinando esquiva e alterações cognitivo-afetivas num único agrupamento (bastando ≥1 sintoma), além de valorizar marcadores comportamentais observáveis como reencenação traumática no brincar, retraimento social e diminuição do afeto positivo."
    },
    {
      id: "pat-problema-tept-e15",
      difficulty: "medio",
      question: "Qual padrão neurobiológico funcional clássico é descrito de forma mais consistente em estudos de neuroimagem do TEPT clássico (Shin; Rauch; Pitman)?",
      options: [
        "Hipoatividade extrema da amígdala associada à hiperatividade do córtex pré-frontal ventromedial.",
        "Aumento expressivo do volume hipocampal bilateral combinado à supressão total das respostas autonômicas.",
        "Hiper-reatividade da amígdala, hipofunção modulatória do córtex pré-frontal ventromedial (extinção prejudicada) e alteração hipocampal na contextualização.",
        "Degeneração isolada dos núcleos cerebelares sem envolvimento de circuitos fronto-límbicos."
      ],
      correctIndex: 2,
      explanation: "O circuito fronto-límbico do TEPT clássico envolve hiper-reatividade da amígdala (alarme de ameaça hiperativo), redução da modulação inibitória top-down do córtex pré-frontal ventromedial (prejudicando a extinção condicionada do medo) e comprometimento hipocampal (dificultando distinguir contextos seguros atuais do passado traumático)."
    },
    {
      id: "pat-problema-tept-e16",
      difficulty: "medio",
      question: "Qual afirmação descreve com precisão o status científico e a estrutura da terapia EMDR (Eye Movement Desensitization and Reprocessing — Francine Shapiro) no tratamento do TEPT?",
      options: [
        "É uma técnica experimental contraindicada pela OMS por não possuir ensaios clínicos controlados.",
        "Consiste exclusivamente em estimular movimentos oculares sem avaliação prévia, estabilização ou reavaliação cognitiva.",
        "Aplica-se apenas a crianças menores de cinco anos que não conseguem falar sobre eventos traumáticos.",
        "É psicoterapia estruturada em 8 fases recomendada como primeira linha (OMS/APA/NICE), combinando acesso à memória traumática e estimulação bilateral."
      ],
      correctIndex: 3,
      explanation: "A EMDR (Shapiro) integra as recomendações de primeira linha das diretrizes da OMS, NICE e APA para TEPT em adultos e jovens. Organizada em 8 fases (história, preparação/estabilização, avaliação, dessensibilização com estimulação bilateral, instalação de cognição positiva, escaneamento corporal, fechamento e reavaliação), promove o reprocessamento adaptativo de memórias traumáticas."
    },
    {
      id: "pat-problema-tept-e17",
      difficulty: "medio",
      question: "Para crianças e adolescentes com TEPT (ex.: vítimas de abuso, violência doméstica ou desastres), qual modelo psicoterápico — estruturado no acrônimo PRACTICE — possui o maior corpo de evidências como primeira linha?",
      options: [
        "Terapia Cognitivo-Comportamental Focada no Trauma (TF-CBT — Cohen, Mannarino & Deblinger), integrando cuidadores protetivos.",
        "Terapia de grupo compulsória sem participação de cuidadores nem preparação de habilidades de regulação.",
        "Debriefing psicológico de sessão única nas primeiras 24 horas após a revelação da violência.",
        "Farmacoterapia isolada com benzodiazepínicos como intervenção exclusiva de primeira linha pediátrica."
      ],
      correctIndex: 0,
      explanation: "A TF-CBT (Cohen, Mannarino & Deblinger) é o protocolo mais empiricamente validado para TEPT infantojuvenil, combinando psicoeducação/parentalidade, relaxamento, modulação afetiva, processamento cognitivo, narrativa traumática gradual, domínio in vivo, sessões conjuntas criança-cuidador e segurança futura (PRACTICE)."
    },
    {
      id: "pat-problema-tept-e18",
      difficulty: "medio",
      question: "No Transtorno de Adaptação pelo DSM-5-TR, o que estabelece a regra temporal quando o estressor psicossocial (ou suas consequências) tem caráter contínuo e persistente, como uma doença clínica crônica incapacitante?",
      options: [
        "O diagnóstico é automaticamente convertido em TEPT assim que o estressor ultrapassa trinta dias.",
        "Os sintomas podem perdurar de modo persistente enquanto o estressor se mantiver, mas não por mais de 6 meses após cessarem o estressor e suas consequências.",
        "O Transtorno de Adaptação jamais pode durar mais de 14 dias independentemente da persistência do estressor.",
        "A persistência do estressor impede registrar qualquer diagnóstico de sofrimento psicológico no prontuário."
      ],
      correctIndex: 1,
      explanation: "O Critério E do Transtorno de Adaptação no DSM-5-TR define que, uma vez cessados o estressor ou suas consequências, os sintomas não persistem por mais de 6 meses adicionais. Contudo, quando o estressor é crônico ou contínuo (doença incapacitante, litígio prolongado), o transtorno pode apresentar curso persistente enquanto o fator permanecer ativo."
    },
    {
      id: "pat-problema-tept-e19",
      difficulty: "dificil",
      question: "Em 'Trauma e Recuperação' (1992), Judith Herman propôs um modelo clínico em três fases (posteriormente dialogado em protocolos como STAIR de Marylene Cloitre) para traumas complexos e repetidos. Quais são essas três fases?",
      options: [
        "Fase 1: exposição intensiva imediata; Fase 2: confronto familiar obrigatório; Fase 3: alta sem seguimento.",
        "Fase 1: interpretação simbólica regressiva; Fase 2: medicação sedativa contínua; Fase 3: teste psicométrico.",
        "Fase 1: segurança e estabilização; Fase 2: rememoração e luto/processamento do trauma; Fase 3: reconexão com a vida e comunidade.",
        "Fase 1: isolamento hospitalar; Fase 2: supressão cognitiva de memórias; Fase 3: abstinência de vínculos sociais."
      ],
      correctIndex: 2,
      explanation: "O modelo faseado de Herman (1992) e adaptações baseadas em evidências como o STAIR-NT (Cloitre et al.) estruturam o cuidado no TEPT Complexo partindo da segurança e regulação emocional/relacional (Fase 1), avançando para o processamento seguro e luto das memórias traumáticas (Fase 2) e consolidando autonomia, sentido e vínculos comunitários (Fase 3) de forma flexível e centrada no paciente."
    },
    {
      id: "pat-problema-tept-e20",
      difficulty: "dificil",
      question: "Um motociclista sofre acidente grave com perda de consciência por 10 minutos (concussão/TCE leve). Dois meses depois, não se lembra do impacto, apresenta cefaleia, tontura, irritabilidade, pesadelos com o acidente e evita dirigir. Qual regra rigorosa do DSM-5-TR aplica-se ao Critério D1 (amnésia dissociativa) nesse caso?",
      options: [
        "A lacuna mnêmica causada pela perda de consciência no traumatismo craniano conta diretamente como amnésia dissociativa do TEPT.",
        "A ocorrência de traumatismo craniano leve impede que o paciente receba o diagnóstico comórbido de TEPT.",
        "Pesadelos e esquiva de dirigir são sintomas puramente neurológicos da concussão, dispensando avaliação psicológica.",
        "A lacuna mnêmica devida ao TCE (lesão craniana/perda de consciência) NÃO conta como Critério D1; o TEPT é avaliado pelos demais sintomas traumáticos específicos."
      ],
      correctIndex: 3,
      explanation: "O Critério D1 do DSM-5-TR explicita que a incapacidade de recordar aspecto importante do trauma deve decorrer de amnésia dissociativa, e NÃO de traumatismo craniano, álcool ou drogas. Mesmo sem preencher D1, o paciente pode fechar TEPT comórbido ao TCE pelos flashbacks/pesadelos, esquiva e demais itens dos critérios B–E."
    },
    {
      id: "pat-problema-tept-e21",
      difficulty: "dificil",
      question: "Estudos neurobiológicos de Ruth Lanius e colaboradores sobre o 'subtipo dissociativo do TEPT' (despersonalização/desrealização) identificaram um perfil neural oposto ao do TEPT clássico. Qual é esse padrão?",
      options: [
        "Sobrerregulação emocional: hiperativação do córtex pré-frontal medial e cingulado anterior rostral inibindo excessivamente a amígdala, com hipoativação/desconexão.",
        "Sub-regulação emocional idêntica ao pânico agudo com elevação extrema da frequência cardíaca em todas as crises.",
        "Ausência total de atividade cortical pré-frontal acompanhada de descargas epilépticas generalizadas.",
        "Ativação exclusiva do córtex visual primário sem qualquer modulação límbica ou autonômica."
      ],
      correctIndex: 0,
      explanation: "Lanius et al. (2010) demonstraram dois perfis distintos de resposta a gatilhos traumáticos: o perfil clássico (sub-regulação pré-frontal -> hiperativação da amígdala e taquicardia) e o subtipo dissociativo (sobrerregulação pré-frontal medial/cingulado anterior rostral -> inibição excessiva límbica e desconexão subjetiva), embasando a inclusão do especificador dissociativo no DSM-5/5-TR."
    },
    {
      id: "pat-problema-tept-e22",
      difficulty: "dificil",
      question: "Na psicofarmacologia baseada em evidências do TEPT (quando associada à psicoterapia ou indicada pela gravidade/preferência do paciente), qual perfil medicamentoso possui maior respaldo nas diretrizes clínicas?",
      options: [
        "Benzodiazepínicos em monoterapia prolongada como primeira escolha para todos os clusters do TEPT.",
        "ISRS (como sertralina, paroxetina ou fluoxetina) e IRSN (venlafaxina) para sintomas nucleares, além de prazosina considerada em pesadelos traumáticos refratários.",
        "Antipsicóticos de primeira geração em altas doses como protocolo universal para qualquer exposição a trauma.",
        "Psicoestimulantes anfetamínicos prescritos à noite para neutralizar hipervigilância e sobressalto."
      ],
      correctIndex: 1,
      explanation: "Embora as psicoterapias focadas no trauma sejam a primeira linha preferencial, diretrizes como APA e VA/DoD respaldam ISRS (especialmente sertralina e paroxetina) e venlafaxina como farmacoterapia de primeira escolha, e prazosina (antagonista alfa-1 adrenérgico) como opção adjuvante específica para pesadelos/insônia hiperadrenérgica, contraindicando benzodiazepínicos rotineiros."
    },
    {
      id: "pat-problema-tept-e23",
      difficulty: "dificil",
      question: "Na clínica contemporânea do trauma ocupacional e de conflitos (ex.: profissionais de saúde em crises sanitárias, militares, sobreviventes de violência institucional), o que caracteriza o construto de 'Injúria Moral' (Moral Injury — Brett Litz et al.) em diálogo com o TEPT?",
      options: [
        "Um sinônimo de Transtorno da Personalidade Antissocial caracterizado por ausência total de remorso ético.",
        "Uma reação fóbica restrita ao medo fisiológico de morte física sem componentes de culpa ou vergonha.",
        "Sofrimento profundo por perpetrar, testemunhar ou falhar em impedir atos que violam códigos éticos nucleares (ou sofrer traição institucional), centrado em culpa, vergonha e desconfiança.",
        "Um especificador formal do Transtorno de Adaptação aplicável exclusivamente a crianças em idade pré-escolar."
      ],
      correctIndex: 2,
      explanation: "Brett Litz e colaboradores diferenciam o eixo clássico baseado no medo/ameaça de vida do TEPT do eixo da Injúria Moral: transgressões éticas severas ou traição por lideranças/instituições corroem senso de bondade e confiança, gerando vergonha, culpa existencial e risco suicida elevado, demandando abordagens que integrem reparação de sentido e autocompaixão (além de exposição ao medo)."
    },
    {
      id: "pat-problema-tept-e24",
      difficulty: "dificil",
      question: "Por que o DSM-5-TR inseriu o Transtorno do Luto Prolongado no capítulo de Transtornos Relacionados a Trauma e a Estressores, e como o clínico diferencia um 'luto traumático' de um TEPT isolado após morte violenta de um ente querido?",
      options: [
        "Porque toda morte violenta produz exclusivamente TEPT, tornando impossível diagnosticar Luto Prolongado comórbido.",
        "Porque no Luto Prolongado o paciente não sente saudade do falecido, mas apenas hipervigilância a ruídos na rua.",
        "Porque o Transtorno do Luto Prolongado exige duração inferior a trinta dias após o falecimento do familiar.",
        "Ambos respondem a um evento estressor/perda grave e podem coexistir; o Luto Prolongado centra-se em anseio/saudade e dor da separação (≥12m), enquanto o TEPT centra-se em medo, ameaça e revivência da cena."
      ],
      correctIndex: 3,
      explanation: "Na morte violenta ou acidental de alguém próximo, o sobrevivente pode desenvolver apenas Luto Prolongado, apenas TEPT ou ambos em comorbidade ('luto traumático'). Distinguir o núcleo de saudade/vínculo partido (Luto Prolongado) do núcleo de ameaça/revivência da violência (TEPT) orienta intervenções específicas para cada processo."
    },
    {
      id: "pat-problema-tept-e25",
      difficulty: "dificil",
      question: "Uma criança de 3 anos oriunda de institucionalização precoce severamente negligente mostra retraimento emocional extremo, afeto positivo reduzido e não busca consolo quando assustada. Qual conjunto de critérios diferencia o Transtorno de Apego Reativo (TAR) do Transtorno do Espectro Autista (TEA)?",
      options: [
        "O TAR exige histórico comprovado de cuidados extremamente insuficientes, não apresenta padrões restritos/repetitivos típicos do TEA e tende a melhorar significativamente em ambiente afetivo estável.",
        "O TEA decorre exclusivamente de negligência institucional severa nos dois primeiros anos de vida.",
        "O TAR caracteriza-se por estereotipias motoras complexas e hiperfoco sensorial inalteráveis mesmo após adoção responsiva.",
        "Não há critérios diferenciais clínicos entre ambos antes dos dez anos de idade segundo o DSM-5-TR."
      ],
      correctIndex: 0,
      explanation: "No DSM-5-TR, o Critério E do Transtorno de Apego Reativo exige descartar TEA. Embora ambos possam exibir retraimento e baixa responsividade social, o TAR pressupõe negligência social grave comprovada, ausência de interesses restritos/estereotipias características do TEA e marcante plasticidade/recuperação quando a criança passa a receber cuidados consistentes e afetuosos."
    },
    {
      id: "pat-problema-tept-e26",
      difficulty: "dificil",
      question: "Um adulto com histórico de abuso infantil prolongado apresenta tristeza persistente, culpa intensa, sentimento de inutilidade e isolamento social, mas nega flashbacks, pesadelos traumáticos, esquiva de lembretes do trauma e hipervigilância. À luz da CID-11, por que esse caso NÃO fecha critérios para TEPT Complexo (TEPT-C)?",
      options: [
        "Porque o TEPT Complexo na CID-11 só pode ser diagnosticado em sobreviventes de desastres naturais na vida adulta.",
        "Porque o diagnóstico de TEPT Complexo exige obrigatoriamente preencher TODOS os critérios nucleares do TEPT (revivência, esquiva e senso de ameaça) somados às três dimensões de DSO.",
        "Porque histórico de abuso infantil direciona automaticamente o diagnóstico para Transtorno da Personalidade Esquizoide.",
        "Porque a CID-11 dispensa sintomas de revivência e ameaça quando há autoconceito negativo e isolamento."
      ],
      correctIndex: 1,
      explanation: "Na estrutura hierárquica da CID-11 (OMS; Maercker et al., 2022), o TEPT Complexo é um diagnóstico 'irmão' que exige o preenchimento completo dos três núcleos do TEPT (revivência no presente, esquiva e percepção de ameaça) MAIS as três Perturbações da Auto-Organização (desregulação afetiva, autoconceito negativo e dificuldades relacionais). Sem os núcleos do TEPT, avaliam-se depressão crônica ou outras condições."
    }
  ]);
})();
