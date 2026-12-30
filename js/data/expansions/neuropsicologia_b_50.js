(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. DOENÇA DE ALZHEIMER & DEMÊNCIAS (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("neu-problema-alzheimer", [
    {
      id: "neu-problema-alzheimer-e01",
      difficulty: "facil",
      question: "Na classificação clínica proposta por Ronald Petersen para o Comprometimento Cognitivo Leve (CCL), como se diferenciam o CCL amnéstico de domínio único e o de múltiplos domínios?",
      options: [
        "No domínio único a autonomia cotidiana já foi perdida; nos múltiplos domínios a independência permanece integral.",
        "No domínio único o declínio objetivo restringe-se à memória episódica; nos múltiplos domínios afeta também atenção, linguagem ou executivas.",
        "No domínio único ocorre apenas esquecimento remoto infantil; nos múltiplos domínios há perda exclusiva de habilidades motoras.",
        "No domínio único o paciente apresenta alucinações visuais precoces; nos múltiplos domínios não há qualquer alteração nos testes."
      ],
      correctIndex: 1,
      explanation: "Ronald Petersen subdividiu o CCL em amnéstico e não amnéstico, cada um podendo envolver domínio único ou múltiplos domínios cognitivos. Em todos os subtipos de CCL (Transtorno Neurocognitivo Leve no DSM-5-TR), as atividades instrumentais e básicas de vida diária permanecem preservadas em sua independência geral."
    },
    {
      id: "neu-problema-alzheimer-e02",
      difficulty: "facil",
      question: "Ao rastrear um idoso universitário com queixa sutil de planejamento e lapsos recentes, por que o Montreal Cognitive Assessment (MoCA, Nasreddine et al.) costuma superar o Miniexame do Estado Mental (MEEM, Folstein et al.)?",
      options: [
        "Porque o MoCA dispensa qualquer ajuste pela escolaridade e elimina a necessidade de entrevista clínica com informantes.",
        "Porque o MoCA avalia exclusivamente orientação temporal e memória semântica remota, ignorando tarefas visuoconstrutivas.",
        "Porque o MoCA inclui provas executivas, visuoespaciais e evocação tardia mais exigentes, reduzindo o efeito teto no CCL.",
        "Porque o MEEM é aplicado apenas em crianças escolares e não possui estudos normativos validados para a população idosa brasileira."
      ],
      correctIndex: 2,
      explanation: "Desenvolvido por Ziad Nasreddine et al. (2005), o MoCA incorpora tarefas mais sensíveis a disfunções fronto-executivas e mnêmicas iniciais (como trilha alternada, desenho do relógio, abstração e evocação de cinco palavras), apresentando maior sensibilidade que o MEEM para detectar Comprometimento Cognitivo Leve em indivíduos escolarizados."
    },
    {
      id: "neu-problema-alzheimer-e03",
      difficulty: "facil",
      question: "Antes de concluir por uma síndrome demencial neurodegenerativa primária, qual conjunto de condições potencialmente reversíveis deve ser sistematicamente investigado pela equipe médica e neuropsicológica?",
      options: [
        "Hipotireoidismo, deficiência de vitamina B12, depressão maior, hidrocefalia de pressão normal e efeitos anticolinérgicos de fármacos.",
        "Apenas enxaqueca episódica sem aura, miopia corrigida com lentes e antecedentes antigos de fratura ortopédica periférica.",
        "Exclusivamente mutações genéticas do gene APP, acúmulo de proteína alfa-sinucleína e atrofia polar temporal bilateral.",
        "Somente afasia de condução congênita, prosopagnosia do desenvolvimento e transtorno de aprendizagem da escrita na infância."
      ],
      correctIndex: 0,
      explanation: "Diretrizes clínicas e o DSM-5-TR exigem o rastreio de causas potencialmente reversíveis ou tratáveis de declínio cognitivo — como distúrbios metabólicos (hipotireoidismo, hipovitaminose B12), depressão, hidrocefalia de pressão normal, neuroinfecções e polifarmácia anticolinérgica — antes de firmar etiologia neurodegenerativa."
    },
    {
      id: "neu-problema-alzheimer-e04",
      difficulty: "facil",
      question: "Na neuroquímica da Doença de Alzheimer, a degeneração precoce de neurônios colinérgicos no núcleo basal de Meynert fundamenta o uso sintomático de qual classe medicamentosa?",
      options: [
        "Antipsicóticos típicos de alta potência bloqueadores de receptores D2, destinados a restaurar a memória episódica.",
        "Benzodiazepínicos de meia-vida longa em uso contínuo, voltados a acelerar a velocidade de processamento cortical.",
        "Psicoestimulantes anfetamínicos em altas doses, prescritos para reverter a deposição extracelular de placas amiloides.",
        "Inibidores da acetilcolinesterase (como donepezila, rivastigmina e galantamina), que elevam a acetilcolina sináptica."
      ],
      correctIndex: 3,
      explanation: "Segundo Stephen Stahl (2021), a perda colinérgica originada no núcleo basal de Meynert contribui fortemente para os déficits de memória e atenção na Doença de Alzheimer. Os inibidores da acetilcolinesterase reduzem a degradação da acetilcolina na fenda sináptica, oferecendo benefício sintomático modesto sem interromper a neurodegeneração."
    },
    {
      id: "neu-problema-alzheimer-e05",
      difficulty: "facil",
      question: "Na evolução funcional típica da Doença de Alzheimer, qual sequência hierárquica de perda de autonomia costuma ser observada na avaliação com familiares?",
      options: [
        "Perda inicial de funções básicas como deglutição e controle esfincteriano, mantendo gestão financeira intacta até o estágio final.",
        "Perda simultânea e abrupta de todas as atividades básicas e instrumentais na primeira semana após o surgimento da queixa.",
        "Comprometimento precoce de atividades instrumentais complexas (finanças, medicação, compras) antes das atividades básicas (banho, vestir-se).",
        "Preservação contínua das atividades instrumentais complexas ao longo de toda a doença, com declínio restrito à escrita cursiva."
      ],
      correctIndex: 2,
      explanation: "A avaliação funcional por escalas como Pfeffer (FAQ) e Lawton-Brody demonstra que atividades instrumentais de vida diária (AIVDs), mais exigentes em memória prospectiva e funções executivas (gerir contas, controlar horários de remédios), deterioram-se nas fases iniciais, enquanto atividades básicas (ABVDs) costumam perder-se em estágios moderados a avançados."
    },
    {
      id: "neu-problema-alzheimer-e06",
      difficulty: "facil",
      question: "Durante uma entrevista inicial, um paciente de 76 anos nega qualquer problema de memória e afirma administrar tudo sozinho, enquanto a filha relata contas atrasadas, panelas queimadas e perguntas repetidas. Qual conceito explica essa divergência?",
      options: [
        "Anosognosia (redução da consciência do próprio déficit), achado frequente na Doença de Alzheimer que torna o informante indispensável.",
        "Pseudodemência depressiva pura, caracterizada invariavelmente por exagero dramático das próprias falhas cognitivas em consulta.",
        "Simulação consciente motivada por ganho secundário financeiro, comum em idosos sem comprometimento temporal medial.",
        "Efeito de aprendizagem acelerada no qual o paciente mascara voluntariamente a amnésia com estratégias compensatórias perfeitas."
      ],
      correctIndex: 0,
      explanation: "A anosognosia — déficit neurocognitivo no automonitoramento dos próprios erros — é comum desde fases relativamente iniciais da Doença de Alzheimer e contrasta com a autocrítica intensa típica da pseudodemência depressiva. Por isso, o DSM-5-TR enfatiza a corroboração clínica por um informante confiável."
    },
    {
      id: "neu-problema-alzheimer-e07",
      difficulty: "facil",
      question: "Um idoso de 73 anos desenvolve, em poucos meses, marcha lenta de passos curtos e 'pés colados ao chão' (marcha magnética), urgência/incontinência urinária e lentificação cognitiva executiva. Qual síndrome potencialmente tratável deve ser investigada?",
      options: [
        "Doença de Alzheimer de início precoce com atrofia isolada do córtex visual occipital primário.",
        "Hidrocefalia de Pressão Normal (HPN), definida classicamente pela tríade de Hakim-Adams.",
        "Afasia Progressiva Primária variante semântica, associada à perda do vocabulário concreto.",
        "Demência com Corpos de Lewy pura, definida exclusivamente por alucinações auditivas musicais."
      ],
      correctIndex: 1,
      explanation: "A tríade clássica de Hakim-Adams — apraxia da marcha ('magnética'), incontinência urinária e declínio cognitivo de perfil fronto-subcortical — caracteriza a Hidrocefalia de Pressão Normal (HPN). Trata-se de uma causa potencialmente reversível de demência, cuja avaliação médica envolve neuroimagem e teste de punção liquórica (tap test)."
    },
    {
      id: "neu-problema-alzheimer-e08",
      difficulty: "facil",
      question: "Uma idosa internada por infecção urinária passa, em menos de 24 horas, a apresentar confusão intensa, desorientação flutuante ao longo do dia, sonolência alternada com agitação e incapacidade de manter atenção. Segundo o DSM-5-TR, qual é a hipótese prioritária?",
      options: [
        "Doença de Alzheimer típica de instalação abrupta, dispensando investigação infecciosa ou metabólica aguda.",
        "Demência Frontotemporal variante comportamental, marcada por curso agudo reversível em poucas horas.",
        "Comprometimento Cognitivo Leve amnéstico estável, que não envolve flutuação da atenção nem do nível de consciência.",
        "Delirium (estado confusional agudo), emergência clínica distinta da demência pelo início súbito e flutuação atencional."
      ],
      correctIndex: 3,
      explanation: "No DSM-5-TR, o delirium distingue-se dos transtornos neurocognitivos maiores/leves pelo início agudo (horas a dias), flutuação marcante ao longo do dia e perturbação central da atenção e da consciência, geralmente desencadeada por infecção, desidratação ou medicação. Embora demência prévia aumente o risco de delirium, os quadros não se confundem."
    },
    {
      id: "neu-problema-alzheimer-e09",
      difficulty: "facil",
      question: "Familiares de um paciente com demência moderada relatam aumento da inquietação, desorientação e irritabilidade sempre ao entardecer ('síndrome do pôr do sol' ou sundowning). Qual abordagem inicial é recomendada pela literatura clínica?",
      options: [
        "Ajustar iluminação, reduzir ruídos e fadiga vespertina, manter rotina previsível e identificar dor ou desconforto físico.",
        "Administrar benzodiazepínicos de longa ação em doses crescentes antes de investigar gatilhos ambientais ou clínicos.",
        "Confrontar racionalmente o paciente a cada episódio para demonstrar que suas percepções vespertinas são ilógicas.",
        "Manter o paciente restrito ao leito no escuro desde o meio da tarde para suprimir qualquer estímulo sensorial."
      ],
      correctIndex: 0,
      explanation: "Nos Sintomas Comportamentais e Psicológicos da Demência (BPSD), diretrizes internacionais e o modelo centrado na pessoa (Kitwood; Livingston et al.) recomendam intervenções não farmacológicas como primeira linha: higiene do sono, boa iluminação ao entardecer, redução de sobrecarga sensorial, atividades calmas e investigação de dor, constipação ou infecções."
    },
    {
      id: "neu-problema-alzheimer-e10",
      difficulty: "medio",
      question: "No modelo neuropatológico de estadiamento de Braak e Braak para a proteína tau na Doença de Alzheimer, qual progressão anatômica explica a sequência clínica típica dos sintomas?",
      options: [
        "Início nos lobos occipitais primários, avançando ao cerebelo e atingindo o hipocampo apenas na fase terminal.",
        "Início simultâneo e homogêneo em todo o córtex motor primário, preservando o córtex entorrinal até estágios avançados.",
        "Início transentorrinal (I–II), extensão límbico-hipocampal (III–IV) e disseminação neocortical associativa (V–VI).",
        "Início restrito aos núcleos da base e substância negra mesencefálica, migrando posteriormente para o tronco encefálico."
      ],
      correctIndex: 2,
      explanation: "Os estágios de Braak e Braak (1991) descrevem a disseminação estereotipada dos emaranhados neurofibrilares tau: fases transentorrinais (assintomáticas/prodrômicas), fases límbicas/hipocampais (síndrome amnéstica típica do CCL/DA leve) e fases isocorticais associativas (comprometimento progressivo de linguagem, praxias, funções visuoespaciais e executivas)."
    },
    {
      id: "neu-problema-alzheimer-e11",
      difficulty: "medio",
      question: "Segundo os critérios diagnósticos de consenso de Ian McKeith et al. (2017), qual parâmetro temporal convencional ('regra de um ano') auxilia a distinguir clinicamente Demência com Corpos de Lewy (DCL) de Demência da Doença de Parkinson (DDP)?",
      options: [
        "Na DCL o parkinsonismo antecede a demência em pelo menos dez anos; na DDP os sintomas cognitivos surgem antes do tremor.",
        "Na DCL a demência ocorre antes ou dentro de um ano após o início do parkinsonismo; na DDP surge mais de um ano após o quadro motor.",
        "Apenas pacientes que desenvolvem alucinações visuais após cinco anos de evolução motora podem receber o diagnóstico de DCL.",
        "A regra de um ano refere-se à obrigatoriedade de aguardar doze meses sem tratamento antes de aplicar qualquer teste cognitivo."
      ],
      correctIndex: 1,
      explanation: "Embora DCL e DDP compartilhem fisiopatologia de alfa-sinucleinopatia, o consenso de McKeith et al. (2017) e o DSM-5-TR mantêm a regra prática de um ano: quando o declínio cognitivo precede o parkinsonismo ou surge concomitantemente/em até um ano do quadro motor, diagnostica-se DCL; quando surge em doença de Parkinson estabelecida há mais de um ano, diagnostica-se DDP."
    },
    {
      id: "neu-problema-alzheimer-e12",
      difficulty: "medio",
      question: "A esposa de um homem de 68 anos com flutuações atencionais e lapsos visuoespaciais relata que, há seis anos, ele grita, soca o ar e cai da cama 'vivendo' sonhos intensos durante a madrugada. Qual fenômeno clínico está descrito e qual sua relevância diagnóstica?",
      options: [
        "Insônia psicofisiológica primária, sem qualquer associação conhecida com doenças neurodegenerativas corticais.",
        "Sonambulismo benigno do sono profundo NREM, marcador específico da Demência Frontotemporal comportamental.",
        "Síndrome das pernas inquietas isolada, indicativa exclusiva de deficiência leve de ferro sem valor neurológico.",
        "Transtorno Comportamental do Sono REM (TCSR), característica clínica nuclear e pródromo forte de sinucleinopatias como a DCL."
      ],
      correctIndex: 3,
      explanation: "O Transtorno Comportamental do Sono REM decorre da perda da atonia muscular fisiológica durante o sono REM, levando à atuação física dos sonhos. Segundo McKeith et al. (2017), constitui uma das características nucleares da Demência com Corpos de Lewy e pode anteceder em anos os sintomas cognitivos ou motores."
    },
    {
      id: "neu-problema-alzheimer-e13",
      difficulty: "medio",
      question: "Qual perfil linguístico é mais característico das fases leve a moderada da Doença de Alzheimer típica, em contraste com as afasias motoras não fluentes?",
      options: [
        "Fala fluente com sintaxe e repetição relativamente preservadas no início, mas com anomia, circunlóquios e empobrecimento semântico.",
        "Fala telegráfica e laboriosa com grave agramatismo e apraxia articulatória severa mantendo intacto o acesso lexical semântico.",
        "Mutismo completo desde os primeiros meses de evolução, acompanhado de preservação perfeita da memória episódica recente.",
        "Incapacidade isolada de repetir sílabas curtas enquanto o discurso espontâneo permanece rico em substantivos específicos."
      ],
      correctIndex: 0,
      explanation: "Na Doença de Alzheimer típica, a patologia acomete redes temporoparietais associativas poupando inicialmente a mecânica articulatória e a sintaxe: o discurso mantém fluência e melodia, porém torna-se progressivamente mais vazio, com pausas anômicas, parafasias semânticas e redução marcante na fluência verbal categórica."
    },
    {
      id: "neu-problema-alzheimer-e14",
      difficulty: "medio",
      question: "Nos critérios consensuais de Maria Luisa Gorno-Tempini et al. (2011) para Afasias Progressivas Primárias (APP), qual quadro caracteriza a variante logopênica e qual patologia subjacente é mais frequentemente associada a ela?",
      options: [
        "Fala laboriosa com apraxia de fala e agramatismo severo, associada prioritariamente à atrofia occipital bilateral.",
        "Perda profunda do significado de palavras isoladas e objetos concretos, associada à atrofia do polo temporal anterior.",
        "Pausas frequentes por busca lexical e prejuízo na repetição de frases longas (alça fonológica), ligada em geral à patologia Alzheimer.",
        "Desinibição social precoce com linguagem preservada e ecolalia constante, associada à patologia de corpos de Lewy."
      ],
      correctIndex: 2,
      explanation: "A APP variante logopênica (Gorno-Tempini et al., 2011; Mesulam) envolve atrofia da junção temporoparietal posterior esquerda, prejudicando o resgate lexical e a memória operacional fonológica (falha na repetição de sentenças longas, com gramática e compreensão de palavras isoladas relativamente poupadas). Na maioria dos casos, a biologia subjacente é de Doença de Alzheimer."
    },
    {
      id: "neu-problema-alzheimer-e15",
      difficulty: "medio",
      question: "Na Afasia Progressiva Primária variante não fluente/agramática (Gorno-Tempini et al., 2011), quais alterações nucleares e qual padrão de neuroimagem distinguem esse subtipo?",
      options: [
        "Fala rápida e logorreica com neologismos e atrofia restrita ao hipocampo posterior direito.",
        "Agramatismo na produção verbal e/ou apraxia de fala progressiva com esforço articulatório, associada à atrofia fronto-insular esquerda.",
        "Compreensão severamente perdida para substantivos concretos com fala gramaticalmente fluida e atrofia temporal polar anterior.",
        "Flutuação diária intensa da vigilância com alucinações visuais nítidas e hipometabolismo occipital bilateral."
      ],
      correctIndex: 1,
      explanation: "A variante não fluente/agramática da APP compromete o giro frontal inferior posterior e a ínsula anterior do hemisfério esquerdo (frequentemente relacionada a tauopatias do espectro DLFT), gerando fala entrecortada, erros gramaticais, apraxia de fala e dificuldade na compreensão de sentenças sintaticamente complexas."
    },
    {
      id: "neu-problema-alzheimer-e16",
      difficulty: "medio",
      question: "Como a literatura internacional (Frank Jessen et al., SCD Initiative) define o Declínio Cognitivo Subjetivo (SCD) e qual conduta neuropsicológica é mais apropriada diante desse perfil?",
      options: [
        "Percepção persistente de piora cognitiva com desempenho normativo preservado nos testes, exigindo rastreio afetivo e seguimento longitudinal.",
        "Declínio objetivo grave em dois ou mais domínios acompanhado de perda imediata da independência financeira e doméstica.",
        "Condição benigna que garante proteção definitiva contra demência futura e dispensa qualquer controle de fatores vasculares.",
        "Diagnóstico formal de demência pré-clínica firmado apenas por autorrelato sem aplicação de instrumentos objetivos ou anamnese."
      ],
      correctIndex: 0,
      explanation: "No Declínio Cognitivo Subjetivo (SCD; Jessen et al., 2014/2020), a pessoa percebe piora persistente em relação ao seu patamar prévio, mas pontua dentro do esperado para idade e escolaridade em testes padronizados. Pode refletir ansiedade, depressão, privação de sono ou fase muito precoce de neurodegeneração, justificando manejo de fatores modificáveis e reavaliação periódica."
    },
    {
      id: "neu-problema-alzheimer-e17",
      difficulty: "medio",
      question: "Além de desinibição e apatia, quais sinais clínicos compõem os critérios diagnósticos de Katya Rascovsky et al. (2011) para Demência Frontotemporal variante comportamental (DFTvc)?",
      options: [
        "Desorientação espacial precoce, perda imediata do vocabulário de cores e hemiparesia direita flácida.",
        "Alucinações visuais recorrentes, flutuação da vigília e hipersensibilidade grave a bloqueadores D2.",
        "Marcha magnética de passos curtos, incontinência urinária precoce e ventriculomegalia comunicante.",
        "Perda de empatia, comportamentos perseverativos/compulsivos, hiperoralidade (preferência por doces) e perfil disexecutivo."
      ],
      correctIndex: 3,
      explanation: "Os critérios de Rascovsky et al. (2011) para DFTvc provável/possível listam seis eixos: desinibição precoce, apatia/inércia, perda precoce de simpatia/empatia, comportamentos perseverativos/estereotipados/compulsivos, hiperoralidade e mudanças dietéticas (busca intensa por doces) e perfil neuropsicológico disexecutivo com relativa preservação episódica e visuoespacial inicial."
    },
    {
      id: "neu-problema-alzheimer-e18",
      difficulty: "medio",
      question: "Embora a Demência Vascular seja classicamente associada à piora 'em degraus', em qual subtipo vascular o curso clínico costuma ser insidioso e progressivo, podendo simular uma demência degenerativa?",
      options: [
        "Demência por infarto cortical amplo único no território da artéria cerebral média esquerda com afasia súbita.",
        "Demência pós-hemorragia subaracnoide traumática com instalação instantânea após ruptura aneurismática.",
        "Demência vascular subcortical isquêmica (doença de pequenos vasos e leucoaraiose periventricular), de evolução mais gradual.",
        "Demência por infarto estratégico isolado no tálamo anterior esquerdo ocorrido em episódio agudo único."
      ],
      correctIndex: 2,
      explanation: "Na doença de pequenos vasos cerebrais (microangiopatia hipertensiva, infartos lacunares silenciosos e hiperintensidades de substância branca/leucoaraiose), o declínio executivo e a lentificação psicomotora frequentemente progridem de modo gradual e sem 'degraus' nítidos, exigindo integração entre neuropsicologia, neuroimagem e história vascular."
    },
    {
      id: "neu-problema-alzheimer-e19",
      difficulty: "dificil",
      question: "Uma arquiteta de 61 anos apresenta dificuldade progressiva para estacionar, ler linhas seguidas e reconhecer objetos sobrepostos, com síndrome de Balint parcial (simultagnosia) e memória episódica inicialmente poupada. A ressonância mostra atrofia parieto-occipital bilateral. Qual síndrome atípica está descrita?",
      options: [
        "Atrofia Cortical Posterior (variante visual/posterior da Doença de Alzheimer em sua maioria), frequentemente diagnosticada tardiamente como problema oftalmológico.",
        "Demência Frontotemporal variante comportamental típica, cujo foco anatômico inicial concentra-se no córtex visual estriado.",
        "Demência Vascular por infarto lacunar isolado no núcleo caudado direito com preservação integral da percepção visual complexa.",
        "Pseudodemência depressiva grave, caracterizada classicamente por simultagnosia, ataxia óptica e apraxia ocular progressivas."
      ],
      correctIndex: 0,
      explanation: "A Atrofia Cortical Posterior (ACP, descrita por Frank Benson e detalhada por Crutch et al., 2017) é uma variante focal atípica cuja patologia subjacente na vasta maioria dos casos é a Doença de Alzheimer. Compromete precocemente vias visuoespaciais e visuoperceptivas parieto-occipitais, preservando inicialmente memória episódica e insight."
    },
    {
      id: "neu-problema-alzheimer-e20",
      difficulty: "dificil",
      question: "No diagnóstico diferencial entre a rara variante comportamental/disexecutiva da Doença de Alzheimer e a Demência Frontotemporal variante comportamental (DFTvc), qual achado neuropsicológico e clínico reforça a hipótese de Doença de Alzheimer?",
      options: [
        "Preservação completa da memória episódica tardia acompanhada de hiperoralidade severa e perda total de empatia social.",
        "Comprometimento mais marcante de memória episódica (baixa retenção com pistas) e habilidades visuoespaciais, com menor desinibição social bizarra.",
        "Início exclusivo após os 85 anos com alucinações visuais nítidas e parkinsonismo grave já nos primeiros três meses.",
        "Ausência absoluta de biomarcadores amiloides no líquor ou PET acompanhada de atrofia restrita ao polo temporal anterior."
      ],
      correctIndex: 1,
      explanation: "Estudos de Ossenkoppele et al. (2015) demonstram que a variante disexecutiva/comportamental da DA pode mimetizar clinicamente a DFTvc, mas tende a exibir maior prejuízo objetivo em memória episódica e tarefas visuoespaciais, menos comportamentos sociais bizarros/hiperoralidade e positividade em biomarcadores amiloide/tau."
    },
    {
      id: "neu-problema-alzheimer-e21",
      difficulty: "dificil",
      question: "Qual é a compreensão neuropsicológica longitudinal contemporânea sobre idosos que apresentam um primeiro episódio de depressão tardia acompanhado de déficit cognitivo reversível ('pseudodemência depressiva')?",
      options: [
        "A reversão cognitiva após o tratamento antidepressivo garante que o paciente jamais desenvolverá um quadro demencial no futuro.",
        "A depressão tardia não tem qualquer relação epidemiológica com doença vascular cerebral ou patologia neurodegenerativa.",
        "O termo 'pseudodemência' obriga a encerrar definitivamente o acompanhamento cognitivo assim que o humor melhora.",
        "Mesmo após melhora clínica, esses pacientes mantêm risco elevado de conversão futura para demência, exigindo seguimento longitudinal."
      ],
      correctIndex: 3,
      explanation: "Revisões longitudinais (Livingston et al.; Butters et al.) evidenciam que a depressão de início tardio com comprometimento cognitivo pode atuar tanto como fator de risco quanto como pródromo inicial de demência vascular ou Doença de Alzheimer. Assim, mesmo com boa resposta ao tratamento depressivo, recomenda-se monitorização cognitiva periódica."
    },
    {
      id: "neu-problema-alzheimer-e22",
      difficulty: "dificil",
      question: "Na interpretação comparativa das tarefas de Fluência Verbal Semântica (animais) versus Fluência Verbal Fonêmica (letras F-A-S), qual dissociação é classicamente esperada na Doença de Alzheimer inicial comparada a quadros fronto-subcorticais puros?",
      options: [
        "Na DA inicial a fluência fonêmica cai severamente enquanto a fluência semântica permanece muito acima da média normativa.",
        "Na DA e na demência vascular ambas as fluências mantêm razão idêntica porque recrutam exatamente a mesma rede frontal isolada.",
        "Na DA inicial a fluência semântica costuma declinar mais que a fonêmica por vulnerabilidade temporal, padrão inverso ou nivelado nos subcorticais.",
        "A fluência semântica avalia exclusivamente força articulatória periférica, sem relação com integridade das redes conceituais temporais."
      ],
      correctIndex: 2,
      explanation: "Embora ambas exijam busca estratégica frontal, a fluência semântica depende criticamente da integridade das redes léxico-semânticas temporais. Por isso, na Doença de Alzheimer inicial (e na APP semântica), a fluência categórica cai desproporcionalmente em relação à fonêmica, enquanto déficits fronto-subcorticais tendem a penalizar fortemente a busca fonêmica."
    },
    {
      id: "neu-problema-alzheimer-e23",
      difficulty: "dificil",
      question: "Na análise qualitativa do Teste do Desenho do Relógio (TDR — Freedman; Shulman) no diagnóstico diferencial das demências, qual padrão de erro sugere mais fortemente degeneração conceitual típica da Doença de Alzheimer?",
      options: [
        "Erros conceituais (como apontar diretamente para '11' e '10' ou perder a representação de hora/ponteiros), frequentemente persistentes mesmo na cópia.",
        "Leve tremor cinético nos traços externos mantendo posicionamento perfeito dos números e dos ponteiros em 11h10.",
        "Apenas lentificação discreta na execução do círculo externo, com excelente planejamento espacial e sem distorções semânticas.",
        "Omissão exclusiva dos números do lado esquerdo preservando integralmente o significado simbólico dos ponteiros, típico apenas da DA inicial."
      ],
      correctIndex: 0,
      explanation: "A análise qualitativa do TDR agrega alto valor diferencial: falhas no planejamento espacial e perseveração predominam em quadros executivos/DCL (com melhora variável ou persistência construtiva na cópia), enquanto erros conceituais (como 'atração pelo estímulo' marcando 11 e 10 sem abstrair 'dez minutos') refletem perda de conhecimento semântico-executivo comum na Doença de Alzheimer."
    },
    {
      id: "neu-problema-alzheimer-e24",
      difficulty: "dificil",
      question: "Quanto à genética clínica da Doença de Alzheimer, qual distinção deve orientar a psicoeducação de familiares preocupados com hereditariedade?",
      options: [
        "Portar um alelo APOE ε4 determina com 100% de certeza o desenvolvimento de Alzheimer antes dos 55 anos de idade.",
        "Mutações autossômicas dominantes (APP, PSEN1, PSEN2) respondem por menos de 5% dos casos (início precoce); o APOE ε4 eleva risco sem ser determinístico.",
        "A forma tardia esporádica (após os 65 anos) segue herança mendeliana autossômica dominante pura sem influência ambiental.",
        "Testes genéticos de APOE substituem a avaliação neuropsicológica e são recomendados rotineiramente para diagnóstico de rotina em assintomáticos."
      ],
      correctIndex: 1,
      explanation: "A imensa maioria dos casos de Doença de Alzheimer é esporádica e multifatorial (início tardio >65 anos), em que o alelo APOE ε4 atua como fator de suscetibilidade (aumenta probabilidade e antecipa risco, mas não é necessário nem suficiente). Apenas uma pequena fração (<5%, geralmente precoce) decorre de mutações determinísticas em APP, PSEN1 ou PSEN2."
    },
    {
      id: "neu-problema-alzheimer-e25",
      difficulty: "dificil",
      question: "O que demonstrou o célebre 'Estudo das Freiras' (Nun Study, David Snowdon et al.) sobre a interação entre neuropatologia da Doença de Alzheimer e doença cerebrovascular (Demência Mista)?",
      options: [
        "A presença de infartos lacunares cerebrais protege o córtex contra o acúmulo de placas beta-amiloides e emaranhados tau.",
        "Patologia de Alzheimer e lesões vasculares são mutuamente excludentes, jamais coexistindo no mesmo encéfalo em necropsias.",
        "Apenas infartos hemorrágicos extensos influenciam o desempenho cognitivo; microinfartos subcorticais não têm impacto clínico.",
        "Lesões cerebrovasculares concomitantes reduzem drasticamente o limiar clínico, fazendo a patologia Alzheimer manifestar-se com muito maior gravidade."
      ],
      correctIndex: 3,
      explanation: "O Estudo das Freiras (Snowdon et al., 1997) evidenciou que participantes que atendiam a critérios neuropatológicos de DA apresentavam demência clínica muito mais frequente e grave quando havia infartos lacunares associados. Esse achado consolidou a relevância da Demência Mista e do controle rigoroso da saúde vascular ao longo da vida."
    },
    {
      id: "neu-problema-alzheimer-e26",
      difficulty: "dificil",
      question: "Na interface entre neuropsicologia clínica e avaliação de capacidade decisória (civil ou de consentimento) em pessoas com demência leve, qual princípio ético-técnico deve prevalecer?",
      options: [
        "O diagnóstico de Doença de Alzheimer anula automaticamente toda capacidade decisória do paciente em qualquer esfera da vida.",
        "A pontuação isolada no MEEM abaixo de 24 pontos substitui a avaliação funcional específica para determinar interdição total.",
        "A capacidade decisória é domínio-específica e dinâmica: o paciente pode precisar de apoio financeiro mantendo autonomia para preferências pessoais.",
        "Familiares devem assumir integralmente todas as escolhas cotidianas desde a fase de CCL para prevenir conflitos futuros."
      ],
      correctIndex: 2,
      explanation: "Diretrizes da APA/ABA e da neuropsicologia forense (Marson et al.; Estatuto da Pessoa com Deficiência) estabelecem que diagnóstico não equivale a incapacidade global. A avaliação deve examinar competências específicas (compreensão, apreciação, raciocínio e expressão de escolha) para cada decisão, priorizando o menor grau de restrição e o apoio à tomada de decisão."
    }
  ]);

  // =========================================================================
  // 2. AFASIAS & TRANSTORNOS DE LINGUAGEM (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("neu-problema-afasias", [
    {
      id: "neu-problema-afasias-e01",
      difficulty: "facil",
      question: "No modelo conexionista clássico de Wernicke-Lichtheim-Geschwind ('casa de Lichtheim'), qual princípio estrutural explica o surgimento dos diferentes subtipos clássicos de afasia?",
      options: [
        "Toda lesão em qualquer ponto do encéfalo produz perda homogênea da linguagem, sem relação com vias de conexão.",
        "Apenas o centro motor frontal participa da linguagem, enquanto áreas temporais e fibras brancas não influenciam a fala.",
        "As síndromes afásicas decorrem exclusivamente de lesões nos nervos cranianos periféricos que inervam a laringe e a língua.",
        "As afasias resultam tanto de lesões nos centros corticais (Broca e Wernicke) quanto da desconexão de feixes entre eles e áreas conceituais."
      ],
      correctIndex: 3,
      explanation: "Elaborado por Carl Wernicke (1874), Ludwig Lichtheim (1885) e revitalizado por Norman Geschwind (1965), o modelo clássico propôs que a linguagem emerge da interação entre representações motoras (Broca), auditivo-verbais (Wernicke), áreas conceituais e os tratos de substância branca que os conectam, prevendo inclusive as síndromes de desconexão."
    },
    {
      id: "neu-problema-afasias-e02",
      difficulty: "facil",
      question: "Ao descrever uma cena cotidiana, um paciente pós-AVC frontal esquerdo diz com esforço pausado: 'Menino... bola... cair... água'. Qual característica linguística clássica da Afasia de Broca está exemplificada?",
      options: [
        "Jargonafasia fluente, marcada por excesso de palavras funcionais vazias e neologismos rápidos.",
        "Agramatismo ('fala telegráfica'), com omissão de artigos, preposições e flexões verbais mantendo palavras de conteúdo.",
        "Ecolalia involuntária, em que o paciente repete mecanicamente frases inteiras ouvidas do examinador.",
        "Logorreia associada à perda completa da consciência sobre as próprias falhas de expressão oral."
      ],
      correctIndex: 1,
      explanation: "O agramatismo é uma marca semiológica da Afasia de Broca (Goodglass & Kaplan; Mansur & Radanovic, 2004): a emissão é reduzida, laboriosa e 'telegráfica', preservando preferencialmente substantivos e verbos de conteúdo enquanto suprime palavras de classe fechada (preposições, artigos, conjunções) e morfologia flexional."
    },
    {
      id: "neu-problema-afasias-e03",
      difficulty: "facil",
      question: "Durante a anamnese, um paciente com Afasia de Wernicke fala fluentemente em ritmo normal: 'Eu fui no brastilho pegar o caloneiro para o sarpel'. Como a neurolinguística classifica esses vocábulos inexistentes produzidos em cadeia?",
      options: [
        "Neologismos compondo um discurso em jargão (jargonafasia), típicos de afasias fluentes posteriores.",
        "Circunlóquios compensatórios bem-sucedidos, característicos da Afasia Anômica leve com boa compreensão.",
        "Disartria flácida pura, resultante exclusivamente de fraqueza muscular periférica dos lábios e do palato mole.",
        "Agramatismo expressivo não fluente, causado pela omissão deliberada de conjunções e preposições gramaticais."
      ],
      correctIndex: 0,
      explanation: "Na Afasia de Wernicke severa, distorções fonológicas e lexicais extensas geram neologismos (sequências fonologicamente plausíveis na língua, mas sem referente real no léxico). Quando dominam a fala fluente e prosódica, configuram a jargonafasia, usualmente acompanhada de grave falha de compreensão e automonitoramento."
    },
    {
      id: "neu-problema-afasias-e04",
      difficulty: "facil",
      question: "Um paciente pós-AVC em zona limítrofe temporo-occipital esquerda apresenta fala fluente porém vazia de sentido, grave dificuldade para compreender perguntas simples e, paradoxalmente, repete frases longas com precisão. Qual síndrome clássica ele exibe?",
      options: [
        "Afasia de Broca clássica, definida por fala não fluente e repetição gravemente comprometida.",
        "Afasia de Condução, caracterizada por excelente compreensão auditiva e fracasso isolado na repetição.",
        "Afasia Transcortical Sensorial, que combina fala fluente e baixa compreensão com repetição preservada.",
        "Afasia Global completa, na qual expressão, compreensão e repetição encontram-se abolidas."
      ],
      correctIndex: 2,
      explanation: "Na taxonomia da Escola de Boston (Goodglass & Kaplan), a Afasia Transcortical Sensorial assemelha-se à de Wernicke na fluência parafásica e no déficit de compreensão semântica, mas distingue-se nitidamente pela repetição preservada (muitas vezes ecolálica), pois a lesão poupa o arco perisilviano central."
    },
    {
      id: "neu-problema-afasias-e05",
      difficulty: "facil",
      question: "Familiares de um paciente com Afasia Global receiam que o uso de pranchas de Comunicação Aumentativa e Alternativa (CAA) 'deixe o cérebro preguiçoso e impeça a volta da fala'. O que demonstram as evidências fono-neuropsicológicas?",
      options: [
        "O receio familiar procede: o uso precoce de figuras ou gestos bloqueia definitivamente a neuroplasticidade oral.",
        "A CAA não inibe a recuperação verbal; ao contrário, reduz frustração, amplia autonomia e frequentemente estimula a produção oral.",
        "A CAA deve ser introduzida apenas após dez anos de lesão, quando não houver mais qualquer atividade cognitiva residual.",
        "Recursos de CAA destinam-se exclusivamente a crianças pequenas e não têm aplicação validada em adultos pós-AVC."
      ],
      correctIndex: 1,
      explanation: "A literatura em reabilitação da afasia (LPAA; Aura Kagan; Mansur & Radanovic) refuta o mito de que a CAA prejudique a fala: oferecer canais multimodais (pranchas, escrita de palavras-chave, pictogramas, tablets) reduz o isolamento, previne depressão secundária e atua como pista facilitadora que pode apoiar o resgate verbal."
    },
    {
      id: "neu-problema-afasias-e06",
      difficulty: "facil",
      question: "Ao tentar nomear a figura de um 'guarda-chuva', um paciente com Afasia Anômica diz com fluência preservada: 'Ah, eu sei o que é... a gente abre quando cai água do céu para não se molhar'. Como se denomina esse fenômeno?",
      options: [
        "Neologismo jargônico, indicando destruição completa das representações conceituais do objeto.",
        "Perseveração motora, refletindo repetição involuntária da palavra dita no item anterior do teste.",
        "Agramatismo expressivo, caracterizado pela incapacidade de conjugar verbos e utilizar pronomes.",
        "Circunlóquio, estratégia descritiva que evidencia conhecimento semântico preservado diante de falha no acesso lexical."
      ],
      correctIndex: 3,
      explanation: "O circunlóquio ('rodeio' descritivo pela função ou contexto) é típico da anomia: mostra que o paciente mantém intacta a representação conceitual do objeto (sabe exatamente para que serve), mas enfrenta bloqueio na recuperação da forma fonológica do nome específico no léxico."
    },
    {
      id: "neu-problema-afasias-e07",
      difficulty: "facil",
      question: "Qual proposição descreve com maior rigor científico a relação entre lateralidade manual (destros vs. canhotos) e dominância hemisférica para a linguagem?",
      options: [
        "Quase todos os destros (~95%) e também a maioria dos canhotos (~70%) apresentam dominância do hemisfério esquerdo para a linguagem.",
        "Todos os indivíduos canhotos apresentam dominância exclusiva do hemisfério direito, jamais desenvolvendo afasia após AVC esquerdo.",
        "A dominância linguística distribui-se exatamente 50% à esquerda e 50% à direita na população adulta destra saudável.",
        "O hemisfério dominante para linguagem inverte-se espontaneamente após os 60 anos devido ao envelhecimento normal."
      ],
      correctIndex: 0,
      explanation: "Estudos clínicos clássicos (Geschwind; teste de Wada e neuroimagem funcional) mostram forte lateralização esquerda da linguagem em cerca de 95% dos destros e em aproximadamente 60%–70% dos canhotos, ficando os demais canhotos distribuídos entre representação bilateral ou dominância direita."
    },
    {
      id: "neu-problema-afasias-e08",
      difficulty: "facil",
      question: "Um paciente com Afasia de Broca severa não consegue formar uma frase simples para pedir água, mas consegue contar de 1 a 10 em sequência e cantarolar o refrão de uma música antiga. Como o princípio de John Hughlings Jackson explica essa dissociação?",
      options: [
        "Indica simulação consciente do paciente, pois quem consegue cantar não pode ter lesão cerebral verdadeira.",
        "Demonstra que a contagem automática depende exclusivamente da área de Broca intacta no lobo frontal esquerdo.",
        "Fala automática/emocional (não proposicional) recruta redes subcorticais e do hemisfério direito, mais resistentes à lesão esquerda.",
        "Comprova que a lesão restringe-se aos músculos das cordas vocais, poupando o sistema nervoso central."
      ],
      correctIndex: 2,
      explanation: "Hughlings Jackson distinguiu linguagem proposicional (voluntária, criativa, altamente dependente do córtex perisilviano esquerdo) de linguagem não proposicional ou automática (séries aprendidas, rezas, canções, interjeições emocionais), que se apoia em circuitos subcorticais e do hemisfério direito e frequentemente sobrevive em afasias graves."
    },
    {
      id: "neu-problema-afasias-e09",
      difficulty: "facil",
      question: "Na bateria de avaliação neuropsicológica da linguagem, qual é o objetivo principal do clássico Token Test (Ennio De Renzi e Luigi Vignolo)?",
      options: [
        "Avaliar exclusivamente a força articulatória labial e a velocidade máxima de repetição de sílabas isoladas.",
        "Detectar prejuízos sutis de compreensão auditiva e processamento sintático por comandos progressivamente complexos com fichas geométricas.",
        "Mensurar o vocabulário visual de objetos raros por meio de desenhos em preto e branco apresentados em cartões.",
        "Avaliar a memória episódica autobiográfica remota por meio de entrevistas abertas com familiares próximos."
      ],
      correctIndex: 1,
      explanation: "O Token Test (De Renzi & Vignolo, 1962) emprega fichas de diferentes cores, formas e tamanhos em instruções crescentemente complexas ('Toque o círculo vermelho pequeno e o quadrado verde grande'), eliminando pistas contextuais redundantes e revelando déficits finos de compreensão linguística e memória operacional verbal."
    },
    {
      id: "neu-problema-afasias-e10",
      difficulty: "medio",
      question: "Durante o Teste de Nomeação de Boston (BNT — Kaplan, Goodglass & Weintraub), um paciente não evoca o nome 'rinoceronte' diante da figura, mas responde prontamente quando o avaliador fornece a pista fonêmica ('ri...'). O que essa resposta indica?",
      options: [
        "Destruição irreversível do conceito semântico do animal no polo temporal anterior bilateral.",
        "Cegueira cortical occipital que impediu o paciente de discriminar o contorno visual básico do desenho.",
        "Recusa opositiva intencional diante de figuras de animais selvagens sem relação com o léxico.",
        "Integridade relativa da representação semântica e fonológica, com dificuldade primária na via de acesso/evocação lexical."
      ],
      correctIndex: 3,
      explanation: "A análise qualitativa das pistas no BNT (semânticas vs. fonêmicas) ajuda a localizar o nível da anomia: quando a pista fonêmica desbloqueia rapidamente a palavra correta, infere-se que o conhecimento conceitual e a forma da palavra estão preservados, tratando-se de falha no acesso lexical — diferentemente da degradação semântica, em que pistas raramente ajudam."
    },
    {
      id: "neu-problema-afasias-e11",
      difficulty: "medio",
      question: "Na maioria das síndromes afásicas pós-AVC esquerdo, qual correspondência costuma ser observada entre o perfil da fala oral e o padrão da escrita (agrafia afásica)?",
      options: [
        "A escrita tende a espelhar a fala: lenta, esforçada e agramática na Afasia de Broca; graficamente fluida porém paragráfica e vazia na de Wernicke.",
        "Na Afasia de Broca a escrita cursiva permanece perfeitamente rápida e gramatical, enquanto na de Wernicke há paralisia total da mão direita.",
        "A escrita só se altera em lesões occipitais puras, mantendo-se integralmente poupada em todas as afasias perisilvianas.",
        "Tanto na Afasia de Broca quanto na de Wernicke a escrita exibe exatamente o mesmo padrão de cópia espelhada sem erros ortográficos."
      ],
      correctIndex: 0,
      explanation: "Por ser a afasia um transtorno central da linguagem simbólica (Mansur & Radanovic, 2004), a agrafia afásica geralmente acompanha a semiologia oral: pacientes com Broca produzem escrita reduzida, agramática e com omissões (frequentemente agravada por hemiparesia direita), enquanto pacientes com Wernicke escrevem com grafia fluida, mas repleta de paragrafias e jargão."
    },
    {
      id: "neu-problema-afasias-e12",
      difficulty: "medio",
      question: "Um paciente sofre infarto focal restrito ao tálamo esquerdo (sem lesão cortical direta visível na tomografia), evoluindo com hipofonia, anomia flutuante, parafasias semânticas e repetição preservada. Como a neuropsicologia explica as chamadas 'afasias subcorticais'?",
      options: [
        "Trata-se de erro de laudo radiológico, pois o tálamo e os núcleos da base não possuem conexões com redes linguísticas.",
        "O tálamo armazena diretamente todas as regras sintáticas da língua portuguesa de modo independente do córtex.",
        "Resultam da interrupção de alças córtico-subcorticais e de hipofunção cortical à distância (diásquise) nas redes perisilvianas.",
        "Afasias subcorticais equivalem sempre a disartria periférica, jamais comprometendo acesso lexical ou compreensão semântica."
      ],
      correctIndex: 2,
      explanation: "Estudos modernos de neuroimagem e neurolinguística demonstram que o tálamo esquerdo e o estriado integram redes distribuídas de atenção lexical e ativação linguística. Lesões nesses núcleos provocam quadros afásicos (frequentemente semelhantes às afasias transcorticais) tanto pela ruptura dessas alças quanto por hipoperfusão/diásquise no córtex perisilviano sobrejacente."
    },
    {
      id: "neu-problema-afasias-e13",
      difficulty: "medio",
      question: "Na avaliação à beira do leito de três pacientes pós-AVC esquerdo, o Paciente X apresenta fala fluente, compreensão intacta e repetição muito prejudicada; o Paciente Y apresenta fala fluente, compreensão muito prejudicada e repetição preservada. Eles correspondem, respectivamente, a:",
      options: [
        "Afasia de Wernicke e Afasia de Broca.",
        "Afasia de Condução e Afasia Transcortical Sensorial.",
        "Afasia Transcortical Motora e Afasia Global.",
        "Afasia Anômica pura e Afasia de Condução."
      ],
      correctIndex: 1,
      explanation: "Aplicando o algoritmo clássico de Boston (fluência × compreensão × repetição): fluente + boa compreensão + repetição comprometida define a Afasia de Condução (X); fluente + compreensão comprometida + repetição preservada define a Afasia Transcortical Sensorial (Y)."
    },
    {
      id: "neu-problema-afasias-e14",
      difficulty: "medio",
      question: "Um paciente destro sofre AVC extenso no hemisfério direito: mantém vocabulário, gramática e repetição intactos, mas passa a falar em tom monótono, interpreta piadas ao pé da letra e perde o fio condutor em conversas longas. Como se classifica esse quadro?",
      options: [
        "Afasia de Wernicke clássica, uma vez que a compreensão literal de palavras isoladas foi destruída.",
        "Afasia Global residual, indicando dominância linguística sintática absoluta do lobo parietal direito.",
        "Apraxia de fala pura, explicada pela perda do sequenciamento fonológico articulatório no giro pré-central.",
        "Transtorno cognitivo-comunicativo por lesão do hemisfério direito, afetando prosódia afetiva, pragmática e discurso."
      ],
      correctIndex: 3,
      explanation: "Embora o hemisfério esquerdo lidere fonologia e sintaxe na maioria dos destros, o hemisfério direito é crucial para a comunicação pragmática: prosódia emocional (aprosódia quando lesado), compreensão de metáforas, ironia, humor e macroestrutura do discurso (Joanette; Mansur & Radanovic)."
    },
    {
      id: "neu-problema-afasias-e15",
      difficulty: "medio",
      question: "Em uma prova de nomeação visual, o paciente acerta o item 1 ('chave'), mas nos itens seguintes ('pente', 'relógio' e 'tesoura') continua respondendo repetidamente 'chave... chave...'. Qual fenômeno neuropsicológico está ocorrendo?",
      options: [
        "Perseveração verbal (recorrente), indicando falha de inibição e desengajamento da resposta anteriormente ativada.",
        "Parafasia semântica pura, pois 'chave' pertence à mesma categoria taxonômica de 'pente' e 'relógio'.",
        "Parafasia fonêmica por substituição consonantal sistemática nos fonemas iniciais das palavras-alvo.",
        "Anomia óptica seletiva, na qual o paciente reconhece o objeto apenas pelo tato sem repetir respostas anteriores."
      ],
      correctIndex: 0,
      explanation: "A perseveração verbal (frequente em afasias associadas a lesões frontais ou subcorticais) caracteriza-se pela manutenção inadequada de uma resposta prévia quando o estímulo já mudou. Diferencia-se da parafasia semântica porque a resposta intrusa não deriva da relação conceitual com o novo item, mas da persistência de ativação anterior."
    },
    {
      id: "neu-problema-afasias-e16",
      difficulty: "medio",
      question: "Qual síntese reflete com precisão o conhecimento atual sobre a trajetória de recuperação e o papel da reabilitação fono-neuropsicológica nas afasias pós-AVC?",
      options: [
        "Toda melhora comunicativa termina irreversivelmente aos 90 dias pós-AVC, tornando inútil qualquer terapia na fase crônica.",
        "A recuperação depende exclusivamente de medicação vasodilatadora, não havendo benefício mensurável da terapia comportamental de linguagem.",
        "A recuperação espontânea é mais intensa nos primeiros meses (3–6 meses), mas terapias intensivas e funcionais geram ganhos também na fase crônica.",
        "Apenas pacientes com Afasia Anômica leve respondem à reabilitação, sendo contraindicada terapia em afasias moderadas a graves."
      ],
      correctIndex: 2,
      explanation: "Embora a resolução do edema, da diásquise e a neuroplasticidade aguda acelerem a recuperação nos primeiros 3 a 6 meses, revisões Cochrane (Brady et al.) confirmam que reabilitação fonoaudiológica e neuropsicológica estruturada, com dose e intensidade adequadas, promove ganhos comunicativos significativos inclusive anos após o AVC."
    },
    {
      id: "neu-problema-afasias-e17",
      difficulty: "medio",
      question: "Na reabilitação das afasias com forte componente anômico, em que se baseia a técnica baseada em evidências denominada Análise de Traços Semânticos (Semantic Feature Analysis — SFA)?",
      options: [
        "Treinar exclusivamente exercícios de sopro e mobilidade de língua diante do espelho sem envolver significados lexicais.",
        "Ativar sistematicamente atributos do conceito-alvo (categoria, função, aparência, contexto) para fortalecer a rede semântica e facilitar o resgate do nome.",
        "Impedir o paciente de descrever qualquer característica do objeto até que pronuncie a palavra exata em menos de dois segundos.",
        "Substituir todas as palavras concretas por números abstratos memorizados em listas repetitivas descontextualizadas."
      ],
      correctIndex: 1,
      explanation: "Desenvolvida por Boyle e Coelho (1995), a Análise de Traços Semânticos (SFA) organiza um mapa visual em torno da figura-alvo solicitando grupo, uso, ação, propriedades, localização e associação. A ativação espalhada na rede léxico-semântica facilita a evocação tanto de itens treinados quanto, frequentemente, de itens não treinados."
    },
    {
      id: "neu-problema-afasias-e18",
      difficulty: "medio",
      question: "Após um AVC de tronco encefálico, um engenheiro fala de modo arrastado, baixo e anasalado, dificultando o entendimento oral; porém, compreende textos complexos e digita e-mails impecáveis em gramática e vocabulário. Qual diagnóstico diferencial está correto?",
      options: [
        "Afasia de Broca moderada, pois toda fala lenta e difícil após AVC caracteriza afasia expressiva.",
        "Afasia Transcortical Motora, já que o paciente prefere comunicar-se por escrita em vez de falar espontaneamente.",
        "Apraxia de fala pura, pois lesões de tronco encefálico comprometem seletivamente o planejamento motor cortical.",
        "Disartria isolada, visto que o sistema simbólico da linguagem (compreensão e escrita) está intacto, havendo falha na execução neuromuscular."
      ],
      correctIndex: 3,
      explanation: "O teste decisivo entre afasia e disartria envolve avaliar canais não vocais (compreensão e escrita): escrita gramaticalmente íntegra e compreensão preservada excluem comprometimento simbólico central (afasia), enquanto fala arrastada, hipofônica e hipernasal pós-lesão de tronco encefálico confirma disartria (execução motora periférica/bulbar)."
    },
    {
      id: "neu-problema-afasias-e19",
      difficulty: "dificil",
      question: "O que demonstraram estudos neuroanatômicos modernos de lesão-sintoma (como J. P. Mohr et al., 1978, e Nina Dronkers com o cérebro preservado do paciente 'Tan' de Broca) sobre a anatomia real da Afasia de Broca crônica?",
      options: [
        "Lesão restrita à área de Broca (BA 44/45) gera afasia leve e transitória; a Afasia de Broca persistente envolve danos mais amplos à ínsula, opérculo e substância branca.",
        "A Afasia de Broca crônica decorre exclusivamente de uma lesão puntiforme isolada de 2 milímetros na pars triangularis sem envolvimento de fibras brancas.",
        "A reanálise por ressonância do cérebro do paciente 'Tan' provou que ele não possuía qualquer lesão no hemisfério esquerdo.",
        "A área de Broca participa apenas da leitura silenciosa, não tendo relação nenhuma com planejamento articulatório ou sintaxe."
      ],
      correctIndex: 0,
      explanation: "Mohr et al. (1978) e a ressonância de alta resolução do cérebro de Leborgne ('Tan') feita por Nina Dronkers et al. (2007) mostraram que lesões estritamente limitadas à área de Broca causam apraxia/mutismo transitórios; a síndrome completa e duradoura de Afasia de Broca exige extensão à ínsula anterior, substância branca profunda (fascículo longitudinal superior) e regiões adjacentes."
    },
    {
      id: "neu-problema-afasias-e20",
      difficulty: "dificil",
      question: "Em revisões contemporâneas baseadas em neuroimagem e afasias degenerativas e vasculares (Marsel Mesulam et al., 2015), como foi refinada a visão clássica sobre a 'área de Wernicke' e a compreensão da linguagem?",
      options: [
        "Confirmou-se que a compreensão de palavras isoladas depende inteiramente do giro frontal inferior esquerdo e não do lobo temporal.",
        "Evidenciou-se dissociação: o córtex temporoparietal posterior sustenta memória fonológica e sintaxe, enquanto o polo/giro temporal anterior-médio ancora a compreensão de palavras.",
        "Demonstrou-se que a área de Wernicke controla apenas a entonação musical, transferindo toda a semântica verbal ao cerebelo.",
        "Ficou estabelecido que a destruição completa da área de Wernicke nunca prejudica a repetição nem a compreensão de frases longas."
      ],
      correctIndex: 1,
      explanation: "Mesulam et al. (2015) demonstraram que o antigo centro único de Wernicke mistura funções distintas: lesões no córtex temporoparietal posterior (Wernicke clássico) comprometem severamente repetição e compreensão de sentenças complexas, enquanto a compreensão de palavras isoladas depende crucialmente das regiões temporais anteriores e médias na via ventral."
    },
    {
      id: "neu-problema-afasias-e21",
      difficulty: "dificil",
      question: "Um paciente mantém audiometria tonal básica funcional e identifica prontamente o som de uma campainha ou latido, além de falar, ler e escrever normalmente; contudo, relata que a fala das pessoas 'parece um idioma estrangeiro incompreensível' e não consegue repetir nem escrever sob ditado. Qual síndrome rara está descrita?",
      options: [
        "Afasia de Wernicke típica, caracterizada por leitura e escrita igualmente comprometidas e fala repleta de jargão.",
        "Afasia de Condução pura, na qual a compreensão auditiva da fala espontânea permanece perfeitamente preservada.",
        "Alexia sem agrafia, em que apenas a entrada visual de letras está desconectada das áreas linguísticas esquerdas.",
        "Surdez Verbal Pura (agnosia auditiva verbal), por desconexão das entradas auditivas fonêmicas em relação às redes linguísticas."
      ],
      correctIndex: 3,
      explanation: "Na Surdez Verbal Pura (tipicamente por lesões bilaterais nos giros temporais superiores ou desconexão subcortical das radiações auditivas até a área de Wernicke esquerda), o sistema linguístico central está preservado (fala, leitura e escrita espontânea intactas), mas falha especificamente a decodificação fonêmica da fala ouvida, diferindo da Afasia de Wernicke."
    },
    {
      id: "neu-problema-afasias-e22",
      difficulty: "dificil",
      question: "No modelo cognitivo de leitura de dupla rota (Max Coltheart; Marshall & Newcombe), qual padrão de erros em leitura em voz alta é patognomônico da Dislexia Profunda adquirida (frequentemente associada a extensas lesões perisilvianas esquerdas)?",
      options: [
        "Regularização exclusiva de palavras irregulares com leitura perfeita de pseudopalavras e ausência total de erros semânticos.",
        "Omissão sistemática das primeiras letras à esquerda de cada palavra sem impacto do significado ou classe gramatical.",
        "Paralexias semânticas ('navio' lido como 'barco'), incapacidade de ler pseudopalavras e melhor desempenho em substantivos concretos do que abstratos.",
        "Leitura impecável de todas as pseudopalavras novas acompanhada de incapacidade de reconhecer faces humanas familiares."
      ],
      correctIndex: 2,
      explanation: "A dislexia profunda adquirida representa comprometimento grave tanto da rota fonológica (incapacidade total com pseudopalavras) quanto de componentes da rota lexical, gerando paralexias semânticas características (ler 'floresta' como 'árvore'), erros visuais/derivacionais e efeito de imaginabilidade/classe gramatical (melhor leitura de concretos do que funcionais)."
    },
    {
      id: "neu-problema-afasias-e23",
      difficulty: "dificil",
      question: "Na literatura neurolinguística clássica e contemporânea, o que define rigorosamente um caso de 'Afasia Cruzada' (Crossed Aphasia)?",
      options: [
        "Afasia resultante de lesão exclusivamente no hemisfério direito em um indivíduo comprovadamente destro, sem histórico de lesão cerebral precoce esquerda.",
        "Afasia observada em qualquer indivíduo canhoto após sofrer um Acidente Vascular Cerebral no hemisfério esquerdo.",
        "Afasia na qual o paciente perde simultaneamente a compreensão oral no idioma materno e a escrita em uma segunda língua.",
        "Síndrome caracterizada por lesão no hemisfério esquerdo acompanhada de hemiplegia ipsilateral do mesmo lado da lesão."
      ],
      correctIndex: 0,
      explanation: "A Afasia Cruzada (rara, cerca de 1%–3% das afasias em destros) refere-se à manifestação de afasia verdadeira após lesão hemisférica direita em sujeito fortemente destro (sem sinistralidade familiar marcante ou reorganização por dano precoce à esquerda), evidenciando organização atípica da dominância linguística."
    },
    {
      id: "neu-problema-afasias-e24",
      difficulty: "dificil",
      question: "Na avaliação neurolinguística das agrafias centrais pelo modelo cognitivo de dupla rota da escrita, um paciente escreve perfeitamente pseudopalavras sob ditado ('brapelo'), mas comete erros fonologicamente plausíveis em palavras irregulares ('chácara' grafada 'xácara'; 'exame' grafada 'ezame'). Esse padrão caracteriza:",
      options: [
        "Agrafia fonológica, por lesão da conversão fonema-grafema com preservação da rota lexical ortográfica.",
        "Agrafia lexical (ou de superfície), por prejuízo da memória ortográfica lexical com preservação da rota fonológica.",
        "Agrafia apráxica periférica, causada exclusivamente por desorganização motora na formação gráfica das letras.",
        "Agrafia espacial por heminegligência, definida pelo uso exclusivo da margem direita da folha de papel."
      ],
      correctIndex: 1,
      explanation: "No modelo de dupla rota da escrita, a agrafia lexical (de superfície) lesa o léxico ortográfico de saída, obrigando o paciente a escrever por conversão som-letra (rota fonológica preservada): pseudopalavras e palavras regulares saem corretas, mas palavras irregulares sofrem regularização fonética. O padrão inverso define a agrafia fonológica."
    },
    {
      id: "neu-problema-afasias-e25",
      difficulty: "dificil",
      question: "Segundo estudos longitudinais de neuroimagem funcional sobre a recuperação pós-AVC (Dorothee Saur et al., 2006), qual dinâmica de reorganização cerebral associa-se aos melhores desfechos linguísticos a longo prazo?",
      options: [
        "Substituição definitiva e completa da linguagem pelo lobo occipital bilateral já nas primeiras 48 horas após o AVC.",
        "Manutenção permanente de hiperativação exclusiva no hemisfério direito com silenciamento total do hemisfério esquerdo lesado.",
        "Desativação progressiva de ambos os hemisférios corticais, transferindo a sintaxe para núcleos autonômicos do bulbo.",
        "Reativação e reorganização eficazes das redes perilesionais do hemisfério esquerdo após uma fase subaguda de recrutamento compensatório direito."
      ],
      correctIndex: 3,
      explanation: "Saur et al. (2006) descreveram três fases na recuperação da afasia: (1) fase aguda de forte redução da ativação esquerda; (2) fase subaguda com recrutamento bilateral/homólogo direito correlacionado a melhora inicial; e (3) fase crônica em que o melhor desfecho funcional associa-se à consolidação da reativação perilesional no hemisfério esquerdo."
    },
    {
      id: "neu-problema-afasias-e26",
      difficulty: "dificil",
      question: "Ao comparar o planejamento fono-neuropsicológico de uma afasia pós-AVC com o de uma Afasia Progressiva Primária (APP), qual diretriz estratégica distingue corretamente o manejo clínico da APP?",
      options: [
        "A APP não tem indicação de reabilitação fono-neuropsicológica, pois o curso neurodegenerativo impede qualquer ganho comunicativo.",
        "Ambos os quadros seguem exatamente o mesmo prognóstico de melhora espontânea acelerada nos seis primeiros meses.",
        "Na APP o foco combina manutenção de vocabulário funcional relevante e introdução precoce de estratégias compensatórias, CAA e treino de parceiros.",
        "Na APP deve-se aguardar o mutismo completo antes de envolver familiares ou introduzir pranchas e recursos digitais de comunicação."
      ],
      correctIndex: 2,
      explanation: "Diferentemente da afasia vascular (lesão estática com curva de recuperação), a APP tem curso progressivo. Evidências clínicas (Henry et al.; Volkmer et al.) mostram que a intervenção precoce é altamente benéfica ao preservar léxico pessoalmente significativo, capacitar parceiros comunicativos e introduzir suportes de CAA antes que a deterioração impeça sua aprendizagem."
    }
  ]);

  // =========================================================================
  // 3. TEA / AUTISMO NA NEUROPSICOLOGIA (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("neu-problema-tea", [
    {
      id: "neu-problema-tea-e01",
      difficulty: "facil",
      question: "Na avaliação neurodesenvolvimental precoce (12 a 24 meses), qual marco socio-comunicativo constitui um dos indicadores mais sensíveis de alerta para o Transtorno do Espectro Autista (TEA)?",
      options: [
        "Preferência por engatinhar antes de andar sem apoio motor independente aos 11 meses.",
        "Choro breve diante de pessoas desconhecidas durante consultas pediátricas de rotina.",
        "Redução ou ausência de atenção compartilhada, como apontar para mostrar interesse (protodeclarativo) e seguir o olhar do cuidador.",
        "Troca fonológica transitória de consoantes líquidas em palavras polissílabas aos dois anos de idade."
      ],
      correctIndex: 2,
      explanation: "A atenção compartilhada (coordenar o foco visual entre um parceiro social e um objeto de interesse comum, como apontar protodeclarativamente para compartilhar descobertas) é um precursor central da comunicação social e da Teoria da Mente (Baron-Cohen; Mundy). Sua redução precoce integra os principais itens de rastreio do M-CHAT-R/F."
    },
    {
      id: "neu-problema-tea-e02",
      difficulty: "facil",
      question: "Uma criança autista de 4 anos frequentemente repete falas inteiras de desenhos animados ('Hora de voltar para casa!') sempre que fica cansada em festas barulhentas. Como a neuropsicologia e a fonoaudiologia contemporâneas (Barry Prizant) compreendem essa ecolalia tardia?",
      options: [
        "Como estratégia comunicativa e autorregulatória dotada de intenção funcional, e não mera repetição mecânica vazia.",
        "Como sinal definitivo de ausência de compreensão simbólica que deve ser punido até desaparecer completamente.",
        "Como manifestação exclusiva de afasia transcortical mista provocada por lesão vascular perisilviana infantil.",
        "Como tique motor vocal involuntário idêntico à síndrome de Tourette, sem qualquer relação com o contexto vivido."
      ],
      correctIndex: 0,
      explanation: "Pesquisas de Barry Prizant demonstraram que tanto a ecolalia imediata quanto a tardia cumprem funções legítimas no desenvolvimento da linguagem no TEA (pedir, protestar, regular emoções, manter turno conversacional ou processar linguagem em blocos/gestalts). Compreender sua função permite expandir a comunicação funcional com respeito."
    },
    {
      id: "neu-problema-tea-e03",
      difficulty: "facil",
      question: "Um menino autista de 8 anos demonstra interesse profundo e enciclopédico por mapas de metrô e horários ferroviários. Qual conduta clínica e pedagógica alinha-se melhor às evidências contemporâneas?",
      options: [
        "Proibir o acesso a mapas em casa e na escola para extinguir o interesse restrito e forçar temas convencionais.",
        "Interpretar o interesse exclusivamente como fuga patológica da realidade que inviabiliza vínculos interpessoais.",
        "Impor penalidades sempre que o aluno mencionar trens durante o recreio para reduzir comportamentos atípicos.",
        "Reconhecer o valor regulatório do interesse intenso e utilizá-lo como ponte de vínculo, aprendizagem e expansão gradual."
      ],
      correctIndex: 3,
      explanation: "Interesses intensos (special interests) são fontes legítimas de prazer, competência, autorregulação e identidade no TEA. Modelos naturalistas baseados em evidências (NDBIs; Schreibman et al., 2015) demonstram que incorporar interesses da pessoa aumenta drasticamente motivação, reciprocidade social, aprendizagem acadêmica e bem-estar emocional."
    },
    {
      id: "neu-problema-tea-e04",
      difficulty: "facil",
      question: "De acordo com o DSM-5-TR, qual critério clínico estabelece o diagnóstico diferencial decisivo entre o Transtorno da Comunicação Social (Pragmática) e o Transtorno do Espectro Autista (TEA)?",
      options: [
        "No TEA o vocabulário concreto é sempre ausente, enquanto no Transtorno da Comunicação Social a fala é sempre fluente.",
        "Ambos envolvem dificuldades pragmáticas, mas o TEA exige também padrões restritos, repetitivos ou sensoriais (Critério B), atuais ou históricos.",
        "O Transtorno da Comunicação Social surge somente após lesão cerebral adulta, enquanto o TEA restringe-se à infância.",
        "No Transtorno da Comunicação Social há obrigatoriamente deficiência intelectual severa, critério ausente no diagnóstico de TEA."
      ],
      correctIndex: 1,
      explanation: "No DSM-5-TR, o Transtorno da Comunicação Social (Pragmática) caracteriza-se por dificuldades persistentes no uso social da comunicação verbal e não verbal (como no Critério A do TEA), porém sem a presença atual ou pregressa de interesses restritos, comportamentos repetitivos ou hiper/hiporreatividade sensorial (Critério B)."
    },
    {
      id: "neu-problema-tea-e05",
      difficulty: "facil",
      question: "Diante de uma criança autista de 5 anos minimamente falante, qual é a posição científica atual sobre a introdução precoce de Comunicação Aumentativa e Alternativa (CAA), como pictogramas (PECS) ou aplicativos de voz?",
      options: [
        "A CAA deve ser evitada antes dos 10 anos porque desestimula o esforço vocal e impede o surgimento da fala oral.",
        "A CAA só é indicada para crianças com deficiência auditiva periférica, não beneficiando crianças autistas falantes parciais.",
        "A CAA garante acesso imediato à comunicação funcional, reduz crises por frustração e frequentemente favorece — sem inibir — a fala oral.",
        "A CAA substitui a necessidade de avaliação fonoaudiológica e de participação da família no cotidiano comunicativo."
      ],
      correctIndex: 2,
      explanation: "Revisões sistemáticas (Schlosser & Wendt; NCAEP) comprovam que sistemas de CAA (pranchas, figuras, tablets com síntese de voz) jamais bloqueiam o desenvolvimento da fala oral; ao contrário, reduzem drasticamente crises desencadeadas por barreira comunicativa, ampliam autonomia e podem até impulsionar vocalizações."
    },
    {
      id: "neu-problema-tea-e06",
      difficulty: "facil",
      question: "No Brasil, a Lei nº 13.438/2017 determinou a aplicação de protocolos de rastreamento de risco para o desenvolvimento psíquico/autismo na atenção básica (como o M-CHAT-R/F). Qual é o alcance técnico correto de um instrumento de triagem?",
      options: [
        "Identificar sinais precoces de risco para encaminhar rapidamente à avaliação diagnóstica completa e à estimulação oportuna, sem fechar diagnóstico sozinho.",
        "Confirmar definitivamente o diagnóstico de TEA em cinco minutos de consulta pediátrica, dispensando equipe interdisciplinar.",
        "Mensurar o quociente de inteligência verbal da criança aos 18 meses para definir sua futura escolarização segregada.",
        "Substituir a escuta clínica dos cuidadores e a observação comportamental direta por um escore numérico absoluto."
      ],
      correctIndex: 0,
      explanation: "Instrumentos de rastreamento como o M-CHAT-R/F (Robins et al.) possuem alta sensibilidade para detectar crianças em risco desenvolvimental entre 16 e 30 meses. Um resultado positivo não equivale a diagnóstico fechado, mas justifica intervenção precoce (aproveitando alta neuroplasticidade) e avaliação neuropsicológica e médica aprofundada."
    },
    {
      id: "neu-problema-tea-e07",
      difficulty: "facil",
      question: "Na avaliação do perfil sensorial de um estudante autista, ele tapa os ouvidos diante do sinal escolar e recusa camisas com etiquetas, mas simultaneamente busca abraços muito apertados e mal percebe pequenos machucados no joelho. Como interpretar essa combinação?",
      options: [
        "Como contradição clínica que invalida a presença de alterações sensoriais previstas no Critério B do DSM-5-TR.",
        "Como comportamento manipulativo seletivo, pois uma pessoa autista só pode ser exclusivamente hipersensível em todos os sentidos.",
        "Como sinal exclusivo de neuropatia periférica sensitiva, sem relação com o processamento sensorial central do TEA.",
        "Como perfil sensorial misto típico no TEA, combinando hiper-reatividade auditiva/tátil com busca proprioceptiva e hiporreatividade à dor."
      ],
      correctIndex: 3,
      explanation: "O processamento sensorial no TEA raramente é uniforme: é muito comum a coexistência de hiper-reatividade em determinados canais (ex.: auditivo, tátil leve) e hiporreatividade ou busca sensorial em outros (ex.: proprioceptivo/pressão profunda ou limiar elevado à dor). Mapear cada canal orienta acomodações precisas."
    },
    {
      id: "neu-problema-tea-e08",
      difficulty: "facil",
      question: "Ao observar o brincar espontâneo de uma criança autista de 3 anos, nota-se que ela alinha carrinhos rigorosamente por gradação de cor e observa atentamente o giro das rodas, em vez de simular conversas entre bonecos. O que esse padrão reflete na neuropsicologia do TEA?",
      options: [
        "Ausência total de curiosidade cognitiva ou incapacidade permanente de aprender regras de jogos coletivos.",
        "Estilo de brincar sistemático e voltado a detalhes sensoriais/visuais, compatível com o perfil neurocognitivo do TEA e digno de respeito clínico.",
        "Sinal patognomônico de deficiência intelectual profunda que dispensa avaliação de habilidades não verbais.",
        "Sintoma exclusivo de Transtorno Obsessivo-Compulsivo infantil sem sobreposição com o desenvolvimento autista."
      ],
      correctIndex: 1,
      explanation: "Alinhar, categorizar e explorar propriedades físicas/sensoriais dos objetos são formas legítimas de brincar no TEA (frequentemente ligadas ao estilo sistemático e perceptivo orientado a detalhes — Baron-Cohen; Frith). Em intervenções naturalistas (como JASPER), o terapeuta entra primeiro nesse brincar para construir reciprocidade sem invalidá-lo."
    },
    {
      id: "neu-problema-tea-e09",
      difficulty: "facil",
      question: "À luz da Lei nº 12.764/2012 (Lei Berenice Piana) e da neuropsicologia educacional, qual conjunto de ações caracteriza um Plano Educacional Individualizado (PEI) eficaz para um aluno autista?",
      options: [
        "Acomodações sensoriais (como fones abafadores e pausas regulatórias), rotina visual previsível, instruções claras e metas funcionais individualizadas.",
        "Redução automática da carga acadêmica para o nível mínimo possível mesmo quando o estudante possui alto raciocínio lógico.",
        "Exclusão do aluno das atividades em grupo e exigência rígida de contato visual constante durante todas as explicações orais.",
        "Aplicação padronizada do mesmo roteiro genérico a todos os alunos autistas da escola, independentemente de seu perfil individual."
      ],
      correctIndex: 0,
      explanation: "A avaliação neuropsicológica traduz o perfil singular do estudante em suportes concretos no PEI: antecipação visual de mudanças, instruções literais fragmentadas, ambiente com menor sobrecarga sensorial e espaços de autorregulação — removendo barreiras ambientais para que o potencial cognitivo se expresse."
    },
    {
      id: "neu-problema-tea-e10",
      difficulty: "medio",
      question: "Na Teoria da Empatização-Sistematização (E-S) formulada por Simon Baron-Cohen (2009), como esse modelo amplia a hipótese original da Teoria da Mente para explicar também os talentos e padrões repetitivos no TEA?",
      options: [
        "Propõe que pessoas autistas possuem déficit simultâneo tanto na empatização quanto na capacidade de reconhecer regras sistemáticas.",
        "Afirma que a sistematização elevada impede qualquer forma de compaixão ou preocupação afetiva com o sofrimento de outras pessoas.",
        "Propõe uma discrepância entre dificuldades na empatização cognitiva intuitiva e inclinação preservada ou superior para sistematizar padrões governados por regras.",
        "Reduz todo o espectro autista a um transtorno exclusivamente motor do cerebelo, descartando aspectos cognitivos e sociais."
      ],
      correctIndex: 2,
      explanation: "Simon Baron-Cohen (2009) propôs a teoria E-S para abarcar o Critério B: enquanto a empatização (sobretudo cognitiva, lidar com mundos sociais ambíguos) pode ser desafiadora, a sistematização (analisar regras 'se-então', padrões estáveis, precisão e rotinas previsíveis) é frequentemente uma força que explica interesses intensos e busca por previsibilidade."
    },
    {
      id: "neu-problema-tea-e11",
      difficulty: "medio",
      question: "Qual diferença teórica fundamental distingue o Modelo de Funcionamento Perceptivo Aprimorado (EPF, Laurent Mottron et al., 2006) da formulação original da Teoria da Coerência Central Fraca (Uta Frith, 1989)?",
      options: [
        "Mottron defende que o processamento perceptual no TEA é globalmente deficitário, enquanto Frith defende que ele é superior em todas as áreas.",
        "Para Mottron, o processamento local aprimorado é um modo preferencial e autônomo — sem implicar incapacidade obrigatória de processar o todo quando instruído.",
        "Apenas o modelo de Mottron admite a existência de atenção a detalhes visuais; o modelo de Frith nega qualquer atenção local aumentada.",
        "O modelo de Mottron restringe-se exclusivamente à audição musical e não se aplica a tarefas visuoespaciais como Cubos ou Figuras Ocultas."
      ],
      correctIndex: 1,
      explanation: "Enquanto a versão inicial da Coerência Central Fraca (Frith, 1989) sugeria déficit primário na integração global, Laurent Mottron et al. (2006) — e posteriormente a revisão de Happé e Frith (2006) — evidenciaram que autistas podem integrar o todo quando explicitamente orientados, mas exibem processamento perceptual local aprimorado e preferencial como estilo cognitivo."
    },
    {
      id: "neu-problema-tea-e12",
      difficulty: "medio",
      question: "Na avaliação de cognição social de adolescentes e adultos com suspeita de TEA sem deficiência intelectual, por que tarefas avançadas como o 'Reading the Mind in the Eyes' (RMET, Baron-Cohen) e o Teste de Faux Pas devem ser interpretadas com cautela?",
      options: [
        "Porque são testes exclusivamente infantis que não possuem normas para pessoas acima de dez anos de idade.",
        "Porque apresentam sensibilidade e especificidade perfeitas de 100%, tornando dispensável a anamnese desenvolvimental.",
        "Porque avaliam apenas memória episódica remota, não tendo ligação teórica com inferência de estados mentais.",
        "Porque seus escores sofrem influência de vocabulário verbal, alexitimia comórbida e estratégias compensatórias analíticas aprendidas."
      ],
      correctIndex: 3,
      explanation: "Embora úteis para sondar mentalização avançada além do efeito teto de Sally-Anne, o RMET sofre forte efeito de vocabulário semântico e alexitimia (Bird & Cook), e adultos autistas habituados ao mascaramento podem resolver histórias de gafe social (faux pas) por regras lógicas, exigindo integração com história desenvolvimental e contexto ecológico."
    },
    {
      id: "neu-problema-tea-e13",
      difficulty: "medio",
      question: "No diagnóstico diferencial de um jovem adulto reservado e tenso em festas, qual conjunto de elementos clínicos distingue mais claramente o TEA (nível 1 de suporte) do Transtorno de Ansiedade Social (Fobia Social) isolado?",
      options: [
        "No TEA há diferenças precoces na reciprocidade, leitura pragmática implícita e traços sensoriais/repetitivos; na fobia social pura a leitura social é intuitiva, mas bloqueada pelo medo de julgamento.",
        "Na Fobia Social há sempre interesses restritos intensos e hipersensibilidade a texturas desde os dois anos; no TEA nunca existe medo de avaliação negativa.",
        "Apenas pessoas com Fobia Social evitam eventos lotados; pessoas autistas sentem-se sempre confortáveis em ambientes sociais barulhentos.",
        "A presença de ansiedade intensa em situações sociais exclui formalmente a possibilidade de diagnóstico concomitante de TEA."
      ],
      correctIndex: 0,
      explanation: "TEA e Ansiedade Social frequentemente coocorrem, mas diferem na raiz: na fobia social isolada, o indivíduo compreende intuitivamente pistas implícitas e normas sociais, mas retrai-se pelo temor hipervigilante de humilhação; no TEA, as diferenças na comunicação pragmática, na reciprocidade e no perfil sensorial/rotineiro estão presentes desde o neurodesenvolvimento precoce."
    },
    {
      id: "neu-problema-tea-e14",
      difficulty: "medio",
      question: "Ao diferenciar comportamentos repetitivos e adesão rígida a rotinas do TEA de rituais compulsivos do Transtorno Obsessivo-Compulsivo (TOC), qual distinção fenomenológica tem maior valor clínico?",
      options: [
        "No TOC os rituais são sempre prazerosos e voluntários; no TEA as rotinas nunca cumprem função de alívio ou conforto.",
        "No TEA e no TOC os comportamentos repetitivos têm exatamente a mesma etiologia ansiosa e jamais podem coexistir no mesmo paciente.",
        "No TEA rotinas e interesses costumam ser egossintônicos e regulatórios; no TOC compulsões são egodistônicas e servem para neutralizar obsessões intrusivas.",
        "Rituais de simetria e organização ocorrem exclusivamente no TOC, jamais aparecendo no repertório comportamental de pessoas autistas."
      ],
      correctIndex: 2,
      explanation: "Segundo o DSM-5-TR e estudos diferenciais (Paula-Pérez; Attwood), comportamentos repetitivos autistas tendem a ser egossintônicos (geram conforto, prazer sensorial ou previsibilidade), ao passo que no TOC as compulsões são vividas como indesejadas/egodistônicas para conter pensamentos obsessivos angustiantes — lembrando que ambos podem coocorrer e exigir abordagens distintas."
    },
    {
      id: "neu-problema-tea-e15",
      difficulty: "medio",
      question: "Na clínica neuropsicológica contemporânea do TEA, qual é o impacto prático das diferenças no processamento interoceptivo (percepção dos sinais fisiológicos internos do corpo)?",
      options: [
        "Aumenta invariavelmente a acurácia na identificação imediata de fome, sede, fadiga e escalada emocional antes de qualquer crise.",
        "Dificulta perceber sinais internos precoces (fome, sede, cansaço, dor ou escalada de ansiedade), favorecendo sobrecargas e crises 'repentinas'.",
        "Restringe-se apenas à percepção visual de cores saturadas, sem qualquer relação com regulação autonômica ou emocional.",
        "Impede totalmente a utilização de estratégias externas como lembretes de hidratação ou termômetros visuais de emoção."
      ],
      correctIndex: 1,
      explanation: "Pesquisas sobre interocepção no TEA (Kelly Mahler; Garfinkel et al.) mostram que hipo ou hiperpercepção interoceptiva frequentemente anda junto da alexitimia: sem notar o acúmulo gradual de fome, tensão muscular ou irritação, a pessoa só percebe o mal-estar no limiar do meltdown/shutdown. Treino interoceptivo e rotinas externas ajudam muito na autorregulação."
    },
    {
      id: "neu-problema-tea-e16",
      difficulty: "medio",
      question: "Por que a literatura internacional considera a combinação de ADI-R (Entrevista Diagnóstica para Autismo Revisada) e ADOS-2 (Escala de Observação para o Diagnóstico do Autismo) o padrão-ouro instrumental — porém não autossuficiente — na avaliação do TEA?",
      options: [
        "Porque ambos são questionários de autorrelato de cinco minutos que eliminam a necessidade de treinamento clínico especializado.",
        "Porque o escore de corte da ADOS-2 substitui legalmente o raciocínio clínico e nunca produz falsos negativos em adultos com mascaramento.",
        "Porque ADI-R e ADOS-2 avaliam apenas linguagem escrita e habilidades matemáticas, ignorando interação social e sensorialidade.",
        "Porque integram história desenvolvimental detalhada (ADI-R) e observação semiestruturada (ADOS-2), exigindo ainda julgamento clínico integrado e contexto."
      ],
      correctIndex: 3,
      explanation: "Desenvolvidos por Catherine Lord, Michael Rutter e colaboradores, ADI-R e ADOS-2 oferecem alta padronização ao cruzar desenvolvimento precoce e observação direta. Ainda assim, podem gerar falsos negativos em adultos/mulheres com alto mascaramento ou falsos positivos em ansiedade/trauma severos, exigindo sempre julgamento clínico multidisciplinar abrangente."
    },
    {
      id: "neu-problema-tea-e17",
      difficulty: "medio",
      question: "Um universitário autista com excelente domínio teórico relata 'travar' por horas antes de iniciar um trabalho acadêmico aberto ou ao precisar mudar de uma atividade envolvente para outra obrigatória. Qual conceito neuropsicológico e comunitário descreve esse fenômeno?",
      options: [
        "Disfunção executiva na iniciação e alternância de set mental (frequentemente chamada de 'inércia autista'), ligada ao custo de transições.",
        "Apraxia ideatória adquirida de origem vascular que impede o uso motor básico de teclado e caderno.",
        "Desinteresse motivacional deliberado e ausência de comprometimento ético com as próprias metas acadêmicas.",
        "Perda da memória semântica de longo prazo para o conteúdo da disciplina estudada ao longo do semestre."
      ],
      correctIndex: 0,
      explanation: "Na literatura sobre funções executivas no TEA (Ozonoff; Kenworthy) e estudos sobre 'inércia autista' (Buckle et al., 2021), iniciar tarefas pouco estruturadas, parar uma atividade absorvente ou alternar de tarefa impõe alto custo executivo. Reduzir ambiguidade, definir o primeiro micro-passo concreto e usar pistas de transição alivia esse bloqueio."
    },
    {
      id: "neu-problema-tea-e18",
      difficulty: "medio",
      question: "Uma criança autista de 6 anos aceita apenas oito alimentos de textura crocante e cor neutra, apresentando ânsia imediata diante de alimentos misturados ou úmidos. Como a neuropsicologia compreende e orienta o manejo dessa seletividade alimentar?",
      options: [
        "Como birra desafiadora que deve ser corrigida deixando a criança sem comer até aceitar qualquer prato oferecido.",
        "Como sintoma exclusivo de anorexia nervosa infantil guiada por distorção deliberada da imagem corporal.",
        "Como fenômeno frequentemente ligado à hipersensibilidade sensorial (textura, odor, gosto) e busca por previsibilidade, exigindo manejo multidisciplinar gradual sem coerção.",
        "Como condição sempre autolimitada que dispensa acompanhamento nutricional, terapia ocupacional ou fonoaudiológica."
      ],
      correctIndex: 2,
      explanation: "A seletividade alimentar acentuada no TEA (frequentemente sobreposta ao TARE/ARFID) associa-se fortemente a hiper-reatividade tátil oral, olfativa e gustativa, além de necessidade de previsibilidade visual. Pressão aversiva agrava o trauma alimentar; abordagens baseadas em evidências combinam nutrição, integração sensorial/TO e dessensibilização respeitosa."
    },
    {
      id: "neu-problema-tea-e19",
      difficulty: "dificil",
      question: "Qual hipótese cognitiva unificadora, proposta pelas pesquisadoras autistas Dinah Murray, Mike Lesser e Wenn Lawson (2005), explica simultaneamente o hiperfoco, a dificuldade em alternar atenção em grupos barulhentos e o impacto intenso de interrupções abruptas no TEA?",
      options: [
        "Teoria da Dupla Via da Linguagem, centrada exclusivamente na desconexão do fascículo arqueado esquerdo.",
        "Teoria do Monotropismo, que descreve uma alocação atencional altamente concentrada em poucos canais por vez ('túnel de atenção').",
        "Hipótese do Marcador Somático Ventromedial, focada na ausência de condutância cutânea em jogos de apostas.",
        "Modelo de Reserva Cognitiva Passiva, que explica a latência clínica no envelhecimento neurodegenerativo."
      ],
      correctIndex: 1,
      explanation: "A Teoria do Monotropismo (Murray, Lesser & Lawson, 2005) propõe que cérebros autistas tendem a concentrar grande parte dos recursos atencionais disponíveis em um único foco profundo (em contraste com o politropismo típico). Isso gera maestria e estado de fluxo intenso, mas torna estímulos fora do túnel menos processados e transições abruptas altamente custosas."
    },
    {
      id: "neu-problema-tea-e20",
      difficulty: "dificil",
      question: "O que sintetizam os estudos contemporâneos de neuroimagem estrutural e funcional sobre a neurobiologia do Transtorno do Espectro Autista?",
      options: [
        "Alta heterogeneidade biológica, incluindo trajetórias precoces de crescimento cerebral atípico em subgrupos e padrões idiossincráticos de conectividade local e de longa distância.",
        "A existência de uma única lesão focal idêntica na área de Broca presente em 100% das pessoas autistas e visível em tomografia simples.",
        "Degeneração progressiva e irreversível do hipocampo semelhante à Doença de Alzheimer iniciada a partir dos cinco anos de idade.",
        "Ausência total de diferenças neurobiológicas ou genéticas, atribuindo o espectro exclusivamente a estilos parentais na primeira infância."
      ],
      correctIndex: 0,
      explanation: "A neurociência do TEA superou a busca por uma 'lesão única': evidências robustas (Courchesne; Hahamy et al.; Ecker) revelam neurodesenvolvimento altamente heterogêneo, marcado por diferenças precoces na poda sináptica e no volume cerebral em subgrupos e por organização idiossincrática da conectividade funcional entre redes sensoriais, de saliência e socioemocionais."
    },
    {
      id: "neu-problema-tea-e21",
      difficulty: "dificil",
      question: "Na clínica de adultos, por que mulheres autistas sem deficiência intelectual são frequentemente diagnosticadas de modo equivocado com Transtorno da Personalidade Borderline (TPB) antes de uma avaliação neuropsicológica criteriosa?",
      options: [
        "Porque o TPB e o TEA possuem exatamente os mesmos critérios desenvolvimentais precoces e a mesma base sensorial no DSM-5-TR.",
        "Porque mulheres autistas nunca apresentam comorbidades afetivas e sempre exibem estabilidade emocional absoluta em crises sensoriais.",
        "Porque o diagnóstico de TEA no DSM-5-TR aplica-se formalmente apenas a pessoas do sexo masculino.",
        "Porque sobrecargas sensoriais/meltdowns, confusão identitária por camuflagem crônica e traumas relacionais mimetizam instabilidade afetiva do TPB."
      ],
      correctIndex: 3,
      explanation: "Estudos clínicos (Lai & Baron-Cohen; Rynkiewicz; Bargiela et al.) alertam para o viés de gênero: crises de sobrecarga (meltdowns), exaustão por camouflaging prolongado, alexitimia e vulnerabilidade à vitimização podem ser lidos como instabilidade emocional ou vazio identitário do TPB. Investigar história desenvolvimental precoce, sensorialidade e interesses intensos elucida o diferencial (e eventual comorbidade)."
    },
    {
      id: "neu-problema-tea-e22",
      difficulty: "dificil",
      question: "Em experimentos com rastreamento ocular (eye-tracking) conduzidos por Atsushi Senju, Uta Frith e colaboradores (2009), qual dissociação foi observada em adultos autistas de alto desempenho verbal em tarefas de falsa crença?",
      options: [
        "Fracasso completo tanto em tarefas verbais explícitas quanto em qualquer forma de aprendizagem lógica de regras sociais.",
        "Antecipação automática espontânea do olhar muito acima dos controles, porém incapacidade de responder verbalmente a perguntas diretas.",
        "Sucesso em tarefas explícitas deliberadas (por raciocínio verbal), contrastando com menor antecipação implícita espontânea do olhar para a crença alheia.",
        "Ausência total de movimentos sacádicos voluntários causada por lesão periférica dos nervos oculomotores."
      ],
      correctIndex: 2,
      explanation: "Senju, Southgate, White e Frith (2009) demonstraram que adultos autistas podem resolver corretamente provas explícitas de falsa crença recorrendo a estratégias cognitivas conscientes e compensatórias, mas tendem a não realizar a antecipação espontânea implícita no olhar. Isso ajuda a explicar por que interações sociais rápidas em tempo real geram tanta exaustão cognitiva."
    },
    {
      id: "neu-problema-tea-e23",
      difficulty: "dificil",
      question: "No estudo clássico de Michelle Dawson, Isabelle Soulières, Morton Gernsbacher e Laurent Mottron (2007), o que foi revelado ao comparar o desempenho de pessoas autistas nas Escalas Wechsler versus nas Matrizes Progressivas de Raven?",
      options: [
        "O desempenho nas Matrizes de Raven frequentemente superou em dezenas de percentis o QI estimado pela Wechsler, mostrando subestimação do raciocínio fluido.",
        "As Matrizes de Raven produziram escores sistematicamente inferiores aos subtestes verbais da Wechsler em praticamente todos os participantes autistas.",
        "Não houve qualquer discrepância entre índices verbais, velocidade de processamento e raciocínio fluido não verbal no perfil cognitivo do TEA.",
        "O estudo concluiu que pessoas autistas não devem realizar testes cognitivos não verbais por apresentarem efeito chão universal."
      ],
      correctIndex: 0,
      explanation: "Dawson et al. (2007) demonstraram que demandas verbais rápidas, compreensão pragmática de instruções e velocidade de processamento nas escalas Wechsler podem subestimar substancialmente a inteligência fluida de pessoas autistas, que frequentemente brilham em provas não verbais de raciocínio abstrato e detecção de padrões como as Matrizes de Raven ('spiky profile')."
    },
    {
      id: "neu-problema-tea-e24",
      difficulty: "dificil",
      question: "O que indicam grandes estudos genéticos populacionais (como Bai et al., 2019; Sandin et al.) sobre a arquitetura genética do TEA e o conceito de Fenótipo Ampliado do Autismo (Broader Autism Phenotype — BAP)?",
      options: [
        "A herdabilidade do TEA é baixa (<15%) e explicada majoritariamente por fatores pós-natais isolados como vacinas ou exposição a telas.",
        "O TEA tem altíssima herdabilidade (~80%), sobretudo poligênica (somada a variantes raras em subgrupos), e traços subclínicos frequentemente ocorrem em familiares (BAP).",
        "O TEA é causado por um único gene recessivo mendeliano identificável em 100% dos casos por exame genético de rotina.",
        "O Fenótipo Ampliado do Autismo comprova que todos os parentes de primeiro grau preenchem critérios formais de TEA nível 3."
      ],
      correctIndex: 1,
      explanation: "Estudos multinacionais de base populacional (Bai et al., 2019, JAMA Psychiatry) estimam herdabilidade em torno de 80%, decorrente sobretudo da combinação aditiva de muitas variantes genéticas comuns (poligênica), além de mutações raras/de novo em uma parcela dos casos. Isso explica o BAP: traços pragmáticos, sensoriais ou de sistematização mais sutis em familiares sem preencher critérios diagnósticos."
    },
    {
      id: "neu-problema-tea-e25",
      difficulty: "dificil",
      question: "Ao adaptar a Terapia Cognitivo-Comportamental (TCC) baseada em evidências para tratar transtornos de ansiedade ou depressão em pacientes autistas (Tony Attwood; Connor Kerns et al.), qual ajuste técnico é central?",
      options: [
        "Exigir abstrações metafóricas puramente verbais e tratar toda queixa de sobrecarga sonora como distorção cognitiva catastrófica.",
        "Proibir o uso de recursos visuais, escalas concretas ou temas ligados aos interesses especiais do paciente durante o processo terapêutico.",
        "Focar exclusivamente em treinar contato visual e suprimir movimentos autorregulatórios antes de abordar o sofrimento ansioso.",
        "Usar comunicação direta e recursos visuais, trabalhar interocepção/alexitimia e distinguir sobrecarga ambiental real de distorções cognitivas."
      ],
      correctIndex: 3,
      explanation: "Protocolos de TCC adaptada para o TEA (Attwood; Kerns et al.; Wood et al.) mostram sólida eficácia quando respeitam o perfil neurocognitivo: linguagem literal e explícita, suportes visuais concretos, treino prévio de reconhecimento emocional/interoceptivo, integração de interesses especiais e diferenciação clara entre ameaça sensorial real (que pede acomodação) e crença disfuncional."
    },
    {
      id: "neu-problema-tea-e26",
      difficulty: "dificil",
      question: "Diante da proliferação de promessas sem base científica voltadas a famílias de crianças autistas, qual postura reflete rigor ético-profissional e Prática Baseada em Evidências (Steinbrenner et al., NCAEP)?",
      options: [
        "Recomendar terapias de quelação de metais pesados ou soluções de dióxido de cloro (MMS) como complementos de baixo risco.",
        "Validar dietas extremamente restritivas sem indicação médica ou alergológica como método comprovado de 'cura' do autismo.",
        "Orientar famílias contra pseudociências nocivas ou sem evidência, priorizando intervenções validadas (como NDBIs, fonoaudiologia, TO e apoio familiar) centradas em qualidade de vida.",
        "Desencorajar qualquer intervenção precoce baseada em evidências sob o argumento de que nenhuma terapia pode ampliar autonomia no TEA."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética Profissional do Psicólogo e relatórios de síntese científica (NCAEP — Steinbrenner et al., 2020) reprovam intervenções pseudocientíficas ou perigosas (quelação, MMS, 'cura' do autismo). A prática ética oferece intervenções empiricamente sustentadas (NDBIs, CAA, treino parental, adaptações sensoriais) voltadas à comunicação, autonomia e dignidade — nunca à anulação da pessoa."
    }
  ]);

  // =========================================================================
  // 4. AVC, TCE & REABILITAÇÃO COGNITIVA (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("neu-problema-tce-avc", [
    {
      id: "neu-problema-tce-avc-e01",
      difficulty: "facil",
      question: "Na classificação clínica inicial da gravidade de um Traumatismo Cranioencefálico (TCE) pela Escala de Coma de Glasgow (ECG), quais faixas definem respectivamente TCE leve, moderado e grave?",
      options: [
        "Leve: 3 a 8 pontos; Moderado: 9 a 12 pontos; Grave: 13 a 15 pontos.",
        "Leve: 13 a 15 pontos; Moderado: 9 a 12 pontos; Grave: 3 a 8 pontos.",
        "Leve: 10 a 15 pontos; Moderado: 5 a 9 pontos; Grave: 0 a 4 pontos.",
        "Leve: 15 pontos exclusivos; Moderado: 12 a 14 pontos; Grave: abaixo de 12 pontos."
      ],
      correctIndex: 1,
      explanation: "A Escala de Coma de Glasgow (Teasdale & Jennett) varia de 3 a 15 pontos avaliando abertura ocular, resposta verbal e resposta motora: 13–15 indica TCE leve, 9–12 indica TCE moderado e 3–8 indica TCE grave (coma). Na prática neuropsicológica, combina-se a ECG com duração da perda de consciência e da Amnésia Pós-Traumática."
    },
    {
      id: "neu-problema-tce-avc-e02",
      difficulty: "facil",
      question: "Qual diferença fisiopatológica e neuropsicológica costuma distinguir um Traumatismo Cranioencefálico (TCE) fechado de um TCE aberto (penetrante)?",
      options: [
        "O TCE fechado produz sempre lesões estritamente focais sem comprometimento atencional; o TCE aberto gera apenas lentificação global.",
        "O TCE fechado envolve fratura exposta com entrada de projétil; o TCE aberto preserva integralmente a calota craniana e as meninges.",
        "Ambos produzem exatamente o mesmo padrão de lesão axonal difusa, diferenciando-se apenas pela idade em que o acidente ocorre.",
        "No TCE fechado (sem ruptura dural) predominam forças de aceleração/desaceleração (LAD e contusões frontotemporais); no aberto tendem a sobressair déficits focais no trajeto."
      ],
      correctIndex: 3,
      explanation: "No TCE fechado (quedas, colisões automobilísticas), o encéfalo sofre impacto/rebote e forças rotacionais gerando Lesão Axonal Difusa e contusões orbitofrontais/temporais (lentificação, fadiga, disfunção executiva). No TCE penetrante (projéteis, fragmentos), a ruptura craniana/dural tende a produzir sequelas mais circunscritas ao trajeto, além de maior risco infeccioso e epiléptico."
    },
    {
      id: "neu-problema-tce-avc-e03",
      difficulty: "facil",
      question: "Um homem de 62 anos apresenta fraqueza súbita no braço direito e dificuldade para falar durante 25 minutos, recuperando-se totalmente em seguida e sem área de infarto na ressonância. Qual o significado clínico desse Ataque Isquêmico Transitório (AIT)?",
      options: [
        "É um evento isquêmico breve sem necrose definitiva, porém constitui sinal de alerta máximo para alto risco de AVC isquêmico iminente.",
        "É uma oscilação benigna de ansiedade que dispensa investigação vascular, exames cardiológicos ou medidas de prevenção secundária.",
        "Equivale a um AVC hemorrágico maciço que sempre deixa sequelas permanentes de afasia global e heminegligência espacial.",
        "Confirma presença de doença neurodegenerativa amiloide já avançada, sem relação com obstrução arterial cerebral."
      ],
      correctIndex: 0,
      explanation: "O Ataque Isquêmico Transitório (AIT) representa isquemia focal breve sem evidência de infarto tecidual permanente. Embora os sintomas regridam rapidamente, o AIT é um preditor crítico de AVC isquêmico nas horas, dias ou semanas seguintes, exigindo avaliação médica urgente e controle rigoroso dos fatores de risco cardiovasculares."
    },
    {
      id: "neu-problema-tce-avc-e04",
      difficulty: "facil",
      question: "Após lesão vascular no córtex pré-frontal dorsolateral, qual perfil neuropsicológico ('síndrome disexecutiva') tende a predominar na avaliação clínica?",
      options: [
        "Alucinações visuais coloridas nítidas com preservação absoluta da memória operacional e do planejamento sequencial.",
        "Cegueira cortical completa associada à incapacidade de reconhecer a voz de familiares ao telefone.",
        "Dificuldade em planejamento, memória de trabalho, flexibilidade cognitiva (perseveração) e organização estratégica de tarefas.",
        "Desinibição sexual bizarra isolada com desempenho superior à média em todas as provas de abstração e resolução de problemas."
      ],
      correctIndex: 2,
      explanation: "A síndrome pré-frontal dorsolateral compromete as chamadas funções executivas 'frias' (planejamento, memória de trabalho, alternância de regras/WCST, fluência estratégica e monitoramento de metas), distinguindo-se do perfil orbitofrontal/ventromedial (desinibição e decisão socioemocional) e do frontal medial (apatia/abulia)."
    },
    {
      id: "neu-problema-tce-avc-e05",
      difficulty: "facil",
      question: "Qual compreensão clínica orienta o manejo da Depressão Pós-AVC (DPA) no contexto da reabilitação neuropsicológica?",
      options: [
        "É uma reação rara (<2% dos casos) que desaparece sozinha em uma semana sem interferir na fisioterapia ou na cognição.",
        "Decorre exclusivamente de falta de força de vontade do paciente, não apresentando nenhuma base neurobiológica ligada à lesão.",
        "Ocorre apenas quando o paciente não recebe diagnóstico formal de afasia, nunca coexistindo com sequelas de linguagem.",
        "Acomete cerca de um terço dos sobreviventes por interação biopsicossocial (lesão de circuitos e luto funcional), prejudicando adesão e recuperação se não tratada."
      ],
      correctIndex: 3,
      explanation: "A Depressão Pós-AVC (DPA) atinge aproximadamente 30% dos pacientes após o evento vascular, resultando tanto da ruptura de circuitos fronto-estriatais e monoaminérgicos quanto do luto pela perda súbita de autonomia e papéis sociais. Como agrava cognição, fadiga e engajamento terapêutico, seu rastreio e tratamento são essenciais na reabilitação holística (Barbara Wilson)."
    },
    {
      id: "neu-problema-tce-avc-e06",
      difficulty: "facil",
      question: "Meses após um TCE moderado, um paciente relata exaustão mental intensa após apenas 30 minutos de leitura ou conversa em grupo, precisando deitar-se. Como a neuropsicologia explica e maneja a fadiga cognitiva pós-lesão cerebral?",
      options: [
        "Como preguiça secundária que deve ser combatida exigindo jornadas contínuas de quatro horas sem intervalos para endurecer o cérebro.",
        "Como sintoma neurológico real (maior custo metabólico e esforço compensatório de redes lesadas), manejado com planejamento de ritmo (pacing) e pausas preventivas.",
        "Como sinal definitivo de coma iminente que proíbe qualquer atividade intelectual leve ou socialização pelo resto da vida.",
        "Como manifestação exclusiva de hemianopsia homônima esquerda, reversível apenas com troca de lentes corretivas."
      ],
      correctIndex: 1,
      explanation: "A fadiga pós-TCE e pós-AVC (frequentemente ligada à Lesão Axonal Difusa e à sobrecarga atencional compensatória — hipótese do esforço/coping de van Zomeren) é uma das queixas mais incapacitantes. Psicoeducar o paciente e a família e estruturar o gerenciamento de energia (pacing, alternância de demandas e pausas antes do colapso) amplia a funcionalidade diária."
    },
    {
      id: "neu-problema-tce-avc-e07",
      difficulty: "facil",
      question: "Nos estudos clínicos de Barbara Wilson e colaboradores sobre reabilitação de pacientes com comprometimento grave de memória pós-TCE ou AVC, qual recurso exemplifica com êxito o uso de ajudas externas compensatórias para memória prospectiva?",
      options: [
        "Memorizar listas abstratas de cinquenta palavras sem relação com a rotina para 'fortalecer o músculo da memória'.",
        "Retirar relógios, agendas e lembretes da casa do paciente para obrigá-lo a evocar horários sem apoio ambiental.",
        "Sistemas de lembretes eletrônicos programados (como o clássico NeuroPage e alertas de smartphone) aliados a agendas estruturadas e checklists.",
        "Aplicação isolada de testes de reconhecimento facial sem envolver compromissos cotidianos ou tomada de medicação."
      ],
      correctIndex: 2,
      explanation: "O ensaio clínico randomizado do sistema NeuroPage (Barbara Wilson et al., 2001) foi um marco na reabilitação neuropsicológica ao demonstrar que alertas externos simples e programados no momento da ação elevam drasticamente o cumprimento de tarefas cotidianas (tomar remédios, ir a consultas, cuidar da casa) em pacientes amnésticos e disexecutivos."
    },
    {
      id: "neu-problema-tce-avc-e08",
      difficulty: "facil",
      question: "Na avaliação pós-AVC, um paciente sem fraqueza muscular ou tremor na mão dominante não consegue copiar a Figura Complexa de Rey nem reproduzir desenhos com cubos bidimensionais, distorcendo relações espaciais e ângulos. Esse déficit denomina-se:",
      options: [
        "Apraxia construtiva (ou visuoconstrutiva), frequentemente ligada a lesões parietais (em especial à direita) ou fronto-executivas.",
        "Afasia anômica pura, caracterizada exclusivamente pela dificuldade em evocar o nome de figuras geométricas.",
        "Prosopagnosia associativa, restrita à falha seletiva em reconhecer rostos de familiares e celebridades.",
        "Amnésia retrógrada temporal, definida pela perda de eventos autobiográficos ocorridos antes do AVC."
      ],
      correctIndex: 0,
      explanation: "A apraxia construtiva (Kleist; Benton) consiste na dificuldade de organizar elementos em relações espaciais coerentes em duas ou três dimensões (desenho, montagem de blocos) na ausência de déficit motor ou sensorial primário. Lesões parietais direitas tendem a desorganizar o contorno global/espacial, enquanto lesões esquerdas simplificam detalhes."
    },
    {
      id: "neu-problema-tce-avc-e09",
      difficulty: "facil",
      question: "Por que a psicoeducação estruturada dos familiares ocupa papel central nos programas de reabilitação holística após TCE ou AVC (Barbara Wilson; George Prigatano)?",
      options: [
        "Para transferir toda a responsabilidade técnica da reabilitação cognitiva à família e encerrar o acompanhamento profissional.",
        "Para ensinar os parentes a corrigir severamente cada lapso de memória do paciente até que ele volte ao padrão pré-lesão.",
        "Para afastar o paciente de qualquer tomada de decisão cotidiana, mantendo-o permanentemente protegido de novas tarefas.",
        "Para ajudar a família a compreender sequelas 'invisíveis' (apatia, fadiga, irritabilidade, rigidez) como efeitos da lesão, evitando conflitos e apoiando a autonomia."
      ],
      correctIndex: 3,
      explanation: "Sequelas cognitivas e neurocomportamentais pós-TCE/AVC são frequentemente 'invisíveis' quando a recuperação motora vai bem, sendo mal interpretadas como egoísmo, preguiça ou teimosia. Segundo Prigatano e Wilson, capacitar a rede familiar reduz sobrecarga e conflitos e viabiliza a transferência das estratégias compensatórias para o lar."
    },
    {
      id: "neu-problema-tce-avc-e10",
      difficulty: "medio",
      question: "Ao correlacionar territórios vasculares cerebrais e síndromes neuropsicológicas pós-AVC isquêmico, qual quadro clínico é mais típico de uma oclusão da Artéria Cerebral Anterior (ACA) em comparação à Artéria Cerebral Média (ACM)?",
      options: [
        "Afasia de Wernicke fluente acompanhada de hemianopsia homônima direita e preservação completa da motivação.",
        "Fraqueza predominante no membro inferior contralateral, apatia/abulia (lesão frontal medial) e incontinência urinária.",
        "Hemiparesia predominante em face e braço contralaterais associada à Afasia de Broca ou heminegligência parietal lateral.",
        "Vertigem intensa isolada com diplopia e ataxia cerebelar sem nenhum comprometimento motor ou motivacional frontal."
      ],
      correctIndex: 1,
      explanation: "A Artéria Cerebral Anterior (ACA) irriga a face medial dos lobos frontais e parietais (incluindo córtex motor da perna/pé e giro do cíngulo anterior), gerando fraqueza crural contralateral, apatia, abulia e alterações executivas mediais. Já a ACM irriga a convexidade lateral (face/braço, áreas de linguagem à esquerda e atenção espacial à direita)."
    },
    {
      id: "neu-problema-tce-avc-e11",
      difficulty: "medio",
      question: "Um paciente sofre AVC isquêmico no território da Artéria Cerebral Posterior (ACP), que irriga o lobo occipital e a face inferomedial do lobo temporal. Qual conjunto de manifestações neuropsicológicas é compatível com esse território?",
      options: [
        "Afasia de Broca não fluente, apraxia ideomotora grave e fraqueza isolada na face direita.",
        "Mutismo acinético puro e paresia seletiva do pé esquerdo por isquemia do giro do cíngulo anterior.",
        "Hemianopsia homônima contralateral, agnosias visuais (como prosopagnosia), alexia pura (à esquerda) e possível amnésia se envolver o hipocampo.",
        "Disartria bulbar isolada associada a desequilíbrio vestibular sem nenhum sintoma visual ou mnêmico."
      ],
      correctIndex: 2,
      explanation: "A Artéria Cerebral Posterior (ACP) supre o córtex visual occipital, a via ventral occipitotemporal e estruturas temporais mediais (como o hipocampo e esplênio caloso). Por isso, infartos de ACP produzem classicamente defeitos de campo visual (hemianopsia), agnosias visuais, prosopagnosia, alexia sem agrafia (à esquerda) e amnésia anterógrada."
    },
    {
      id: "neu-problema-tce-avc-e12",
      difficulty: "medio",
      question: "Na avaliação neuropsicológica da negligência espacial unilateral (heminegligência esquerda pós-AVC parietal direito), qual desempenho característico é esperado no Teste de Bissecção de Linhas e no Teste de Cancelamento de Sinos?",
      options: [
        "Marcação sistematicamente deslocada para a direita do centro real nas linhas horizontais e omissão de sinos localizados no lado esquerdo da folha.",
        "Marcação sistematicamente deslocada para a extremidade esquerda das linhas e omissão exclusiva dos sinos situados no quadrante superior direito.",
        "Desempenho perfeitamente simétrico em ambas as tarefas, pois a heminegligência manifesta-se apenas na audição e nunca na visão.",
        "Incapacidade de segurar a caneta com a mão direita acompanhada de erro aleatório igual em todos os quadrantes da página."
      ],
      correctIndex: 0,
      explanation: "Nos testes clássicos de papel e lápis para heminegligência esquerda (como Bissecção de Linhas, Cancelamento de Sinos/Estrelas e Behavioral Inattention Test — BIT, de Wilson et al.), o paciente trata a porção direita da linha como se fosse a linha inteira (deslocando o ponto médio para a direita) e deixa de cancelar alvos situados à esquerda."
    },
    {
      id: "neu-problema-tce-avc-e13",
      difficulty: "medio",
      question: "Ao examinar um paciente com lesão parietal direita leve, ele sente normalmente um toque leve isolado na mão esquerda e na mão direita; porém, quando o avaliador toca simultaneamente ambas as mãos, o paciente relata sentir apenas o toque à direita. Qual fenômeno está presente?",
      options: [
        "Anestesia periférica completa do braço esquerdo provocada por lesão medular cervical baixa.",
        "Apraxia ideatória bilateral impedindo o paciente de nomear qual membro foi tocado.",
        "Agnosia associativa visual, pois o paciente não reconhece a forma dos dedos da própria mão.",
        "Extinção sensorial à estimulação dupla simultânea, forma sutil de viés atencional contralesional do espectro da heminegligência."
      ],
      correctIndex: 3,
      explanation: "A extinção (visual, tátil ou auditiva) ocorre quando estímulos isolados no lado contralesional são detectados normalmente (descartando perda sensorial primária completa), mas são 'apagados' na competição atencional diante de um estímulo simultâneo no lado ipsilesional — constituindo sinal sensível de lesão parietal direita."
    },
    {
      id: "neu-problema-tce-avc-e14",
      difficulty: "medio",
      question: "Após AVC extenso no hemisfério direito com hemiplegia esquerda, um paciente não apenas insiste que consegue mexer o braço esquerdo normalmente, como também afirma com convicção que o braço imóvel sobre a cama 'pertence ao médico ou a um estranho'. Quais dois fenômenos estão respectivamente presentes?",
      options: [
        "Afasia de Wernicke e prosopagnosia aperceptiva.",
        "Anosognosia para hemiplegia e somatoparafrenia.",
        "Apraxia construtiva e síndrome de Gerstmann.",
        "Amnésia anterógrada e confabulação provocada simples."
      ],
      correctIndex: 1,
      explanation: "Lesões parieto-insulares e frontais direitas podem gerar não só anosognosia (desconhecimento/negação neurológica da própria hemiplegia, descrito por Babinski), mas também somatoparafrenia — crença delirante específica na qual o paciente nega a posse do membro paralisado contralesional, atribuindo-o a outra pessoa."
    },
    {
      id: "neu-problema-tce-avc-e15",
      difficulty: "medio",
      question: "De olhos vendados, um paciente pós-AVC parietal esquerdo sente perfeitamente o toque fino, a temperatura e a pressão na mão direita, mas não consegue identificar pelo tato objetos cotidianos simples (chave, pente, moeda) — reconhecendo-os de imediato assim que os vê. Como se denomina essa agnosia?",
      options: [
        "Agnosia visual aperceptiva, pois a identificação só ocorre quando a visão é bloqueada.",
        "Apraxia ideomotora direita, causada por paralisia dos músculos flexores dos dedos.",
        "Agnosia tátil (astereognosia), falha na integração somatossensorial secundária com sensibilidade elementar preservada.",
        "Heminegligência corporal direita, definida pela omissão completa do braço em tarefas visuais."
      ],
      correctIndex: 2,
      explanation: "A astereognosia (agnosia tátil) decorre tipicamente de lesão no córtex somatossensorial associativo parietal contralateral: as aferências elementares (tato, dor, temperatura) estão preservadas, mas falha a síntese tridimensional da forma/textura pelo tato ou sua associação semântica, mantendo-se o reconhecimento intacto por outras modalidades (visão/audição)."
    },
    {
      id: "neu-problema-tce-avc-e16",
      difficulty: "medio",
      question: "Ao comando verbal do examinador, um paciente pós-AVC frontal esquerdo não consegue fingir que assopra uma vela, mandar um beijo ou estalar a língua, embora lamba os lábios espontaneamente ao comer e engula sem paralisia facial. Qual tipo de apraxia está descrito?",
      options: [
        "Apraxia bucolinguofacial (ou bucofacial), com dissociação automático-voluntária dos gestos orofaciais.",
        "Apraxia construtiva visuoespacial, ligada à montagem de figuras geométricas com as mãos.",
        "Apraxia do vestir, caracterizada pela desorganização espacial ao alinhar roupas no corpo.",
        "Disartria flácida pura, resultante de fraqueza periférica simétrica de toda a musculatura oral."
      ],
      correctIndex: 0,
      explanation: "A apraxia bucolinguofacial (frequentemente coocorrente com Afasia de Broca e apraxia de fala por lesão frontal/opercular esquerda) exibe a clássica dissociação automático-voluntária descrita desde Liepmann e Jackson: movimentos reflexos ou naturais em contexto espontâneo ocorrem bem, enquanto a execução voluntária sob comando ou imitação falha."
    },
    {
      id: "neu-problema-tce-avc-e17",
      difficulty: "medio",
      question: "Na reabilitação de memória de pacientes com amnésia pós-TCE, como funciona o método de Pistas Decrescentes (Vanishing Cues, de Elizabeth Glisky, Daniel Schacter e Endel Tulving) quando articulado à Aprendizagem Sem Erros?",
      options: [
        "Inicia-se sem nenhuma pista para testar quantos erros o paciente consegue tolerar antes de desistir da tarefa.",
        "Apresenta-se o conteúdo alvo apenas uma única vez de forma veloz, proibindo qualquer repetição estruturada.",
        "Aumenta-se progressivamente o número de distratores concorrentes durante o treino para confundir a memória implícita.",
        "Fornece-se inicialmente a resposta ou pista completa para prevenir erros e retira-se gradualmente parte das pistas até a evocação autônoma."
      ],
      correctIndex: 3,
      explanation: "No método de Pistas Decrescentes adaptado à Aprendizagem Sem Erros (Glisky et al.; Baddeley & Wilson), começa-se com suporte completo (ex.: nome inteiro do terapeuta ou sequência de passos) para impedir consolidação implícita de erros, reduzindo-se gradualmente o suporte (letras ou etapas) conforme o paciente consolida a resposta correta."
    },
    {
      id: "neu-problema-tce-avc-e18",
      difficulty: "medio",
      question: "Na fisiopatologia do Traumatismo Cranioencefálico (TCE), qual distinção explica por que a gravidade das sequelas cognitivas finais depende tanto do manejo hospitalar agudo quanto da força do impacto inicial?",
      options: [
        "A lesão primária ocorre apenas semanas após a alta hospitalar, enquanto a lesão secundária acontece no instante exato da colisão.",
        "Além da lesão primária mecânica imediata (contusões, LAD), cascatas secundárias (edema, hipertensão intracraniana, hipóxia e excitotoxicidade) podem ampliar o dano cerebral.",
        "Apenas a lesão secundária tem base física; a lesão primária refere-se exclusivamente ao susto emocional do acidente.",
        "Edema cerebral e hipóxia pós-trauma não afetam estruturas vulneráveis como o hipocampo nem a substância branca frontal."
      ],
      correctIndex: 1,
      explanation: "No TCE, a lesão primária ocorre no momento do trauma (fraturas, contusões de golpe/contragolpe, cisalhamento axonal), enquanto a lesão secundária desenvolve-se nas horas e dias seguintes (edema, aumento da pressão intracraniana, isquemia/hipóxia e excitotoxicidade glutamatérgica), sendo o hipocampo particularmente vulnerável à hipóxia secundária."
    },
    {
      id: "neu-problema-tce-avc-e19",
      difficulty: "dificil",
      question: "No célebre experimento da Praça do Duomo de Milão (Edoardo Bisiach e Claudio Luzzatti, 1978), pacientes com lesão parietal direita foram solicitados a descrever a praça de memória em duas perspectivas imaginárias opostas. O que esse achado clássico comprovou sobre a heminegligência?",
      options: [
        "Que a heminegligência resulta apenas de cegueira na retina periférica esquerda, desaparecendo quando o paciente fecha os olhos.",
        "Que pacientes com lesão parietal direita perdem permanentemente toda a memória episódica de lugares conhecidos antes do AVC.",
        "Que os pacientes omitiam o lado esquerdo mesmo na imagética mental — e trocavam o que omitiam ao inverter a perspectiva — provando déficit atencional-representacional.",
        "Que a heminegligência ocorre somente para textos escritos em papel e nunca para ambientes arquitetônicos tridimensionais."
      ],
      correctIndex: 2,
      explanation: "Bisiach e Luzzatti (1978) mostraram que, ao imaginar-se de frente para a catedral, os pacientes descreviam apenas os edifícios à direita e omitiam os da esquerda; ao imaginar-se de costas para a catedral, passavam a descrever os prédios antes omitidos (agora à direita) e omitiam os anteriores (agora à esquerda). Isso provou que a negligência atinge a própria representação espacial interna."
    },
    {
      id: "neu-problema-tce-avc-e20",
      difficulty: "dificil",
      question: "Após AVC isquêmico bilateral em regiões parieto-occipitais (via visual dorsal), um paciente enxerga nitidamente uma caneta isolada, mas diante de uma mesa cheia só percebe um objeto por vez, erra o alvo ao tentar pegar um copo guiado pela visão e tem dificuldade para direcionar o olhar voluntariamente. Qual síndrome clássica está descrita?",
      options: [
        "Síndrome de Gerstmann, caracterizada por agrafia, acalculia, agnosia digital e desorientação direita-esquerda.",
        "Síndrome de Anton-Babinski, marcada por cegueira cortical completa acompanhada de anosognosia visual.",
        "Prosopagnosia pura ventral, na qual a localização espacial e o alcance visuomotor permanecem totalmente intactos.",
        "Síndrome de Balint, composta pela tríade simultagnosia, ataxia óptica e apraxia ocular."
      ],
      correctIndex: 3,
      explanation: "Descrita por Rezső Bálint (1909), a Síndrome de Balint resulta de lesões parieto-occipitais bilaterais (frequentemente por hipoperfusão em zonas limítrofes na via dorsal 'onde/como') e reúne a tríade clássica: simultagnosia (incapacidade de integrar múltiplos elementos numa cena), ataxia óptica (descoordenação do alcance guiado pela visão) e apraxia ocular (fixação presa/dificuldade de deslocar o olhar)."
    },
    {
      id: "neu-problema-tce-avc-e21",
      difficulty: "dificil",
      question: "Durante a avaliação de um paciente com lesão frontal bilateral pós-TCE, ele vê os óculos do examinador sobre a mesa e imediatamente os coloca no rosto (mesmo já usando os seus), além de imitar automaticamente os gestos do terapeuta sem ser instruído. Como François Lhermitte (1983/1986) conceituou esse quadro?",
      options: [
        "Síndrome de dependência ambiental (comportamento de utilização e de imitação), por perda do controle inibitório frontal sobre esquemas motores guiados pelo ambiente.",
        "Apraxia ideatória grave, na qual o paciente desconhece completamente a função prática de objetos cotidianos como óculos ou canetas.",
        "Heminegligência motora esquerda, definida pela incapacidade de usar o braço esquerdo diante de estímulos visuais simples.",
        "Comportamento opositivo voluntário destinado a provocar o examinador durante a testagem neuropsicológica formal."
      ],
      correctIndex: 0,
      explanation: "François Lhermitte descreveu os comportamentos de utilização e de imitação como expressão da 'síndrome de dependência ambiental': quando os lobos frontais perdem o controle inibitório e o monitoramento de metas internas (SAS de Norman & Shallice), os estímulos ambientais externos disparam automaticamente respostas motoras associadas (affordances), reduzindo a autonomia comportamental."
    },
    {
      id: "neu-problema-tce-avc-e22",
      difficulty: "dificil",
      question: "Após ruptura de aneurisma da Artéria Comunicante Anterior (ACoA), um paciente amnéstico afirma convictamente no hospital que acabou de chegar de uma reunião de negócios em Paris e tenta levantar-se para pegar o carro. Como a neuropsicologia (Armin Schnider; Moscovitch) compreende essa confabulação espontânea?",
      options: [
        "Como mentira deliberada para ocultar vergonha diante dos lapsos de memória na frente da equipe médica.",
        "Como falsa memória não intencional resultante da combinação de amnésia com disfunção orbitofrontal/ventromedial no filtro temporal e monitoramento da realidade.",
        "Como sintoma exclusivo de esquizofrenia crônica, jamais observado após lesões vasculares ou traumáticas frontobasais.",
        "Como estratégia compensatória consciente e eficaz ensinada em protocolos de reabilitação da memória episódica."
      ],
      correctIndex: 1,
      explanation: "Diferentemente da mentira intencional, a confabulação é involuntária ('honest lying'). Armin Schnider e Morris Moscovitch demonstraram que a confabulação espontânea/comportamental (comum após aneurisma de ACoA, TCE frontobasal ou Korsakoff) envolve falha do córtex orbitofrontal/ventromedial em suprimir traços mnêmicos passados irrelevantes para a realidade atual."
    },
    {
      id: "neu-problema-tce-avc-e23",
      difficulty: "dificil",
      question: "Após um AVC isquêmico focal no giro angular do lobo parietal inferior esquerdo, um paciente apresenta incapacidade de nomear e identificar os próprios dedos, confusão direita-esquerda, acalculia e agrafia (sem afasia fluente severa). Qual síndrome clássica está descrita?",
      options: [
        "Síndrome de Balint, típica de lesões parieto-occipitais bilaterais na via visual dorsal.",
        "Síndrome de Klüver-Bucy, associada à destruição bilateral das amígdalas e polos temporais anteriores.",
        "Síndrome de Anton, definida pela negação anosognósica de cegueira cortical bilateral.",
        "Síndrome de Gerstmann, tétrade clássica associada à lesão do giro angular no hemisfério dominante."
      ],
      correctIndex: 3,
      explanation: "Descrita por Josef Gerstmann (1924), a síndrome completa reúne quatro sinais cardinais: agnosia digital, desorientação direita-esquerda, acalculia e agrafia. Embora debatida quanto à sua pureza absoluta sem outros déficits parietais sutis, tem forte valor localizatório para o giro angular do hemisfério dominante (esquerdo) e conexões subcorticais subjacentes."
    },
    {
      id: "neu-problema-tce-avc-e24",
      difficulty: "dificil",
      question: "Segundo as revisões sistemáticas baseadas em evidências de Keith Cicerone et al. (2011; 2019) para reabilitação cognitiva pós-TCE e pós-AVC, qual conclusão orienta a reabilitação dos déficits atencionais (incluindo protocolos como o Attention Process Training — APT de Sohlberg & Mateer)?",
      options: [
        "O treino computadorizado isolado de tempo de reação sem mediação terapêutica produz generalização automática plena para o trabalho.",
        "Não existe nenhuma evidência de eficácia para intervenções metacognitivas ou de manejo de pressão de tempo na fase pós-aguda.",
        "Treino direto da atenção apresenta maior impacto funcional quando combinado a estratégias metacognitivas e manejo de pressão de tempo (TPM) em tarefas ecológicas.",
        "A reabilitação atencional deve ser aplicada somente na primeira semana de UTI, perdendo completamente a validade após a alta hospitalar."
      ],
      correctIndex: 2,
      explanation: "As diretrizes de Cicerone et al. (2019, ACRM) classificam como Practice Standard o treino direto de atenção associado a treino metacognitivo (automonitoramento, gerenciamento de distrações e Time Pressure Management de Fasotti et al.) na fase pós-aguda de TCE/AVC, desaconselhando jogos computadorizados descontextualizados e sem orientação terapêutica."
    },
    {
      id: "neu-problema-tce-avc-e25",
      difficulty: "dificil",
      question: "Um motorista profissional recuperou a força muscular quatro meses após um AVC parietal direito, mas ainda exibe lentificação, fadiga e leve extinção visual à esquerda, insistindo em voltar a dirigir imediatamente. Qual conduta neuropsicológica é tecnicamente adequada?",
      options: [
        "Esclarecer que dirigir exige atenção dividida, varredura visual rápida, campo íntegro e julgamento executivo, indicando avaliação especializada interdisciplinar e prática antes da liberação.",
        "Liberar imediatamente a direção com base exclusiva na recuperação motora do braço e da perna esquerdos.",
        "Basear a decisão apenas no relato subjetivo do paciente de que se sente totalmente seguro ao volante.",
        "Aplicar somente um teste verbal de vocabulário de dez minutos para atestar aptidão plena para condução veicular."
      ],
      correctIndex: 0,
      explanation: "Dirigir é uma atividade instrumental de altíssima demanda cognitiva e risco de segurança. Anosognosia parcial, extinção/heminegligência, déficits de campo visual e lentificação de reação comprometem severamente a condução mesmo com boa força motora; a liberação exige avaliação neuropsicológica (como UFOV/Trilhas/atenção), oftalmológica, médica e avaliação prática em pista/detran."
    },
    {
      id: "neu-problema-tce-avc-e26",
      difficulty: "dificil",
      question: "Nos dez princípios da neuroplasticidade dependente de experiência sistematizados por Jeffrey Kleim e Theresa Jones (2008) para a reabilitação pós-lesão cerebral, o que estabelece o princípio da 'saliência' aliado ao da 'especificidade'?",
      options: [
        "Qualquer exercício genérico e monótono gera reorganização cortical ótima desde que o paciente permaneça emocionalmente indiferente à atividade.",
        "A plasticidade adaptativa é maximizada quando o treino é suficientemente significativo/relevante para o paciente e direcionado à habilidade funcional que se deseja recuperar.",
        "Treinar intensamente uma única tarefa motora aleatória transfere-se automaticamente para memória episódica, linguagem e tomada de decisão financeira.",
        "A reorganização sináptica pós-AVC depende apenas de repouso passivo prolongado, sendo prejudicada pela repetição orientada a metas."
      ],
      correctIndex: 1,
      explanation: "Kleim e Jones (2008) sintetizaram princípios neurobiológicos essenciais à reabilitação (como 'use it or lose it', especificidade, repetição, intensidade, tempo e saliência): circuitos neurais remodelam-se mais robustamente quando a prática repetida envolve tarefas ecologicamente relevantes, motivadoras (saliência) e diretamente alinhadas às metas reais do paciente (convergindo com Barbara Wilson)."
    }
  ]);

  // =========================================================================
  // 5. ADESÃO, EFEITOS COLATERAIS & INTERFACE PSIQUIATRIA (26 perguntas: 9F / 9M / 8D)
  // =========================================================================
  add("neu-problema-psicofarmacos", [
    {
      id: "neu-problema-psicofarmacos-e01",
      difficulty: "facil",
      question: "Nos primeiros sete dias após iniciar escitalopram prescrito pelo psiquiatra, uma paciente relata náusea leve, dor de cabeça discreta e inquietação passageira, pensando em interromper o uso. Qual orientação psicológica é mais adequada?",
      options: [
        "Psicoeducar que efeitos gastrointestinais e ativação leve costumam ser transitórios nas primeiras semanas e incentivar contato com o psiquiatra antes de alterar o uso.",
        "Recomendar que ela corte o comprimido ao meio por conta própria durante dez dias até que o estômago se adapte completamente.",
        "Afirmar que qualquer desconforto gástrico nos primeiros dias comprova alergia grave e exige suspensão imediata e definitiva.",
        "Interpretar a náusea exclusivamente como rejeição simbólica inconsciente ao tratamento sem sugerir retorno ao médico assistente."
      ],
      correctIndex: 0,
      explanation: "Segundo Stahl (2021) e Cordioli et al. (2015), a estimulação aguda de receptores serotoninérgicos periféricos (5-HT3 no trato gastrointestinal) e centrais produz frequentemente náusea, cefaleia ou leve inquietação transitórias nas duas primeiras semanas. Psicoeducar e incentivar diálogo com o prescritor reduz abandonos prematuros, respeitando os limites da Lei nº 12.842/2013."
    },
    {
      id: "neu-problema-psicofarmacos-e02",
      difficulty: "facil",
      question: "Dois dias após iniciar haloperidol prescrito em pronto-socorro, um jovem adulto chega à sessão com contração involuntária dolorosa do pescoço (torcicolo fixo) e desvio forçado dos olhos para cima. Qual quadro está ocorrendo e qual conduta o psicólogo deve adotar?",
      options: [
        "Crise conversiva histérica desencadeada pelo estresse da consulta, manejável apenas com relaxamento muscular guiado em consultório.",
        "Discinesia tardia crônica irreversível, que surge tipicamente nas primeiras 48 horas de tratamento e dispensa atendimento médico rápido.",
        "Distonia aguda (efeito extrapiramidal precoce do bloqueio D2), exigindo encaminhamento imediato para avaliação médica e medicação anticolinérgica de alívio.",
        "Síndrome de descontinuação serotoninérgica aguda, resolvida espontaneamente com a ingestão de líquidos e repouso domiciliar."
      ],
      correctIndex: 2,
      explanation: "A distonia aguda (torcicolo espasmódico, trismo, crise oculógira) é um efeito extrapiramidal precoce doloroso e assustador causado por antagonismo D2 nigroestriatal (sobretudo com antipsicóticos típicos de alta potência em homens jovens — Stahl, 2021). Não deve jamais ser psicologizada: requer avaliação médica imediata para alívio rápido."
    },
    {
      id: "neu-problema-psicofarmacos-e03",
      difficulty: "facil",
      question: "Por que o parkinsonismo medicamentoso induzido por antipsicóticos (rigidez, lentidão motora, redução da mímica facial e voz monótona) representa um desafio clínico frequente na interface entre psicologia e psiquiatria?",
      options: [
        "Porque ocorre somente em pacientes acima de 80 anos e nunca interfere na expressão emocional observada durante as sessões.",
        "Porque pode ser confundido clinicamente com piora de sintomas negativos da esquizofrenia ou apatia depressiva, atrasando a comunicação ao psiquiatra.",
        "Porque comprova que o paciente desenvolveu Doença de Parkinson neurodegenerativa irreversível e impede o prosseguimento da psicoterapia.",
        "Porque desaparece imediatamente quando o psicólogo aumenta o ritmo das tarefas verbais e exige maior gesticulação do paciente."
      ],
      correctIndex: 1,
      explanation: "O bloqueio excessivo de receptores D2 na via nigroestriatal produz bradicinesia, hipomimia ('face em máscara') e lentificação psicomotora que mimetizam embotamento afetivo, sintomas negativos secundários ou depressão (Stahl, 2021). Identificar sinais motores e relatar objetivamente ao psiquiatra (com consentimento) evita equívocos diagnósticos."
    },
    {
      id: "neu-problema-psicofarmacos-e04",
      difficulty: "facil",
      question: "Uma mulher jovem em tratamento com risperidona menciona, com grande constrangimento na psicoterapia, ausência de menstruação (amenorreia) e saída espontânea de secreção láctea das mamas (galactorreia). Qual mecanismo explica esse sintoma e qual o papel do psicólogo?",
      options: [
        "Trata-se de efeito exclusivo de ansiedade intensa sem ligação com a medicação, devendo ser trabalhado apenas simbolicamente.",
        "Indica intoxicação aguda por lítio com lesão renal imediata, exigindo suspensão imediata da medicação pelo psicólogo.",
        "Decorre de estimulação excessiva de dopamina no lobo frontal, que aumenta a produção hormonal de forma benéfica e esperada.",
        "Reflete hiperprolactinemia por bloqueio D2 na via tuberoinfundibular; cabe acolher sem julgamento e incentivar discussão com o psiquiatra sobre ajuste ou troca."
      ],
      correctIndex: 3,
      explanation: "Na via tuberoinfundibular, a dopamina inibe fisiologicamente a secreção de prolactina pela hipófise; antipsicóticos com forte bloqueio D2 (como risperidona, paliperidona e típicos) desinibem a prolactina, causando amenorreia, galactorreia e disfunção sexual (Stahl, 2021). O acolhimento seguro previne abandono silencioso e viabiliza reavaliação médica."
    },
    {
      id: "neu-problema-psicofarmacos-e05",
      difficulty: "facil",
      question: "Ao redigir uma comunicação técnica (relatório ou contato interprofissional) para o psiquiatra de um paciente compartilhado, qual prática respeita rigorosamente a ética profissional e qualifica o trabalho em rede?",
      options: [
        "Obter autorização do paciente e compartilhar objetivamente dados clinicamente relevantes (evolução sintomática, adesão, efeitos adversos relatados e funcionamento).",
        "Indicar ao médico qual molécula exata e qual miligramagem ele deve prescrever na próxima consulta para acelerar a melhora.",
        "Enviar transcrições integrais das sessões contendo segredos familiares irrelevantes ao manejo clínico, sem avisar o paciente.",
        "Recusar qualquer diálogo com o médico assistente sob a justificativa de que a interface psiquiátrica fere a autonomia da psicologia."
      ],
      correctIndex: 0,
      explanation: "Conforme o Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005) e a Lei nº 12.842/2013, a comunicação interdisciplinar fortalece a segurança do cuidado quando pautada no consentimento informado, no sigilo restrito ao estritamente necessário e na descrição clínica precisa — sem invadir a prerrogativa médica de prescrição."
    },
    {
      id: "neu-problema-psicofarmacos-e06",
      difficulty: "facil",
      question: "Em pacientes idosos que utilizam antidepressivos tricíclicos (como amitriptilina) ou medicações com alta carga anticolinérgica, qual risco clínico-cognitivo exige especial atenção da equipe multiprofissional?",
      options: [
        "Melhora acentuada da memória episódica recente acompanhada de prevenção definitiva de quedas e delirium.",
        "Ausência total de efeitos sobre o sistema nervoso central, restringindo-se apenas a leve aumento da salivação oral.",
        "Boca seca, constipação, retenção urinária, visão turva e risco elevado de prejuízo cognitivo, confusão mental e delirium.",
        "Hiperatividade motora e euforia persistente idênticas à intoxicação aguda por psicoestimulantes anfetamínicos."
      ],
      correctIndex: 2,
      explanation: "O bloqueio de receptores muscarínicos colinérgicos (M1) soma-se à vulnerabilidade colinérgica natural do envelhecimento (e de quadros como Alzheimer), gerando efeitos periféricos desconfortáveis e importante risco de lentificação cognitiva, piora mnêmica e delirium (Critérios de Beers; Stahl, 2021), sendo essencial alertar a equipe médica."
    },
    {
      id: "neu-problema-psicofarmacos-e07",
      difficulty: "facil",
      question: "Na psicoeducação sobre estilo de vida durante o tratamento farmacológico, por que o consumo frequente de álcool interfere negativamente no cuidado de pacientes em uso de benzodiazepínicos ou antidepressivos?",
      options: [
        "Porque o álcool potencializa de forma segura a ação terapêutica dos antidepressivos, encurtando a latência clínica para três dias.",
        "Porque o álcool é depressor do SNC que agrava humor/sono, reduz eficácia terapêutica e, combinado a benzodiazepínicos, eleva risco de sedação grave e depressão respiratória.",
        "Porque pequenas doses de álcool anulam permanentemente o efeito de qualquer psicoterapia cognitiva ou psicodinâmica.",
        "Porque o álcool só apresenta risco quando combinado a vitaminas, não interagindo com moduladores do receptor GABA-A."
      ],
      correctIndex: 1,
      explanation: "O álcool atua sobre receptores GABA-A e sistemas monoaminérgicos: associado a benzodiazepínicos ou outros sedativos, produz sinergia depressora potencialmente fatal (depressão respiratória e acidentes); em depressão e ansiedade, piora a arquitetura do sono, desestabiliza o humor e prejudica a resposta clínica (Cordioli et al., 2015)."
    },
    {
      id: "neu-problema-psicofarmacos-e08",
      difficulty: "facil",
      question: "Na prática clínica baseada em evidências, qual postura psicológica evita tanto o reducionismo biomédico ('só o remédio resolve') quanto a postura antimedicação dogmática ('remédio nunca ajuda')?",
      options: [
        "Defender que todo transtorno mental grave se cura exclusivamente com psicoterapia, desaconselhando qualquer avaliação médica.",
        "Encaminhar todo sofrimento cotidiano normal para medicalização imediata antes de avaliar contexto e recursos psicossociais.",
        "Evitar mencionar o tema da medicação durante todo o processo terapêutico para manter neutralidade absoluta diante do tratamento.",
        "Adotar visão biopsicossocial colaborativa: reconhecer quando a farmacoterapia é aliada essencial e integrá-la à psicoterapia, rede de apoio e autonomia."
      ],
      correctIndex: 3,
      explanation: "O modelo biopsicossocial e as metanálises contemporâneas (Cuijpers et al., 2020) superam falsas dicotomias: em transtornos graves (esquizofrenia, TAB, depressão maior grave, TOC severo), a farmacoterapia médica é frequentemente indispensável, enquanto a psicoterapia promove habilidades, elaboração, adesão e prevenção duradoura de recaídas."
    },
    {
      id: "neu-problema-psicofarmacos-e09",
      difficulty: "facil",
      question: "Um paciente com Transtorno Afetivo Bipolar alcança seis meses de estabilidade plena (eutimia) em uso de estabilizador de humor e comenta na terapia: 'Estou curado, não preciso mais tomar remédio todo dia'. Qual é o papel clínico do psicólogo nesse momento?",
      options: [
        "Concordar com o paciente e parabenizá-lo pela alta definitiva do tratamento psiquiátrico após seis meses de estabilidade.",
        "Ameaçar encerrar o atendimento psicológico na mesma hora caso o paciente insista em questionar o tratamento médico.",
        "Explorar crenças e custos da manutenção com empatia, psicoeducar sobre o caráter profilático da medicação na prevenção de recaídas e incentivá-lo a conversar com o psiquiatra.",
        "Orientar o paciente a tomar o estabilizador apenas nos dias em que sentir tristeza ou agitação, economizando comprimidos na eutimia."
      ],
      correctIndex: 2,
      explanation: "A falsa sensação de cura durante a eutimia ou remissão inicial é um dos maiores motores de não adesão na fase de manutenção (OMS, 2003). No TAB e na depressão recorrente, o tratamento tem função profilática (prevenir novos episódios). Psicoeducação, plano de prevenção de recaídas e diálogo aberto com o psiquiatra protegem a estabilidade."
    },
    {
      id: "neu-problema-psicofarmacos-e10",
      difficulty: "medio",
      question: "Um paciente em ajuste recente de antipsicótico apresenta febre alta (>39 °C), rigidez muscular intensa ('em cano de chumbo'), sudorese profusa, taquicardia e confusão mental aguda. Qual emergência médica potencialmente fatal deve ser suspeitada de imediato?",
      options: [
        "Síndrome Neuroléptica Maligna (SNM), reação idiossincrática grave ao bloqueio dopaminérgico D2 que exige atendimento hospitalar urgente.",
        "Acatisia leve transitória, geralmente manejável apenas com caminhadas breves e técnicas de respiração em casa.",
        "Síndrome metabólica crônica inicial, associada exclusivamente ao ganho de peso progressivo ao longo de meses.",
        "Transtorno de pânico situacional agudo desencadeado pela expectativa de iniciar a psicoterapia semanal."
      ],
      correctIndex: 0,
      explanation: "A Síndrome Neuroléptica Maligna (SNM) é uma emergência rara mas potencialmente letal ligada ao antagonismo dopaminérgico D2 (especialmente típico, podendo ocorrer com atípicos — Stahl, 2021). Caracteriza-se por febre alta, rigidez muscular severa ('cano de chumbo'), disautonomia, alteração da consciência e elevação marcante da enzima CPK, demandando pronto-socorro imediato."
    },
    {
      id: "neu-problema-psicofarmacos-e11",
      difficulty: "medio",
      question: "Uma paciente com depressão bipolar iniciou lamotrigina há duas semanas e mostra ao psicólogo manchas avermelhadas espalhando-se pelo tronco acompanhadas de leve ardor nos lábios e febre baixa. Qual conduta de segurança é prioritária?",
      options: [
        "Tranquilizá-la dizendo que erupções cutâneas com lamotrigina são sempre alergias solares inofensivas e aguardar a consulta daqui a um mês.",
        "Recomendar o uso imediato de pomada hidratante comum e dobrar a dose da lamotrigina para acelerar a tolerância cutânea.",
        "Atribuir as manchas na pele a somatização ansiosa ligada a conflitos familiares recentes, sem acionar avaliação médica.",
        "Orientar avaliação médica imediata/urgência, pois rash durante titulação de lamotrigina exige descartar Síndrome de Stevens-Johnson (SSJ)."
      ],
      correctIndex: 3,
      explanation: "A lamotrigina exige titulação médica muito lenta devido ao risco de reações cutâneas graves e potencialmente fatais como a Síndrome de Stevens-Johnson (SSJ) e necrólise epidérmica tóxica (Cordioli et al., 2015; Stahl, 2021). Qualquer rash novo — especialmente com febre ou acometimento mucoso — demanda avaliação médica urgente."
    },
    {
      id: "neu-problema-psicofarmacos-e12",
      difficulty: "medio",
      question: "Um paciente em uso de olanzapina obteve excelente remissão psicótica, mas ganhou 12 kg em quatro meses, sente-se envergonhado com o corpo e cogita abandonar o tratamento. Como o psicólogo pode atuar de forma efetiva na equipe interdisciplinar?",
      options: [
        "Orientá-lo a suspender a olanzapina imediatamente e substituir por suplementos termogênicos vendidos sem receita.",
        "Validar o impacto emocional do ganho ponderal, incentivar conversa com o psiquiatra (exames metabólicos/alternativas) e apoiar mudanças comportamentais realistas.",
        "Minimizar a queixa dizendo que ganho de peso e risco metabólico não importam desde que não haja mais alucinações.",
        "Impor dieta extremamente restritiva em consultório psicológico sem envolver médico, nutricionista ou monitoramento laboratorial."
      ],
      correctIndex: 1,
      explanation: "Antipsicóticos com alto bloqueio H1 e 5-HT2C (como olanzapina e clozapina) induzem hiperfagia, ganho ponderal e síndrome metabólica (Stahl, 2021), reduzindo adesão e expectativa de vida. O psicólogo valida o sofrimento corporal, estimula revisão médica (monitoramento glicêmico/lipídico e eventual ajuste) e trabalha estratégias comportamentais sustentáveis."
    },
    {
      id: "neu-problema-psicofarmacos-e13",
      difficulty: "medio",
      question: "Embora ambas sejam emergências médicas graves com febre, disautonomia e alteração mental, quais sinais neuromusculares e temporais diferenciam classicamente a Síndrome Serotoninérgica da Síndrome Neuroléptica Maligna (SNM)?",
      options: [
        "A SNM surge em poucos minutos com clônus ocular; a serotoninérgica surge após meses de uso estável com rigidez lenta.",
        "Ambas decorrem exclusivamente do uso de benzodiazepínicos e apresentam exatamente os mesmos reflexos tendinosos diminuídos.",
        "A serotoninérgica costuma instalar-se rápido (horas) com hiperreflexia e clônus; a SNM evolui em dias com rigidez 'em cano de chumbo' e bradicinesia.",
        "A serotoninérgica nunca provoca febre ou taquicardia, enquanto a SNM produz apenas sonolência leve sem alterações motoras."
      ],
      correctIndex: 2,
      explanation: "Na psicofarmacologia clínica (Stahl, 2021; Boyer & Shannon), a síndrome serotoninérgica (excesso de 5-HT) instala-se tipicamente em horas após adição/aumento de agentes serotoninérgicos e destaca-se por excitabilidade neuromuscular (hiperreflexia, mioclonias e clônus). Já a SNM (bloqueio D2) desenvolve-se ao longo de dias com rigidez intensa ('cano de chumbo') e hiporreflexia."
    },
    {
      id: "neu-problema-psicofarmacos-e14",
      difficulty: "medio",
      question: "Um paciente faz uso diário de alprazolam há quatro anos e decide 'jogar a caixa fora de uma vez' para livrar-se da dependência. Por que o psicólogo deve alertá-lo com firmeza a procurar o médico antes de qualquer retirada?",
      options: [
        "Porque a retirada abrupta de benzodiazepínicos crônicos pode precipitar abstinência grave com ansiedade rebote extrema, insônia, delirium e risco de convulsões.",
        "Porque benzodiazepínicos não causam abstinência física, mas a interrupção súbita provoca agranulocitose hematológica imediata.",
        "Porque o desmame de benzodiazepínicos deve ser conduzido exclusivamente pelo psicólogo através de exposição imaginária sem suporte médico.",
        "Porque após quatro anos de uso é biologicamente impossível reduzir a dose mesmo sob supervisão médica gradual."
      ],
      correctIndex: 0,
      explanation: "A neuroadaptação dos receptores GABA-A ao uso crônico de benzodiazepínicos (especialmente os de meia-vida curta e alta potência, como alprazolam) torna a retirada súbita clinicamente perigosa, podendo desencadear hiperexcitabilidade autonômica, ansiedade rebote severa, convulsões e delirium (Stahl, 2021; Cordioli et al., 2015). O desmame seguro é sempre lento e supervisionado por médico."
    },
    {
      id: "neu-problema-psicofarmacos-e15",
      difficulty: "medio",
      question: "Na psicoeducação de um paciente estável em uso de carbonato de lítio, qual conjunto de situações cotidianas pode elevar subitamente a litemia a níveis tóxicos mesmo sem alteração na dose prescrita?",
      options: [
        "Ingestão regular adequada de água, alimentação equilibrada e realização rotineira de psicoterapia semanal.",
        "Exposição moderada ao sol matinal associada ao consumo habitual de frutas cítricas e vegetais folhosos.",
        "Uso isolado de técnicas de higiene do sono e prática leve de alongamento muscular em ambiente climatizado.",
        "Desidratação (calor excessivo, vômitos, diarreia), dieta com restrição brusca de sódio e uso de anti-inflamatórios (AINEs) ou certos diuréticos."
      ],
      correctIndex: 3,
      explanation: "Como o lítio é excretado quase inteiramente pelos rins em competição fisiológica com o sódio, situações que reduzem a filtração ou depletam sódio/água — desidratação, gastroenterite, dietas hipossódicas radicais, AINEs (como ibuprofeno e diclofenaco) e diuréticos tiazídicos — aumentam rapidamente a reabsorção tubular de lítio e precipitam intoxicação (Stahl, 2021)."
    },
    {
      id: "neu-problema-psicofarmacos-e16",
      difficulty: "medio",
      question: "Após seis meses de uso de um ISRS, uma paciente relata que a angústia intensa e o choro frequente desapareceram, mas queixa-se de 'sentir-se anestesiada, sem conseguir chorar em momentos tristes nem vibrar com boas notícias'. Como compreender clinicamente esse relato?",
      options: [
        "Como prova de que a paciente desenvolveu Transtorno da Personalidade Antissocial após o início do antidepressivo.",
        "Como possível embotamento emocional (emotional blunting) induzido por ISRS, que deve ser acolhido, diferenciado de anedonia residual e discutido com o psiquiatra.",
        "Como resultado desejado e obrigatório de todo tratamento antidepressivo eficaz, que visa eliminar todas as emoções positivas e negativas.",
        "Como sinal inequívoco de síndrome serotoninérgica aguda com risco imediato de hipertermia e clônus."
      ],
      correctIndex: 1,
      explanation: "O embotamento emocional (emotional blunting) ocorre em uma parcela significativa dos usuários de ISRS (possivelmente via modulação indireta serotoninérgica sobre circuitos dopaminérgicos fronto-estriatais — Stahl, 2021). Diferenciar esse efeito colateral da anedonia depressiva residual permite que o paciente leve a queixa ao psiquiatra para eventual ajuste."
    },
    {
      id: "neu-problema-psicofarmacos-e17",
      difficulty: "medio",
      question: "De que maneira a farmacoterapia adequadamente indicada e a psicoterapia baseada em evidências atuam sinergicamente em quadros moderados a graves de depressão, TOC ou transtorno de pânico?",
      options: [
        "O psicofármaco elimina a necessidade de aprender novas estratégias de enfrentamento, tornando a psicoterapia redundante após o primeiro mês.",
        "A psicoterapia anula o bloqueio dos transportadores sinápticos, obrigando o psiquiatra a dobrar a dose do antidepressivo.",
        "O fármaco reduz a hiperativação sintomática e amplia a janela de tolerância, permitindo maior engajamento na aprendizagem emocional e prevenção de recaídas na psicoterapia.",
        "A combinação só funciona quando o psicólogo e o psiquiatra jamais trocam informações clínicas sobre a evolução do paciente."
      ],
      correctIndex: 2,
      explanation: "Estudos de neuroimagem e ensaios clínicos (Cuijpers et al., 2014/2020; Stahl, 2021) apontam complementariedade: enquanto a farmacoterapia modula circuitos límbico-subcorticais e alivia sintomas incapacitantes (ampliando a janela de engajamento), a psicoterapia fortalece redes pré-frontais de regulação emocional e mudanças comportamentais que protegem contra recaídas após a retirada."
    },
    {
      id: "neu-problema-psicofarmacos-e18",
      difficulty: "medio",
      question: "Na interface entre psicofarmacologia e avaliação neuropsicológica, por que é indispensável levantar rigorosamente todos os fármacos, doses, horários e mudanças recentes antes de interpretar os escores cognitivos de um paciente?",
      options: [
        "Porque certos psicofármacos (como benzodiazepínicos, anticolinérgicos, topiramato ou antipsicóticos sedativos) podem rebaixar atenção, velocidade e memória, mimetizando déficits primários.",
        "Porque psicofármacos nunca alteram o desempenho em testes cognitivos padronizados, servindo o levantamento apenas como formalidade burocrática.",
        "Porque o neuropsicólogo deve suspender todas as medicações psiquiátricas por trinta dias antes de aplicar qualquer bateria de avaliação.",
        "Porque os resultados dos testes neuropsicológicos servem exclusivamente para comprovar erro de prescrição do médico assistente."
      ],
      correctIndex: 0,
      explanation: "Efeitos cognitivos iatrogênicos são fonte clássica de viés na avaliação neuropsicológica: benzodiazepínicos prejudicam consolidação episódica e velocidade; anticolinérgicos afetam memória e atenção; topiramato frequentemente prejudica fluência verbal e acesso lexical. Registrar o esquema farmacológico no laudo evita diagnósticos falsos (como atribuir lentificação medicamentosa a demência)."
    },
    {
      id: "neu-problema-psicofarmacos-e19",
      difficulty: "dificil",
      question: "No influente artigo de Mark Horowitz e David Taylor (2019, The Lancet Psychiatry), qual mecanismo farmacodinâmico explica por que as reduções finais em doses muito baixas de ISRS costumam gerar os sintomas de descontinuação mais intensos se o desmame for linear e rápido?",
      options: [
        "Porque o transportador SERT só começa a ser ocupado quando o paciente reduz a dose para menos de 10% da dose inicial.",
        "Porque em doses baixas o antidepressivo transforma-se quimicamente em um bloqueador dopaminérgico típico no fígado.",
        "Porque a relação entre dose e ocupação de SERT é estritamente linear, fazendo cada miligrama retirado produzir exatamente o mesmo efeito.",
        "Porque a curva dose-ocupação do SERT é hiperbólica: doses baixas já ocupam alta fração do receptor, de modo que os últimos degraus geram quedas bruscas de ocupação."
      ],
      correctIndex: 3,
      explanation: "Horowitz e Taylor (2019) demonstraram por dados de PET que a ocupação do transportador SERT segue uma curva hiperbólica: doses muito baixas ainda mantêm alta ocupação, de modo que passar de uma dose baixa para zero produz queda abrupta na ocupação sináptica. Embora a condução do desmame seja estritamente médica, compreender esse mecanismo impede o psicólogo de invalidar sintomas reais do paciente."
    },
    {
      id: "neu-problema-psicofarmacos-e20",
      difficulty: "dificil",
      question: "Como o fenômeno neuropsicológico do 'efeito nocebo' influencia a adesão aos psicofármacos, e qual estilo de psicoeducação psicológica mitiga esse risco sem omitir informações reais?",
      options: [
        "O efeito nocebo ocorre apenas em pessoas com esquizofrenia e desaparece completamente quando o paciente lê detalhadamente todos os eventos raros da bula.",
        "Expectativas catastróficas amplificam sintomas somáticos inespecíficos atribuídos ao remédio; uma comunicação equilibrada enquadra riscos reais com probabilidade, transitoriedade e plano de manejo.",
        "Para evitar efeito nocebo, o psicólogo deve afirmar que psicofármacos nunca causam nenhum efeito colateral em nenhuma pessoa.",
        "O efeito nocebo prova que todos os efeitos adversos relatados por pacientes psiquiátricos são puramente imaginários e não precisam ser levados ao médico."
      ],
      correctIndex: 1,
      explanation: "Pesquisas sobre nocebo (Benedetti; Colloca; Barsky) mostram que ansiedade antecipatória e leitura alarmista de bulas elevam drasticamente a percepção de sintomas somáticos e o abandono medicamentoso. Sem negar efeitos adversos verdadeiros, uma psicoeducação calibrada (probabilidades realistas, foco na maioria que tolera bem e canal claro com o médico) reduz o nocebo e fortalece a adesão."
    },
    {
      id: "neu-problema-psicofarmacos-e21",
      difficulty: "dificil",
      question: "Uma paciente em uso estável de sertralina (ISRS) e anticoncepcional oral conta em terapia que começou a tomar cápsulas de Erva-de-São-João (Hypericum perforatum) compradas em loja de produtos naturais 'por ser apenas uma planta'. Por que o psicólogo deve alertá-la a informar imediatamente o médico?",
      options: [
        "Porque produtos fitoterápicos não possuem princípios ativos farmacológicos e nunca interagem com enzimas hepáticas ou neurotransmissores.",
        "Porque a Erva-de-São-João provoca exclusivamente queda rápida de glicemia sem interferir na serotonina nem no citocromo P450.",
        "Porque a Erva-de-São-João tem ação serotoninérgica (risco de síndrome serotoninérgica com ISRS) e induz fortemente o CYP3A4 (podendo reduzir eficácia de anticoncepcionais e outros fármacos).",
        "Porque a legislação brasileira exige que todo fitoterápico seja prescrito diretamente pelo psicólogo clínico durante a sessão."
      ],
      correctIndex: 2,
      explanation: "O mito de que 'natural não faz mal' gera interações perigosas frequentemente omitidas em consulta médica. O Hypericum perforatum inibe recaptação monoaminérgica (elevando risco de síndrome serotoninérgica com ISRS/IRSN) e é potente indutor de CYP3A4 e glicoproteína-P, podendo reduzir níveis sanguíneos de anticoncepcionais, imunossupressores e outros psicofármacos (Stahl, 2021)."
    },
    {
      id: "neu-problema-psicofarmacos-e22",
      difficulty: "dificil",
      question: "No acompanhamento psicológico de crianças ou adultos com TDAH medicados com psicoestimulantes (como metilfenidato), um paciente apresenta boa regulação durante o dia, mas irritabilidade aguda, choro fácil e agitação sempre no final da tarde. Qual hipótese farmacoclínica deve ser considerada para diálogo com o médico?",
      options: [
        "Fenômeno de 'efeito rebote' (rebound) coincidente com a queda rápida da concentração plasmática do estimulante, frequentemente confundido com piora primária de humor.",
        "Desenvolvimento de discinesia tardia irreversível causada pela estimulação excessiva de receptores muscarínicos periféricos.",
        "Sinal definitivo de que o diagnóstico de TDAH está incorreto e de que o paciente deve interromper a medicação no dia seguinte.",
        "Intoxicação acumulativa por serotonina desencadeada exclusivamente pelo término do horário escolar ou laboral."
      ],
      correctIndex: 0,
      explanation: "O efeito rebote vespertino (irritabilidade, labilidade emocional ou ressurgimento intenso da agitação no fim da janela de ação do estimulante, somado muitas vezes à fome pós-supressão de apetite) é comum na clínica do TDAH (Stahl, 2021). Monitorar horários exatos, alimentação e sono e compartilhar esse registro com o médico auxilia ajustes de formulação ou rotina."
    },
    {
      id: "neu-problema-psicofarmacos-e23",
      difficulty: "dificil",
      question: "Na assistência a pessoas com esquizofrenia ou Transtorno Bipolar com histórico de recaídas repetidas por esquecimento da tomada oral diária, qual é o papel estratégico dos antipsicóticos injetáveis de ação prolongada (LAI / depósito) e como o psicólogo colabora nesse processo?",
      options: [
        "Os LAI são usados apenas como medida punitiva para pacientes refratários, dispensando qualquer vínculo terapêutico ou consentimento.",
        "Os LAI estabilizam níveis plasmáticos e reduzem recaídas/reinternações; o psicólogo apoia a decisão compartilhada e trabalha o estigma de 'perda de controle'.",
        "Os LAI eliminam todos os possíveis efeitos extrapiramidais e metabólicos, dispensando acompanhamento psiquiátrico regular.",
        "Cabe ao psicólogo decidir unilateralmente pela troca da via oral para injetável sempre que o paciente esquecer duas doses."
      ],
      correctIndex: 1,
      explanation: "Estudos de mundo real e metanálises (Tiihonen et al.; Kishimoto et al.) demonstram que formulações de ação prolongada (LAI) reduzem significativamente taxas de recaída, hospitalização e conflitos familiares sobre 'vigiar se tomou o remédio'. O trabalho psicológico focado em autonomia, psicoeducação e decisão compartilhada combate o estigma e favorece adesão sustentável."
    },
    {
      id: "neu-problema-psicofarmacos-e24",
      difficulty: "dificil",
      question: "Um paciente com esquizofrenia refratária, estável há dois anos com clozapina e fumante de dois maços de cigarro por dia, decide parar de fumar abruptamente com apoio da psicoterapia comportamental. Qual interação farmacocinética crítica exige aviso imediato ao psiquiatra?",
      options: [
        "Parar de fumar reduz a absorção gástrica da clozapina a zero, precipitando recaída psicótica em menos de 12 horas.",
        "A nicotina bloqueia diretamente receptores D2, não havendo nenhuma alteração hepática ligada à fumaça do cigarro.",
        "A cessação do tabagismo só altera níveis sanguíneos de carbonato de lítio, sem efeito sobre antipsicóticos atípicos.",
        "Hidrocarbonetos da fumaça do tabaco induzem a enzima CYP1A2; parar de fumar abruptamente desinduz a enzima e pode elevar a clozapina a níveis tóxicos."
      ],
      correctIndex: 3,
      explanation: "Os hidrocarbonetos aromáticos policíclicos da fumaça do cigarro (e não a nicotina em si) são potentes indutores da enzima hepática CYP1A2, principal via de metabolização de clozapina e olanzapina (Stahl, 2021; Cordioli et al., 2015). Quando o paciente interrompe o tabagismo abruptamente, a queda da indução enzimática pode elevar drasticamente os níveis plasmáticos da clozapina (risco de sedação severa, hipotensão e convulsões), exigindo ajuste médico precoce."
    },
    {
      id: "neu-problema-psicofarmacos-e25",
      difficulty: "dificil",
      question: "Uma paciente com Transtorno Afetivo Bipolar grave descobre estar grávida de cinco semanas e, assustada, conta na sessão que pretende suspender imediatamente todos os psicofármacos no mesmo dia sem avisar o médico. Qual conduta psicológica protege melhor mãe e bebê?",
      options: [
        "Apoiar a suspensão imediata no consultório psicológico, pois nenhum psicofármaco pode ser avaliado em gestantes sob nenhuma hipótese.",
        "Garantir à paciente que nenhum estabilizador de humor (incluindo ácido valproico) oferece qualquer risco gestacional, mantendo tudo sem consulta médica.",
        "Acolher a angústia, explicar que tanto a exposição medicamentosa (ex.: alto risco teratogênico do valproato) quanto a recaída grave oferecem riscos, e articular avaliação psiquiátrica/obstétrica urgente.",
        "Adiar a conversa sobre a gestação e a medicação por dois meses para evitar estresse emocional durante o primeiro trimestre."
      ],
      correctIndex: 2,
      explanation: "Na psiquiatria perinatal (Cohen et al.; Stahl, 2021), a decisão nunca é 'risco vs. zero risco', mas ponderação médica individualizada de risco-benefício: enquanto fármacos como o ácido valproico têm elevado risco teratogênico/neurodesenvolvimental e exigem manejo médico imediato, a interrupção abrupta no TAB eleva drasticamente o risco de recaída grave e psicose pós-parto. A articulação rápida com psiquiatra e obstetra é vital."
    },
    {
      id: "neu-problema-psicofarmacos-e26",
      difficulty: "dificil",
      question: "Em uma noite de forte angústia, um paciente envia mensagem ao psicólogo perguntando: 'Posso tomar um comprimido extra do meu calmante agora ou suspender o antidepressivo amanhã?'. Qual resposta alinha-se rigorosamente à Lei nº 12.842/2013 e ao Código de Ética (CFP nº 10/2005)?",
      options: [
        "Acolher o sofrimento, esclarecer que não compete ao psicólogo autorizar doses extras ou suspensões, orientar contato imediato com o prescritor ou serviço de urgência e acionar plano de segurança se houver risco.",
        "Autorizar pontualmente meio comprimido adicional apenas naquela noite para aliviar a angústia, registrando no prontuário como medida emergencial excepcional.",
        "Orientar a suspensão do antidepressivo no dia seguinte para testar se o mal-estar melhora antes da próxima consulta médica.",
        "Ignorar completamente a mensagem até a sessão da semana seguinte para preservar limites rígidos de enquadre mesmo diante de possível crise."
      ],
      correctIndex: 0,
      explanation: "Pela Lei do Ato Médico (Lei nº 12.842/2013) e pelo Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005), o psicólogo nunca prescreve, ajusta dose extra nem orienta suspensão de fármacos — mesmo em situações de crise. A conduta ética une acolhimento, validação do limite legal, encaminhamento rápido ao prescritor ou pronto-atendimento/CAPS e ativação do plano de segurança se houver risco."
    }
  ]);
})();
