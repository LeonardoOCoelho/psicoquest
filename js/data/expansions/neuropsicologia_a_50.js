(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  add("neu-teoria-funcoes", [
    {
      id: "neu-teoria-funcoes-e01",
      difficulty: "facil",
      question: "Qual estrutura anatômica constitui o maior feixe comissural de substância branca do encéfalo humano, viabilizando a integração rápida de informações entre os hemisférios esquerdo e direito?",
      options: [
        "O fascículo longitudinal inferior, que conecta o córtex occipital ao polo temporal do mesmo hemisfério.",
        "O corpo caloso, composto por milhões de axônios mielinizados que interligam áreas corticais bilaterais.",
        "O tronco encefálico posterior, responsável pela decussação direta das vias auditivas no cerebelo.",
        "A cápsula externa lateral, dedicada exclusivamente à transmissão de sinais gustativos entre os tálamos."
      ],
      correctIndex: 1,
      explanation: "O corpo caloso é a principal comissura inter-hemisférica, integrando processamento perceptivo, motor e simbólico entre ambos os hemisférios (Sperry; Gazzaniga). Fascículos longitudinais são vias intra-hemisféricas de associação, e não comissurais."
    },
    {
      id: "neu-teoria-funcoes-e02",
      difficulty: "facil",
      question: "Na cartografia funcional dos giros que margeiam o sulco central (estudada por Wilder Penfield), qual correspondência anatômica está correta?",
      options: [
        "Giro pré-central no lobo parietal: recepção tátil; giro pós-central no lobo occipital: visão cromática.",
        "Giro pré-central no lobo temporal: audição primária; giro pós-central no lobo frontal: fluência verbal.",
        "Giro pré-central no lobo parietal: planejamento motor; giro pós-central no lobo temporal: olfato.",
        "Giro pré-central no lobo frontal: córtex motor primário; giro pós-central no lobo parietal: somatossensorial."
      ],
      correctIndex: 3,
      explanation: "Wilder Penfield mapeou a organização somatotópica (homúnculos motor e sensorial) ao longo do sulco central: o giro pré-central (lobo frontal) abriga o córtex motor primário (M1), enquanto o giro pós-central (lobo parietal) abriga o córtex somatossensorial primário (S1)."
    },
    {
      id: "neu-teoria-funcoes-e03",
      difficulty: "facil",
      question: "O postulado neurobiológico de Donald Hebb (1949), frequentemente resumido como 'neurônios que disparam juntos fortalecem suas conexões', constitui a base teórica clássica de qual fenômeno?",
      options: [
        "Da plasticidade sináptica associativa dependente de atividade, essencial para a aprendizagem.",
        "Da frenologia cortical rígida, segundo a qual cada faculdade mental ocupa uma protuberância fixa.",
        "Da morte celular programada generalizada que elimina circuitos já consolidados na vida adulta.",
        "Da dominância absoluta de um único hemisfério cerebral durante qualquer atividade de memorização."
      ],
      correctIndex: 0,
      explanation: "Em 'The Organization of Behavior' (1949), Donald Hebb propôs que a ativação simultânea e repetida de um neurônio pré-sináptico e de um pós-sináptico aumenta a eficácia dessa sinapse, fundamentando os modelos modernos de neuroplasticidade e aprendizagem."
    },
    {
      id: "neu-teoria-funcoes-e04",
      difficulty: "facil",
      question: "Durante a infância e a adolescência, o encéfalo passa por um intenso processo fisiológico denominado poda sináptica (synaptic pruning). Qual é sua principal função neurobiológica?",
      options: [
        "Reduzir indiscriminadamente o número de conexões corticais, causando perda cognitiva progressiva.",
        "Substituir todas as sinapses químicas excitatórias por sinapses elétricas no córtex occipital.",
        "Eliminar sinapses redundantes pouco usadas e refinar redes mais eficientes moldadas pela experiência.",
        "Impedir definitivamente a formação de novas conexões neuronais após a entrada na vida escolar."
      ],
      correctIndex: 2,
      explanation: "Após a fase de sinaptogênese exuberante nos primeiros anos de vida, a poda sináptica remove conexões pouco recrutadas e estabiliza circuitos frequentemente ativados, aumentando a razão sinal-ruído e a eficiência das redes neurais ao longo do desenvolvimento."
    },
    {
      id: "neu-teoria-funcoes-e05",
      difficulty: "facil",
      question: "Além de receber sensações táteis no giro pós-central, qual conjunto de funções cognitivas associa-se classicamente às áreas associativas do lobo parietal?",
      options: [
        "Decodificação primária de frequências sonoras puras e armazenamento de vocabulário fonológico.",
        "Orientação visuoespacial, atenção espacial, integração sensorial multimodal e noção do esquema corporal.",
        "Controle primário da frequência cardíaca, regulação da respiração basal e tônus da vigília.",
        "Identificação imediata de bordas luminosas elementares e discriminação cromática retinotópica."
      ],
      correctIndex: 1,
      explanation: "O córtex parietal posterior integra informações táteis, proprioceptivas e visuais para orientar a atenção no espaço, guiar movimentos direcionados a objetos e sustentar o esquema corporal e o processamento numérico-espacial (Luria, 1973; Kolb & Whishaw, 2015)."
    },
    {
      id: "neu-teoria-funcoes-e06",
      difficulty: "facil",
      question: "No referencial de Yaakov Stern (2009), qual diferença básica separa o conceito de 'reserva cerebral' do conceito de 'reserva cognitiva'?",
      options: [
        "A reserva cerebral depende apenas da escolaridade formal; a reserva cognitiva depende só da genética.",
        "A reserva cerebral é mensurada por testes de vocabulário; a reserva cognitiva, apenas por ressonância.",
        "Ambos os conceitos são sinônimos que descrevem a capacidade de regenerar neurônios após um AVC.",
        "A reserva cerebral refere-se a recursos estruturais (hardware); a cognitiva, à eficiência funcional (software)."
      ],
      correctIndex: 3,
      explanation: "Stern (2009) definiu a reserva cerebral como um modelo passivo e quantitativo (volume cerebral, número de neurônios e sinapses), enquanto a reserva cognitiva representa um modelo ativo ligado à flexibilidade e eficiência com que redes neurais lidam com lesões ou patologias."
    },
    {
      id: "neu-teoria-funcoes-e07",
      difficulty: "facil",
      question: "Segundo Alexander Luria ('Fundamentos de Neuropsicologia', 1973), como as três unidades funcionais do cérebro participam de uma atividade psicológica complexa, como ler e resumir um texto?",
      options: [
        "Atuam de maneira integrada e simultânea, com cada unidade contribuindo com seu papel específico.",
        "Atuam em isolamento estrito, de modo que a leitura recruta somente a Segunda Unidade sem a Primeira.",
        "Alternam-se em fases estanques de semanas, sendo a Terceira Unidade ativada apenas em adultos idosos.",
        "Operam de forma redundante, pois qualquer uma das três unidades realiza sozinha todas as funções."
      ],
      correctIndex: 0,
      explanation: "Para Luria (1973), toda atividade mental consciente exige a cooperação coordenada das três unidades: a Primeira garante tônus e alerta ideais; a Segunda analisa e integra os signos gráficos e semânticos; e a Terceira programa, sustenta a meta e verifica erros."
    },
    {
      id: "neu-teoria-funcoes-e08",
      difficulty: "medio",
      question: "Após um AVC envolvendo o lobo parietal posterior direito, um paciente passa a comer apenas o alimento do lado direito do prato e copia somente a metade direita de um relógio, embora sua visão primária esteja intacta. Qual síndrome neuropsicológica está descrita?",
      options: [
        "Cegueira cortical bilateral com negação anosognósica de origem occipital primária (Síndrome de Anton).",
        "Agnosia visual associativa ventral por desconexão do córtex occipitotemporal esquerdo.",
        "Heminegligência espacial unilateral esquerda, ligada à assimetria parietal direita da atenção espacial.",
        "Apraxia ideomotora calosa restrita à impossibilidade de imitar gestos transitivos sob comando verbal."
      ],
      correctIndex: 2,
      explanation: "A heminegligência espacial (estudada por Mesulam e Heilman) ocorre com muito maior frequência e gravidade após lesões parietais posteriores direitas, pois o hemisfério direito monitora ambos os hemicampos espaciais, enquanto o esquerdo monitora sobretudo o hemicampo direito."
    },
    {
      id: "neu-teoria-funcoes-e09",
      difficulty: "medio",
      question: "Na organização da Segunda Unidade Funcional descrita por Alexander Luria (1973), o que estabelece a 'lei da especificidade modal decrescente' das áreas corticais hierarquicamente sobrepostas?",
      options: [
        "Áreas primárias respondem a uma única modalidade sensorial; secundárias e terciárias integram múltiplos canais.",
        "Áreas terciárias possuem máxima especificidade visual, enquanto áreas primárias processam todas as modalidades.",
        "Com o envelhecimento normativo, os lobos posteriores perdem progressivamente a distinção entre tato e audição.",
        "Lesões nas zonas primárias geram déficits simbólicos globais, poupando totalmente a percepção sensorial básica."
      ],
      correctIndex: 0,
      explanation: "Luria (1973) formulou a lei da especificidade modal decrescente para explicar a hierarquia cortical posterior: neurônios das áreas primárias respondem a características específicas de uma única modalidade, ao passo que áreas secundárias sintetizam gnosias modais e áreas terciárias (TPO) realizam integração supramodal."
    },
    {
      id: "neu-teoria-funcoes-e10",
      difficulty: "medio",
      question: "Qual princípio de organização cerebral corresponde à 'lei da lateralização progressiva das funções' enunciada por Alexander Luria (1973)?",
      options: [
        "Desde o nascimento, o córtex visual primário esquerdo desempenha funções completamente distintas do direito.",
        "A assimetria funcional concentra-se exclusivamente no tronco encefálico e desaparece no neocórtex associativo.",
        "O hemisfério direito assume integralmente todas as áreas terciárias após a consolidação da alfabetização.",
        "Áreas primárias são funcionalmente simétricas entre os hemisférios; a assimetria cresce nas secundárias e terciárias."
      ],
      correctIndex: 3,
      explanation: "Na lei da lateralização progressiva (Luria, 1973), as zonas primárias de projeção (motoras e sensoriais) têm organização amplamente simétrica e contralateral; à medida que o processamento ascende às zonas secundárias e terciárias associativas, acentua-se a especialização hemisférica."
    },
    {
      id: "neu-teoria-funcoes-e11",
      difficulty: "medio",
      question: "Descoberta por Terje Lømo e Tim Bliss (1973), a Potenciação de Longo Prazo (LTP) representa um dos principais mecanismos celulares da neuroplasticidade. Qual processo sináptico a caracteriza?",
      options: [
        "A eliminação permanente de receptores glutamatérgicos pós-sinápticos após estímulo único de baixa frequência.",
        "O fortalecimento duradouro da eficácia sináptica após estimulação repetitiva de alta frequência, envolvendo NMDA e AMPA.",
        "A substituição rápida de neurotransmissores químicos por transmissão elétrica direta entre axônios mielinizados.",
        "O silenciamento total de sinapses corticais durante o sono REM para bloquear a consolidação de habilidades."
      ],
      correctIndex: 1,
      explanation: "Bliss e Lømo (1973) demonstraram que trens de estímulos de alta frequência geram aumento persistente da resposta pós-sináptica (LTP). O mecanismo clássico depende da despolarização que remove o bloqueio de magnésio do receptor NMDA, permitindo influxo de cálcio e inserção de receptores AMPA."
    },
    {
      id: "neu-teoria-funcoes-e12",
      difficulty: "medio",
      question: "Nos experimentos clássicos com pacientes submetidos à calosotomia (split-brain) conduzidos por Roger Sperry e Michael Gazzaniga, quando a imagem de uma colher é projetada brevemente apenas no campo visual esquerdo, o paciente tipicamente:",
      options: [
        "Nomeia 'colher' com facilidade imediata, mas mostra-se incapaz de identificá-la pelo tato com a mão esquerda.",
        "Fica impossibilitado de enxergar o estímulo, pois o campo visual esquerdo depende exclusivamente do lobo frontal.",
        "Relata verbalmente não ter visto o objeto, mas consegue selecionar a colher corretamente ao tato com a mão esquerda.",
        "Nomeia o objeto em voz alta e recusa-se a utilizar qualquer uma das mãos por apraxia ideatória bilateral."
      ],
      correctIndex: 2,
      explanation: "O campo visual esquerdo projeta-se no hemisfério direito, que controla a mão esquerda; sem o corpo caloso para transferir o sinal ao hemisfério esquerdo dominante para a fala, o paciente nega verbalmente ter visto o objeto, mas sua mão esquerda o seleciona corretamente (Sperry; Gazzaniga)."
    },
    {
      id: "neu-teoria-funcoes-e13",
      difficulty: "medio",
      question: "A neuroplasticidade não produz apenas benefícios clínicos, podendo assumir caráter mal-adaptativo. Qual fenômeno exemplifica classicamente a neuroplasticidade mal-adaptativa no córtex somatossensorial?",
      options: [
        "A invasão de territórios corticais adjacentes no giro pós-central após amputação, associada à dor do membro fantasma.",
        "O aumento da espessura do hipocampo posterior observado em motoristas experientes que navegam mapas urbanos.",
        "A melhora funcional de membros paréticos promovida pela terapia de movimento induzido por restrição após AVC.",
        "O fortalecimento da conectividade inter-hemisférica decorrente da prática musical bimanual desde a infância."
      ],
      correctIndex: 0,
      explanation: "Estudos de Vilayanur Ramachandran e Herta Flor mostraram que, após uma amputação, áreas corticais vizinhas (como a representação da face) expandem-se sobre a área desaferentada do membro no córtex somatossensorial, processo de plasticidade mal-adaptativa ligado à dor fantasma."
    },
    {
      id: "neu-teoria-funcoes-e14",
      difficulty: "medio",
      question: "Na neurociência do desenvolvimento, qual distinção conceitual separa um 'período crítico' estrito de um 'período sensível' da neuroplasticidade dependente de experiência?",
      options: [
        "O período crítico ocorre apenas na velhice; o período sensível restringe-se aos primeiros seis meses de gestação.",
        "Ambos indicam janelas idênticas nas quais qualquer aprendizagem posterior torna-se biologicamente impossível.",
        "O período sensível exige privação sensorial completa para abrir; o período crítico depende só de escolarização.",
        "No crítico, a janela fecha rigidamente com dano quase irreversível; no sensível, há máxima eficiência sem fechamento absoluto."
      ],
      correctIndex: 3,
      explanation: "Os estudos de David Hubel e Torsten Wiesel sobre dominância ocular mostraram períodos críticos relativamente rígidos para circuitos sensoriais primários; já habilidades complexas como aquisição de segunda língua obedecem a períodos sensíveis, nos quais aprender é mais eficiente cedo, mas continua possível na vida adulta."
    },
    {
      id: "neu-teoria-funcoes-e15",
      difficulty: "dificil",
      question: "Na revisão de referência de Jeffrey Kleim e Theresa Jones (2008) sobre princípios da neuroplasticidade dependente de experiência aplicados à reabilitação neuropsicológica, qual combinação de fatores maximiza a reorganização funcional pós-lesão?",
      options: [
        "Treino genérico de baixa intensidade, exposição passiva sem metas claras e intervalos mensais sem repetição.",
        "Especificidade da tarefa, repetição suficiente, intensidade adequada, saliência motivacional e transferência controlada.",
        "Repouso cognitivo absoluto nos primeiros dois anos após o dano para evitar qualquer ativação de áreas perilesionais.",
        "Estimulação isolada de funções já preservadas em ambiente silencioso sem ligação com metas cotidianas do paciente."
      ],
      correctIndex: 1,
      explanation: "Kleim e Jones (2008) sistematizaram dez princípios da plasticidade dependente de experiência ('use it or lose it', 'use it and improve it', especificidade, repetição, intensidade, tempo, saliência, idade, transferência e interferência), demonstrando que treinos específicos, intensivos e significativos guiam a reorganização neural."
    },
    {
      id: "neu-teoria-funcoes-e16",
      difficulty: "dificil",
      question: "Um paciente sofre lesões vasculares bilaterais na junção parieto-occipital (via visual dorsal) e passa a perceber apenas um objeto de cada vez numa cena complexa, errar o alcance manual sob guia visual e ter dificuldade para direcionar voluntariamente o olhar. Qual síndrome clássica corresponde a essa tríade?",
      options: [
        "Síndrome de Gerstmann, marcada por acalculia, agrafia, agnosia digital e confusão direita-esquerda.",
        "Síndrome de Klüver-Bucy, associada a lesões temporais anteriores bilaterais com hiperoralidade e docilidade.",
        "Síndrome de Bálint, composta pela tríade simultanagnosia, ataxia óptica e apraxia ocular.",
        "Síndrome de Capgras, caracterizada pela convicção delirante de que familiares próximos foram substituídos."
      ],
      correctIndex: 2,
      explanation: "A Síndrome de Bálint resulta de lesão bilateral da via dorsal parieto-occipital e define-se pela tríade: simultanagnosia (incapacidade de integrar múltiplos elementos visuais simultaneamente), ataxia óptica (erro ao alcançar objetos guiado pela visão) e apraxia ocular (dificuldade de deslocar voluntariamente o olhar)."
    },
    {
      id: "neu-teoria-funcoes-e17",
      difficulty: "dificil",
      question: "No consenso terminológico internacional liderado por Yaakov Stern et al. (2020), além de 'reserva cerebral' e 'reserva cognitiva', foi consolidado o conceito de 'manutenção cerebral' (brain maintenance). O que ele designa?",
      options: [
        "A menor taxa de declínio estrutural e patológico do cérebro ao longo do envelhecimento por fatores genéticos e estilo de vida.",
        "A capacidade compensatória de manter alto desempenho mesmo quando já há extensa atrofia cortical e perda sináptica.",
        "O volume intracraniano máximo alcançado na adolescência antes da ocorrência de qualquer processo degenerativo.",
        "A substituição cirúrgica ou farmacológica de redes frontoparietais lesadas por circuitos subcorticais intactos."
      ],
      correctIndex: 0,
      explanation: "Stern et al. (2020) distinguiram três construtos complementares: reserva cerebral (capital estrutural basal), reserva cognitiva (adaptabilidade funcional frente ao dano já presente) e manutenção cerebral (preservação relativa da integridade estrutural cerebral ao longo do tempo, reduzindo o acúmulo de alterações relacionadas à idade)."
    },
    {
      id: "neu-teoria-funcoes-e18",
      difficulty: "dificil",
      question: "Estudos de neuroimagem funcional e estimulação magnética transcraniana (Sadato et al.; Alvaro Pascual-Leone) em pessoas com cegueira congênita revelaram que o córtex occipital visual pode ser recrutado durante a leitura tátil em Braille e a localização auditiva. Esse fenômeno ilustra:",
      options: [
        "A degeneração irreversível de áreas corticais privadas de aferência sensorial primária sem utilidade funcional.",
        "A rigidez modular inata do córtex cerebral, segundo a qual V1 processa unicamente fótons da retina.",
        "O efeito de artefato metodológico, já que estímulos táteis nunca modulam regiões posteriores ao sulco parieto-occipital.",
        "A neuroplasticidade cross-modal (intermodal), com reaproveitamento funcional de córtex privado para outros sentidos."
      ],
      correctIndex: 3,
      explanation: "A plasticidade cross-modal demonstra que áreas sensoriais desprovidas de sua entrada habitual (como o córtex occipital na cegueira precoce) podem ser recrutadas por entradas táteis, auditivas e até linguísticas; inclusive, a inibição transitória de V1 via EMT prejudica a leitura Braille nesses indivíduos (Pascual-Leone)."
    },
    {
      id: "neu-teoria-funcoes-e19",
      difficulty: "dificil",
      question: "Na análise sindrômica proposta por Alexander Luria (1973), uma única lesão focal na junção temporo-parieto-occipital esquerda pode prejudicar simultaneamente o cálculo mental, a compreensão de estruturas lógico-gramaticais complexas e a orientação espacial. Como Luria explica essa coocorrência?",
      options: [
        "Pelo princípio do equipotencialismo de Lashley, no qual o tamanho da lesão importa mais do que sua localização.",
        "Pelo efeito sistêmico de um fator neuropsicológico comum (síntese quase-espacial) compartilhado por diversas funções.",
        "Pela destruição direta dos núcleos da formação reticular ascendente responsáveis pela vigília cortical global.",
        "Pelo fato de cálculo, gramática e orientação espacial dependerem de um único ponto isolado sem conexão em rede."
      ],
      correctIndex: 1,
      explanation: "Na análise sindrômica luriana ('qualificação do sintoma'), busca-se o fator primário subjacente: a área terciária TPO esquerda fornece a síntese espacial e 'quase-espacial' simultânea; sua lesão compromete secundariamente todas as atividades complexas que dependem desse fator (como compreender 'o irmão do pai' vs. 'o pai do irmão' e manipular o valor posicional no cálculo)."
    },
    {
      id: "neu-teoria-funcoes-e20",
      difficulty: "dificil",
      question: "Para além da Potenciação de Longo Prazo (LTP), qual papel neurobiológico desempenham a Depressão de Longo Prazo (LTD) e a plasticidade homeostática (escalonamento sináptico) nos circuitos corticais?",
      options: [
        "Elas representam falhas degenerativas patológicas que ocorrem exclusivamente na doença de Alzheimer avançada.",
        "Elas bloqueiam permanentemente toda nova aprendizagem após o fortalecimento sináptico inicial na infância.",
        "Elas enfraquecem conexões pouco eficazes e estabilizam a excitabilidade global, evitando saturação das redes.",
        "Elas atuam somente na junção neuromuscular periférica, sem participação na modelagem de redes encefálicas."
      ],
      correctIndex: 2,
      explanation: "Se houvesse apenas LTP, as sinapses saturariam rapidamente e o circuito entraria em hiperexcitabilidade. A LTD (enfraquecimento seletivo dependente de atividade) e a plasticidade homeostática (Gina Turrigiano) mantêm a estabilidade dinâmica, refinam mapas neurais e viabilizam novas aprendizagens e flexibilidade."
    }
  ]);

  add("neu-teoria-executivas", [
    {
      id: "neu-teoria-executivas-e01",
      difficulty: "facil",
      question: "Na condição de interferência do Teste de Cores e Palavras de Stroop (1935), o examinando deve nomear a cor da tinta em que palavras de cores incongruentes estão impressas (ex.: 'AZUL' escrito em vermelho). Qual função executiva é avaliada prioritariamente?",
      options: [
        "A memória episódica de longo prazo voltada à recordação de listas de palavras após intervalo tardio.",
        "A coordenação visuomotora fina exigida para copiar figuras geométricas tridimensionais complexas.",
        "O controle inibitório sobre uma resposta verbal automatizada (leitura) em favor da meta instruída.",
        "A flexibilidade semântica necessária para interpretar metáforas sociais e ironias conversacionais."
      ],
      correctIndex: 2,
      explanation: "Em leitores proficientes, a leitura é altamente automatizada e prepotente. O cartão de interferência do Stroop exige inibir o impulso de ler a palavra para nomear a cor da tinta, recrutando controle inibitório e resolução de conflito no córtex pré-frontal dorsolateral e cingulado anterior (Miyake et al., 2000; Diamond, 2013)."
    },
    {
      id: "neu-teoria-executivas-e02",
      difficulty: "facil",
      question: "No Teste de Classificação de Cartas de Wisconsin (WCST), o avaliado precisa descobrir um critério oculto (cor, forma ou número) a partir do feedback 'certo/errado' e mudar de estratégia quando o critério se altera sem aviso. Esse paradigma avalia centralmente:",
      options: [
        "A flexibilidade cognitiva, a abstração conceitual e o uso de feedback para ajustar o comportamento.",
        "A velocidade articulatória periférica e a decodificação acústica de fonemas em ambiente ruidoso.",
        "A consolidação hipocampal de narrativas autobiográficas recentes e o reconhecimento de rostos.",
        "A percepção cromática primária no córtex occipital sem envolvimento de circuitos pré-frontais."
      ],
      correctIndex: 0,
      explanation: "O WCST (Heaton et al.) é um dos instrumentos clássicos de avaliação das funções executivas: demanda formular hipóteses conceituais, manter o critério válido e alternar mentalmente (set-shifting) diante de feedback negativo, evidenciando rigidez quando ocorrem erros perseverativos."
    },
    {
      id: "neu-teoria-executivas-e03",
      difficulty: "facil",
      question: "Desenvolvida por Tim Shallice (1982) para avaliar pacientes com lesões frontais, a tarefa da Torre de Londres (reorganizar esferas coloridas em pinos respeitando número mínimo de movimentos e regras fixas) mede prioritariamente:",
      options: [
        "A memória semântica cristalizada para fatos históricos e vocabulário acadêmico formal.",
        "A discriminação tátil fina e o reconhecimento de objetos colocados na mão sem visão.",
        "A capacidade de leitura em voz alta de palavras irregulares em ritmo cronometrado rápido.",
        "O planejamento antecipatório sequencial, a memória operacional visuoespacial e a resolução de problemas."
      ],
      correctIndex: 3,
      explanation: "Shallice (1982) criou a Torre de Londres para operacionalizar o planejamento orientado a metas: o sujeito precisa simular mentalmente subobjetivos e sequências antes de mover as peças, combinando memória de trabalho visuoespacial, inibição de movimentos impulsivos e automonitoramento."
    },
    {
      id: "neu-teoria-executivas-e04",
      difficulty: "facil",
      question: "No Teste de Trilhas (Trail Making Test — TMT), qual é a principal diferença cognitiva entre a Parte A (ligar 1-2-3...) e a Parte B (alternar 1-A-2-B-3-C...)?",
      options: [
        "A Parte A mede flexibilidade cognitiva complexa; a Parte B mede apenas coordenação motora simples.",
        "A Parte A enfatiza rastreamento visual e velocidade; a Parte B acrescenta alternância mental e controle executivo.",
        "A Parte A avalia leitura de frases longas; a Parte B avalia recordação livre de histórias ouvidas.",
        "Ambas as partes avaliam exatamente a mesma função perceptual, mudando apenas o tamanho da folha."
      ],
      correctIndex: 1,
      explanation: "O TMT-A depende predominantemente de busca visual, atenção sustentada e velocidade psicomotora. O TMT-B mantém essas exigências, mas incorpora forte demanda executiva de flexibilidade cognitiva (alternância entre duas séries ordenadas) e memória operacional para rastrear a posição em cada sequência."
    },
    {
      id: "neu-teoria-executivas-e05",
      difficulty: "facil",
      question: "Segundo Adele Diamond (2013), qual exemplo cotidiano ilustra de forma mais fiel a atuação da memória de trabalho (operacional), diferenciando-a da mera retenção passiva de curto prazo?",
      options: [
        "Ouvir uma sequência de seis números e repeti-los mentalmente em ordem inversa enquanto resolve uma dúvida.",
        "Repetir imediatamente em ordem direta três sílabas recém-ouvidas sem precisar reorganizá-las.",
        "Recordar automaticamente o próprio nome completo e a data de nascimento ao preencher um cadastro.",
        "Reconhecer visualmente um objeto familiar colocado sobre a mesa durante uma conversa tranquila."
      ],
      correctIndex: 0,
      explanation: "Para Diamond (2013) e Baddeley, a memória de trabalho envolve não apenas manter informações temporariamente ativas, mas manipulá-las, reordená-las ou integrá-las (como em Dígitos Ordem Inversa ou cálculo mental) para guiar raciocínios e decisões."
    },
    {
      id: "neu-teoria-executivas-e06",
      difficulty: "facil",
      question: "Na taxonomia proposta por Adele Diamond (2013), o controle inibitório divide-se em dois grandes domínios complementares. Quais são eles?",
      options: [
        "Memória episódica autobiográfica e velocidade de processamento visuomotor periférico.",
        "Atenção dividida auditiva simultânea e recordação livre de informações semânticas remotas.",
        "Controle de interferência (atenção seletiva e inibição cognitiva) e autocontrole comportamental.",
        "Planejamento de rotinas motoras automáticas e reconhecimento imediato de expressões faciais."
      ],
      correctIndex: 2,
      explanation: "Diamond (2013) detalha que o controle inibitório abrange tanto o controle de interferência — filtrar estímulos distratores externos (atenção seletiva) e pensamentos/memórias intrusivos (inibição cognitiva) — quanto o autocontrole (resistir a tentações e conter impulsos motores/emocionais)."
    },
    {
      id: "neu-teoria-executivas-e07",
      difficulty: "facil",
      question: "Em sua revisão sobre o funcionamento do córtex pré-frontal, Adele Diamond (2013) destaca que as funções executivas são as primeiras capacidades cognitivas a sofrer prejuízo diante de qual conjunto de condições cotidianas?",
      options: [
        "Prática regular de exercícios aeróbicos, sono reparador e vínculos sociais de apoio estáveis.",
        "Aprender um segundo idioma na juventude ou participar de atividades musicais estruturadas.",
        "Alternar momentos de foco cognitivo intenso com pausas programadas e alimentação equilibrada.",
        "Estresse intenso, privação de sono, tristeza persistente, solidão e baixa aptidão física."
      ],
      correctIndex: 3,
      explanation: "Diamond (2013) enfatiza que o córtex pré-frontal é extremamente vulnerável ao estado fisiológico e emocional: mesmo estresse moderado, sono insuficiente, solidão ou sedentarismo degradam rapidamente a eficiência executiva, podendo mimetizar déficits cognitivos primários."
    },
    {
      id: "neu-teoria-executivas-e08",
      difficulty: "facil",
      question: "Na avaliação neuropsicológica da fluência verbal (ex.: dizer em um minuto palavras com as letras F, A e S vs. nomes de animais), por que a fluência fonêmica (FAS) costuma ser especialmente sensível a disfunções pré-frontais?",
      options: [
        "Porque o léxico mental é naturalmente organizado por letra inicial, exigindo esforço mínimo de busca.",
        "Porque exige busca estratégica incomum, geração de subcategorias e inibição de palavras fora da regra.",
        "Porque depende exclusivamente da memória visual occipital sem qualquer recrutamento linguístico ou frontal.",
        "Porque avalia apenas a integridade muscular da laringe, dispensando monitoramento de repetições."
      ],
      correctIndex: 1,
      explanation: "Como o léxico semântico é organizado prioritariamente por significado, gerar palavras por letra inicial (fluência fonêmica) impõe alta demanda executiva frontal de busca controlada, iniciação, automonitoramento de repetições e inibição de associações semânticas automáticas."
    },
    {
      id: "neu-teoria-executivas-e09",
      difficulty: "facil",
      question: "Em um teste computadorizado, o participante deve pressionar rapidamente a barra de espaço sempre que aparece qualquer letra na tela, mas abster-se de pressionar quando surge a letra 'X' (rara). Esse paradigma clássico (Go/No-Go) mensura prioritariamente:",
      options: [
        "A memória episódica visual tardia após intervalo de retenção de trinta minutos.",
        "O raciocínio analógico abstrato necessário para completar matrizes geométricas complexas.",
        "A inibição de resposta motora prepotente, mensurada sobretudo pelos erros de comissão em 'No-Go'.",
        "A compreensão sintática de orações subordinadas passivas sem envolvimento de controle motor."
      ],
      correctIndex: 2,
      explanation: "No paradigma Go/No-Go, a alta frequência de ensaios 'Go' cria uma tendência motora prepotente; pressionar a tecla diante do estímulo 'No-Go' configura erro de comissão, indicador clássico de fragilidade no controle inibitório motor (recrutando o giro frontal inferior direito e circuitos fronto-estriatais)."
    },
    {
      id: "neu-teoria-executivas-e10",
      difficulty: "facil",
      question: "O famoso paradigma do atraso de gratificação de Walter Mischel (escolher entre um doce imediato ou aguardar sozinho para receber dois doces depois) tornou-se referência clássica para investigar qual dimensão das funções executivas?",
      options: [
        "As funções executivas quentes, por exigir autorregulação emocional diante de recompensa imediata saliente.",
        "As funções executivas estritamente frias, por envolver apenas cálculo lógico neutro sem carga afetiva.",
        "A memória procedural motora automatizada, independente da maturação do córtex pré-frontal.",
        "A percepção gustativa primária insular, sem relação com metas futuras ou controle de impulsos."
      ],
      correctIndex: 0,
      explanation: "Segundo Zelazo e Müller (2002) e Mischel, adiar gratificação diante de um estímulo apetitivo presente mobiliza funções executivas quentes (circuitos ventromediais/orbitofrontais modulando o sistema de recompensa), exigindo estratégias de reavaliação cognitiva ou distração ativa."
    },
    {
      id: "neu-teoria-executivas-e11",
      difficulty: "facil",
      question: "Por que Alan Baddeley e Barbara Wilson propuseram a expressão 'síndrome disexecutiva' em substituição ao termo tradicional 'síndrome do lobo frontal'?",
      options: [
        "Porque comprovaram que o córtex pré-frontal não participa de nenhuma função de planejamento.",
        "Porque concluíram que déficits executivos só ocorrem após lesões isoladas do lobo occipital.",
        "Porque o termo 'síndrome disexecutiva' aplica-se apenas a crianças e não a adultos com lesão.",
        "Porque descreve o padrão funcional, que também pode decorrer de lesões em redes subcorticais e parietais."
      ],
      correctIndex: 3,
      explanation: "Baddeley e Wilson destacaram que nomear uma síndrome pela anatomia ('lobo frontal') gera imprecisão: lesões nos núcleos da base, tálamo, substância branca ou cerebelo podem produzir déficits executivos semelhantes ao desconectar circuitos fronto-subcorticais, ao passo que nem toda lesão frontal causa o mesmo perfil."
    },
    {
      id: "neu-teoria-executivas-e12",
      difficulty: "medio",
      question: "Na tarefa experimental N-Back (por exemplo, 2-Back), o examinando vê uma sequência contínua de letras e deve indicar se a letra atual é idêntica àquela apresentada exatamente duas posições antes. Qual componente do modelo de Miyake et al. (2000) é o alvo central dessa tarefa?",
      options: [
        "Flexibilidade cognitiva motora, restrita à alternância rápida entre as mãos esquerda e direita.",
        "Atualização (updating) da memória operacional, descartando itens obsoletos e incorporando novos.",
        "Inibição reflexa periférica, independente de monitoramento temporal ou manipulação ativa.",
        "Consolidação de memória semântica de longo prazo em redes temporais anteriores bilaterais."
      ],
      correctIndex: 1,
      explanation: "No modelo de Miyake et al. (2000), a tarefa N-Back é um dos principais paradigmas de Updating (atualização): exige monitorar continuamente o fluxo de estímulos, substituir informações que deixaram de ser relevantes na janela ativa e manter a ordem serial sob controle do CPFDL."
    },
    {
      id: "neu-teoria-executivas-e13",
      difficulty: "medio",
      question: "Na análise qualitativa do Teste de Classificação de Cartas de Wisconsin (WCST), como o neuropsicólogo diferencia clinicamente 'erros perseverativos' de 'falha em manter o contexto' (failure to maintain set)?",
      options: [
        "Ambos refletem exatamente o mesmo déficit de memória visual primária sem relevância diferencial.",
        "Erros perseverativos ocorrem ao abandonar uma regra certa; falha no contexto ocorre ao insistir na regra errada.",
        "A falha em manter o contexto indica alta flexibilidade adaptativa; erros perseverativos indicam velocidade superior.",
        "Erros perseverativos mostram rigidez após mudança de regra; falha no contexto mostra perda de uma regra correta ativa."
      ],
      correctIndex: 3,
      explanation: "No WCST, erros perseverativos revelam rigidez cognitiva (continuar usando um princípio já sinalizado como incorreto). Já a 'falha em manter o contexto' ocorre quando o paciente faz cinco ou mais acertos seguidos, mas muda arbitrariamente de critério sem feedback negativo, sugerindo distratibilidade ou instabilidade da memória de trabalho."
    },
    {
      id: "neu-teoria-executivas-e14",
      difficulty: "medio",
      question: "Um paciente realiza o Teste de Trilhas Parte A em tempo muito lento e também apresenta tempo elevado na Parte B. Por que a neuropsicologia recomenda calcular índices derivados como a diferença (B − A) ou a razão (B / A)?",
      options: [
        "Para isolar o custo executivo específico da alternância, descontando a lentificação visomotora basal.",
        "Para eliminar o efeito da escolaridade sobre o alfabeto e converter o teste em medida de QI verbal.",
        "Para substituir integralmente a observação de erros de sequência cometidos durante o traçado.",
        "Para verificar se o paciente possui daltonismo ou alteração da acuidade auditiva periférica."
      ],
      correctIndex: 0,
      explanation: "Por causa do problema da impureza da tarefa, um TMT-B lento pode dever-se apenas à lentificação motora ou visual (já presente no TMT-A). Calcular (B − A) ou a razão (B / A) estima o custo incremental da flexibilidade cognitiva (shifting) sobre a velocidade básica."
    },
    {
      id: "neu-teoria-executivas-e15",
      difficulty: "medio",
      question: "De acordo com a teoria do monitoramento de conflito de Matthew Botvinick, Cameron Carter e Jonathan Cohen, qual função específica o córtex cingulado anterior dorsal (CCAd) exerce em interação com o córtex pré-frontal dorsolateral (CPFDL)?",
      options: [
        "O CCAd executa diretamente a leitura automática enquanto o CPFDL desativa toda a atenção seletiva.",
        "O CCAd armazena vocabulário semântico enquanto o CPFDL registra apenas a resposta emocional visceral.",
        "O CCAd detecta conflito de resposta ou erros e sinaliza ao CPFDL para intensificar o controle cognitivo.",
        "O CCAd substitui o CPFDL durante tarefas complexas, inibindo a ativação frontoparietal após um erro."
      ],
      correctIndex: 2,
      explanation: "No modelo de Botvinick et al. (2001), o CCAd atua como monitor de conflito e erro (associado ao potencial eletrofisiológico ERN — Error-Related Negativity): quando detecta respostas concorrentes (ex.: ensaio incongruente do Stroop) ou falhas, envia sinal de recrutamento ao CPFDL para ajustar o controle nas tentativas seguintes."
    },
    {
      id: "neu-teoria-executivas-e16",
      difficulty: "medio",
      question: "Como a Tarefa de Sinal de Parada (Stop-Signal Task — Logan & Cowan, 1984) se distingue do paradigma Go/No-Go na avaliação do controle inibitório motor?",
      options: [
        "A Stop-Signal Task avalia exclusivamente inibição semântica verbal em frases incompletas.",
        "A Stop-Signal Task mede o cancelamento de uma resposta motora já iniciada, estimando a latência de parada (SSRT).",
        "O Go/No-Go exige sempre resposta auditiva, enquanto a Stop-Signal Task dispensa medição de tempo de reação.",
        "Ambos os testes avaliam apenas atenção sustentada passiva sem exigir freio sobre ações motoras."
      ],
      correctIndex: 1,
      explanation: "Enquanto o Go/No-Go exige reter uma resposta antes de iniciá-la (action restraint), a Stop-Signal Task apresenta o sinal de parada após o estímulo 'Go' já ter disparado a preparação motora (action cancellation), permitindo estimar o Tempo de Reação do Sinal de Parada (SSRT) via modelo de corrida independente."
    },
    {
      id: "neu-teoria-executivas-e17",
      difficulty: "medio",
      question: "Na clínica dos circuitos fronto-subcorticais (Jeffrey Cummings, 1993), compare dois pacientes: o Paciente X preserva boas maneiras e empatia, mas falha gravemente em planejar etapas, manter dados em mente e mudar de regra; o Paciente Y planeja bem testes abstratos, mas faz piadas inadequadas, gasta compulsivamente e ignora limites sociais. Os circuitos prioritariamente afetados em X e Y são, respectivamente:",
      options: [
        "Circuito orbitofrontal no Paciente X e circuito cingulado anterior medial no Paciente Y.",
        "Circuito cingulado anterior no Paciente X e circuito pré-frontal dorsolateral no Paciente Y.",
        "Circuito visual ventral no Paciente X e circuito somatossensorial parietal no Paciente Y.",
        "Circuito pré-frontal dorsolateral no Paciente X e circuito orbitofrontal/ventromedial no Paciente Y."
      ],
      correctIndex: 3,
      explanation: "Cummings (1993) descreveu perfis clínicos dissociáveis: o circuito pré-frontal dorsolateral sustenta FE frias (planejamento, memória operacional, flexibilidade — Paciente X), ao passo que o circuito orbitofrontal/ventromedial regula conduta social, valoração afetiva e freio comportamental (Paciente Y)."
    },
    {
      id: "neu-teoria-executivas-e18",
      difficulty: "medio",
      question: "No Teste de Completamento de Frases de Hayling (Burgess & Shallice, 1997), a Parte 1 pede completar uma frase rapidamente com a palavra esperada ('O carteiro entregou a... carta'), enquanto a Parte 2 exige completá-la com uma palavra totalmente sem sentido no contexto ('... banana'). Qual processo executivo é o foco da Parte 2?",
      options: [
        "Inibição verbal cognitiva de uma resposta semântica fortemente prepotente combinada à geração estratégica.",
        "Memória episódica de reconhecimento facial após atraso de vinte minutos em ambiente silencioso.",
        "Praxia construtiva visuoespacial voltada à montagem de blocos coloridos segundo modelos gráficos.",
        "Atenção sustentada tônica diante de estímulos auditivos idênticos apresentados em baixa frequência."
      ],
      correctIndex: 0,
      explanation: "O Teste de Hayling dissocia iniciação verbal automática (Parte 1) de inibição verbal ativa (Parte 2): pacientes com disfunção frontal frequentemente cometem erros de captura (dizem a palavra esperada ou uma semanticamente associada) e demoram para adotar estratégias eficazes como nomear objetos visíveis na sala."
    },
    {
      id: "neu-teoria-executivas-e19",
      difficulty: "medio",
      question: "A neuropsicologia contemporânea enfatiza que as funções executivas não residem isoladamente no córtex pré-frontal, mas em alças córtico-subcorticais. Qual papel exercem os núcleos da base (estriado) nessas redes executivas?",
      options: [
        "Atuam apenas na decodificação auditiva primária de sons verbais antes de chegarem ao lobo temporal.",
        "Substituem o córtex pré-frontal na idade adulta, tornando o CPFDL dispensável para o planejamento.",
        "Operam como um sistema de seleção/portão (gating) que atualiza informações relevantes e inibe ações concorrentes.",
        "Limitam-se a regular a secreção endócrina hipofisária, sem projeções de retorno ao lobo frontal."
      ],
      correctIndex: 2,
      explanation: "Nos circuitos fronto-estriato-pálido-tálamo-corticais (Alexander et al.; Frank & O'Reilly), o estriado funciona como um 'portão' seletivo (gating): a via direta facilita a entrada/atualização de representações úteis na memória de trabalho pré-frontal, enquanto a via indireta suprime planos ou respostas concorrentes."
    },
    {
      id: "neu-teoria-executivas-e20",
      difficulty: "medio",
      question: "Para contornar a baixa validade ecológica de testes tradicionais, Barbara Wilson et al. (1996) desenvolveram a bateria BADS (Behavioural Assessment of the Dysexecutive Syndrome). No subteste Mapa do Zoológico (Zoo Map), o que revela um desempenho ruim na Versão 1 seguido de bom desempenho na Versão 2?",
      options: [
        "Déficit visual periférico que impediu o paciente de enxergar as linhas impressas na primeira folha.",
        "Déficit na formulação autônoma de planos em contexto aberto, com preservação ao seguir um roteiro estruturado.",
        "Perda completa da compreensão leitora verbal na Versão 1 seguida de recuperação espontânea na Versão 2.",
        "Simulação proposital de incapacidade, pois a Versão 2 exige muito mais planejamento criativo que a Versão 1."
      ],
      correctIndex: 1,
      explanation: "No Zoo Map (BADS), a Versão 1 é de alta demanda executiva e baixa estrutura (o examinando precisa traçar sozinho a rota respeitando regras), enquanto a Versão 2 fornece a sequência explícita a seguir. Falhar na 1 e acertar na 2 confirma déficit genuíno de planejamento autônomo, e não de compreensão ou execução básica."
    },
    {
      id: "neu-teoria-executivas-e21",
      difficulty: "medio",
      question: "Durante a aplicação da Torre de Londres, um paciente move a primeira esfera em menos de dois segundos, realiza muitos movimentos excedentes e tenta mover duas peças simultaneamente apesar da instrução clara. Qual interpretação qualitativa é mais acurada?",
      options: [
        "Excelente velocidade de processamento executivo acompanhada de alta eficiência no planejamento prévio.",
        "Amnésia retrógrada episódica impedindo recordar habilidades motoras aprendidas na infância.",
        "Agnosia cromática pura impedindo diferenciar as cores das esferas dispostas nos três pinos.",
        "Impulsividade de iniciação sem planejamento antecipatório e falha no automonitoramento de regras."
      ],
      correctIndex: 3,
      explanation: "Na análise de processos da Torre de Londres (Shallice; Culbertson & Zillmer), o tempo de iniciação muito breve combinado a excesso de movimentos e violações de regra indica falha de inibição/planejamento prévio ('agir antes de pensar') e fragilidade no monitoramento das restrições da tarefa."
    },
    {
      id: "neu-teoria-executivas-e22",
      difficulty: "medio",
      question: "Em paradigmas de tomada de decisão intertemporal (delay discounting / desconto temporal), o que caracteriza um perfil de 'desconto acentuado' típico de fragilidade nas funções executivas quentes?",
      options: [
        "Desvalorização rápida de recompensas futuras, levando à preferência por ganhos menores imediatos.",
        "Recusa persistente em aceitar qualquer recompensa imediata mesmo quando o valor futuro é menor.",
        "Cálculo matemático lento de porcentagens financeiras sem impacto sobre escolhas impulsivas.",
        "Indiferença total ao prazo de entrega, tratando recompensas hoje e daqui a dez anos como idênticas."
      ],
      correctIndex: 0,
      explanation: "O desconto temporal mede quanto o valor subjetivo de uma recompensa cai com o atraso. Escolher consistentemente recompensas imediatas menores em detrimento de ganhos maiores futuros (desconto íngreme) associa-se a maior peso do sistema de saliência imediata (estriado ventral/CPFVM) frente ao controle pré-frontal lateral (McClure et al.)."
    },
    {
      id: "neu-teoria-executivas-e23",
      difficulty: "dificil",
      question: "Com base em décadas de estudos com pacientes com lesões frontais focais, Donald Stuss (2011) propôs que não existe um 'executivo central' unitário, mas processos frontais anatomicamente distintos. Qual correspondência do modelo de Stuss está correta?",
      options: [
        "Energização → frontal lateral esquerdo; Monitoramento → polo occipital; Estabelecimento de tarefa → amígdala.",
        "Energização → córtex orbitofrontal; Monitoramento → frontal lateral esquerdo; Estabelecimento de tarefa → frontal medial.",
        "Energização → frontal superior medial; Estabelecimento de tarefa → lateral esquerdo; Monitoramento → lateral direito.",
        "Energização → lateral direito; Estabelecimento de tarefa → cerebelo; Monitoramento → área de Wernicke."
      ],
      correctIndex: 2,
      explanation: "Donald Stuss (2011) demonstrou dissociações anatômicas consistentes: o córtex frontal superior medial sustenta a energização (iniciar e manter respostas ótimas); o pré-frontal lateral esquerdo realiza o estabelecimento de tarefa (task setting — definir critérios estímulo-resposta); o lateral direito realiza o monitoramento contínuo; e o ventral/medial regula comportamento e emoção."
    },
    {
      id: "neu-teoria-executivas-e24",
      difficulty: "dificil",
      question: "Nos modelos de organização hierárquica rostro-caudal do córtex pré-frontal (David Badre & Mark D'Esposito; Étienne Koechlin), como se distribuem as funções executivas do eixo posterior (caudal) ao anterior (rostral)?",
      options: [
        "Áreas mais rostrais controlam apenas movimentos reflexos; áreas mais caudais elaboram metas abstratas de anos.",
        "O controle progride do concreto sensório-motor (caudal) para regras contextuais e metas abstratas de longo prazo (rostral).",
        "Não há gradiente funcional no eixo anterior-posterior, pois todas as regiões frontais executam operações idênticas.",
        "A hierarquia rostro-caudal existe somente no lobo occipital, inexistindo diferenciação funcional no lobo frontal."
      ],
      correctIndex: 1,
      explanation: "Badre e D'Esposito (2009) e Koechlin (2003) evidenciaram um gradiente rostro-caudal no CPF lateral: regiões caudais (pré-motoras) gerenciam seleções motoras concretas imediatas, regiões intermediárias (CPFDL) aplicam regras contextuais, e regiões mais rostrais (polo frontal/BA 10) coordenam abstrações temporais e subobjetivos integrados."
    },
    {
      id: "neu-teoria-executivas-e25",
      difficulty: "dificil",
      question: "No modelo de Mecanismos Duais de Controle Cognitivo (DMC) de Todd Braver (2012), como se diferenciam o 'controle proativo' e o 'controle reativo'?",
      options: [
        "O controle proativo dispensa o córtex pré-frontal; o reativo ocorre exclusivamente durante o sono REM.",
        "O controle proativo só atua após um erro ser cometido; o reativo prepara respostas com minutos de antecedência.",
        "Ambos operam com o mesmo custo metabólico contínuo e nunca alternam dentro de uma mesma pessoa.",
        "O proativo mantém metas antecipadamente para prevenir interferência; o reativo é acionado sob demanda diante do conflito."
      ],
      correctIndex: 3,
      explanation: "Para Braver (2012), o controle proativo ('seleção precoce') mantém ativamente representações de metas no CPFDL antes da chegada do estímulo (eficiente, mas metabolicamente custoso), enquanto o controle reativo ('correção tardia') mobiliza recursos executivos transitoriamente apenas quando um conflito ou pista crítica surge."
    },
    {
      id: "neu-teoria-executivas-e26",
      difficulty: "dificil",
      question: "Segundo Paul Burgess et al. (Hipótese do Portal / Gateway Hypothesis), qual papel executivo singular é desempenhado pelo córtex pré-frontal rostral / frontopolar (área de Brodmann 10)?",
      options: [
        "Coordenar a alternância entre atenção voltada a estímulos externos e intenções internas (multitarefa e memória prospectiva).",
        "Executar a articulação fonética rápida de palavras isoladas durante tarefas de leitura mecânica simples.",
        "Regular diretamente o ritmo circadiano e a liberação de melatonina sem comunicação com o restante do CPF.",
        "Processar traços visuais elementares de cor e profundidade antes do envio de sinais para o lobo parietal."
      ],
      correctIndex: 0,
      explanation: "Burgess et al. (2007) demonstraram que lesões na área 10 de Brodmann (polo frontal) frequentemente poupam testes clássicos isolados, mas prejudicam severamente a memória prospectiva e a multitarefa em contextos abertos, pois essa região regula o balanço entre processamento orientado ao estímulo externo e ao pensamento autogerado."
    },
    {
      id: "neu-teoria-executivas-e27",
      difficulty: "dificil",
      question: "Estudos psicofarmacológicos e neurocognitivos (Amy Arnsten; Roshan Cools) revelaram uma relação complexa entre dopamina e funções executivas fronto-estriatais. Qual formulação expressa corretamente esse achado?",
      options: [
        "Quanto maior a dopamina pré-frontal, melhor o desempenho executivo de forma estritamente linear e ilimitada.",
        "A dopamina não participa da flexibilidade nem da memória de trabalho, atuando apenas na visão periférica.",
        "O CPFDL opera em curva de U invertido (estabilidade via D1), enquanto o estriado modula flexibilidade de atualização.",
        "O estresse agudo reduz a liberação de catecolaminas no CPF, elevando ao máximo a eficiência da memória operacional."
      ],
      correctIndex: 2,
      explanation: "Arnsten (2009) e Cools e D'Esposito (2011) mostraram que a sinalização dopaminérgica no CPFDL segue uma curva em U invertido (tanto déficit quanto excesso, como no estresse agudo, degradam a memória operacional) e equilibra um dilema funcional: receptores D1 pré-frontais estabilizam metas contra distrações, enquanto o estriado facilita atualização flexível."
    },
    {
      id: "neu-teoria-executivas-e28",
      difficulty: "dificil",
      question: "No método de análise qualitativa da Fluência Verbal proposto por Angela Troyer et al. (1997), a produção de palavras é decomposta em dois processos: 'agrupamento' (clustering) e 'alternância' (switching). Qual interpretação neuropsicológica dessa dissociação está correta?",
      options: [
        "Clustering depende prioritariamente do lobo frontal; switching depende exclusivamente da memória semântica temporal.",
        "Clustering reflete exploração dentro de uma subcategoria (mais temporal); switching reflete troca estratégica (mais frontal).",
        "Um número muito alto de palavras repetidas indica excelente switching executivo e preservação frontal.",
        "Clustering e switching só podem ser calculados em crianças não alfabetizadas, inaplicáveis a adultos."
      ],
      correctIndex: 1,
      explanation: "Troyer et al. (1997) demonstraram que o tamanho dos agrupamentos (ex.: listar vários animais de fazenda seguidos) associa-se fortemente à integridade da memória semântica/lobo temporal, enquanto a alternância entre subcategorias (passar para felinos, depois aves) depende de busca estratégica e flexibilidade do córtex pré-frontal."
    },
    {
      id: "neu-teoria-executivas-e29",
      difficulty: "dificil",
      question: "Em paradigmas experimentais de alternância de tarefas (task-switching, revisados por Stephen Monsell), o desempenho é analisado por dois índices: 'custo de alternância' (switch cost) e 'custo de mistura' (mixing cost). O que os diferencia?",
      options: [
        "Ambos medem unicamente a fadiga muscular dos dedos ao final de um experimento computadorizado longo.",
        "O custo de alternância mede memória episódica; o custo de mistura mede velocidade de leitura de texto.",
        "O custo de mistura avalia a troca imediata entre ensaios; o custo de alternância compara blocos puros.",
        "O custo de alternância é a perda ao trocar de regra entre ensaios; o de mistura é o custo de manter duas regras em bloco misto."
      ],
      correctIndex: 3,
      explanation: "Na literatura de task-switching (Monsell, 2003), o switch cost compara ensaios de troca vs. repetição dentro de um bloco misto (reconfiguração transitória do set mental), enquanto o mixing cost compara ensaios de repetição em blocos mistos vs. blocos puros de regra única (custo sustentado de manter e monitorar múltiplos conjuntos de regras)."
    },
    {
      id: "neu-teoria-executivas-e30",
      difficulty: "dificil",
      question: "Em suas revisões críticas de dezenas de programas de intervenção para funções executivas, Adele Diamond e Daphne Ling (2016; 2020) chegaram a qual conclusão baseada em evidências sobre transferência de ganhos?",
      options: [
        "Treinos digitais isolados geram transferência estreita; abordagens que unem desafio executivo progressivo e engajamento global ampliam benefícios.",
        "Jogos computadorizados breves de memória operacional transferem-se automaticamente para notas escolares e controle emocional real.",
        "Exercícios aeróbicos monótonos sem demanda cognitiva produzem ganhos executivos superiores a atividades complexas e variadas.",
        "As funções executivas são estritamente herdadas e não respondem a nenhum tipo de intervenção educacional ou clínica."
      ],
      correctIndex: 0,
      explanation: "Diamond e Ling (2016; 2020) concluíram que as FE melhoram sobretudo no que é diretamente praticado com desafio crescente ('transferência próxima' em softwares), enquanto intervenções mais amplas — que desafiam continuamente as FE ao mesmo tempo em que cultivam pertencimento, prazer e manejo do estresse (ex.: artes marciais tradicionais, currículos como Tools of the Mind) — mostram melhor impacto ecológico."
    },
    {
      id: "neu-teoria-executivas-e31",
      difficulty: "dificil",
      question: "Além do comportamento de utilização de objetos, François Lhermitte (1986) descreveu na 'síndrome de dependência ambiental' o 'comportamento de imitação' (imitation behavior). Como esse sinal clínico se manifesta em pacientes com lesões pré-frontais?",
      options: [
        "O paciente recusa-se obstinadamente a copiar qualquer gesto solicitado formalmente pelo examinador.",
        "O paciente imita apenas palavras rimadas, preservando total autonomia sobre seus gestos manuais.",
        "O paciente imita automaticamente gestos e posturas do examinador mesmo sem instrução (e por vezes após pedido para parar).",
        "O paciente reproduz com perfeição sequências musicais antigas, mas não consegue reconhecer o rosto do examinador."
      ],
      correctIndex: 2,
      explanation: "Para Lhermitte (1986), tanto o comportamento de utilização quanto o de imitação expressam perda da autonomia pessoal frente ao ambiente: sem a modulação inibitória frontal sobre sistemas parietais/espelho, os gestos observados no interlocutor desencadeiam automaticamente sua reprodução motora."
    },
    {
      id: "neu-teoria-executivas-e32",
      difficulty: "dificil",
      question: "No Teste dos Seis Elementos (Shallice & Burgess, 1991), pacientes com lesão pré-frontal anterior frequentemente obtêm QI e WCST normais, mas falham drasticamente ao gerenciar seis subtarefas abertas em dez minutos sob regras simples. Qual falha executiva central esse paradigma expõe?",
      options: [
        "Incapacidade aritmética básica para somar números simples ou compreender palavras escritas nas fichas.",
        "Déficit na organização autônoma de metas múltiplas, alocação de tempo e monitoramento prospectivo sem pistas externas.",
        "Amnésia anterógrada hipocampal severa impedindo recordar as instruções mesmo após dois segundos de leitura.",
        "Paralisia motora fina das mãos impedindo alternar o lápis entre folhas dispostas sobre a escrivaninha."
      ],
      correctIndex: 1,
      explanation: "Shallice e Burgess (1991) criaram o Six Elements Test (e o Multiple Errands Test) para capturar a 'estratégia de aplicação': pacientes com dano frontopolar perdem-se numa única subtarefa, violam regras simples e deixam outras intactas — evidenciando falha de planejamento em ambientes mal estruturados apesar de preservarem testes convencionais."
    }
  ]);

  add("neu-teoria-memoria-emocao", [
    {
      id: "neu-teoria-memoria-emocao-e01",
      difficulty: "facil",
      question: "Na neuropsicologia clínica das síndromes amnésticas, qual é a distinção fundamental entre amnésia anterógrada e amnésia retrógrada?",
      options: [
        "A anterógrada afeta apenas habilidades motoras; a retrógrada afeta exclusivamente o vocabulário escolar.",
        "A anterógrada apaga lembranças da infância; a retrógrada impede aprender novos fatos após a lesão.",
        "Ambas representam exatamente a perda da memória de trabalho imediata por menos de dez segundos.",
        "A anterógrada impede consolidar novas memórias após a lesão; a retrógrada compromete memórias prévias."
      ],
      correctIndex: 3,
      explanation: "Na amnésia anterógrada (marca central de lesões hipocampais bilaterais como no caso H.M.), o paciente não consegue consolidar novas memórias declarativas a partir do evento; na amnésia retrógrada, há prejuízo no resgate de memórias formadas antes do início do dano cerebral (Squire; Baddeley)."
    },
    {
      id: "neu-teoria-memoria-emocao-e02",
      difficulty: "facil",
      question: "Proposto originalmente por James Papez (1937) como substrato das emoções e hoje reconhecido como central também para a consolidação da memória episódica, o Circuito de Papez interliga principalmente quais estruturas?",
      options: [
        "Córtex visual primário, corpo geniculado lateral, colículo superior e área motora suplementar.",
        "Hipocampo, fórnix, corpos mamilares, núcleo anterior do tálamo, giro do cíngulo e córtex entorrinal.",
        "Cerebelo lateral, núcleo rubro, ponte ventral, bulbo olfatório e giro pré-central contralateral.",
        "Área de Broca, fascículo arqueado, giro angular esquerdo e núcleo coclear do tronco encefálico."
      ],
      correctIndex: 1,
      explanation: "O circuito clássico de Papez forma uma alça anatômica fechada: hipocampo → fórnix → corpos mamilares do hipotálamo → trato mamilotalâmico → núcleo anterior do tálamo → córtex cingulado → córtex entorrinal → retorno ao hipocampo. Lesões em múltiplos pontos dessa alça provocam amnésia declarativa."
    },
    {
      id: "neu-teoria-memoria-emocao-e03",
      difficulty: "facil",
      question: "Um paciente com amnésia hipocampal lê uma lista contendo a palavra 'ELEFANTE'. Minutos depois, não se lembra de ter visto lista alguma, mas ao receber o radical 'ELE___' para completar com a primeira palavra que vier à mente, escreve 'ELEFANTE' com frequência muito acima do acaso. Esse fenômeno exemplifica:",
      options: [
        "O priming (pré-ativação), uma forma de memória não declarativa/implícita sustentada pelo neocórtex.",
        "A memória episódica consciente, demonstrando que o hipocampo recuperou sua integridade estrutural.",
        "A memória prospectiva baseada em tempo, voltada à execução planejada de intenções futuras.",
        "A confabulação espontânea frontal, caracterizada pela invenção não intencional de relatos falsos."
      ],
      correctIndex: 0,
      explanation: "O priming perceptual e conceitual é um sistema de memória implícita (Larry Squire; Endel Tulving) no qual a exposição prévia facilita o processamento posterior do estímulo sem necessidade de recordação consciente, dependendo de modificações em áreas neocorticais sensoriais e associativas preservadas na amnésia."
    },
    {
      id: "neu-teoria-memoria-emocao-e04",
      difficulty: "facil",
      question: "Na semiologia clássica das afasias corticais após AVC no hemisfério esquerdo, qual contraste clínico diferencia de modo mais direto a Afasia de Broca da Afasia de Wernicke?",
      options: [
        "Broca apresenta compreensão nula e fala fluente; Wernicke apresenta fala telegráfica e compreensão intacta.",
        "Ambas apresentam exatamente o mesmo padrão de fala pausada e agramatical sem alterações na compreensão.",
        "Broca cursa com fala não fluente/esforçada e compreensão relativamente preservada; Wernicke, com fala fluente e compreensão gravemente afetada.",
        "Broca decorre de lesão occipital bilateral; Wernicke decorre de desconexão isolada do cerebelo direito."
      ],
      correctIndex: 2,
      explanation: "Na Afasia de Broca (giro frontal inferior e regiões adjacentes), a produção é esforçada, lenta e agramatical, enquanto a compreensão de frases simples mantém-se relativamente preservada. Na Afasia de Wernicke (giro temporal superior posterior), a fala é fluente mas repleta de parafasias/neologismos e a compreensão auditiva é severamente comprometida."
    },
    {
      id: "neu-teoria-memoria-emocao-e05",
      difficulty: "facil",
      question: "Lembrar-se de tomar um antibiótico às 20h ou recordar-se de entregar um documento ao colega assim que encontrá-lo no corredor exemplificam, respectivamente, quais modalidades de memória?",
      options: [
        "Memória semântica remota e memória procedural motora automática de longo prazo.",
        "Memória prospectiva baseada em tempo e memória prospectiva baseada em evento.",
        "Memória icônica sensorial visual e memória ecoica auditiva de curtíssima duração.",
        "Memória implícita por priming perceptual e condicionamento emocional aversivo."
      ],
      correctIndex: 1,
      explanation: "A memória prospectiva ('lembrar de lembrar') refere-se à execução futura de intenções previamente formuladas e subdivide-se em baseada em tempo (exige maior monitoramento executivo autoiniciado, como lembrar um horário) e baseada em evento (disparada por uma pista externa, como avistar o colega)."
    },
    {
      id: "neu-teoria-memoria-emocao-e06",
      difficulty: "facil",
      question: "Ao ouvir uma lista de 15 palavras para evocação livre imediata, indivíduos saudáveis tendem a recordar melhor as primeiras palavras (efeito de primazia) e as últimas (efeito de recência). O que reflete classicamente essa dissociação?",
      options: [
        "A primazia depende apenas da audição periférica; a recência depende exclusivamente da amígdala.",
        "Ambos os efeitos desaparecem simultaneamente quando o paciente realiza uma breve tarefa distratora.",
        "A primazia reflete memória procedural cerebelar; a recência reflete memória semântica da infância.",
        "A primazia reflete consolidação na memória de longo prazo; a recência reflete manutenção ativa de curto prazo."
      ],
      correctIndex: 3,
      explanation: "Estudos clássicos (Glanzer & Cunitz; Baddeley) demonstraram uma dupla dissociação: uma tarefa distratora breve antes da evocação elimina o efeito de recência (memória de curto prazo) poupando a primazia, enquanto pacientes com amnésia hipocampal perdem a primazia (MLP) mas preservam a recência imediata."
    },
    {
      id: "neu-teoria-memoria-emocao-e07",
      difficulty: "facil",
      question: "Após um AVC no hemisfério direito, um paciente mantém gramática e vocabulário preservados, mas passa a falar com entonação monótona, não percebe sarcasmo ou humor e interpreta metáforas literalmente. Qual contribuição linguística do hemisfério direito foi comprometida?",
      options: [
        "O processamento da prosódia afetiva, da pragmática conversacional e do sentido figurado/discursivo.",
        "A decodificação fonêmica básica e a programação motora articulatória dos fonemas consonantais.",
        "O armazenamento exclusivo de substantivos concretos e regras morfossintáticas elementares.",
        "A leitura mecânica letra por letra de palavras regulares sem conteúdo emocional associado."
      ],
      correctIndex: 0,
      explanation: "Embora o hemisfério esquerdo domine tipicamente fonologia e sintaxe, o hemisfério direito (como destacado por Joanette, Goulet e Hannequin) é crucial para a pragmática da comunicação: prosódia emocional (aprosódia quando lesado), interpretação de metáforas, ironia, inferências sociais e coerência global do discurso."
    },
    {
      id: "neu-teoria-memoria-emocao-e08",
      difficulty: "facil",
      question: "No modelo dos Níveis de Processamento proposto por Fergus Craik e Robert Lockhart (1972), por que relacionar um conceito novo a exemplos pessoais gera retenção muito superior a apenas repetir a palavra em voz alta ou contar suas letras?",
      options: [
        "Porque a repetição mecânica bloqueia permanentemente o fluxo sanguíneo do córtex pré-frontal.",
        "Porque contar letras ativa diretamente a amígdala e induz esquecimento imediato por estresse.",
        "Porque o processamento semântico profundo cria traços mnêmicos mais elaborados e integrados a redes prévias.",
        "Porque o cérebro armazena exclusivamente palavras que provocam emoções intensas de medo."
      ],
      correctIndex: 2,
      explanation: "Craik e Lockhart (1972) demonstraram que a durabilidade da memória depende da profundidade da codificação: análises superficiais (ortográficas ou fonológicas) produzem traços frágeis, enquanto a elaboração semântica e autorreferencial integra a informação a redes associativas ricas no neocórtex e hipocampo."
    },
    {
      id: "neu-teoria-memoria-emocao-e09",
      difficulty: "facil",
      question: "No estudo clássico de Richard Thompson sobre o condicionamento clássico do reflexo de piscar de olhos (associar um som a um leve sopro de ar no olho), qual estrutura encefálica mostrou-se essencial para adquirir essa resposta motora condicionada?",
      options: [
        "O hipocampo anterior, responsável por toda forma de condicionamento reflexo simples.",
        "O giro frontal inferior esquerdo, dedicado à produção articulatória da linguagem oral.",
        "O córtex occipital calcarino, encarregado da integração de sinais sonoros e motores.",
        "O cerebelo (especialmente núcleo interposto e córtex cerebelar), sustentando aprendizagem associativa motora."
      ],
      correctIndex: 3,
      explanation: "Thompson e colaboradores demonstraram que o condicionamento clássico motor do piscar de olhos (delay eyeblink conditioning) é um sistema de memória não declarativa dependente do cerebelo, permanecendo intacto em pacientes com amnésia hipocampal severa e sendo abolido por lesões cerebelares."
    },
    {
      id: "neu-teoria-memoria-emocao-e10",
      difficulty: "facil",
      question: "De acordo com a neurociência contemporânea do sono e da memória (Jan Born; Matthew Walker), qual papel desempenha o sono de ondas lentas (N3) na consolidação de memórias declarativas recém-aprendidas?",
      options: [
        "Apaga seletivamente todas as informações estudadas no dia anterior para esvaziar o hipocampo.",
        "Promove a reativação neural (replay) coordenada entre hipocampo e neocórtex, estabilizando traços episódicos.",
        "Impede qualquer comunicação sináptica entre o lobo temporal medial e áreas associativas corticais.",
        "Atua exclusivamente na aquisição de hábitos motores, sem efeito algum sobre fatos ou episódios."
      ],
      correctIndex: 1,
      explanation: "Durante o sono NREM de ondas lentas (N3), oscilações lentas corticais, fusos do sono (spindles) talâmicos e ondulações hipocampais (sharp-wave ripples) sincronizam o 'replay' das experiências diurnas, promovendo a consolidação sistêmica e a integração ao neocórtex (Diekelmann & Born, 2010)."
    },
    {
      id: "neu-teoria-memoria-emocao-e11",
      difficulty: "facil",
      question: "A Síndrome de Wernicke-Korsakoff, classicamente associada à deficiência grave de tiamina (vitamina B1) em quadros de alcoolismo crônico ou desnutrição severa, provoca amnésia anterógrada marcante e confabulação devido a lesões predominantes em quais estruturas do circuito mnêmico?",
      options: [
        "Corpos mamilares do hipotálamo e núcleo dorsomedial do tálamo no diencéfalo.",
        "Córtex visual primário occipital e radiações ópticas posteriores bilaterais.",
        "Córtex motor primário pré-central e trato corticoespinhal na cápsula interna.",
        "Núcleo coclear auditivo do tronco encefálico e giro temporal transverso de Heschl."
      ],
      correctIndex: 0,
      explanation: "A carência de tiamina lesiona seletivamente estruturas diencefálicas ligadas ao circuito de Papez — sobretudo os corpos mamilares e o núcleo dorsomedial do tálamo (frequentemente com disfunção frontal associada) — gerando amnésia diencefálica severa acompanhada classicamente de confabulação."
    },
    {
      id: "neu-teoria-memoria-emocao-e12",
      difficulty: "medio",
      question: "Ao examinar pacientes com lesões do lobo temporal medial (como H.M.), observa-se que memórias remotas da infância tendem a estar mais preservadas do que lembranças formadas nos meses ou anos imediatamente anteriores à lesão. Esse padrão clássico é conhecido como:",
      options: [
        "Efeito de recência imediato da memória operacional fonológica de curtíssimo prazo.",
        "Efeito de interferência proativa máxima sobre lembranças escolares antigas.",
        "Lei de Ribot (gradiente temporal da amnésia retrógrada), refletindo consolidação sistêmica progressiva.",
        "Síndrome de desconexão calosa inter-hemisférica de expressão unilateral esquerda."
      ],
      correctIndex: 2,
      explanation: "Formulada por Théodule Ribot (1881), a Lei de Ribot descreve o gradiente temporal na amnésia retrógrada: memórias mais antigas são mais resistentes a danos hipocampais do que memórias recentes, pois já passaram por etapas mais avançadas de consolidação em redes neocorticais distribuídas."
    },
    {
      id: "neu-teoria-memoria-emocao-e13",
      difficulty: "medio",
      question: "Na Hipótese do Marcador Somático de António Damásio ('O Erro de Descartes', 1994), além da 'alça corporal' real, o autor descreve uma via neural mais rápida chamada 'alça como se' (as-if body loop). Como opera essa via?",
      options: [
        "Estruturas como CPFVM e amígdala ativam diretamente representações somatossensoriais/insulares simulando o estado corporal sem alterar as vísceras.",
        "Os músculos periféricos tomam decisões autônomas na medula espinal sem enviar qualquer informação ao cérebro.",
        "O hipocampo substitui integralmente a ínsula e a amígdala, eliminando qualquer sinalização afetiva na escolha.",
        "O organismo precisa sempre passar por taquicardia e sudorese reais antes que o córtex possa avaliar um risco."
      ],
      correctIndex: 0,
      explanation: "Damásio (1994) distinguiu a alça corporal (mudanças viscerais/autonômicas reais enviadas de volta ao cérebro) da alça 'como se' (atalho neural no qual sinais pré-frontais e amigdalares modulam diretamente mapas somatossensoriais e insulares, simulando rapidamente a sensação corporal associada àquela opção)."
    },
    {
      id: "neu-teoria-memoria-emocao-e14",
      difficulty: "medio",
      question: "A paciente S.M. (estudada por Ralph Adolphs, Daniel Tranel e António Damásio), portadora de calcificação bilateral seletiva das amígdalas (doença de Urbach-Wiethe), apresentou qual dissociação neuropsicológica marcante?",
      options: [
        "Amnésia anterógrada global grave com preservação plena da reação de medo diante de ameaças físicas reais.",
        "Perda completa da linguagem falada e da inteligência verbal, mantendo intacta a detecção de expressões faciais.",
        "Hipersensibilidade extrema ao medo e ataques de pânico espontâneos diante de estímulos neutros.",
        "QI e memória declarativa preservados, mas drástica redução da experiência de medo e falha em reconhecer medo em rostos."
      ],
      correctIndex: 3,
      explanation: "O estudo do caso S.M. demonstrou o papel específico da amígdala humana: apesar de inteligência e memória episódica preservadas, S.M. não sentia medo diante de cobras ou situações perigosas e falhava seletivamente em reconhecer medo em expressões faciais — déficit ligado à ausência de fixação espontânea na região dos olhos (Adolphs et al., 2005)."
    },
    {
      id: "neu-teoria-memoria-emocao-e15",
      difficulty: "medio",
      question: "Tanto os experimentos sobre efeito de desinformação de Elizabeth Loftus quanto o paradigma DRM (Deese-Roediger-McDermott — listas de palavras como 'cama, descanso, acordar, sonho' induzindo falsa recordação de 'dormir') comprovam qual propriedade da memória episódica humana?",
      options: [
        "Que memórias declarativas funcionam como arquivos fotográficos literais imunes a distorções associativas.",
        "Que a memória é construtiva e reconstrutiva, integrando esquemas semânticos e informações pós-evento com alta convicção.",
        "Que falsas memórias ocorrem somente em pacientes com demência avançada ou lesão frontal bilateral.",
        "Que o grau de confiança subjetiva relatado por uma testemunha garante precisão objetiva da lembrança."
      ],
      correctIndex: 1,
      explanation: "Loftus (efeito de desinformação) e Roediger e McDermott (paradigma DRM) demonstraram que memórias humanas são reconstruídas a partir de fragmentos, inferências e redes associativas semânticas: informações sugeridas após o evento ou associados críticos nunca apresentados podem ser evocados com vividez e alta confiança subjetiva."
    },
    {
      id: "neu-teoria-memoria-emocao-e16",
      difficulty: "medio",
      question: "Na classificação clínica das afasias corticais, qual característica linguística permite diferenciar prontamente as Afasias Transcorticais (motora, sensorial e mista) das afasias perisilvianas (Broca, Wernicke e condução)?",
      options: [
        "A perda total e precoce da capacidade de ler palavras regulares mesmo com visão occipital normal.",
        "A presença exclusiva de alterações na prosódia afetiva sem prejuízo de fala espontânea ou compreensão.",
        "A preservação relativa e marcante da capacidade de repetição verbal, pois o arco perisilviano é poupado.",
        "O comprometimento restrito à escrita manual sem qualquer alteração na expressão ou compreensão oral."
      ],
      correctIndex: 2,
      explanation: "Enquanto lesões na zona perisilviana (Broca, Wernicke, fascículo arqueado) comprometem a repetição, as afasias transcorticais resultam de lesões em áreas de fronteira vascular externas ao circuito perisilviano, isolando-o de redes conceituais ou de iniciação mas preservando (por vezes até com ecolalia) a repetição."
    },
    {
      id: "neu-teoria-memoria-emocao-e17",
      difficulty: "medio",
      question: "De acordo com o Princípio da Especificidade da Codificação (Endel Tulving & Donald Thomson, 1973), qual condição maximiza a probabilidade de recuperação bem-sucedida de uma memória episódica?",
      options: [
        "A correspondência entre pistas ambientais, semânticas ou internas presentes no resgate e aquelas presentes na codificação.",
        "A ausência completa de pistas contextuais durante a evocação, obrigando o hipocampo a trabalhar isoladamente.",
        "A mudança radical de ambiente físico e de estado fisiológico entre o momento do estudo e o momento da prova.",
        "A memorização de listas sem qualquer organização categorial para evitar ativação do córtex temporal."
      ],
      correctIndex: 0,
      explanation: "Tulving e Thomson (1973) mostraram que uma pista de recuperação só é eficaz na medida em que se sobrepõe ao modo como o evento foi originalmente codificado — explicando fenômenos clássicos como a memória dependente de contexto (Godden & Baddeley) e a memória dependente de estado."
    },
    {
      id: "neu-teoria-memoria-emocao-e18",
      difficulty: "medio",
      question: "No estudo clássico de Barbara Knowlton, Jennifer Mangels e Larry Squire (1996) utilizando a Tarefa de Previsão do Tempo (aprendizagem probabilística de cartas associadas a 'sol' ou 'chuva'), foi observada uma dupla dissociação entre pacientes com amnésia hipocampal e pacientes com Doença de Parkinson. Qual foi esse resultado?",
      options: [
        "Ambos os grupos falharam tanto na aprendizagem probabilística quanto na recordação declarativa sobre a sessão.",
        "Pacientes com Parkinson aprenderam o padrão probabilístico perfeitamente, mas esqueceram imediatamente terem feito o teste.",
        "Pacientes amnésicos lembraram todas as regras explicitamente, mas não conseguiram acertar as previsões probabilísticas.",
        "Amnésicos aprenderam o padrão probabilístico sem lembrar das sessões; pacientes com Parkinson lembraram das sessões mas falharam na aprendizagem implícita."
      ],
      correctIndex: 3,
      explanation: "Knowlton, Mangels e Squire (1996) comprovaram dupla dissociação entre memória declarativa e aprendizagem de hábitos: o estriado dorsal (afetado no Parkinson) é essencial para aquisição gradual de associações probabilísticas implícitas, enquanto o lobo temporal medial (lesado na amnésia) sustenta a memória declarativa do episódio."
    },
    {
      id: "neu-teoria-memoria-emocao-e19",
      difficulty: "medio",
      question: "Estudado longitudinalmente por Endel Tulving, o paciente K.C. (Kent Cochrane) sofreu traumatismo craniano com dano bilateral extenso no hipocampo e exibiu qual perfil neuropsicológico emblemático para a teoria da memória?",
      options: [
        "Perda completa do conhecimento semântico sobre o mundo com preservação impecável de toda sua autobiografia.",
        "Incapacidade profunda de reviver episódios pessoais passados e imaginar o futuro pessoal, mantendo boa memória semântica prévia.",
        "Perda seletiva da memória procedural para dirigir e jogar xadrez, preservando plenamente a memória episódica diária.",
        "Abolição da memória de curto prazo imediata acompanhada de consolidação intacta de eventos cotidianos."
      ],
      correctIndex: 1,
      explanation: "O caso K.C. sustentou a distinção de Tulving entre consciência autonoética (memória episódica — 'viagem mental no tempo' ao passado e ao futuro) e consciência noética (memória semântica): K.C. sabia fatos gerais sobre a vida e até sua biografia como 'fatos secos', mas não conseguia reviver um único episódio pessoal."
    },
    {
      id: "neu-teoria-memoria-emocao-e20",
      difficulty: "medio",
      question: "No modelo de dupla rota da leitura (Max Coltheart) integrado à neurobiologia de Stanislas Dehaene (Área da Forma Visual das Palavras no giro fusiforme esquerdo), como se distinguem a rota fonológica e a rota lexical?",
      options: [
        "A rota fonológica reconhece apenas imagens de objetos; a rota lexical converte letras isoladas em sons musicais.",
        "Ambas as rotas localizam-se exclusivamente no lobo occipital direito e operam apenas na leitura de números.",
        "A rota fonológica aplica conversão grafema-fonema (essencial para pseudopalavras); a lexical acessa palavras conhecidas e irregulares diretamente.",
        "A rota lexical é usada apenas por crianças em alfabetização inicial; a rota fonológica só surge em leitores adultos."
      ],
      correctIndex: 2,
      explanation: "Na dupla rota da leitura, a rota sublexical/fonológica decodifica letra por letra (indispensável para palavras novas ou pseudopalavras; sua lesão gera dislexia fonológica), enquanto a rota lexical acessa o léxico ortográfico global (indispensável para palavras irregulares como 'táxi' ou 'exceção'; sua lesão gera dislexia de superfície)."
    },
    {
      id: "neu-teoria-memoria-emocao-e21",
      difficulty: "medio",
      question: "Os experimentos neurobiológicos de Russell Phillips e Joseph LeDoux (1992) demonstraram uma diferença crítica entre o condicionamento do medo a um estímulo discreto (ex.: um tom sonoro) e o condicionamento ao contexto ambiental (a caixa onde ocorreu o choque). Qual é essa diferença?",
      options: [
        "O hipocampo é dispensável para o contexto e indispensável apenas para o tom sonoro simples.",
        "A amígdala participa apenas do contexto espacial, enquanto o cerebelo processa o medo ao tom sonoro.",
        "Nem a amígdala nem o hipocampo participam do condicionamento contextual, restrito ao córtex visual.",
        "A amígdala é necessária para ambos, mas o hipocampo é criticamente necessário para o condicionamento ao contexto."
      ],
      correctIndex: 3,
      explanation: "Phillips e LeDoux (1992) comprovaram que lesões amigdalares bloqueiam tanto o medo ao som quanto ao contexto, ao passo que lesões hipocampais preservam o medo ao som isolado mas abolem o condicionamento ao contexto — evidenciando o papel do hipocampo na integração de configurações espaciais e contextuais."
    },
    {
      id: "neu-teoria-memoria-emocao-e22",
      difficulty: "medio",
      question: "Uma estudante aprende espanhol no primeiro semestre e italiano no segundo. Se as regras antigas de espanhol dificultam lembrar o novo vocabulário de italiano, e se o novo estudo de italiano atrapalha recordar termos de espanhol aprendidos antes, ocorrem, respectivamente:",
      options: [
        "Interferência retroativa e consolidação sistêmica acelerada.",
        "Interferência proativa (passado atrapalha o novo) e interferência retroativa (novo atrapalha o passado).",
        "Amnésia anterógrada pura e efeito de primazia preservado.",
        "Priming conceitual negativo e apagamento definitivo da memória semântica."
      ],
      correctIndex: 1,
      explanation: "Na teoria da interferência do esquecimento, a interferência proativa ocorre 'para a frente' (traços anteriores competem com a codificação/evocação de material novo semelhante), enquanto a interferência retroativa ocorre 'para trás' (novas aprendizagens perturbam o resgate de memórias previamente adquiridas)."
    },
    {
      id: "neu-teoria-memoria-emocao-e23",
      difficulty: "dificil",
      question: "As descobertas agraciadas com o Prêmio Nobel de 2014 identificaram 'células de lugar' (place cells, por John O'Keefe) e 'células de grade' (grid cells, por May-Britt e Edvard Moser). Em quais regiões situam-se essas populações neuronais e o que elas sustentam?",
      options: [
        "Place cells no hipocampo e grid cells no córtex entorrinal medial, formando o sistema de mapas cognitivos espaciais.",
        "Place cells no cerebelo e grid cells no córtex occipital V1, controlando exclusivamente reflexos oculares.",
        "Place cells na amígdala basolateral e grid cells na ínsula, codificando apenas a intensidade da dor visceral.",
        "Place cells no giro frontal inferior e grid cells no corpo caloso, coordenando a sintaxe verbal."
      ],
      correctIndex: 0,
      explanation: "O'Keefe (1971) descobriu neurônios hipocampais que disparam quando o organismo ocupa locais específicos no ambiente (place cells); May-Britt e Edvard Moser (2005) descobriram no córtex entorrinal medial neurônios com disparos em malha hexagonal (grid cells), fornecendo uma métrica espacial que também organiza mapas cognitivos abstratos e episódicos."
    },
    {
      id: "neu-teoria-memoria-emocao-e24",
      difficulty: "dificil",
      question: "Nos modelos de duplo processo da memória de reconhecimento (Andrew Yonelinas; John Aggleton & Malcolm Brown; Howard Eichenbaum), como se dividem os papéis do córtex perirrinal e do hipocampo no lobo temporal medial?",
      options: [
        "O hipocampo processa apenas familiaridade rápida sem contexto; o córtex perirrinal reconstrói detalhes episódicos.",
        "Ambos exercem exatamente a mesma função redundante, não havendo dissociação entre familiaridade e recordação.",
        "O córtex perirrinal sustenta a familiaridade de itens isolados; o hipocampo sustenta a recordação contextual associativa (recollection).",
        "O córtex perirrinal armazena hábitos motores procedurais; o hipocampo processa apenas o medo condicionado simples."
      ],
      correctIndex: 2,
      explanation: "A distinção entre familiaridade ('sei que já vi este rosto, mas não sei de onde') e recordação/recollection ('lembro que nos conhecemos no congresso em abril') tem correlato anatômico no lobo temporal medial: o córtex perirrinal codifica itens individuais (familiaridade), enquanto o hipocampo integra item e contexto (recollection)."
    },
    {
      id: "neu-teoria-memoria-emocao-e25",
      difficulty: "dificil",
      question: "Na microcircuitaria interna da amígdala estudada por Joseph LeDoux durante o condicionamento pavloviano do medo, qual é o fluxo funcional correto entre entrada sensorial, integração associativa e disparo das respostas defensivas?",
      options: [
        "O núcleo central recebe diretamente os sons primários e envia os sinais de saída final para o núcleo lateral.",
        "Todos os subnúcleos amigdalares são funcionalmente idênticos e projetam diretamente aos músculos esqueléticos.",
        "O hipocampo substitui o núcleo central como saída autonômica para a substância cinzenta periaquedutal.",
        "O núcleo lateral recebe aferências e consolida a associação EC-EI, projetando ao núcleo central que comanda saídas defensivas."
      ],
      correctIndex: 3,
      explanation: "Na circuitaria amigdalar (LeDoux, 2000), o núcleo lateral (LA) é a principal porta de entrada sensorial e sítio de plasticidade LTP que associa o estímulo condicionado ao incondicionado; daí o sinal segue (diretamente ou via núcleo basal) ao núcleo central (CeA), que aciona congelamento (substância cinzenta periaquedutal), resposta simpática (hipotálamo lateral) e cortisol (núcleo paraventricular)."
    },
    {
      id: "neu-teoria-memoria-emocao-e26",
      difficulty: "dificil",
      question: "No Modelo de Dupla Via da linguagem de Gregory Hickok e David Poeppel (2007), qual é a função neurocomputacional específica da área Spt (região silviana-parieto-temporal esquerda, na extremidade posterior da fissura de Sylvius)?",
      options: [
        "Atuar como armazém léxico-semântico bilateral responsável exclusivamente pelo significado de verbos abstratos.",
        "Operar como interface sensório-motora da via dorsal, traduzindo códigos auditivos da fala em planos articulatórios.",
        "Processar traços visuais de faces familiares antes de projetá-los para o córtex orbitofrontal direito.",
        "Inibir a repetição verbal voluntária durante o sono REM para prevenir sonilóquio articulatório."
      ],
      correctIndex: 1,
      explanation: "Hickok e Poeppel (2007) identificaram a área Spt na junção temporoparietal esquerda como o nó crucial de tradução sensório-motora da via dorsal: ela mapeia representações fonológicas auditivas em códigos motores articulatórios (essencial para repetição, aquisição fonológica e alça fonológica da memória de trabalho), e sua lesão gera afasia de condução."
    },
    {
      id: "neu-teoria-memoria-emocao-e27",
      difficulty: "dificil",
      question: "Descrita classicamente por Jules Déjerine (1892) como uma das primeiras síndromes de desconexão da neurologia comportamental, a 'alexia pura' (alexia sem agrafia) — na qual o paciente escreve normalmente mas não consegue ler o que escreveu — decorre de lesão combinada em quais estruturas?",
      options: [
        "Córtex visual primário esquerdo (gerando hemianopsia direita) e esplênio do corpo caloso, bloqueando o acesso visual à linguagem esquerda.",
        "Área de Broca no giro frontal inferior esquerdo e núcleo caudado ipsilateral, gerando agramatismo motor puro.",
        "Polo temporal anterior esquerdo e hipocampo direito, destruindo todo o conhecimento ortográfico da escrita.",
        "Córtex somatossensorial parietal esquerdo e tálamo anterior bilateral, impedindo segurar a caneta."
      ],
      correctIndex: 0,
      explanation: "Na alexia sem agrafia (Déjerine, 1892; Geschwind, 1965), um infarto da artéria cerebral posterior esquerda lesiona o córtex visual esquerdo e o esplênio do corpo caloso: a informação visual entra apenas pelo córtex occipital direito intacto, mas não consegue cruzar o esplênio até o giro angular/VWFA esquerdo — preservando a escrita, mas impedindo a leitura."
    },
    {
      id: "neu-teoria-memoria-emocao-e28",
      difficulty: "dificil",
      question: "Estudos neuroendócrinos de Bruce McEwen e Robert Sapolsky demonstraram efeitos estruturais assimétricos do estresse crônico severo (excesso prolongado de glicocorticoides) sobre o hipocampo e a amígdala basolateral. Qual padrão neurobiológico foi identificado?",
      options: [
        "Hipertrofia dendrítica e aumento de neurogênese no hipocampo acompanhados de atrofia completa da amígdala.",
        "Ausência de qualquer alteração morfológica em ambas as estruturas, pois o cortisol não atravessa a barreira hematoencefálica.",
        "Retração dendrítica idêntica na amígdala e no hipocampo, levando à perda total da resposta emocional de medo.",
        "Retração dendrítica e menor neurogênese no hipocampo, contrastando com hipertrofia dendrítica e hiper-reatividade na amígdala."
      ],
      correctIndex: 3,
      explanation: "McEwen e Sapolsky mostraram que a exposição crônica a níveis elevados de cortisol promove remodelamento oposto: atrofia/retração dendrítica em neurônios piramidais CA3 e menor neurogênese no hipocampo (fragilizando memória contextual e o freio negativo sobre o eixo HPA), enquanto a amígdala basolateral sofre expansão dendrítica, amplificando ansiedade e vigilância a ameaças."
    },
    {
      id: "neu-teoria-memoria-emocao-e29",
      difficulty: "dificil",
      question: "Com base na 'Hipótese da Simulação Episódica Construtiva' (Daniel Schacter & Donna Rose Addis, 2007), por que pacientes com amnésia hipocampal severa (como K.C. e H.M.) apresentam não apenas lacunas no passado autobiográfico, mas também extrema dificuldade para imaginar cenas futuras ricas em detalhes?",
      options: [
        "Porque imaginar o futuro depende exclusivamente do córtex visual occipital primário lesionado na amnésia.",
        "Porque o sistema de memória episódica existe apenas para arquivar o passado sem relação com o planejamento futuro.",
        "Porque recordar o passado e simular o futuro recombinam elementos episódicos recrutando a mesma rede hipocampal-DMN.",
        "Porque pacientes amnésicos perdem toda a memória semântica lexical necessária para formular frases no tempo futuro."
      ],
      correctIndex: 2,
      explanation: "Schacter e Addis (2007) demonstraram que a natureza flexível e reconstrutiva da memória episódica tem valor adaptativo: a mesma rede cerebral central (hipocampo, córtex pré-frontal medial e posterior — Rede de Modo Padrão) permite extrair e recombinar detalhes de experiências passadas para simular cenários futuros inéditos."
    },
    {
      id: "neu-teoria-memoria-emocao-e30",
      difficulty: "dificil",
      question: "Na ciência cognitiva da memória (Henry Roediger & Jeffrey Karpicke, 2006), o 'efeito de testagem' (testing effect / prática de recuperação) demonstra que tentar evocar ativamente a informação estudada produz retenção de longo prazo muito superior à releitura repetida. Qual mecanismo explica esse benefício?",
      options: [
        "A releitura passiva sobrecarrega a amígdala e impede a formação de qualquer traço sináptico cortical.",
        "A recuperação ativa atua como modificador direto da memória, fortalecendo rotas de acesso, integrando pistas e reduzindo interferência.",
        "O teste gera benefício apenas quando o estudante já acerta 100% das perguntas sem qualquer esforço cognitivo.",
        "A prática de recuperação substitui a consolidação dependente do sono, tornando o repouso noturno irrelevante."
      ],
      correctIndex: 1,
      explanation: "Roediger e Karpicke (2006) provaram que evocar não é uma leitura neutra de um arquivo: a prática de recuperação com esforço desejável (Bjork) modifica e reconsolida o traço mnêmico, aprimora mediadores semânticos de busca e protege contra o esquecimento muito mais que a sensação ilusória de fluência da releitura."
    },
    {
      id: "neu-teoria-memoria-emocao-e31",
      difficulty: "dificil",
      question: "Nos estudos de neuroimagem com o paradigma Think/No-Think conduzidos por Michael Anderson e colaboradores, como o cérebro executa a supressão voluntária de memórias episódicas intrusivas?",
      options: [
        "O córtex pré-frontal lateral direito exerce controle inibitório top-down que reduz a ativação hipocampal, enfraquecendo a evocação.",
        "A amígdala bloqueia completamente o córtex pré-frontal, impedindo qualquer regulação voluntária das lembranças.",
        "O cerebelo assume o armazenamento da lembrança indesejada, convertendo-a instantaneamente em reflexo motor.",
        "O hipocampo aumenta sua taxa de disparo ao máximo até esgotar seus neurotransmissores e destruir a sinapse."
      ],
      correctIndex: 0,
      explanation: "Anderson et al. (2004; 2014) demonstraram que tentar impedir deliberadamente que uma lembrança associada venha à mente recruta o córtex pré-frontal dorsolateral/ventrolateral direito, que modula negativamente a atividade do hipocampo (e da amígdala em memórias afetivas), produzindo esquecimento induzido por supressão."
    },
    {
      id: "neu-teoria-memoria-emocao-e32",
      difficulty: "dificil",
      question: "Segundo as pesquisas clínicas de Armin Schnider sobre síndromes amnésticas, por que lesões hipocampais puras raramente produzem confabulação espontânea florida, enquanto lesões orbitofrontais/basais frontais (como na ruptura de aneurisma da artéria comunicante anterior ou Korsakoff avançado) frequentemente a desencadeiam?",
      options: [
        "Porque o paciente com lesão orbitofrontal mente propositalmente para manipular a equipe médica e ganhar alta.",
        "Porque o hipocampo intacto inventa histórias fictícias automaticamente sempre que o tálamo é preservado.",
        "Porque a confabulação espontânea decorre de falha do filtro de realidade orbitofrontal em suprimir memórias antigas irrelevantes ao presente.",
        "Porque a confabulação é um fenômeno exclusivamente afásico ligado à destruição isolada da área de Wernicke."
      ],
      correctIndex: 2,
      explanation: "Schnider (2003; 2008) demonstrou que a confabulação espontânea não é mera tentativa consciente de preencher lacunas de memória, mas uma falha no 'filtro de realidade' mediado pelo córtex orbitofrontal posterior medial e estruturas basais: o paciente não consegue distinguir memórias pertinentes ao momento atual de traços antigos sem relação com o presente."
    }
  ]);

  add("neu-teoria-psicofarmacologia", [
    {
      id: "neu-teoria-psicofarmacologia-e01",
      difficulty: "facil",
      question: "Na neuroanatomia funcional das vias monoaminérgicas descrita por Stephen Stahl (2021), quais núcleos do tronco encefálico constituem as principais fontes cerebrais de serotonina e de noradrenalina, respectivamente?",
      options: [
        "Substância negra pars compacta (serotonina) e núcleo basal de Meynert (noradrenalina).",
        "Núcleos da rafe (serotonina) e locus coeruleus na ponte (noradrenalina).",
        "Núcleo tuberomamilar hipotalâmico (serotonina) e núcleo accumbens (noradrenalina).",
        "Hipocampo posterior (serotonina) e córtex cerebelar lateral (noradrenalina)."
      ],
      correctIndex: 1,
      explanation: "Segundo Stahl (2021), os corpos celulares serotoninérgicos concentram-se nos núcleos da rafe ao longo da linha média do tronco encefálico, enquanto os neurônios noradrenérgicos centrais originam-se sobretudo no locus coeruleus pontino, projetando-se amplamente para o córtex, sistema límbico e cerebelo."
    },
    {
      id: "neu-teoria-psicofarmacologia-e02",
      difficulty: "facil",
      question: "Na farmacodinâmica sináptica, qual é a diferença estrutural e temporal fundamental entre um receptor ionotrópico e um receptor metabotrópico acoplado à proteína G?",
      options: [
        "Receptores ionotrópicos existem apenas no fígado; metabotrópicos existem exclusivamente na medula espinal.",
        "Receptores metabotrópicos abrem canais iônicos instantâneos; ionotrópicos ativam cascatas lentas de transcrição gênica.",
        "Ambos os receptores impedem a passagem de íons e servem somente para armazenar neurotransmissores vesiculares.",
        "Receptores ionotrópicos são canais iônicos de resposta rápida; metabotrópicos acionam proteína G e segundos mensageiros mais lentos."
      ],
      correctIndex: 3,
      explanation: "Receptores ionotrópicos (como GABA-A, AMPA e NMDA) formam poros diretos para íons e geram respostas em milissegundos. Receptores metabotrópicos acoplados à proteína G (como D2, 5-HT1A e alfa-2) disparam cascatas de segundos mensageiros (cAMP, cálcio) com modulação mais lenta e duradoura (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e03",
      difficulty: "facil",
      question: "Após a liberação de um neurotransmissor na fenda sináptica e sua ligação aos receptores pós-sinápticos, por quais mecanismos fisiológicos principais o sinal químico é encerrado?",
      options: [
        "Recaptação por transportadores pré-sinápticos, degradação enzimática (como MAO, COMT ou AChE) e difusão.",
        "Transformação imediata do neurotransmissor em mielina estrutural ao redor do axônio pós-sináptico.",
        "Evaporação direta da molécula através da barreira hematoencefálica para os capilares pulmonares.",
        "Destruição permanente do receptor pós-sináptico após cada único potencial de ação transmitido."
      ],
      correctIndex: 0,
      explanation: "O encerramento preciso da transmissão sináptica ocorre pela recaptação via transportadores de membrana (SERT, NET, DAT), inativação enzimática na fenda ou no terminal (acetilcolinesterase, COMT, MAO) e difusão/captação glial — processos que constituem os alvos centrais de inúmeros psicofármacos (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e04",
      difficulty: "facil",
      question: "Na etapa de distribuição farmacocinética dos psicofármacos, por que a barreira hematoencefálica (BHE) representa um fator determinante para a ação terapêutica central?",
      options: [
        "Porque ela amplifica automaticamente qualquer molécula polar hidrossolúvel em sua passagem ao córtex.",
        "Porque ela converte fármacos orais diretamente em neurotransmissores antes da absorção intestinal.",
        "Porque suas junções endoteliais restritivas exigem lipossolubilidade ou transporte específico para acesso ao SNC.",
        "Porque ela existe somente na infância, desaparecendo completamente no encéfalo adulto saudável."
      ],
      correctIndex: 2,
      explanation: "A barreira hematoencefálica protege o tecido nervoso por meio de células endoteliais fortemente unidas e pés astrocíticos. Para atuar no SNC, a maioria dos psicofármacos precisa de adequada lipossolubilidade (ou sistemas transportadores) que permita atravessar essa barreira seletiva (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e05",
      difficulty: "facil",
      question: "No espectro contínuo de ações farmacodinâmicas ilustrado por Stephen Stahl (2021), qual propriedade distingue um 'agonista inverso' de um 'antagonista neutro' em um receptor com atividade basal constitutiva?",
      options: [
        "O agonista inverso eleva a atividade do receptor ao dobro do nível gerado pelo agonista total endógeno.",
        "O antagonista bloqueia o sítio preservando a atividade basal; o agonista inverso reduz a atividade abaixo do nível basal.",
        "O agonista inverso não possui afinidade pelo receptor e atua somente destruindo o neurotransmissor na fenda.",
        "Ambos produzem exatamente o mesmo efeito fisiológico idêntico, diferenciando-se apenas pela via de administração."
      ],
      correctIndex: 1,
      explanation: "Stahl (2021) apresenta o espectro agonista: agonista pleno (ativação máxima) → agonista parcial (ativação intermediária) → antagonista (bloqueia outros ligantes mantendo a linha de base) → agonista inverso (estabiliza o receptor na conformação inativa, produzindo efeito oposto ao do agonista)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e06",
      difficulty: "facil",
      question: "Em farmacocinética clínica, após iniciar a administração regular de um psicofármaco em dose fixa diária, quantas meias-vidas de eliminação são geralmente necessárias para atingir o estado de equilíbrio estável (steady-state) no plasma?",
      options: [
        "Aproximadamente 4 a 5 meias-vidas, quando a taxa de entrada iguala a taxa de eliminação.",
        "Exatamente meia meia-vida, momento em que 100% dos receptores centrais ficam saturados.",
        "Pelo menos 30 a 40 meias-vidas, independentemente da via de excreção renal ou hepática.",
        "Apenas 1 meia-vida exata para antidepressivos e nenhuma meia-vida para estabilizadores de humor."
      ],
      correctIndex: 0,
      explanation: "Na cinética linear de primeira ordem, são necessárias cerca de 4 a 5 meias-vidas de eliminação para que as concentrações plasmáticas atinjam o estado de equilíbrio estável (steady-state) — e igualmente cerca de 4 a 5 meias-vidas após a suspensão para a eliminação quase completa do fármaco (Cordioli et al., 2015)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e07",
      difficulty: "facil",
      question: "Diversos psicofármacos de classes distintas (como mirtazapina, quetiapina, olanzapina e amitriptilina) apresentam alta afinidade antagonista por receptores histamínicos H1 centrais. Qual par de efeitos colaterais associa-se classicamente a esse bloqueio H1?",
      options: [
        "Insônia severa persistente e perda acelerada de apetite com redução acentuada do peso corporal.",
        "Rigidez extrapiramidal aguda e elevação isolada dos níveis séricos de prolactina hipofisária.",
        "Crise hipertensiva imediata após alimentos fermentados e hiperreflexia neuromuscular generalizada.",
        "Sedação/sonolência pronunciada e estímulo ao apetite associado a ganho de peso corporal."
      ],
      correctIndex: 3,
      explanation: "A histamina originada no núcleo tuberomamilar hipotalâmico promove vigília e regula saciedade. Por isso, o antagonismo de receptores H1 no SNC produz classicamente sonolência/sedação e favorece aumento do apetite e ganho ponderal, efeito frequentemente potencializado quando combinado a bloqueio 5-HT2C (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e08",
      difficulty: "facil",
      question: "Na farmacoterapia sintomática da Doença de Alzheimer leve a moderada, qual é o mecanismo de ação principal dos inibidores da acetilcolinesterase (como donepezila, rivastigmina e galantamina)?",
      options: [
        "Antagonizar receptores muscarínicos M1 corticais para conter a agitação motora noturna.",
        "Destruir diretamente as placas extracelulares de beta-amiloide e regenerar neurônios hipocampais.",
        "Inibir a enzima que degrada a acetilcolina na fenda sináptica, ampliando sua disponibilidade nas sinapses preservadas.",
        "Bloquear o transportador de serotonina (SERT) nos núcleos da rafe para elevar o tônus de vigília."
      ],
      correctIndex: 2,
      explanation: "Diante da degeneração dos neurônios colinérgicos do prosencéfalo basal (núcleo basal de Meynert) na Doença de Alzheimer, os inibidores da acetilcolinesterase retardam a degradação enzimática da acetilcolina, aumentando sua ação nos receptores remanescentes para oferecer benefício sintomático modesto (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e09",
      difficulty: "facil",
      question: "No modelo clássico das vias dopaminérgicas da esquizofrenia sistematizado por Stephen Stahl (2021), qual contraste relaciona a via mesolímbica e a via mesocortical aos grandes grupos sintomáticos?",
      options: [
        "Hiperatividade mesolímbica liga-se a sintomas positivos (delírios/alucinações); hipoatividade mesocortical, a sintomas negativos e cognitivos.",
        "Hipoatividade mesolímbica gera delírios floridos; hiperatividade mesocortical gera apatia e embotamento afetivo.",
        "Ambas as vias regulam exclusivamente a secreção de prolactina hipofisária e o equilíbrio postural cerebelar.",
        "A via mesolímbica atua apenas na depressão unipolar; a via mesocortical atua exclusivamente na ansiedade fóbica."
      ],
      correctIndex: 0,
      explanation: "Segundo o modelo clássico de Stahl (2021), o excesso de sinalização dopaminérgica na via mesolímbica (área tegmentar ventral → núcleo accumbens) relaciona-se a sintomas positivos e saliência aberrante, enquanto a hipofunção na via mesocortical pré-frontal contribui para sintomas negativos, afetivos e cognitivos."
    },
    {
      id: "neu-teoria-psicofarmacologia-e10",
      difficulty: "medio",
      question: "Qual função fisiológica exercem os autorreceptores pré-sinápticos (como os autorreceptores 5-HT1A somatodendríticos, alfa-2 adrenérgicos e D2 pré-sinápticos) na regulação da sinapse química?",
      options: [
        "Amplificam indefinidamente a exocitose vesicular até esgotar completamente o estoque pré-sináptico.",
        "Atuam como sensores de retroalimentação negativa ('freios'), reduzindo o disparo neuronal ou a liberação adicional.",
        "Convertem sinais elétricos diretamente em proteínas estruturais no núcleo do neurônio pós-sináptico.",
        "Impedem a entrada de qualquer psicofármaco no terminal nervoso ao bloquear canais de sódio rápidos."
      ],
      correctIndex: 1,
      explanation: "Autorreceptores pré-sinápticos monitoram a concentração do próprio neurotransmissor liberado pelo neurônio: ao serem estimulados, disparam feedback negativo inibindo a taxa de disparo (somatodendríticos) ou a exocitose adicional (terminais). Entender esses 'freios' explica a latência dos ISRS e o mecanismo da mirtazapina (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e11",
      difficulty: "medio",
      question: "Como a mirtazapina (antidepressivo atípico) aumenta a neurotransmissão de noradrenalina e serotonina sem inibir diretamente as bombas de recaptação SERT ou NET?",
      options: [
        "Por inibição irreversível das enzimas MAO-A e MAO-B nas mitocôndrias dos neurônios monoaminérgicos.",
        "Por agonismo direto potente dos receptores pós-sinápticos 5-HT2A, 5-HT2C e 5-HT3 no tronco encefálico.",
        "Por bloqueio seletivo dos transportadores de dopamina (DAT) associado a liberação vesicular maciça.",
        "Por antagonismo de autorreceptores e heterorreceptores alfa-2 pré-sinápticos, somado ao bloqueio 5-HT2A/2C/3 e H1."
      ],
      correctIndex: 3,
      explanation: "A mirtazapina 'corta os freios' pré-sinápticos ao antagonizar receptores alfa-2 em neurônios noradrenérgicos e serotoninérgicos, ampliando a liberação de NA e 5-HT. O antagonismo simultâneo de 5-HT2A, 5-HT2C e 5-HT3 reduz risco de disfunção sexual e náuseas, enquanto o bloqueio H1/5-HT2C gera sedação e ganho de peso (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e12",
      difficulty: "medio",
      question: "Stephen Stahl (2021) destaca a trazodona (antidepressivo da classe SARI) como exemplo clássico de psicofármaco multifuncional dependente da dose. Como varia seu perfil farmacodinâmico entre doses baixas e doses elevadas?",
      options: [
        "Em doses baixas predomina bloqueio 5-HT2A, H1 e alfa-1 (efeito hipnótico); doses mais altas somam inibição robusta do SERT (antidepressivo).",
        "Em doses baixas bloqueia quase 100% do SERT sem sedação; em doses altas perde a afinidade por transportadores de serotonina.",
        "Em doses baixas atua como psicoestimulante dopaminérgico; em doses altas atua exclusivamente como antipsicótico D2 típico.",
        "Mantém exatamente a mesma ocupação de receptores em qualquer dose, mudando apenas a meia-vida renal."
      ],
      correctIndex: 0,
      explanation: "Em doses baixas (ex.: 25–100 mg), a trazodona ocupa prioritariamente receptores de altíssima afinidade (5-HT2A, alfa-1 adrenérgicos e H1), promovendo sono sem ação antidepressiva plena; em doses mais elevadas (150–300+ mg), recruta bloqueio suficiente do transportador SERT para efeito antidepressivo completo (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e13",
      difficulty: "medio",
      question: "Entre os antidepressivos tricíclicos (ADT), qual fármaco destaca-se historicamente por sua potente inibição do transportador de serotonina (SERT) e elevada eficácia comprovada no Transtorno Obsessivo-Compulsivo (TOC)?",
      options: [
        "Nortriptilina, por possuir ação puramente dopaminérgica sem qualquer afinidade por receptores muscarínicos.",
        "Desipramina, por inibir seletivamente a recaptação de GABA e bloquear receptores glutamatérgicos AMPA.",
        "Clomipramina, que combina forte ação serotoninérgica (SERT) eficaz no TOC com os efeitos colaterais típicos dos ADT.",
        "Maprotilina, por atuar como agonista parcial seletivo de receptores D2 nas vias fronto-estriatais."
      ],
      correctIndex: 2,
      explanation: "Embora hoje os ISRS sejam primeira linha no TOC pela melhor tolerabilidade e segurança em superdosagem, a clomipramina (tricíclico fortemente serotoninérgico) foi o primeiro fármaco com eficácia robusta demonstrada no TOC e permanece opção relevante em quadros refratários sob manejo médico (Stahl, 2021; Cordioli et al., 2015)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e14",
      difficulty: "medio",
      question: "Dentro da classe dos antipsicóticos de primeira geração (típicos), como se contrastam classicamente os agentes de alta potência (ex.: haloperidol) e os de baixa potência (ex.: clorpromazina)?",
      options: [
        "Agentes de baixa potência não bloqueiam receptores D2 e causam apenas rigidez extrapiramidal intensa.",
        "Agentes de alta potência causam mais sintomas extrapiramidais (D2); os de baixa potência geram mais sedação (H1), hipotensão (alfa-1) e efeitos M1.",
        "Agentes de alta potência apresentam máxima eficácia clínica absoluta na esquizofrenia refratária superando a clozapina.",
        "Agentes de baixa potência têm dose em miligramas dez vezes menor que o haloperidol e são isentos de sedação."
      ],
      correctIndex: 1,
      explanation: "Em farmacologia, 'potência' refere-se à afinidade pelo receptor D2 (dose necessária em mg), e não à eficácia máxima. Típicos de alta potência (haloperidol) produzem maior taxa de sintomas extrapiramidais e hiperprolactinemia; típicos de baixa potência (clorpromazina) associam-se proporcionalmente a mais sedação H1, hipotensão ortostática alfa-1 e efeitos anticolinérgicos M1 (Cordioli et al., 2015)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e15",
      difficulty: "medio",
      question: "Qual mecanismo neurofisiológico principal explica a estabilização do humor pela lamotrigina, e qual precaução médica crítica orienta obrigatoriamente sua introdução?",
      options: [
        "Bloqueio de receptores D2 mesolímbicos, exigindo hemograma semanal obrigatório pelo risco de agranulocitose.",
        "Inibição da acetilcolinesterase central, exigindo restrição dietética rigorosa de alimentos ricos em tiramina.",
        "Potencialização direta de receptores GABA-A, exigindo dose máxima de ataque já no primeiro dia de tratamento.",
        "Bloqueio de canais de sódio voltagem-dependentes reduzindo liberação de glutamato, exigindo titulação lenta pelo risco de rash grave."
      ],
      correctIndex: 3,
      explanation: "A lamotrigina estabiliza membranas neuronais bloqueando canais de sódio dependentes de voltagem e atenuando a liberação excessiva de glutamato, com destaque clínico na depressão bipolar. Sua introdução exige escalonamento lento (especialmente quando associada ao valproato, que eleva seus níveis) para prevenir reações cutâneas graves como a síndrome de Stevens-Johnson (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e16",
      difficulty: "medio",
      question: "Qual propriedade farmacodinâmica diferencia hipnóticos não benzodiazepínicos ('drogas Z', como o zolpidem) dos benzodiazepínicos clássicos (como clonazepam ou diazepam) nos receptores GABA-A?",
      options: [
        "As drogas Z ligam-se preferencialmente a receptores GABA-A com subunidade alfa-1 (ligada ao sono), com menor ação miorrelaxante e ansiolítica ampla.",
        "As drogas Z atuam como antagonistas puros do GABA, bloqueando o influxo de cloreto para induzir sono fisiológico.",
        "As drogas Z não interagem com o sistema GABAérgico, atuando exclusivamente nos receptores de melatonina MT1 e MT2.",
        "As drogas Z são totalmente isentas de tolerância, dependência, sedação residual ou comportamentos complexos durante o sono."
      ],
      correctIndex: 0,
      explanation: "Enquanto benzodiazepínicos clássicos modulam indiscriminadamente subunidades alfa-1, alfa-2, alfa-3 e alfa-5 do receptor GABA-A (efeito sedativo, ansiolítico, miorrelaxante e anticonvulsivante), o zolpidem é relativamente seletivo para a subunidade alfa-1 (hipnótica). Contudo, ainda envolve risco de tolerância, abuso, quedas e parassonias (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e17",
      difficulty: "medio",
      question: "Por que a atomoxetina (inibidor seletivo do transportador de noradrenalina — NET) eleva tanto noradrenalina quanto dopamina no córtex pré-frontal no tratamento do TDAH, mas apresenta baixíssimo potencial de abuso?",
      options: [
        "Porque bloqueia intensamente transportadores DAT no núcleo accumbens sem alterar níveis pré-frontais.",
        "Porque atua apenas na periferia muscular, não cruzando a barreira hematoencefálica em doses habituais.",
        "Porque no córtex pré-frontal o DAT é escasso e o NET recapta dopamina; já no núcleo accumbens o DAT intacto impede picos de recompensa.",
        "Porque antagoniza receptores opioides e dopaminérgicos D2 simultaneamente em todo o estriado ventral."
      ],
      correctIndex: 2,
      explanation: "Stahl (2021) explica essa elegância neuroanatômica: no córtex pré-frontal há poucos transportadores DAT, de modo que o NET encarrega-se de recaptar tanto NA quanto DA; assim, inibir o NET eleva ambas no CPF (melhorando FE). No estriado/núcleo accumbens, o DAT é abundante e permanece livre, evitando aumentos abruptos de dopamina ligados ao abuso."
    },
    {
      id: "neu-teoria-psicofarmacologia-e18",
      difficulty: "medio",
      question: "Na farmacodinâmica da exposição crônica a psicofármacos, como se diferenciam os fenômenos adaptativos de 'up-regulation' (suprarregulação) e 'down-regulation' (infrarregulação) de receptores?",
      options: [
        "Ambos ocorrem em poucos segundos após uma única dose e desaparecem antes da absorção hepática.",
        "Bloqueio prolongado por antagonista tende a gerar up-regulation (mais receptores/sensibilidade); excesso crônico de agonista tende a gerar down-regulation.",
        "Excesso crônico de neurotransmissor sempre multiplica o número de receptores pós-sinápticos para amplificar o sinal.",
        "Up-regulation refere-se exclusivamente à indução do citocromo P450 no fígado, sem relação com sinapses neurais."
      ],
      correctIndex: 1,
      explanation: "O encéfalo adapta-se homeostaticamente à estimulação crônica: o bloqueio sustentado de receptores por um antagonista pode induzir up-regulation/hipersensibilidade (mecanismo implicado na discinesia tardia por antagonistas D2), enquanto a hiperestimulação contínua promove dessensibilização e down-regulation (internalização de receptores), fenômeno relevante na adaptação aos ISRS e tolerância (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e19",
      difficulty: "dificil",
      question: "No modelo neurofarmacológico de Stephen Stahl (2021), por que a adição de antagonismo 5-HT2A ao bloqueio D2 nos antipsicóticos atípicos (como risperidona ou olanzapina) reduz a incidência de sintomas extrapiramidais na via nigroestriatal?",
      options: [
        "Porque o bloqueio 5-HT2A destrói definitivamente os receptores D2 da via nigroestriatal, eliminando qualquer sinal motor.",
        "Porque a serotonina estimula fortemente a liberação de dopamina estriatal e bloquear 5-HT2A reduz ainda mais a dopamina motora.",
        "Porque o antagonismo 5-HT2A impede o fármaco de atravessar a barreira hematoencefálica até o estriado dorsal.",
        "Porque a serotonina via 5-HT2A freia a liberação nigroestriatal de dopamina; bloqueá-la libera dopamina local que compete com o bloqueio D2."
      ],
      correctIndex: 3,
      explanation: "Na via nigroestriatal, a serotonina atuando sobre heterorreceptores 5-HT2A inibe a liberação de dopamina ('freio serotoninérgico'). Ao antagonizar 5-HT2A, o antipsicótico atípico libera esse freio e eleva a liberação local de dopamina, que desloca parcialmente o fármaco dos receptores D2 estriatais — reduzindo SEP abaixo do limiar (~80% de ocupação) enquanto preserva eficácia antipsicótica mesolímbica (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e20",
      difficulty: "dificil",
      question: "Stephen Stahl (2021) compara a quetiapina a 'três fármacos diferentes conforme a dose'. Qual correspondência entre faixa de dose e perfil farmacológico predominante descreve corretamente esse fenômeno?",
      options: [
        "Doses baixas: bloqueio H1 (hipnótico); doses médias: inibição de NET via norquetiapina + 5-HT2A/1A (antidepressivo); doses altas: ocupação D2 (antipsicótico/antimaníaco).",
        "Doses baixas: bloqueio D2 máximo (antipsicótico); doses médias: antagonismo GABA-A; doses altas: apenas bloqueio H1 sedativo.",
        "Doses baixas: inibição irreversível de MAO-A; doses médias: agonismo pleno D2; doses altas: bloqueio exclusivo de canais de cálcio.",
        "A quetiapina possui exatamente o mesmo espectro de ação clínica em 25 mg e em 800 mg, diferindo apenas na duração do sono."
      ],
      correctIndex: 0,
      explanation: "Pela hierarquia de afinidades de ligação (Stahl, 2021), doses baixas de quetiapina (~50 mg) ocupam sobretudo H1 (sedação/sono); doses intermediárias (~300 mg) geram níveis suficientes de seu metabólito ativo norquetiapina (inibidor de NET, antagonista 5-HT2C e agonista parcial 5-HT1A) para eficácia na depressão bipolar; e doses elevadas (600–800 mg) atingem ocupação D2 antipsicótica e antimaníaca."
    },
    {
      id: "neu-teoria-psicofarmacologia-e21",
      difficulty: "dificil",
      question: "Embora metilfenidato e anfetaminas (como a dextroanfetamina derivada da lisdexanfetamina) sejam ambos psicoestimulantes para o TDAH, qual diferença farmacodinâmica fina separa suas ações no terminal pré-sináptico dopaminérgico (Stahl, 2021)?",
      options: [
        "O metilfenidato inibe apenas a enzima MAO-B; as anfetaminas atuam somente como agonistas pós-sinápticos diretos de D2.",
        "Ambos possuem mecanismo molecular rigorosamente idêntico, restringindo-se ao bloqueio competitivo externo do transportador DAT.",
        "O metilfenidato bloqueia DAT/NET dependendo do disparo fisiológico; anfetaminas também entram via DAT, deslocam DA vesicular (VMAT2) e revertem o DAT.",
        "As anfetaminas inibem somente o transportador NET no córtex frontal; o metilfenidato atua apenas em receptores GABA-A."
      ],
      correctIndex: 2,
      explanation: "Segundo Stahl (2021), o metilfenidato atua como bloqueador competitivo de DAT e NET (amplificando a dopamina liberada pelos disparos neurais). Já as anfetaminas são substratos competitivos que entram no terminal pelo DAT, interferem no transportador vesicular VMAT2 (liberando dopamina para o citosol) e promovem transporte reverso pelo DAT, aumentando ativamente o efluxo sináptico."
    },
    {
      id: "neu-teoria-psicofarmacologia-e22",
      difficulty: "dificil",
      question: "Como a neurofarmacologia contemporânea (Stahl, 2021; Duman) explica o efeito antidepressivo ultrarrápido (em horas) da cetamina/escetamina na depressão resistente ao tratamento?",
      options: [
        "Por bloqueio direto e imediato do transportador de serotonina SERT sem participação do sistema glutamatérgico.",
        "Por antagonismo de receptores NMDA em interneurônios GABAérgicos, gerando surto de glutamato sobre AMPA, ativação de mTOR/BDNF e sinaptogênese rápida.",
        "Por sedação intensa via modulação alostérica GABA-A idêntica aos benzodiazepínicos de longa meia-vida.",
        "Por bloqueio prolongado de receptores D2 mesolímbicos acompanhado de inibição enzimática irreversível da COMT."
      ],
      correctIndex: 1,
      explanation: "Diferentemente dos antidepressivos monoaminérgicos (que levam semanas para induzir plasticidade via BDNF), doses subanestésicas de cetamina/escetamina antagonizam preferencialmente receptores NMDA em interneurônios GABAérgicos tônico-ativos; essa desinibição dispara rápida liberação de glutamato sobre receptores AMPA, ativando BDNF, sinalização mTOR e rápida formação de espinhas dendríticas no córtex pré-frontal (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e23",
      difficulty: "dificil",
      question: "No modelo neurobiológico do córtex pré-frontal de Amy Arnsten e Stephen Stahl (2021), como a guanfacina (agonista seletivo alfa-2A não estimulante usado no TDAH) aprimora a eficiência das redes de memória operacional e atenção?",
      options: [
        "Ativa receptores alfa-2A pós-sinápticos nas espinhas dendríticas pré-frontais, fechando canais HCN e fortalecendo a razão sinal-ruído da rede.",
        "Induz liberação maciça de dopamina no estriado ventral semelhante às anfetaminas de liberação imediata.",
        "Bloqueia receptores muscarínicos M1 e histamínicos H1 para reduzir a frequência de disparos no hipocampo.",
        "Inibe irreversivelmente a enzima COMT pré-frontal, impedindo a degradação de serotonina na fenda sináptica."
      ],
      correctIndex: 0,
      explanation: "Arnsten e Stahl (2021) detalham que receptores alfa-2A pós-sinápticos localizam-se próximos a canais HCN nas espinhas dendríticas dos neurônios piramidais do CPFDL. Quando abertos pelo excesso de cAMP (ou déficit noradrenérgico), os canais HCN deixam escapar o sinal sináptico; a guanfacina ativa alfa-2A, reduz cAMP, fecha canais HCN e fortalece a conectividade pré-frontal."
    },
    {
      id: "neu-teoria-psicofarmacologia-e24",
      difficulty: "dificil",
      question: "Além do antagonismo 5-HT2A, qual mecanismo foi proposto por Shitij Kapur e Philip Seeman ('hipótese fast-off') para explicar por que antipsicóticos como clozapina e quetiapina raramente causam sintomas extrapiramidais ou hiperprolactinemia?",
      options: [
        "Ligação covalente irreversível aos receptores D2 que impede definitivamente a ação da dopamina endógena.",
        "Ausência absoluta de afinidade por receptores D2 em qualquer concentração cerebral atingível.",
        "Conversão metabólica espontânea desses fármacos em levodopa ao cruzar a barreira hematoencefálica.",
        "Dissociação rápida (fast-off) dos receptores D2, bloqueando o excesso mesolímbico mas permitindo picos fisiológicos de dopamina."
      ],
      correctIndex: 3,
      explanation: "Kapur e Seeman (2001) demonstraram que antipsicóticos de baixa afinidade/rápida dissociação (como quetiapina e clozapina) desprendem-se rapidamente do receptor D2, sendo facilmente deslocados por surtos fisiológicos endógenos de dopamina nas vias nigroestriatal e tuberoinfundibular — reduzindo SEP e elevação de prolactina."
    },
    {
      id: "neu-teoria-psicofarmacologia-e25",
      difficulty: "dificil",
      question: "Embora o carbonato de lítio seja um íon simples sem um receptor clássico único de membrana, quais alvos intracelulares de transdução de sinal fundamentam sua ação estabilizadora de humor e neuroprotetora segundo Stahl (2021)?",
      options: [
        "Bloqueio exclusivo da bomba de recaptação SERT e modulação alostérica positiva de canais GABA-A.",
        "Inibição direta da acetilcolinesterase sináptica e ativação irreversível de receptores nicotínicos corticais.",
        "Inibição da enzima inositol monofosfatase e da quinase GSK-3β, modulando segundos mensageiros e fatores como BDNF/Bcl-2.",
        "Destruição seletiva de vesículas dopaminérgicas pré-sinápticas na substância negra e na área tegmentar ventral."
      ],
      correctIndex: 2,
      explanation: "O lítio atua 'abaixo da membrana' em cascatas intracelulares: inibe a inositol monofosfatase (atenuando hiperatividade da via do fosfatidilinositol) e a glicogênio sintase quinase-3 beta (GSK-3β), promovendo regulação circadiana, neuroplasticidade e expressão de proteínas citoprotetoras como BDNF e Bcl-2 (Stahl, 2021)."
    },
    {
      id: "neu-teoria-psicofarmacologia-e26",
      difficulty: "dificil",
      question: "A vortioxetina é classificada por Stephen Stahl (2021) como um antidepressivo 'multimodal'. Qual combinação farmacodinâmica caracteriza sua ação e sustenta seu efeito observado sobre sintomas cognitivos da depressão?",
      options: [
        "Bloqueio isolado e exclusivo do transportador SERT idêntico ao escitalopram, sem afinidade por subtipos de receptores.",
        "Inibição do SERT combinada à modulação de receptores 5-HT (agonismo 5-HT1A, agonismo parcial 5-HT1B, antagonismo 5-HT3/5-HT7/5-HT1D).",
        "Inibição irreversível da MAO-A combinada a bloqueio potente de receptores muscarínicos M1 e histamínicos H1.",
        "Antagonismo exclusivo de receptores NMDA e D2 mesolímbicos sem qualquer interação com o sistema serotoninérgico."
      ],
      correctIndex: 1,
      explanation: "A vortioxetina alia inibição do SERT à modulação direta de cinco subtipos de receptores de serotonina (destacando-se agonismo 5-HT1A e antagonismo 5-HT3 e 5-HT7), o que desinibe indiretamente a liberação de glutamato, acetilcolina, noradrenalina e dopamina em circuitos pré-frontais e hipocampais, favorecendo velocidade de processamento e funções executivas na depressão (Stahl, 2021)."
    }
  ]);

  add("neu-problema-tdah", [
    {
      id: "neu-problema-tdah-e01",
      difficulty: "facil",
      question: "De acordo com o DSM-5-TR, qual é o número mínimo de sintomas persistentes (por pelo menos 6 meses) em desatenção e/ou hiperatividade-impulsividade exigido para diagnosticar TDAH em crianças/adolescentes até 16 anos e em adolescentes a partir de 17 anos e adultos, respectivamente?",
      options: [
        "Pelo menos 9 sintomas em crianças e pelo menos 8 sintomas em adultos em ambos os domínios.",
        "Pelo menos 3 sintomas em crianças e pelo menos 2 sintomas em adultos por no mínimo trinta dias.",
        "Pelo menos 6 sintomas até os 16 anos e pelo menos 5 sintomas a partir dos 17 anos e em adultos.",
        "Exatamente 6 sintomas obrigatórios na infância e abolição completa do limiar mínimo após os 18 anos."
      ],
      correctIndex: 2,
      explanation: "O DSM-5/DSM-5-TR ajustou o limiar diagnóstico para refletir a evolução desenvolvimental do TDAH: exige 6 ou mais sintomas em crianças/adolescentes até 16 anos e 5 ou mais sintomas em pessoas com 17 anos ou mais, persistindo por ao menos 6 meses e gerando prejuízo funcional claro em dois ou mais contextos."
    },
    {
      id: "neu-problema-tdah-e02",
      difficulty: "facil",
      question: "Ao acompanhar a trajetória longitudinal do TDAH da infância para a vida adulta, como costuma transformar-se a apresentação dos sintomas de hiperatividade?",
      options: [
        "A agitação motora grosseira (correr, subir em móveis) tende a diminuir, dando lugar à inquietação interna e impaciência.",
        "A hiperatividade motora física intensifica-se progressivamente até a terceira idade, enquanto a desatenção desaparece.",
        "Todos os sintomas de TDAH sofrem remissão espontânea e definitiva imediatamente ao término da puberdade.",
        "A hiperatividade transforma-se obrigatoriamente em alucinações visuais e perda da memória semântica remota."
      ],
      correctIndex: 0,
      explanation: "Estudos longitudinais (Barkley; Faraone et al., 2021) mostram que a hiperatividade física exuberante da infância frequentemente se atenua na adolescência e vida adulta, internalizando-se como sensação de 'motor ligado', inquietação subjetiva, dificuldade para relaxar e impulsividade verbal ou decisória, enquanto sintomas desatentos e executivos persistem."
    },
    {
      id: "neu-problema-tdah-e03",
      difficulty: "facil",
      question: "Um paciente chega ao consultório trazendo uma ressonância magnética craniana normal e um eletroencefalograma (EEG) sem alterações, perguntando se esses exames descartam TDAH. Qual orientação científica o neuropsicólogo deve fornecer?",
      options: [
        "Confirmar que ressonância e EEG normais descartam definitivamente o TDAH, pois toda pessoa com TDAH tem lesão visível.",
        "Solicitar imediatamente uma tomografia por emissão de pósitrons (PET) como único biomarcador definitivo do quadro.",
        "Informar que apenas o qEEG comercial substitui a entrevista clínica e define sozinho a presença do transtorno.",
        "Esclarecer que exames de neuroimagem ou EEG não diagnosticam nem descartam TDAH, cujo diagnóstico é clínico-longitudinal."
      ],
      correctIndex: 3,
      explanation: "O Consenso Internacional da World Federation of ADHD (Faraone et al., 2021) reafirma que diferenças cerebrais no TDAH são estatísticas em médias de grupos, sem sensibilidade nem especificidade individual. Portanto, neuroimagem estrutural/funcional e EEG não servem para diagnosticar ou excluir TDAH na clínica."
    },
    {
      id: "neu-problema-tdah-e04",
      difficulty: "facil",
      question: "Na prática clínica com crianças, adolescentes e adultos com TDAH, a presença de comorbidades é regra frequente e não exceção. Qual conjunto reúne comorbidades classicamente associadas ao TDAH?",
      options: [
        "Doença de Alzheimer precoce, afasia de condução vascular e síndrome de Klüver-Bucy bilateral.",
        "Transtorno de Oposição Desafiante, transtornos específicos de aprendizagem (dislexia), TEA, ansiedade e depressão.",
        "Esclerose lateral amiotrófica, heminegligência espacial esquerda e síndrome de Bálint parieto-occipital.",
        "Doença de Huntington juvenil, prosopagnosia congênita isolada e alexia pura sem agrafia."
      ],
      correctIndex: 1,
      explanation: "Mais de metade das pessoas com TDAH apresenta ao menos uma condição comórbida ao longo da vida (DSM-5-TR; Faraone et al., 2021), incluindo TOD, transtornos específicos de aprendizagem (leitura/escrita/matemática), TEA, transtornos de ansiedade, depressão e risco elevado para transtornos por uso de substâncias."
    },
    {
      id: "neu-problema-tdah-e05",
      difficulty: "facil",
      question: "Nas diretrizes internacionais para o manejo do TDAH em crianças (sobretudo pré-escolares e escolares iniciais), qual intervenção psicossocial destaca-se como pilar estruturante envolvendo a família?",
      options: [
        "Isolamento escolar prolongado até a adolescência para evitar qualquer exigência de convivência com pares.",
        "Punir severamente cada esquecimento doméstico com longos sermões verbais para treinar memória prospectiva.",
        "Aplicar exclusivamente sessões de relaxamento passivo na criança sem orientar pais ou professores.",
        "Treino parental comportamental focado em rotinas previsíveis, comandos objetivos e reforço positivo imediato."
      ],
      correctIndex: 3,
      explanation: "O treino comportamental de pais (parent training — Barkley; diretrizes da AAP e NICE) é intervenção de primeira linha em crianças pequenas e componente crucial em escolares: capacita cuidadores a fornecer estrutura externa, comandos claros e consequências consistentes e imediatas no ambiente natural."
    },
    {
      id: "neu-problema-tdah-e06",
      difficulty: "facil",
      question: "Qual conjunto de adaptações pedagógicas em sala de aula ou no ensino superior possui melhor respaldo neuropsicológico para estudantes com TDAH?",
      options: [
        "Eliminar todas as avaliações formais e reduzir permanentemente o nível conceitual do conteúdo ensinado.",
        "Posicionar o aluno próximo à janela ou porta para estimular atenção dividida e aplicar provas sem pausas.",
        "Reduzir distratores ambientais, fracionar instruções por escrito, oferecer tempo adicional e prever pausas breves.",
        "Exigir que o estudante memorize instruções longas exclusivamente de forma oral sem permitir anotações."
      ],
      correctIndex: 2,
      explanation: "Adaptações eficazes no TDAH não nivelam o conteúdo por baixo, mas removem barreiras executivas desnecessárias: instruções curtas e visuais compensam a memória de trabalho, assento com menos distratores protege a atenção seletiva, e tempo adicional/pausas mitigam a fadiga de vigilância e a variabilidade do tempo de reação."
    },
    {
      id: "neu-problema-tdah-e07",
      difficulty: "facil",
      question: "Qual é a relação clínica e neuropsicológica bem documentada entre TDAH e padrões de sono (como dificuldade de iniciar o sono e atraso de fase circadiana)?",
      options: [
        "Problemas de sono são altamente frequentes no TDAH e a privação de sono agrava diretamente desatenção e impulsividade.",
        "Pessoas com TDAH dormem sempre de forma mais profunda e regular do que a média populacional sem queixas.",
        "A restrição proposital de sono melhora o controle inibitório pré-frontal ao reduzir a agitação motora diurna.",
        "Alterações do sono no TDAH ocorrem exclusivamente devido ao uso de medicações, nunca ocorrendo em não medicados."
      ],
      correctIndex: 0,
      explanation: "Distúrbios do sono — especialmente insônia inicial e atraso de fase circadiana — são altamente prevalentes no TDAH mesmo sem medicação (Bijlenga et al.; Faraone et al., 2021). Como o sono inadequado degrada rapidamente o córtex pré-frontal, avaliar e tratar o sono é etapa indispensável."
    },
    {
      id: "neu-problema-tdah-e08",
      difficulty: "facil",
      question: "À luz da genética comportamental e do Consenso Internacional sobre TDAH (Faraone et al., 2021), qual afirmação descreve corretamente a etiologia do transtorno?",
      options: [
        "O TDAH é causado primariamente por consumo excessivo de açúcar refinado e falta de disciplina familiar.",
        "Apresenta etiologia multifatorial com alta herdabilidade (~70%–80%), interagindo com fatores ambientais que modulam o prejuízo.",
        "Decorre de uma única mutação genética simples (monogênica) detectável por exame de sangue rotineiro.",
        "Surge unicamente após exposição precoce a telas digitais, inexistindo evidências clínicas antes do século XXI."
      ],
      correctIndex: 1,
      explanation: "Estudos com gêmeos e genômica (Faraone et al., 2021) demonstram que o TDAH é altamente herdável (~70–80%) e poligênico (múltiplas variantes de pequeno efeito), interagindo com fatores pré/perinatais e ambientais. Estilo parental não causa TDAH, embora o suporte ambiental module fortemente a gravidade e a funcionalidade."
    },
    {
      id: "neu-problema-tdah-e09",
      difficulty: "facil",
      question: "Na investigação de suspeita de TDAH, qual é o uso tecnicamente correto de escalas comportamentais padronizadas multi-informantes (como SNAP-IV, Conners ou ASRS-18)?",
      options: [
        "Concluir o diagnóstico automaticamente assim que o escore ultrapassa o ponto de corte, dispensando entrevista clínica.",
        "Utilizar apenas o relato de um único ambiente para evitar divergências entre a percepção de pais e professores.",
        "Rastrear frequência/gravidade de sintomas em diferentes contextos e monitorar evolução, integrando-as à avaliação clínica.",
        "Substituir integralmente a investigação de comorbidades médicas, sono, ansiedade e história desenvolvimental."
      ],
      correctIndex: 2,
      explanation: "Escalas padronizadas (multi-informantes na infância e autorrelato + colateral na vida adulta) são valiosas para sistematizar sintomas e acompanhar resposta ao tratamento, mas possuem alta taxa de falsos positivos se usadas isoladamente — pois outras condições elevam os mesmos itens."
    },
    {
      id: "neu-problema-tdah-e10",
      difficulty: "medio",
      question: "No modelo teórico de Russell Barkley (1997; 2012), o construto central da 'inibição comportamental' — considerada o déficit primário do TDAH — desdobra-se em quais três processos inter-relacionados?",
      options: [
        "Memória semântica remota, velocidade de leitura oral e discriminação visual de cores primárias.",
        "Atenção dividida auditiva, reconhecimento facial de emoções e aprendizagem procedural cerebelar.",
        "Planejamento financeiro de longo prazo, empatia cognitiva complexa e fluência ortográfica escrita.",
        "Frear resposta prepotente inicial, interromper resposta já em curso e controlar interferências durante a pausa."
      ],
      correctIndex: 3,
      explanation: "Barkley (1997; 2012) decompõe a inibição comportamental em três subfunções: (1) inibir a resposta inicial prepotente a um evento; (2) parar uma resposta em andamento para reavaliar seu curso; e (3) proteger esse intervalo de atraso contra estímulos distratores (controle de interferência)."
    },
    {
      id: "neu-problema-tdah-e11",
      difficulty: "medio",
      question: "Ainda no modelo neuropsicológico de Russell Barkley (1997; 2012), quais quatro funções executivas dependem da pausa gerada pela inibição comportamental para conduzir a autorregulação voltada ao futuro?",
      options: [
        "Gnosia tátil, praxia construtiva, linguagem articulatória periférica e consolidação hipocampal de fatos.",
        "Memória de trabalho não verbal, internalização da fala (verbal), autorregulação afetivo-motivacional e reconstituição.",
        "Atenção exógena reflexa, condicionamento clássico motor, priming perceptual e memória icônica visual.",
        "Velocidade psicomotora fina, inteligência cristalizada escolar, percepção musical e orientação geográfica."
      ],
      correctIndex: 1,
      explanation: "Na arquitetura de Barkley, sobre a inibição comportamental apoiam-se quatro FE: memória de trabalho não verbal (senso de tempo e imagens mentais), memória de trabalho verbal (fala internalizada e autorregras), autorregulação do afeto/motivação/alerta e reconstituição (análise e síntese flexível de novas sequências comportamentais)."
    },
    {
      id: "neu-problema-tdah-e12",
      difficulty: "medio",
      question: "Na análise de processos de um Teste de Desempenho Contínuo (CPT) aplicado na avaliação neuropsicológica de um paciente com suspeita de TDAH, qual distinção interpretativa separa 'erros de omissão' de 'erros de comissão'?",
      options: [
        "Erros de omissão (deixar de responder ao alvo) sugerem lapsos de vigilância/desatenção; erros de comissão (responder a não-alvos) sugerem impulsividade.",
        "Erros de omissão refletem hiperatividade motora excessiva; erros de comissão refletem lentificação visual periférica.",
        "Ambos os tipos de erro indicam exclusivamente perda da memória semântica de letras do alfabeto.",
        "Erros de comissão descartam o diagnóstico de TDAH, ocorrendo somente em quadros de depressão grave."
      ],
      correctIndex: 0,
      explanation: "Nos paradigmas CPT (como Conners CPT), erros de omissão ocorrem quando o examinando não responde a um estímulo-alvo (associados a desatenção e falhas de atenção sustentada), enquanto erros de comissão ocorrem ao responder impulsivamente diante de estímulos não-alvo (associados a déficit de controle inibitório motor)."
    },
    {
      id: "neu-problema-tdah-e13",
      difficulty: "medio",
      question: "Um programador com TDAH passa seis horas seguidas absorvido em um projeto desafiador sem perceber que esqueceu de almoçar e perdeu duas reuniões agendadas. Como a neuropsicologia compreende esse episódio de 'hiperfoco'?",
      options: [
        "Como prova definitiva de que suas funções executivas de autorregulação temporal estão plenamente preservadas.",
        "Como um estado voluntário sob controle consciente total que garante produtividade equilibrada sem custos.",
        "Como manifestação da desregulação atencional: alta saliência/dopamina gera absorção intensa com falha no desengajamento flexível.",
        "Como episódio dissociativo amnéstico idêntico à amnésia retrógrada temporal medial do paciente H.M."
      ],
      correctIndex: 2,
      explanation: "O hiperfoco no TDAH (Hupfeld, Abagis & Shah, 2019; Barkley) não contradiz o transtorno: reflete dificuldade de modular e redirecionar a atenção conforme prioridades externas. Estímulos altamente salientes ou recompensadores recrutam fortemente o sistema dopaminérgico, mas prejudicam o monitoramento do tempo e a flexibilidade de troca."
    },
    {
      id: "neu-problema-tdah-e14",
      difficulty: "medio",
      question: "Ao expandir seu clássico modelo de dupla via para um 'Modelo de Tripla Via' do TDAH, Edmund Sonuga-Barke et al. (2010) acrescentaram qual terceiro domínio neurocognitivo parcialmente dissociável da inibição executiva e da aversão ao atraso?",
      options: [
        "Agnosia visual ventral para reconhecimento de objetos familiares e rostos no cotidiano.",
        "Déficit primário de compreensão semântica lexical associado à atrofia do polo temporal anterior.",
        "Perda completa da memória procedural motora para habilidades esportivas e instrumentais.",
        "Déficits de processamento temporal (discriminação de durações e sincronização motora), ligados a circuitos fronto-cerebelares."
      ],
      correctIndex: 3,
      explanation: "Sonuga-Barke, Bitsakou e Thompson (2010) demonstraram que déficits em controle inibitório (fronto-estriatal dorsal), aversão ao atraso (recompensa mesolímbica) e processamento temporal/timing (fronto-cerebelar) podem se dissociar em subgrupos de pacientes com TDAH, reforçando a heterogeneidade neuropsicológica do quadro."
    },
    {
      id: "neu-problema-tdah-e15",
      difficulty: "medio",
      question: "Protocolos de Terapia Cognitivo-Comportamental (TCC) baseados em evidências para adultos com TDAH (como os de Steven Safren e Mary Solanto) estruturam-se em torno de quais componentes principais?",
      options: [
        "Treino de organização/planejamento externo (agenda e listas), manejo de distratores, enfrentamento da procrastinação e reestruturação cognitiva.",
        "Associação livre não diretiva de longa duração sem metas concretas ou uso de ferramentas externas de organização.",
        "Exposição prolongada ao tédio extremo sem relógios para obrigar o cérebro a desenvolver noção interna do tempo.",
        "Substituição compulsória da farmacoterapia prescrita por jogos digitais diários de memória de trabalho."
      ],
      correctIndex: 0,
      explanation: "Os protocolos de Safren et al. e Solanto et al. combinam compensação executiva prática (uso consistente de um sistema único de calendário e tarefas, priorização, controle ambiental de distratores, quebra de tarefas) com reestruturação de pensamentos desadaptativos de evitação, autocrítica e perfeccionismo paralisante."
    },
    {
      id: "neu-problema-tdah-e16",
      difficulty: "medio",
      question: "O que indicam grandes ensaios clínicos (como o estudo MTA — Multimodal Treatment Study of Children with ADHD) e diretrizes internacionais atuais sobre a abordagem multimodal no TDAH?",
      options: [
        "Que intervenções psicossociais anulam o efeito dos medicamentos e jamais devem ser oferecidas em conjunto.",
        "Que a medicação isolada ensina automaticamente organização, habilidades sociais e rotinas de estudo.",
        "Que o manejo médico reduz fortemente sintomas nucleares, enquanto intervenções comportamentais/cognitivas ampliam ganhos funcionais e familiares.",
        "Que o tratamento deve restringir-se apenas à infância, pois adultos não respondem a intervenções multimodais."
      ],
      correctIndex: 2,
      explanation: "O estudo MTA e revisões subsequentes (Faraone et al., 2021) evidenciaram que a farmacoterapia bem monitorada tem maior tamanho de efeito sobre sintomas nucleares de desatenção/hiperatividade, enquanto a abordagem combinada (com treino parental, TCC executiva e adaptações escolares) oferece maiores benefícios em funcionalidade, clima familiar, habilidades sociais e comorbidades."
    },
    {
      id: "neu-problema-tdah-e17",
      difficulty: "medio",
      question: "Pesquisas epidemiológicas longitudinais (Russell Barkley; Faraone et al., 2021) alertam que o TDAH não reconhecido e não tratado na adolescência e vida adulta associa-se a elevados riscos funcionais concretos. Qual conjunto ilustra tais riscos?",
      options: [
        "Risco aumentado exclusivamente de miopia ocular periférica e fadiga muscular localizada nos braços.",
        "Maior incidência de acidentes de trânsito, lesões não intencionais, descontrole financeiro, abandono escolar e abuso de substâncias.",
        "Evolução inevitável para quadros de esquizofrenia paranoide ou doença de Alzheimer antes dos 40 anos.",
        "Ausência de impactos objetivos fora do boletim escolar infantil, restringindo-se a incômodo subjetivo leve."
      ],
      correctIndex: 1,
      explanation: "Faraone et al. (2021) e Barkley documentam que o TDAH não tratado é um problema relevante de saúde pública: desatenção, impulsividade e desconto temporal elevam significativamente taxas de acidentes automobilísticos, lesões acidentais, instabilidade laboral/financeira, problemas relacionais e transtornos por uso de substâncias — riscos reduzidos com tratamento adequado."
    },
    {
      id: "neu-problema-tdah-e18",
      difficulty: "medio",
      question: "Desde o DSM-5/DSM-5-TR, o diagnóstico simultâneo de TDAH e Transtorno do Espectro Autista (TEA) passou a ser formalmente permitido. Na avaliação diferencial e de comorbidade entre ambos, qual distinção clínica é central?",
      options: [
        "No TDAH há sempre atraso severo de linguagem estrutural; no TEA a comunicação pragmática é sempre típica.",
        "A presença de hiperfoco em um tema de interesse descarta automaticamente o TDAH e confirma isoladamente o TEA.",
        "Ambos compartilham exatamente os mesmos critérios diagnósticos, diferenciando-se apenas pelo QI global.",
        "No TEA há prejuízos primários na reciprocidade socioemocional e padrões restritos/sensoriais; no TDAH puro, falhas sociais ligam-se mais a impulsividade e desatenção."
      ],
      correctIndex: 3,
      explanation: "TDAH e TEA coocorrem com alta frequência e compartilham vulnerabilidades executivas. Entretanto, distinguem-se qualitativamente: dificuldades sociais no TDAH puro decorrem mais de interromper falas, perder pistas por distração ou reatividade emocional, enquanto no TEA há alterações nucleares na reciprocidade sociocomunicativa, interesses restritos e rigidez/perfil sensorial."
    },
    {
      id: "neu-problema-tdah-e19",
      difficulty: "dificil",
      question: "No influente estudo longitudinal de neuroimagem estrutural de Philip Shaw et al. (2007, PNAS) acompanhando centenas de crianças com e sem TDAH, qual achado caracterizou a trajetória de maturação da espessura cortical no transtorno?",
      options: [
        "Degeneração progressiva irreversível do córtex occipital associada à perda completa do corpo caloso.",
        "Espessamento cortical patológico permanente que jamais passa por poda sináptica na adolescência.",
        "Sequência maturacional típica, porém com atraso médio de cerca de 2 a 3 anos no pico de espessura em áreas pré-frontais e temporais.",
        "Ausência total de diferenças maturacionais no córtex pré-frontal, com atraso restrito exclusivamente ao tronco cerebral."
      ],
      correctIndex: 2,
      explanation: "Shaw et al. (2007) demonstraram que crianças com TDAH seguem a mesma ordem típica de maturação cortical, porém atingem o pico de espessura cortical cerca de 2 a 3 anos mais tarde sobretudo no córtex pré-frontal lateral (controlador executivo e atencional), enquanto o córtex motor primário atingiu o pico até ligeiramente mais cedo."
    },
    {
      id: "neu-problema-tdah-e20",
      difficulty: "dificil",
      question: "Revisões neuropsicológicas robustas (Joel Nigg; Erik Willcutt et al., 2005; Damien Fair et al.) sobre o desempenho cognitivo no TDAH convergiram para qual conclusão crítica sobre a relação entre TDAH e testes de funções executivas?",
      options: [
        "Há marcante heterogeneidade cognitiva: déficits executivos em testes ocorrem em subgrupo expressivo (~30%–50%), mas não são necessários nem suficientes.",
        "Cerca de 99% dos pacientes com TDAH falham simultaneamente no WCST, no Stroop e na Torre de Londres.",
        "Os déficits executivos observados no TDAH são artefato exclusivo de baixo QI e desaparecem quando se controla a inteligência.",
        "Testes neuropsicológicos executivos substituíram integralmente os critérios do DSM-5-TR por apresentarem sensibilidade absoluta."
      ],
      correctIndex: 0,
      explanation: "Willcutt et al. (2005) e Nigg (2005) mostraram que, embora o grupo TDAH apresente médias significativamente inferiores em inibição, vigilância, memória operacional e planejamento, apenas uma parcela (cerca de um terço a metade) exibe déficit clinicamente severo nos testes formais — sustentando a natureza neuropsicologicamente heterogênea e multicausal do TDAH."
    },
    {
      id: "neu-problema-tdah-e21",
      difficulty: "dificil",
      question: "Metanálises de neuroimagem funcional usando tarefas de antecipação de ganho monetário (Monetary Incentive Delay Task — Plichta & Scheres, 2014) identificaram qual assinatura neural replicada no sistema de recompensa de adolescentes e adultos com TDAH?",
      options: [
        "Hiperativação extrema e sustentada do hipocampo anterior durante qualquer espera prolongada.",
        "Ausência total de resposta neural no momento do recebimento imediato de uma recompensa concreta.",
        "Desativação completa do córtex visual primário sempre que valores monetários aparecem na tela.",
        "Hipoativação do estriado ventral (núcleo accumbens) durante a antecipação de recompensas futuras."
      ],
      correctIndex: 3,
      explanation: "Plichta e Scheres (2014) replicaram em metanálise a hiporresponsividade do estriado ventral (núcleo accumbens) na fase de antecipação de recompensas no TDAH. Essa sinalização antecipatória enfraquecida fornece correlato neurobiológico direto para a aversão ao atraso (Sonuga-Barke) e a dificuldade de mobilizar esforço por reforçadores distantes."
    },
    {
      id: "neu-problema-tdah-e22",
      difficulty: "dificil",
      question: "Segundo o modelo neuroquímico das redes pré-frontais de Amy Arnsten (2009), como a desregulação catecolaminérgica compromete a microcircuitaria do córtex pré-frontal dorsolateral no TDAH?",
      options: [
        "O excesso crônico de acetilcolina pré-frontal bloqueia permanentemente a memória semântica de longo prazo.",
        "Sinalização insuficiente de noradrenalina (receptores alfa-2A) e dopamina (receptores D1) reduz a razão sinal-ruído da rede executiva.",
        "A ausência completa de GABA no tronco encefálico impede a transmissão de sinais visuais ao lobo parietal.",
        "Altas concentrações basais de dopamina pré-frontal estabilizam excessivamente a atenção, gerando rigidez absoluta."
      ],
      correctIndex: 1,
      explanation: "Arnsten (2009) demonstrou que o CPFDL depende de níveis finamente calibrados de NA (via receptores alfa-2A, que fortalecem o sinal relevante) e DA (via receptores D1, que reduzem o ruído de representações irrelevantes). No TDAH, a modulação subótima degrada essa relação sinal-ruído, gerando distratibilidade e fragilidade da memória operacional."
    },
    {
      id: "neu-problema-tdah-e23",
      difficulty: "dificil",
      question: "No diagnóstico diferencial clínico entre TDAH e Transtorno Afetivo Bipolar (TAB) diante de queixas de agitação, impulsividade, fala acelerada e distratibilidade, qual conjunto de critérios oferece maior precisão discriminativa?",
      options: [
        "Presença isolada de irritabilidade e mau desempenho escolar, que ocorrem exclusivamente no TAB.",
        "Resposta rápida a um teste computadorizado de atenção, capaz de distinguir sozinho TAB de TDAH.",
        "Curso crônico/contínuo desde a infância no TDAH vs. curso episódico demarcado com grandiosidade e redução real da necessidade de sono no TAB.",
        "Idade do paciente na consulta, pois o TDAH só existe na infância e o TAB só se manifesta após os 40 anos."
      ],
      correctIndex: 2,
      explanation: "Sintomas transversais como distratibilidade, verborragia e impulsividade sobrepõem-se nos dois quadros (que também podem coocorrer). A diferenciação apóia-se no curso longitudinal e sintomas específicos: o TDAH é traço crônico contínuo desde <12 anos, enquanto o TAB cursa em episódios distintos da linha de base com euforia/grandiosidade e redução genuína da necessidade de sono (sem cansaço)."
    },
    {
      id: "neu-problema-tdah-e24",
      difficulty: "dificil",
      question: "Estudos neuropsicológicos sobre avaliação de TDAH em jovens adultos e universitários (Julie Suhr; Allyson Harrison) enfatizam a inclusão de testes de validade de desempenho (PVTs) e escalas de validade de sintomas (SVTs). Qual é a justificativa técnica dessa recomendação?",
      options: [
        "Detectar esforço subótimo, exagero ou inconsistência de relato (por ganhos secundários ou viés), evitando falsos positivos sem deslegitimar queixas reais.",
        "Provar que a maioria dos universitários que procuram avaliação neuropsicológica está deliberadamente mentindo.",
        "Substituir integralmente a anamnese desenvolvimental e os relatos de familiares por um único índice estatístico.",
        "Aumentar artificialmente a duração da bateria avaliativa para induzir fadiga severa no examinando."
      ],
      correctIndex: 0,
      explanation: "Suhr et al. e diretrizes contemporâneas de neuropsicologia clínica destacam que, em avaliações de adultos (especialmente em contextos acadêmicos ou de acesso a acomodações/estimulantes), o engajamento inconsistente ou o efeito nocebo/autodiagnóstico distorcem escores. PVTs e SVTs garantem interpretabilidade válida dos dados cognitivos."
    },
    {
      id: "neu-problema-tdah-e25",
      difficulty: "dificil",
      question: "Um mestrando com TDAH sabe exatamente como redigir seu artigo e deseja muito concluí-lo, mas relata ficar 'paralisado' olhando para a tela em branco por horas até a véspera do prazo. Qual formulação neuropsicológica e estratégia de manejo melhor endereçam essa 'paralisia de iniciação'?",
      options: [
        "Trata-se de falta de capacidade intelectual ou preguiça moral, manejável apenas por autocrítica rigorosa.",
        "Indica perda da memória semântica acadêmica, exigindo suspender a escrita para treinar vocabulário isolado.",
        "Deve-se aguardar o pico de ansiedade da madrugada final, pois estresse extremo otimiza o córtex pré-frontal.",
        "Reflete alto custo subjetivo de ativação diante de tarefa aberta e reforço distante; recomenda-se micro-início (2–5 min), decomposição concreta e ancoragem externa ('body doubling')."
      ],
      correctIndex: 3,
      explanation: "A paralisia de iniciação no TDAH combina sobrecarga da memória operacional diante de metas amplas/mal definidas, aversão ao atraso (recompensa distante) e evitação emocional. Reduzir drasticamente a fricção de partida (microtarefa ridiculamente pequena de 2–5 minutos, critérios concretos visíveis e presença estruturante de outra pessoa/'body doubling') facilita a transição para a ação."
    },
    {
      id: "neu-problema-tdah-e26",
      difficulty: "dificil",
      question: "Ensaios clínicos e revisões neuropsicológicas (como Matthew Pontifex et al. e metanálises sobre atividade física no TDAH) investigaram o efeito do exercício físico aeróbico moderado a vigoroso em pessoas com TDAH. Qual resultado baseado em evidências tem sido consistentemente reportado?",
      options: [
        "Piora imediata da atenção sustentada e aumento acentuado da impulsividade nas horas seguintes à atividade.",
        "Ganhos agudos e moderados em controle inibitório, atenção seletiva e regulação do alerta, atuando como adjuvante valioso sem substituir tratamentos de primeira linha.",
        "Cura definitiva do transtorno após quatro semanas de corrida, dispensando qualquer adaptação ambiental ou acompanhamento clínico.",
        "Benefício restrito exclusivamente à força muscular periférica, sem qualquer impacto mensurável em tarefas executivas."
      ],
      correctIndex: 1,
      explanation: "Pontifex et al. (2013) e revisões sistemáticas recentes mostram que o exercício aeróbico (especialmente moderado a vigoroso e com demanda coordenativa/cognitiva) modula catecolaminas e BDNF, melhorando agudamente o controle inibitório, o desempenho em tarefas de atenção (ex.: Flanker/Stroop) e a regulação do humor como estratégia complementar baseada em evidências."
    }
  ]);
})();
