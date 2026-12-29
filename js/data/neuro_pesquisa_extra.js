(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  var q = (window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {});

  q["neu-teoria-psicofarmacologia"] = [
    {
      id: "neu-pf1-01",
      difficulty: "facil",
      question: "À luz da Lei nº 12.842/2013 (Lei do Ato Médico) e do Código de Ética, qual é o papel do psicólogo brasileiro frente aos psicofármacos?",
      options: [
        "Prescrever antidepressivos de primeira linha em quadros leves mediante pós-graduação específica.",
        "Reduzir ou suspender gradualmente a dose do fármaco conforme o avanço observado na psicoterapia.",
        "Não prescrever nem alterar medicações, atuando em psicoeducação e diálogo interdisciplinar.",
        "Recomendar trocas entre fármacos da mesma classe quando surgirem efeitos colaterais transitórios."
      ],
      correctIndex: 2,
      explanation: "Pela Lei nº 12.842/2013 e pelo Código de Ética (CFP nº 10/2005), prescrição, ajuste e suspensão medicamentosa são atos privativos do médico. O psicólogo estuda psicofarmacologia para psicoeducação e cuidado em rede."
    },
    {
      id: "neu-pf1-02",
      difficulty: "facil",
      question: "Em uma sinapse química típica do sistema nervoso central, qual sequência descreve corretamente a transmissão do sinal neural?",
      options: [
        "Impulso pré-sináptico abre canais de cálcio, libera neurotransmissores e ativa receptores.",
        "Corrente elétrica atravessa junções comunicantes diretas dispensando vesículas e receptores.",
        "Receptores pós-sinápticos sintetizam o neurotransmissor e o enviam de volta ao corpo celular.",
        "Transportadores pré-sinápticos injetam o fármaco diretamente no núcleo antes da despolarização."
      ],
      correctIndex: 0,
      explanation: "Segundo Stahl (2021), na sinapse química o potencial de ação promove influxo de cálcio, exocitose vesicular na fenda e ligação a receptores pós-sinápticos. A passagem elétrica direta por junções descreve sinapses elétricas."
    },
    {
      id: "neu-pf1-03",
      difficulty: "facil",
      question: "Qual par reúne, respectivamente, o principal neurotransmissor inibitório e o principal neurotransmissor excitatório do sistema nervoso central?",
      options: [
        "Dopamina (vias fronto-estriatais) e acetilcolina (vias corticais colinérgicas).",
        "Serotonina (núcleos da rafe) e noradrenalina (locus coeruleus no tronco cerebral).",
        "Histamina (núcleo tuberomamilar) e glicina (interneurônios da medula espinal).",
        "GABA (ácido gama-aminobutírico) e glutamato (aminoácido excitatório cortical)."
      ],
      correctIndex: 3,
      explanation: "O GABA é o principal neurotransmissor inibitório cerebral, reduzindo a excitabilidade neuronal, enquanto o glutamato é o principal excitatório, central na plasticidade sináptica (Stahl, 2021). As monoaminas são moduladoras."
    },
    {
      id: "neu-pf1-04",
      difficulty: "facil",
      question: "Como a psicofarmacologia básica diferencia farmacocinética de farmacodinâmica na ação dos psicofármacos?",
      options: [
        "Farmacocinética avalia a ligação do fármaco aos receptores; farmacodinâmica, a excreção renal.",
        "Farmacocinética estuda o percurso no corpo (ADME); farmacodinâmica, a ação em alvos neurais.",
        "Farmacocinética mede a eficácia clínica em ensaios; farmacodinâmica mede efeitos colaterais.",
        "Farmacocinética refere-se apenas a fármacos orais; farmacodinâmica, a medicações injetáveis."
      ],
      correctIndex: 1,
      explanation: "A farmacocinética descreve o que o organismo faz com o fármaco — absorção, distribuição, metabolismo e excreção (ADME) — e a farmacodinâmica descreve o que o fármaco faz nos receptores e circuitos (Stahl, 2021)."
    },
    {
      id: "neu-pf1-05",
      difficulty: "facil",
      question: "Qual mecanismo primário caracteriza os Inibidores Seletivos da Recaptação de Serotonina (ISRS), como fluoxetina, sertralina e escitalopram?",
      options: [
        "Bloqueiam o transportador de serotonina (SERT), elevando a disponibilidade sináptica de 5-HT.",
        "Inibem irreversivelmente a enzima monoaminoxidase (MAO) nas mitocôndrias dos terminais neurais.",
        "Atuam como moduladores alostéricos positivos nos canais de cloreto acoplados ao receptor GABA-A.",
        "Bloqueiam simultaneamente transportadores de dopamina (DAT) e receptores pós-sinápticos D2."
      ],
      correctIndex: 0,
      explanation: "Os ISRS inibem seletivamente a bomba de recaptação SERT no terminal pré-sináptico, elevando a serotonina na fenda (Stahl, 2021). Já a inibição enzimática da MAO caracteriza os IMAO, classe distinta e menos seletiva."
    },
    {
      id: "neu-pf1-06",
      difficulty: "facil",
      question: "Em farmacodinâmica, o que distingue um antagonista de receptor de um agonista total?",
      options: [
        "O antagonista possui atividade intrínseca máxima e amplifica o disparo elétrico pós-sináptico.",
        "O antagonista inibe enzimas hepáticas do citocromo P450 sem interagir com receptores cerebrais.",
        "O antagonista liga-se ao receptor sem ativá-lo, bloqueando a ação do neurotransmissor endógeno.",
        "O antagonista estimula o receptor em intensidade moderada quando falta neurotransmissor na fenda."
      ],
      correctIndex: 2,
      explanation: "Um antagonista tem afinidade pelo receptor, mas atividade intrínseca nula, bloqueando o acesso do agonista endógeno (Stahl, 2021). Já a ativação moderada na ausência de agonista pleno define o agonista parcial."
    },
    {
      id: "neu-pf1-07",
      difficulty: "facil",
      question: "Qual psicofármaco permanece como padrão-ouro clássico entre os estabilizadores de humor no Transtorno Afetivo Bipolar, com efeito antissuicida comprovado?",
      options: [
        "Clonazepam em uso contínuo, por modular receptores inibitórios GABA-A em circuitos límbicos.",
        "Carbonato de lítio, eficaz na profilaxia bipolar sob rigorosa monitorização sérica médica.",
        "Metilfenidato de liberação prolongada, por estabilizar dopamina em redes fronto-estriatais.",
        "Fluoxetina em monoterapia contínua, por prevenir diretamente episódios de mania aguda grave."
      ],
      correctIndex: 1,
      explanation: "Validado desde John Cade e Mogens Schou, o carbonato de lítio é referência de primeira linha no TAB, com propriedades neuroprotetoras e antissuicidas (Stahl, 2021). ISRS em monoterapia pode até desencadear virada maníaca."
    },
    {
      id: "neu-pf1-08",
      difficulty: "facil",
      question: "Qual classe de psicofármacos potencializa a ação inibitória do GABA nos receptores GABA-A e produz alívio ansiolítico rápido, porém com risco de tolerância?",
      options: [
        "Antidepressivos IRSN, como venlafaxina e duloxetina, por bloquearem os transportadores SERT e NET.",
        "Antipsicóticos de primeira geração, como haloperidol, por antagonizarem receptores D2 estriatais.",
        "Estabilizadores anticonvulsivantes, como lamotrigina, por bloquearem canais de sódio dependentes.",
        "Benzodiazepínicos, como clonazepam e alprazolam, usados por médicos em manejo agudo restrito."
      ],
      correctIndex: 3,
      explanation: "Os benzodiazepínicos potencializam a abertura de canais de cloreto em receptores GABA-A (Stahl, 2021), gerando efeito ansiolítico rápido; contudo, o uso prolongado associa-se a tolerância, dependência e prejuízo cognitivo."
    },
    {
      id: "neu-pf1-09",
      difficulty: "medio",
      question: "No espectro farmacodinâmico descrito por Stephen Stahl (2021), como atua um agonista parcial em comparação a um agonista total ou antagonista?",
      options: [
        "Liga-se de forma irreversível ao sítio alostérico e impede definitivamente a abertura do canal.",
        "Ativa o receptor com menor eficácia intrínseca, estimulando na escassez e atenuando no excesso.",
        "Atua apenas no sistema nervoso periférico por não conseguir atravessar a barreira hematoencefálica.",
        "Inibe exclusivamente a síntese pré-sináptica do neurotransmissor sem ocupar o receptor pós-sináptico."
      ],
      correctIndex: 1,
      explanation: "Agonistas parciais (como o aripiprazol em receptores D2) funcionam como estabilizadores funcionais: oferecem estímulo moderado onde há déficit e reduzem hiperativação onde há excesso do agonista pleno (Stahl, 2021)."
    },
    {
      id: "neu-pf1-10",
      difficulty: "medio",
      question: "Por que os antidepressivos tricíclicos (como amitriptilina e imipramina), apesar de eficazes, produzem mais efeitos colaterais e risco em superdosagem que os ISRS?",
      options: [
        "Porque não inibem transportadores monoaminérgicos e atuam apenas bloqueando receptores glutamatérgicos.",
        "Porque apresentam meia-vida de poucos minutos e exigem administração parenteral hospitalar contínua.",
        "Porque estimulam intensamente receptores D2 mesolímbicos, desencadeando sintomas psicóticos agudos.",
        "Porque bloqueiam também receptores muscarínicos M1, histamínicos H1, alfa-1 e canais de sódio."
      ],
      correctIndex: 3,
      explanation: "A baixa seletividade dos tricíclicos (Stahl, 2021) explica boca seca e constipação (M1), sedação e ganho ponderal (H1), hipotensão ortostática (α1) e cardiotoxicidade em overdose (canais de sódio), ao contrário dos ISRS."
    },
    {
      id: "neu-pf1-11",
      difficulty: "medio",
      question: "Qual perfil farmacológico diferencia a bupropiona dos ISRS clássicos no tratamento médico da depressão e da cessação do tabagismo?",
      options: [
        "Inibe principalmente a recaptação de noradrenalina e dopamina (IRND), sem ação relevante no SERT.",
        "Inibe de modo irreversível a monoaminoxidase A e B, exigindo restrição alimentar de tiramina.",
        "Atua como antagonista potente de receptores 5-HT2A e D2, com sedação marcada por bloqueio H1.",
        "Potencializa receptores GABA-A e inibe receptores NMDA, gerando efeito ansiolítico imediato."
      ],
      correctIndex: 0,
      explanation: "Como IRND (inibidor de NET e DAT) sem bloqueio serotoninérgico direto, a bupropiona associa-se a menor risco de disfunção sexual e sedação que os ISRS (Stahl, 2021; Cordioli et al., 2015), mas reduz limiar convulsivo."
    },
    {
      id: "neu-pf1-12",
      difficulty: "medio",
      question: "Qual característica farmacodinâmica distingue os antidepressivos IRSN (como venlafaxina e duloxetina) dos ISRS?",
      options: [
        "Os IRSN bloqueiam exclusivamente receptores alfa-2 pré-sinápticos sem inibir transportadores SERT.",
        "Os IRSN atuam como agonistas parciais de dopamina D2 indicados como primeira linha em esquizofrenia.",
        "Os IRSN inibem a recaptação de serotonina (SERT) e noradrenalina (NET) em doses terapêuticas.",
        "Os IRSN dispensam período de latência terapêutica, produzindo remissão plena em 48 horas de uso."
      ],
      correctIndex: 2,
      explanation: "Os IRSN combinam bloqueio de SERT e NET (Stahl, 2021), ampliando sua indicação médica inclusive em certas dores crônicas neuropáticas; contudo, assim como os ISRS, exigem latência clínica de 2 a 4 semanas."
    },
    {
      id: "neu-pf1-13",
      difficulty: "medio",
      question: "Qual complicação clássica está associada aos inibidores irreversíveis da monoaminoxidase (IMAO), como a tranilcipromina, diante da ingestão de alimentos ricos em tiramina?",
      options: [
        "Hipoglicemia severa aguda causada por bloqueio direto da secreção pancreática de insulina.",
        "Agranulocitose hematológica imediata semelhante ao risco monitorado com a clozapina.",
        "Síndrome extrapiramidal rígida por bloqueio súbito dos receptores D2 na via nigroestriatal.",
        "Crise hipertensiva aguda ('reação do queijo') por acúmulo de aminas e descarga noradrenérgica."
      ],
      correctIndex: 3,
      explanation: "Ao inibir a MAO intestinal e simpática, os IMAO clássicos impedem a degradação da tiramina (queijos curados, embutidos, vinhos), desencadeando liberação maciça de noradrenalina e pico hipertensivo grave (Stahl, 2021)."
    },
    {
      id: "neu-pf1-14",
      difficulty: "medio",
      question: "Entre os anticonvulsivantes usados como estabilizadores de humor no Transtorno Bipolar, como se diferenciam classicamente o ácido valproico e a lamotrigina?",
      options: [
        "O valproato destaca-se na mania e quadros mistos; a lamotrigina, na prevenção da depressão bipolar.",
        "A lamotrigina é primeira escolha para sedação rápida na mania aguda em dose máxima inicial.",
        "O valproato restringe-se à depressão unipolar leve e é contraindicado em episódios maníacos.",
        "Ambos bloqueiam seletivamente o transportador SERT, atuando como variantes estruturais dos ISRS."
      ],
      correctIndex: 0,
      explanation: "Segundo Stahl (2021) e Cordioli et al. (2015), o valproato tem forte eficácia antimaníaca, enquanto a lamotrigina destaca-se na manutenção e depressão bipolar (exigindo titulação lenta pelo risco de rash grave)."
    },
    {
      id: "neu-pf1-15",
      difficulty: "medio",
      question: "O que diferencia classicamente os antipsicóticos de 2ª geração (atípicos) dos antipsicóticos de 1ª geração (típicos)?",
      options: [
        "Os atípicos não interagem com receptores dopaminérgicos em nenhuma via do sistema nervoso central.",
        "Os típicos reduzem sintomas negativos por estimular a via mesocortical, enquanto atípicos a bloqueiam.",
        "Os atípicos associam modulação D2 a antagonismo 5-HT2A (ou agonismo parcial), com menos SEP.",
        "Os atípicos são isentos de efeitos metabólicos, dispensando monitoramento de peso, glicemia e lipídios."
      ],
      correctIndex: 2,
      explanation: "Antipsicóticos típicos (ex.: haloperidol) exercem forte antagonismo D2 amplo, gerando mais sintomas extrapiramidais (SEP). Os atípicos combinam bloqueio 5-HT2A/D2 ou agonismo parcial D2, porém vários elevam risco metabólico."
    },
    {
      id: "neu-pf1-16",
      difficulty: "medio",
      question: "Qual mecanismo farmacológico fundamenta a ação dos psicoestimulantes prescritos para o TDAH, como metilfenidato e lisdexanfetamina?",
      options: [
        "Antagonismo pós-sináptico D2 no córtex pré-frontal, reduzindo a hiperatividade dopaminérgica basal.",
        "Aumento da sinalização de dopamina e noradrenalina pré-frontal via bloqueio DAT/NET e liberação.",
        "Modulação alostérica positiva de receptores GABA-A, promovendo contenção inibitória cortical global.",
        "Inibição da acetilcolinesterase hipocampal, ampliando exclusivamente a consolidação de longo prazo."
      ],
      correctIndex: 1,
      explanation: "No TDAH, metilfenidato (bloqueador DAT/NET) e anfetaminas como a lisdexanfetamina (que também aumenta liberação vesicular) otimizam a sinalização catecolaminérgica nas redes executivas fronto-estriatais (Stahl, 2021)."
    },
    {
      id: "neu-pf1-17",
      difficulty: "dificil",
      question: "No modelo das quatro vias dopaminérgicas de Stephen Stahl (2021), o bloqueio excessivo de receptores D2 na via nigroestriatal e na via tuberoinfundibular produz, respectivamente:",
      options: [
        "Sintomas motores extrapiramidais (parkinsonismo, distonia, acatisia) e hiperprolactinemia.",
        "Redução dos sintomas psicóticos positivos (delírios) e piora cognitiva dos sintomas negativos.",
        "Ativação comportamental hipomaníaca e elevação aguda da pressão arterial por acúmulo de aminas.",
        "Sedação histamínica intensa acompanhada de ganho ponderal e resistência insulínica metabólica."
      ],
      correctIndex: 0,
      explanation: "Stahl (2021) mapeia as 4 vias: bloqueio D2 mesolímbico reduz sintomas positivos; mesocortical pode agravar sintomas negativos; nigroestriatal causa efeitos extrapiramidais; tuberoinfundibular desinibe prolactina."
    },
    {
      id: "neu-pf1-18",
      difficulty: "dificil",
      question: "Por que a diferença de meia-vida de eliminação entre fluoxetina (com norfluoxetina) e paroxetina ou venlafaxina tem grande impacto clínico?",
      options: [
        "Porque fármacos de meia-vida muito longa atingem resposta antidepressiva plena nas primeiras 24 horas.",
        "Porque apenas agentes de meia-vida curta conseguem cruzar a barreira hematoencefálica com eficácia.",
        "Porque define tempo até steady-state, duração de interações na troca e risco na descontinuação.",
        "Porque determina o número de subtipos de receptores serotoninérgicos ativados na membrana celular."
      ],
      correctIndex: 2,
      explanation: "Agentes de meia-vida curta (venlafaxina, paroxetina) caem bruscamente no plasma se esquecidos ou suspensos, elevando sintomas de descontinuação (Horowitz & Taylor, 2019); a fluoxetina permanece semanas, exigindo washout em certas trocas."
    },
    {
      id: "neu-pf1-19",
      difficulty: "dificil",
      question: "Qual processo farmacocinético hepático explica por que um psicofármaco pode elevar a níveis tóxicos ou reduzir drasticamente o nível sanguíneo de outra medicação concomitante?",
      options: [
        "Dessensibilização lenta de autorreceptores somatodendríticos 5-HT1A nos núcleos da rafe.",
        "Inibição ou indução enzimática das isoenzimas do sistema hepático citocromo P450 (CYP450).",
        "Potenciação sináptica de longo prazo (LTP) dependente de receptores NMDA no hipocampo.",
        "Antagonismo competitivo direto sobre bombas de sódio e potássio na barreira hematoencefálica."
      ],
      correctIndex: 1,
      explanation: "Muitos psicofármacos inibem (ex.: fluoxetina/paroxetina sobre CYP2D6) ou induzem (ex.: carbamazepina sobre CYP3A4) enzimas do CYP450, alterando o metabolismo de fármacos associados (Stahl, 2021). Já 5-HT1A é farmacodinâmica."
    },
    {
      id: "neu-pf1-20",
      difficulty: "dificil",
      question: "Por que benzodiazepínicos são classificados como moduladores alostéricos positivos do receptor GABA-A, e não como agonistas diretos do sítio do GABA?",
      options: [
        "Porque bloqueiam o influxo de íons cloreto quando a concentração sináptica de GABA está reduzida.",
        "Porque abrem diretamente o canal de cloreto mesmo sem GABA, igualando a letalidade dos barbitúricos.",
        "Porque atuam exclusivamente em receptores metabotrópicos GABA-B acoplados à proteína G inibitória.",
        "Porque ligam-se a um sítio distinto (alostérico) e amplificam o canal apenas na presença de GABA."
      ],
      correctIndex: 3,
      explanation: "A modulação alostérica positiva depende do GABA endógeno (efeito teto relativo), conferindo menor letalidade respiratória isolada que barbitúricos — embora a combinação com álcool ou opioides seja potencialmente fatal (Stahl, 2021)."
    },
    {
      id: "neu-pf1-21",
      difficulty: "dificil",
      question: "Qual perfil farmacodinâmico distingue o antipsicótico atípico aripiprazol dos antagonistas dopaminérgicos D2 tradicionais?",
      options: [
        "Antagonismo irreversível de transportadores de serotonina associado a bloqueio histamínico máximo.",
        "Inibição seletiva de canais de cálcio voltagem-dependentes sem afinidade por vias dopaminérgicas.",
        "Agonismo parcial em receptores D2 (e 5-HT1A) combinado a antagonismo de receptores 5-HT2A.",
        "Potencialização direta de receptores NMDA glutamatérgicos com bloqueio exclusivo de receptores M1."
      ],
      correctIndex: 2,
      explanation: "Como agonista parcial D2, o aripiprazol reduz hiperatividade mesolímbica sem promover o bloqueio total de antagonistas puros, o que tipicamente reduz hiperprolactinemia e sedação, embora possa causar acatisia (Stahl, 2021)."
    },
    {
      id: "neu-pf1-22",
      difficulty: "dificil",
      question: "Sobre o papel clínico da clozapina na psiquiatria baseada em evidências, qual afirmação apresenta rigor técnico?",
      options: [
        "É recomendada como antipsicótico de primeira linha em episódios psicóticos iniciais sem refratariedade.",
        "Apresenta perfil metabólico neutro e dispensa exames laboratoriais regulares após o primeiro trimestre.",
        "Atua como agonista dopaminérgico puro contraindicado em pacientes com risco suicida na esquizofrenia.",
        "Tem eficácia superior na esquizofrenia refratária e risco suicida, exigindo hemograma rigoroso."
      ],
      correctIndex: 3,
      explanation: "A clozapina é padrão-ouro na esquizofrenia resistente ao tratamento e reduz risco suicida nesse quadro (Stahl, 2021), mas é reservada e monitorada com hemogramas periódicos pelo risco de agranulocitose, além de riscos metabólicos."
    },
    {
      id: "neu-pf1-23",
      difficulty: "dificil",
      question: "Como o modelo neurobiológico de Stephen Stahl (2021) explica a latência terapêutica de 2 a 4 semanas nos ISRS, apesar do bloqueio imediato do SERT?",
      options: [
        "A elevação inicial dessensibiliza autorreceptores 5-HT1A e ativa cascatas gênicas como o BDNF.",
        "A absorção gastrointestinal do ISRS leva duas semanas para atingir níveis plasmáticos estáveis.",
        "O transportador SERT só é bloqueado após o fígado esgotar reservas das enzimas do citocromo P450.",
        "Os ISRS só conseguem cruzar a barreira hematoencefálica após a queda de cortisol na terceira semana."
      ],
      correctIndex: 0,
      explanation: "A latência terapêutica refutou a simplificação de 'falta de serotonina': o bloqueio contínuo do SERT promove dessensibilização de autorreceptores 5-HT1A, sinalização CREB e expressão de BDNF, induzindo neuroplasticidade (Stahl, 2021)."
    },
    {
      id: "neu-pf1-24",
      difficulty: "dificil",
      question: "Qual propriedade farmacocinética diferencia a lisdexanfetamina do metilfenidato de liberação imediata no tratamento médico do TDAH?",
      options: [
        "É um antagonista alfa-2 não estimulante que não modifica a transmissão dopaminérgica no estriado.",
        "É um pró-fármaco ligado à L-lisina convertido gradualmente no sangue em dextroanfetamina.",
        "Apresenta absorção instantânea com pico plasmático mais abrupto e duração inferior a três horas.",
        "Atua exclusivamente por bloqueio de canais de cloreto GABA-A, sem ação sobre transportadores DAT."
      ],
      correctIndex: 1,
      explanation: "A lisdexanfetamina é um pró-fármaco inativo cuja hidrólise enzimática nas hemácias libera dextroanfetamina de maneira gradual e sustentada ao longo do dia, suavizando picos abruptos em relação a formulações imediatas (Stahl, 2021)."
    }
  ];

  q["neu-problema-psicofarmacos"] = [
    {
      id: "neu-pf2-01",
      difficulty: "facil",
      question: "Um paciente inicia sertralina prescrita pelo psiquiatra e, após cinco dias, diz na terapia que vai parar porque 'não fez efeito'. Qual conduta psicológica é adequada?",
      options: [
        "Orientar o paciente a dobrar a dose por três dias para testar se a resposta clínica acelera.",
        "Psicoeducar sobre a latência de 2 a 4 semanas e incentivá-lo a falar com o médico antes de mudar.",
        "Apoiar a suspensão imediata, pois a ausência de melhora em cinco dias indica falha do fármaco.",
        "Sugerir que troque a sertralina por um ansiolítico de efeito rápido até a próxima consulta."
      ],
      correctIndex: 1,
      explanation: "Respeitando a Lei nº 12.842/2013, o psicólogo não altera nem suspende medicações; acolhe a frustração, explica a latência terapêutica dos ISRS (Stahl, 2021) e incentiva comunicação direta com o psiquiatra."
    },
    {
      id: "neu-pf2-02",
      difficulty: "facil",
      question: "Por que a interrupção abrupta de um antidepressivo sem orientação médica deve ser fortemente desaconselhada, mesmo após melhora dos sintomas?",
      options: [
        "Porque antidepressivos serotoninérgicos produzem dependência química com fissura igual a opioides.",
        "Porque o organismo perde definitivamente a capacidade de responder a qualquer fármaco no futuro.",
        "Porque a psicoterapia perde sua eficácia clínica sempre que o paciente reduz a dose do remédio.",
        "Porque pode desencadear síndrome de descontinuação e elevar substancialmente o risco de recaída."
      ],
      correctIndex: 3,
      explanation: "Suspender subitamente antidepressivos (sobretudo de meia-vida curta) gera sintomas de descontinuação e aumenta a vulnerabilidade à recaída (Horowitz & Taylor, 2019). O desmame gradual compete sempre ao médico."
    },
    {
      id: "neu-pf2-03",
      difficulty: "facil",
      question: "Qual efeito colateral altamente prevalente dos ISRS e IRSN costuma ser omitido por constrangimento pelo paciente e é causa frequente de abandono silencioso?",
      options: [
        "Disfunção sexual, incluindo queda de libido, retardo orgásmico ou dificuldade de excitação.",
        "Discinesia tardia orofacial irreversível nos primeiros dez dias de uso em doses habituais.",
        "Crise hipertensiva grave após consumo rotineiro de laticínios frescos ou carboidratos simples.",
        "Agranulocitose febril aguda exigindo monitoramento hematológico semanal obrigatório no início."
      ],
      correctIndex: 0,
      explanation: "A disfunção sexual induzida por antidepressivos serotoninérgicos é frequente e subnotificada (Stahl, 2021); criar espaço seguro para relatá-la permite que o paciente discuta alternativas com o psiquiatra. Agranulocitose remete à clozapina."
    },
    {
      id: "neu-pf2-04",
      difficulty: "facil",
      question: "Segundo metanálises de referência (como Cuijpers et al., 2014/2020), qual é o consenso em transtornos moderados a graves como depressão maior grave e TOC?",
      options: [
        "A psicoterapia interfere na absorção do fármaco e deve iniciar apenas após a alta psiquiátrica.",
        "A farmacoterapia isolada dispensa psicoterapia por prevenir igualmente recaídas após a retirada.",
        "O tratamento combinado oferece maior remissão e proteção duradoura contra recaídas clínicas.",
        "Apenas quadros leves respondem à combinação, enquanto quadros graves exigem monoterapia simples."
      ],
      correctIndex: 2,
      explanation: "Cuijpers et al. (2014; 2020) demonstram superioridade do tratamento combinado em quadros moderados a graves: o fármaco auxilia no alívio sintomático, enquanto a psicoterapia constrói habilidades protetoras contra recaídas."
    },
    {
      id: "neu-pf2-05",
      difficulty: "facil",
      question: "Quando o psicólogo avalia necessário contatar o psiquiatra de um paciente para articular o cuidado, qual exigência ética deve ser respeitada?",
      options: [
        "Remeter o prontuário psicológico integral por e-mail sem avisar o paciente para dar celeridade.",
        "Solicitar ao psiquiatra a prescrição de um fármaco específico escolhido pelo psicólogo na sessão.",
        "Discutir o histórico íntimo completo do caso em aplicativo público com outros colegas de clínica.",
        "Obter consentimento informado do paciente e compartilhar só dados clinicamente pertinentes."
      ],
      correctIndex: 3,
      explanation: "Pelo Código de Ética (Resolução CFP nº 10/2005), o diálogo interdisciplinar requer autorização do paciente (salvo exceções de risco grave iminente) e estrito limite ao mínimo necessário, preservando o sigilo."
    },
    {
      id: "neu-pf2-06",
      difficulty: "facil",
      question: "Um paciente diz em sessão: 'Se eu tomar o remédio que o médico receitou, sou fraco e vou perder minha essência'. Como o psicólogo deve conduzir esse momento?",
      options: [
        "Validar que psicofármacos apagam a identidade e recomendar evitar o retorno ao médico assistente.",
        "Explorar crenças e medos com empatia, oferecendo psicoeducação realista sem coagir nem prescrever.",
        "Condicionar a continuidade da psicoterapia à comprovação semanal da ingestão diária do remédio.",
        "Encerrar o assunto imediatamente afirmando que temas sobre medicação fogem ao escopo da sessão."
      ],
      correctIndex: 1,
      explanation: "A OMS (2003) destaca crenças estigmatizantes como barreiras centrais à adesão. Investigar temores com empatia e apoiar o paciente a levar dúvidas ao psiquiatra fortalece autonomia e decisão compartilhada."
    },
    {
      id: "neu-pf2-07",
      difficulty: "facil",
      question: "Qual grupo de psicofármacos demanda atenção especial da equipe interdisciplinar quanto a ganho de peso, dislipidemia e resistência insulínica?",
      options: [
        "Psicoestimulantes de ação curta no TDAH, como o metilfenidato de liberação imediata.",
        "Inibidores da acetilcolinesterase utilizados no manejo sintomático da doença de Alzheimer.",
        "Vários antipsicóticos atípicos (como olanzapina e clozapina) e certos estabilizadores de humor.",
        "Antidepressivos inibidores da recaptação de noradrenalina e dopamina, como a bupropiona."
      ],
      correctIndex: 2,
      explanation: "Antipsicóticos de 2ª geração como olanzapina e clozapina (e em menor grau outros atípicos e valproato) elevam risco metabólico (Stahl, 2021), exigindo monitoramento médico laboratorial e apoio a hábitos saudáveis."
    },
    {
      id: "neu-pf2-08",
      difficulty: "facil",
      question: "Qual conjunto de riscos clínicos associa-se ao uso crônico e pouco supervisionado de benzodiazepínicos, especialmente em pacientes idosos?",
      options: [
        "Tolerância, dependência física, quedas com fraturas, confusão mental e prejuízo de memória.",
        "Acatisia intensa, rigidez parkinsoniana precoce e elevação acentuada de prolactina sérica.",
        "Crise hipertensiva associada à tiramina dietética e síndrome serotoninérgica com clônus.",
        "Melhora sustentada da atenção seletiva acompanhada de proteção contra declínio cognitivo."
      ],
      correctIndex: 0,
      explanation: "O uso prolongado de benzodiazepínicos induz tolerância, dependência e déficits em atenção e memória; em idosos, eleva fortemente o risco de sedação excessiva, delirium e quedas (Stahl, 2021; Cordioli et al., 2015)."
    },
    {
      id: "neu-pf2-09",
      difficulty: "medio",
      question: "Um paciente em início de antipsicótico (ou ISRS) relata angústia insuportável, inquietação interna intensa e urgência de levantar e mexer as pernas. Que efeito deve-se suspeitar?",
      options: [
        "Discinesia tardia crônica, típica apenas após anos de exposição contínua a antagonistas D2.",
        "Agravamento natural do transtorno ansioso de base, manejável apenas com relaxamento breve.",
        "Acatisia, sintoma extrapiramidal aflitivo frequentemente confundido com piora de ansiedade.",
        "Síndrome de descontinuação precoce provocada pela eliminação acelerada do fármaco no plasma."
      ],
      correctIndex: 2,
      explanation: "A acatisia é uma inquietação motora e subjetiva grave que eleva abandono e risco suicida (Stahl, 2021). Reconhecê-la evita psicologizá-la como 'piora da ansiedade' e acelera a reavaliação pelo psiquiatra."
    },
    {
      id: "neu-pf2-10",
      difficulty: "medio",
      question: "Por que a dosagem sanguínea periódica de lítio (litemia) é indispensável no acompanhamento médico de pessoas em uso de carbonato de lítio?",
      options: [
        "Porque o lítio tem janela terapêutica estreita: níveis pouco acima da faixa causam intoxicação.",
        "Porque o lítio sofre indução rápida do citocromo P450 hepático e perde efeito após duas semanas.",
        "Porque a litemia substitui completamente a avaliação clínica dos episódios de mania e depressão.",
        "Porque o lítio precisa ser mantido próximo a zero no plasma para evitar dependência física."
      ],
      correctIndex: 0,
      explanation: "A margem entre concentração terapêutica e tóxica do lítio é estreita; além da litemia, o médico monitora funções renal e tireoidiana (Stahl, 2021). O lítio tem excreção renal e não depende do CYP450 hepático."
    },
    {
      id: "neu-pf2-11",
      difficulty: "medio",
      question: "Qual sintoma sensorial característico aparece frequentemente na síndrome de descontinuação de antidepressivos de meia-vida curta (como venlafaxina e paroxetina)?",
      options: [
        "Alucinações visuais complexas persistentes restritas ao período imediatamente após o despertar.",
        "Parestesias breves tipo 'choques elétricos' (brain zaps), associadas a tontura e mal-estar.",
        "Rigidez muscular intensa com febre acima de 40 °C e elevação aguda de creatinoquinase sérica.",
        "Movimentos orofaciais involuntários repetitivos que permanecem meses após a retirada gradual."
      ],
      correctIndex: 1,
      explanation: "Sensações de 'choques' (brain zaps), vertigem, náusea, irritabilidade e sonhos vívidos marcam a síndrome de descontinuação serotoninérgica (Horowitz & Taylor, 2019). Febre com rigidez remete à síndrome neuroléptica maligna."
    },
    {
      id: "neu-pf2-12",
      difficulty: "medio",
      question: "Por que protocolos de exposição em TCC para transtornos de ansiedade alertam sobre o uso pontual ('se necessário') de benzodiazepínicos logo antes das tarefas de exposição?",
      options: [
        "Porque benzodiazepínicos elevam a noradrenalina central e provocam ataques de pânico imediatos.",
        "Porque a legislação brasileira proíbe psicoterapia comportamental em pacientes medicados.",
        "Porque benzodiazepínicos bloqueiam permanentemente o efeito de ISRS associados ao tratamento.",
        "Porque atuam como comportamento de segurança e prejudicam a consolidação da extinção do medo."
      ],
      correctIndex: 3,
      explanation: "Usar benzodiazepínicos como 'muleta' antes da exposição atribui a segurança ao comprimido e gera aprendizado dependente de estado, enfraquecendo a aprendizagem inibitória. Qualquer ajuste cabe sempre ao médico."
    },
    {
      id: "neu-pf2-13",
      difficulty: "medio",
      question: "Na abordagem da OMS (2003) sobre adesão terapêutica, qual diferença prática separa a não adesão não intencional da não adesão intencional?",
      options: [
        "A não intencional decorre de barreiras práticas (esquecimento, custo); a intencional, de crenças.",
        "A não intencional ocorre apenas na esquizofrenia; a intencional restringe-se à depressão leve.",
        "A não intencional envolve sempre superdosagem voluntária; a intencional, erro de receita médica.",
        "A não intencional exige troca imediata do psiquiatra; a intencional exige encerrar a psicoterapia."
      ],
      correctIndex: 0,
      explanation: "Distinguir os dois padrões (OMS, 2003) orienta a atuação psicológica: barreiras práticas pedem organização, lembretes e acesso via SUS; a não adesão intencional exige explorar medos, estigma e efeitos colaterais."
    },
    {
      id: "neu-pf2-14",
      difficulty: "medio",
      question: "Durante psicoterapia de um paciente tratado com antidepressivo em monoterapia para 'depressão', qual conjunto de sinais exige alerta rápido ao psiquiatra por suspeita de virada maníaca?",
      options: [
        "Melhora gradual do sono e retorno estruturado às atividades prazerosas após quatro semanas.",
        "Náusea transitória nos primeiros três dias de uso seguida de estabilização do apetite basal.",
        "Choro pontual durante uma sessão após relato de conflito recente no ambiente de trabalho.",
        "Queda marcada da necessidade de sono, fala acelerada, grandiosidade e impulsividade persistente."
      ],
      correctIndex: 3,
      explanation: "Em pacientes com bipolaridade ainda não diagnosticada, antidepressivos sem estabilizador podem precipitar hipomania, mania ou estados mistos (Stahl, 2021). Detectar precocemente e acionar o médico protege o paciente."
    },
    {
      id: "neu-pf2-15",
      difficulty: "medio",
      question: "Um paciente em uso de mirtazapina ou quetiapina relata sonolência diurna intensa que compromete seu desempenho laboral e a atenção em sessão. Qual conduta psicológica é adequada?",
      options: [
        "Orientá-lo a suspender a medicação nos dias úteis e tomar apenas nas noites de fim de semana.",
        "Acolher o impacto funcional, registrá-lo e orientar retorno ao médico para avaliar ajuste.",
        "Interpretar a sonolência exclusivamente como resistência inconsciente ao processo psicoterápico.",
        "Sugerir aumento expressivo de cafeína e energéticos para compensar o bloqueio histamínico."
      ],
      correctIndex: 1,
      explanation: "Sedação intensa (frequentemente ligada ao antagonismo H1) é efeito farmacológico real que impacta adesão e avaliação cognitiva (Stahl, 2021). Cabe ao médico ajustar horário ou esquema, sem psicologizar o sintoma."
    },
    {
      id: "neu-pf2-16",
      difficulty: "medio",
      question: "Qual critério clínico ajuda médicos e psicólogos a diferenciar síndrome de descontinuação de antidepressivo de uma recaída real do episódio depressivo?",
      options: [
        "A descontinuação surge meses após a retirada; a recaída aparece sempre nas primeiras 24 horas.",
        "A recaída depressiva caracteriza-se por parestesias elétricas que desaparecem com benzodiazepínicos.",
        "A descontinuação surge em dias, inclui sintomas somáticos típicos e cede rápido à reintrodução.",
        "Não existe padrão temporal ou sintomático distinto entre descontinuação aguda e recaída clínica."
      ],
      correctIndex: 2,
      explanation: "Conforme Horowitz e Taylor (2019), a síndrome de descontinuação inicia em 1 a 5 dias após redução/parada com sintomas físicos incomuns na depressão (tontura, parestesias) e alivia rapidamente se o médico reintroduz o fármaco."
    },
    {
      id: "neu-pf2-17",
      difficulty: "dificil",
      question: "Um paciente em uso de carbonato de lítio chega à sessão após gastroenterite com vômitos e desidratação, exibindo tremor grosseiro, fala arrastada, ataxia e confusão. Qual conduta tomar?",
      options: [
        "Aplicar respiração diafragmática para conter a agitação e aguardar a consulta médica do próximo mês.",
        "Orientar o paciente a ingerir dose extra de lítio para compensar as perdas gastrointestinais.",
        "Atribuir a ataxia e a confusão a reação dissociativa aguda sem acionar suporte médico externo.",
        "Reconhecer sinais de intoxicação por lítio e acionar avaliação médica de urgência de imediato."
      ],
      correctIndex: 3,
      explanation: "Desidratação, perda de sódio ou uso de AINEs elevam rapidamente a litemia a níveis tóxicos (Cordioli et al., 2015). Tremor grosseiro, disartria, ataxia e confusão configuram emergência médica imediata."
    },
    {
      id: "neu-pf2-18",
      difficulty: "dificil",
      question: "Na psicoeducação sobre o temor de que 'antidepressivos viciam como calmantes ou drogas', qual distinção farmacológica e clínica é precisa?",
      options: [
        "Antidepressivos nunca geram sintomas na retirada abrupta, ao passo que benzodiazepínicos geram.",
        "Antidepressivos podem causar descontinuação, mas sem fissura, busca compulsiva ou escalada.",
        "Antidepressivos e benzodiazepínicos produzem tolerância e abuso idênticos após duas semanas.",
        "Dependência física e dependência psicológica ocorrem somente com substâncias ilícitas de abuso."
      ],
      correctIndex: 1,
      explanation: "A neuroadaptação que origina a síndrome de descontinuação nos ISRS/IRSN difere estruturalmente do transtorno por uso de substâncias (craving, escalada de dose e perda de controle), risco real no uso crônico de benzodiazepínicos."
    },
    {
      id: "neu-pf2-19",
      difficulty: "dificil",
      question: "Em pacientes expostos por longo prazo a antipsicóticos (sobretudo típicos), qual transtorno extrapiramidal caracteriza-se por movimentos orofaciais involuntários que podem persistir?",
      options: [
        "Distonia cervical aguda transitória, que costuma surgir nas primeiras horas após dose inicial.",
        "Acatisia motora precoce, marcada por inquietação interna intensa nas pernas sem movimentos orais.",
        "Discinesia tardia, ligada à hipersensibilidade crônica de receptores D2 na via nigroestriatal.",
        "Tremor postural fino benigno, observado com frequência no início da estabilização com lítio."
      ],
      correctIndex: 2,
      explanation: "A discinesia tardia decorre da exposição prolongada a antagonistas D2 (regulação positiva/hipersensibilidade estriatal; Stahl, 2021) e manifesta-se por movimentos coreoatetoides orofaciais, exigindo detecção precoce médica."
    },
    {
      id: "neu-pf2-20",
      difficulty: "dificil",
      question: "Qual quadro clínico exige encaminhamento médico emergencial por suspeita de síndrome serotoninérgica em paciente que combinou agentes serotoninérgicos (como IMAO e ISRS)?",
      options: [
        "Agitação, hipertermia, sudorese, taquicardia, hiperreflexia, clônus neuromuscular e rigidez.",
        "Ganho ponderal gradual, aumento de triglicerídeos e sonolência vespertina após seis meses.",
        "Boca seca discreta, constipação intestinal moderada e visão borrada transitória ao ler.",
        "Diminuição leve da libido acompanhada de melhora progressiva do humor e redução de ruminação."
      ],
      correctIndex: 0,
      explanation: "A síndrome serotoninérgica é emergência potencialmente fatal causada por excesso de atividade 5-HT, caracterizada pela tríade alteração mental, hiperatividade autonômica e sinais neuromusculares como clônus (Stahl, 2021)."
    },
    {
      id: "neu-pf2-21",
      difficulty: "dificil",
      question: "Por que a Entrevista Motivacional mostra-se clinicamente eficaz no manejo psicológico de pacientes ambivalentes quanto à adesão ao tratamento psiquiátrico?",
      options: [
        "Porque emprega confrontação diretiva intensa para eliminar rapidamente a negação do diagnóstico.",
        "Porque explora a ambivalência sem julgamento, conectando o cuidado aos valores da pessoa.",
        "Porque permite ao psicólogo propor ajustes temporários de dose até o paciente aceitar o remédio.",
        "Porque substitui o uso de estabilizadores de humor em pacientes durante episódios de mania aguda."
      ],
      correctIndex: 1,
      explanation: "A confrontação costuma reforçar resistência; a Entrevista Motivacional promove decisão compartilhada (OMS, 2003), ajudando o paciente a ponderar prós, contras e objetivos de vida e a dialogar abertamente com o psiquiatra."
    },
    {
      id: "neu-pf2-22",
      difficulty: "dificil",
      question: "Em um paciente com esquizofrenia em uso de clozapina, qual queixa aparentemente comum durante a sessão exige estímulo imediato à avaliação médica urgente?",
      options: [
        "Relato de aumento leve da salivação noturna já acompanhado pelo psiquiatra há vários meses.",
        "Queixa de sonolência moderada na primeira hora após a tomada noturna prescrita do comprimido.",
        "Febre súbita, dor de garganta ou sinais de infecção aguda, pelo risco grave de agranulocitose.",
        "Ganho moderado de peso ao longo de um semestre sem alteração clínica aguda no hemograma."
      ],
      correctIndex: 2,
      explanation: "Embora a clozapina conte com rotina de hemogramas, febre ou faringite podem sinalizar neutropenia grave/agranulocitose (Cordioli et al., 2015), exigindo avaliação médica e contagem imediata de neutrófilos."
    },
    {
      id: "neu-pf2-23",
      difficulty: "dificil",
      question: "No acompanhamento interdisciplinar de adolescentes e jovens adultos que iniciam antidepressivos, qual aspecto de segurança recebe atenção prioritária nas primeiras semanas?",
      options: [
        "Proibição do envolvimento familiar nas consultas para evitar conflitos sobre autonomia jovem.",
        "Suspensão preventiva da psicoterapia nas quatro semanas iniciais até o fármaco atingir efeito.",
        "Realização obrigatória de exames semanais de litemia para detectar intoxicação renal precoce.",
        "Monitoramento próximo de ativação, irritabilidade ou emergência/piora de ideação suicida."
      ],
      correctIndex: 3,
      explanation: "No início do antidepressivo (sobretudo em jovens), a ativação psicomotora pode preceder o alívio da desesperança (Stahl, 2021). O acompanhamento próximo integrando psicólogo, psiquiatra e rede de apoio é vital."
    },
    {
      id: "neu-pf2-24",
      difficulty: "dificil",
      question: "Qual consequência ética e clínica decorre de um psicólogo desqualificar abertamente a prescrição médica diante do paciente ('esse remédio é veneno, pare já')?",
      options: [
        "Violação legal e ética, indução de efeito nocebo e risco de retirada abrupta com descompensação.",
        "Fortalecimento legítimo da autonomia do paciente frente à medicalização excessiva da sociedade.",
        "Cumprimento das diretrizes de prescrição compartilhada regulamentadas pelo Conselho de Psicologia.",
        "Aumento comprovado da eficácia da psicoterapia por eliminação de fatores biológicos interferentes."
      ],
      correctIndex: 0,
      explanation: "Desautorizar unilateralmente a prescrição viola a Lei nº 12.842/2013 e o Código de Ética (CFP), amplifica efeito nocebo e expõe o paciente a descontinuação grave ou crise. Dúvidas técnicas devem ser discutidas em rede."
    }
  ];

  q["pes-teoria-qualitativa"] = [
    {
      id: "pes-qua-01",
      difficulty: "facil",
      question: "Qual é o objetivo epistemológico central da pesquisa qualitativa na Psicologia em contraste com a lógica puramente estatística?",
      options: [
        "Compreender em profundidade significados, experiências vividas e processos em seus contextos.",
        "Estimar parâmetros numéricos populacionais por meio de amostragem probabilística estratificada.",
        "Isolar variáveis em laboratório artificial para comprovar leis causais universais e imutáveis.",
        "Substituir critérios sistemáticos de análise pela impressão livre e intuitiva do pesquisador."
      ],
      correctIndex: 0,
      explanation: "A pesquisa qualitativa (Minayo, 2014; Levitt et al., 2018) visa apreender sentidos, discursos e dinâmicas situadas com rigor metodológico próprio, distinto da generalização estatística de amostras probabilísticas."
    },
    {
      id: "pes-qua-02",
      difficulty: "facil",
      question: "O que define uma entrevista semiestruturada na produção de dados qualitativos em Psicologia?",
      options: [
        "Um questionário fechado com escalas ordinais fixas que impede desvios da ordem das perguntas.",
        "Uma conversa inteiramente livre sem tema prévio, objetivos definidos ou registro sistemático.",
        "Um roteiro flexível de tópicos abertos que aprofunda sentidos trazidos pelo entrevistado.",
        "Um protocolo psicométrico padronizado voltado à comparação normativa de escores individuais."
      ],
      correctIndex: 2,
      explanation: "A entrevista semiestruturada articula foco temático prévio com flexibilidade para perguntas de acompanhamento não indutivas, captando nuances e significados imprevistos da experiência do participante."
    },
    {
      id: "pes-qua-03",
      difficulty: "facil",
      question: "Qual é o diferencial metodológico específico do grupo focal em comparação à entrevista individual em profundidade?",
      options: [
        "Garante privacidade absoluta e é sempre preferível para relatos íntimos altamente estigmatizados.",
        "Capta a interação grupal, fazendo emergir consensos, tensões e negociação coletiva de sentidos.",
        "Elimina a necessidade de moderação ativa, pois o grupo debate sem mediação do pesquisador.",
        "Produz generalização estatística populacional por reunir vários participantes simultaneamente."
      ],
      correctIndex: 1,
      explanation: "No grupo focal, a unidade analítica inclui a própria interação social entre participantes sob moderação; contudo, temas muito íntimos ou risco de conformidade podem exigir entrevistas individuais aprofundadas."
    },
    {
      id: "pes-qua-04",
      difficulty: "facil",
      question: "Na etnografia e na observação participante, qual função metodológica desempenha o diário de campo?",
      options: [
        "Controlar somente a frequência de presença dos participantes para prestação de contas ao CEP.",
        "Substituir integralmente o Termo de Consentimento Livre e Esclarecido em pesquisas comunitárias.",
        "Armazenar apenas contagens quantitativas padronizadas de comportamentos observados por minuto.",
        "Registrar descrições densas do cotidiano, falas, contextos e reflexões críticas do pesquisador."
      ],
      correctIndex: 3,
      explanation: "O diário de campo documenta tanto observações empíricas detalhadas quanto estranhamentos, afetos e decisões analíticas do pesquisador, sustentando a reflexividade e a auditabilidade do estudo qualitativo."
    },
    {
      id: "pes-qua-05",
      difficulty: "facil",
      question: "Segundo a sistematização clássica de Laurence Bardin (1977/2016), quais são os três polos cronológicos da Análise de Conteúdo?",
      options: [
        "Codificação aberta, codificação axial e codificação seletiva com comparação constante de memos.",
        "Familiarização, revisão recursiva de temas reflexivos e redação narrativa sem categorização.",
        "Pré-análise, exploração do material e tratamento dos resultados com inferência interpretativa.",
        "Amostragem probabilística, validação semântica por juízes e análise fatorial confirmatória."
      ],
      correctIndex: 2,
      explanation: "Bardin (1977/2016) estrutura a Análise de Conteúdo em pré-análise (leitura flutuante e corpus), exploração do material (codificação e categorização) e tratamento/inferência. Codificação aberta/axial pertence à Grounded Theory."
    },
    {
      id: "pes-qua-06",
      difficulty: "facil",
      question: "O que significa atingir a 'saturação teórica' (ou saturação de dados) durante a coleta qualitativa?",
      options: [
        "Novas coletas deixam de agregar categorias ou nuances relevantes ao objetivo da investigação.",
        "O pesquisador alcança o número mínimo legal de trinta entrevistas exigido por comitês de ética.",
        "Os participantes passam a repetir literalmente as mesmas frases sem qualquer variação lexical.",
        "A equipe esgota o cronograma previsto no projeto antes de iniciar a transcrição das entrevistas."
      ],
      correctIndex: 0,
      explanation: "Originada na Grounded Theory (Glaser & Strauss, 1967), a saturação teórica orienta o fechamento amostral quando dados adicionais já não expandem propriedades conceituais relevantes para responder ao problema."
    },
    {
      id: "pes-qua-07",
      difficulty: "facil",
      question: "Qual é o significado metodológico da 'reflexividade' na condução e no relato de uma pesquisa qualitativa?",
      options: [
        "Ocultar a filiação teórica do autor no artigo para simular neutralidade objetiva absoluta.",
        "Apresentar recortes literais de entrevistas sem interpretação teórica para evitar interferência.",
        "Calcular índices estatísticos de concordância entre juízes cegados ao referencial do projeto.",
        "Examinar criticamente como pressupostos, valores e lugar social do pesquisador moldam o estudo."
      ],
      correctIndex: 3,
      explanation: "Na pesquisa qualitativa (Braun & Clarke, 2022; Levitt et al., 2018), a subjetividade examinada criticamente é recurso analítico: explicitar posicionamentos e decisões em diários reflexivos fortalece transparência e rigor."
    },
    {
      id: "pes-qua-08",
      difficulty: "facil",
      question: "O que caracteriza o recurso da 'triangulação' como estratégia de qualificação em pesquisas qualitativas?",
      options: [
        "Limitar a amostra propositivamente a exatamente três participantes representativos de cada grupo.",
        "Combinar múltiplas fontes, métodos, investigadores ou teorias para aprofundar a compreensão.",
        "Excluir qualquer entrevista divergente que contradiga as categorias construídas na análise inicial.",
        "Transformar obrigatoriamente todas as categorias qualitativas em médias numéricas comparáveis."
      ],
      correctIndex: 1,
      explanation: "A triangulação (de fontes, técnicas, pesquisadores ou lentes teóricas; Lincoln & Guba, 1985) amplia a densidade interpretativa e a credibilidade ao iluminar o fenômeno por múltiplos ângulos complementares."
    },
    {
      id: "pes-qua-09",
      difficulty: "medio",
      question: "Na Análise Temática Reflexiva de Virginia Braun e Victoria Clarke (2006/2022), como devem ser concebidos os 'temas' em relação aos dados?",
      options: [
        "Como entidades prontas ocultas nas falas que emergem passivamente sob neutralidade total.",
        "Como resumos descritivos literais organizados em torno de cada pergunta do roteiro aplicado.",
        "Como contagens automáticas de frequência lexical das palavras mais repetidas nas transcrições.",
        "Como padrões de significado ativamente construídos pelo pesquisador em engajamento interpretativo."
      ],
      correctIndex: 3,
      explanation: "Braun e Clarke (2006; 2022) criticam tanto a metáfora passiva de que 'temas emergem' quanto confundir temas com meros resumos de tópicos do roteiro: temas são padrões construídos em torno de um conceito organizador central."
    },
    {
      id: "pes-qua-10",
      difficulty: "medio",
      question: "Qual característica metodológica distingue a Teoria Fundamentada nos Dados (Grounded Theory), originada em Glaser e Strauss (1967)?",
      options: [
        "Testar dedutivamente uma hipótese estatística pré-registrada sem modificar o roteiro em campo.",
        "Gerar conceitos e modelos teóricos indutivamente a partir dos dados por comparação constante.",
        "Aplicar escalas fechadas padronizadas para confirmar a estrutura fatorial de teorias clássicas.",
        "Descrever a essência fenomenológica de um único relato dispensando codificação e memorandos."
      ],
      correctIndex: 1,
      explanation: "A Grounded Theory articula coleta e análise simultâneas, codificação (aberta, axial/focalizada e seletiva), comparação constante, amostragem teórica e redação de memos para construir teorias substantivas ancoradas nos dados."
    },
    {
      id: "pes-qua-11",
      difficulty: "medio",
      question: "Na fenomenologia empírica em Psicologia (inspirada em Husserl e sistematizada por autores como Amedeo Giorgi), o que significa praticar a redução fenomenológica (epoché)?",
      options: [
        "Reduzir o tamanho da amostra até que permaneçam apenas casos clinicamente homogêneos.",
        "Converter descrições narrativas extensas em escores ordinais para análise de confiabilidade.",
        "Suspender temporariamente pressupostos naturalizados para apreender a experiência tal como vivida.",
        "Eliminar menções afetivas das transcrições para preservar apenas fatos objetivos cronológicos."
      ],
      correctIndex: 2,
      explanation: "A epoché consiste em colocar 'entre parênteses' julgamentos apressados e categorias explicativas prévias para retornar 'às coisas mesmas', descrevendo a estrutura da experiência vivida a partir do sujeito."
    },
    {
      id: "pes-qua-12",
      difficulty: "medio",
      question: "Na fase de pré-análise da Análise de Conteúdo de Laurence Bardin (1977/2016), qual é a função da 'leitura flutuante'?",
      options: [
        "Realizar contato aberto inicial com o corpus para captar impressões e hipóteses preliminares.",
        "Calcular o índice de concordância kappa entre dois codificadores antes de transcrever os áudios.",
        "Descartar entrevistas extensas que apresentem vocabulário divergente do referencial teórico.",
        "Quantificar automaticamente substantivos frequentes sem ler o contexto das frases completas."
      ],
      correctIndex: 0,
      explanation: "Inspirada na atenção flutuante psicanalítica, a leitura flutuante de Bardin permite imersão aberta nos documentos do corpus para gerar intuições e orientações iniciais que guiam a codificação posterior."
    },
    {
      id: "pes-qua-13",
      difficulty: "medio",
      question: "Por que a pesquisa qualitativa recorre tipicamente à amostragem intencional (propositiva) em vez da amostragem probabilística aleatória?",
      options: [
        "Porque o sorteio aleatório é proibido pela Resolução CNS nº 510/2016 em entrevistas abertas.",
        "Porque busca participantes ricos em informação com vivência direta para aprofundar o fenômeno.",
        "Porque a amostragem intencional garante generalização estatística com margem de erro controlada.",
        "Porque estudos qualitativos não admitem critérios explícitos de inclusão ou exclusão amostral."
      ],
      correctIndex: 1,
      explanation: "Na pesquisa qualitativa, o objetivo não é estimar parâmetros populacionais por sorteio, mas selecionar deliberadamente sujeitos e cenários que ofereçam densidade experiencial relevante à pergunta (Minayo, 2014)."
    },
    {
      id: "pes-qua-14",
      difficulty: "medio",
      question: "Nos critérios de confiabilidade qualitativa de Lincoln e Guba (1985), qual conceito corresponde analogamente à validade externa dos estudos quantitativos?",
      options: [
        "Credibilidade, obtida pela triangulação de fontes e engajamento prolongado no campo de coleta.",
        "Dependabilidade, garantida pela documentação auditável de todas as etapas de análise adotadas.",
        "Confirmabilidade, assegurada pelo registro reflexivo explícito do posicionamento do pesquisador.",
        "Transferibilidade, apoiada em descrição densa do contexto para julgar aplicação a outros cenários."
      ],
      correctIndex: 3,
      explanation: "Lincoln e Guba (1985) propõem quatro critérios: credibilidade (~validade interna), transferibilidade (~validade externa, via descrição densa), dependabilidade (~fidedignidade) e confirmabilidade (reflexividade/auditoria)."
    },
    {
      id: "pes-qua-15",
      difficulty: "medio",
      question: "Qual limitação metodológica o moderador precisa gerenciar atentamente ao conduzir grupos focais em pesquisa psicológica?",
      options: [
        "Conformidade social, monopólio da fala por alguns integrantes e menor privacidade em temas íntimos.",
        "Ausência de interação discursiva entre os participantes, tornando os relatos excessivamente isolados.",
        "Impossibilidade ética de gravar em áudio as discussões mesmo mediante aprovação prévia do CEP.",
        "Necessidade obrigatória de aplicar testes projetivos individuais antes de iniciar o debate grupal."
      ],
      correctIndex: 0,
      explanation: "Embora a dinâmica interativa seja a força do grupo focal, pressões normativas podem silenciar vozes minoritárias ou inibir relatos sensíveis, exigindo manejo hábil do moderador ou opção por entrevistas individuais."
    },
    {
      id: "pes-qua-16",
      difficulty: "medio",
      question: "Na pesquisa etnográfica aplicada à Psicologia Social e Comunitária, o que diferencia a perspectiva 'êmica' da perspectiva 'ética'?",
      options: [
        "Êmica refere-se ao cumprimento das normas do CEP; ética refere-se às emoções vividas no campo.",
        "Êmica restringe-se a medidas numéricas de comportamento; ética, a relatos narrativos subjetivos.",
        "Êmica apreende sentidos a partir do olhar interno do grupo; ética usa categorias do pesquisador.",
        "Êmica substitui a escuta comunitária por manuais diagnósticos; ética dispensa referencial teórico."
      ],
      correctIndex: 2,
      explanation: "Na etnografia, a perspectiva êmica valoriza as categorias e sentidos próprios dos sujeitos estudados, enquanto a ética emprega conceitos analíticos externos; o rigor nasce da articulação respeitosa entre ambas."
    },
    {
      id: "pes-qua-17",
      difficulty: "dificil",
      question: "Qual virada epistemológica caracteriza a Teoria Fundamentada Construtivista de Kathy Charmaz em contraste com a formulação clássica inicial de Barney Glaser?",
      options: [
        "Rejeita o uso de comparação constante e memorandos analíticos em favor de análises estatísticas.",
        "Assume que dados e teorias são co-construídos na interação entre pesquisador, sujeitos e contexto.",
        "Defende que a teoria emerge objetivamente de dados neutros sem influência da biografia do autor.",
        "Substitui a amostragem teórica iterativa por amostras probabilísticas fixadas antes do campo."
      ],
      correctIndex: 1,
      explanation: "Charmaz preserva ferramentas da Grounded Theory (codificação inicial/focalizada, comparação constante, memos), mas rompe com o pós-positivismo inicial de Glaser ao reconhecer a co-construção interpretativa e situada."
    },
    {
      id: "pes-qua-18",
      difficulty: "dificil",
      question: "Por que Braun e Clarke (2022) alertam que exigir kappa de Cohen e 'livro de códigos rígido' contradiz a epistemologia da Análise Temática Reflexiva?",
      options: [
        "Porque a vertente reflexiva valoriza a subjetividade como recurso, não uma codificação única.",
        "Porque a Análise Temática Reflexiva dispensa transparência metodológica e revisão iterativa de dados.",
        "Porque o coeficiente kappa só pode ser computado quando o corpus contém mais de mil entrevistas.",
        "Porque Braun e Clarke proíbem qualquer diálogo entre coautores durante o processo interpretativo."
      ],
      correctIndex: 0,
      explanation: "Braun e Clarke (2022) diferenciam Análise Temática Reflexiva de abordagens de 'confiabilidade de codificação' (coding reliability): na reflexiva, não há 'verdade única' a extrair; rigor vem de reflexividade e coerência."
    },
    {
      id: "pes-qua-19",
      difficulty: "dificil",
      question: "Na Análise de Conteúdo de Laurence Bardin (1977/2016), qual regra de constituição do corpus exige adequação dos documentos como fonte de informação ao objetivo proposto?",
      options: [
        "Regra da exaustividade, que proíbe omitir qualquer documento previamente delimitado no recorte.",
        "Regra da homogeneidade, que exige critérios uniformes na coleta e seleção dos textos analisados.",
        "Regra da representatividade, que permite trabalhar com subamostra rigorosa de um universo amplo.",
        "Regra da pertinência, que assegura correspondência direta entre os documentos e os objetivos."
      ],
      correctIndex: 3,
      explanation: "Bardin define quatro regras do corpus: exaustividade (incluir tudo do recorte), representatividade, homogeneidade (critérios precisos idênticos) e pertinência (adequação dos documentos aos objetivos da análise)."
    },
    {
      id: "pes-qua-20",
      difficulty: "dificil",
      question: "Que conceito alternativo Kirsti Malterud et al. (2016) — apoiados por Braun e Clarke — propuseram para superar o uso mecânico da 'saturação de dados'?",
      options: [
        "Equivalência tau, calculada para verificar consistência interna entre todas as falas codificadas.",
        "Poder estatístico a priori, estimado por fórmulas paramétricas conforme o tamanho de efeito.",
        "Poder informacional, calibrando a amostra por objetivo, teoria, diálogo e especificidade.",
        "Dupla hermenêutica estrita, fixando obrigatoriamente o tamanho amostral em até cinco sujeitos."
      ],
      correctIndex: 2,
      explanation: "Malterud et al. (2016) propuseram o Poder Informacional (information power): quanto mais rica e focada a informação trazida pela amostra (objetivo estreito, teoria densa, diálogo forte), menor o N necessário."
    },
    {
      id: "pes-qua-21",
      difficulty: "dificil",
      question: "Na Teoria Fundamentada (Grounded Theory), o que diferencia a 'amostragem teórica' de uma ampliação convencional da amostra por conveniência?",
      options: [
        "A seleção de novos casos é guiada pelas lacunas e propriedades das categorias em construção.",
        "O tamanho amostral definitivo é fechado no projeto antes da análise da primeira entrevista.",
        "O recrutamento prioriza exclusivamente autores acadêmicos em vez de participantes em campo.",
        "O roteiro inicial permanece inalterado durante toda a pesquisa para evitar viés de instrumento."
      ],
      correctIndex: 0,
      explanation: "Na amostragem teórica (Glaser & Strauss; Charmaz), coleta e análise ocorrem em ciclos simultâneos: as hipóteses conceituais emergentes direcionam quem entrevistar e quais contextos explorar na etapa seguinte."
    },
    {
      id: "pes-qua-22",
      difficulty: "dificil",
      question: "Na devolução de análises aos participantes (member checking / member reflections), qual postura metodológica é recomendada contemporaneamente?",
      options: [
        "Descartar automaticamente a análise teórica caso um participante discorde de algum termo usado.",
        "Encará-la como diálogo reflexivo que aprofunda sentidos, não como verificação positivista.",
        "Limitá-la à conferência ortográfica das transcrições, proibindo comentários sobre interpretações.",
        "Solicitar que os participantes redijam diretamente a discussão teórica para eliminar viés autoral."
      ],
      correctIndex: 1,
      explanation: "Metodólogos contemporâneos (Tracy; Braun & Clarke) preferem 'reflexões dos participantes' (member reflections): sentidos evoluem e divergem, de modo que o retorno enriquece a análise em vez de testá-la como 'verdade fixa'."
    },
    {
      id: "pes-qua-23",
      difficulty: "dificil",
      question: "Na Análise de Conteúdo de Bardin (1977/2016), como se distinguem 'unidade de registro' e 'unidade de contexto' durante a codificação?",
      options: [
        "Unidade de registro designa o código do participante; unidade de contexto, o local da coleta.",
        "Unidade de registro é sempre um capítulo inteiro; unidade de contexto é uma palavra isolada.",
        "Unidade de registro é o segmento mínimo codificado; unidade de contexto é a moldura que lhe dá sentido.",
        "Unidade de registro aplica-se apenas a dados numéricos; unidade de contexto, apenas a entrevistas."
      ],
      correctIndex: 2,
      explanation: "Para Bardin (2016), a unidade de registro (palavra, tema ou frase) é o recorte-base de significação, mas exige a unidade de contexto (parágrafo ou diálogo mais amplo) para evitar interpretações distorcidas fora de contexto."
    },
    {
      id: "pes-qua-24",
      difficulty: "dificil",
      question: "Na Análise Fenomenológica Interpretativa (IPA — Jonathan Smith), o que expressa o conceito metodológico de 'dupla hermenêutica'?",
      options: [
        "A obrigação de conduzir exatamente duas entrevistas com cada participante em intervalos anuais.",
        "A combinação simultânea de duas análises estatísticas distintas sobre um questionário de sentido.",
        "A comparação entre a perspectiva êmica do grupo e os critérios de exaustividade de Laurence Bardin.",
        "O pesquisador tenta dar sentido ao modo como o próprio participante dá sentido à sua experiência."
      ],
      correctIndex: 3,
      explanation: "Na IPA (Smith), o participante interpreta sua experiência vivida e o pesquisador interpreta essa interpretação — configurando a dupla hermenêutica, combinada a foco idiográfico profundo em amostras pequenas."
    }
  ];

  q["pes-teoria-revisao"] = [
    {
      id: "pes-rev-01",
      difficulty: "facil",
      question: "Qual diferença metodológica fundamental separa uma revisão narrativa tradicional de uma revisão sistemática da literatura?",
      options: [
        "A revisão narrativa exige metanálise estatística; a sistemática dispensa buscas em bases indexadas.",
        "A sistemática inclui apenas ensaios clínicos; a narrativa reúne exclusivamente estudos qualitativos.",
        "Ambas adotam a mesma seleção livre de artigos, diferindo apenas pelo número mínimo de referências.",
        "A sistemática usa protocolo explícito, busca reproduzível, critérios claros e avaliação de viés."
      ],
      correctIndex: 3,
      explanation: "Diferente da revisão narrativa (útil para panoramas amplos, porém sujeita a viés de seleção), a revisão sistemática aplica método pré-definido, busca abrangente e avaliação estruturada de viés (Higgins et al., 2019)."
    },
    {
      id: "pes-rev-02",
      difficulty: "facil",
      question: "No acrônimo PICO, empregado para estruturar perguntas clínicas em revisões sistemáticas de intervenções, o que representa cada componente?",
      options: [
        "Problema, Instrumento, Coeficiente de efeito e Observação longitudinal.",
        "População ou Paciente, Intervenção, Comparador e Outcome (Desfecho).",
        "Protocolo prévio, Índice de heterogeneidade, Controle e Ordem temporal.",
        "Participantes, Impacto institucional, Custo financeiro e Operacionalização."
      ],
      correctIndex: 1,
      explanation: "A estratégia PICO delimita quem é estudado (P), qual intervenção é avaliada (I), contra o que se compara (C) e qual desfecho é mensurado (O); no PICOS acrescenta-se o desenho do estudo (Higgins et al., 2019)."
    },
    {
      id: "pes-rev-03",
      difficulty: "facil",
      question: "Qual é a função principal da diretriz PRISMA 2020 (Page et al., 2021) na condução e comunicação de revisões sistemáticas?",
      options: [
        "Padronizar o relato transparente via checklist de 27 itens e fluxograma de seleção de estudos.",
        "Calcular automaticamente o tamanho de efeito combinado e a heterogeneidade I² da metanálise.",
        "Substituir a ferramenta Cochrane RoB 2 na avaliação do risco de viés dos ensaios primários.",
        "Restringir a inclusão bibliográfica exclusivamente a ensaios clínicos publicados em inglês."
      ],
      correctIndex: 0,
      explanation: "Page et al. (2021) definem o PRISMA 2020 como diretriz de relato transparente — checklist de 27 itens e fluxograma de identificação, triagem e inclusão — complementada por ferramentas de viés como a RoB 2."
    },
    {
      id: "pes-rev-04",
      difficulty: "facil",
      question: "Para que serve o registro prospectivo do protocolo de uma revisão sistemática em plataformas como PROSPERO ou OSF?",
      options: [
        "Garantir aceitação automática do manuscrito em periódicos internacionais sem revisão por pares.",
        "Substituir a dupla triagem independente de títulos e resumos durante a seleção dos artigos.",
        "Tornar públicos objetivos e critérios prévios, evitando duplicação e desvios pós-hoc.",
        "Armazenar os bancos de dados brutos individuais dos pacientes de todos os ensaios incluídos."
      ],
      correctIndex: 2,
      explanation: "O registro prospectivo no PROSPERO antes da extração/análise documenta a pergunta, critérios e desfechos planejados, reduzindo o viés de relato seletivo e evitando revisões redundantes (Page et al., 2021)."
    },
    {
      id: "pes-rev-05",
      difficulty: "facil",
      question: "Qual modalidade de revisão é mais adequada para mapear amplitude, conceitos-chave, tipos de evidência e lacunas em um campo ainda emergente e heterogêneo?",
      options: [
        "Metanálise de efeitos fixos restrita a dois ensaios clínicos com protocolos idênticos.",
        "Revisão de escopo (scoping review), relatada frequentemente pela extensão PRISMA-ScR.",
        "Revisão narrativa informal baseada apenas nos livros clássicos indicados pelo orientador.",
        "Revisão sistemática de eficácia focada exclusivamente em uma única comparação PICO fechada."
      ],
      correctIndex: 1,
      explanation: "A revisão de escopo emprega busca sistemática e transparente (PRISMA-ScR) para mapear o panorama amplo, clarificar definições e identificar lacunas de um tema emergente, sem exigir metanálise estatística."
    },
    {
      id: "pes-rev-06",
      difficulty: "facil",
      question: "No campo das sínteses de evidência (inaugurado na Psicologia por Smith & Glass, 1977), o que caracteriza uma metanálise?",
      options: [
        "A síntese narrativa descritiva dos achados qualitativos de artigos publicados na última década.",
        "A avaliação crítica de qualidade editorial das revistas onde os ensaios clínicos foram publicados.",
        "A reanálise qualitativa de entrevistas originais coletadas em diferentes laboratórios parceiros.",
        "A combinação estatística ponderada de múltiplos estudos para estimar o efeito combinado."
      ],
      correctIndex: 3,
      explanation: "Nem toda revisão sistemática inclui metanálise; quando os estudos são suficientemente comparáveis, a metanálise (Glass, 1976; Smith & Glass, 1977) agrega quantitativamente seus efeitos, aumentando poder e precisão."
    },
    {
      id: "pes-rev-07",
      difficulty: "facil",
      question: "Como se denomina o gráfico padrão de uma metanálise que apresenta o efeito e o IC 95% de cada estudo individual junto ao diamante do efeito combinado?",
      options: [
        "Funnel Plot (gráfico de funil), usado para inspecionar assimetria de efeitos em estudos pequenos.",
        "Diagrama de dispersão simples (Scatter Plot), usado para visualizar correlações bivariadas.",
        "Forest Plot (gráfico de floresta), que sintetiza pesos, intervalos e a estimativa global.",
        "Fluxograma PRISMA, que contabiliza registros identificados, duplicados, excluídos e incluídos."
      ],
      correctIndex: 2,
      explanation: "O Forest Plot exibe cada estudo (quadrado proporcional ao peso e linha de IC 95%), a linha vertical de nulidade e o diamante do efeito combinado (Borenstein et al., 2021). Já o Funnel Plot investiga viés de publicação."
    },
    {
      id: "pes-rev-08",
      difficulty: "facil",
      question: "Por que a triagem de títulos, resumos e textos completos em uma revisão sistemática deve ser executada por pelo menos dois revisores independentes?",
      options: [
        "Para minimizar erros e vieses subjetivos de seleção, resolvendo divergências por consenso ou terceiro.",
        "Para dividir o volume de registros ao meio de modo que cada revisor leia apenas metade dos artigos.",
        "Para eliminar a necessidade de especificar critérios explícitos de inclusão e exclusão no protocolo.",
        "Para assegurar que a estatística I² de heterogeneidade permaneça sempre abaixo de 25% na análise."
      ],
      correctIndex: 0,
      explanation: "A triagem independente em duplicata (Higgins et al., 2019; Page et al., 2021) eleva confiabilidade e reprodutibilidade ao prevenir descartes acidentais de estudos elegíveis ou seleções enviesadas por um único autor."
    },
    {
      id: "pes-rev-09",
      difficulty: "medio",
      question: "Na construção de estratégias de busca em bases como PsycINFO, PubMed e SciELO, como operam os operadores booleanos OR e AND?",
      options: [
        "OR amplia a busca unindo sinônimos de um conceito; AND restringe exigindo conceitos simultâneos.",
        "AND amplia a busca somando sinônimos do bloco PICO; OR restringe exigindo intersecção exata.",
        "OR exclui termos irrelevantes do resultado final; AND ordena os registros por ano mais recente.",
        "Ambos atuam apenas sobre títulos literais, não funcionando com descritores controlados MeSH/DeCS."
      ],
      correctIndex: 0,
      explanation: "Em buscas sistemáticas (Higgins et al., 2019), usa-se OR dentro de cada componente PICO (unindo sinônimos e descritores) para maximizar sensibilidade e AND entre componentes para cruzar população, intervenção e desfecho."
    },
    {
      id: "pes-rev-10",
      difficulty: "medio",
      question: "Em um Forest Plot expresso em diferença média padronizada (d de Cohen ou g de Hedges), o que indica o diamante do efeito combinado cruzar a linha vertical do valor 0?",
      options: [
        "Que todos os estudos primários obtiveram tamanhos de efeito clinicamente elevados e homogêneos.",
        "Que houve erro gráfico na escala, pois a linha de efeito nulo para médias padronizadas é sempre 1.",
        "Que o IC 95% global inclui o valor nulo, indicando ausência de significância estatística nesse nível.",
        "Que o modelo estatístico de efeitos aleatórios deve ser substituído imediatamente por efeitos fixos."
      ],
      correctIndex: 2,
      explanation: "Para medidas de diferença (d, g), a linha de nulidade é 0 (para razões como Odds Ratio/RR é 1; Borenstein et al., 2021). Se o diamante de IC 95% cruza a linha de nulidade, o efeito combinado não é significativo a 5%."
    },
    {
      id: "pes-rev-11",
      difficulty: "medio",
      question: "O que quantifica a estatística I² (I-quadrado de Higgins) apresentada em relatórios de metanálise?",
      options: [
        "A taxa percentual de estudos excluídos por alto risco de viés durante a triagem do protocolo PRISMA.",
        "A magnitude absoluta do tamanho de efeito combinado expressa em unidades de desvio-padrão grupal.",
        "A probabilidade de o viés de publicação anular completamente o efeito observado no gráfico de funil.",
        "A proporção da variabilidade entre estudos devida à heterogeneidade real, além do erro amostral."
      ],
      correctIndex: 3,
      explanation: "O I² (0% a 100%; Higgins et al., 2019) estima quanto da dispersão observada entre estudos decorre de diferenças reais (clínicas ou metodológicas) em vez de acaso amostral; não mede o tamanho do efeito nem viés de publicação."
    },
    {
      id: "pes-rev-12",
      difficulty: "medio",
      question: "Qual é a finalidade da avaliação formal de risco de viés (como a Cochrane RoB 2 para ECRs ou ROBINS-I para não randomizados) em uma revisão sistemática?",
      options: [
        "Classificar periódicos por fator de impacto para excluir revistas de menor prestígio internacional.",
        "Examinar falhas metodológicas internas dos estudos incluídos capazes de distorcer os efeitos.",
        "Calcular o peso amostral exato de cada estudo a partir da variância residual dos escores obtidos.",
        "Verificar se os autores seguiram rigorosamente as normas de formatação de referências da APA 7ª ed."
      ],
      correctIndex: 1,
      explanation: "Avaliar risco de viés (randomização, desvios da intervenção, perdas, mensuração e relato seletivo na RoB 2; Higgins et al., 2019) impede o erro 'garbage in, garbage out' ao ponderar a confiabilidade de cada estudo."
    },
    {
      id: "pes-rev-13",
      difficulty: "medio",
      question: "Por que metanálises de intervenções psicológicas costumam preferir o índice g de Hedges ao d de Cohen?",
      options: [
        "Porque o d de Cohen aplica-se exclusivamente a variáveis dicotômicas como remissão ou abandono.",
        "Porque o g de Hedges dispensa o uso de grupo controle e compara apenas pré e pós-teste único.",
        "Porque o g de Hedges corrige o ligeiro viés de superestimação do d de Cohen em amostras pequenas.",
        "Porque o g de Hedges elimina automaticamente a heterogeneidade clínica entre diferentes terapeutas."
      ],
      correctIndex: 2,
      explanation: "Em ensaios clínicos psicológicos frequentemente com amostras reduzidas, o d de Cohen superestima levemente o efeito populacional; o g de Hedges aplica fator corretivo de pequena amostra mantendo a mesma escala interpretativa (Borenstein et al., 2021)."
    },
    {
      id: "pes-rev-14",
      difficulty: "medio",
      question: "Por que o viés de publicação (efeito gaveta de Rosenthal, 1979) representa uma ameaça crítica à validade de metanálises em saúde mental?",
      options: [
        "Porque achados nulos ou negativos ficam inéditos, levando a metanálise a superestimar efeitos.",
        "Porque periódicos publicam preferencialmente estudos nulos de amostras pequenas, anulando efeitos.",
        "Porque impede o cálculo matemático do intervalo de confiança de 95% no modelo de efeitos aleatórios.",
        "Porque obriga os revisores a excluir qualquer artigo escrito fora do idioma original do protocolo."
      ],
      correctIndex: 0,
      explanation: "Quando estudos com achados nulos permanecem engavetados (Rosenthal, 1979), a síntese publicada agrega amostra enviesada de estudos positivos, inflando o efeito combinado e comprometendo diretrizes clínicas."
    },
    {
      id: "pes-rev-15",
      difficulty: "medio",
      question: "Qual é a utilidade analítica do Funnel Plot (gráfico de funil) em uma metanálise de ensaios clínicos?",
      options: [
        "Substituir o fluxograma PRISMA 2020 mostrando o afunilamento do número de artigos triados.",
        "Inspecionar a simetria dos efeitos em função da precisão para detectar efeitos de estudos pequenos.",
        "Exibir a evolução longitudinal semanal dos sintomas dos participantes de cada braço randomizado.",
        "Medir diretamente o risco de viés de randomização e cegamento de cada estudo primário incluído."
      ],
      correctIndex: 1,
      explanation: "O Funnel Plot cruza tamanho de efeito versus precisão/erro-padrão (Borenstein et al., 2021): na ausência de vieses, forma um funil invertido simétrico; assimetrias alertam para efeitos de estudos pequenos ou viés de publicação."
    },
    {
      id: "pes-rev-16",
      difficulty: "medio",
      question: "Quando uma metanálise sintetiza desfechos binários (por exemplo, remissão clínica sim/não ou abandono de tratamento), quais medidas de efeito são apropriadas?",
      options: [
        "Coeficiente alfa de Cronbach, ômega de McDonald e carga fatorial padronizada.",
        "Diferença média padronizada (d de Cohen ou g de Hedges) com nulidade centrada em zero.",
        "Coeficiente de determinação R² e inclinação beta de regressão linear simples contínua.",
        "Odds Ratio (Razão de Chances), Risco Relativo (RR) ou Diferença de Risco grupal."
      ],
      correctIndex: 3,
      explanation: "Para desfechos dicotômicos, Odds Ratio e Risco Relativo comparam chances ou riscos entre intervenção e controle (com linha de nulidade em 1), enquanto d de Cohen e g de Hedges destinam-se a desfechos contínuos (Borenstein et al., 2021)."
    },
    {
      id: "pes-rev-17",
      difficulty: "dificil",
      question: "Qual distinção conceitual justifica a preferência frequente pelo modelo de efeitos aleatórios (random-effects) sobre o de efeitos fixos em metanálises psicológicas?",
      options: [
        "O de efeitos fixos atribui peso igual a todo estudo independentemente do tamanho da amostra.",
        "O de efeitos aleatórios só pode ser estimado quando a heterogeneidade I² é inferior a 10%.",
        "O de efeitos fixos assume um só efeito verdadeiro; o aleatório admite variação entre estudos.",
        "O de efeitos aleatórios sorteia subconjuntos de estudos para estreitar o intervalo de confiança."
      ],
      correctIndex: 2,
      explanation: "Em Psicologia, populações, terapeutas e formatos variam legitimamente entre ensaios; o modelo de efeitos aleatórios incorpora a variância entre estudos (τ²), gerando ICs mais realistas e conservadores (Borenstein et al., 2021)."
    },
    {
      id: "pes-rev-18",
      difficulty: "dificil",
      question: "Na diretriz PRISMA 2020 (Page et al., 2021), por que o fluxograma diferencia 'estudos incluídos na revisão' de 'relatos (reports) de estudos incluídos'?",
      options: [
        "Porque o PRISMA 2020 proíbe incluir artigos adicionais publicados pelo mesmo grupo de autores.",
        "Porque artigos revisados por pares contam como estudos, e teses inéditas contam como relatos.",
        "Porque exige que cada estudo empírico seja publicado simultaneamente em dois periódicos distintos.",
        "Porque um ensaio pode gerar vários artigos; contá-los separados duplicaria os participantes."
      ],
      correctIndex: 3,
      explanation: "Um mesmo ensaio clínico pode originar múltiplos artigos (resultados agudos, seguimento de 1 ano, análise secundária); o PRISMA 2020 (Page et al., 2021) agrupa relatos por estudo para impedir dupla contagem amostral."
    },
    {
      id: "pes-rev-19",
      difficulty: "dificil",
      question: "Diante de alta heterogeneidade em uma metanálise (por exemplo, I² = 82%), qual estratégia metodológica é recomendada para investigar e comunicar essa variação?",
      options: [
        "Explorar moderadores via subgrupos pré-especificados, sensibilidade, metarregressão e predição.",
        "Excluir os estudos com resultados menores até reduzir o índice I² abaixo do limiar de 25%.",
        "Migrar do modelo de efeitos aleatórios para efeitos fixos visando estreitar o diamante do gráfico.",
        "Ignorar o valor de I² e interpretar o efeito combinado como resposta uniforme em qualquer contexto."
      ],
      correctIndex: 0,
      explanation: "Alta heterogeneidade sinaliza que o efeito varia substantivamente entre contextos; investigam-se moderadores planejados (subgrupos/metarregressão), robustez (sensibilidade) e intervalos de predição (Higgins et al., 2019)."
    },
    {
      id: "pes-rev-20",
      difficulty: "dificil",
      question: "Por que a assimetria em um Funnel Plot (e um teste de Egger significativo) NÃO comprova isoladamente a presença exclusiva de viés de publicação?",
      options: [
        "Porque o teste de Egger avalia somente a normalidade das médias e não a relação com erro-padrão.",
        "Porque reflete efeitos de estudos pequenos, que podem vir de heterogeneidade, viés ou acaso.",
        "Porque o Funnel Plot só detecta viés de publicação quando todos os estudos são de caso único.",
        "Porque a assimetria indica exclusivamente erro de digitação na extração das variâncias grupais."
      ],
      correctIndex: 1,
      explanation: "Assimetria no funil sinaliza 'efeitos de estudos pequenos': além de viés de publicação, pode decorrer de heterogeneidade clínica genuína ou menor rigor metodológico em ensaios pequenos, perdendo poder com menos de 10 estudos."
    },
    {
      id: "pes-rev-21",
      difficulty: "dificil",
      question: "Qual função cumpre o sistema GRADE ao concluir uma revisão sistemática de intervenções psicológicas ou de saúde?",
      options: [
        "Auditar a qualidade metodológica da própria revisão sistemática em substituição ao AMSTAR 2.",
        "Calcular o tamanho amostral ótimo para replicações futuras com poder estatístico de 90%.",
        "Substituir o cálculo estatístico do forest plot por votação qualitativa entre os revisores.",
        "Classificar a certeza da evidência por desfecho considerando viés, inconsistência e imprecisão."
      ],
      correctIndex: 3,
      explanation: "O sistema GRADE gradua a certeza da evidência (alta, moderada, baixa ou muito baixa) por desfecho segundo risco de viés, inconsistência, evidência indireta, imprecisão e viés de publicação. O AMSTAR 2 avalia a própria revisão."
    },
    {
      id: "pes-rev-22",
      difficulty: "dificil",
      question: "Em uma metanálise ponderada pelo inverso da variância, quais estudos recebem maior peso estatístico (quadrados maiores no Forest Plot)?",
      options: [
        "Os estudos publicados mais recentemente, independentemente da precisão ou tamanho amostral.",
        "Os estudos que exibem os maiores tamanhos de efeito positivos favoráveis à intervenção testada.",
        "Os estudos com maior precisão estatística (menor variância e erro-padrão, em geral maior N).",
        "Os estudos com menor tamanho amostral para compensar sua maior incerteza nas estimativas."
      ],
      correctIndex: 2,
      explanation: "Na ponderação pelo inverso da variância (Borenstein et al., 2021), estudos mais precisos (menor erro-padrão, tipicamente amostras maiores) recebem maior peso no efeito combinado — não pelo tamanho do efeito nem pelo ano."
    },
    {
      id: "pes-rev-23",
      difficulty: "dificil",
      question: "Qual é a justificativa metodológica para incluir busca em 'literatura cinzenta' (teses, dissertações, preprints e registros de ensaios) em uma revisão sistemática?",
      options: [
        "Aumentar o volume de referências incluídas para dispensar a avaliação formal de risco de viés.",
        "Atenuar o viés de publicação captando estudos elegíveis, muitas vezes nulos, fora de periódicos.",
        "Substituir artigos revisados por pares por relatos informais de experiência clínica mais recentes.",
        "Garantir homogeneidade perfeita (I² = 0%) ao incluir trabalhos acadêmicos com métodos variados."
      ],
      correctIndex: 1,
      explanation: "Incluir literatura cinzenta (submetida aos mesmos critérios de elegibilidade e risco de viés; Higgins et al., 2019) ajuda a mitigar o efeito gaveta ao recuperar estudos nulos ou negativos que não chegaram a periódicos."
    },
    {
      id: "pes-rev-24",
      difficulty: "dificil",
      question: "Em uma revisão sistemática de estudos observacionais que avalia se a exposição crônica a estresse laboral aumenta o risco de burnout, qual adaptação do PICO é indicada?",
      options: [
        "PECO (População, Exposição, Comparador e Outcome/Desfecho).",
        "IMRaD (Introdução, Método, Resultados e Discussão empírica).",
        "FINER (Factível, Interessante, Novo, Ético e Relevante).",
        "GRADE (Certo, Moderado, Baixo e Muito Baixo na síntese)."
      ],
      correctIndex: 0,
      explanation: "Quando a revisão investiga fator de risco ou exposição natural sem intervenção experimental, substitui-se Intervenção (I) por Exposição (E), formando PECO (ou PEO/SPIDER em revisões descritivas e qualitativas)."
    }
  ];

  q["pes-teoria-instrumentos"] = [
    {
      id: "pes-ins-01",
      difficulty: "facil",
      question: "Na construção de escalas e questionários psicológicos, o que significa operacionalizar um construto latente como autoeficácia ou burnout?",
      options: [
        "Definir o valor-p mínimo necessário para confirmar a estrutura fatorial da escala em campo.",
        "Traduzir o conceito abstrato em comportamentos e itens observáveis para mensuração.",
        "Substituir a revisão teórica do construto por perguntas livres sem critério de pontuação.",
        "Selecionar a amostra probabilística nacional antes de redigir os enunciados do instrumento."
      ],
      correctIndex: 1,
      explanation: "Como construtos psicológicos são variáveis latentes não observáveis diretamente, operacionalizá-los (Pasquali; Standards AERA/APA/NCME, 2014) consiste em especificar dimensões e itens concretos representativos."
    },
    {
      id: "pes-ins-02",
      difficulty: "facil",
      question: "O que caracteriza uma escala do tipo Likert (criada por Rensis Likert em 1932) em instrumentos psicológicos de autorrelato?",
      options: [
        "Afirmações avaliadas em graus ordinais de concordância ou frequência que se somam.",
        "Pares de adjetivos antônimos bipolares usados para medir significado conotativo de conceitos.",
        "Perguntas abertas semiestruturadas analisadas exclusivamente por Análise Temática Reflexiva.",
        "Tarefas cronometradas de desempenho máximo que avaliam velocidade de processamento cognitivo."
      ],
      correctIndex: 0,
      explanation: "A escala Likert (1932) utiliza afirmações com opções ordinais (geralmente 5 ou 7 pontos) agregadas para reduzir o erro aleatório de um item isolado. Já pares de adjetivos bipolares caracterizam o diferencial semântico."
    },
    {
      id: "pes-ins-03",
      difficulty: "facil",
      question: "Como se estrutura uma escala de diferencial semântico, originalmente desenvolvida por Charles Osgood?",
      options: [
        "O respondente assinala apenas verdadeiro ou falso para afirmações comportamentais frequenciais.",
        "O respondente classifica afirmações em cinco níveis que vão de discordo a concordo totalmente.",
        "O respondente avalia um conceito em contínuos ancorados por pares de adjetivos bipolares opostos.",
        "O respondente ordena prioridades pessoais comparando todos os estímulos em pares forçados."
      ],
      correctIndex: 2,
      explanation: "O diferencial semântico de Osgood mensura o significado conotativo e atitudinal de um conceito (ex.: 'trabalho' ou 'terapia') situando-o em escalas graduadas entre adjetivos antônimos como 'agradável — desagradável'."
    },
    {
      id: "pes-ins-04",
      difficulty: "facil",
      question: "Qual falha clássica de construção de itens ocorre em: 'Sinto-me satisfeito com meu salário e bem acolhido pela minha chefia'?",
      options: [
        "Viés de aquiescência forçada, por induzir concordância independentemente do conteúdo avaliado.",
        "Efeito teto psicométrico, por concentrar todos os respondentes na pontuação máxima da escala.",
        "Item com dupla negação, por sobrecarregar a memória operacional com partículas negativas duplas.",
        "Item de duplo comando (double-barreled), por unir duas ideias distintas numa mesma resposta."
      ],
      correctIndex: 3,
      explanation: "Um trabalhador pode aprovar a chefia e desaprovar o salário (ou vice-versa). Segundo regras clássicas de redação (Pasquali), cada item deve abordar uma única ideia clara, evitando ambiguidade de duplo comando."
    },
    {
      id: "pes-ins-05",
      difficulty: "facil",
      question: "Qual é a finalidade metodológica principal de conduzir um estudo piloto antes da aplicação definitiva de um questionário recém-elaborado?",
      options: [
        "Verificar clareza dos itens, tempo de resposta, logística e falhas para refinar o instrumento.",
        "Comprovar definitivamente as hipóteses centrais do estudo sem precisar coletar a amostra final.",
        "Dispensar a apreciação ética pelo sistema CEP/CONEP por tratar-se de aplicação preliminar.",
        "Substituir a análise fatorial confirmatória e o cálculo de fidedignidade em amostra ampliada."
      ],
      correctIndex: 0,
      explanation: "O estudo piloto (já aprovado pelo CEP quando envolve seres humanos) detecta ambiguidades semânticas, fadiga, falhas de formatação e efeitos teto/chão, permitindo corrigir o instrumento antes da coleta principal."
    },
    {
      id: "pes-ins-06",
      difficulty: "facil",
      question: "O que expressa o conceito de 'validade ecológica' na mensuração e na pesquisa em Psicologia?",
      options: [
        "A equivalência semântica obtida após retrotradução de um instrumento adaptado de outro país.",
        "A consistência interna entre os itens de uma escala estimada pelo coeficiente ômega de McDonald.",
        "A ausência completa de variáveis confundidoras garantida por isolamento laboratorial estrito.",
        "O grau em que tarefas, medidas e condições refletem o funcionamento real na vida cotidiana."
      ],
      correctIndex: 3,
      explanation: "A validade ecológica (dimensão da validade externa) avalia quão bem o desempenho ou comportamento medido no estudo se aproxima de situações naturais cotidianas, evitando artificialismo excessivo de laboratório."
    },
    {
      id: "pes-ins-07",
      difficulty: "facil",
      question: "Segundo John Creswell e Vicki Plano Clark (2018), qual elemento define genuinamente um estudo de Métodos Mistos?",
      options: [
        "Aplicar dois testes estatísticos distintos sobre o mesmo banco de escalas quantitativas.",
        "Coletar, analisar e integrar intencionalmente dados quantitativos e qualitativos no estudo.",
        "Incluir uma pergunta aberta opcional no fim de um questionário sem analisá-la sistematicamente.",
        "Publicar resultados quantitativos e qualitativos em relatórios desconexos sem diálogo analítico."
      ],
      correctIndex: 1,
      explanation: "Para Creswell e Plano Clark (2018), o núcleo dos Métodos Mistos é a integração planejada ('1 + 1 = 3') entre evidências quantitativas e qualitativas para produzir meta-inferências superiores a cada método isolado."
    },
    {
      id: "pes-ins-08",
      difficulty: "facil",
      question: "Qual princípio caracteriza a Pesquisa-Ação, inaugurada por Kurt Lewin (1946) e sistematizada no Brasil por Michel Thiollent (2011)?",
      options: [
        "Observação estritamente distanciada sem devolução dos achados para evitar interferência social.",
        "Manipulação experimental em laboratório duplo-cego sem conhecimento prévio da comunidade local.",
        "Integração entre pesquisa e ação coletiva participativa para diagnosticar e transformar problemas.",
        "Levantamento transversal exclusivamente quantitativo sem participação dos sujeitos no planejamento."
      ],
      correctIndex: 2,
      explanation: "A Pesquisa-Ação (Lewin, 1946; Thiollent, 2011) une investigação rigorosa e intervenção social em ciclos espirais de planejamento, ação, observação e reflexão junto aos sujeitos envolvidos num problema concreto."
    },
    {
      id: "pes-ins-09",
      difficulty: "medio",
      question: "Na psicometria de escalas de autorrelato, o que caracteriza o 'viés de aquiescência'?",
      options: [
        "A tendência de responder conforme expectativas morais para projetar uma imagem social favorável.",
        "A concentração excessiva de respostas no ponto extremo superior por facilidade excessiva do item.",
        "A tendência sistemática de concordar com afirmações independentemente do conteúdo real do item.",
        "A desistência seletiva de respondentes em questionários extensos aplicados de modo longitudinal."
      ],
      correctIndex: 2,
      explanation: "O viés de aquiescência é a propensão a dizer 'sim' ou 'concordo' sem discriminar o conteúdo, inflando escores em escalas unidirecionais. Diferencia-se da desejabilidade social (buscar aprovação moral ou normativa)."
    },
    {
      id: "pes-ins-10",
      difficulty: "medio",
      question: "Por que itens com dupla negação (como 'Não costumo deixar de evitar conflitos') comprometem a qualidade psicométrica de um questionário?",
      options: [
        "Porque violam a equivalência cultural apenas quando o instrumento é traduzido de outra língua.",
        "Porque eliminam o viés de aquiescência de forma excessiva, gerando distribuição normal artificial.",
        "Porque aumentam artificialmente a variabilidade verdadeira do construto psicológico mensurado.",
        "Porque dificultam a compreensão leitora e induzem erros de marcação, reduzindo a fidedignidade."
      ],
      correctIndex: 3,
      explanation: "Diretrizes de construção de itens (Pasquali; Standards AERA/APA/NCME, 2014) exigem redação simples e direta: duplas negações introduzem variância irrelevante ao construto (erro aleatório) e prejudicam validade e precisão."
    },
    {
      id: "pes-ins-11",
      difficulty: "medio",
      question: "No modelo de construção de instrumentos psicológicos de Luiz Pasquali, como se diferenciam a análise de juízes e a análise semântica?",
      options: [
        "A análise de juízes usa análise fatorial exploratória; a semântica usa análise confirmatória.",
        "Juízes especialistas avaliam pertinência teórica; a população-alvo avalia a clareza dos itens.",
        "A análise semântica é conduzida por psicometristas; a de juízes, por participantes sem formação.",
        "Ambas substituem o acúmulo de evidências de estrutura interna e fidedignidade na amostra final."
      ],
      correctIndex: 1,
      explanation: "Na etapa teórica de Pasquali, juízes especialistas avaliam evidência de conteúdo (pertinência e representatividade, ex.: CVC/IVC), enquanto a análise semântica testa a inteligibilidade com estratos da população-alvo."
    },
    {
      id: "pes-ins-12",
      difficulty: "medio",
      question: "Na tipologia de Métodos Mistos de John Creswell (2018/2021), como se organiza o delineamento sequencial explanatório (QUAN -> qual)?",
      options: [
        "Coleta quantitativa inicial seguida de etapa qualitativa planejada para explicar os números.",
        "Imersão qualitativa inicial usada para criar itens de uma escala testada em etapa quantitativa.",
        "Coleta simultânea e independente de dados quanti e quali integrados apenas na discussão final.",
        "Conversão obrigatória de todas as entrevistas abertas em variáveis binárias para regressão."
      ],
      correctIndex: 0,
      explanation: "No sequencial explanatório (QUAN -> qual), os achados quantitativos orientam a seleção propositiva de casos e o roteiro qualitativo posterior para esclarecer mecanismos ou desvios. Criar escala a partir do quali é o exploratório."
    },
    {
      id: "pes-ins-13",
      difficulty: "medio",
      question: "Em qual situação de pesquisa o delineamento sequencial exploratório (QUAL -> quan) de Métodos Mistos é especialmente indicado?",
      options: [
        "Quando já existe uma escala amplamente validada e busca-se explicar resultados numéricos atípicos.",
        "Quando o pesquisador quer triangular rapidamente questionários e entrevistas no mesmo semestre.",
        "Quando se deseja eliminar a fase de revisão bibliográfica usando apenas relatos de grupo focal.",
        "Quando o fenômeno é pouco conhecido e a etapa quali orienta a criação de medidas ou hipóteses."
      ],
      correctIndex: 3,
      explanation: "No desenho sequencial exploratório (Creswell & Plano Clark, 2018), a exploração qualitativa inicial capta categorias e linguagem locais para desenvolver instrumentos culturalmente sensíveis ou variáveis testadas depois em amostra maior."
    },
    {
      id: "pes-ins-14",
      difficulty: "medio",
      question: "Como opera o delineamento convergente paralelo (QUAN + QUAL) proposto por Creswell e Plano Clark (2018)?",
      options: [
        "A etapa qualitativa inicia somente após a publicação dos resultados quantitativos em periódico.",
        "Caso haja divergência entre números e falas, descartam-se os dados qualitativos por menor rigor.",
        "Dados quanti e quali são coletados em paralelo, analisados e depois comparados na integração.",
        "Os participantes respondem primeiro à entrevista para definir quem entra no grupo controle cego."
      ],
      correctIndex: 2,
      explanation: "No delineamento convergente, ambas as vertentes investigam o mesmo fenômeno de forma aproximadamente simultânea e encontram-se na integração para verificar convergências, complementaridades ou divergências produtivas."
    },
    {
      id: "pes-ins-15",
      difficulty: "medio",
      question: "Segundo as diretrizes da ITC sistematizadas por Borsa, Damásio e Bandeira (2012), por que a tradução literal de uma escala estrangeira é insuficiente?",
      options: [
        "Porque exige equivalência semântica, idiomática, experiencial, conceitual e validação local.",
        "Porque o SATEPSI proíbe o uso de qualquer instrumento originalmente desenvolvido fora do Brasil.",
        "Porque traduções literais sempre elevam artificialmente o ômega de McDonald acima de 0,95.",
        "Porque basta aplicar retrotradução simples sem comitê de especialistas nem estudo piloto local."
      ],
      correctIndex: 0,
      explanation: "Borsa, Damásio e Bandeira (2012) detalham que a adaptação transcultural exige traduções independentes, síntese, comitê de especialistas, público-alvo, retrotradução, estudo-piloto e novas evidências psicométricas no Brasil."
    },
    {
      id: "pes-ins-16",
      difficulty: "medio",
      question: "O que indicam o 'efeito teto' (ceiling effect) e o 'efeito chão' (floor effect) observados na aplicação de uma escala psicológica?",
      options: [
        "Que o instrumento apresentou alta validade convergente e excelente sensibilidade à mudança.",
        "Que muitos escores concentram-se no extremo máximo ou mínimo, reduzindo a discriminação.",
        "Que houve distribuição normal perfeita com média, mediana e moda exatamente no ponto central.",
        "Que a escala precisa ser convertida em diferencial semântico para permitir análise fatorial."
      ],
      correctIndex: 1,
      explanation: "Efeitos teto ou chão comprimem a variabilidade nos extremos da escala, impedindo discriminar níveis altos ou baixos do construto (e mascarando melhoras ou pioras clínicas), o que requer calibrar os itens."
    },
    {
      id: "pes-ins-17",
      difficulty: "dificil",
      question: "Embora itens com redação invertida (negativa) sejam usados para conter aquiescência em escalas Likert, qual artefato psicométrico a literatura frequentemente identifica?",
      options: [
        "Podem formar um fator espúrio de método na análise fatorial e confundir respondentes distraídos.",
        "Impedem o cálculo do ômega de McDonald mesmo após a recodificação reversa dos escores brutos.",
        "Eliminam completamente o viés de desejabilidade social em escalas sobre comportamentos sensíveis.",
        "Dobram automaticamente o poder estatístico do instrumento sem alterar a validade de conteúdo."
      ],
      correctIndex: 0,
      explanation: "Itens invertidos frequentemente agrupam-se em um fator artificial ligado apenas à forma negativa das frases (efeito de método), reduzindo consistência interna e exigindo redação clara (antônimos diretos) ou modelagem bifatorial."
    },
    {
      id: "pes-ins-18",
      difficulty: "dificil",
      question: "Na avaliação da fidedignidade (precisão) de uma escala multidimensional ou congenérica, por que psicometristas recomendam o ômega de McDonald (ω) além ou no lugar do alfa de Cronbach (α)?",
      options: [
        "Porque o alfa de Cronbach só é aplicável a amostras abaixo de trinta participantes na psicometria.",
        "Porque o alfa assume equivalência tau e erros independentes; o ômega aceita cargas distintas.",
        "Porque o ômega de McDonald avalia evidências de validade de critério em vez de precisão interna.",
        "Porque o alfa de Cronbach pressupõe obrigatoriamente que os dados provenham de escalas nominais."
      ],
      correctIndex: 1,
      explanation: "O alfa de Cronbach exige equivalência tau (todos os itens com cargas fatoriais idênticas) — premissa raramente cumprida na prática; o ômega de McDonald acomoda cargas heterogêneas (modelo congenérico), estimando melhor a precisão."
    },
    {
      id: "pes-ins-19",
      difficulty: "dificil",
      question: "Nos estudos de Métodos Mistos (Creswell & Plano Clark, 2018), o que é um 'joint display' (exibição conjunta) e qual é sua contribuição analítica?",
      options: [
        "Um fluxograma que descreve exclusivamente as perdas amostrais de um ensaio clínico randomizado.",
        "Um gráfico estatístico que apresenta apenas correlações deixando as entrevistas em apêndice.",
        "Um procedimento de imputação múltipla que substitui dados faltantes por trechos qualitativos.",
        "Uma matriz visual que alinha dados quanti e quali por tema para explicitar meta-inferências."
      ],
      correctIndex: 3,
      explanation: "O joint display (Creswell & Plano Clark, 2018) materializa a integração nos Métodos Mistos ao parear estatísticas e narrativas por dimensão, evidenciando convergências, expansões ou discordâncias analíticas."
    },
    {
      id: "pes-ins-20",
      difficulty: "dificil",
      question: "Em um estudo convergente de Métodos Mistos, os dados quantitativos indicam baixa adesão a um serviço de saúde mental, mas as entrevistas mostram alta satisfação com os psicólogos e barreiras de transporte. Como proceder?",
      options: [
        "Descartar as entrevistas por contradizerem os indicadores quantitativos objetivos de frequência.",
        "Reaplicar o questionário quantitativo até que os índices numéricos coincidam com os relatos.",
        "Integrar a divergência como achado substantivo que revela barreiras estruturais por trás da taxa.",
        "Anular o estudo inteiro por falha de triangulação e impossibilidade de validar as duas bases."
      ],
      correctIndex: 2,
      explanation: "Nos Métodos Mistos (Creswell & Plano Clark, 2018), divergências entre QUAN e QUAL são analiticamente preciosas: revelam mecanismos contextuais (acesso/transporte) invisíveis quando se observa apenas a taxa isolada."
    },
    {
      id: "pes-ins-21",
      difficulty: "dificil",
      question: "Na distinção proposta por Michel Thiollent (2011), o que diferencia especificamente a Pesquisa-Ação da 'pesquisa participante' em sentido mais amplo?",
      options: [
        "A Pesquisa-Ação dispensa rigor teórico e registro sistemático em favor da militância imediata.",
        "A Pesquisa-Ação exige obrigatoriamente grupo controle randomizado e cegamento dos envolvidos.",
        "Toda Pesquisa-Ação é participativa, mas exige planejar e avaliar uma ação concreta transformadora.",
        "A pesquisa participante proíbe a participação comunitária na definição do problema investigado."
      ],
      correctIndex: 2,
      explanation: "Thiollent (2011) esclarece que, embora toda pesquisa-ação seja participativa, seu traço distintivo é articular produção de conhecimento a uma ação planejada e coletivamente avaliada visando transformar um problema real."
    },
    {
      id: "pes-ins-22",
      difficulty: "dificil",
      question: "Ao validar a estrutura interna de uma nova escala psicológica (Standards AERA/APA/NCME, 2014), qual articulação entre AFE e AFC é metodologicamente recomendada?",
      options: [
        "Usar AFE inicialmente para explorar fatores e testar o modelo por AFC em amostra independente.",
        "Aplicar AFE e AFC exatamente na mesma amostra pequena para maximizar os índices de ajuste.",
        "Dispensar análises fatoriais quando a avaliação de juízes especialistas já obteve alto consenso.",
        "Executar a AFC antes da análise semântica e do estudo piloto para fixar o número de itens."
      ],
      correctIndex: 0,
      explanation: "Rodar AFE e AFC na mesma amostra capitaliza o acaso amostral e infla artificialmente o ajuste; usar amostras independentes (ou divisão aleatória de amostra grande — validação cruzada) oferece evidência estrutural robusta."
    },
    {
      id: "pes-ins-23",
      difficulty: "dificil",
      question: "Ao mensurar temas socialmente sensíveis (como preconceito ou uso de substâncias) por autorrelato, qual viés ameaça fortemente a validade e como mitigá-lo?",
      options: [
        "Viés de publicação, mitigado pela inspeção do Funnel Plot e busca em literatura cinzenta.",
        "Viés de atrito longitudinal, mitigado pela inclusão obrigatória de itens de duplo comando.",
        "Viés de aquiescência pura, mitigado pela divulgação pública dos nomes dos respondentes.",
        "Desejabilidade social, mitigada por anonimato rigoroso, privacidade, tom neutro e indiretas."
      ],
      correctIndex: 3,
      explanation: "A desejabilidade social leva respondentes a distorcer respostas para parecerem socialmente aceitáveis. Garantir anonimato real, autoaplicação privativa, redação não julgadora e medidas indiretas reduz essa distorção."
    },
    {
      id: "pes-ins-24",
      difficulty: "dificil",
      question: "Qual distinção regulatória no Brasil separa instrumentos utilizados exclusivamente em pesquisa científica de testes psicológicos de uso profissional clínico?",
      options: [
        "Instrumentos de pesquisa dispensam validação psicométrica e aprovação prévia em Comitê de Ética.",
        "Testes usados na Avaliação Psicológica profissional exigem parecer favorável no SATEPSI (CFP).",
        "Escalas de pesquisa só podem ser aplicadas por psicólogos com registro ativo no sistema SATEPSI.",
        "A Resolução CFP nº 31/2022 proíbe pesquisadores de desenvolverem ou adaptarem escalas inéditas."
      ],
      correctIndex: 1,
      explanation: "Conforme a Resolução CFP nº 31/2022, instrumentos usados em Avaliação Psicológica profissional (clínica, forense, trânsito etc.) exigem parecer favorável no SATEPSI; já escalas inéditas em pesquisa seguem rigor psicométrico e CEP."
    }
  ];

  q["pes-problema-leitura-critica"] = [
    {
      id: "pes-cri-01",
      difficulty: "facil",
      question: "Na leitura crítica de um artigo empírico em Psicologia, por que é arriscado orientar condutas clínicas apenas pela leitura do título e do resumo (abstract)?",
      options: [
        "Porque o resumo nunca informa os objetivos nem o tema central investigado pelos autores.",
        "Porque o resumo é redigido por editores comerciais sem revisão dos pesquisadores responsáveis.",
        "Porque o resumo pode omitir limitações de método e conter 'spin' (exagero nas conclusões).",
        "Porque o valor-p no resumo só pode ser interpretado quando acompanhado de análise qualitativa."
      ],
      correctIndex: 2,
      explanation: "Estudos metaciêntificos mostram frequente 'spin' (interpretação otimista que excede os dados) em resumos. Inspecionar delineamento, controle, amostra, perdas e tamanhos de efeito no Método e Resultados é essencial."
    },
    {
      id: "pes-cri-02",
      difficulty: "facil",
      question: "Uma manchete anuncia: 'Estudo mostra que adultos que bebem café diariamente têm menor índice de depressão; logo, o café cura a depressão'. Qual erro metodológico ocorreu?",
      options: [
        "Substituir indevidamente a mediana pela média em uma distribuição perfeitamente simétrica.",
        "Utilizar amostra transversal grande demais para aplicar o coeficiente de correlação de Pearson.",
        "Desconsiderar o fluxograma PRISMA ao relatar os resultados de um estudo de caso qualitativo.",
        "Inferir causalidade a partir de correlação observacional, ignorando confundidores e inversão."
      ],
      correctIndex: 3,
      explanation: "Correlações transversais não estabelecem causalidade: terceiras variáveis (rotina laboral, sono, sociabilidade) ou causalidade reversa podem explicar a associação, exigindo delineamentos longitudinais ou experimentais."
    },
    {
      id: "pes-cri-03",
      difficulty: "facil",
      question: "O que define o 'efeito nocebo' na prática clínica, na psicofarmacologia e na interpretação de ensaios de saúde?",
      options: [
        "A melhora clínica observada no grupo controle decorrente de expectativa positiva e vínculo.",
        "O surgimento ou agravo de sintomas adversos induzidos por expectativas negativas ou sugestões.",
        "A falha farmacocinética de um medicamento genérico em atingir níveis terapêuticos plasmáticos.",
        "A perda seletiva de participantes em estudos longitudinais após avaliações repetidas em excesso."
      ],
      correctIndex: 1,
      explanation: "Espelho do efeito placebo, o efeito nocebo mostra que expectativas negativas, comunicação alarmista ou crenças prévias podem gerar ou amplificar efeitos adversos e sofrimento reais — inclusive em controles de lista de espera."
    },
    {
      id: "pes-cri-04",
      difficulty: "facil",
      question: "Segundo Scott Lilienfeld et al. (2015), qual indicador caracteriza tipicamente práticas pseudocientíficas diante de contraevidências empíricas?",
      options: [
        "Imunidade à refutação via desculpas ad hoc e apelo prioritário a depoimentos anedóticos.",
        "Abertura dos dados brutos e revisão pública de hipóteses quando replicações não confirmam efeitos.",
        "Submissão do protocolo a ensaios clínicos randomizados com avaliadores independentes cegados.",
        "Explicitação transparente de limitações metodológicas e margens de incerteza dos resultados."
      ],
      correctIndex: 0,
      explanation: "Lilienfeld, Lynn e Lohr (2015) apontam que pseudociências blindam alegações com hipóteses ad hoc infalseáveis ('só funciona se você acreditar') e privilegiam anedotas, ao contrário da ciência autocorretiva."
    },
    {
      id: "pes-cri-05",
      difficulty: "facil",
      question: "Na leitura crítica de um ensaio de intervenção psicológica ou farmacológica, por que examinar a declaração de conflito de interesses é relevante?",
      options: [
        "Porque qualquer estudo com financiamento privado é automaticamente fraudulento e deve ser banido.",
        "Porque conflitos de interesse ocorrem apenas em pesquisas farmacêuticas e nunca em psicoterapias.",
        "Porque a ausência de conflito financeiro garante automaticamente alta validade interna ao método.",
        "Porque vínculos comerciais ou autorais podem introduzir vieses no desenho, análise ou relato."
      ],
      correctIndex: 3,
      explanation: "Conflitos de interesse (indústria farmacêutica, venda de cursos/protocolos patenteados ou lealdade teórica — allegiance bias) não invalidam o artigo por si sós, mas exigem escrutínio redobrado de protocolo, controle e desfechos."
    },
    {
      id: "pes-cri-06",
      difficulty: "facil",
      question: "O que identifica uma 'revista predatória' (predatory journal) ao avaliar a confiabilidade da fonte de um artigo científico?",
      options: [
        "Periódico de acesso aberto mantido por universidade pública com avaliação por pares rigorosa.",
        "Publicação que cobra taxas prometendo aceite rápido sem revisão por pares legítima ou rigorosa.",
        "Revista científica tradicional cuja taxa de rejeição editorial ultrapassa setenta por cento.",
        "Repositório aberto de preprints que informa explicitamente ainda não haver revisão por pares."
      ],
      correctIndex: 1,
      explanation: "Revistas predatórias exploram taxas de publicação sem controle editorial real, frequentemente ostentando métricas falsas. Checar indexações idôneas (PubMed, PsycINFO, SciELO, DOAJ) diferencia-as de periódicos sérios e preprints."
    },
    {
      id: "pes-cri-07",
      difficulty: "facil",
      question: "Como o fenômeno estatístico da 'regressão à média' ajuda a explicar por que práticas sem eficácia específica parecem funcionar em relatos informais?",
      options: [
        "Pessoas buscam ajuda no pico da crise; sintomas extremos tendem a recuar à média com o tempo.",
        "Toda intervenção psicológica provoca piora inicial obrigatória seguida de recuperação súbita.",
        "Participantes tendem a responder sempre o ponto central da escala Likert na segunda aplicação.",
        "A média populacional de sintomas diminui automaticamente sempre que dois grupos são comparados."
      ],
      correctIndex: 0,
      explanation: "Como pacientes procuram auxílio no auge do sofrimento, flutuações naturais conduzem escores extremos de volta à média habitual (Campbell & Stanley, 1963; Lilienfeld et al., 2015), criando ilusão de eficácia sem grupo controle."
    },
    {
      id: "pes-cri-08",
      difficulty: "facil",
      question: "Por que rótulos como 'terapia quântica emocional' ou 'reprogramação do DNA por vibração' configuram fortes alertas de pseudociência segundo Lilienfeld et al. (2015)?",
      options: [
        "Porque a Psicologia não dialoga interdisciplinarmente com ciências biológicas ou físicas válidas.",
        "Porque intervenções breves recentes nunca podem produzir efeitos clinicamente relevantes em saúde.",
        "Porque apropriam jargões científicos sem mecanismo plausível nem evidência controlada.",
        "Porque termos originários da física teórica são vedados em artigos publicados em língua portuguesa."
      ],
      correctIndex: 2,
      explanation: "O uso decorativo de jargão científico fora de seu domínio ('psicobabble' ou scientese; Lilienfeld et al., 2015; Sagan, 1995) busca simular autoridade técnica sem mecanismos plausíveis nem ensaios controlados."
    },
    {
      id: "pes-cri-09",
      difficulty: "medio",
      question: "Um ensaio testa uma terapia contra controle em apenas 12 sujeitos (6 por grupo) e obtém p = 0,22. Qual avaliação crítica sobre o poder estatístico é correta?",
      options: [
        "O estudo demonstra definitivamente que a nova terapia é equivalente ao controle e ineficaz.",
        "A amostra pequena gera baixo poder e alto risco de Erro Tipo II; o achado é inconclusivo.",
        "Um valor-p de 0,22 comprova probabilidade bayesiana de 78% de que a hipótese nula é verdadeira.",
        "Em amostras menores que vinte sujeitos, o Erro Tipo I desaparece e resta apenas erro aleatório."
      ],
      correctIndex: 1,
      explanation: "Estudos subdimensionados (underpowered; Cohen, 1988) têm baixa sensibilidade para detectar efeitos moderados reais; portanto, 'ausência de evidência não equivale a evidência de ausência' de efeito real."
    },
    {
      id: "pes-cri-10",
      difficulty: "medio",
      question: "Um estudo com 15.000 usuários encontra p < 0,001 a favor de um aplicativo, mas a diferença média na escala de depressão (0–63) foi de 0,4 ponto (d = 0,04). Como avaliar?",
      options: [
        "Há significância estatística pelo N enorme, mas efeito irrisório sem relevância clínica.",
        "O valor p < 0,001 assegura efeito clínico amplo independentemente da magnitude do d de Cohen.",
        "O resultado indica que mais de noventa e nove por cento dos usuários alcançaram remissão total.",
        "Amostras acima de dez mil sujeitos invalidam o cálculo do d de Cohen e exigem apenas o valor-p."
      ],
      correctIndex: 0,
      explanation: "A leitura crítica (Cohen, 1994; Wasserstein & Lazar, 2016) separa significância estatística de relevância prática: com N gigantesco, diferenças triviais cruzam p < 0,001, exigindo olhar tamanho de efeito e impacto clínico."
    },
    {
      id: "pes-cri-11",
      difficulty: "medio",
      question: "Ao auditar a seção de Resultados de um artigo, o leitor suspeita de 'p-hacking' (Simmons, Nelson & Simonsohn, 2011). Que prática define esse problema?",
      options: [
        "Pré-registrar o plano de análise e aplicar correção de Bonferroni para comparações múltiplas.",
        "Replicar um experimento independente em múltiplos centros com cálculo amostral prévio rigoroso.",
        "Explorar seletivamente exclusões, covariáveis ou subgrupos até obter p < 0,05 e omitir os demais.",
        "Reportar tamanhos de efeito e intervalos de confiança ao lado de resultados estatisticamente nulos."
      ],
      correctIndex: 2,
      explanation: "Simmons, Nelson e Simonsohn (2011) mostraram que a flexibilidade analítica não declarada (p-hacking) infla falsos positivos muito acima de 5%, gerando achados frágeis que falham em replicações independentes."
    },
    {
      id: "pes-cri-12",
      difficulty: "medio",
      question: "Qual distorção metodológica ocorre quando um artigo comete HARKing (Hypothesizing After the Results are Known — Kerr, 1998)?",
      options: [
        "Utilizar modelos hierárquicos multinível em pesquisas educacionais com estudantes agrupados.",
        "Declarar abertamente na Discussão que um achado inesperado surgiu em análise exploratória.",
        "Empregar dupla revisão por pares cegada antes da aceitação definitiva em periódico indexado.",
        "Inserir na Introdução hipóteses criadas após ver os dados, simulando previsões confirmatórias."
      ],
      correctIndex: 3,
      explanation: "Análises exploratórias são legítimas quando assumidas como tais; o HARKing (Kerr, 1998) viola o método hipotético-dedutivo ao vender descobertas pós-hoc como previsões a priori, inflando a falsa confiança nos dados."
    },
    {
      id: "pes-cri-13",
      difficulty: "medio",
      question: "Qual diferença essencial o leitor crítico deve considerar ao consultar um 'preprint' (ex.: PsyArXiv) em comparação a um artigo publicado em periódico revisado por pares?",
      options: [
        "O preprint circula antes da revisão por pares formal, exigindo cautela extra sobre seu rigor.",
        "O preprint já passou por auditoria estatística independente, faltando apenas diagramação final.",
        "Artigos revisados por pares estão completamente imunes a vieses metodológicos ou erro Tipo I.",
        "Preprints são classificados como literatura pseudocientífica e nunca podem ser publicados depois."
      ],
      correctIndex: 0,
      explanation: "Embora a revisão por pares tenha falhas, ela atua como filtro técnico relevante; preprints agilizam a divulgação científica e o debate aberto, mas ainda não passaram pelo crivo editorial independente."
    },
    {
      id: "pes-cri-14",
      difficulty: "medio",
      question: "Por que a hipótese de 'estilos de aprendizagem' fixos (visual, auditivo, cinestésico — VAK) para personalizar o ensino é classificada como neuromito pela ciência cognitiva?",
      options: [
        "Porque estudantes não apresentam diferenças individuais de atenção ou preferências subjetivas.",
        "Porque estudos controlados mostram que parear ensino ao suposto estilo não melhora a retenção.",
        "Porque evidências neurobiológicas indicam que apenas o canal auditivo consolida memória longa.",
        "Porque a prática de recuperação ativa funciona exclusivamente em crianças na educação infantil."
      ],
      correctIndex: 1,
      explanation: "Revisões controladas (como Pashler et al.) refutaram a hipótese de pareamento (meshing hypothesis) dos estilos VAK: preferências existem, mas a aprendizagem eficaz depende da estrutura do conteúdo e de práticas ativas."
    },
    {
      id: "pes-cri-15",
      difficulty: "medio",
      question: "Na leitura crítica de diretrizes clínicas segundo a APA (2006), por que uma intervenção com forte respaldo em ECRs ainda exige expertise clínica e escuta do paciente?",
      options: [
        "Porque ensaios clínicos randomizados não possuem validade interna para avaliar intervenções.",
        "Porque a opinião intuitiva do terapeuta deve sempre prevalecer sobre revisões sistemáticas.",
        "Porque evidências grupais dispensam a formulação de caso quando o diagnóstico já está definido.",
        "Porque a PBEP integra evidência, julgamento clínico e características, cultura e valores do sujeito."
      ],
      correctIndex: 3,
      explanation: "A PBEP (APA, 2006) reconhece que médias grupais orientam escolhas iniciais, mas exigem tradução clínica qualificada, aliança terapêutica e adaptação sensível à cultura, contexto e preferências singulares."
    },
    {
      id: "pes-cri-16",
      difficulty: "medio",
      question: "Ao revisar um ensaio clínico de psicoterapia, percebe-se que 45% abandonaram o grupo experimental e os autores analisaram apenas os 'completadores'. Qual risco compromete o estudo?",
      options: [
        "Aumento artificial da validade externa pela seleção dos pacientes mais aderentes ao protocolo.",
        "Eliminação completa do efeito placebo no grupo controle por redução do tamanho da amostra.",
        "Viés de atrito que superestima a eficácia, violando a análise por intenção de tratar (ITT).",
        "Elevação do risco de Erro Tipo II ao tornar os dois braços randomizados mais homogêneos."
      ],
      correctIndex: 2,
      explanation: "Analisar apenas completadores (por protocolo isolada) rompe a randomização inicial quando desistentes são os que menos melhoraram; diretrizes como CONSORT exigem análise por intenção de tratar (ITT) e transparência nas perdas."
    },
    {
      id: "pes-cri-17",
      difficulty: "dificil",
      question: "Qual leitura do resultado 'p = 0,03' evita a falácia da transposição da condicional segundo a declaração da American Statistical Association (Wasserstein & Lazar, 2016)?",
      options: [
        "Há probabilidade exata de 3% de que a hipótese nula seja verdadeira diante dos dados obtidos.",
        "Há probabilidade de 97% de que uma replicação independente reproduza significância estatística.",
        "O tratamento produziu redução sintomática clinicamente relevante em 97% dos pacientes tratados.",
        "Assumindo verdadeira a hipótese nula, há 3% de chance de dados tão ou mais extremos."
      ],
      correctIndex: 3,
      explanation: "Wasserstein e Lazar (2016) reiteram que p = 0,03 significa P(dados extremos | H0) = 0,03, jamais P(H0 | dados) nem probabilidade de replicação. Confundir as duas condicionais é um dos erros mais comuns na leitura de artigos."
    },
    {
      id: "pes-cri-18",
      difficulty: "dificil",
      question: "Segundo a revisão crítica de Scott Lilienfeld (2007) sobre 'tratamentos psicológicos que causam dano', qual exemplo ilustra uma intervenção intuitiva que pode agravar desfechos?",
      options: [
        "Terapia de Exposição e Prevenção de Resposta adaptada colaborativamente em adultos com TOC.",
        "Primeiros Cuidados Psicológicos estruturados respeitando o ritmo de fala de sobreviventes.",
        "Debriefing compulsório pós-trauma e programas punitivos amedrontadores 'Scared Straight'.",
        "Monitoramento rotineiro de resultados (ROM) aliado à terapia cognitivo-comportamental padrão."
      ],
      correctIndex: 2,
      explanation: "Lilienfeld (2007) documentou evidências de iatrogenia (dano direto) em intervenções como debriefing compulsório pós-trauma (que pode agravar TEPT) e programas amedrontadores 'Scared Straight' (que elevam reincidência)."
    },
    {
      id: "pes-cri-19",
      difficulty: "dificil",
      question: "Ao ler um ensaio clínico que compara uma psicoterapia nova apenas a uma 'lista de espera' (waitlist), por que o leitor crítico deve cautelar-se frente a um tamanho de efeito muito alto?",
      options: [
        "Listas de espera inflacionam efeitos por não controlar atenção/expectativa e gerar nocebo.",
        "Listas de espera constituem o comparador mais conservador e exigente da psicologia clínica.",
        "Ensaios com lista de espera garantem duplo-cegamento perfeito entre terapeutas e participantes.",
        "Controles de lista de espera impedem o uso de análise por intenção de tratar no pós-teste final."
      ],
      correctIndex: 0,
      explanation: "Comparadores de lista de espera deixam o grupo controle sem cuidado enquanto espera, podendo até retardar remissão natural (efeito nocebo) e superestimar o efeito frente a controles ativos ou cuidados usuais."
    },
    {
      id: "pes-cri-20",
      difficulty: "dificil",
      question: "Um promotor de uma terapia sem evidências rebate críticas dizendo: 'Você não consegue provar que minha técnica NÃO funciona; logo, ela é válida'. Qual falácia lógica foi usada?",
      options: [
        "Falácia ecológica, ao extrapolar correlações populacionais agregadas para casos individuais.",
        "Inversão do ônus da prova com apelo à ignorância, transferindo o dever de comprovação ao crítico.",
        "Falácia da conjunção probabilística, ao julgar dois eventos juntos mais prováveis que um só.",
        "Viés de sobrevivência estatística, ao excluir estudos nulos durante o cálculo de uma metanálise."
      ],
      correctIndex: 1,
      explanation: "Como destacam Carl Sagan (1995) e Lilienfeld et al. (2015), provar uma negativa universal é quase impossível; em ciência e ética em saúde, o ônus da prova cabe a quem alega eficácia e segurança de uma intervenção."
    },
    {
      id: "pes-cri-21",
      difficulty: "dificil",
      question: "Na análise crítica de John Ioannidis (2005) e da crise de replicabilidade, o que caracteriza a 'maldição do vencedor' (Erro Tipo M) em estudos subdimensionados?",
      options: [
        "Estudos pequenos subestimam sistematicamente o tamanho de efeito verdadeiro da população.",
        "Com baixo poder, só estimativas infladas pelo ruído cruzam p < 0,05, exagerando efeitos publicados.",
        "Amostras muito grandes distorcem o intervalo de confiança, reduzindo o poder estatístico real.",
        "O Erro Tipo M ocorre exclusivamente quando um estudo pré-registrado confirma a hipótese nula."
      ],
      correctIndex: 1,
      explanation: "Em amostras pequenas com alto ruído amostral, os poucos resultados que atingem p < 0,05 tendem a superestimar drasticamente a magnitude real (Erro Tipo M / maldição do vencedor), encolhendo em replicações robustas (Ioannidis, 2005)."
    },
    {
      id: "pes-cri-22",
      difficulty: "dificil",
      question: "Por que depoimentos sinceros e entusiasmados de pacientes satisfeitos são insuficientes para validar cientificamente a eficácia específica de uma técnica psicológica?",
      options: [
        "Porque a percepção subjetiva do paciente não tem valor clínico no acompanhamento psicoterápico.",
        "Porque a ciência psicológica admite apenas biomarcadores fisiológicos para mensurar melhora.",
        "Porque relatos individuais só são aceitos quando publicados em revistas de revisão por pares.",
        "Porque não isolam o efeito específico de remissão natural, regressão à média e placebo."
      ],
      correctIndex: 3,
      explanation: "O relato do paciente é vital no cuidado clínico, mas não basta para inferência causal científica (Lilienfeld et al., 2015): sem controles, confunde-se efeito da técnica com remissão natural, placebo, regressão à média e esforço justificado."
    },
    {
      id: "pes-cri-23",
      difficulty: "dificil",
      question: "À luz do Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005) e da Resolução CFP nº 01/1999, qual postura é exigida frente a práticas sem respaldo científico?",
      options: [
        "Pode-se associar práticas esotéricas ao título de psicólogo mediante consentimento escrito prévio.",
        "O CFP proíbe psicólogos de debaterem ou avaliarem criticamente técnicas clínicas internacionais.",
        "Deve-se atuar com técnicas reconhecidas, vedando charlatanismo e terapias prejudiciais.",
        "A autonomia profissional autoriza prometer cura garantida desde que o serviço seja gratuito."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética (arts. 1º e 2º, CFP nº 10/2005) exige serviços baseados em conhecimento científico da Psicologia e proíbe induzir convicções ou associar o título a práticas não reconhecidas; a CFP nº 01/1999 veda 'terapias de conversão'."
    },
    {
      id: "pes-cri-24",
      difficulty: "dificil",
      question: "Qual falácia causal ocorre quando alguém afirma 'usei um amuleto ontem e minha enxaqueca sumiu hoje, logo o amuleto curou a dor'?",
      options: [
        "Falácia 'post hoc ergo propter hoc' ('depois disso, logo por causa disso').",
        "Falácia da equivalência tau na estimação da consistência interna de itens.",
        "Viés de retrotradução semântica na adaptação transcultural de escalas clínicas.",
        "Falácia da divisão arbitrária de variáveis contínuas em categorias dicotômicas."
      ],
      correctIndex: 0,
      explanation: "A precedência temporal é condição necessária para causalidade, mas nunca suficiente (Stanovich, 2019; Lilienfeld et al., 2015); presumir relação causal apenas pela sequência no tempo define a falácia post hoc ergo propter hoc."
    }
  ];

  q["pes-problema-projetos"] = [
    {
      id: "pes-prj-01",
      difficulty: "facil",
      question: "Segundo os critérios FINER e os manuais de metodologia (Creswell & Creswell, 2021; Gil, 2022), o que caracteriza um bom problema de pesquisa para um TCC?",
      options: [
        "Ser claro, bem delimitado, relevante, ético e factível dentro do prazo e recursos disponíveis.",
        "Ser o mais abrangente possível para contemplar toda a história da Psicologia numa só pergunta.",
        "Embutir juízo moral prévio na pergunta para orientar a conclusão desejada desde a introdução.",
        "Evitar diálogo com a literatura existente para assegurar ineditismo absoluto sem marco teórico."
      ],
      correctIndex: 0,
      explanation: "Os critérios FINER (Factível, Interessante, Novo, Ético e Relevante) e Gil (2022) destacam que o problema deve delimitar fenômeno, população e contexto, mantendo exequibilidade e diálogo com a literatura."
    },
    {
      id: "pes-prj-02",
      difficulty: "facil",
      question: "Como se articulam o objetivo geral e os objetivos específicos no alinhamento metodológico ('fio condutor') de um projeto de pesquisa?",
      options: [
        "O objetivo geral descreve os resultados finais e os específicos listam os autores da revisão.",
        "Os objetivos específicos abrem temas paralelos desconectados do problema para ampliar o TCC.",
        "O objetivo geral define o orçamento financeiro e os específicos substituem a seção de Método.",
        "O objetivo geral expressa a meta ampla do problema e os específicos a desdobram em etapas."
      ],
      correctIndex: 3,
      explanation: "Formulados com verbos no infinitivo coerentes com a abordagem (ex.: 'comparar' no quanti; 'compreender' no quali), os objetivos específicos funcionam como degraus operacionais cujo cumprimento realiza o objetivo geral."
    },
    {
      id: "pes-prj-03",
      difficulty: "facil",
      question: "O que designa o acrônimo IMRaD, estrutura padronizada pela maioria dos periódicos empíricos em Psicologia e pelo Manual da APA (7ª ed.)?",
      options: [
        "Índice, Mensuração, Revisão narrativa, Anexos e Declaração ética.",
        "Investigação, Modelo teórico, Randomização, Amostra e Discussão.",
        "Introdução, Método, Resultados e Discussão do artigo empírico.",
        "Introdução, Metanálise, Referências, Autoria e Identificador DOI."
      ],
      correctIndex: 2,
      explanation: "A estrutura IMRaD (APA, 2020) responde em sequência lógica: por que se pesquisou (Introdução), como se conduziu (Método), o que se encontrou (Resultados) e qual o sentido e limites dos achados (Discussão)."
    },
    {
      id: "pes-prj-04",
      difficulty: "facil",
      question: "De acordo com a 7ª edição do Manual da APA (2020), como deve ser citada no corpo do texto uma obra com três ou mais autores (ex.: Silva, Costa e Mendes, 2023)?",
      options: [
        "Listando todos os sobrenomes na primeira citação e usando 'et al.' apenas a partir da segunda.",
        "Usando 'et al.' já na primeira citação — por exemplo, (Silva et al., 2023) ou Silva et al. (2023).",
        "Escrevendo todos os sobrenomes em caixa alta obrigatória — (SILVA ET AL., 2023) — padrão APA.",
        "Omitindo o ano de publicação na primeira ocorrência e indicando somente o sobrenome principal."
      ],
      correctIndex: 1,
      explanation: "A APA 7ª ed. (2020) simplificou citações de 3+ autores adotando 'et al.' desde a primeira menção (exceto para desfazer ambiguidades). Sobrenomes em caixa alta dentro dos parênteses pertenciam a tradições da ABNT, não da APA."
    },
    {
      id: "pes-prj-05",
      difficulty: "facil",
      question: "Em que momento um projeto de TCC empírico envolvendo seres humanos no Brasil deve ser submetido à Plataforma Brasil (Sistema CEP/CONEP)?",
      options: [
        "Após o encerramento da coleta de dados, anexando as planilhas anônimas para conferência final.",
        "Na semana anterior à defesa perante a banca examinadora para incluir o número do parecer na ata.",
        "Somente quando o estudante pretender submeter posteriormente o artigo a periódico internacional.",
        "Obrigatoriamente antes de recrutar participantes ou coletar dados, aguardando parecer aprovado."
      ],
      correctIndex: 3,
      explanation: "O sistema CEP/CONEP (Resoluções CNS 466/2012 e 510/2016) exige aprovação prévia antes do início de qualquer coleta; o cronograma na Plataforma Brasil deve explicitar que a coleta só inicia após o parecer consubstanciado."
    },
    {
      id: "pes-prj-06",
      difficulty: "facil",
      question: "Qual conjunto de argumentos deve compor a seção de 'Justificativa' de um projeto de pesquisa ou TCC em Psicologia?",
      options: [
        "Relevância científica (lacunas na literatura), relevância social/clínica e viabilidade do estudo.",
        "Relato pessoal das dificuldades de cronograma enfrentadas pelo estudante durante a graduação.",
        "Apresentação antecipada das tabelas de resultados e das conclusões definitivas da pesquisa.",
        "Transcrição literal do Termo de Consentimento Livre e Esclarecido e da carta de anuência."
      ],
      correctIndex: 0,
      explanation: "A justificativa (Gil, 2022; Creswell & Creswell, 2021) fundamenta por que investigar o problema vale a pena, articulando lacuna teórica/empírica, impacto social ou profissional e exequibilidade do delineamento."
    },
    {
      id: "pes-prj-07",
      difficulty: "facil",
      question: "Na documentação ética submetida à Plataforma Brasil em projetos com crianças e adolescentes, qual diferença separa o TCLE do TALE?",
      options: [
        "O TCLE aplica-se a estudos quantitativos; o TALE aplica-se somente a estudos qualitativos.",
        "O TCLE registra o consentimento dos responsáveis; o TALE, o assentimento acessível ao menor.",
        "O TALE assinado por crianças acima de sete anos substitui o consentimento dos responsáveis.",
        "Ambos são documentos institucionais assinados pelo diretor da escola em substituição à anuência."
      ],
      correctIndex: 1,
      explanation: "Pelas Resoluções CNS 466/2012 e 510/2016, menores de 18 anos precisam tanto do consentimento dos pais/responsáveis (TCLE) quanto do próprio assentimento em linguagem lúdica ou acessível à idade (TALE)."
    },
    {
      id: "pes-prj-08",
      difficulty: "facil",
      question: "Qual prática configura plágio acadêmico (inclusive na forma de plágio mosaico ou patchwriting), violando a integridade científica na redação do TCC?",
      options: [
        "Elaborar síntese autoral crítica de múltiplos estudos indicando corretamente autor e ano no texto.",
        "Inserir citação direta curta entre aspas acompanhada de sobrenome, ano e número exato da página.",
        "Copiar trechos ou trocar poucos sinônimos preservando estrutura alheia sem dar crédito à fonte.",
        "Recorrer à revisão gramatical orientada para aprimorar clareza e coesão do próprio manuscrito."
      ],
      correctIndex: 2,
      explanation: "Segundo o Manual da APA (2020), trocar apenas palavras por sinônimos mantendo a estrutura argumentativa original sem crédito caracteriza plágio mosaico. A paráfrase legítima reescreve com voz própria e cita a fonte."
    },
    {
      id: "pes-prj-09",
      difficulty: "medio",
      question: "Na estrutura IMRaD e nas diretrizes JARS da APA (Appelbaum et al., 2018), qual critério central orienta a redação da seção de 'Método'?",
      options: [
        "Discutir implicações clínicas amplas e confrontar resultados com estudos prévios da área.",
        "Apresentar os principais gráficos estatísticos, valores-p e tamanhos de efeito encontrados.",
        "Defender teoricamente a relevância histórica do tema desde os autores fundadores clássicos.",
        "Detalhar delineamento, participantes, medidas, ética e análise com rigor para replicação."
      ],
      correctIndex: 3,
      explanation: "A seção de Método (APA, 2020; Appelbaum et al., 2018) tem como critério de ouro transparência e replicabilidade: especifica quem participou, como os dados foram produzidos e tratados, sem antecipar resultados."
    },
    {
      id: "pes-prj-10",
      difficulty: "medio",
      question: "Segundo a 7ª edição das normas da APA (2020), qual regra diferencia a formatação de uma citação direta curta de uma citação direta longa?",
      options: [
        "Citações curtas têm até 3 linhas e vão em itálico; longas excedem 3 linhas e usam fonte menor.",
        "A APA 7ª edição proíbe citações diretas literais, admitindo exclusivamente paráfrases indiretas.",
        "Menos de 40 palavras vai no parágrafo entre aspas; 40 ou mais, bloco recuado sem aspas.",
        "Citações em bloco recuado dispensam indicação do número da página por constarem nas Referências."
      ],
      correctIndex: 2,
      explanation: "Na APA 7ª ed. (2020), o limiar é de 40 palavras (e não 3 linhas, critério da ABNT): abaixo de 40 palavras integra-se entre aspas; a partir de 40 palavras usa-se bloco recuado (1,27 cm) sem aspas, sempre com autor, ano e página."
    },
    {
      id: "pes-prj-11",
      difficulty: "medio",
      question: "Quais duas atualizações marcantes foram consolidadas pela 7ª edição da APA (2020) na lista de Referências em relação à 6ª edição?",
      options: [
        "Remoção da cidade/estado da editora em livros e padronização do DOI como URL https://doi.org/.",
        "Inclusão obrigatória do local da editora em artigos e remoção de links DOI em revistas digitais.",
        "Substituição da ordenação alfabética por ordem numérica de aparição conforme o estilo Vancouver.",
        "Uso obrigatório de caixa alta integral em todos os títulos de periódicos e omissão do volume."
      ],
      correctIndex: 0,
      explanation: "A APA 7ª ed. (2020) simplificou a lista de Referências eliminando o local da editora nos livros, retirando a expressão 'Recuperado de' antes de URLs estáveis e padronizando DOIs como hiperlinks https://doi.org/..."
    },
    {
      id: "pes-prj-12",
      difficulty: "medio",
      question: "Na submissão de projetos psicológicos à Plataforma Brasil, por que a Resolução CNS nº 510/2016 complementa decisivamente a Resolução CNS nº 466/2012?",
      options: [
        "Porque isenta todos os projetos de Psicologia de apresentar carta de anuência e cronograma.",
        "Porque adequa a ética às Ciências Humanas, contemplando métodos qualitativos e gradação de riscos.",
        "Porque autoriza iniciar a coleta de entrevistas qualitativas enquanto o CEP analisa o protocolo.",
        "Porque restringe o sistema CEP/CONEP a ensaios clínicos randomizados com fármacos controlados."
      ],
      correctIndex: 1,
      explanation: "A CNS 510/2016 adequou a avaliação ética às Ciências Humanas e Sociais (respeitando métodos qualitativos, formas diversificadas de registro do consentimento e gradação de riscos), mantendo exigência de aprovação prévia."
    },
    {
      id: "pes-prj-13",
      difficulty: "medio",
      question: "O que caracteriza o 'autoplágio' (reciclagem indevida de texto ou dados) segundo o Manual da APA (2020) e por que compromete a ciência?",
      options: [
        "Citar transparentemente um artigo anterior de sua própria autoria seguindo as normas autor-data.",
        "Reescrever parágrafos do próprio projeto de qualificação ao elaborar o relatório final do TCC.",
        "Reapresentar trechos ou dados próprios publicados como inéditos sem citação adequada.",
        "Utilizar o mesmo referencial teórico de base em dois estudos distintos com amostras independentes."
      ],
      correctIndex: 2,
      explanation: "O Manual da APA (2020) alerta que apresentar trabalho próprio já publicado como novo engana leitores e pode duplicar amostras em metanálises; retomar ideias ou dados prévios exige transparência e citação explícita."
    },
    {
      id: "pes-prj-14",
      difficulty: "medio",
      question: "Na redação de artigos e TCCs no padrão IMRaD, qual separação funcional distingue a seção de 'Resultados' da seção de 'Discussão'?",
      options: [
        "Resultados apresentam interpretações teóricas amplas; Discussão exibe as tabelas brutas iniciais.",
        "Resultados relatam objetivamente os achados; Discussão os interpreta frente à literatura e limites.",
        "A Discussão deve omitir limitações metodológicas para não enfraquecer a defesa perante a banca.",
        "Ambas repetem as mesmas tabelas numéricas, diferindo apenas pelo uso do tempo verbal futuro."
      ],
      correctIndex: 1,
      explanation: "Na estrutura IMRaD (APA, 2020; Bem, 1995), Resultados reportam com clareza os achados empíricos sem especulação excessiva, enquanto a Discussão dialoga com estudos prévios, aponta implicações e explicita limitações."
    },
    {
      id: "pes-prj-15",
      difficulty: "medio",
      question: "Em projetos de pesquisa qualitativos exploratórios ou fenomenológicos em Psicologia, como se trata adequadamente a formulação de 'hipóteses'?",
      options: [
        "É obrigatório formular hipóteses nulas estatísticas com alfa fixado em 0,05 mesmo sem números.",
        "Projetos qualitativos dispensam problema de pesquisa, objetivos e revisão bibliográfica inicial.",
        "Hipóteses qualitativas devem ser idênticas às de ensaios clínicos randomizados farmacológicos.",
        "Costuma-se adotar questões norteadoras e pressupostos abertos, evitando engessar o campo."
      ],
      correctIndex: 3,
      explanation: "Enquanto estudos quantitativos confirmatórios formulam hipóteses testáveis a priori (Creswell & Creswell, 2021), estudos qualitativos exploratórios costumam utilizar questões norteadoras e pressupostos reflexivos abertos."
    },
    {
      id: "pes-prj-16",
      difficulty: "medio",
      question: "Qual orientação da APA 7ª edição (2020) regula o uso de 'citações de fontes secundárias' (citação de citação, como 'Freud, 1915, citado em Laplanche & Pontalis, 2001')?",
      options: [
        "Usar com parcimônia quando o original é inacessível, listando nas Referências só a obra lida.",
        "Preferir fontes secundárias sempre que possível para sintetizar rapidamente obras clássicas.",
        "Incluir na lista de Referências somente o autor original não lido e omitir o livro consultado.",
        "Proibir integralmente qualquer citação secundária, mesmo para manuscritos históricos esgotados."
      ],
      correctIndex: 0,
      explanation: "A APA 7ª ed. (2020) recomenda consultar fontes primárias para evitar distorções; quando a fonte secundária for inevitável, citam-se ambas no texto e inclui-se nas Referências apenas a fonte efetivamente lida."
    },
    {
      id: "pes-prj-17",
      difficulty: "dificil",
      question: "Na lista de Referências de um artigo científico periódico segundo a APA 7ª edição (2020), qual modelo aplica corretamente autoria, capitalização, itálico e DOI?",
      options: [
        "SILVA, M. A. (2022). Ansiedade Em Universitários: Uma Revisão. Psicologia: Ciência e Profissão, 42, e234567. DOI: 10.1590/1982-3703003234567.",
        "Silva, M. A. (2022). Ansiedade em universitários: Uma revisão. *Psicologia: Ciência e Profissão*, *42*, e234567. https://doi.org/10.1590/1982",
        "Silva, Maria A. (2022). *Ansiedade em universitários: Uma revisão*. Psicologia: Ciência e Profissão, v. 42. Recuperado de https://doi.org/10.1590/1982",
        "(2022) Silva, M. A. ANSIEDADE EM UNIVERSITÁRIOS: UMA REVISÃO. *Psicologia: Ciência e Profissão*, 42, p. 1-15. https://doi.org/10.1590/19823703"
      ],
      correctIndex: 1,
      explanation: "Na APA 7ª ed. (2020): sobrenome seguido de iniciais (sem caixa alta integral), título do artigo em sentence case sem itálico, periódico e volume em itálico, e DOI no formato URL completo https://doi.org/..."
    },
    {
      id: "pes-prj-18",
      difficulty: "dificil",
      question: "Qual prática editorial questionável associada ao produtivismo acadêmico é criticada sob a denominação de 'salami slicing' (publicação fatiada)?",
      options: [
        "Dividir uma revisão sistemática extensa em capítulos didáticos de um manual universitário.",
        "Publicar nota de errata corrigindo erro tipográfico em uma tabela após a divulgação do artigo.",
        "Fragmentar artificialmente dados de um só estudo em artigos mínimos para inflar publicações.",
        "Apresentar achados preliminares em congresso científico antes de submeter o artigo completo."
      ],
      correctIndex: 2,
      explanation: "O salami slicing (APA, 2020) fatiou uma mesma coleta em múltiplos artigos redundantes apenas para aumentar contagem curricular, desperdiçando revisão por pares e arriscando dupla contagem em metanálises."
    },
    {
      id: "pes-prj-19",
      difficulty: "dificil",
      question: "Ao preencher o cadastro na Plataforma Brasil, por que escrever 'esta pesquisa não oferece nenhum risco aos participantes' costuma gerar pendência imediata no CEP?",
      options: [
        "Porque o sistema CEP/CONEP aprova apenas estudos que envolvam intervenções clínicas invasivas.",
        "Porque pesquisas com questionários psicológicos são classificadas sempre como risco máximo.",
        "Porque as normas proíbem descrever benefícios potenciais junto com a seção de riscos do estudo.",
        "Porque toda pesquisa humana envolve algum risco que exige plano concreto de mitigação."
      ],
      correctIndex: 3,
      explanation: "As Resoluções CNS 466/2012 e 510/2016 reconhecem não haver risco absolutamente zero: até questionários simples envolvem riscos mínimos (cansaço, desconforto emocional ou quebra acidental de sigilo), exigindo medidas de mitigação e acolhimento."
    },
    {
      id: "pes-prj-20",
      difficulty: "dificil",
      question: "Na APA 7ª edição (2020), quando dois artigos do mesmo ano compartilham o primeiro autor mas têm coautores distintos (Souza, Lima & Rocha, 2024; Souza, Pereira & Alves, 2024), como citá-los?",
      options: [
        "Adicionar sobrenomes necessários antes de 'et al.': (Souza, Lima, et al., 2024) e (Souza, Pereira, et al., 2024).",
        "Empregar letras minúsculas após o ano: (Souza et al., 2024a) e (Souza et al., 2024b) mesmo com coautores distintos.",
        "Excluir obrigatoriamente uma das duas referências do manuscrito para eliminar qualquer colisão de sobrenomes.",
        "Citar apenas o sobrenome do último coautor de cada artigo omitindo o primeiro autor para diferenciar as obras."
      ],
      correctIndex: 0,
      explanation: "Na APA 7ª ed. (2020), letras 'a' e 'b' após o ano servem somente quando toda a autoria é idêntica; quando apenas o primeiro autor coincide e 'et al.' gera ambiguidade, acrescentam-se sobrenomes até diferenciar as referências."
    },
    {
      id: "pes-prj-21",
      difficulty: "dificil",
      question: "Na submissão de um projeto de pesquisa à Plataforma Brasil para coleta em uma escola pública ou hospital, qual combinação documental é indispensável para evitar pendência?",
      options: [
        "Folha de Rosto assinada, Carta de Anuência institucional, projeto completo, instrumentos e TCLE.",
        "Apenas o resumo de uma página do projeto e a declaração pessoal de risco zero do orientador.",
        "Termo de Assentimento assinado previamente pelos alunos antes da apreciação do Comitê de Ética.",
        "Relatório estatístico piloto coletado na escola para provar ao CEP que a amostra é cooperativa."
      ],
      correctIndex: 0,
      explanation: "Na Plataforma Brasil, a tramitação exige Folha de Rosto assinada pela instituição proponente, Carta de Anuência da coparticipante (escola/hospital), projeto detalhado, instrumentos, TCLE/TALE e cronograma iniciando coleta após aprovação."
    },
    {
      id: "pes-prj-22",
      difficulty: "dificil",
      question: "Na redação científica segundo a APA 7ª edição (2020), qual princípio orienta a linguagem livre de vieses (bias-free language) ao referir-se a participantes com transtornos ou deficiências?",
      options: [
        "Empregar rótulos substantivados pela condição ('os esquizofrênicos') para concisão gramatical.",
        "Omitir características sociodemográficas da amostra no Método para assegurar neutralidade total.",
        "Substituir termos diagnósticos precisos por expressões vagas como 'pessoas com problemas nervosos'.",
        "Usar linguagem específica e respeitosa, centrada na pessoa ou na autoidentificação grupal."
      ],
      correctIndex: 3,
      explanation: "O capítulo de linguagem livre de vieses da APA 7ª ed. (2020) orienta especificidade descritiva e respeito — usando linguagem centrada na pessoa ('pessoas com esquizofrenia') ou respeitando a autoidentificação comunitária (ex.: identidade autista)."
    },
    {
      id: "pes-prj-23",
      difficulty: "dificil",
      question: "Em um projeto de TCC que realiza coleta online por formulários digitais, quais cuidados são exigidos pelo Ofício Circular nº 2/2021 da CONEP para pesquisas em ambiente virtual?",
      options: [
        "Dispensar o registro do consentimento porque formulários digitais não envolvem risco presencial.",
        "Garantir registro e guarda do TCLE, explicar riscos virtuais e baixar dados da nuvem ao finalizar.",
        "Manter os dados identificáveis permanentemente em planilha aberta na nuvem para Ciência Aberta.",
        "Solicitar foto do documento oficial de identidade via aplicativo comum para confirmar maioridade."
      ],
      correctIndex: 1,
      explanation: "O Ofício Circular nº 2/2021 da CONEP orienta pesquisas em ambiente virtual: orientar o participante a guardar cópia do TCLE, informar limites de segurança digital, minimizar dados pessoais e remover registros da nuvem após a coleta."
    },
    {
      id: "pes-prj-24",
      difficulty: "dificil",
      question: "Ao definir palavras-chave (keywords) para um TCC ou artigo em Psicologia, qual estratégia maximiza sua recuperação em bases científicas e revisões sistemáticas?",
      options: [
        "Repetir literalmente frases inteiras do título acompanhadas de termos genéricos como 'pesquisa'.",
        "Criar expressões autorais inéditas que ainda não figurem em nenhum tesauro ou base indexada.",
        "Selecionar termos padronizados de vocabulários controlados (DeCS/MeSH ou APA Thesaurus).",
        "Incluir o nome da universidade, da cidade e do orientador para facilitar busca institucional."
      ],
      correctIndex: 2,
      explanation: "Escolher palavras-chave alinhadas a vocabulários controlados (como DeCS/BVS-Psi, MeSH e APA Thesaurus of Psychological Index Terms) conecta diretamente o trabalho às estratégias de busca usadas por pesquisadores e revisores."
    }
  ];
})();
