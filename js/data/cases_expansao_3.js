(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-beh-tea-aba",
      title: "Theo e a Comunicação Funcional",
      patientName: "Theo, 6 anos (e mãe, Camila)",
      patientEmoji: "🧩",
      approachId: "behaviorismo",
      approachName: "Behaviorismo",
      difficulty: "medio",
      summary: "Theo, 6 anos, autista com fala funcional ainda restrita a palavras isoladas e recursos de comunicação alternativa, apresenta episódios de gritos e arremesso de cadernos durante atividades pedagógicas e transições. Sua mãe, Camila, chega à sessão de orientação parental exausta e culpada, pedindo ajuda para 'acabar com as birras e manias' do filho.",
      objective: "Aplicar Análise do Comportamento Aplicada (ABA) ética e neuroafirmativa no TEA: avaliação funcional (A-B-C) de comportamentos-problema mantidos por fuga de demanda, respeito a estereotipias autorregulatórias inofensivas, Treino de Comunicação Funcional (FCT) com reforçamento diferencial (DRA), manejo de sobrecarga sensorial e generalização casa-escola.",
      turns: [
        {
          speaker: "Camila (mãe de Theo)",
          context: "Avaliação funcional (A-B-C) — compreendendo a função das crises na tarefa",
          dialogue: "Todo dia depois do almoço, quando coloco a folha de cópia na mesa e peço para ele escrever o nome, o Theo começa a gritar e joga o caderno no chão. Eu fico tão nervosa que acabo guardando o material para ele se acalmar. Às vezes acho que é pura birra ou teimosia para me testar.",
          prompt: "Como conduzir a análise funcional desse episódio dentro de uma ABA acolhedora e baseada em evidências?",
          options: [
            {
              text: "Isso mostra que você está reforçando negativamente a birra dele ao retirar o caderno. Da próxima vez, não retire a tarefa em nenhuma hipótese até ele terminar todas as linhas da folha.",
              quality: "ok",
              points: 1,
              feedback: "A leitura de que a retirada da demanda funciona como reforço negativo (fuga) está tecnicamente próxima da hipótese funcional, mas responder de forma culpabilizadora e propor extinção rígida sem ensinar uma alternativa comunicativa tende a gerar escalada de crise e sofrimento."
            },
            {
              text: "Dá para ver o quanto essa rotina tem te esgotado, Camila. Em vez de enxergarmos isso como teimosia, vamos mapear o A-B-C dessa cena: o antecedente é a demanda de cópia, o comportamento é gritar e jogar o caderno, e a consequência é o afastamento da tarefa. Provavelmente, o Theo descobriu que essa é a forma mais rápida de escapar de uma atividade difícil ou cansativa — e entender essa função nos ajuda a ensiná-lo a pedir pausa de um jeito seguro.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você acolheu a mãe sem culpa, desconstruiu o rótulo moral de 'birra' e traduziu a contingência A-B-C de forma acessível, levantando a hipótese de reforçamento negativo (fuga/esquiva de demanda) como ponto de partida para uma intervenção construtiva."
            },
            {
              text: "Crianças com TEA realmente testam limites com mais intensidade; o melhor é colocar o Theo de castigo no cantinho do pensamento toda vez que ele jogar o caderno, para ele entender que essa atitude é errada.",
              quality: "poor",
              points: 0,
              feedback: "Atribuir 'teste de limites' e aplicar castigo punitivo ignora a função comunicativa do comportamento; além disso, o 'cantinho do pensamento' retira a criança da atividade aversiva, o que paradoxalmente pode até reforçar a fuga da demanda e aumentar a desregulação."
            }
          ]
        },
        {
          speaker: "Camila (mãe de Theo)",
          context: "Ética na ABA contemporânea — diferenciando comportamentos-alvo de estereotipias autorregulatórias",
          dialogue: "Já que vamos montar o plano de intervenção, eu queria muito aproveitar para cortar uma coisa que me incomoda: quando o Theo está animado ou tentando se acalmar, ele fica sacudindo as mãos e enfileirando carrinhos. As pessoas ficam olhando na rua e eu queria extinguir essas estereotipias logo.",
          prompt: "Qual posicionamento reflete a prática ética e neuroafirmativa da Análise do Comportamento no TEA?",
          options: [
            {
              text: "Entendo o quanto o olhar julgador das pessoas na rua machuca você, Camila. Ao mesmo tempo, na ABA ética nós priorizamos comportamentos que colocam o Theo em risco ou bloqueiam sua autonomia e comunicação. Sacudir as mãos e enfileirar carrinhos não machucam ninguém e costumam funcionar como autorregulação sensorial e expressão de alegria; suprimi-los apenas para parecer 'típico' aumenta o estresse dele sem trazer ganho real de qualidade de vida.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A ABA contemporânea ética avalia validade social e bem-estar do aprendiz: estereotipias (stimming) que não causam autolesão nem impedem aprendizagens essenciais cumprem função autorregulatória e devem ser respeitadas, não extintas por pressão capacitista."
            },
            {
              text: "Podemos sim colocar a redução do balançar de mãos como meta prioritária, segurando os braços dele gentilmente toda vez que começar e premiando com doces quando ele ficar com as mãos quietas por dois minutos.",
              quality: "poor",
              points: 0,
              feedback: "Bloquear fisicamente ou punir estereotipias inofensivas para forçar 'mãos quietas' viola princípios éticos atuais de intervenção no TEA, gera camuflagem forçada (masking) e aumenta ansiedade e desregulação emocional."
            },
            {
              text: "Se isso incomoda na rua, podemos deixar para trabalhar essas estereotipias no segundo semestre, depois que as crises da lição de casa diminuírem completamente.",
              quality: "ok",
              points: 1,
              feedback: "Priorizar as crises na tarefa é sensato, mas prometer extinguir estereotipias inofensivas no futuro perde a oportunidade de psicoeducar a mãe sobre a função autorregulatória do stimming e sobre critérios éticos de seleção de metas."
            }
          ]
        },
        {
          speaker: "Camila (mãe de Theo)",
          context: "Treino de Comunicação Funcional (FCT) e Reforçamento Diferencial (DRA)",
          dialogue: "Faz muito sentido olhar o que realmente ajuda o Theo a viver melhor. Então, voltando para a hora da tarefa: se o grito dele está servindo para escapar de algo difícil, o que eu devo fazer na prática para que ele não precise jogar o caderno?",
          prompt: "Como estruturar o Treino de Comunicação Funcional (FCT) combinado ao Reforçamento Diferencial (DRA)?",
          options: [
            {
              text: "Vamos apenas esperar que ele pare de gritar sozinho; toda vez que ele jogar o caderno, você olha para o teto, ignora completamente por vinte minutos e só volta a falar com ele quando estiver em silêncio absoluto.",
              quality: "poor",
              points: 0,
              feedback: "Usar extinção isolada sem ensinar uma resposta comunicativa substituta tende a provocar explosão de extinção (piora aguda dos gritos ou agressão), além de deixar a criança sem ferramenta funcional para expressar desconforto."
            },
            {
              text: "Você pode prometer que, se ele terminar a folha toda sem gritar durante trinta minutos, ele ganha uma hora de tablet no fim da tarde. Assim ele vai ficar motivado a aguentar firme.",
              quality: "ok",
              points: 1,
              feedback: "Reforçar a conclusão da tarefa pode ajudar em etapas avançadas, mas um critério longo demais (30 minutos) e um reforçador atrasado não atendem à função imediata de fuga nem ensinam uma habilidade comunicativa equivalente durante a atividade."
            },
            {
              text: "Vamos usar o Treino de Comunicação Funcional com reforçamento diferencial de comportamento alternativo (DRA): antes de a crise escalar, ensinamos o Theo a entregar um cartão visual de 'pausa' ou 'ajuda' — que exige menos esforço do que gritar. Assim que ele usa o cartão, você atende imediatamente oferecendo dois minutos de descanso ou apoio na questão, dividimos a tarefa em blocos curtos e reforçamos cada tentativa bem-sucedida.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O FCT combinado ao DRA substitui o comportamento-problema por uma resposta comunicativa funcionalmente equivalente (acesso à pausa/ajuda), mais eficiente e imediatamente reforçada, enquanto ajusta a demanda para garantir sucesso."
            }
          ]
        },
        {
          speaker: "Camila (mãe de Theo)",
          context: "Manejo de sobrecarga sensorial e estratégias antecedentes",
          dialogue: "Ontem no supermercado, com a luz forte e o som alto das caixas, o Theo tampou os ouvidos, começou a chorar muito e se jogou no chão. Eu tentei entregar o cartão de 'pausa' na mão dele e pedir para ele me entregar de volta antes de sairmos, mas ele só chorou mais. Onde eu errei?",
          prompt: "Como orientar Camila na diferenciação entre contingência de fuga e sobrecarga sensorial (meltdown)?",
          options: [
            {
              text: "Você fez bem em tentar usar o cartão, mas deveria ter mantido a firmeza até ele entregar o cartão corretamente; se sairmos do corredor enquanto ele chora, ele aprende que chorar encerra o passeio.",
              quality: "ok",
              points: 1,
              feedback: "Exigir resposta verbal ou troca de cartão no auge de uma sobrecarga sensorial desconsidera o estado neurofisiológico da criança; insistir em demandas nesse momento agrava o sofrimento e compromete o vínculo de segurança."
            },
            {
              text: "Se o supermercado faz ele chorar, o melhor é evitar completamente sair de casa com o Theo pelos próximos meses até ele amadurecer e tolerar barulhos sozinho.",
              quality: "poor",
              points: 0,
              feedback: "A evitação total isola a família e reduz oportunidades de participação social; a ABA bem conduzida trabalha adaptações ambientais, previsibilidade e aproximações graduais em vez de confinamento."
            },
            {
              text: "Você não errou por falta de firmeza, Camila — ali o Theo provavelmente estava em sobrecarga sensorial intensa, quando o sistema nervoso entra em colapso e não consegue processar novas demandas. No auge dessa crise, a prioridade é reduzir estímulos e oferecer segurança para ele se regular. Já na prevenção, usamos estratégias antecedentes: abafador de ruído, roteiro visual do passeio, idas mais curtas em horários calmos e o cartão oferecido aos primeiros sinais de incômodo.",
              quality: "best",
              points: 2,
              feedback: "Intervenção exemplar! Reconhecer a sobrecarga sensorial evita aplicar procedimentos operantes inadequados durante um colapso (meltdown) e valoriza manejos antecedentes e acomodações sensoriais que respeitam o funcionamento autista."
            }
          ]
        },
        {
          speaker: "Camila (mãe de Theo)",
          context: "Generalização e trabalho colaborativo casa-escola",
          dialogue: "Depois de três semanas usando o cartão de pausa e dividindo as tarefas, aqui em casa e no consultório o Theo quase não joga mais o caderno! Só que a professora me ligou dizendo que na escola ele voltou a gritar na hora de trocar de atividade. Por que não funcionou lá?",
          prompt: "Qual conduta promove a generalização dos ganhos para a escola de forma ética e eficaz?",
          options: [
            {
              text: "Na Análise do Comportamento, habilidades aprendidas num ambiente não se transferem automaticamente para outro — a generalização precisa ser programada. Com sua autorização, podemos alinhar com a equipe escolar: levar o mesmo cartão de 'pausa' e um quadro de rotina visual para antecipar transições, orientar a professora a reforçar os pedidos funcionais do Theo e combinar a redução gradual das dicas conforme ele ganhar autonomia.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! A generalização de estímulos e respostas exige programação ativa entre contextos (casa, clínica e escola), consistência de antecedentes e consequências, além de parceria respeitosa com a equipe pedagógica."
            },
            {
              text: "Isso mostra que a escola provavelmente não está sendo preparada para o Theo; o ideal é manter o treino do cartão apenas em casa e no consultório por mais seis meses até ficar totalmente consolidado antes de tentar na escola.",
              quality: "ok",
              points: 1,
              feedback: "Embora a consolidação inicial ajude, adiar por meses a articulação com a escola mantém a criança em sofrimento nas transições diárias e perde a oportunidade de treinar a habilidade diretamente no contexto natural onde ela é necessária."
            },
            {
              text: "Se o Theo já sabe usar o cartão em casa e não usa na escola, ele está escolhendo manipular a professora; peça para ela anotar advertências na agenda toda vez que ele gritar.",
              quality: "poor",
              points: 0,
              feedback: "Interpretar a falha de generalização como 'manipulação' contradiz os princípios básicos da Análise do Comportamento e expõe a criança a medidas punitivas ineficazes na escola."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de ABA aplicada ao TEA, você praticou uma atuação ética e neuroafirmativa: mapeamento funcional A-B-C sem culpar família ou criança, respeito a estereotipias autorregulatórias inofensivas, Treino de Comunicação Funcional (FCT) com reforçamento diferencial (DRA), manejo preventivo da sobrecarga sensorial e programação ativa da generalização entre clínica, casa e escola."
    },
    {
      id: "case-hum-gestalt",
      title: "Amanda e o Nó na Garganta",
      patientName: "Amanda, 31 anos",
      patientEmoji: "🌅",
      approachId: "humanismo",
      approachName: "Humanismo & Existencial",
      difficulty: "medio",
      summary: "Amanda é enfermeira e procura terapia relatando fadiga emocional, dificuldade em dizer 'não' à família e aos colegas e uma sensação frequente de aperto no peito e nó na garganta. Na sessão, fala de modo acelerado e intelectualizado sobre suas obrigações, desconectando-se do próprio corpo e da raiva.",
      objective: "Desenvolver o método fenomenológico na Gestalt-Terapia: ampliação da awareness no aqui-e-agora, trabalho com introjeções e retroflexão da raiva, aplicação da Teoria Paradoxal da Mudança (Arnold Beisser), proposta ética e consentida de experimento expressivo com polaridades e integração na fronteira de contato.",
      turns: [
        {
          speaker: "Amanda",
          context: "Início da sessão — relato intelectualizado e sinais corporais no aqui-e-agora",
          dialogue: "Essa semana foi uma loucura de novo: cobri dois plantões extras porque a colega pediu em cima da hora, resolvi o banco da minha irmã e ainda preparei o almoço de domingo para todo mundo. Estou exausta, sabe? Mas faz parte da vida adulta ajudar quem precisa, né? [Sorri de forma tensa, fala rápido e leva a mão ao pescoço.]",
          prompt: "Como intervir fenomenologicamente no aqui-e-agora para ampliar a awareness de Amanda?",
          options: [
            {
              text: "Amanda, você tem um padrão claro de codependência e falta de assertividade. Hoje vamos montar uma lista de cinco frases prontas para você dizer 'não' no hospital e na sua casa ainda esta semana.",
              quality: "poor",
              points: 0,
              feedback: "Rotular rapidamente a cliente e impor um treino prescritivo antes de ela entrar em contato com o que sente interrompe o processo fenomenológico e ignora o suporte necessário para mudanças autênticas."
            },
            {
              text: "Amanda, enquanto você conta de todos esses plantões e tarefas e diz que 'faz parte', eu noto que sua fala acelerou, seu sorriso ficou bem tenso e sua mão foi direto para o pescoço. Se você desacelerar um instante agora e levar sua atenção para essa região da garganta e da respiração, o que percebe acontecendo aí?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Gestalt-Terapia utiliza a descrição fenomenológica do observável no aqui-e-agora (fala, sorriso, gesto corporal) para convidar a cliente a sair do 'falar sobre' e entrar em contato vivo com sua awareness organísmica."
            },
            {
              text: "Nossa, você realmente assumiu coisas demais essa semana. Por que você acha que tem tanta dificuldade de recusar os pedidos da sua irmã e dos colegas do hospital?",
              quality: "ok",
              points: 1,
              feedback: "Demonstrar empatia é positivo, porém perguntas de 'por quê' costumam manter o cliente em explicações intelectuais e racionais, em vez de favorecer a percepção direta do 'o quê' e do 'como' no momento presente."
            }
          ]
        },
        {
          speaker: "Amanda",
          context: "Awareness corporal — emergem a introjeção e a retroflexão da raiva",
          dialogue: "[Respira fundo e os olhos marejam.] Nossa... quando paro para sentir, tem um nó bem apertado na minha garganta e meus ombros estão duros feito pedra. Na verdade, dá uma raiva enorme quando jogam tudo nas minhas costas! Só que eu travo e engulo seco, porque cresci ouvindo que 'filha boa não cria conflito e não sente raiva'.",
          prompt: "Como trabalhar gestalticamente a introjeção e a retroflexão que acabaram de emergir?",
          options: [
            {
              text: "Olha que descoberta viva você acabou de fazer, Amanda: essa frase 'filha boa não sente raiva' parece ter sido engolida inteira lá atrás, sem você poder mastigar se ela serve para a mulher que você é hoje. E quando a raiva aparece diante de um abuso de limite, em vez de ir para fora em forma de limite claro, ela se volta contra você mesma nesse nó na garganta e nos ombros travados. Como é reconhecer que essa raiva também está tentando proteger algo importante em você?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Você nomeou de maneira experiencial — e não mecânica — a introjeção ('engolida inteira') e a retroflexão (a energia retida no próprio corpo), devolvendo à raiva sua função organísmica de demarcar fronteiras de contato."
            },
            {
              text: "Isso na Gestalt chamamos de introjeção associada a retroflexão. Você precisa começar a desconstruir essa crença da sua mãe para conseguir liberar sua agressividade saudável no trabalho.",
              quality: "ok",
              points: 1,
              feedback: "A leitura conceitual dos mecanismos de contato está correta, mas entregar o diagnóstico técnico de forma diretiva ('você precisa') reduz a vivência emocional que estava pulsando e volta para o registro intelectual."
            },
            {
              text: "Entendo, mas sentir raiva da família realmente só gera briga desnecessária. Talvez o melhor seja respirar fundo quando isso acontecer e tentar substituir a raiva por compaixão.",
              quality: "poor",
              points: 0,
              feedback: "Desencorajar o contato com a raiva reforça exatamente a introjeção familiar que adoece Amanda e bloqueia a expressão genuína na fronteira de contato."
            }
          ]
        },
        {
          speaker: "Amanda",
          context: "Teoria Paradoxal da Mudança — conflito contra a própria parte conciliadora",
          dialogue: "Eu fico até irritada comigo mesma! Eu quero parar de ser essa pessoa boazinha e submissa agora mesmo! Preciso me forçar a virar alguém fria e durona para ninguém mais pisar em mim, porque eu não suporto esse meu lado que sempre cede.",
          prompt: "Como responder aplicando a Teoria Paradoxal da Mudança de Arnold Beisser?",
          options: [
            {
              text: "Faz sentido você querer mudar esse padrão o quanto antes. Que tal definirmos uma meta de você se manter bem firme e não ceder a nenhum pedido nesta semana para treinar essa postura mais durona?",
              quality: "ok",
              points: 1,
              feedback: "Embora busque incentivar limites, embarcar na tentativa forçada de 'virar alguém fria e durona' alimenta a guerra interna entre polaridades e costuma gerar culpa e recuo ainda maior."
            },
            {
              text: "Quando você diz que precisa se forçar a virar alguém fria e apagar esse lado que cede, parece que uma parte sua está brigando violentamente com a outra. Na Gestalt, percebemos um paradoxo curioso: a mudança verdadeira acontece quando conseguimos conhecer e acolher plenamente quem somos hoje — inclusive entender o que esse seu lado conciliador tenta cuidar ou evitar —, e não quando tentamos nos obrigar a ser quem não somos. O que esse lado que diz 'sim' tenta proteger quando entra em cena?",
              quality: "best",
              points: 2,
              feedback: "Excelente aplicação da Teoria Paradoxal da Mudança! Ao acolher a função protetora do lado que cede (em vez de combatê-lo), Amanda sai da autocoerção e ganha base real para integrar novas escolhas."
            },
            {
              text: "Se você não suporta esse seu lado submisso, é porque ainda está presa emocionalmente à infância; enquanto não romper com sua família, você nunca vai conseguir mudar.",
              quality: "poor",
              points: 0,
              feedback: "Fazer interpretações deterministas e sugerir rupturas radicais foge da ética fenomenológico-existencial da Gestalt-Terapia e retira da cliente a autoria de suas escolhas."
            }
          ]
        },
        {
          speaker: "Amanda",
          context: "Experimento gestáltico — proposta ética e consentida de diálogo com polaridades",
          dialogue: "Pensando assim... o meu lado que cede tem muito medo de ficar sozinho ou de magoar quem eu amo. Mas o lado do nó na garganta está cansado de sumir para agradar todo mundo. Existe algum jeito de experimentar dar voz a esses dois lados aqui, sem sentir que estou virando um monstro?",
          prompt: "Qual é a condução mais ética e tecnicamente adequada de um experimento expressivo em Gestalt-Terapia?",
          options: [
            {
              text: "Sim, agora sente naquela cadeira vazia e grite bem alto com sua irmã tudo o que você nunca teve coragem de falar. Não pense, apenas solte a raiva toda até chorar!",
              quality: "poor",
              points: 0,
              feedback: "Impor uma catarse intensa sem consentimento, gradação ou suporte adequado é antiético e reproduz um estereótipo equivocado da Gestalt-Terapia, podendo desorganizar a cliente."
            },
            {
              text: "Como isso envolve emoções fortes, é melhor apenas continuarmos conversando calmamente sobre esses dois lados sem fazer nenhum exercício experiencial, para não correr risco de gerar desconforto.",
              quality: "ok",
              points: 1,
              feedback: "Zelar pela segurança é válido, mas a própria cliente pediu para experimentar algo vivencial; evitar totalmente o experimento desperdiça a oportunidade de transformar compreensão abstrata em experiência concreta com suporte."
            },
            {
              text: "Podemos criar um experimento juntas, no seu ritmo, e você pode pausar a qualquer momento se ficar demais. Que tal colocarmos essa cadeira à sua frente como um espaço para a 'Amanda que quer preservar o afeto' e a sua cadeira para a 'Amanda cansada que quer limites', para que cada uma diga em voz alta o que precisa — observando o que acontece na sua garganta e na sua respiração? Faz sentido para você testar assim?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O experimento gestáltico nasce da demanda viva da sessão, é co-construído com consentimento explícito, trabalha as polaridades sem eliminar nenhuma delas e mantém a atenção ancorada na awareness corporal."
            }
          ]
        },
        {
          speaker: "Amanda",
          context: "Fechamento — assimilação e integração na fronteira de contato",
          dialogue: "[Após alternar entre as polaridades, solta os ombros e respira mais fundo.] Que alívio estranho... quando deixei a parte cansada falar sem acusar a outra, o nó na garganta diminuiu muito. Percebi que eu posso dizer 'hoje eu não consigo cobrir o plantão' e ainda continuar sendo uma pessoa cuidadosa, sem destruir o vínculo.",
          prompt: "Como conduzir o fechamento da sessão favorecendo a integração do que emergiu?",
          options: [
            {
              text: "Que ótimo! Agora que você entendeu isso, prometa para mim que no próximo plantão você vai recusar qualquer hora extra e vai conversar seriamente com sua irmã sobre o banco.",
              quality: "ok",
              points: 1,
              feedback: "Cobrar promessas comportamentais rígidas pode reativar a obediência automática de Amanda diante da autoridade do terapeuta, justamente o padrão que ela está começando a transformar."
            },
            {
              text: "Muito bem, o tempo da nossa sessão acabou. Na semana que vem a gente retoma esse assunto e vê se o nó na garganta voltou.",
              quality: "poor",
              points: 0,
              feedback: "Encerrar abruptamente após um experimento emocional significativo prejudica a assimilação (fechamento de gestalt) e deixa a cliente sem ancoragem para transitar da sessão de volta ao cotidiano."
            },
            {
              text: "Que bonito acompanhar essa integração acontecendo aqui, Amanda — seu corpo até respirou diferente quando as duas partes puderam existir juntas. Antes de encerrarmos, fique um momento saboreando essa sensação de espaço na garganta: o que de mais vivo você sente que leva desta experiência para a sua semana, do jeito que for possível para você?",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento gestáltico! Ancorar a nova experiência no corpo e convidar Amanda a nomear o que assimila — preservando sua autonomia — favorece o fechamento nutritivo e a atualização genuína na fronteira de contato."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Gestalt-Terapia, você praticou os pilares do enfoque fenomenológico-existencial: ampliação da awareness corporal no aqui-e-agora, reconhecimento vivo de introjeções e retroflexão, aplicação da Teoria Paradoxal da Mudança de Beisser, condução ética e consentida de experimento com polaridades e fechamento integrativo na fronteira de contato."
    },
    {
      id: "case-jung-meiaidade",
      title: "Marcelo e a Crise dos 45 Anos",
      patientName: "Marcelo, 45 anos",
      patientEmoji: "🧭",
      approachId: "jung",
      approachName: "Psicologia Analítica",
      difficulty: "dificil",
      summary: "Marcelo, 45 anos, executivo de finanças reconhecido pela disciplina e racionalidade, busca análise após conquistar a diretoria que perseguiu por duas décadas e, paradoxalmente, mergulhar em vazio existencial, insônia e irritabilidade. Sonhos recorrentes o inquietam e ele teme estar 'desmontando tudo o que construiu'.",
      objective: "Conduzir a escuta analítica junguiana na crise da meia-idade: acolher o esgotamento da Persona na segunda metade da vida, reconhecer a enantiodromia e o retorno da função inferior (sentimento), trabalhar sonhos por associações pessoais e amplificação simbólica sem dicionário pronto, diferenciar inflação egóica de diálogo Ego-Self e apoiar o processo de individuação.",
      turns: [
        {
          speaker: "Marcelo",
          context: "Início da análise — esgotamento da Persona na segunda metade da vida",
          dialogue: "Passei vinte anos subindo cada degrau que me disseram que trazia sucesso: diretoria, apartamento impecável, respeito do mercado. Há seis meses recebi a maior promoção da minha carreira e, em vez de comemorar, acordei com um vazio absurdo. Sinto que visto uma armadura pesada que não me representa mais. Será que estou sendo ingrato ou enlouquecendo?",
          prompt: "Como acolher a crise de Marcelo a partir da Psicologia Analítica de C. G. Jung?",
          options: [
            {
              text: "O que você descreve não soa como ingratidão nem loucura, Marcelo. Na primeira metade da vida investimos muita energia para construir uma Persona sólida e conquistar nosso lugar no mundo; mas por volta da meia-idade — o que Jung chamou de 'tarde da vida' — essa mesma armadura que antes protegia pode ficar apertada. Esse vazio parece um chamado da sua psique para investigar o que ficou de fora enquanto você cumpria todas as metas externas.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você legitimou a crise da meia-idade (metanoia) sob a ótica junguiana: reconheceu o valor histórico da Persona na adaptação inicial e abriu espaço simbólico para a busca de sentido própria da segunda metade da vida."
            },
            {
              text: "Você claramente está deprimido porque escolheu a carreira errada para agradar seus pais. O caminho agora é abandonar esse papel de executivo o quanto antes para encontrar sua verdadeira vocação.",
              quality: "poor",
              points: 0,
              feedback: "Interpretar de forma reducionista e sugerir abandono impulsivo da carreira invalida a construção legítima da primeira metade da vida e antecipa conclusões que ainda precisam ser elaboradas pelo próprio analisando."
            },
            {
              text: "É muito comum executivos sofrerem estresse depois de uma promoção grande. Talvez umas férias longas e uma reorganização da agenda já façam você voltar a se sentir motivado com o cargo.",
              quality: "ok",
              points: 1,
              feedback: "Cuidar do descanso é útil, mas tratar uma crise existencial profunda da meia-idade apenas como fadiga gerencial ignora a dimensão simbólica e teleológica do sofrimento na Psicologia Analítica."
            }
          ]
        },
        {
          speaker: "Marcelo",
          context: "Enantiodromia e retorno da função inferior (Sentimento)",
          dialogue: "O que mais me assusta é que eu sempre me orgulhei de ser cem por cento racional, de decidir tudo com planilhas e cabeça fria. Só que ultimamente eu me pego chorando do nada no carro ouvindo músicas da juventude e sentindo uma melancolia súbita que acho ridícula e infantil. Quero recuperar meu autocontrole antigo.",
          prompt: "Como ler analiticamente esse retorno súbito das emoções segundo os conceitos de enantiodromia e função inferior?",
          options: [
            {
              text: "Entendo o seu desconforto com o choro no carro; podemos trabalhar técnicas de controle emocional para você não se desestabilizar durante a semana enquanto investigamos a origem dessa tristeza.",
              quality: "ok",
              points: 1,
              feedback: "Acolher o incômodo ajuda, porém focar em restabelecer o antigo controle racional reforça exatamente a unilateralidade consciente que desencadeou a compensação do inconsciente."
            },
            {
              text: "Quando a consciência vive décadas apoiada quase exclusivamente no pensamento lógico e deixa de lado os afetos e valores íntimos, a psique tende a buscar equilíbrio de forma compensatória — algo que Jung associou à enantiodromia, o retorno do oposto negligenciado. Esse sentimento que hoje parece 'infantil' ou bruto provavelmente é a sua função inferior batendo à porta: justamente por ter ficado pouco desenvolvida, ela chega desajeitada, mas carrega vitalidade e sentido que a planilha sozinha não alcança.",
              quality: "best",
              points: 2,
              feedback: "Leitura analítica precisa! Você reconheceu a autorregulação compensatória da psique (enantiodromia) e o caráter arcaico, porém renovador, da função inferior sentimento quando emerge na meia-idade."
            },
            {
              text: "Esse choro repentino indica que a sua Persona entrou em colapso total e que você está regredindo psicologicamente; precisamos evitar essas músicas nostálgicas para não aprofundar a regressão.",
              quality: "poor",
              points: 0,
              feedback: "Patologizar a emergência afetiva e mandar evitar os disparadores emocionais bloqueia o diálogo com o inconsciente e interpreta a função inferior apenas como defeito a ser reprimido."
            }
          ]
        },
        {
          speaker: "Marcelo",
          context: "Trabalho com sonhos — associações pessoais antes da amplificação simbólica",
          dialogue: "Falando em coisas estranhas, tive pela terceira vez o mesmo sonho: estou no último andar de uma torre de vidro impecável, mas o elevador desce sozinho até um porão alagado. Lá embaixo há um velho artesão calado consertando uma bússola enferrujada. Me diz logo: o que significam o porão e a bússola nos livros de Jung?",
          prompt: "Qual é a condução metodologicamente rigorosa do sonho na Psicologia Analítica?",
          options: [
            {
              text: "Na simbologia junguiana clássica, o porão alagado é sempre o inconsciente coletivo, o velho artesão é o arquétipo do Velho Sábio e a bússola é a mandala do Self. Isso significa que você deve trocar a empresa por um trabalho manual.",
              quality: "poor",
              points: 0,
              feedback: "Aplicar um 'dicionário pronto de símbolos' e traduzir o sonho em prescrição literal contraria frontalmente o método de Jung, que advertia contra interpretações padronizadas descoladas da experiência viva do sonhador."
            },
            {
              text: "Sonhos recorrentes costumam ser apenas restos de estresse do trabalho misturados com cansaço; não precisamos dar tanto peso às imagens do porão e da bússola se você não se lembra de ter pensado nisso ontem.",
              quality: "ok",
              points: 1,
              feedback: "Desvalorizar um sonho recorrente e simbolicamente denso desperdiça uma das vias mais ricas da Psicologia Analítica para acessar o movimento compensatório do inconsciente."
            },
            {
              text: "Antes de recorrermos a qualquer amplificação simbólica mais ampla, na análise junguiana precisamos ouvir o que cada imagem desperta na sua própria história — não existe dicionário pronto para sonhos. O que vem à sua mente quando você imagina essa torre de vidro impecável, a descida sem controle até o porão com água, esse artesão silencioso e uma bússola enferrujada? Só depois das suas associações faz sentido olharmos para o valor simbólico de orientação e profundidade dessas imagens.",
              quality: "best",
              points: 2,
              feedback: "Excelente rigor metodológico! Jung priorizava o contexto e as associações pessoais do sonhador ('circunambulação' das imagens) antes de qualquer amplificação mítica ou simbólica, evitando interpretações dogmáticas."
            }
          ]
        },
        {
          speaker: "Marcelo",
          context: "Inflação egóica versus diálogo maduro Ego-Self",
          dialogue: "[Duas semanas depois, após associar o artesão ao avô marceneiro que admirava, chega eufórico.] Agora tudo ficou claro! Eu despertei! Amanhã mesmo vou pedir demissão sem aviso, vender o apartamento, me mudar para uma ilha e virar marceneiro! Finalmente encontrei a verdade e não devo explicações nem para minha família nem para ninguém!",
          prompt: "Como manejar esse ímpeto repentino diferenciando inflação egóica de individuação genuína?",
          options: [
            {
              text: "Dá para sentir a força e a empolgação de reencontrar essa memória viva do seu avô e do trabalho com as mãos. Ao mesmo tempo, vale olhar com cuidado para essa pressa de romper tudo de um dia para o outro: quando tocamos conteúdos profundos do inconsciente, o Ego pode se inflar e achar que precisa atuar literalmente o símbolo para 'se libertar'. Individuação não é fugir da realidade nem apagar os vínculos, mas sustentar a tensão entre o que você já construiu e esse novo chamado com responsabilidade. O que aconteceria se dermos tempo para essa bússola apontar sem decisões irreversíveis amanhã?",
              quality: "best",
              points: 2,
              feedback: "Intervenção magistral! Você reconheceu a vitalidade do contato simbólico, mas protegeu o processo contra a inflação egóica e a atuação literal, convidando o Ego a sustentar a tensão dos opostos em diálogo responsável com o Self."
            },
            {
              text: "Se você sentiu esse chamado tão forte, talvez seja mesmo o momento de coragem para mudar de vida; só recomendo que você faça primeiro uma planilha financeira para garantir que o dinheiro dê na ilha.",
              quality: "ok",
              points: 1,
              feedback: "Sugerir prudência financeira ajuda a frear o impulso, mas ainda trata o símbolo de maneira excessivamente literal sem abordar a dinâmica psíquica da inflação egóica e da fuga dos vínculos."
            },
            {
              text: "Que maravilha, Marcelo! Isso é o arquétipo do Herói te libertando da Persona executiva; siga sua intuição sem olhar para trás porque a individuação exige romper com as convenções sociais.",
              quality: "poor",
              points: 0,
              feedback: "Celebrar a euforia impulsiva como 'individuação' alimenta a inflação psíquica e confunde individualismo destrutivo com o verdadeiro processo de integração e responsabilidade relacional descrito por Jung."
            }
          ]
        },
        {
          speaker: "Marcelo",
          context: "Fechamento — passos concretos rumo à individuação e à função transcendente",
          dialogue: "[Respira fundo e esboça um sorriso mais sereno.] Você tem razão... eu estava quase trocando uma rigidez por outra, tentando fugir em vez de construir. Mas, na prática, como eu caminho para frente sem voltar a ser apenas o executivo anestesiado na torre de vidro nem jogar minha vida inteira pela janela?",
          prompt: "Como sustentar o fechamento desta etapa analítica integrando Persona, Sombra e processo de individuação?",
          options: [
            {
              text: "Esse é um dilema que não tem resposta prática mesmo; o melhor é continuarmos apenas analisando seus sonhos por mais alguns anos antes de você mudar qualquer coisa na sua rotina atual.",
              quality: "ok",
              points: 1,
              feedback: "Respeitar o tempo da análise é importante, mas dissociar totalmente a elaboração simbólica da vida concreta mantém Marcelo paralisado e impede que a individuação se encarne no cotidiano."
            },
            {
              text: "O jeito mais seguro é voltar a focar totalmente na diretoria para estabilizar a mente e deixar a marcenaria apenas para quando você se aposentar aos 65 anos.",
              quality: "poor",
              points: 0,
              feedback: "Adiar indefinidamente a integração dos conteúdos emergentes restabelece a cisão anterior e tende a reativar os sintomas de vazio e enantiodromia de forma ainda mais intensa."
            },
            {
              text: "Esse reconhecimento de que você quase trocou uma rigidez por outra já mostra um Ego mais maduro em diálogo com o Self. A individuação não exige destruir a Persona executiva, mas deixar de se confundir inteiramente com ela — abrindo espaço concreto no seu presente para o que esse 'artesão' representa: tempo real de presença com sua família, contato com a criatividade manual e escolhas profissionais guiadas por valor, não apenas por status. Podemos explorar nas próximas sessões que pequenas travessias reais fazem sentido para essa nova bússola.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Sintetiza a função transcendente e a individuação como integração contínua: manter a Persona como instrumento flexível enquanto a consciência incorpora afetos, criatividade e sentido na realidade compartilhada."
            }
          ]
        }
      ],
      closingInsight: "Neste caso em Psicologia Analítica, você conduziu a crise da meia-idade com rigor junguiano: legitimou o esgotamento da Persona na 'tarde da vida', compreendeu a enantiodromia e a função inferior sentimento como compensação autorreguladora, trabalhou o sonho a partir das associações pessoais antes da amplificação, conteve a inflação egóica e sustentou a individuação como integração consciente no cotidiano."
    },
    {
      id: "case-sis-divorcio",
      title: "Família Rocha: Entre Duas Casas",
      patientName: "Renata, 38, e Diego, 40 (pais de Clara, 9 anos)",
      patientEmoji: "🏠",
      approachId: "sistemica",
      approachName: "Sistêmica",
      difficulty: "medio",
      summary: "Renata e Diego se divorciaram há oito meses após doze anos de casamento, e Diego iniciou recentemente um novo relacionamento. Eles procuram terapia porque a filha Clara, de 9 anos, passou a apresentar dores de barriga aos domingos e recusar-se a ir para a casa do pai; a sessão começa marcada por acusações mútuas.",
      objective: "Aplicar intervenções da Terapia Familiar Sistêmica no divórcio e em famílias reconstituídas: neutralidade ativa diante do conflito do ex-casal, diferenciação entre subsistema conjugal (encerrado) e subsistema parental (permanente), desconstrução da triangulação e do conflito de lealdade, uso de perguntas circulares/genograma e construção de combinados claros de coparentalidade.",
      turns: [
        {
          speaker: "Renata e Diego",
          context: "Acolhimento inicial — escalada simétrica e convite à tomada de partido",
          dialogue: "Renata: 'O problema começou quando o Diego resolveu trocar a família por essa namorada nova em tão pouco tempo; a Clara sente o abandono!' Diego: 'Isso é mentira! Você envenena a cabeça da nossa filha porque não aceitou a separação! Doutor(a), fala para ela quem está errado aqui!'",
          prompt: "Como responder mantendo a postura sistêmica de neutralidade ativa (multipartialidade)?",
          options: [
            {
              text: "Pessoal, se vocês continuarem brigando assim não vamos conseguir avançar. Vamos fazer uma regra: só falamos sobre os horários da Clara e está proibido mencionar a separação ou a namorada aqui.",
              quality: "ok",
              points: 1,
              feedback: "Estabelecer foco ajuda a conter a briga momentânea, mas proibir abruptamente temas emocionalmente carregados sem validar a dor de ambos pode soar autoritário e impedir que os nós relacionais reais sejam reorganizados."
            },
            {
              text: "Dá para perceber o quanto esses oito meses têm sido dolorosos e tensos para vocês dois, e como cada um tenta, do seu jeito, proteger o vínculo com a Clara. Meu papel aqui não é julgar quem teve culpa no fim do casamento, mas caminhar ao lado dos dois para cuidar daquilo que claramente os une hoje: ajudar a Clara a atravessar essa transição entre duas casas com menos sofrimento.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A neutralidade ativa (ou multipartialidade) recusa o papel de juiz, valida a perspectiva de ambos sem se aliar contra ninguém e convoca o sistema para o objetivo compartilhado: o bem-estar da filha."
            },
            {
              text: "Diego, realmente oito meses é muito cedo para apresentar uma nova namorada para uma criança de nove anos; você deveria ter esperado mais para não magoar a Renata e a Clara.",
              quality: "poor",
              points: 0,
              feedback: "Tomar partido e julgar moralmente um dos genitores rompe a aliança terapêutica com o outro, reforça a lógica linear de 'culpado versus vítima' e inviabiliza o trabalho sistêmico de coparentalidade."
            }
          ]
        },
        {
          speaker: "Renata e Diego",
          context: "Fronteiras sistêmicas — diferenciando subsistema conjugal de subsistema parental",
          dialogue: "Renata: 'Eu não consigo combinar nada sobre a escola ou o pediatra da Clara com ele enquanto ele não reconhecer a forma fria como saiu de casa.' Diego: 'E se ela continuar misturando mágoa de ex-esposa com a rotina da minha filha, eu vou passar a falar só por advogado.'",
          prompt: "Qual intervenção promove a diferenciação entre o subsistema conjugal e o subsistema parental?",
          options: [
            {
              text: "Vocês dois trouxeram o ponto central desse impasse: o casamento — o subsistema conjugal — se encerrou e ainda carrega feridas legítimas que merecem cuidado individual, mas o subsistema parental continua vivo pelo resto da vida da Clara. Quando as dores de ex-cônjuges invadem o canal de pai e mãe, quem fica sem chão é a filha. Como podemos construir uma fronteira clara para que decisões sobre a Clara aconteçam mesmo enquanto as mágoas do casal ainda cicatrizam?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Na Terapia Familiar Sistêmica, diferenciar o término do subsistema conjugal da permanência do subsistema parental é o eixo estruturante da coparentalidade saudável após o divórcio."
            },
            {
              text: "Antes de falarmos sobre a Clara, precisamos passar várias sessões resolvendo toda a mágoa do casamento de vocês, porque enquanto vocês não se perdoarem é impossível criar uma filha juntos.",
              quality: "poor",
              points: 0,
              feedback: "Condicionar a coparentalidade à resolução total das mágoas conjugais mantém o ex-casal fundido no conflito conjugal e priva a criança de estabilidade imediata; pais podem cooperar com fronteiras claras mesmo sem reconciliação afetiva."
            },
            {
              text: "Talvez por enquanto seja mesmo mais prático vocês se comunicarem apenas por meio dos advogados ou por um caderninho na mochila da Clara, para evitar novas discussões.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir atritos diretos tem boa intenção, mas judicializar a rotina ou usar a mochila da criança como ponte de conflito não fortalece a autonomia do subsistema parental e mantém a filha no meio da tensão."
            }
          ]
        },
        {
          speaker: "Renata e Diego",
          context: "Triangulação e conflito de lealdade — lendo o sintoma de Clara",
          dialogue: "Renata: 'Acho que a Clara percebe mesmo tudo isso. Na semana passada ela veio me dizer que o pai mandou avisar que vai atrasar a pensão.' Diego: 'E comigo ela chegou dizendo que você falou que eu nem ligo para ela! Aí chega domingo à noite, a menina trava com dor de barriga e não quer escolher onde vai passar o próximo feriado.'",
          prompt: "Como desconstruir a triangulação e o conflito de lealdade vividos por Clara?",
          options: [
            {
              text: "A Clara precisa de psicoterapia individual urgente para tratar essa ansiedade de separação e aprender a ter coragem de escolher sozinha em qual casa quer passar o feriado.",
              quality: "poor",
              points: 0,
              feedback: "Individualizar o sintoma na criança como 'paciente identificado' e exigir que ela escolha entre os pais aprofunda exatamente a triangulação e o conflito de lealdade que produzem a dor de barriga."
            },
            {
              text: "Vocês não podem mais mandar recados pela Clara; peçam desculpas a ela hoje mesmo e digam que a dor de barriga dela é psicológica porque ela fica preocupada demais.",
              quality: "ok",
              points: 1,
              feedback: "Interromper os recados é necessário, porém dar uma ordem seca e reduzir a dor física da menina a 'preocupação demais' sem iluminar a dinâmica relacional sistêmica tende a gerar resistência e pouca mudança duradoura."
            },
            {
              text: "Olhem o lugar impossível em que a Clara acabou sendo colocada sem que vocês quisessem: ela virou mensageira de assuntos de adultos e juíza dos feriados. Quando uma criança sente que gostar de uma casa significa trair o outro genitor, surge um conflito de lealdade tão pesado que muitas vezes o corpo fala pela dor de barriga. Tirar a Clara do meio desse triângulo significa vocês dois assumirem diretamente recados e decisões de agenda, liberando-a para ser apenas filha.",
              quality: "best",
              points: 2,
              feedback: "Excelente leitura sistêmica! Desloca o sintoma da criança para o padrão relacional (triangulação e conflito de lealdade), desculpabiliza os pais ao mesmo tempo em que os responsabiliza pela restauração da hierarquia geracional."
            }
          ]
        },
        {
          speaker: "Renata e Diego",
          context: "Família reconstituída — genograma e perguntas circulares sobre novos papéis",
          dialogue: "Renata: 'E tem outra coisa: a namorada do Diego, a Paula, começou a dar bronca na Clara na hora da lição de casa! Eu fiquei furiosa, ela não é mãe da minha filha!' Diego: 'A Paula só quer ajudar, Renata! Eu quero que a minha casa nova funcione logo como uma família normal.'",
          prompt: "Como usar o genograma e perguntas circulares para clarificar fronteiras na família reconstituída?",
          options: [
            {
              text: "Diego, diga à Paula para não falar nada com a Clara durante as visitas; ela deve ficar em outro cômodo para não gerar ciúmes na Renata nem confundir a menina.",
              quality: "poor",
              points: 0,
              feedback: "Excluir rigidamente a nova parceira cria artificialidade e hostilidade na casa paterna; o manejo sistêmico busca definir fronteiras claras e construção gradual de vínculo, e não isolamento."
            },
            {
              text: "Vamos desenhar rapidamente no genograma como ficaram configuradas as duas casas hoje e olhar essa cena pelos olhos da Clara: Diego, como você imagina que a Clara vivencia receber uma bronca de alguém que ela ainda está conhecendo, enquanto você fica por perto? E Renata, o que mudaria na sua tranquilidade se ficasse claro que a autoridade de mãe e pai continua exclusivamente com vocês dois, enquanto a Paula constrói aos poucos um papel de adulta respeitosa de apoio — e não de substituta?",
              quality: "best",
              points: 2,
              feedback: "Intervenção sistêmica exemplar! O genograma organiza visualmente a nova configuração familiar, e as perguntas circulares ampliam a empatia pela perspectiva de Clara, diferenciando autoridade parental primária do papel gradual da madrasta."
            },
            {
              text: "É importante conversar com a Paula para que ela espere um pouco antes de dar broncas, porque famílias reconstituídas levam tempo para se adaptar e a Renata ainda está sensível com a situação.",
              quality: "ok",
              points: 1,
              feedback: "A orientação sobre respeito ao tempo de adaptação é pertinente, mas atribuir o cuidado apenas à 'sensibilidade da Renata' perde a oportunidade de usar ferramentas sistêmicas (genograma e circularidade) para reorganizar papéis de forma estrutural."
            }
          ]
        },
        {
          speaker: "Renata e Diego",
          context: "Fechamento — construindo combinados claros e sustentáveis de coparentalidade",
          dialogue: "[O clima está visivelmente mais calmo.] Renata: 'Quando olho pela perspectiva da Clara, dói ver o peso que ela estava carregando.' Diego: 'Concordo. Eu também não quero que os domingos sejam um campo de batalha. Como podemos organizar isso na prática entre as duas casas?'",
          prompt: "Como conduzir o fechamento para consolidar combinados funcionais de coparentalidade?",
          options: [
            {
              text: "Que passo importante vocês deram juntos pela Clara. Vamos transformar esse acordo em combinados concretos: definir um canal objetivo só entre adultos para logística e finanças (zero recados pela Clara), manter um calendário previsível de transições e feriados combinado por vocês, dar permissão explícita para a Clara gostar das duas casas sem culpa e agendar revisões mensais desses combinados conforme a rotina evoluir.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento sistêmico! Traduz a reorganização relacional em combinados práticos, claros e revisáveis que protegem as fronteiras parentais, dão previsibilidade à criança e reduzem o conflito de lealdade."
            },
            {
              text: "Como vocês já se entenderam bem hoje, não precisa formalizar nada por escrito; basta ir combinando por telefone na sexta-feira à noite o que acharem melhor para cada fim de semana.",
              quality: "ok",
              points: 1,
              feedback: "Contar apenas com combinados informais de última hora em um divórcio recente aumenta muito o risco de ruídos, imprevisibilidade para Clara e retorno rápido às discussões."
            },
            {
              text: "Para evitar qualquer diferença, as duas casas precisam ter exatamente os mesmos horários de dormir, a mesma comida e as mesmas regras nos mínimos detalhes, senão a Clara vai ficar confusa.",
              quality: "poor",
              points: 0,
              feedback: "Exigir uniformidade absoluta entre duas casas é irrealista e gera vigilância mútua constante; crianças lidam bem com estilos diferentes de cada casa quando há segurança afetiva, previsibilidade e respeito mútuo entre os pais."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Terapia Familiar Sistêmica, você conduziu a transição do divórcio com rigor clínico: sustentou neutralidade ativa, diferenciou o fim do subsistema conjugal da continuidade do subsistema parental, desfez a triangulação e o conflito de lealdade de Clara, utilizou genograma e perguntas circulares para definir papéis na família reconstituída e estruturou combinados claros de coparentalidade."
    },
    {
      id: "case-hos-uti",
      title: "Leito 04: Delirium e Angústia na UTI",
      patientName: "Sr. Antônio, 74 anos (e filha, Beatriz)",
      patientEmoji: "🫀",
      approachId: "hospitalar",
      approachName: "Psicologia Hospitalar",
      difficulty: "dificil",
      summary: "Sr. Antônio, 74 anos, professor aposentado, está no 6º dia de internação em UTI após cirurgia cardíaca complicada por infecção. Passou a ficar agitado à noite, puxando acessos venosos e relatando ver estranhos no corredor; sua filha Beatriz chora temendo que o pai 'tenha ficado louco', e a enfermagem solicita avaliação psicológica urgente.",
      objective: "Atuar em Psicologia Hospitalar na UTI: manejar à beira-leito paciente idoso com delirium hiperativo, diferenciar delirium orgânico de quadro psiquiátrico/depressivo junto à equipe interdisciplinar, acolher e psicoeducar familiares no horário de visita/boletim, propor medidas não farmacológicas de reorientação e prevenir a Síndrome Pós-UTI (PICS e PICS-F).",
      turns: [
        {
          speaker: "Sr. Antônio (Leito 04)",
          context: "Intervenção à beira-leito — manejo de delirium hiperativo com segurança e acolhimento",
          dialogue: "[Sem óculos e sem aparelho auditivo, inquieto no leito, segurando a grade e olhando assustado para o monitor.] Onde é que vocês me trouxeram?! Essa delegacia está cheia de gente me vigiando! Tira esse fio do meu braço que eu preciso ir para casa buscar minha esposa, estão me prendendo aqui!",
          prompt: "Como abordar o Sr. Antônio à beira-leito neste episódio de delirium hiperativo?",
          options: [
            {
              text: "Sr. Antônio, o senhor não está numa delegacia, pare de falar besteira e solte essa grade! Se o senhor continuar puxando o acesso, a enfermagem vai ter que amarrar seus braços na cama.",
              quality: "poor",
              points: 0,
              feedback: "Confrontar de forma ríspida e ameaçar com contenção mecânica amplifica o pânico, piora a agitação do delirium e fere os princípios éticos da humanização e segurança do paciente em UTI."
            },
            {
              text: "[Aproxima-se devagar no campo visual dele, em tom calmo, claro e pausado.] Sr. Antônio, eu sou o(a) psicólogo(a) aqui do hospital. Dá para ver que o senhor está muito assustado e confuso agora, e eu estou aqui para ajudar o senhor a ficar seguro. O senhor não está preso numa delegacia: o senhor fez uma cirurgia no coração, está na UTI sendo cuidado, e a sua filha Beatriz vem visitar o senhor hoje. Posso chamar a enfermeira para checar se tem alguma dor ou incômodo nesse braço e trazer seus óculos?",
              quality: "best",
              points: 2,
              feedback: "Conduta exemplar à beira-leito! Validar o medo sem concordar com a falsa percepção, usar voz calma, apresentar-se claramente, oferecer ancoragem suave na realidade e verificar dor e déficits sensoriais (óculos/audição) reduz agitação e preserva a dignidade."
            },
            {
              text: "Calma, Sr. Antônio, eu sei que os guardas da delegacia estão incomodando o senhor, mas vamos esperar mais um pouquinho aqui na cela que daqui a pouco o delegado libera o senhor para ir buscar sua esposa.",
              quality: "ok",
              points: 1,
              feedback: "Manter tom calmo ajuda a não confrontar agressivamente, mas entrar e confirmar o conteúdo delirante ('guardas', 'cela') aprofunda a desorientação e pode aumentar o terror do paciente em delirium."
            }
          ]
        },
        {
          speaker: "Técnico de Enfermagem (passagem de plantão)",
          context: "Comunicação interdisciplinar — diferenciando delirium orgânico de quadro psiquiátrico primário",
          dialogue: "Olha, acho que o Sr. Antônio desenvolveu uma demência súbita ou um surto psicótico com depressão, porque ontem de tarde ele conversou certinho comigo, hoje de manhã ficou super sonolento e agora à tarde começou a agitar e falar de delegacia. Acho que precisa de psicoterapia intensiva para aceitar a internação.",
          prompt: "Como contribuir tecnicamente junto à equipe multiprofissional na diferenciação diagnóstica?",
          options: [
            {
              text: "Esse início agudo e esse curso flutuante — lúcido ontem, sonolento de manhã e agitado agora, com alteração de atenção e percepção — são características clássicas de delirium, uma disfunção cerebral aguda de causa orgânica e multifatorial muito comum na UTI (ligada à infecção, pós-operatório, medicações e privação de sono), e não de demência crônica ou transtorno psiquiátrico primário. É essencial alinharmos com a equipe médica a investigação das causas clínicas reversíveis junto às nossas medidas não farmacológicas de reorientação.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Na Psicologia Hospitalar, diferenciar delirium de demência ou transtorno psiquiátrico/depressivo evita erros de manejo, agiliza o tratamento da causa orgânica subjacente e posiciona o psicólogo como parceiro técnico da equipe de UTI."
            },
            {
              text: "Realmente pode ser uma depressão grave reagindo à cirurgia cardíaca; vou fazer sessões diárias de escuta profunda para elaborar o luto da perda de autonomia dele enquanto ele fica aqui.",
              quality: "ok",
              points: 1,
              feedback: "Embora o pós-operatório gere sofrimento emocional, tratar um quadro agudo e flutuante de delirium como depressão ou tentar psicoterapia exploratória profunda em paciente desorientado ignora a prioridade clínica e diagnóstica."
            },
            {
              text: "Como isso parece ser um surto psiquiátrico, a Psicologia não deve intervir; o melhor é manter o paciente sedado continuamente até o dia da alta da UTI para evitar agitação.",
              quality: "poor",
              points: 0,
              feedback: "Sugerir sedação contínua desnecessária agrava o delirium, prolonga a ventilação e o tempo de UTI e omite o papel fundamental da Psicologia na avaliação, manejo ambiental e suporte à família."
            }
          ]
        },
        {
          speaker: "Beatriz (filha de Sr. Antônio, no corredor da UTI)",
          context: "Acolhimento familiar no horário de visita e psicoeducação sobre delirium",
          dialogue: "[Chorando muito antes de entrar no box.] Meu pai sempre foi um homem lúcido, professor aposentado! Ontem ele me chamou pelo nome da irmã dele e não sabia onde estava. Ele ficou louco para sempre? Será que a culpa foi nossa por termos autorizado essa cirurgia?",
          prompt: "Como acolher Beatriz e prepará-la para a visita ao pai?",
          options: [
            {
              text: "Beatriz, você precisa secar as lágrimas e se mostrar forte antes de entrar, porque se o seu pai te vir chorando ele vai ficar ainda mais agitado e pode piorar do coração.",
              quality: "ok",
              points: 1,
              feedback: "Orientar sobre uma postura calma na visita tem fundamento, mas reprimir o choro da filha sem acolher seu susto e culpa invalida sua dor e gera ainda mais tensão emocional."
            },
            {
              text: "Imagino o susto imenso que é ver seu pai, sempre tão lúcido, falando coisas confusas assim — e é muito humano a culpa aparecer nesse momento, mas vocês não causaram isso. O que ele está apresentando se chama delirium: um estado de confusão agudo e muito frequente na UTI, provocado pelo impacto físico da infecção, da cirurgia e do ambiente intenso, e geralmente transitório conforme o corpo se recupera. Não significa que ele 'ficou louco'. Sua voz conhecida e calma ajuda muito: ao entrar, diga seu nome, segure a mão dele, fale frases curtas e evite discutir se ele trocar datas.",
              quality: "best",
              points: 2,
              feedback: "Excelente intervenção com a família! Acolheu a angústia e a culpa, ofereceu psicoeducação clara e acessível diferenciando delirium de 'loucura' permanente e empoderou Beatriz com orientações concretas para ser uma âncora afetiva na visita."
            },
            {
              text: "Infelizmente, em pacientes acima de 70 anos na UTI, quando começa esse tipo de confusão mental dificilmente a memória volta ao normal; é melhor você já ir se preparando para ele precisar de cuidados permanentes.",
              quality: "poor",
              points: 0,
              feedback: "Dar um prognóstico catastrófico e incorreto (confundindo delirium potencialmente reversível com demência definitiva) gera desespero desnecessário e ultrapassa os limites éticos da comunicação de informações clínicas."
            }
          ]
        },
        {
          speaker: "Enfermeira Líder da UTI (reunião multidisciplinar)",
          context: "Prevenção e manejo — medidas não farmacológicas baseadas em evidências na UTI",
          dialogue: "A equipe médica ajustou o antibiótico e revisou as medicações que podem piorar a confusão do Leito 04. Além da conduta medicamentosa, quais medidas não farmacológicas a Psicologia recomenda integrarmos no plano de cuidados diário do Sr. Antônio?",
          prompt: "Qual conjunto de medidas não farmacológicas é respaldado pelas diretrizes atuais de manejo do delirium em UTI?",
          options: [
            {
              text: "Manter as luzes do box acesas 24 horas para observá-lo melhor, restringir as visitas da família para evitar estímulos emocionais e manter o paciente totalmente imóvel no leito.",
              quality: "poor",
              points: 0,
              feedback: "Iluminação constante à noite, isolamento familiar e imobilismo são fatores de risco clássicos que agravam e prolongam o delirium na UTI."
            },
            {
              text: "Podemos deixar a televisão ligada o dia inteiro no volume médio para distraí-lo e pedir para a equipe perguntar de hora em hora qual é a data de hoje para testar se a memória melhorou.",
              quality: "ok",
              points: 1,
              feedback: "Excesso de ruído contínuo pode sobrecarregar o paciente, e fazer 'testes' repetitivos de memória tende a gerar constrangimento e frustração em vez de reorientação acolhedora."
            },
            {
              text: "Seguindo diretrizes multiprofissionais como o pacote ABCDEF, vale priorizar: devolver os óculos e o aparelho auditivo dele, garantir iluminação natural de dia e redução de ruído e luz à noite para proteger o ciclo sono-vigília, posicionar relógio e calendário visíveis no box, fazer reorientação verbal gentil a cada cuidado, incentivar visitas orientadas da família com objetos afetivos e apoiar a mobilização precoce assim que liberada clinicamente.",
              quality: "best",
              points: 2,
              feedback: "Excelente contribuição interdisciplinar! Reúne as principais intervenções não farmacológicas baseadas em evidências (correção sensorial, higiene do sono, reorientação ambiental, participação familiar e mobilização precoce) que reduzem duração e gravidade do delirium."
            }
          ]
        },
        {
          speaker: "Sr. Antônio e Beatriz (pré-alta da UTI para a enfermaria)",
          context: "Fechamento — reconstrução narrativa e prevenção da Síndrome Pós-UTI (PICS e PICS-F)",
          dialogue: "[Cinco dias depois, infecção controlada e paciente lúcido.] Sr. Antônio: 'Doutor(a), estou aliviado de ir para o quarto, mas tenho vergonha de contar: eu lembro de flashes horríveis achando que estava preso e ia morrer... ainda tenho pesadelos e medo de fechar os olhos.' Beatriz: 'E eu também não consigo mais dormir direito desde que ele internou, fico em alerta o tempo todo.'",
          prompt: "Como atuar na prevenção e no cuidado da Síndrome Pós-UTI no paciente (PICS) e na família (PICS-F)?",
          options: [
            {
              text: "O que vocês dois estão relatando é mais comum do que imaginam e merece cuidado, sem vergonha alguma. Sr. Antônio, essas memórias fragmentadas e assustadoras fazem parte do delirium na UTI; podemos reconstruir juntos, com calma, a linha do tempo real do que aconteceu nesses dias — como fazemos na lógica do diário de UTI — para ajudar sua mente a diferenciar o que foi sintoma do que foi realidade. E, Beatriz, familiares também podem desenvolver estresse pós-UTI (PICS-F). Vamos acompanhar vocês na enfermaria, rastrear sintomas de ansiedade e estresse pós-traumático e já planejar o seguimento psicológico pós-alta.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento em Psicologia Hospitalar! Normaliza as memórias delirantes sem minimizá-las, promove a reconstrução narrativa protetora contra TEPT (Síndrome Pós-UTI/PICS), reconhece o adoecimento do cuidador (PICS-F) e garante continuidade do cuidado na transição para a enfermaria e pós-alta."
            },
            {
              text: "Sr. Antônio, o melhor agora é esquecer esses pesadelos e não falar mais na UTI; o importante é que o coração está bem e logo o senhor vai para casa.",
              quality: "poor",
              points: 0,
              feedback: "Silenciar as memórias traumáticas e focar apenas na alta orgânica ignora a Síndrome Pós-UTI (PICS), deixando paciente e familiar vulneráveis a TEPT, depressão e ansiedade crônica após a internação."
            },
            {
              text: "É normal ter alguns pesadelos logo após sair da UTI; se isso ainda estiver incomodando daqui a uns três meses em casa, vocês procuram um psicólogo no posto de saúde.",
              quality: "ok",
              points: 1,
              feedback: "Normalizar o sintoma alivia parcialmente, mas postergar toda a intervenção por meses desperdiça a janela preventiva de ouro na transição UTI-enfermaria para reconstrução narrativa e acolhimento da PICS e PICS-F."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Psicologia Hospitalar na UTI, você articulou clínica e trabalho em equipe com excelência: manejo acolhedor e seguro do delirium hiperativo à beira-leito, diferenciação diagnóstica interdisciplinar frente a quadros psiquiátricos ou demenciais, psicoeducação e suporte à família na visita, medidas não farmacológicas de reorientação (pacote ABCDEF) e prevenção ativa da Síndrome Pós-UTI no paciente (PICS) e na família (PICS-F)."
    }
  );
})();
