(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.TF_BANK = window.PsicoQuest.TF_BANK || [];
  window.PsicoQuest.MATCH_BANK = window.PsicoQuest.MATCH_BANK || [];
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];

  /* =========================================================================
     1. TRUE / FALSE BANK 2 (120 itens: tf2-001 .. tf2-120)
        60 Verdadeiros / 60 Falsos | 40 faceis / 40 medios / 40 dificeis
     ========================================================================= */
  var bank2TF = [
    /* ===== JURIDICA & FORENSE (20 itens: tf2-001 .. tf2-020) ===== */
    {
      id: "tf2-001",
      approachId: "juridica",
      levelIds: ["jur-teoria-fundamentos"],
      difficulty: "facil",
      statement: "Na atuação em Psicologia Jurídica, o perito nomeado pelo juiz deve manter autonomia técnica e imparcialidade, não se subordinando às expectativas de nenhuma das partes do processo.",
      isTrue: true,
      explanation: "O perito judicial atua como auxiliar da Justiça com rigor técnico e independência científica, respondendo aos quesitos sem favorecer autor ou réu."
    },
    {
      id: "tf2-002",
      approachId: "juridica",
      levelIds: ["jur-teoria-fundamentos"],
      difficulty: "medio",
      statement: "Segundo a Resolução CFP nº 08/2010, o psicólogo que já atende um cliente em psicoterapia pode atuar simultaneamente como perito judicial no processo de guarda desse mesmo paciente.",
      isTrue: false,
      explanation: "A Resolução CFP nº 08/2010 veda expressamente o acúmulo de papéis entre psicoterapeuta e perito judicial, pois conflita com o sigilo clínico e a imparcialidade pericial."
    },
    {
      id: "tf2-003",
      approachId: "juridica",
      levelIds: ["jur-teoria-fundamentos"],
      difficulty: "dificil",
      statement: "Conforme a Resolução CFP nº 08/2010, o assistente técnico contratado por uma das partes deve limitar-se a analisar tecnicamente o processo e os procedimentos periciais, sendo vedado realizar atendimento psicoterapêutico ou interferir na coleta de dados do perito.",
      isTrue: true,
      explanation: "O assistente técnico formula quesitos, acompanha metodologicamente o trabalho quando cabível e emite parecer técnico crítico, preservando a ética profissional e o sigilo."
    },
    {
      id: "tf2-004",
      approachId: "juridica",
      levelIds: ["jur-teoria-pericia"],
      difficulty: "facil",
      statement: "Na Lei nº 13.431/2017, a Escuta Especializada ocorre na rede de proteção com foco no cuidado e acolhimento, enquanto o Depoimento Especial ocorre perante autoridade policial ou judiciária para produção de prova.",
      isTrue: true,
      explanation: "A Lei 13.431/2017 distingue claramente Escuta Especializada (proteção/cuidado na rede) e Depoimento Especial (procedimento judicial protegido para evitar revitimização)."
    },
    {
      id: "tf2-005",
      approachId: "juridica",
      levelIds: ["jur-teoria-pericia"],
      difficulty: "medio",
      statement: "Em entrevistas forenses com crianças ou testemunhas, perguntas fechadas e sugestivas são as mais indicadas porque garantem relatos mais fidedignos e precisos.",
      isTrue: false,
      explanation: "Estudos sobre psicologia do testemunho mostram que perguntas sugestivas distorcem a memória e induzem falsas lembranças; priorizam-se perguntas abertas e convites narrativos livres."
    },
    {
      id: "tf2-006",
      approachId: "juridica",
      levelIds: ["jur-teoria-pericia"],
      difficulty: "dificil",
      statement: "Ao elaborar um laudo pericial judicial segundo a Resolução CFP nº 06/2019, o psicólogo deve determinar diretamente a sentença jurídica final sobre a guarda ou condenação, substituindo a decisão do magistrado.",
      isTrue: false,
      explanation: "O laudo psicológico subsidia a decisão judicial com análise técnica fundamentada dentro do saber psicológico, mas a sentença jurídica cabe exclusivamente ao magistrado."
    },
    {
      id: "tf2-007",
      approachId: "juridica",
      levelIds: ["jur-teoria-familia-direito"],
      difficulty: "facil",
      statement: "No Brasil, a guarda compartilhada pressupõe necessariamente que a criança divida exatamente metade dos dias da semana na casa de cada genitor, em alternância rígida.",
      isTrue: false,
      explanation: "Na guarda compartilhada, ambos os pais compartilham responsabilidades e decisões sobre a vida do filho, com uma base de moradia definida conforme o melhor interesse da criança; a alternância rígida caracteriza a guarda alternada."
    },
    {
      id: "tf2-008",
      approachId: "juridica",
      levelIds: ["jur-teoria-familia-direito"],
      difficulty: "medio",
      statement: "A chamada 'Síndrome de Alienação Parental' (SAP), proposta originalmente por Richard Gardner, não possui reconhecimento nos manuais diagnósticos DSM-5-TR nem CID-11 e sofre fortes críticas científicas e éticas do CFP.",
      isTrue: true,
      explanation: "A comunidade científica internacional e o CFP apontam falta de validade empírica na 'SAP' e alertam para o risco de seu uso apressado silenciar denúncias reais de violência contra crianças e mulheres."
    },
    {
      id: "tf2-009",
      approachId: "juridica",
      levelIds: ["jur-teoria-familia-direito"],
      difficulty: "dificil",
      statement: "A mediação familiar judicial busca impor um acordo obrigatório mesmo quando há assimetria grave de poder ou violência doméstica ativa entre os ex-cônjuges.",
      isTrue: false,
      explanation: "A mediação exige voluntariedade e equilíbrio mínimo de diálogo; situações de violência doméstica ativa contraindicam sessões conjuntas pelo risco à integridade da vítima."
    },
    {
      id: "tf2-010",
      approachId: "juridica",
      levelIds: ["jur-teoria-criminologia"],
      difficulty: "facil",
      statement: "A Justiça Restaurativa propõe olhar o conflito ou crime não apenas como violação de uma norma estatal, mas como ruptura de relações, buscando responsabilização ativa e reparação de danos.",
      isTrue: true,
      explanation: "Práticas restaurativas envolvem diálogo seguro e voluntário entre afetados, comunidade e ofensor quando cabível, priorizando reparação e reconstrução de laços."
    },
    {
      id: "tf2-011",
      approachId: "juridica",
      levelIds: ["jur-teoria-criminologia"],
      difficulty: "medio",
      statement: "A Teoria da Rotulação (Labeling Approach) na Criminologia Crítica sustenta que a criminalidade é um traço biológico inato detectável por medidas físicas do crânio.",
      isTrue: false,
      explanation: "O Labeling Approach (Becker, Goffman) analisa como processos sociais e seletividade penal atribuem o rótulo de 'desviante', em oposição frontal ao determinismo biológico lombrosiano."
    },
    {
      id: "tf2-012",
      approachId: "juridica",
      levelIds: ["jur-teoria-criminologia"],
      difficulty: "dificil",
      statement: "O Conselho Federal de Psicologia critica o uso do exame criminológico como instrumento determinista de previsão de 'periculosidade futura', defendendo avaliações contextualizadas e comprometidas com os direitos humanos.",
      isTrue: true,
      explanation: "Não há base científica que permita prever deterministicamente reincidência apenas por traços internos; o CFP orienta avaliações que considerem trajetória, saúde mental e rede de apoio no cárcere."
    },
    {
      id: "tf2-013",
      approachId: "juridica",
      levelIds: ["jur-problema-infancia-eca"],
      difficulty: "facil",
      statement: "Pelo Estatuto da Criança e do Adolescente (ECA), a pobreza ou carência material da família constitui motivo suficiente para a destituição do poder familiar.",
      isTrue: false,
      explanation: "O art. 23 do ECA proíbe expressamente a perda ou suspensão do poder familiar por falta de recursos materiais, determinando a inclusão da família em políticas de assistência."
    },
    {
      id: "tf2-014",
      approachId: "juridica",
      levelIds: ["jur-problema-infancia-eca"],
      difficulty: "medio",
      statement: "No ECA, o acolhimento institucional ou familiar é medida provisória e excepcional, devendo priorizar a reintegração à família de origem ou extensa antes da colocação em família substituta.",
      isTrue: true,
      explanation: "A doutrina da proteção integral estabelece que a convivência familiar e comunitária é direito fundamental, sendo a adoção medida excepcional quando esgotadas as possibilidades na família de origem."
    },
    {
      id: "tf2-015",
      approachId: "juridica",
      levelIds: ["jur-problema-sinase"],
      difficulty: "facil",
      statement: "No Sistema Nacional de Atendimento Socioeducativo (SINASE), o Plano Individual de Atendimento (PIA) é um documento padronizado idêntico para todos os jovens, elaborado sem participação do adolescente ou de sua família.",
      isTrue: false,
      explanation: "O PIA é um instrumento pedagógico singularizado que deve ser construído com participação ativa do adolescente e de sua família, articulando escola, saúde e projeto de vida."
    },
    {
      id: "tf2-016",
      approachId: "juridica",
      levelIds: ["jur-problema-sinase"],
      difficulty: "dificil",
      statement: "Segundo o ECA e o SINASE, a medida de internação deve ser aplicada como primeira opção para qualquer ato infracional leve, priorizando o afastamento prolongado do convívio comunitário.",
      isTrue: false,
      explanation: "A internação rege-se pelos princípios da brevidade, excepcionalidade e respeito à condição peculiar de pessoa em desenvolvimento, reservada a hipóteses legais estritas."
    },
    {
      id: "tf2-017",
      approachId: "juridica",
      levelIds: ["jur-problema-violencia"],
      difficulty: "facil",
      statement: "Na teoria do Ciclo da Violência doméstica descrita por Lenore Walker, a fase de 'lua de mel' (arrependimento e promessas de mudança) frequentemente dificulta o rompimento imediato do relacionamento pela vítima.",
      isTrue: true,
      explanation: "A alternância entre aumento de tensão, explosão violenta e reconciliação alimenta esperança de mudança e dependência emocional, explicando por que sair da relação exige suporte de rede."
    },
    {
      id: "tf2-018",
      approachId: "juridica",
      levelIds: ["jur-problema-violencia"],
      difficulty: "medio",
      statement: "A Lei Maria da Penha reconhece exclusivamente a violência física contra a mulher, não abrangendo violências psicológica, moral, patrimonial ou sexual.",
      isTrue: false,
      explanation: "A Lei nº 11.340/2006 tipifica cinco formas de violência doméstica e familiar contra a mulher: física, psicológica, sexual, patrimonial e moral."
    },
    {
      id: "tf2-019",
      approachId: "juridica",
      levelIds: ["jur-problema-interdicao"],
      difficulty: "medio",
      statement: "Com a Lei Brasileira de Inclusão (LBI nº 13.146/2015), a curatela passou a ser medida extraordinária restrita a atos patrimoniais e negociais, preservando a autonomia da pessoa com deficiência para direitos existenciais como casar ou votar.",
      isTrue: true,
      explanation: "A LBI promoveu mudança paradigmática ao afirmar a capacidade civil plena como regra, restringindo a curatela a atos patrimoniais proporcionais às necessidades do sujeito."
    },
    {
      id: "tf2-020",
      approachId: "juridica",
      levelIds: ["jur-problema-interdicao"],
      difficulty: "dificil",
      statement: "A Tomada de Decisão Apoiada (TDA), prevista na LBI, retira integralmente a capacidade civil da pessoa com deficiência e transfere todas as suas escolhas a um curador imposto pelo juiz.",
      isTrue: false,
      explanation: "Ao contrário da interdição total, na TDA a própria pessoa com deficiência escolhe ao menos duas pessoas idôneas de sua confiança para lhe prestar apoio na tomada de decisões, mantendo sua autonomia."
    },

    /* ===== NEUROPSICOLOGIA & PSICOFARMACOLOGIA (10 itens: tf2-021 .. tf2-030) ===== */
    {
      id: "tf2-021",
      approachId: "neuropsicologia",
      levelIds: ["neu-teoria-psicofarmacologia"],
      difficulty: "dificil",
      statement: "Os Inibidores Seletivos da Recaptação de Serotonina (ISRS) aumentam a disponibilidade de serotonina na fenda sináptica bloqueando o transportador pré-sináptico SERT.",
      isTrue: true,
      explanation: "Ao inibir o transportador SERT, os ISRS prolongam a ação da serotonina na fenda sináptica e desencadeiam adaptações neuroplásticas em semanas."
    },
    {
      id: "tf2-022",
      approachId: "neuropsicologia",
      levelIds: ["neu-teoria-psicofarmacologia"],
      difficulty: "medio",
      statement: "Os benzodiazepínicos exercem efeito ansiolítico principalmente por inibir os receptores GABA-A, aumentando a excitabilidade neuronal cortical.",
      isTrue: false,
      explanation: "Os benzodiazepínicos atuam como moduladores alostéricos positivos dos receptores GABA-A, potencializando o efeito inibitório do GABA e reduzindo a excitabilidade neuronal."
    },
    {
      id: "tf2-023",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-psicofarmacos"],
      difficulty: "facil",
      statement: "O psicólogo clínico pode orientar psicoeducativamente o paciente sobre adesão e incentivá-lo a discutir efeitos colaterais com o médico, mas não tem prerrogativa legal para prescrever ou suspender psicofármacos.",
      isTrue: true,
      explanation: "No Brasil, a prescrição e o ajuste de doses são atos médicos; ao psicólogo cabe acolher dúvidas, trabalhar adesão, monitorar impactos emocionais e dialogar interdisciplinarmente."
    },
    {
      id: "tf2-024",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-psicofarmacos"],
      difficulty: "dificil",
      statement: "Como os antidepressivos ISRS produzem efeito clínico pleno já nas primeiras 48 horas de uso, a ausência de melhora na primeira semana indica falha definitiva do medicamento.",
      isTrue: false,
      explanation: "Os antidepressivos apresentam latência terapêutica típica de 2 a 6 semanas para resposta consistente, devido a adaptações de receptores e vias neurotróficas (como BDNF)."
    },
    {
      id: "tf2-025",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-tdah"],
      difficulty: "facil",
      statement: "Na neuropsicologia do TDAH, as alterações mais consistentemente associadas envolvem circuitos fronto-estriatais e funções executivas como controle inibitório, memória operacional e autorregulação atencional.",
      isTrue: true,
      explanation: "O TDAH envolve disfunções na modulação dopaminérgica e noradrenérgica em redes fronto-estriato-cerebelares, impactando o gerenciamento executivo."
    },
    {
      id: "tf2-026",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-tdah"],
      difficulty: "medio",
      statement: "Se uma criança com suspeita de TDAH consegue ficar horas hiperconcentrada jogando videogame, o diagnóstico de TDAH fica automaticamente descartado.",
      isTrue: false,
      explanation: "No TDAH não há 'ausência total de atenção', mas desregulação atencional: estímulos altamente recompensadores e imediatos (como jogos) podem gerar hiperfoco enquanto tarefas de baixa recompensa imediata sofrem forte queda de sustentação."
    },
    {
      id: "tf2-027",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-alzheimer"],
      difficulty: "medio",
      statement: "Na apresentação típica da Doença de Alzheimer, o comprometimento precoce da memória episódica recente está fortemente ligado à degeneração inicial do hipocampo e do córtex entorrinal.",
      isTrue: true,
      explanation: "A formação hipocampal é uma das primeiras estruturas afetadas no Alzheimer típico, comprometendo a consolidação de novas memórias episódicas enquanto lembranças remotas resistem por mais tempo."
    },
    {
      id: "tf2-028",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-alzheimer"],
      difficulty: "dificil",
      statement: "Na Demência Frontotemporal (variante comportamental), a perda grave de memória episódica é sempre o primeiro sintoma, enquanto a conduta social e a empatia permanecem intactas até os estágios finais.",
      isTrue: false,
      explanation: "O oposto ocorre na variante comportamental da DFT: alterações precoces de personalidade, desinibição, apatia e perda de empatia precedem déficits marcantes de memória episódica."
    },
    {
      id: "tf2-029",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-afasias"],
      difficulty: "facil",
      statement: "Na Afasia de Broca (não fluente), a fala é esforçada e telegráfica, mas a compreensão de frases simples costuma estar relativamente preservada em comparação com a expressão.",
      isTrue: true,
      explanation: "Lesões no giro frontal inferior esquerdo (área de Broca e redes adjacentes) afetam principalmente a fluência e a produção gramatical, preservando melhor a compreensão cotidiana."
    },
    {
      id: "tf2-030",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-afasias"],
      difficulty: "medio",
      statement: "Na Afasia de Wernicke, o paciente apresenta fala lenta e silenciosa, porém compreende perfeitamente discursos complexos e percebe com clareza todos os seus erros verbais.",
      isTrue: false,
      explanation: "A Afasia de Wernicke é fluente: o paciente fala em ritmo normal ou acelerado, mas com parafasias e jargões pouco inteligíveis, prejuízo grave da compreensão e frequente anosognosia."
    },

    /* ===== PESQUISA & EVIDENCIAS (14 itens: tf2-031 .. tf2-044) ===== */
    {
      id: "tf2-031",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-metodos"],
      difficulty: "facil",
      statement: "Em um delineamento experimental, a alocação aleatória (randomização) busca distribuir de forma equilibrada variáveis estranhas conhecidas e desconhecidas entre grupo experimental e grupo controle.",
      isTrue: true,
      explanation: "A randomização fortalece a validade interna ao reduzir o risco de diferenças sistemáticas prévias entre os grupos antes da intervenção."
    },
    {
      id: "tf2-032",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-metodos"],
      difficulty: "medio",
      statement: "Um estudo quase-experimental difere do experimento verdadeiro principalmente por sempre garantir alocação rigorosamente aleatória dos participantes em todos os grupos.",
      isTrue: false,
      explanation: "A marca definidora do delineamento quase-experimental é justamente a ausência de randomização (uso de grupos intactos ou já existentes), mantendo certa cautela na inferência causal."
    },
    {
      id: "tf2-033",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-estatistica-pbep"],
      difficulty: "facil",
      statement: "Na Prática Baseada em Evidências em Psicologia (PBEP/APA), a tomada de decisão clínica integra três pilares: a melhor evidência científica disponível, a expertise clínica e as características, cultura e preferências do paciente.",
      isTrue: true,
      explanation: "A PBEP não se reduz a seguir protocolos rígidos cegamente; ela articula evidências empíricas, julgamento clínico qualificado e singularidade/valores do paciente."
    },
    {
      id: "tf2-034",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-estatistica-pbep"],
      difficulty: "dificil",
      statement: "Um valor de p menor que 0,05 prova automaticamente que o tamanho do efeito da intervenção é clinicamente grande e relevante para todos os pacientes.",
      isTrue: false,
      explanation: "Significância estatística (valor-p) depende fortemente do tamanho amostral e não mede magnitude clínica; por isso é indispensável avaliar o tamanho de efeito (como d de Cohen) e intervalos de confiança."
    },
    {
      id: "tf2-035",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-qualitativa"],
      difficulty: "facil",
      statement: "Na pesquisa qualitativa, a saturação teórica ocorre quando novas entrevistas ou observações deixam de acrescentar informações substancialmente novas aos temas e categorias em análise.",
      isTrue: true,
      explanation: "Diferente do cálculo amostral probabilístico, muitos estudos qualitativos utilizam o critério de saturação para encerrar a coleta de dados com consistência interpretativa."
    },
    {
      id: "tf2-036",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-qualitativa"],
      difficulty: "medio",
      statement: "Na Análise Temática Reflexiva proposta por Virginia Braun e Victoria Clarke, a subjetividade do pesquisador é vista como um erro contaminante que deve ser completamente eliminado por softwares automáticos.",
      isTrue: false,
      explanation: "Para Braun e Clarke, a reflexividade é um recurso analítico central: o pesquisador reconhece criticamente seu posicionamento teórico e interpretativo na construção dos temas."
    },
    {
      id: "tf2-037",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-revisao"],
      difficulty: "facil",
      statement: "Em revisões sistemáticas, o acrônimo PICO serve exclusivamente para calcular o valor-p em testes estatísticos, não sendo utilizado para estruturar a pergunta de pesquisa.",
      isTrue: false,
      explanation: "O acrônimo PICO (População/Paciente, Intervenção, Comparação e Desfecho/Outcome) serve justamente para formular com precisão a pergunta clínica e orientar os critérios de busca da revisão."
    },
    {
      id: "tf2-038",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-revisao"],
      difficulty: "dificil",
      statement: "Toda revisão sistemática exige obrigatoriamente a realização estatística de uma metanálise, mesmo quando os estudos incluídos são excessivamente heterogêneos em métodos e desfechos.",
      isTrue: false,
      explanation: "A metanálise é uma síntese estatística opcional dentro de uma revisão sistemática; quando há alta heterogeneidade clínica ou metodológica, recomenda-se uma síntese narrativa estruturada."
    },
    {
      id: "tf2-039",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-instrumentos"],
      difficulty: "dificil",
      statement: "Na pesquisa de métodos mistos, a triangulação combina dados quantitativos e qualitativos para ampliar a compreensão de um fenômeno complexo, aproveitando forças complementares das duas abordagens.",
      isTrue: true,
      explanation: "Os métodos mistos integram medições numéricas e profundidade qualitativa (de modo convergente ou sequencial) para responder a perguntas multifacetadas."
    },
    {
      id: "tf2-040",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-instrumentos"],
      difficulty: "medio",
      statement: "A pesquisa-ação caracteriza-se pelo distanciamento absoluto do pesquisador, que coleta dados sem qualquer diálogo ou participação da comunidade envolvida.",
      isTrue: false,
      explanation: "Na pesquisa-ação (Lewin, Thiollent), pesquisador e participantes atuam cooperativamente na investigação e na transformação prática de um problema coletivo."
    },
    {
      id: "tf2-041",
      approachId: "pesquisa",
      levelIds: ["pes-problema-etica-replicacao"],
      difficulty: "dificil",
      statement: "Na ciência aberta, o pré-registro público de hipóteses e plano de análise favorece práticas como p-hacking e HARKing ao permitir alterar hipóteses secretamente depois de observar os dados.",
      isTrue: false,
      explanation: "Pelo contrário: o pré-registro previne p-hacking e HARKing ao tornar transparentes, antes da coleta ou análise, quais hipóteses são confirmatórias e qual plano estatístico foi definido previamente."
    },
    {
      id: "tf2-042",
      approachId: "pesquisa",
      levelIds: ["pes-problema-leitura-critica"],
      difficulty: "facil",
      statement: "Alegações baseadas apenas em relatos anedóticos isolados e imunes a qualquer teste que possa refutá-las são sinais clássicos de pseudociência.",
      isTrue: true,
      explanation: "A ciência apoia-se em falseabilidade, controle de vieses, revisão por pares e replicabilidade — não em testemunhos isolados nem explicações ad hoc infalseáveis."
    },
    {
      id: "tf2-043",
      approachId: "pesquisa",
      levelIds: ["pes-problema-leitura-critica"],
      difficulty: "medio",
      statement: "Quando dois fenômenos psicológicos apresentam correlação estatística alta (por exemplo, r = 0,80), podemos concluir imediatamente que o primeiro causa o segundo.",
      isTrue: false,
      explanation: "Correlação não implica causalidade: pode haver causalidade reversa ou uma terceira variável confundidora explicando a associação."
    },
    {
      id: "tf2-044",
      approachId: "pesquisa",
      levelIds: ["pes-problema-projetos"],
      difficulty: "dificil",
      statement: "No Brasil, pesquisas empíricas envolvendo seres humanos devem ser submetidas previamente à apreciação ética do sistema CEP/CONEP por meio da Plataforma Brasil antes do início da coleta de dados.",
      isTrue: true,
      explanation: "Conforme as Resoluções CNS nº 466/2012 e nº 510/2016, a aprovação ética via Plataforma Brasil é obrigatória antes de iniciar o recrutamento e a coleta com participantes humanos."
    },

    /* ===== SOCIAL, POLITICA & COMUNITARIA (12 itens: tf2-045 .. tf2-056) ===== */
    {
      id: "tf2-045",
      approachId: "social",
      levelIds: ["soc-teoria-grupos-identidade"],
      difficulty: "facil",
      statement: "O 'pensamento grupal' (groupthink), estudado por Irving Janis, ocorre quando o desejo excessivo de consenso e harmonia em um grupo coeso suprime o senso crítico e leva a decisões mal avaliadas.",
      isTrue: true,
      explanation: "No groupthink, membros evitam expressar objeções para preservar a unanimidade, gerando ilusão de invulnerabilidade e autocensura."
    },
    {
      id: "tf2-046",
      approachId: "social",
      levelIds: ["soc-teoria-grupos-identidade"],
      difficulty: "medio",
      statement: "O fenômeno da polarização grupal indica que, após discutirem um tema entre si, grupos com inclinação inicial moderada tendem a adotar posições ainda mais moderadas e neutras.",
      isTrue: false,
      explanation: "Na polarização grupal, a discussão entre pessoas com inclinação semelhante tende a intensificar e extremar a posição média inicial do grupo."
    },
    {
      id: "tf2-047",
      approachId: "social",
      levelIds: ["soc-teoria-politica"],
      difficulty: "medio",
      statement: "A Psicologia Política estuda a articulação entre processos subjetivos, ideologia, participação cidadã, poder e ação coletiva, reconhecendo que a política atravessa a produção de subjetividade.",
      isTrue: true,
      explanation: "A Psicologia Política supera visões individualistas ao investigar como crenças, afetos políticos, mídia e instituições moldam comportamentos coletivos e democracia."
    },
    {
      id: "tf2-048",
      approachId: "social",
      levelIds: ["soc-teoria-politica"],
      difficulty: "dificil",
      statement: "Na Psicologia Social Latino-Americana (Martín-Baró), o 'fatalismo' é uma característica genética dos povos periféricos, independente das condições históricas de opressão.",
      isTrue: false,
      explanation: "Ignacio Martín-Baró demonstrou que o fatalismo é um fenômeno psicossocial produzido historicamente por estruturas de dominação e desigualdade, podendo ser superado via conscientização e organização coletiva."
    },
    {
      id: "tf2-049",
      approachId: "social",
      levelIds: ["soc-problema-genero-raca"],
      difficulty: "facil",
      statement: "O conceito de interseccionalidade, cunhado por Kimberlé Crenshaw, analisa como marcadores sociais como raça, gênero e classe se sobrepõem e produzem experiências específicas de desigualdade.",
      isTrue: true,
      explanation: "A lente interseccional mostra que opressões não operam isoladamente, mas interagem de modo articulado na vida concreta dos sujeitos."
    },
    {
      id: "tf2-050",
      approachId: "social",
      levelIds: ["soc-problema-genero-raca"],
      difficulty: "medio",
      statement: "Nos estudos críticos sobre relações raciais (como os de Lia Vainer Schucman), 'branquitude' refere-se apenas à cor da pele clara, sem relação com privilégios simbólicos ou materiais.",
      isTrue: false,
      explanation: "Branquitude designa um lugar estrutural de privilégio racial — frequentemente naturalizado como 'norma universal' — que gera vantagens materiais e simbólicas em sociedades marcadas pelo racismo."
    },
    {
      id: "tf2-051",
      approachId: "social",
      levelIds: ["soc-problema-vulnerabilidade"],
      difficulty: "facil",
      statement: "As equipes de Consultório na Rua atuam no SUS de forma itinerante e interdisciplinar, oferecendo cuidado integral em saúde e saúde mental à população em situação de rua respeitando suas singularidades.",
      isTrue: true,
      explanation: "O Consultório na Rua integra a Atenção Primária do SUS, promovendo acesso, redução de danos, vínculo no território e articulação com a RAPS e o SUAS."
    },
    {
      id: "tf2-052",
      approachId: "social",
      levelIds: ["soc-problema-vulnerabilidade"],
      difficulty: "dificil",
      statement: "No atendimento psicossocial a migrantes e refugiados, o psicólogo deve desconsiderar o luto cultural e focar exclusivamente na assimilação rápida aos costumes locais.",
      isTrue: false,
      explanation: "O cuidado intercultural reconhece deslocamentos forçados, rupturas de pertencimento, xenofobia e barreiras linguísticas, valorizando a identidade cultural e os direitos humanos da pessoa migrante."
    },
    {
      id: "tf2-053",
      approachId: "social",
      levelIds: ["soc-teoria-cognicao"],
      difficulty: "facil",
      statement: "No efeito espectador (bystander effect), a presença de muitas pessoas testemunhando uma emergência tende a diminuir a probabilidade individual de intervenção devido à difusão de responsabilidade.",
      isTrue: true,
      explanation: "Estudos de Darley e Latané mostraram que, quanto mais testemunhas estão presentes, maior a chance de cada pessoa supor que outro já vai ajudar."
    },
    {
      id: "tf2-054",
      approachId: "social",
      levelIds: ["soc-teoria-critica"],
      difficulty: "dificil",
      statement: "Para Serge Moscovici, as Representações Sociais são cópias literais e imutáveis do saber científico erudito, sem passar por processos de ancoragem ou objetivação no senso comum.",
      isTrue: false,
      explanation: "Para Moscovici, as Representações Sociais transformam o não familiar em familiar justamente por meio da ancoragem (classificação em categorias conhecidas) e da objetivação (concretização imagética)."
    },
    {
      id: "tf2-055",
      approachId: "social",
      levelIds: ["soc-problema-preconceito"],
      difficulty: "dificil",
      statement: "Segundo a hipótese do contato de Gordon Allport, colocar grupos rivais no mesmo espaço físico, mesmo em competição intensa e com desigualdade de status, basta para eliminar o preconceito.",
      isTrue: false,
      explanation: "Allport demonstrou que o contato reduz o preconceito sobretudo quando há igualdade de status na situação, metas comuns cooperativas, interdependência e apoio institucional."
    },
    {
      id: "tf2-056",
      approachId: "social",
      levelIds: ["soc-problema-comunitaria"],
      difficulty: "medio",
      statement: "No Sistema Único de Assistência Social (SUAS), o CRAS atua na Proteção Social Básica (prevenção e fortalecimento de vínculos via PAIF), enquanto o CREAS atua na Proteção Social Especial diante de violações de direitos (PAEFI).",
      isTrue: true,
      explanation: "Essa divisão organiza o nível de complexidade do SUAS: o CRAS previne riscos sociais no território e o CREAS acompanha famílias e indivíduos com direitos já violados."
    },

    /* ===== HISTORIA, ETICA & SUS (12 itens: tf2-057 .. tf2-068) ===== */
    {
      id: "tf2-057",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-escolas-br"],
      difficulty: "facil",
      statement: "A regulamentação da profissão de psicólogo no Brasil pela Lei nº 4.119/1962 definiu como função privativa do psicólogo a utilização de métodos e técnicas psicológicas para diagnóstico, orientação e solução de problemas de ajustamento.",
      isTrue: true,
      explanation: "A Lei 4.119/1962 estabeleceu as atribuições privativas e consolidou o reconhecimento legal da formação e da profissão no país."
    },
    {
      id: "tf2-058",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-escolas-br"],
      difficulty: "dificil",
      statement: "Desde sua origem no século XIX, a Psicologia brasileira nasceu imediatamente comprometida com as políticas públicas do SUS e crítica ao higienismo social.",
      isTrue: false,
      explanation: "Historicamente, os primórdios da Psicologia no Brasil estiveram ligados à medicina higienista, à pedagogia e à psicometria seletiva; a virada crítica e o compromisso social se fortaleceram especialmente a partir das décadas de 1970 e 1980."
    },
    {
      id: "tf2-059",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-bioetica-dh"],
      difficulty: "facil",
      statement: "A laicidade na Psicologia significa que o psicólogo deve acolher e respeitar a espiritualidade ou religião do cliente, mas não pode induzir crenças religiosas nem misturar dogmas confessionais às intervenções técnicas.",
      isTrue: true,
      explanation: "Conforme o Código de Ética (art. 2º, alínea b) e notas técnicas do CFP, o exercício profissional é laico, científico e respeitoso com a diversidade de crenças do atendido."
    },
    {
      id: "tf2-060",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-bioetica-dh"],
      difficulty: "medio",
      statement: "Nos serviços psicológicos mediados por Tecnologias Digitais da Informação e Comunicação (TDICs), conforme a Resolução CFP nº 09/2024, o psicólogo fica dispensado de garantir sigilo, privacidade e avaliação de adequação clínica da modalidade remota.",
      isTrue: false,
      explanation: "A Resolução CFP nº 09/2024 exige rigor ético equivalente ao presencial: proteção de dados, privacidade, contrato claro, avaliação contínua da adequação ao caso e plano de contingência em crises."
    },
    {
      id: "tf2-061",
      approachId: "saude_etica",
      levelIds: ["sae-problema-hospitalar"],
      difficulty: "facil",
      statement: "Na Atenção Primária à Saúde (UBS/ESF), o psicólogo das equipes multiprofissionais (eMulti) deve restringir sua atuação exclusivamente à psicoterapia individual em consultório fechado, sem realizar matriciamento ou ações territoriais.",
      isTrue: false,
      explanation: "A atuação na APS supera o modelo ambulatorial isolado: envolve matriciamento com a ESF, grupos terapêuticos, visitas domiciliares, clínica ampliada e promoção de saúde no território."
    },
    {
      id: "tf2-062",
      approachId: "saude_etica",
      levelIds: ["sae-problema-hospitalar"],
      difficulty: "medio",
      statement: "Na Psicologia da Saúde aplicada à Atenção Primária, a baixa adesão ao tratamento de doenças crônicas (como diabetes ou hipertensão) decorre exclusivamente de teimosia ou falta de caráter do usuário.",
      isTrue: false,
      explanation: "A adesão é multifatorial: envolve acesso a medicamentos, determinantes sociais, crenças em saúde, efeitos adversos, suporte familiar e qualidade do vínculo com a equipe."
    },
    {
      id: "tf2-063",
      approachId: "saude_etica",
      levelIds: ["sae-problema-emergencias"],
      difficulty: "facil",
      statement: "Nos Primeiros Cuidados Psicológicos (PCP) recomendados pela OMS para emergências e desastres, os três princípios básicos de ação são Observar, Escutar e Conectar (Look, Listen, Link).",
      isTrue: true,
      explanation: "Os PCP oferecem apoio humano prático e não invasivo logo após eventos críticos, garantindo segurança, escuta acolhedora sem pressão e conexão com necessidades básicas e rede de apoio."
    },
    {
      id: "tf2-064",
      approachId: "saude_etica",
      levelIds: ["sae-problema-emergencias"],
      difficulty: "dificil",
      statement: "O debriefing psicológico obrigatório imediato — que pressiona todos os sobreviventes de um desastre a relatar em detalhes traumáticos o ocorrido nas primeiras 24 horas — é hoje a recomendação padrão-ouro da OMS.",
      isTrue: false,
      explanation: "Revisões científicas mostraram que o debriefing psicológico compulsório precoce não previne TEPT e pode até agravar o sofrimento; a OMS recomenda Primeiros Cuidados Psicológicos voluntários e respeitosos."
    },
    {
      id: "tf2-065",
      approachId: "saude_etica",
      levelIds: ["sae-problema-suicidio-prevencao"],
      difficulty: "facil",
      statement: "Perguntar de forma empática, direta e sem julgamentos se uma pessoa em sofrimento intenso está tendo pensamentos de suicídio 'planta a ideia' em sua cabeça e aumenta o risco.",
      isTrue: false,
      explanation: "Esse é um mito perigoso: evidências clínicas mostram que abordar o tema com cuidado e escuta qualificada alivia o isolamento e abre caminho para proteção e cuidado."
    },
    {
      id: "tf2-066",
      approachId: "saude_etica",
      levelIds: ["sae-problema-suicidio-prevencao"],
      difficulty: "dificil",
      statement: "Na prevenção ao suicídio, a 'posvenção' compreende ações de cuidado, acolhimento e suporte voltadas aos sobreviventes enlutados após uma morte por suicídio, reduzindo risco de luto complicado e contágio.",
      isTrue: true,
      explanation: "A posvenção cuida de familiares, amigos, escolas e comunidades impactadas por um suicídio, funcionando também como estratégia preventiva."
    },
    {
      id: "tf2-067",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-etica", "sae-problema-suicidio-prevencao"],
      difficulty: "dificil",
      statement: "Diante de risco iminente à vida do paciente, o Código de Ética Profissional do Psicólogo autoriza a quebra fundamentada do sigilo buscando o menor prejuízo e compartilhando apenas as informações estritamente necessárias à proteção.",
      isTrue: true,
      explanation: "O art. 10 do Código de Ética permite a quebra de sigilo em situações excepcionais para proteção da integridade e vida, com critério do menor prejuízo e transparência ética possível."
    },
    {
      id: "tf2-068",
      approachId: "saude_etica",
      levelIds: ["sae-problema-sus"],
      difficulty: "medio",
      statement: "A Lei nº 10.216/2001 (Lei da Reforma Psiquiátrica) determina a expansão prioritária de hospitais psiquiátricos asilares de longa permanência como eixo central da Rede de Atenção Psicossocial.",
      isTrue: false,
      explanation: "A Lei 10.216/2001 redireciona o modelo assistencial para serviços comunitários e territoriais (como os CAPS), assegurando direitos das pessoas com transtornos mentais e restringindo internações ao estritamente necessário."
    },

    /* ===== TCC (8 itens: tf2-069 .. tf2-076) ===== */
    {
      id: "tf2-069",
      approachId: "tcc",
      levelIds: ["tcc-teoria-esquemas"],
      difficulty: "medio",
      statement: "Na Terapia dos Esquemas (Jeffrey Young), a 'reparentalização limitada' significa que o terapeuta supre, dentro de limites éticos e profissionais seguros, necessidades emocionais básicas frustradas na infância do paciente.",
      isTrue: true,
      explanation: "Por meio de acolhimento, validação, limites realistas e consistência, a reparentalização limitada ajuda a fortalecer o modo Adulto Saudável sem perder o enquadre ético."
    },
    {
      id: "tf2-070",
      approachId: "tcc",
      levelIds: ["tcc-teoria-act-dbt"],
      difficulty: "facil",
      statement: "Na ACT, 'valores' são metas finitas que, uma vez alcançadas (como receber um diploma), deixam de existir.",
      isTrue: false,
      explanation: "Na ACT, valores são direções contínuas e escolhidas de vida (como ser cuidadoso ou curioso), semelhantes a uma bússola, enquanto metas são marcos concretos alcançáveis ao longo do caminho."
    },
    {
      id: "tf2-071",
      approachId: "tcc",
      levelIds: ["tcc-teoria-dbt"],
      difficulty: "medio",
      statement: "Na DBT (Marsha Linehan), o conjunto de habilidades TIPP (Temperatura, Exercício Intenso, Respiração Ritmada e Relaxamento Muscular Pareado) visa reduzir rapidamente a ativação fisiológica em crises emocionais extremas.",
      isTrue: true,
      explanation: "As habilidades TIPP pertencem ao módulo de Tolerância ao Mal-Estar e modificam a fisiologia do estresse agudo para evitar ações impulsivas destrutivas."
    },
    {
      id: "tf2-072",
      approachId: "tcc",
      levelIds: ["tcc-teoria-cft-mct"],
      difficulty: "facil",
      statement: "Na Terapia Focada na Compaixão (Paul Gilbert), desenvolver autocompaixão equivale a adotar autopiedade passiva e abandonar a responsabilidade pelos próprios atos.",
      isTrue: false,
      explanation: "Para Gilbert, compaixão exige coragem, sensibilidade ao sofrimento e compromisso ativo de aliviá-lo e preveni-lo — o oposto de passividade ou vitimização."
    },
    {
      id: "tf2-073",
      approachId: "tcc",
      levelIds: ["tcc-teoria-mct"],
      difficulty: "dificil",
      statement: "Na Terapia Metacognitiva (Adrian Wells), intensificar a ruminação e o monitoramento constante de ameaças é o principal recurso clínico para desativar a Síndrome Cognitivo-Atencional (CAS).",
      isTrue: false,
      explanation: "Ruminação, preocupação perseverativa e monitoramento de ameaças são justamente os componentes mantenedores da CAS; a MCT busca interrompê-los modificando metacrenças e treinando atenção desapegada."
    },
    {
      id: "tf2-074",
      approachId: "tcc",
      levelIds: ["tcc-problema-panico"],
      difficulty: "medio",
      statement: "No modelo cognitivo do Transtorno de Pânico (David Clark), a exposição interoceptiva provoca sensações físicas temidas (como tontura ou taquicardia) de forma segura para desconfirmar interpretações catastróficas.",
      isTrue: true,
      explanation: "Ao experimentar sensações corporais sem recorrer a comportamentos de segurança, o paciente aprende que palpitações ou falta de ar não significam infarto ou morte iminente."
    },
    {
      id: "tf2-075",
      approachId: "tcc",
      levelIds: ["tcc-problema-fobia-social"],
      difficulty: "dificil",
      statement: "Segundo o modelo de Clark e Wells para o Transtorno de Ansiedade Social, dirigir o foco de atenção intensamente para as próprias sensações internas ajuda o paciente a perceber com mais precisão que os outros não o estão julgando.",
      isTrue: false,
      explanation: "A atenção autofocada amplia a percepção de sintomas (rubor, tremor) e alimenta uma imagem distorcida de si, bloqueando a observação realista da reação externa dos outros."
    },
    {
      id: "tf2-076",
      approachId: "tcc",
      levelIds: ["tcc-problema-insonia"],
      difficulty: "dificil",
      statement: "Na Terapia Cognitivo-Comportamental para Insônia (TCC-I), a técnica de Restrição do Sono reduz inicialmente o tempo passado na cama para aumentar a pressão homeostática de sono e consolidar sua eficiência.",
      isTrue: true,
      explanation: "Ajustando a janela na cama ao tempo real dormido (respeitando limites mínimos seguros), a restrição de sono reduz despertares prolongados e recondiciona o sono profundo."
    },

    /* ===== PSICANALISE (6 itens: tf2-077 .. tf2-082) ===== */
    {
      id: "tf2-077",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-freud"],
      difficulty: "facil",
      statement: "Na teoria freudiana dos sonhos, a 'condensação' reúne diversos pensamentos e afetos inconscientes em uma única imagem ou personagem do conteúdo manifesto.",
      isTrue: true,
      explanation: "Condensação e deslocamento são os dois mecanismos centrais do trabalho do sonho que transformam pensamentos latentes no relato manifesto."
    },
    {
      id: "tf2-078",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-lacan"],
      difficulty: "dificil",
      statement: "Em Jacques Lacan, o 'Estádio do Espelho' descreve o momento em que o bebê conquista uma percepção totalmente objetiva e sem ilusões do próprio corpo, pertencente exclusivamente ao registro do Real.",
      isTrue: false,
      explanation: "O Estádio do Espelho é matriz do registro Imaginário: a criança antecipa uma unidade corporal ilusória (Eu ideal) através da imagem especular e da confirmação do Outro."
    },
    {
      id: "tf2-079",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-winnicott-klein"],
      difficulty: "medio",
      statement: "Para Donald Winnicott, o objeto transicional (como um paninho ou ursinho) pertence a uma área intermediária de experiência que auxilia o bebê na passagem da fusão com a mãe para a relação com a realidade externa.",
      isTrue: true,
      explanation: "O objeto transicional inaugura o espaço potencial, matriz do brincar, da criatividade e da experiência cultural."
    },
    {
      id: "tf2-080",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-klein"],
      difficulty: "dificil",
      statement: "No conceito de 'rêverie' de Wilfred Bion, a mãe ou o analista devolve imediatamente ao bebê suas angústias brutas (elementos beta) sem transformá-las, para que ele aprenda a suportá-las sozinho.",
      isTrue: false,
      explanation: "Pela função alfa e capacidade de rêverie, o cuidador acolhe, digere psiquicamente e devolve as angústias impensáveis (elementos beta) em forma pensável e tolerável (elementos alfa)."
    },
    {
      id: "tf2-081",
      approachId: "psicanalise",
      levelIds: ["psi-problema-obsessiva"],
      difficulty: "dificil",
      statement: "Na clínica freudiana da neurose obsessiva, a 'anulação retroativa' consiste na aceitação consciente e tranquila dos impulsos ambivalentes, eliminando qualquer necessidade de rituais.",
      isTrue: false,
      explanation: "A anulação retroativa é um mecanismo de defesa típico da neurose obsessiva em que o sujeito executa um ato ou pensamento ritualístico na tentativa mágica de apagar ou desfazer um pensamento hostil anterior."
    },
    {
      id: "tf2-082",
      approachId: "psicanalise",
      levelIds: ["psi-problema-neuroses"],
      difficulty: "medio",
      statement: "Na segunda teoria freudiana da angústia (1926), a angústia deixa de ser vista apenas como libido recalcada transformada e passa a funcionar como um sinal do Ego diante de uma situação de perigo psíquico.",
      isTrue: true,
      explanation: "Em 'Inibição, Sintoma e Angústia', Freud inverte a fórmula anterior: é a angústia-sinal que aciona o recalque e as defesas do Ego."
    },

    /* ===== SISTEMICA (6 itens: tf2-083 .. tf2-088) ===== */
    {
      id: "tf2-083",
      approachId: "sistemica",
      levelIds: ["sis-teoria-milao-bowen"],
      difficulty: "medio",
      statement: "Na teoria familiar sistêmica de Murray Bowen, a 'diferenciação do self' significa romper laços e cortar totalmente o contato emocional com a família de origem.",
      isTrue: false,
      explanation: "O corte emocional (cutoff) é, para Bowen, sinal de baixa diferenciação mal resolvida; diferenciar-se é manter autonomia de pensamento e emoção sem perder a capacidade de vínculo."
    },
    {
      id: "tf2-084",
      approachId: "sistemica",
      levelIds: ["sis-teoria-milao-bowen"],
      difficulty: "dificil",
      statement: "As perguntas circulares da Escola de Milão têm como finalidade apontar um único membro como culpado linear pelo sintoma familiar, evitando investigar as relações entre os demais membros.",
      isTrue: false,
      explanation: "Pelo contrário: o questionamento circular convida um membro a comentar a relação entre outros dois, deslocando a culpa linear individual para o mapa de padrões e retroalimentações do sistema."
    },
    {
      id: "tf2-085",
      approachId: "sistemica",
      levelIds: ["sis-teoria-satir-colaborativa"],
      difficulty: "facil",
      statement: "Para Virginia Satir, a comunicação 'congruente' ocorre quando palavras, tom de voz, expressão corporal e sentimento interno estão alinhados, respeitando a si mesmo, o outro e o contexto.",
      isTrue: true,
      explanation: "Satir contrastou a congruência com quatro posturas defensivas sob estresse: apaziguador, acusador, super-razoável (computador) e distrativo."
    },
    {
      id: "tf2-086",
      approachId: "sistemica",
      levelIds: ["sis-teoria-eft-colaborativa"],
      difficulty: "medio",
      statement: "Na Terapia Focada nas Emoções para casais (EFT, Sue Johnson), a raiva explosiva e o distanciamento defensivo costumam ser emoções secundárias que encobrem medos primários de apego, como rejeição ou abandono.",
      isTrue: true,
      explanation: "A EFT ajuda o casal a desacelerar o ciclo negativo e acessar emoções primárias vulneráveis para reconstruir segurança de apego."
    },
    {
      id: "tf2-087",
      approachId: "sistemica",
      levelIds: ["sis-teoria-eft-colaborativa"],
      difficulty: "dificil",
      statement: "Na Terapia Colaborativa de Harlene Anderson, a postura do 'não-saber' significa que o terapeuta não precisa estudar teorias nem ter formação técnica, improvisando sem método.",
      isTrue: false,
      explanation: "O 'não-saber' é uma postura ética de curiosidade respeitosa na qual o terapeuta suspende certezas prévias fechadas para aprender com o cliente — o especialista na própria história."
    },
    {
      id: "tf2-088",
      approachId: "sistemica",
      levelIds: ["sis-problema-casais"],
      difficulty: "facil",
      statement: "Segundo as pesquisas de John Gottman sobre casais, os 'Quatro Cavaleiros do Apocalipse' que mais predizem deterioração conjugal são crítica, desprezo, defensividade e obstrução (stonewalling).",
      isTrue: true,
      explanation: "Entre os quatro padrões identificados por Gottman, o desprezo (sarcasmo, deboche, superioridade moral) mostrou-se o preditor isolado mais forte de ruptura conjugal."
    },

    /* ===== BEHAVIORISMO (4 itens: tf2-089 .. tf2-092) ===== */
    {
      id: "tf2-089",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-funcional"],
      difficulty: "dificil",
      statement: "Durante um processo de extinção operante, é comum ocorrer inicialmente uma 'explosão de extinção' (aumento temporário na frequência ou intensidade do comportamento) antes de sua redução.",
      isTrue: true,
      explanation: "Quando o reforço esperado cessa, o organismo frequentemente intensifica a resposta por um período; prever a explosão de extinção evita reforçar acidentalmente a resposta em seu pico."
    },
    {
      id: "tf2-090",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-bandura"],
      difficulty: "facil",
      statement: "Na Teoria Social Cognitiva de Albert Bandura, o 'determinismo recíproco' afirma que fatores pessoais, comportamento e ambiente influenciam-se mutuamente de forma contínua.",
      isTrue: true,
      explanation: "Bandura superou modelos unidirecionais ao propor causalidade triádica recíproca entre cognições/emoções, ações e contexto ambiental."
    },
    {
      id: "tf2-091",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-verbal"],
      difficulty: "dificil",
      statement: "Na Análise do Comportamento, o 'comportamento governado por regras' tende a ser sempre mais sensível e flexível a mudanças sutis nas contingências reais do que o comportamento modelado diretamente pelas contingências.",
      isTrue: false,
      explanation: "Regras aceleram a aprendizagem sem precisar testar erros perigosos, mas podem gerar insensibilidade às contingências reais quando seguidas rigidamente mesmo após o ambiente mudar."
    },
    {
      id: "tf2-092",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-vertentes"],
      difficulty: "medio",
      statement: "Na Psicoterapia Analítica Funcional (FAP, Kohlenberg e Tsai), os CRB2 são comportamentos clinicamente relevantes que representam avanços reais do cliente ocorrendo ao vivo na relação terapêutica.",
      isTrue: true,
      explanation: "Na FAP, CRB1 são problemas em sessão, CRB2 são melhoras emitidas em sessão (que o terapeuta reforça naturalmente) e CRB3 são interpretações funcionais feitas pelo cliente."
    },

    /* ===== HUMANISMO & EXISTENCIAL (4 itens: tf2-093 .. tf2-096) ===== */
    {
      id: "tf2-093",
      approachId: "humanismo",
      levelIds: ["hum-teoria-rogers-maslow"],
      difficulty: "facil",
      statement: "Na Abordagem Centrada na Pessoa (Carl Rogers), 'aceitação positiva incondicional' significa concordar com todos os atos destrutivos do cliente e jamais estabelecer limites éticos.",
      isTrue: false,
      explanation: "Aceitação positiva incondicional significa valorizar a dignidade da pessoa sem julgá-la moralmente ou impor condições de valor, o que não implica aprovar condutas prejudiciais nem abrir mão de limites éticos."
    },
    {
      id: "tf2-094",
      approachId: "humanismo",
      levelIds: ["hum-teoria-gestalt-fenom"],
      difficulty: "medio",
      statement: "Na Gestalt-terapia, a 'retroflexão' ocorre quando a pessoa volta contra si mesma a energia ou ação que originalmente gostaria de dirigir ao ambiente ou a outra pessoa.",
      isTrue: true,
      explanation: "Na retroflexão, o sujeito faz a si mesmo o que desejaria fazer ao outro (ou o que gostaria que o outro fizesse por ele), muitas vezes manifestando tensão corporal ou autocrítica."
    },
    {
      id: "tf2-095",
      approachId: "humanismo",
      levelIds: ["hum-teoria-dasein"],
      difficulty: "dificil",
      statement: "Na fenomenologia de Edmund Husserl, a 'epoché' (redução fenomenológica) convida a colocar em suspensão preconceitos e teorias prévias para descrever o fenômeno tal como se mostra à consciência.",
      isTrue: true,
      explanation: "Suspender julgamentos apressados ('colocar entre parênteses') permite uma escuta clínica mais fiel à experiência vivida pelo outro."
    },
    {
      id: "tf2-096",
      approachId: "humanismo",
      levelIds: ["hum-problema-luto"],
      difficulty: "medio",
      statement: "Na perspectiva existencial-humanista, o processo de luto segue rigidamente cinco etapas lineares obrigatórias que todas as pessoas atravessam exatamente na mesma ordem.",
      isTrue: false,
      explanation: "O luto é singular, dinâmico e não linear; mesmo o modelo de Kübler-Ross não deve ser aplicado como sequência rígida e obrigatória."
    },

    /* ===== PSICOLOGIA ANALITICA / JUNG (4 itens: tf2-097 .. tf2-100) ===== */
    {
      id: "tf2-097",
      approachId: "jung",
      levelIds: ["jung-teoria-tipos"],
      difficulty: "facil",
      statement: "Na tipologia de Carl Gustav Jung, extroversão e introversão designam a direção predominante da energia psíquica (libido) voltada, respectivamente, para o objeto externo ou para o mundo subjetivo interno.",
      isTrue: true,
      explanation: "Para Jung, todos possuem ambas as atitudes, embora uma predomine na consciência enquanto a outra atua de modo compensatório no inconsciente."
    },
    {
      id: "tf2-098",
      approachId: "jung",
      levelIds: ["jung-teoria-simbolos"],
      difficulty: "medio",
      statement: "Na Psicologia Analítica, Jung diferencia signo de símbolo afirmando que o símbolo possui sempre um único significado fixo e esgotável por um dicionário universal de sonhos.",
      isTrue: false,
      explanation: "O signo aponta para algo conhecido e convencional; o símbolo vivo expressa de modo melhor possível algo ainda parcialmente desconhecido e multifacetado, exigindo amplificação contextual."
    },
    {
      id: "tf2-099",
      approachId: "jung",
      levelIds: ["jung-teoria-posjung"],
      difficulty: "dificil",
      statement: "Entre as escolas pós-junguianas sistematizadas por Andrew Samuels, a Escola Desenvolvimental (liderada por Michael Fordham) enfatiza a análise da infância, a deintegração/reintegração do Self primário e a transferência clínica.",
      isTrue: true,
      explanation: "Samuels distinguiu três vertentes pós-junguianas: Clássica (von Franz), Desenvolvimental (Fordham) e Arquetípica (Hillman)."
    },
    {
      id: "tf2-100",
      approachId: "jung",
      levelIds: ["jung-problema-sonhos"],
      difficulty: "medio",
      statement: "Na clínica junguiana, a técnica da 'imaginação ativa' convida o analisando a dialogar conscientemente com imagens, figuras oníricas ou emoções do inconsciente, mantendo a postura ativa do Ego.",
      isTrue: true,
      explanation: "A imaginação ativa promove confronto criativo entre consciência e inconsciente, favorecendo a função transcendente e a individuação."
    },

    /* ===== PROCESSOS PSICOLOGICOS BASICOS (4 itens: tf2-101 .. tf2-104) ===== */
    {
      id: "tf2-101",
      approachId: "ppb",
      levelIds: ["ppb-teoria-atencao"],
      difficulty: "facil",
      statement: "O Efeito Stroop demonstra interferência cognitiva quando precisamos nomear a cor da tinta de uma palavra que designa outra cor (como ler 'VERDE' escrito em vermelho), exigindo controle inibitório sobre a leitura automatizada.",
      isTrue: true,
      explanation: "Como a leitura é altamente automatizada em adultos alfabetizados, suprimir a palavra para nomear a cor aumenta o tempo de reação e a demanda de atenção seletiva."
    },
    {
      id: "tf2-102",
      approachId: "ppb",
      levelIds: ["ppb-teoria-aprendizagem"],
      difficulty: "medio",
      statement: "Nos experimentos clássicos de Edward Tolman sobre 'aprendizagem latente' em labirintos, os ratos só formavam mapas cognitivos quando recebiam comida imediatamente em cada tentativa desde o primeiro dia.",
      isTrue: false,
      explanation: "Tolman provou que ratos exploravam o labirinto e construíam mapas cognitivos mesmo sem recompensa inicial, revelando rapidamente esse aprendizado assim que o reforço era introduzido."
    },
    {
      id: "tf2-103",
      approachId: "ppb",
      levelIds: ["ppb-problema-vieses-esquecimento"],
      difficulty: "facil",
      statement: "Os estudos de Elizabeth Loftus sobre o 'efeito de desinformação' demonstraram que informações sugestivas apresentadas após um evento podem alterar a lembrança original e criar falsas memórias.",
      isTrue: true,
      explanation: "A memória humana é reconstrutiva, não uma gravação de vídeo fixa, o que tem grandes implicações para a clínica e para depoimentos testemunhais."
    },
    {
      id: "tf2-104",
      approachId: "ppb",
      levelIds: ["ppb-problema-sono-consciencia"],
      difficulty: "dificil",
      statement: "Durante o sono REM, o cérebro entra em silêncio elétrico quase total e os músculos esqueléticos apresentam hiperatividade motora intensa para encenar os sonhos.",
      isTrue: false,
      explanation: "No sono REM (sono paradoxal), a atividade cortical é alta e semelhante à vigília, com sonhos vívidos e atonia muscular (paralisia fisiológica protetora) para impedir que o corpo encene o sonho."
    },

    /* ===== DESENVOLVIMENTO HUMANO (4 itens: tf2-105 .. tf2-108) ===== */
    {
      id: "tf2-105",
      approachId: "desenvolvimento",
      levelIds: ["des-teoria-piaget"],
      difficulty: "facil",
      statement: "Para Jean Piaget, a 'permanência do objeto' — compreender que um objeto continua existindo mesmo fora do campo visual — é uma conquista fundamental do estágio sensório-motor.",
      isTrue: true,
      explanation: "Desenvolvida gradualmente nos dois primeiros anos de vida, a permanência do objeto marca um salto essencial na representação mental."
    },
    {
      id: "tf2-106",
      approachId: "desenvolvimento",
      levelIds: ["des-teoria-vygotsky"],
      difficulty: "medio",
      statement: "Segundo Lev Vygotsky, a fala privada (ou egocêntrica) da criança pequena desaparece por ser sinal de imaturidade social inútil, sem qualquer papel na regulação do pensamento.",
      isTrue: false,
      explanation: "Diferente da leitura inicial de Piaget, Vygotsky demonstrou que a fala privada é um instrumento crucial de autorregulação que posteriormente se internaliza como fala interior."
    },
    {
      id: "tf2-107",
      approachId: "desenvolvimento",
      levelIds: ["des-teoria-wallon-bronf"],
      difficulty: "dificil",
      statement: "No Modelo Bioecológico de Urie Bronfenbrenner, o 'mesossistema' refere-se às interações entre dois ou mais microssistemas dos quais a pessoa participa diretamente, como a relação entre família e escola.",
      isTrue: true,
      explanation: "Bronfenbrenner organizou os contextos em microssistema, mesossistema (articulação entre microssistemas), exossistema, macrossistema e cronossistema."
    },
    {
      id: "tf2-108",
      approachId: "desenvolvimento",
      levelIds: ["des-problema-envelhecimento"],
      difficulty: "facil",
      statement: "Na Psicologia do Envelhecimento, 'senescência' refere-se ao envelhecimento fisiológico saudável e esperado, enquanto 'senilidade' designa processos patológicos ou declínios causados por doenças.",
      isTrue: true,
      explanation: "Diferenciar senescência de senilidade combate o etarismo e evita tratar demências ou depressão em idosos como 'coisa normal da idade'."
    },

    /* ===== PSICOPATOLOGIA (4 itens: tf2-109 .. tf2-112) ===== */
    {
      id: "tf2-109",
      approachId: "psicopatologia",
      levelIds: ["pat-teoria-semiologia"],
      difficulty: "facil",
      statement: "Na semiologia psíquica, a 'ilusão' é a percepção deformada de um objeto real presente, enquanto a 'alucinação' é uma percepção clara e vívida que ocorre sem estímulo sensorial externo correspondente.",
      isTrue: true,
      explanation: "Distinguir ilusão (com objeto real distorcido) de alucinação (sem objeto real) é um dos fundamentos do Exame do Estado Mental."
    },
    {
      id: "tf2-110",
      approachId: "psicopatologia",
      levelIds: ["pat-problema-bipolar"],
      difficulty: "medio",
      statement: "No DSM-5-TR, a diferença central entre Transtorno Bipolar Tipo I e Tipo II é que o Tipo II requer obrigatoriamente ao menos um episódio de mania plena com hospitalização.",
      isTrue: false,
      explanation: "É o inverso: o Tipo I é definido pela ocorrência de ao menos um episódio maníaco pleno, enquanto o Tipo II exige ao menos um episódio hipomaníaco e um episódio depressivo maior, sem histórico de mania."
    },
    {
      id: "tf2-111",
      approachId: "psicopatologia",
      levelIds: ["pat-problema-esquizofrenia"],
      difficulty: "medio",
      statement: "Na Esquizofrenia, sintomas como embotamento afetivo, avolição e alogia são classificados como 'sintomas negativos' por representarem redução ou perda de funções habituais.",
      isTrue: true,
      explanation: "Sintomas positivos acrescentam fenômenos (delírios, alucinações); sintomas negativos expressam diminuição da expressão emocional, motivação ou fluência verbal."
    },
    {
      id: "tf2-112",
      approachId: "psicopatologia",
      levelIds: ["pat-problema-tept"],
      difficulty: "dificil",
      statement: "Para o diagnóstico de Transtorno de Estresse Pós-Traumático (TEPT) segundo o DSM-5-TR, basta que os sintomas de revivência e hipervigilância durem 5 dias logo após o evento traumático.",
      isTrue: false,
      explanation: "Sintomas entre 3 dias e 1 mês caracterizam o Transtorno de Estresse Agudo; o diagnóstico de TEPT requer persistência dos sintomas por mais de 1 mês com sofrimento ou prejuízo funcional."
    },

    /* ===== ESCOLAR & EDUCACAO (4 itens: tf2-113 .. tf2-116) ===== */
    {
      id: "tf2-113",
      approachId: "escolar",
      levelIds: ["esc-teoria-politicas"],
      difficulty: "facil",
      statement: "A Lei Federal nº 13.935/2019 dispõe sobre a prestação de serviços de Psicologia e de Serviço Social nas redes públicas de educação básica, integrados ao projeto político-pedagógico escolar.",
      isTrue: true,
      explanation: "A Lei 13.935/2019 fortalece equipes multiprofissionais na educação básica para atuar institucionalmente na qualidade do processo ensino-aprendizagem e nas relações escolares."
    },
    {
      id: "tf2-114",
      approachId: "escolar",
      levelIds: ["esc-problema-medicalizacao"],
      difficulty: "medio",
      statement: "Na Psicologia Escolar Crítica (Maria Helena Souza Patto), a medicalização da educação ocorre quando questões pedagógicas, sociais e institucionais do fracasso escolar são reduzidas a supostas doenças individuais do aluno.",
      isTrue: true,
      explanation: "Criticar a medicalização não nega diagnósticos legítimos, mas recusa patologizar conflitos escolares e desigualdades sociais transformando-os em problemas meramente biológicos."
    },
    {
      id: "tf2-115",
      approachId: "escolar",
      levelIds: ["esc-problema-inclusao"],
      difficulty: "facil",
      statement: "Segundo a Lei Brasileira de Inclusão (LBI), as escolas regulares privadas podem cobrar mensalidade adicional obrigatória de famílias de estudantes com deficiência para custear adaptações razoáveis.",
      isTrue: false,
      explanation: "A LBI (art. 28) proíbe expressamente a cobrança de valores adicionais de qualquer natureza para garantir acessibilidade e inclusão escolar a estudantes com deficiência."
    },
    {
      id: "tf2-116",
      approachId: "escolar",
      levelIds: ["esc-problema-opc"],
      difficulty: "medio",
      statement: "Na Orientação Profissional contemporânea, o objetivo principal é aplicar um único teste vocacional fechado para revelar a única profissão geneticamente destinada ao adolescente.",
      isTrue: false,
      explanation: "A Orientação Profissional contemporânea promove autoconhecimento, análise crítica do mundo do trabalho e autonomia decisória contínua ao longo da vida, não determinismo vocacional."
    },

    /* ===== AVALIACAO PSICOLOGICA & PSICOMETRIA (4 itens: tf2-117 .. tf2-120) ===== */
    {
      id: "tf2-117",
      approachId: "avaliacao",
      levelIds: ["ava-teoria-tri-tct"],
      difficulty: "dificil",
      statement: "Na Teoria de Resposta ao Item (TRI), a modelagem da probabilidade de acerto em cada item em função do traço latente (theta) viabiliza a Testagem Adaptativa Computadorizada.",
      isTrue: true,
      explanation: "Por estimar parâmetros item a item invariantes em relação à amostra, a TRI permite selecionar dinamicamente itens ajustados ao nível do examinando."
    },
    {
      id: "tf2-118",
      approachId: "avaliacao",
      levelIds: ["ava-teoria-satepsi-etica"],
      difficulty: "facil",
      statement: "Conforme a Resolução CFP nº 31/2022, um teste psicológico classificado como 'Desfavorável' no SATEPSI pode ser utilizado livremente em laudos judiciais desde que o psicólogo goste do instrumento.",
      isTrue: false,
      explanation: "O uso profissional de testes psicológicos desfavoráveis no SATEPSI constitui falta ética; para uso técnico profissional, os testes devem constar como favoráveis e vigentes no SATEPSI."
    },
    {
      id: "tf2-119",
      approachId: "avaliacao",
      levelIds: ["ava-problema-laudos"],
      difficulty: "dificil",
      statement: "Na Resolução CFP nº 06/2019, o 'Laudo Psicológico' dispensa a realização prévia de um processo de avaliação psicológica, podendo ser emitido a partir de uma conversa informal breve.",
      isTrue: false,
      explanation: "Segundo a Resolução CFP nº 06/2019, o Laudo Psicológico resulta obrigatoriamente de um processo estruturado de avaliação psicológica e exige identificação, descrição da demanda, procedimento, análise e conclusão."
    },
    {
      id: "tf2-120",
      approachId: "avaliacao",
      levelIds: ["ava-problema-vieses"],
      difficulty: "dificil",
      statement: "Na Avaliação Terapêutica proposta por Stephen Finn, o avaliado participa colaborativamente formulando perguntas sobre si mesmo e discutindo os achados, transformando a avaliação em experiência terapêutica.",
      isTrue: true,
      explanation: "A Avaliação Terapêutica supera o modelo unilateral de coleta fria de dados ao engajar o cliente na investigação e na devolutiva empática dos resultados."
    }
  ];

  /* =========================================================================
     2. MATCH COLUMN BANK 2 (48 sets x 3 pares: m2-01 .. m2-48)
     ========================================================================= */
  var bank2Match = [
    /* ===== JURIDICA & FORENSE (6 sets: m2-01 .. m2-06) ===== */
    {
      id: "m2-01",
      approachId: "juridica",
      levelIds: ["jur-teoria-fundamentos"],
      difficulty: "facil",
      prompt: "Associe cada papel ou norma na Psicologia Jurídica à sua definição:",
      pairs: [
        { left: "Perito Judicial", right: "Nomeado pelo juiz com imparcialidade para responder quesitos" },
        { left: "Assistente Técnico", right: "Indicado por uma das partes para análise crítica e quesitação" },
        { left: "Resolução CFP 08/2010", right: "Veda acumular papel de psicoterapeuta e perito no mesmo caso" }
      ],
      explanation: "Delimitar claramente os papéis de perito, assistente técnico e clínico garante rigor metodológico e ética no Judiciário."
    },
    {
      id: "m2-02",
      approachId: "juridica",
      levelIds: ["jur-teoria-pericia"],
      difficulty: "medio",
      prompt: "Ligue cada conceito da Lei 13.431/2017 e da perícia forense ao seu significado:",
      pairs: [
        { left: "Escuta Especializada", right: "Entrevista na rede de proteção focada no cuidado e acolhimento" },
        { left: "Depoimento Especial", right: "Oitiva judicial protegida para produção de prova sem revitimização" },
        { left: "Convite Narrativo Aberto", right: "Pergunta não indutiva que preserva a fidedignidade da memória" }
      ],
      explanation: "Separar proteção de produção de prova e evitar perguntas sugestivas protege crianças e adolescentes na Justiça."
    },
    {
      id: "m2-03",
      approachId: "juridica",
      levelIds: ["jur-teoria-familia-direito"],
      difficulty: "medio",
      prompt: "Associe cada conceito do Direito de Família à leitura da Psicologia Jurídica:",
      pairs: [
        { left: "Guarda Compartilhada", right: "Corresponsabilidade parental e decisões conjuntas pelos filhos" },
        { left: "Mediação Familiar", right: "Diálogo voluntário assistido para pactuar convivência sem violência" },
        { left: "Crítica científica à SAP", right: "Ausência no DSM-5-TR/CID-11 e risco de silenciar violências reais" }
      ],
      explanation: "Em Varas de Família, a psicologia prioriza o melhor interesse da criança e evita rótulos sem lastro diagnóstico."
    },
    {
      id: "m2-04",
      approachId: "juridica",
      levelIds: ["jur-teoria-criminologia"],
      difficulty: "dificil",
      prompt: "Ligue cada eixo da Criminologia Crítica e do sistema prisional à sua definição:",
      pairs: [
        { left: "Teoria da Rotulação", right: "Analisa como o sistema penal produz seletivamente o estigma de desviante" },
        { left: "Justiça Restaurativa", right: "Foca responsabilização ativa, diálogo seguro e reparação de danos" },
        { left: "Crítica ao Exame Criminológico", right: "Recusa previsão determinista de periculosidade futura sem base empírica" }
      ],
      explanation: "A Psicologia Jurídica crítica articula direitos humanos, leitura social do cárcere e práticas restaurativas."
    },
    {
      id: "m2-05",
      approachId: "juridica",
      levelIds: ["jur-problema-infancia-eca", "jur-problema-sinase"],
      difficulty: "facil",
      prompt: "Associe cada dispositivo do ECA e do SINASE à sua função protetiva:",
      pairs: [
        { left: "Proteção Integral (ECA)", right: "Reconhece crianças e adolescentes como sujeitos plenos de direitos" },
        { left: "Família Acolhedora", right: "Acolhimento provisório individualizado visando reintegração segura" },
        { left: "PIA no SINASE", right: "Plano individual participativo que orienta a medida socioeducativa" }
      ],
      explanation: "ECA e SINASE substituem a lógica punitiva menorista pela garantia de direitos e fortalecimento de vínculos."
    },
    {
      id: "m2-06",
      approachId: "juridica",
      levelIds: ["jur-problema-violencia", "jur-problema-interdicao"],
      difficulty: "medio",
      prompt: "Ligue cada dispositivo de proteção contra violência e de capacidade civil ao seu foco:",
      pairs: [
        { left: "Ciclo da Violência (Walker)", right: "Alternância de tensão, explosão e lua de mel que dificulta ruptura" },
        { left: "Curatela na LBI (2015)", right: "Medida extraordinária restrita a atos patrimoniais e negociais" },
        { left: "Tomada de Decisão Apoiada", right: "Apoio por pessoas de confiança escolhidas preservando autonomia civil" }
      ],
      explanation: "Tanto a Lei Maria da Penha quanto a LBI reafirmam autonomia, proteção integral e enfrentamento a violências."
    },

    /* ===== NEUROPSICOLOGIA & PSICOFARMACOLOGIA (4 sets: m2-07 .. m2-10) ===== */
    {
      id: "m2-07",
      approachId: "neuropsicologia",
      levelIds: ["neu-teoria-psicofarmacologia"],
      difficulty: "facil",
      prompt: "Associe cada classe psicofarmacológica ao seu mecanismo principal:",
      pairs: [
        { left: "ISRS (ex.: sertralina)", right: "Bloqueia transportador SERT elevando serotonina sináptica" },
        { left: "Benzodiazepínicos", right: "Modulação alostérica positiva no receptor inibitório GABA-A" },
        { left: "Psicoestimulantes (TDAH)", right: "Aumentam sinalização dopaminérgica e noradrenérgica pré-frontal" }
      ],
      explanation: "Conhecer os mecanismos básicos das classes de psicofármacos qualifica o diálogo interdisciplinar com a Psiquiatria."
    },
    {
      id: "m2-08",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-psicofarmacos"],
      difficulty: "medio",
      prompt: "Ligue cada fenômeno clínico da interface psicoterapia-psicofarmacologia ao seu sentido:",
      pairs: [
        { left: "Latência Terapêutica", right: "Intervalo de 2 a 6 semanas para resposta plena de antidepressivos" },
        { left: "Síndrome de Descontinuação", right: "Sintomas físicos/emocionais ao interromper abruptamente um fármaco" },
        { left: "Tratamento Combinado", right: "Sinergia entre psicoterapia e medicação em quadros moderados/graves" }
      ],
      explanation: "Psicoeducação sobre latência e retirada médica gradual reduz abandono precoce e melhora os desfechos clínicos."
    },
    {
      id: "m2-09",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-tdah", "neu-problema-tea"],
      difficulty: "medio",
      prompt: "Associe cada constructo neuropsicológico no TDAH e no TEA à sua descrição:",
      pairs: [
        { left: "Controle Inibitório", right: "Frear respostas impulsivas e filtrar distratores irrelevantes" },
        { left: "Teoria da Mente", right: "Inferir estados mentais, crenças e intenções de outras pessoas" },
        { left: "Coerência Central", right: "Tendência a integrar detalhes locais em um sentido global contextual" }
      ],
      explanation: "Avaliar funções executivas e cognição social permite intervenções neuropsicológicas personalizadas."
    },
    {
      id: "m2-10",
      approachId: "neuropsicologia",
      levelIds: ["neu-problema-alzheimer", "neu-problema-afasias"],
      difficulty: "dificil",
      prompt: "Ligue cada quadro neuropsicológico ao seu perfil clínico característico:",
      pairs: [
        { left: "Afasia de Broca", right: "Fala não fluente e telegráfica com compreensão mais preservada" },
        { left: "Afasia de Wernicke", right: "Fala fluente com parafasias/jargão e grave déficit de compreensão" },
        { left: "Comprometimento Cognitivo Leve", right: "Declínio cognitivo objetivo com preservação da independência diária" }
      ],
      explanation: "Diferenciar perfis afásicos e estágios pré-demenciais orienta o diagnóstico diferencial e a reabilitação cognitiva."
    },

    /* ===== PESQUISA & EVIDENCIAS (5 sets: m2-11 .. m2-15) ===== */
    {
      id: "m2-11",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-metodos", "pes-teoria-estatistica-pbep"],
      difficulty: "facil",
      prompt: "Associe cada pilar metodológico e estatístico à sua função na pesquisa:",
      pairs: [
        { left: "Randomização", right: "Distribui aleatoriamente participantes para controlar confundidores" },
        { left: "Tamanho de Efeito", right: "Quantifica a magnitude prática da diferença além do valor-p" },
        { left: "Tripé da PBEP (APA)", right: "Integra melhor evidência, expertise clínica e valores do paciente" }
      ],
      explanation: "Combinar rigor experimental, leitura além do p-valor e julgamento clínico sustenta a prática baseada em evidências."
    },
    {
      id: "m2-12",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-qualitativa"],
      difficulty: "medio",
      prompt: "Ligue cada conceito da pesquisa qualitativa em Psicologia ao seu significado:",
      pairs: [
        { left: "Análise Temática (Braun & Clarke)", right: "Identificação reflexiva de padrões de significado nos relatos" },
        { left: "Saturação Teórica", right: "Ponto em que novas coletas não trazem categorias substanciais novas" },
        { left: "Reflexividade", right: "Exame crítico contínuo do lugar e das escolhas do pesquisador" }
      ],
      explanation: "A qualidade na pesquisa qualitativa apoia-se em transparência analítica, reflexividade e consistência interpretativa."
    },
    {
      id: "m2-13",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-revisao"],
      difficulty: "dificil",
      prompt: "Associe cada ferramenta de Revisão Sistemática e Metanálise à sua função:",
      pairs: [
        { left: "Estratégia PICO", right: "Estrutura pergunta clínica (População, Intervenção, Comparação, Desfecho)" },
        { left: "Protocolo PRISMA", right: "Diretriz de transparência e fluxograma de seleção de artigos" },
        { left: "Forest Plot", right: "Gráfico que exibe efeitos individuais dos estudos e síntese global" }
      ],
      explanation: "PICO, PRISMA e forest plot tornam as sínteses de evidência auditáveis e replicáveis."
    },
    {
      id: "m2-14",
      approachId: "pesquisa",
      levelIds: ["pes-teoria-instrumentos", "pes-problema-projetos"],
      difficulty: "facil",
      prompt: "Ligue cada recurso de coleta e planejamento de pesquisa à sua descrição:",
      pairs: [
        { left: "Escala Likert", right: "Itens ordenados que medem grau de concordância ou frequência" },
        { left: "Triangulação Quanti-Quali", right: "Integração complementar de dados numéricos e interpretativos" },
        { left: "Plataforma Brasil", right: "Base nacional obrigatória para submissão ética ao sistema CEP/CONEP" }
      ],
      explanation: "Escolher bem instrumentos, combinar métodos e cumprir tramitação ética garantem integridade em projetos e TCCs."
    },
    {
      id: "m2-15",
      approachId: "pesquisa",
      levelIds: ["pes-problema-etica-replicacao", "pes-problema-leitura-critica"],
      difficulty: "dificil",
      prompt: "Associe cada desafio ético ou metodológico da ciência à sua definição:",
      pairs: [
        { left: "p-hacking", right: "Testar múltiplas análises seletivas até forçar p < 0,05" },
        { left: "Viés de Publicação", right: "Tendência de publicar só resultados positivos e engavetar nulos" },
        { left: "TCLE", right: "Documento de consentimento livre, claro e revogável do participante" }
      ],
      explanation: "Reconhecer vieses de publicação e práticas questionáveis protege a leitura crítica e a ética científica."
    },

    /* ===== SOCIAL, POLITICA & COMUNITARIA (4 sets: m2-16 .. m2-19) ===== */
    {
      id: "m2-16",
      approachId: "social",
      levelIds: ["soc-teoria-grupos-identidade"],
      difficulty: "medio",
      prompt: "Associe cada fenômeno de dinâmica grupal e identidade social à sua definição:",
      pairs: [
        { left: "Pensamento Grupal (Janis)", right: "Busca excessiva de consenso que sufoca críticas em decisões" },
        { left: "Polarização Grupal", right: "Tendência da discussão grupal a extremar a posição inicial" },
        { left: "Identidade Social (Tajfel)", right: "Autoconceito vinculado à pertença e distintividade do endogrupo" }
      ],
      explanation: "Processos grupais moldam decisões coletivas, coesão e relações intergrupais em instituições e na sociedade."
    },
    {
      id: "m2-17",
      approachId: "social",
      levelIds: ["soc-teoria-politica"],
      difficulty: "dificil",
      prompt: "Ligue cada conceito da Psicologia Política ao seu significado central:",
      pairs: [
        { left: "Ideologia", right: "Sistema de sentidos que naturaliza ou legitima relações de poder" },
        { left: "Conscientização (Martín-Baró)", right: "Leitura crítica da realidade social voltada à ação transformadora" },
        { left: "Mobilização Coletiva", right: "Organização de sujeitos em torno de demandas públicas e direitos" }
      ],
      explanation: "A Psicologia Política examina como subjetividade, ideologia e participação coletiva se constroem mutuamente."
    },
    {
      id: "m2-18",
      approachId: "social",
      levelIds: ["soc-problema-genero-raca"],
      difficulty: "facil",
      prompt: "Associe cada categoria crítica das relações raciais e de gênero à sua definição:",
      pairs: [
        { left: "Interseccionalidade", right: "Sobreposição articulada de marcadores como raça, gênero e classe" },
        { left: "Branquitude", right: "Posição estrutural de privilégio racial frequentemente naturalizada" },
        { left: "Racismo Institucional", right: "Normas e práticas organizacionais que reproduzem desigualdade racial" }
      ],
      explanation: "Reconhecer determinantes raciais e de gênero é compromisso ético da Psicologia brasileira com os direitos humanos."
    },
    {
      id: "m2-19",
      approachId: "social",
      levelIds: ["soc-problema-vulnerabilidade", "soc-problema-comunitaria"],
      difficulty: "medio",
      prompt: "Ligue cada política ou conceito da atuação territorial ao seu escopo:",
      pairs: [
        { left: "Consultório na Rua", right: "Equipe itinerante do SUS que cuida da população em situação de rua" },
        { left: "PAIF (CRAS)", right: "Serviço de proteção básica voltado ao fortalecimento de vínculos" },
        { left: "Pobreza Multidimensional", right: "Privações simultâneas de renda, moradia, saúde, educação e direitos" }
      ],
      explanation: "O trabalho territorial exige intersetorialidade entre SUS, SUAS e rede comunitária sem culpabilizar sujeitos vulnerabilizados."
    },

    /* ===== HISTORIA, ETICA & SUS (4 sets: m2-20 .. m2-23) ===== */
    {
      id: "m2-20",
      approachId: "saude_etica",
      levelIds: ["sae-teoria-escolas-br", "sae-teoria-bioetica-dh"],
      difficulty: "facil",
      prompt: "Associe cada marco histórico ou normativo da Psicologia no Brasil à sua diretriz:",
      pairs: [
        { left: "Lei nº 4.119/1962", right: "Regulamentou a profissão e os cursos de Psicologia no Brasil" },
        { left: "Laicidade Profissional", right: "Respeita crenças do cliente sem impor valores religiosos na prática" },
        { left: "Resolução CFP 09/2024", right: "Regulamenta atendimento mediado por TDICs com rigor ético e sigilo" }
      ],
      explanation: "Conhecer a história legal e as resoluções atualizadas do CFP assegura exercício profissional ético e seguro."
    },
    {
      id: "m2-21",
      approachId: "saude_etica",
      levelIds: ["sae-problema-hospitalar"],
      difficulty: "medio",
      prompt: "Ligue cada dispositivo da Psicologia na Atenção Primária à Saúde (UBS/ESF) à sua função:",
      pairs: [
        { left: "Equipes eMulti", right: "Atuação multiprofissional compartilhada na Atenção Primária do SUS" },
        { left: "Matriciamento", right: "Suporte técnico-pedagógico e discussão conjunta de casos com a ESF" },
        { left: "Clínica Ampliada", right: "Cuidado integral que considera sujeito, território e determinantes sociais" }
      ],
      explanation: "Na UBS/ESF, o psicólogo supera o atendimento fragmentado ao construir projetos terapêuticos singulares em equipe."
    },
    {
      id: "m2-22",
      approachId: "saude_etica",
      levelIds: ["sae-problema-emergencias"],
      difficulty: "facil",
      prompt: "Associe os três pilares dos Primeiros Cuidados Psicológicos (OMS) à sua ação:",
      pairs: [
        { left: "Observar (Look)", right: "Checar segurança imediata, necessidades básicas e reações graves" },
        { left: "Escutar (Listen)", right: "Acolher sem pressionar relatos e oferecer presença calma" },
        { left: "Conectar (Link)", right: "Articular informações confiáveis, familiares e serviços da rede" }
      ],
      explanation: "Observar, Escutar e Conectar oferecem suporte humano seguro e baseado em evidências em situações de desastre."
    },
    {
      id: "m2-23",
      approachId: "saude_etica",
      levelIds: ["sae-problema-suicidio-prevencao"],
      difficulty: "medio",
      prompt: "Ligue cada conceito de prevenção ao suicídio e manejo de crise à sua definição:",
      pairs: [
        { left: "Plano de Segurança", right: "Acordo escrito com sinais de alerta, estratégias e contatos de ajuda" },
        { left: "Posvenção", right: "Acolhimento e cuidado aos sobreviventes enlutados após um suicídio" },
        { left: "Fatores de Proteção", right: "Vínculos de apoio, acesso à rede de cuidado e razões para viver" }
      ],
      explanation: "Manejo de crise, plano de segurança colaborativo e posvenção salvam vidas e fortalecem redes de cuidado."
    },

    /* ===== TCC (4 sets: m2-24 .. m2-27) ===== */
    {
      id: "m2-24",
      approachId: "tcc",
      levelIds: ["tcc-teoria-esquemas"],
      difficulty: "medio",
      prompt: "Associe cada conceito da Terapia dos Esquemas (Jeffrey Young) ao seu papel:",
      pairs: [
        { left: "Esquema Inicial Desadaptativo", right: "Padrão emocional e cognitivo antigo formado por necessidades frustradas" },
        { left: "Modo Adulto Saudável", right: "Parte integrada que cuida, valida e estabelece limites realistas" },
        { left: "Hipercompensação", right: "Estilo de enfrentamento que age no extremo oposto ao esquema" }
      ],
      explanation: "A Terapia dos Esquemas integra técnicas cognitivas, vivenciais e relacionais para fortalecer o Adulto Saudável."
    },
    {
      id: "m2-25",
      approachId: "tcc",
      levelIds: ["tcc-teoria-dbt"],
      difficulty: "facil",
      prompt: "Ligue cada módulo ou habilidade da DBT (Marsha Linehan) ao seu objetivo:",
      pairs: [
        { left: "Mente Sábia", right: "Síntese equilibrada entre mente emocional e mente racional" },
        { left: "Habilidades TIPP", right: "Regulação fisiológica rápida para atravessar crises agudas" },
        { left: "DEAR MAN", right: "Roteiro de efetividade interpessoal para pedidos e limites claros" }
      ],
      explanation: "A DBT organiza habilidades práticas em quatro módulos: mindfulness, tolerância ao mal-estar, regulação emocional e efetividade interpessoal."
    },
    {
      id: "m2-26",
      approachId: "tcc",
      levelIds: ["tcc-teoria-cft-mct", "tcc-teoria-mct"],
      difficulty: "dificil",
      prompt: "Associe cada constructo da CFT (Gilbert) e da MCT (Wells) à sua definição:",
      pairs: [
        { left: "Sistema de Acalmar (CFT)", right: "Circuito afiliativo ligado a segurança, vínculo e autocompaixão" },
        { left: "Síndrome Cognitivo-Atencional", right: "Ciclo de ruminação, preocupação e monitoramento de ameaças" },
        { left: "Atenção Plena Desapegada", right: "Observar pensamentos sem engajar em controle ou ruminação" }
      ],
      explanation: "CFT e MCT ampliam a terceira onda da TCC trabalhando regulação emocional compassiva e processos metacognitivos."
    },
    {
      id: "m2-27",
      approachId: "tcc",
      levelIds: ["tcc-problema-panico", "tcc-problema-fobia-social", "tcc-problema-insonia"],
      difficulty: "medio",
      prompt: "Ligue cada técnica específica da TCC ao transtorno em que é central:",
      pairs: [
        { left: "Exposição Interoceptiva", right: "Transtorno de Pânico: testar sensações físicas temidas com segurança" },
        { left: "Treino de Foco Externo", right: "Ansiedade Social: reduzir atenção autofocada e testar previsões" },
        { left: "Controle de Estímulos", right: "Insônia (TCC-I): reassociação da cama exclusivamente ao sono" }
      ],
      explanation: "Protocolos baseados em evidências na TCC atacam diretamente os mecanismos mantenedores de cada quadro."
    },

    /* ===== PSICANALISE (3 sets: m2-28 .. m2-30) ===== */
    {
      id: "m2-28",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-lacan"],
      difficulty: "dificil",
      prompt: "Associe os três registros de Jacques Lacan às suas definições:",
      pairs: [
        { left: "Imaginário", right: "Registro da imagem especular, identificações e ilusão de completude" },
        { left: "Simbólico", right: "Campo da linguagem, da lei, dos significantes e do grande Outro" },
        { left: "Real", right: "Aquilo que escapa e resiste à simbolização completa pela linguagem" }
      ],
      explanation: "Na topologia lacaniana, Real, Simbólico e Imaginário enodam-se de forma interdependente na estruturação do sujeito."
    },
    {
      id: "m2-29",
      approachId: "psicanalise",
      levelIds: ["psi-teoria-winnicott-klein", "psi-teoria-klein"],
      difficulty: "medio",
      prompt: "Ligue cada conceito de Winnicott, Klein e Bion à sua descrição:",
      pairs: [
        { left: "Holding (Winnicott)", right: "Sustentação física e emocional que apoia a continuidade de ser" },
        { left: "Posição Depressiva (Klein)", right: "Integração do objeto total com reconhecimento de ambivalência e reparação" },
        { left: "Rêverie (Bion)", right: "Capacidade de acolher e transformar angústias brutas em pensáveis" }
      ],
      explanation: "A escola inglesa das relações objetais destaca o papel constitutivo do vínculo primário na organização psíquica."
    },
    {
      id: "m2-30",
      approachId: "psicanalise",
      levelIds: ["psi-problema-melancolia", "psi-problema-obsessiva"],
      difficulty: "medio",
      prompt: "Associe cada mecanismo ou dinâmica psicanalítica ao quadro clínico correspondente:",
      pairs: [
        { left: "Sombra do objeto sobre o Ego", right: "Melancolia: perda ambivalente revertida em autoacusação severa" },
        { left: "Isolamento do Afeto", right: "Neurose Obsessiva: separar ideia intrusiva da emoção associada" },
        { left: "Deslocamento Fóbico", right: "Fobias: transferir angústia interna para um objeto externo evitável" }
      ],
      explanation: "Cada estrutura ou sintoma revela formas singulares de defesa diante do conflito pulsional e da angústia."
    },

    /* ===== SISTEMICA (3 sets: m2-31 .. m2-33) ===== */
    {
      id: "m2-31",
      approachId: "sistemica",
      levelIds: ["sis-teoria-milao-bowen"],
      difficulty: "dificil",
      prompt: "Associe cada conceito da Escola de Milão e da Teoria de Bowen à sua definição:",
      pairs: [
        { left: "Perguntas Circulares", right: "Exploram diferenças e padrões relacionais entre membros do sistema" },
        { left: "Triangulação (Bowen)", right: "Inclusão de um terceiro para aliviar tensão ansiosa de uma díade" },
        { left: "Diferenciação do Self", right: "Equilibrar autonomia emocional e pertencimento sem fusão ou corte" }
      ],
      explanation: "Compreender padrões intergeracionais e circularidade amplia a leitura sistêmica além do indivíduo isolado."
    },
    {
      id: "m2-32",
      approachId: "sistemica",
      levelIds: ["sis-teoria-satir-colaborativa", "sis-teoria-eft-colaborativa"],
      difficulty: "medio",
      prompt: "Ligue cada abordagem contemporânea de família e casal à sua marca central:",
      pairs: [
        { left: "Experiencial (Virginia Satir)", right: "Congruência comunicacional, autoestima e escultura familiar" },
        { left: "EFT (Sue Johnson)", right: "Mapeia ciclos de apego adulto e acessa emoções primárias vulneráveis" },
        { left: "Colaborativa (Harlene Anderson)", right: "Postura do não-saber e construção dialógica com o cliente" }
      ],
      explanation: "As escolas sistêmicas contemporâneas valorizam vínculo emocional, diálogo colaborativo e recursos do sistema."
    },
    {
      id: "m2-33",
      approachId: "sistemica",
      levelIds: ["sis-problema-casais", "sis-problema-divorcio"],
      difficulty: "facil",
      prompt: "Associe cada dinâmica conjugal ou pós-divórcio à sua definição:",
      pairs: [
        { left: "Perseguidor-Distanciador", right: "Ciclo em que a cobrança de um intensifica o afastamento do outro" },
        { left: "Conflito de Lealdade", right: "Filho pressionado a escolher lado entre os pais separados" },
        { left: "Coparentalidade", right: "Aliança parental cooperativa mesmo após o término do casamento" }
      ],
      explanation: "Proteger a fronteira parental e desarmar ciclos negativos favorece o bem-estar de casais e filhos."
    },

    /* ===== BEHAVIORISMO (2 sets: m2-34 .. m2-35) ===== */
    {
      id: "m2-34",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-verbal", "beh-teoria-bandura"],
      difficulty: "medio",
      prompt: "Associe cada conceito de Skinner (Comportamento Verbal) e Bandura à sua descrição:",
      pairs: [
        { left: "Mando (Skinner)", right: "Pedido sob controle de privação/motivação que especifica reforçador" },
        { left: "Tato (Skinner)", right: "Nomeação ou descrição sob controle de um estímulo ambiental presente" },
        { left: "Autoeficácia (Bandura)", right: "Crença na própria capacidade de organizar e executar uma ação" }
      ],
      explanation: "Analisar operantes verbais e crenças de eficácia enriquece tanto intervenções clínicas quanto educacionais."
    },
    {
      id: "m2-35",
      approachId: "behaviorismo",
      levelIds: ["beh-teoria-vertentes", "beh-problema-tea-aba"],
      difficulty: "dificil",
      prompt: "Ligue cada abordagem clínica analítico-comportamental ao seu foco central:",
      pairs: [
        { left: "FAP (Kohlenberg & Tsai)", right: "Usa a relação terapêutica ao vivo para modelar CRB2" },
        { left: "IBCT (Jacobson & Christensen)", right: "Combina aceitação emocional e mudança comportamental em casais" },
        { left: "ABA Ética no TEA", right: "Prioriza comunicação funcional, autonomia e reforçamento positivo" }
      ],
      explanation: "As terapias analítico-comportamentais modernas unem análise funcional rigorosa e sensibilidade relacional."
    },

    /* ===== HUMANISMO & EXISTENCIAL (2 sets: m2-36 .. m2-37) ===== */
    {
      id: "m2-36",
      approachId: "humanismo",
      levelIds: ["hum-teoria-gestalt-fenom", "hum-teoria-dasein"],
      difficulty: "medio",
      prompt: "Associe cada conceito da Gestalt-terapia e da Fenomenologia à sua definição:",
      pairs: [
        { left: "Awareness (Gestalt)", right: "Consciência plena do fluxo sensorial, emocional e relacional no agora" },
        { left: "Epoché (Husserl)", right: "Suspensão de juízos prévios para apreender o fenômeno vivido" },
        { left: "Dasein (Heidegger)", right: "Ser-no-mundo constituído em abertura e relação com os outros" }
      ],
      explanation: "A clínica fenomenológico-existencial e gestáltica privilegia a descrição da experiência vivida no encontro terapêutico."
    },
    {
      id: "m2-37",
      approachId: "humanismo",
      levelIds: ["hum-teoria-existencial", "hum-problema-luto"],
      difficulty: "facil",
      prompt: "Ligue cada conceito de Viktor Frankl e Irvin Yalom ao seu significado:",
      pairs: [
        { left: "Vontade de Sentido (Frankl)", right: "Motivação humana primária de encontrar propósito na existência" },
        { left: "Intenção Paradoxal", right: "Técnica logoterápica que usa humor para quebrar ansiedade antecipatória" },
        { left: "Dilemas Existenciais (Yalom)", right: "Morte, liberdade, isolamento existencial e falta de sentido" }
      ],
      explanation: "Encarar as preocupações últimas da existência sustenta escolhas mais livres, autênticas e cheias de sentido."
    },

    /* ===== PSICOLOGIA ANALITICA / JUNG (2 sets: m2-38 .. m2-39) ===== */
    {
      id: "m2-38",
      approachId: "jung",
      levelIds: ["jung-teoria-tipos", "jung-teoria-simbolos"],
      difficulty: "medio",
      prompt: "Associe cada conceito da Psicologia Analítica de Jung à sua descrição:",
      pairs: [
        { left: "Função Inferior", right: "Função psíquica menos diferenciada, porta de acesso ao inconsciente" },
        { left: "Sincronicidade", right: "Coincidência significativa acausal entre estado psíquico e evento externo" },
        { left: "Amplificação Simbólica", right: "Enriquecer imagens oníricas com paralelos culturais e mitológicos" }
      ],
      explanation: "Jung propôs uma leitura simbólica e prospectiva da psique rumo à ampliação da consciência."
    },
    {
      id: "m2-39",
      approachId: "jung",
      levelIds: ["jung-teoria-posjung", "jung-problema-sonhos"],
      difficulty: "dificil",
      prompt: "Ligue cada vertente ou técnica junguiana e pós-junguiana à sua marca:",
      pairs: [
        { left: "Escola Desenvolvimental (Fordham)", right: "Enfatiza infância, transferência e deintegração do Self" },
        { left: "Psicologia Arquetípica (Hillman)", right: "Propõe 'fazer alma' mantendo fidelidade às imagens arquetípicas" },
        { left: "Imaginação Ativa", right: "Diálogo consciente e criativo com figuras e símbolos internos" }
      ],
      explanation: "O campo pós-junguiano dialoga com a clínica contemporânea preservando a riqueza simbólica da obra de Jung."
    },

    /* ===== PROCESSOS PSICOLOGICOS BASICOS (2 sets: m2-40 .. m2-41) ===== */
    {
      id: "m2-40",
      approachId: "ppb",
      levelIds: ["ppb-teoria-atencao", "ppb-teoria-aprendizagem"],
      difficulty: "facil",
      prompt: "Associe cada processo cognitivo básico à sua característica principal:",
      pairs: [
        { left: "Efeito Stroop", right: "Interferência entre leitura automática e nomeação de cor" },
        { left: "Aprendizagem Latente", right: "Aquisição de mapa cognitivo revelada após introdução de reforço" },
        { left: "Habituação", right: "Redução gradual da resposta diante de estímulo repetido inofensivo" }
      ],
      explanation: "Atenção e aprendizagem formam a base experimental para compreender adaptação e controle cognitivo."
    },
    {
      id: "m2-41",
      approachId: "ppb",
      levelIds: ["ppb-problema-vieses-esquecimento", "ppb-problema-sono-consciencia"],
      difficulty: "medio",
      prompt: "Ligue cada fenômeno de memória, atenção e sono à sua descrição:",
      pairs: [
        { left: "Efeito de Desinformação", right: "Sugestões pós-evento que distorcem lembranças (Elizabeth Loftus)" },
        { left: "Cegueira por Desatenção", right: "Não perceber estímulo inesperado visível ao focar em outra tarefa" },
        { left: "Sono REM", right: "Alta atividade cerebral, sonhos vívidos e atonia muscular" }
      ],
      explanation: "Conhecer limites da atenção, reconstrução mnemônica e arquitetura do sono evita interpretações ingênuas sobre a cognição."
    },

    /* ===== PSICOPATOLOGIA (2 sets: m2-42 .. m2-43) ===== */
    {
      id: "m2-42",
      approachId: "psicopatologia",
      levelIds: ["pat-problema-bipolar", "pat-problema-esquizofrenia"],
      difficulty: "medio",
      prompt: "Associe cada quadro psicopatológico ao seu critério distintivo no DSM-5-TR:",
      pairs: [
        { left: "Transtorno Bipolar Tipo I", right: "Definido pela ocorrência de ao menos um episódio maníaco pleno" },
        { left: "Transtorno Bipolar Tipo II", right: "Exige episódio hipomaníaco e depressivo maior, sem mania plena" },
        { left: "Sintomas Negativos", right: "Avolição, alogia e embotamento afetivo na Esquizofrenia" }
      ],
      explanation: "A distinção longitudinal precisa entre depressão unipolar, bipolaridade e psicoses evita erros graves de conduta."
    },
    {
      id: "m2-43",
      approachId: "psicopatologia",
      levelIds: ["pat-problema-personalidade", "pat-problema-tept"],
      difficulty: "dificil",
      prompt: "Ligue cada grupamento ou transtorno à sua característica clínica:",
      pairs: [
        { left: "Cluster B (Personalidade)", right: "Padrões dramáticos/instáveis: Borderline, Narcisista, Antissocial" },
        { left: "Estresse Agudo vs. TEPT", right: "Duração até 1 mês no Estresse Agudo e acima de 1 mês no TEPT" },
        { left: "Esquiva Traumática", right: "Evitação persistente de lembranças, locais ou gatilhos do trauma" }
      ],
      explanation: "Critérios temporais e avaliação longitudinal protegem contra diagnósticos precipitados em situações de crise."
    },

    /* ===== ESCOLAR & EDUCACAO (2 sets: m2-44 .. m2-45) ===== */
    {
      id: "m2-44",
      approachId: "escolar",
      levelIds: ["esc-teoria-politicas", "esc-problema-medicalizacao"],
      difficulty: "facil",
      prompt: "Associe cada marco ou conceito da Psicologia Escolar crítica à sua função:",
      pairs: [
        { left: "Lei nº 13.935/2019", right: "Garante psicólogos e assistentes sociais na rede pública básica" },
        { left: "Crítica à Medicalização", right: "Recusa transformar conflitos pedagógicos e sociais em doença do aluno" },
        { left: "Projeto Político-Pedagógico", right: "Documento coletivo que orienta identidade e ações da escola" }
      ],
      explanation: "A Psicologia Escolar atua sobre o contexto institucional, professores, famílias e políticas — não apenas no aluno isolado."
    },
    {
      id: "m2-45",
      approachId: "escolar",
      levelIds: ["esc-problema-inclusao", "esc-problema-bullying"],
      difficulty: "medio",
      prompt: "Ligue cada estratégia escolar inclusiva ou de convivência à sua descrição:",
      pairs: [
        { left: "PEI (Plano Educacional Individualizado)", right: "Adapta objetivos e recursos pedagógicos às potencialidades do aluno" },
        { left: "Acessibilidade Atitudinal", right: "Superação de preconceitos e barreiras relacionais contra deficiência" },
        { left: "Práticas Restaurativas", right: "Círculos de diálogo que responsabilizam e reparam conflitos escolares" }
      ],
      explanation: "Educação inclusiva e mediação restaurativa promovem pertencimento e reduzem violências no ambiente escolar."
    },

    /* ===== AVALIACAO PSICOLOGICA (2 sets: m2-46 .. m2-47) ===== */
    {
      id: "m2-46",
      approachId: "avaliacao",
      levelIds: ["ava-teoria-tri-tct", "ava-teoria-satepsi-etica"],
      difficulty: "medio",
      prompt: "Associe cada conceito psicométrico e normativo ao seu significado:",
      pairs: [
        { left: "Parâmetro 'b' na TRI", right: "Indica dificuldade ou localização do item na escala do traço" },
        { left: "SATEPSI (CFP)", right: "Sistema que avalia requisitos técnico-científicos mínimos dos testes" },
        { left: "Uso Privativo (Lei 4.119)", right: "Restringe a aplicação profissional de testes psicológicos a psicólogos" }
      ],
      explanation: "Psicometria rigorosa e conformidade com o SATEPSI sustentam avaliações psicológicas válidas e éticas."
    },
    {
      id: "m2-47",
      approachId: "avaliacao",
      levelIds: ["ava-problema-laudos", "ava-problema-vieses"],
      difficulty: "dificil",
      prompt: "Ligue cada documento ou viés na Avaliação Psicológica à sua definição:",
      pairs: [
        { left: "Laudo Psicológico (CFP 06/2019)", right: "Documento técnico resultante de processo de avaliação psicológica" },
        { left: "Efeito Barnum", right: "Aceitar descrições vagas e genéricas como se fossem altamente pessoais" },
        { left: "Avaliação Terapêutica (Finn)", right: "Processo colaborativo com perguntas do cliente e devolutiva empática" }
      ],
      explanation: "Controlar vieses cognitivos e redigir documentos precisos qualifica a devolução ética dos resultados."
    },

    /* ===== ESPORTE & E-SPORTS (1 set: m2-48) ===== */
    {
      id: "m2-48",
      approachId: "esporte",
      levelIds: ["esp-teoria-esports", "esp-problema-burnout-esporte"],
      difficulty: "facil",
      prompt: "Associe cada conceito da Psicologia dos e-Sports e prevenção ao esgotamento à sua descrição:",
      pairs: [
        { left: "Controle de Tilt", right: "Regulação emocional após erros para impedir queda em cascata no jogo" },
        { left: "Comunicação em Scrims", right: "Treino de chamadas objetivas e feedback construtivo sem toxicidade" },
        { left: "Burnout Esportivo", right: "Exaustão física/emocional, desvalorização do esporte e queda de rendimento" }
      ],
      explanation: "Nos e-Sports, saúde mental, rotina de sono, regulação emocional e comunicação de equipe são decisivos para longevidade competitiva."
    }
  ];

  /* =========================================================================
     3. CLINICAL CASE EXTRA (1 caso completo de 5 turnos: Juridica & Forense)
     ========================================================================= */
  var bank2Cases = [
    {
      id: "case-jur-guarda",
      title: "Lucas entre Dois Mundos: Perícia em Vara de Família",
      patientName: "Família de Lucas (8 anos) — Disputa de Guarda",
      patientEmoji: "⚖️",
      approachId: "juridica",
      approachName: "Jurídica & Forense",
      color: "#7C3AED",
      difficulty: "dificil",
      summary: "Você é psicólogo(a) perito(a) nomeado(a) pelo Juízo da 2ª Vara de Família para realizar estudo psicossocial em uma ação litigiosa de modificação de guarda de Lucas, 8 anos. Os pais, Ricardo e Camila, divorciaram-se há dois anos. Ricardo acusa Camila de 'Síndrome de Alienação Parental' porque Lucas tem chorado antes de algumas visitas; Camila relata que o filho volta assustado após discussões ríspidas do pai. Você precisará conduzir a perícia com autonomia técnica, imparcialidade, escuta protegida da criança e rigor ético (Resoluções CFP nº 08/2010 e nº 06/2019).",
      objective: "Praticar o posicionamento técnico-ético do perito judicial diante de alegações de 'alienação parental', resistir à pressão de advogados por diagnósticos parciais, conduzir escuta lúdica não indutiva com criança, manejar sigilo e limites na entrevista com genitores e redigir conclusão pericial ética conforme a Resolução CFP nº 06/2019.",
      turns: [
        {
          speaker: "Despacho Judicial & Análise Inicial dos Autos",
          context: "Abertura da perícia — autonomia técnica e postura crítica diante da alegação de 'SAP'",
          dialogue: "Os quesitos apresentados pelo advogado de Ricardo perguntam diretamente: 'Confirma o perito que a genitora é portadora e praticante da Síndrome de Alienação Parental (SAP), devendo perder imediatamente a guarda do menor?' Antes de iniciar as entrevistas, você precisa definir o plano metodológico da perícia.",
          prompt: "Como estruturar o planejamento pericial diante desse quesito direcionado?",
          options: [
            {
              text: "Aceitar a hipótese da 'SAP' como diagnóstico médico já estabelecido e estruturar a perícia apenas para confirmar se Camila está manipulando Lucas contra o pai.",
              quality: "poor",
              points: 0,
              feedback: "Erro técnico e ético grave! A 'Síndrome de Alienação Parental' (SAP) não tem reconhecimento no DSM-5-TR nem na CID-11; adotar viés confirmatório viola a imparcialidade pericial e ignora outras hipóteses relevantes, como medo real ou desgaste pelo litígio."
            },
            {
              text: "Elaborar um plano multimétodo imparcial que investigue a dinâmica familiar como um todo — entrevistas individuais com ambos os genitores, observação das interações parentais, escuta lúdica protegida de Lucas e, se necessário, contatos institucionais (como escola) — tratando a recusa às visitas como fenômeno complexo a ser compreendido sem aderir acriticamente ao rótulo 'SAP'.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O perito mantém autonomia técnica e rigor científico: investiga múltiplas hipóteses (litígio conjugal mal elaborado, estilos parentais, eventual violência ou interferência na convivência) com foco no melhor interesse da criança."
            },
            {
              text: "Devolver os autos ao juiz sem realizar qualquer entrevista, informando que psicólogos não podem atuar em processos que mencionem alienação parental.",
              quality: "ok",
              points: 1,
              feedback: "Embora o CFP critique o uso acrítico do conceito de SAP, o psicólogo perito pode e deve atuar em Varas de Família respondendo aos quesitos com fundamentação científica crítica e foco na proteção integral da criança."
            }
          ]
        },
        {
          speaker: "Dr. Henrique (Advogado de Ricardo, por mensagem antes da entrevista)",
          context: "Pressão externa — limites éticos, imparcialidade e papéis na Resolução CFP nº 08/2010",
          dialogue: "Prezado(a) perito(a), tomei a liberdade de enviar no seu WhatsApp pessoal áudios editados de brigas antigas da Camila e um parecer particular que comprova a alienação parental. Queria conversar cinco minutos a sós com você antes da entrevista para garantir que o laudo já saia conclusivo a favor da inversão de guarda para o meu cliente.",
          prompt: "Qual é a conduta ética correta diante dessa abordagem do advogado?",
          options: [
            {
              text: "Recusar reuniões informais e documentos fora dos autos, respondendo formalmente que toda comunicação e juntada de materiais deve ocorrer nos autos do processo (ou por meio dos quesitos e eventual assistente técnico, nos termos do CPC e da Res. CFP 08/2010), reafirmando que o laudo será construído com independência e imparcialidade após toda a avaliação.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Essa postura protege a lisura do processo, preserva a equidistância do perito judicial e respeita integralmente o Código de Ética, o CPC e a Resolução CFP nº 08/2010."
            },
            {
              text: "Ouvir os áudios no WhatsApp em sigilo e conversar reservadamente com o advogado para ganhar tempo, prometendo não contar à outra parte que recebeu o material.",
              quality: "poor",
              points: 0,
              feedback: "Violação séria de imparcialidade e do contraditório processual! Receber provas informais fora dos autos e negociar conclusões com uma parte compromete a nulidade da perícia e configura infração ética."
            },
            {
              text: "Ignorar completamente a mensagem sem registrar nada e, por revolta com a tentativa de pressão, decidir previamente que o pai não tem condições de ficar com a guarda.",
              quality: "ok",
              points: 1,
              feedback: "Recusar a pressão é certo, mas responder com retaliação ou pré-julgamento contra o genitor também quebra a imparcialidade técnica exigida do perito."
            }
          ]
        },
        {
          speaker: "Lucas (8 anos, na sala lúdica durante a avaliação)",
          context: "Escuta protegida da criança — abordagem não indutiva e prevenção de conflito de lealdade",
          dialogue: "Lucas desenha duas casas separadas por uma tempestade de raios. Ele olha para você preocupado e pergunta baixinho: 'Tio(a), eu vou ter que escolher hoje se eu gosto mais do meu pai ou da minha mãe? Porque se eu falar mal de um deles, eu acho que eles vão ficar muito tristes comigo...'",
          prompt: "Como conduzir a escuta psicológica com Lucas sem induzir respostas nem sobrecarregá-lo?",
          options: [
            {
              text: "Você precisa me dizer logo quem é o culpado: é sua mãe que manda você ter medo do seu pai, ou seu pai grita com você? O juiz está esperando você escolher com quem quer morar.",
              quality: "poor",
              points: 0,
              feedback: "Perguntas fechadas, sugestivas e que transferem à criança o peso da decisão judicial causam revitimização, distorcem a memória e intensificam o conflito de lealdade."
            },
            {
              text: "Deixar Lucas brincar em silêncio absoluto e não fazer nenhuma pergunta sobre sua rotina ou sentimentos para evitar qualquer desconforto.",
              quality: "ok",
              points: 1,
              feedback: "Evitar perguntas sugestivas é positivo, mas abster-se completamente de abrir espaço acolhedor e estruturado impede compreender as vivências, recursos e necessidades protetivas da criança."
            },
            {
              text: "Aliviar imediatamente o peso da escolha: 'Lucas, você não precisa escolher entre seu pai e sua mãe — quem decide as regras de adulto é o juiz, e você tem direito de gostar dos dois. Aqui é um espaço seguro para você brincar e me contar, do seu jeito, como têm sido seus dias em cada casa. O que essa tempestade no seu desenho te lembra?'",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você retira da criança a responsabilidade da decisão judicial, dissolve o conflito de lealdade e utiliza convite aberto mediado pelo recurso lúdico, favorecendo expressão autêntica e não induzida."
            }
          ]
        },
        {
          speaker: "Camila (mãe de Lucas, ao final de sua entrevista individual)",
          context: "Manejo de sigilo e limites informacionais no contexto pericial",
          dialogue: "Psicólogo(a), eu vi que o Lucas acabou de sair da sala com você. Me conta agora palavra por palavra tudo o que ele falou do pai! E também quero saber o que o Ricardo disse de mim na entrevista dele ontem, porque preciso me defender no processo!",
          prompt: "Como responder à demanda de Camila respeitando a ética da perícia psicológica?",
          options: [
            {
              text: "Relatar detalhadamente à mãe tudo o que Lucas contou em confiança e resumir as acusações que Ricardo fez na entrevista anterior para equilibrar as informações.",
              quality: "poor",
              points: 0,
              feedback: "Conduta antiética! Vazar relatos individuais de uma parte para a outra acirra o litígio, rompe o enquadre pericial e expõe a criança a represálias e pressão emocional em casa."
            },
            {
              text: "Esclarecer com serenidade o enquadre pericial: 'Camila, compreendo sua preocupação como mãe, mas no trabalho pericial eu não compartilho individualmente o conteúdo das entrevistas do outro genitor nem exponho falas literais do Lucas para evitar colocá-lo no meio do conflito. Todos os elementos tecnicamente pertinentes à demanda judicial constarão de forma fundamentada no laudo entregue ao Juízo, ao qual ambos terão acesso nos autos.'",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você manteve firmeza acolhedora, explicou a diferença entre sigilo clínico e confidencialidade limitada na perícia e protegeu Lucas de novas pressões no ambiente doméstico."
            },
            {
              text: "Dizer que o laudo será 100% sigiloso e que nem o juiz nem os pais jamais poderão ler nada do que foi conversado durante a perícia.",
              quality: "ok",
              points: 1,
              feedback: "Incorreto quanto ao enquadre forense: na perícia judicial, o avaliado precisa ser informado desde o início que o sigilo é relativo ao objeto da perícia, pois as informações pertinentes comporão o laudo nos autos."
            }
          ]
        },
        {
          speaker: "Etapa Final — Redação do Laudo Psicológico Pericial",
          context: "Elaboração de documentos psicológicos (Res. CFP nº 06/2019 e nº 08/2010)",
          dialogue: "Ao integrar todas as fontes (entrevistas, observações, escuta lúdica de Lucas e contato escolar), você identifica que Lucas ama ambos os pais, mas sofre intensa angústia com as discussões abertas nas trocas de visita e com cobranças emocionais de ambos os lados; não há indícios de violência física grave nem fundamento para rotular patologias individuais deterministas. É hora de redigir a conclusão e responder aos quesitos.",
          prompt: "Qual redação de conclusão atende com excelência às Resoluções CFP nº 06/2019 e nº 08/2010?",
          options: [
            {
              text: "Sentenciar no laudo: 'Concluo que a guarda deve ser invertida imediatamente para o pai e que a mãe deve ser multada judicialmente por transtorno de alienação parental comprovado.'",
              quality: "poor",
              points: 0,
              feedback: "Viola a Res. CFP 06/2019! O psicólogo não profere sentenças jurídicas, não aplica sanções e não utiliza diagnósticos sem validade científica para rotular pessoas."
            },
            {
              text: "Apresentar síntese técnica descritiva e fundamentada: apontar o impacto emocional do litígio conjugal sobre Lucas, esclarecer tecnicamente por que não cabe diagnóstico de 'SAP' (sem reconhecimento nos manuais nosológicos), evidenciar vínculos afetivos preservados com ambos os genitores e sugerir encaminhamentos protetivos ao Juízo — como mediação/oficina de parentalidade, trocas de visita em ambiente neutro sem discussões e acompanhamento psicológico para Lucas — deixando a decisão legal ao magistrado.",
              quality: "best",
              points: 2,
              feedback: "Exemplar! A conclusão cumpre rigorosamente a Res. CFP 06/2019 e 08/2010: linguagem técnica clara e não estigmatizante, resposta científica aos quesitos, respeito aos limites da Psicologia frente ao Direito e foco total no melhor interesse da criança."
            },
            {
              text: "Escrever um parágrafo de três linhas apenas dizendo 'A criança está estressada, recomendo psicoterapia', deixando todos os quesitos do processo sem resposta técnica.",
              quality: "ok",
              points: 1,
              feedback: "Um laudo excessivamente lacônico que omite metodologia, análise integrada e resposta fundamentada aos quesitos não cumpre os requisitos estruturais da Resolução CFP nº 06/2019 nem auxilia efetivamente o Juízo."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia Jurídica e Forense, você conduziu uma perícia de Vara de Família com rigor científico e ético: recusou a adesão acrítica ao rótulo sem base diagnóstica 'SAP', sustentou a independência pericial frente à pressão de advogado (Res. CFP 08/2010), realizou escuta lúdica protegida e não indutiva com a criança, preservou o enquadre informacional com os genitores e redigiu uma conclusão técnica voltada à proteção integral sem usurpar o papel do juiz (Res. CFP 06/2019)."
    }
  ];

  var i;
  for (i = 0; i < bank2TF.length; i++) {
    window.PsicoQuest.TF_BANK.push(bank2TF[i]);
  }
  for (i = 0; i < bank2Match.length; i++) {
    window.PsicoQuest.MATCH_BANK.push(bank2Match[i]);
  }
  for (i = 0; i < bank2Cases.length; i++) {
    window.PsicoQuest.CLINICAL_CASES.push(bank2Cases[i]);
  }
})();
