(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-beh-habitos",
      title: "Matheus e o Ciclo da Procrastinação no TCC",
      patientName: "Matheus, 23 anos",
      patientEmoji: "⏳",
      approachId: "behaviorismo",
      approachName: "Behaviorismo",
      difficulty: "facil",
      summary: "Matheus, graduando em Engenharia Civil de 23 anos, precisa entregar o Trabalho de Conclusão de Curso em dois meses, mas passa as noites travado diante da tela em branco, alternando entre vídeos curtos no celular e arrumações desnecessárias do quarto. Ele chega à sessão chamando a si mesmo de preguiçoso e dizendo que lhe falta 'força de vontade'.",
      objective: "Conduzir análise funcional (A-B-C) da procrastinação mantida por reforçamento negativo imediato, explicar o desconto hiperbólico entre reforçadores imediatos e atrasados, planejar controle de estímulos antecedentes, aplicar modelagem por aproximações sucessivas e estruturar autocontrole skinneriano sem culpabilização moral.",
      turns: [
        {
          speaker: "Matheus",
          context: "Início da sessão — relato de procrastinação crônica e explicação mentalista baseada em culpa",
          dialogue: "Eu sou um caso perdido mesmo. Todo dia às oito da noite eu abro o arquivo do TCC no notebook, encaro a página em branco, dá um aperto horrível no estômago pensando que não vou saber escrever nada direito, e cinco minutos depois já estou rolando vídeos no celular ou organizando meus cadernos por cor. Na hora dá até um alívio, mas à meia-noite eu me sinto um preguiçoso sem força de vontade.",
          prompt: "Como responder a partir da Análise do Comportamento para substituir a culpabilização moral pela análise funcional A-B-C?",
          options: [
            {
              text: "O seu comportamento de pegar o celular é claramente uma resposta de esquiva mantida por reforçamento negativo. Para mudar isso, você precisa parar de se chamar de preguiçoso e focar na sua contingência tríplice todos os dias.",
              quality: "ok",
              points: 1,
              feedback: "A leitura funcional está tecnicamente correta, mas despejar jargões analítico-comportamentais de forma abrupta sem construir a análise junto com o cliente reduz o engajamento e a compreensão prática."
            },
            {
              text: "Em vez de chamar isso de preguiça ou falta de força de vontade, vamos olhar para o que acontece nessa sequência concreta: abrir a página em branco gera um mal-estar intenso (antecedente); pegar o celular ou arrumar o quarto (comportamento) corta imediatamente esse desconforto (consequência). Quando um comportamento traz alívio rápido, ele fica mais provável de se repetir — é assim que o ciclo se mantém.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Análise do Comportamento abandona rótulos mentalistas e culpabilizantes ('preguiça', 'força de vontade') e mapeia de modo acessível a contingência tríplice A-B-C, revelando a procrastinação como resposta de fuga-esquiva mantida por reforçamento negativo imediato."
            },
            {
              text: "Realmente falta disciplina e força de vontade nesse momento, Matheus. Se você se comprometer de verdade consigo mesmo e lembrar o quanto o diploma é importante, vai conseguir vencer a preguiça.",
              quality: "poor",
              points: 0,
              feedback: "Atribuir o comportamento a supostos defeitos internos como 'falta de disciplina' ou 'preguiça' é mentalismo, aumenta a aversividade associada ao estudo e não altera as contingências ambientais que mantêm o padrão."
            }
          ]
        },
        {
          speaker: "Matheus",
          context: "Compreendendo por que consequências imediatas vencem metas futuras importantes",
          dialogue: "Nossa, faz muito sentido ver o alívio imediato como parte do problema. Mas tem uma coisa que ainda me intriga: eu sei racionalmente que me formar vale mil vezes mais do que assistir a vídeos curtos. Por que, na hora H, o meu comportamento sempre vai para o celular em vez de ir para o TCC?",
          prompt: "Qual explicação analítico-comportamental esclarece essa competição entre reforçadores imediatos e atrasados?",
          options: [
            {
              text: "Porque no fundo talvez você tenha um desejo inconsciente de não se formar e de sabotar a transição para o mercado de trabalho adulto.",
              quality: "poor",
              points: 0,
              feedback: "Inferir autossabotagem inconsciente foge da epistemologia behaviorista radical e ignora uma lei empírica bem estabelecida sobre como o atraso do reforço controla a escolha."
            },
            {
              text: "Porque o celular vicia o cérebro e o TCC é chato; então você precisa aprender a gostar mais de escrever trabalhos acadêmicos do que de assistir a vídeos.",
              quality: "ok",
              points: 1,
              feedback: "Embora reconheça a diferença de atratividade entre os estímulos, a resposta simplifica demais o fenômeno e sugere 'forçar-se a gostar', sem explicar o papel decisivo da contiguidade temporal e do atraso das consequências."
            },
            {
              text: "Na Análise do Comportamento observamos o chamado desconto hiperbólico: quanto mais distante no tempo está uma consequência, menor é o poder dela de controlar o nosso comportamento agora. O diploma é um reforçador enorme, mas está a meses de distância; já o alívio da ansiedade e a novidade constante dos vídeos chegam em segundos, ganhando fácil a disputa no presente.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O conceito de desconto hiperbólico (estudado por Rachlin, Ainslie e na economia comportamental) explica com precisão por que reforçadores menores e imediatos superam reforçadores maiores e atrasados — mostrando que o problema está na arquitetura temporal das contingências, não no caráter do estudante."
            }
          ]
        },
        {
          speaker: "Matheus",
          context: "Planejando autocontrole skinneriano e controle de estímulos antecedentes",
          dialogue: "Entendi! Então o jogo está desequilibrado na hora em que eu sento no quarto. Meu plano para hoje à noite era testar a minha resistência: deixar o celular bem ali do lado do notebook, na mesma escrivaninha onde eu jogo videogame, e me obrigar a não tocar nele enquanto escrevo.",
          prompt: "Como orientar Matheus segundo o conceito skinneriano de autocontrole e controle de estímulos antecedentes?",
          options: [
            {
              text: "No behaviorismo, autocontrole não é fazer força para resistir a uma tentação bem na sua frente, mas mudar o ambiente antes da hora H para tornar o comportamento desejado mais fácil e o concorrente mais custoso. Que tal deixar o celular desligado em outro cômodo, usar um bloqueador de abas e ir escrever na biblioteca ou em outra mesa que não esteja associada a jogos e lazer?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Em Skinner, autocontrole consiste em emitir uma resposta controladora que manipula variáveis ambientais antecedentes (controle de estímulos e aumento do custo de resposta dos distratores) para aumentar a probabilidade da resposta controlada."
            },
            {
              text: "Boa ideia! Deixar o celular ao lado vai servir como um treino diário de resistência psicológica; se você não ceder, sua força interior vai ficar mais resistente a qualquer distração.",
              quality: "poor",
              points: 0,
              feedback: "Manter estímulos discriminativos altamente salientes para comportamentos concorrentes no mesmo ambiente associado ao lazer aumenta drasticamente a probabilidade de fuga-esquiva, em vez de fortalecer o estudo."
            },
            {
              text: "Você pode manter a mesma escrivaninha do quarto, desde que feche os jogos antes e prometa para si mesmo que só vai olhar o celular quando terminar o capítulo inteiro.",
              quality: "ok",
              points: 1,
              feedback: "Fechar os jogos ajuda um pouco, mas manter o mesmo contexto discriminativo de lazer e depender de promessas verbais para uma meta distante ('capítulo inteiro') oferece controle ambiental insuficiente."
            }
          ]
        },
        {
          speaker: "Matheus",
          context: "Modelagem por aproximações sucessivas para vencer a aversividade inicial da escrita",
          dialogue: "Gostei da ideia de ir para a biblioteca sem o celular no bolso. Só que eu já me conheço: eu costumo colocar a meta de só levantar da cadeira quando tiver cinco páginas perfeitas e bem revisadas da revisão bibliográfica. Aí eu travo já na primeira frase e bate o desespero de novo.",
          prompt: "Como aplicar o princípio da modelagem (shaping) para tornar o início da escrita viável?",
          options: [
            {
              text: "Cinco páginas realmente é puxado; vamos reduzir logo para duas páginas prontas e revisadas por dia, todos os dias, para você manter um ritmo acelerado até o prazo final.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir a meta vai na direção certa, mas exigir duas páginas já prontas e revisadas ainda mantém alto custo de resposta e exigência perfeccionista para alguém cujo repertório atual está zerado por esquiva."
            },
            {
              text: "Como o prazo de dois meses está apertado, você precisa suportar esse desespero inicial e permanecer na cadeira até fechar as cinco páginas; só assim vai aprender a produzir sob pressão.",
              quality: "poor",
              points: 0,
              feedback: "Exigir o desempenho terminal de uma só vez transforma a biblioteca em um novo estímulo aversivo condicionado, elevando o risco de abandono e reforçando a associação entre escrita e sofrimento intenso."
            },
            {
              text: "Quando a exigência é 'cinco páginas perfeitas', a tarefa vira um paredão aversivo e a esquiva dispara. Vamos usar modelagem por aproximações sucessivas: começar por um degrau bem menor e concreto — por exemplo, ficar 20 minutos escrevendo um rascunho livre de três tópicos ou 150 palavras, com a regra explícita de não editar enquanto escreve — e só aumentar o critério gradualmente à medida que o hábito se consolidar.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A modelagem (reforçamento diferencial de aproximações sucessivas) seleciona uma resposta inicial já presente no repertório do cliente, reduz o custo e a aversividade da tarefa (separando escrever de revisar) e constrói o desempenho complexo passo a passo."
            }
          ]
        },
        {
          speaker: "Matheus",
          context: "Fechamento — programando reforçadores imediatos contingentes para sustentar o repertório",
          dialogue: "Vinte minutos de rascunho livre na biblioteca parece algo que eu realmente consigo cumprir já amanhã. Mas como eu garanto que vou continuar fazendo isso nas próximas semanas, já que a nota do TCC ainda vai demorar dois meses e eu nem sempre acordo motivado?",
          prompt: "Como estruturar contingências de reforçamento para manter o comportamento ao longo das semanas?",
          options: [
            {
              text: "Você precisa esperar acordar motivado todos os dias; se não estiver inspirado para escrever, melhor deixar para outro dia para não produzir um texto sem qualidade.",
              quality: "poor",
              points: 0,
              feedback: "Condicionar a ação à presença prévia de 'motivação' ou 'inspiração' mantém o comportamento sob controle de estados emocionais flutuantes e fortalece o padrão de procrastinação."
            },
            {
              text: "Como o diploma está distante, vamos trazer consequências reforçadoras para perto de cada bloco cumprido: marcar o avanço em um registro visual diário, liberar um café especial ou um episódio de série apenas depois de concluir os 20 minutos (princípio de Premack) e combinar entregas parciais curtas com o orientador para receber feedback frequente.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Aproximar o reforço da resposta mediante feedback visual imediato, uso contingente de atividades de alta probabilidade (Princípio de Premack) e metas intermediárias com o orientador neutraliza o desconto hiperbólico e consolida o repertório de estudo."
            },
            {
              text: "Crie uma multa severa para si mesmo: toda vez que falhar um dia, proíba-se de ver amigos ou fazer qualquer coisa prazerosa durante a semana inteira.",
              quality: "ok",
              points: 1,
              feedback: "Embora consequências punitivas possam suprimir temporariamente uma falha, a punição gera subprodutos emocionais aversivos, aumenta a fuga do planejamento e é muito menos eficaz a longo prazo do que esquemas bem desenhados de reforçamento positivo."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Behaviorismo, você substituiu explicações mentalistas culpabilizantes pela análise funcional A-B-C da procrastinação (fuga-esquiva mantida por reforçamento negativo), esclareceu o desconto hiperbólico, estruturou autocontrole skinneriano via controle de estímulos antecedentes, aplicou modelagem em micro-etapas e programou reforçadores imediatos contingentes para sustentar o novo hábito."
    },
    {
      id: "case-hum-luto",
      title: "Sérgio Diante da Perda e da Finitude",
      patientName: "Sérgio, 54 anos",
      patientEmoji: "🕯️",
      approachId: "humanismo",
      approachName: "Humanismo & Existencial",
      difficulty: "medio",
      summary: "Sérgio, professor de história de 54 anos, perdeu a esposa Helena há cinco meses após um longo tratamento contra o câncer. Pressionado por parentes e colegas a 'virar a página' e 'seguir em frente logo', ele relata um silêncio opressor em casa e uma consciência aguda da própria finitude.",
      objective: "Exercer presença terapêutica autêntica e congruente sem patologizar o luto, sustentar a angústia existencial diante da morte segundo Irvin Yalom, abrir espaço para valores de atitude frente ao sofrimento inevitável segundo Viktor Frankl e facilitar a ressignificação do vínculo rumo a novos sentidos.",
      turns: [
        {
          speaker: "Sérgio",
          context: "Acolhimento inicial — pressão social para superar rápido e receio de patologização",
          dialogue: "Eu estou cansado de ouvir as pessoas dizerem que 'ela descansou', que 'o tempo cura tudo' e que já faz cinco meses, então eu deveria estar reagindo melhor. Ontem eu vi a xícara de café da Helena no armário e chorei por quase uma hora. Sendo sincero, doutor, será que eu estou ficando doente por não conseguir virar a página?",
          prompt: "Como responder com presença terapêutica autêntica dentro da abordagem Humanista-Existencial?",
          options: [
            {
              text: "Não há nada de doente em chorar diante da xícara de alguém com quem você dividiu a vida, Sérgio. Cinco meses é muito pouco diante de uma história inteira, e deve ser solitário sentir que precisa apressar a sua dor para deixar os outros confortáveis. Aqui você não precisa fingir força nem virar página nenhuma — podemos estar com essa saudade no tempo que ela pede.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A postura rogeriana combina empatia profunda, consideração positiva incondicional e congruência, despatologizando o luto normal e oferecendo um encontro humano genuíno livre de frases feitas."
            },
            {
              text: "Fique tranquilo, o luto normal dura até um ano segundo os manuais diagnósticos, então aos cinco meses você ainda está dentro do prazo esperado e não preenche critério para transtorno.",
              quality: "ok",
              points: 1,
              feedback: "Esclarecer que não se trata de transtorno pode aliviar momentaneamente, mas responder de maneira puramente nosográfica distancia o encontro relacional e reduz uma experiência existencial profunda a um cronômetro diagnóstico."
            },
            {
              text: "Realmente a Helena descansou depois de tanto sofrimento, Sérgio. Talvez guardar a xícara dela no fundo do armário e se concentrar só no trabalho ajude você a sofrer menos e seguir adiante mais rápido.",
              quality: "poor",
              points: 0,
              feedback: "Repetir clichês consoladores e prescrever evitação emocional invalida a vivência singular de Sérgio e reproduz exatamente a pressão social que o está fazendo sentir-se incompreendido."
            }
          ]
        },
        {
          speaker: "Sérgio",
          context: "Encontro com a angústia existencial diante da morte e da finitude (Yalom)",
          dialogue: "Alivia tanto ouvir que não preciso correr... Sabe o que mais me assusta, além da falta dela? É que a morte da Helena rasgou uma espécie de cortina. Eu sempre soube racionalmente que todos morremos, mas agora eu sinto no corpo inteiro o quanto tudo é frágil, o quanto o meu próprio tempo está passando e como estamos sozinhos diante do fim.",
          prompt: "Como sustentar essa abertura para a angústia existencial segundo Irvin Yalom?",
          options: [
            {
              text: "É natural ficar pensando demais na morte depois de um luto, mas ficar preso nesses pensamentos filosóficos só aumenta a tristeza; vamos focar em organizar a sua rotina prática da semana.",
              quality: "ok",
              points: 1,
              feedback: "Cuidar da rotina tem valor em momentos adequados, porém desviar rapidamente da angústia da finitude sinaliza ao cliente que o terapeuta não tolera permanecer diante dessa questão central."
            },
            {
              text: "Você tem só 54 anos, tem saúde e ainda vai viver muitos anos pela frente. Não faz sentido se angustiar agora com a própria morte quando há tanta vida para aproveitar.",
              quality: "poor",
              points: 0,
              feedback: "Tentar tranquilizar com garantias ilusórias sobre o futuro nega uma preocupação existencial fundamental (a morte, em Yalom) e fecha o espaço de autenticidade que Sérgio acabou de abrir."
            },
            {
              text: "A perda de alguém tão próximo costuma mesmo desfazer aquela ilusão cotidiana de que temos todo o tempo do mundo. É vertiginoso ficar frente a frente com a nossa finitude e vulnerabilidade. Permanecendo um pouco junto dessa lucidez difícil, o que essa consciência da brevidade da vida tem feito ecoar em você hoje?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Na psicoterapia existencial de Irvin Yalom, a consciência visceral da morte, embora gere angústia, não é um erro a ser anestesiado: acolhida em presença genuína, pode atuar como um 'despertar' para uma existência mais lúcida e autêntica."
            }
          ]
        },
        {
          speaker: "Sérgio",
          context: "Sofrimento inevitável e valores de atitude na Logoterapia (Viktor Frankl)",
          dialogue: "O que ecoa em mim é uma revolta misturada com impotência. Eu fiz tudo o que estava ao meu alcance, levei a Helena aos melhores médicos, fiquei no hospital até o último minuto — e ainda assim não pude salvá-la. Quando você não consegue mudar um fato tão brutal, sobra algum sentido possível ou é tudo apenas dor vazia?",
          prompt: "Como dialogar com essa pergunta à luz de Viktor Frankl e dos valores de atitude?",
          options: [
            {
              text: "Tudo acontece por uma razão maior, Sérgio. Mesmo que você ainda não veja, essa perda veio para te ensinar uma lição importante e te tornar uma pessoa mais forte.",
              quality: "poor",
              points: 0,
              feedback: "Impor justificativas prontas ou romantizar a perda ('tudo acontece por uma razão') viola a ética existencial e contradiz Frankl, para quem o sentido não é uma justificativa mágica do mal, mas uma resposta singular e livre do sujeito."
            },
            {
              text: "Não há nada que torne a morte da Helena boa ou justificável, e a sua impotência diante do que não pôde ser evitado é real. Mesmo assim, quando não podemos mais mudar o destino, ainda nos resta a liberdade de escolher a postura com que atravessamos essa dor — o modo como você permaneceu presente até o último minuto já revela uma dignidade e um amor que a morte não apagou.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Viktor Frankl ensina que, diante do sofrimento inevitável, realizam-se os 'valores de atitude': não se trata de buscar sentido na morte em si, mas na postura digna, corajosa e fiel aos próprios valores com que o ser humano responde ao irremediável."
            },
            {
              text: "Viktor Frankl diz que o sentido da vida pode ser encontrado no sofrimento inevitável através dos valores de atitude. Tente listar três sentidos positivos que você pode extrair desse luto hoje.",
              quality: "ok",
              points: 1,
              feedback: "A referência teórica está correta, porém aplicar o conceito de forma prescritiva e intelectualizada ('liste três sentidos positivos hoje') pressiona o enlutado e soa artificial diante de uma dor ainda viva."
            }
          ]
        },
        {
          speaker: "Sérgio",
          context: "Elaboração da culpa e integração da memória sem apagar o vínculo",
          dialogue: "Falar do cuidado que tivemos me emociona... Só que nessa semana aconteceu algo que me deixou culpado: um aluno contou uma piada na aula e eu dei uma risada sincera. Cinco segundos depois veio um peso enorme, como se rir ou sentir algum alívio fosse trair a memória da Helena.",
          prompt: "Como ajudar Sérgio a explorar essa culpa e ressignificar a continuidade simbólica do vínculo?",
          options: [
            {
              text: "Essa culpa parece falar justamente do quanto a lealdade e o amor por ela continuam vivos em você. Ao mesmo tempo, será que honrar a Helena precisa significar proibir-se de viver, ou existe um jeito de levar a história e a marca dela dentro de você também nos momentos em que a vida volta a respirar?",
              quality: "best",
              points: 2,
              feedback: "Ótima intervenção! A abordagem humanista-existencial acolhe o significado relacional da culpa (lealdade afetiva) e abre espaço para a integração da perda: elaborar o luto não significa apagar quem partiu, mas transformar o lugar simbólico do vínculo na própria vida."
            },
            {
              text: "Você não precisa sentir culpa por rir, Sérgio; a Helena com certeza iria querer ver você feliz e dando risada de novo, então tire esse peso da cabeça imediatamente.",
              quality: "poor",
              points: 0,
              feedback: "Falar em nome da pessoa falecida ('ela iria querer') e ordenar que o cliente 'tire a culpa da cabeça' atropela o processo de elaboração interna e substitui a reflexão autônoma por uma resposta pronta."
            },
            {
              text: "Sentir culpa nos momentos de alívio é uma etapa esperada do processo de luto. Com o tempo essa sensação vai diminuir naturalmente conforme você se adaptar à ausência dela.",
              quality: "ok",
              points: 1,
              feedback: "Normalizar a vivência traz algum conforto, mas perde a riqueza fenomenológica de explorar com Sérgio o que representa, para ele, manter o vínculo vivo sem precisar paralisar a própria existência."
            }
          ]
        },
        {
          speaker: "Sérgio",
          context: "Fechamento — passos graduais para novos sentidos sem forçar uma falsa normalidade",
          dialogue: "Levar a marca dela comigo, em vez de achar que viver é apagá-la... isso me toca fundo. Meus filhos têm insistido para fazermos um almoço simples no domingo, e também pensei em organizar os álbuns de fotografia que ela tanto amava, mas ainda fico dividido entre o medo de forçar normalidade e o medo de me fechar para sempre.",
          prompt: "Como encerrar a sessão honrando a autonomia de Sérgio e abrindo espaço para novos sentidos?",
          options: [
            {
              text: "Já que você pensou nos dois, que tal se comprometer a fazer o almoço neste domingo e também começar a organizar os álbuns ainda hoje à noite para não recuar?",
              quality: "ok",
              points: 1,
              feedback: "Aproveitar o movimento do cliente é compreensível, mas empurrar tarefas fechadas ignora a ambivalência que ele acabou de expressar e reduz a escolha autêntica a uma cobrança."
            },
            {
              text: "Essa divisão entre não querer forçar uma normalidade falsa e não desejar o isolamento definitivo mostra que você está escutando a si mesmo com honestidade. Não precisa ser tudo de uma vez: o que pareceria um gesto pequeno e verdadeiro para você nesta semana — talvez conversar com seus filhos sobre como seria esse encontro no seu ritmo, ou apenas abrir um álbum quando sentir vontade — sem perder a liberdade de recuar se doer demais?",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Respeita a autonomia e o ritmo singular de Sérgio, integra a ambivalência e favorece o reencontro gradual com valores vivenciais (vínculo com os filhos) e criativos (memória dos álbuns) sem apagar o luto nem impor metas rígidas."
            },
            {
              text: "Se ainda está dividido, é sinal de que ainda não está pronto. Melhor evitar os almoços em família e não mexer nos álbuns até sentir que a dor passou completamente.",
              quality: "poor",
              points: 0,
              feedback: "Aguardar que toda dor desapareça para retomar vínculos significativos reforça o isolamento existencial e desconsidera que saudade e abertura para novos sentidos podem coexistir."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento Humanista-Existencial, você cultivou presença autêntica sem patologizar o luto, sustentou o encontro lúcido com a angústia da finitude (Yalom), abriu espaço para valores de atitude diante do sofrimento inevitável (Frankl), acolheu a culpa como expressão de vínculo e apoiou passos autônomos e graduais rumo a novos sentidos."
    },
    {
      id: "case-jung-sonhos",
      title: "Paula e o Sonho da Casa Submersa",
      patientName: "Paula, 36 anos",
      patientEmoji: "🌙",
      approachId: "jung",
      approachName: "Psicologia Analítica",
      difficulty: "medio",
      summary: "Paula, arquiteta de 36 anos conhecida pela racionalidade impecável e controle rígido de sua rotina, busca análise após crises recorrentes de irritação no casamento e um sonho que se repete há semanas: ela tenta vedar as janelas de uma casa de vidro moderna enquanto uma água escura sobe pelo porão e um desconhecido a chama de dentro da inundação.",
      objective: "Conduzir o trabalho clínico junguiano com sonhos priorizando associações pessoais antes de qualquer amplificação, compreender a função compensatória do inconsciente frente à unilateralidade consciente, diferenciar nível objetivo e subjetivo na leitura de projeções de Animus e complexos e introduzir eticamente a imaginação ativa.",
      turns: [
        {
          speaker: "Paula",
          context: "Início da sessão — relato do sonho recorrente e pedido por uma decodificação pronta",
          dialogue: "Sonhei pela terceira vez com aquela mesma cena: estou dentro de uma casa de vidro moderníssima, tentando vedar freneticamente todas as janelas porque uma água escura começa a subir pelo porão. Lá embaixo, meio submerso, um homem que não conheço me chama pelo nome e estende a mão. Acordo tensa e suando. Me diga logo: o que significa água e porão no simbolismo de Jung?",
          prompt: "Qual é o primeiro passo metodológico correto no trabalho junguiano com sonhos?",
          options: [
            {
              text: "Na Psicologia Analítica, a água sempre representa o inconsciente coletivo, o porão é o passado reprimido e o homem desconhecido é automaticamente o seu Animus pedindo casamento interior.",
              quality: "poor",
              points: 0,
              feedback: "Aplicar um 'dicionário fixo de símbolos' contraria frontalmente o método de Jung, que insistia em abandonar pressupostos teóricos prévios e partir da vivência singular da sonhadora para não violentar o símbolo vivo."
            },
            {
              text: "Água e porão costumam ter paralelos simbólicos ligados às profundezas psíquicas, mas antes de falarmos de teoria gostaria que você me dissesse em uma frase o que acha que esse sonho quer te avisar.",
              quality: "ok",
              points: 1,
              feedback: "Evitar a tradução fechada já é positivo, porém pedir uma síntese racional imediata ('o que o sonho quer avisar') mantém Paula na atitude intelectual habitual em vez de colher suas associações afetivas com cada imagem."
            },
            {
              text: "Em vez de usar um dicionário pronto de símbolos, na abordagem junguiana o sonho pertence antes de tudo à sua história viva. Vamos circular devagar pelas imagens que mais te marcaram: o que essa casa de vidro, o esforço de vedar as janelas, a água escura do porão e esse desconhecido evocam em você — memórias, sensações corporais ou atmosferas?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Jung recomenda colher exaustivamente as associações pessoais e o contexto afetivo do sonhador (circunambulação da imagem) antes de recorrer a qualquer amplificação simbólica ou paralelos mitológicos."
            }
          ]
        },
        {
          speaker: "Paula",
          context: "Função compensatória do sonho frente à atitude consciente unilateral",
          dialogue: "Pensando bem, a casa de vidro sou eu no escritório e na vida: tudo limpo, transparente, geométrico, sem nenhum fio solto. Só que me deu um aperto no peito ao falar do porão... é como se lá embaixo ficasse tudo o que é bagunçado, emotivo, sem controle, que eu tranquei para ser eficiente. Por que a minha mente insiste em inundar justamente a casa que eu me esforço tanto para manter impecável?",
          prompt: "Como formular uma leitura clínica sobre a função compensatória do sonho em Jung?",
          options: [
            {
              text: "Na Psicologia Analítica, os sonhos frequentemente exercem uma função compensatória: quando a nossa atitude consciente fica muito unilateral — toda apoiada no controle, na ordem e na razão —, a psique autorregula esse desequilíbrio trazendo imagens daquilo que ficou excluído no 'porão'. A água que sobe talvez não venha para destruir você, mas para reivindicar espaço para dimensões afetivas e vivas que ficaram de fora.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Diferente da ideia de mero disfarce de desejo, Jung compreende o sonho como autorregulação simbólica da psique, frequentemente compensando a unilateralidade da consciência para promover ampliação e integração."
            },
            {
              text: "Isso acontece porque a sua mente está disfarçando um desejo sexual reprimido da infância sob o símbolo da água, e a censura transforma esse desejo em pesadelo para que você não o reconheça.",
              quality: "poor",
              points: 0,
              feedback: "Essa leitura reproduz o modelo clássico da censura onírica freudiana, e não a concepção junguiana do símbolo como a melhor expressão possível de um conteúdo ainda desconhecido em função compensatória."
            },
            {
              text: "Isso mostra que você está estressada demais com o seu trabalho de arquiteta e que o seu cérebro está processando o cansaço acumulado durante a noite.",
              quality: "ok",
              points: 1,
              feedback: "Embora o estresse cotidiano possa entrar como resto diurno, reduzir o sonho recorrente apenas a cansaço laboral perde a profundidade teleológica e compensatória do conflito psíquico expresso nas imagens."
            }
          ]
        },
        {
          speaker: "Paula",
          context: "Nível objetivo vs. nível subjetivo — projeções de Animus e complexos no relacionamento",
          dialogue: "Falando nisso, o que mais me deu raiva no sonho foi o jeito calmo daquele homem desconhecido me chamando no meio da bagunça. Me lembrou na hora o meu marido, o Rafael! Ele é exatamente assim: desorganizado, guiado pela emoção, chega em casa fora do horário e quebra todos os meus planos. Eu ando explodindo com ele por qualquer coisa — acho que o sonho está me provando que casei com o homem errado.",
          prompt: "Como diferenciar a leitura no nível objetivo e no nível subjetivo diante de uma possível projeção?",
          options: [
            {
              text: "Se o sonho trouxe tanta raiva ligada ao Rafael, vale investigar concretamente o casamento de vocês — talvez você esteja mesmo sofrendo por viver com alguém incompatível com o seu jeito organizado.",
              quality: "ok",
              points: 1,
              feedback: "Considerar a realidade externa (nível objetivo) faz parte da clínica, mas limitar-se a ela ignora a carga desproporcional de afeto que aponta para um complexo constelado e projeções internas (nível subjetivo)."
            },
            {
              text: "Sem descartar as diferenças reais entre você e o Rafael no plano externo, Jung convida também a ler o sonho no nível subjetivo: e se esse desconhecido representasse algo de dentro de você mesma — um aspecto contra-sexual (Animus) ou um lado mais espontâneo e emocional que foi relegado à Sombra? Quando um complexo fica constelado, costumamos projetar no parceiro, com muita raiva ou fascínio, justamente aquilo que ainda não integramos em nós.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A distinção entre plano objetivo e subjetivo é central na clínica junguiana: reconhecer a constelação de um complexo e a projeção de aspectos de Sombra/Animus impede decisões precipitadas e devolve energia psíquica ao processo de autoconhecimento."
            },
            {
              text: "O Rafael não tem absolutamente nada a ver com isso; na análise junguiana tudo o que aparece no sonho é sempre interno, então não devemos falar sobre os conflitos reais do seu casamento.",
              quality: "poor",
              points: 0,
              feedback: "Jung jamais negou a relevância do plano objetivo quando há questões concretas nos vínculos; o trabalho clínico maduro examina criticamente ambos os níveis sem cair em reducionismo nem em psicologização absoluta."
            }
          ]
        },
        {
          speaker: "Paula",
          context: "Aproximação do inconsciente e medo do ego de ser engolido pelo caos",
          dialogue: "Puxa... dá um nó na garganta admitir isso, mas às vezes tenho inveja de o Rafael conseguir simplesmente sentir as coisas sem planejar tudo em uma planilha. Só que se eu abrir as janelas da minha 'casa de vidro' e deixar essa água entrar, morro de medo de perder o chão, virar um caos e não dar conta da minha vida profissional.",
          prompt: "Como acolher essa tensão preservando a integridade do ego no processo de individuação?",
          options: [
            {
              text: "Para se individuar de verdade você precisa abandonar esse ego racional e controlador de uma vez por todas, mergulhando completamente nas águas do inconsciente sem resistência.",
              quality: "poor",
              points: 0,
              feedback: "Na Psicologia Analítica, dissolver o ego no inconsciente não é individuação, mas risco de inflação ou desestruturação psíquica; um ego firme e flexível é condição indispensável para dialogar com o inconsciente."
            },
            {
              text: "Esse receio merece muito respeito: a sua estrutura racional te trouxe até aqui e não precisa ser destruída. Na individuação, a escolha não é entre vedar tudo até sufocar ou se afogar no caos — trata-se de fortalecer um ego flexível o bastante para abrir uma fresta, escutar o que sobe do porão e dialogar com isso sem perder o seu eixo.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A função transcendente em Jung nasce justamente da sustentação criativa da tensão entre consciência e inconsciente, preservando o ponto de vista do ego enquanto se permite transformar pelo diálogo simbólico."
            },
            {
              text: "Então vamos focar primeiro apenas em técnicas de relaxamento e organização de agenda para que você não corra o risco de perder o controle no trabalho.",
              quality: "ok",
              points: 1,
              feedback: "Zelar pela estabilidade cotidiana é prudente, mas recuar exclusivamente para estratégias de controle reforça a própria unilateralidade que o processo analítico está tentando flexibilizar."
            }
          ]
        },
        {
          speaker: "Paula",
          context: "Fechamento — introdução ética e criteriosa da imaginação ativa",
          dialogue: "Abrir uma fresta para dialogar, sem precisar destruir a casa... essa imagem me acalma e me dá curiosidade. Eu fico pensando no que aquele desconhecido queria dizer quando estendeu a mão. Existe algum jeito de continuar escutando essa imagem com cuidado fora daqui?",
          prompt: "Como orientar eticamente o uso da imaginação ativa neste momento da análise?",
          options: [
            {
              text: "Como você tem boa estabilidade egóica e curiosidade genuína, podemos experimentar a imaginação ativa de forma cuidadosa: em um momento tranquilo e acordada, retome a imagem da casa e do desconhecido sem forçar o roteiro, mas participando com a sua própria voz consciente — perguntando o que ele traz e ouvindo a resposta, registrando depois por escrito ou em desenho para elaborarmos juntos o sentido ético disso na próxima sessão.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A imaginação ativa em Jung requer ego estruturado, participação ativa e consciente do sujeito diante das imagens (diferente de devaneio passivo), registro expressivo e posterior confrontação ética na vida real e no setting analítico."
            },
            {
              text: "Você pode fechar os olhos em casa, deixar a mente vagar solta como em um filme enquanto observa passivamente o que acontece, sem intervir nem anotar nada, para não racionalizar.",
              quality: "ok",
              points: 1,
              feedback: "Observar passivamente sem participação do ego caracteriza fantasia passiva, e não imaginação ativa — método que exige engajamento consciente e responsabilidade ética diante da imagem."
            },
            {
              text: "Sim: hoje à noite faça uma hipnose guiada da internet para reviver o sonho profundamente e obedeça exatamente a qualquer instrução que a figura masculina lhe der.",
              quality: "poor",
              points: 0,
              feedback: "Submeter-se acriticamente a figuras do inconsciente ou induzir transe sem manejo clínico viola a ética junguiana e ignora que conteúdos inconscientes devem sempre ser confrontados pelo discernimento do ego."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Psicologia Analítica, você conduziu o trabalho com sonhos partindo das associações pessoais antes da amplificação, leu a função compensatória frente à unilateralidade racional, diferenciou plano objetivo e subjetivo na compreensão de projeções de Animus e complexos, preservou a integridade do ego diante do inconsciente e introduziu a imaginação ativa com rigor clínico e ético."
    },
    {
      id: "case-sis-familia",
      title: "Família Mendes: Quando o Adolescente Carrega o Sintoma",
      patientName: "Família Mendes (Cláudia, Roberto e Gabriel, 15 anos)",
      patientEmoji: "👨‍👩‍👧",
      approachId: "sistemica",
      approachName: "Sistêmica",
      difficulty: "dificil",
      summary: "Cláudia (44) e Roberto (47) trazem o filho Gabriel (15) para terapia familiar após quedas abruptas nas notas escolares e explosões de raiva em casa. Na sessão, Cláudia responde pelo filho e critica o afastamento do marido, Roberto se retrai olhando o relógio e Gabriel se irrita sempre que a tensão entre os pais cresce.",
      objective: "Aplicar a Terapia Familiar Estrutural de Salvador Minuchin: realizar joining (acomodação) com todos os subsistemas sem culpabilização, deslocar o foco do paciente identificado para o padrão relacional circular, mapear fronteiras difusas e coalizão intergeracional, conduzir encenação (enactment) em sessão e reestruturar o subsistema executivo parental.",
      turns: [
        {
          speaker: "Cláudia (mãe)",
          context: "Abertura da sessão — busca de aliança unilateral contra o pai e foco no 'filho-problema'",
          dialogue: "Olha, doutora, nós viemos porque o Gabriel está impossível: tirou nota vermelha em três matérias, bate porta, grita comigo. E eu acabo carregando tudo sozinha porque o Roberto chega do trabalho e se tranca no escritório. Eu preciso que você dê um jeito no comportamento do Gabriel antes que ele repita o ano.",
          prompt: "Como realizar o joining (acomodação) estrutural no início da sessão segundo Salvador Minuchin?",
          options: [
            {
              text: "Cláudia, já dá para ver que você está sobrecarregada e que o Roberto precisa assumir o papel de pai com urgência, senão o Gabriel vai continuar se sentindo perdido e agressivo.",
              quality: "ok",
              points: 1,
              feedback: "Embora note a sobrecarga materna, aliar-se precocemente à crítica de Cláudia coloca Roberto na defensiva e compromete o joining com o subsistema paterno antes mesmo de ouvir todos os membros."
            },
            {
              text: "Gabriel, você ouviu o quanto a sua mãe está sofrendo por causa das suas notas e das suas explosões? Por que você não começa explicando para todos nós por que está agindo assim?",
              quality: "poor",
              points: 0,
              feedback: "Colocar o adolescente no banco dos réus reforça seu papel de 'paciente identificado', reproduz o padrão acusatório trazido pela família e impede a construção de aliança terapêutica com o jovem."
            },
            {
              text: "Dá para sentir o quanto você tem se empenhado e ficado exausta tentando segurar tantas frentes, Cláudia. Para que eu possa ajudar a família toda, gostaria de conhecer também o olhar de cada um: Roberto, como você tem percebido esse momento difícil em casa? E Gabriel, o que tem pesado mais para você nesse meio tempo?",
              quality: "best",
              points: 2,
              feedback: "Excelente! O joining (acomodação) de Minuchin envolve conectar-se respeitosamente com todos os membros e subsistemas sem culpabilizar ninguém, legitimando o esforço da mãe enquanto convida o pai e o adolescente para a conversa."
            }
          ]
        },
        {
          speaker: "Gabriel (15 anos)",
          context: "Deslocando o foco do paciente identificado para a circularidade relacional",
          dialogue: "Eu só explodo porque ninguém me deixa respirar! A minha mãe entra no meu quarto sem bater dez vezes por dia cobrando nota e reclamando que meu pai não ajuda em nada. E aí o meu pai olha pra baixo e não fala nada. (Roberto intervém baixinho: 'Quando eu tento colocar algum limite, a Cláudia me corta na frente dele dizendo que eu sou duro demais, então eu prefiro me afastar'.)",
          prompt: "Como ampliar o foco do 'adolescente-problema' para o padrão relacional circular?",
          options: [
            {
              text: "Olha que valioso o que acabou de aparecer aqui: mais do que um 'defeito' isolado no Gabriel, parece haver uma dança em que todos ficam presos — quanto mais o Roberto recua ao se sentir desautorizado, mais a Cláudia se sente sozinha e intensifica a cobrança sobre o Gabriel; e quanto mais a tensão sobe, mais o Gabriel explode, o que faz o ciclo recomeçar.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Na visão sistêmica estrutural, o sintoma do paciente identificado é redefinido em termos de causalidade circular e padrões transacionais: ninguém é o único vilão, e todos participam da manutenção — e da possível transformação — da dança familiar."
            },
            {
              text: "Entendi: então o verdadeiro problema não é o Gabriel, mas sim o fato de a Cláudia desautorizar o Roberto e o Roberto não impor respeito como pai.",
              quality: "ok",
              points: 1,
              feedback: "Deslocar o foco do adolescente para os pais é parte do movimento sistêmico, mas trocar um culpado por outros dois em tom acusatório mantém a causalidade linear e gera resistência defensiva."
            },
            {
              text: "Essas brigas entre os pais são outra história; vamos deixar isso de lado por enquanto e focar primeiro em fazer um contrato de estudos só com o Gabriel para recuperar as notas dele.",
              quality: "poor",
              points: 0,
              feedback: "Isolar o sintoma escolar do contexto relacional mantém Gabriel na função de paciente identificado e ignora a estrutura familiar que sustenta a crise."
            }
          ]
        },
        {
          speaker: "Cláudia (mãe)",
          context: "Mapeamento estrutural — fronteiras difusas, emaranhamento e coalizão intergeracional",
          dialogue: "Eu sei que entro demais no quarto dele, mas é porque o Gabriel é o único que me escuta nesta casa! Quando eu fico magoada com a frieza do Roberto, acabo desabafando com o meu filho porque ele me entende. (Gabriel olha para o chão e murmura: 'Eu fico sentindo que tenho que cuidar dela e defender ela o tempo todo, aí nem consigo me concentrar na escola'.)",
          prompt: "Qual leitura estrutural de Minuchin descreve com precisão o arranjo relacional revelado nessa cena?",
          options: [
            {
              text: "É bonito ver uma mãe e um filho tão próximos e confiantes um no outro; o único ajuste necessário é o Gabriel aprender técnicas de gerenciamento de tempo para estudar melhor.",
              quality: "poor",
              points: 0,
              feedback: "Romantizar a confusão de papéis ignora o custo desenvolvimental para o adolescente, que fica sobrecarregado em uma posição parentalizada para sustentar o equilíbrio emocional da mãe."
            },
            {
              text: "Vocês estão mostrando com muita clareza como as fronteiras se embaralharam: diante da distância no casal, formou-se uma fronteira muito difusa entre mãe e filho — quase uma coalizão intergeracional em que o Gabriel é puxado para o lugar de confidente e protetor da mãe — enquanto o pai fica na periferia, atrás de uma fronteira rígida. Esse peso emocional não cabe nos ombros de um garoto de 15 anos.",
              quality: "best",
              points: 2,
              feedback: "Excelente mapeamento estrutural! Minuchin descreve exatamente essa configuração: emaranhamento mãe-filho com fronteira difusa, triangulação do adolescente nos conflitos conjugais, coalizão intergeracional e pai periférico com fronteira rígida."
            },
            {
              text: "Isso configura um quadro clássico de simbiose patológica e triangulação perversa; Cláudia, você está usando o seu filho como substituto do marido e precisa parar imediatamente.",
              quality: "ok",
              points: 1,
              feedback: "A hipótese estrutural percebe a triangulação, mas o uso de termos acusatórios e patologizantes ('simbiose patológica', 'usando o filho') rompe o joining e provoca vergonha ou abandono da terapia."
            }
          ]
        },
        {
          speaker: "Roberto (pai)",
          context: "Uso da técnica de encenação (enactment) para trabalhar a transação ao vivo",
          dialogue: "Ouvir o Gabriel dizer que se sente responsável por acalmar a Cláudia me doeu muito. Eu quero participar mais da rotina dele e dividir esse peso, mas toda vez que a gente tenta conversar sobre regras de estudo em casa acaba virando discussão ou silêncio, e a gente não sai do lugar.",
          prompt: "Como aplicar a técnica de encenação (enactment) da Terapia Familiar Estrutural neste ponto?",
          options: [
            {
              text: "Então me contem detalhadamente, olhando para mim, como foi a última discussão que vocês tiveram em casa na terça-feira sobre as notas do Gabriel.",
              quality: "ok",
              points: 1,
              feedback: "Coletar relatos retrospectivos traz informações, mas mantém a comunicação centralizada no terapeuta; na Terapia Estrutural, observar e intervir na interação acontecendo ao vivo é muito mais potente."
            },
            {
              text: "Em vez de me contarem como costuma dar errado em casa, que tal testarmos aqui agora? Roberto e Cláudia, virem as cadeiras um para o outro e conversem diretamente pelos próximos minutos para tentar combinar um único acordo simples sobre a rotina de estudos do Gabriel nesta semana — eu fico por perto ajudando se vocês travarem.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A encenação (enactment) é uma das técnicas centrais de Minuchin: o terapeuta sai do centro da conversa, provoca a transação real entre os membros em sessão, observa os bloqueios estruturais ao vivo e cria oportunidade concreta para experimentar novos padrões."
            },
            {
              text: "Como vocês sempre brigam quando conversam, vou redigir eu mesma um regulamento de horários de estudo e entregar assinado para os três seguirem à risca em casa.",
              quality: "poor",
              points: 0,
              feedback: "Quando o terapeuta assume o comando executivo no lugar dos pais, enfraquece ainda mais a competência do subsistema parental e impede que o casal aprenda a negociar diretamente."
            }
          ]
        },
        {
          speaker: "Cláudia (mãe)",
          context: "Fechamento — demarcação de fronteiras e reestruturação do subsistema executivo parental",
          dialogue: "(Durante a encenação, Roberto propõe um horário de estudos sem celular, e Gabriel interrompe irritado para defender a mãe; Cláudia quase se vira para Gabriel buscando apoio, mas pausa ao perceber o movimento e pergunta:) Olha só, quase fiz de novo! Como a gente muda essa engrenagem de verdade sem deixar o Gabriel no meio?",
          prompt: "Qual intervenção de reestruturação consolida fronteiras nítidas e fortalece o subsistema executivo parental?",
          options: [
            {
              text: "Que percepção preciosa, Cláudia! Vamos marcar essa fronteira aqui mesmo: Gabriel, por alguns minutos vou pedir que você descanse do papel de juiz e deixe seus pais resolverem isso como equipe. Cláudia e Roberto, concluam entre vocês esse acordo parental — sustentando um ao outro diante do Gabriel — e reservem um espaço separado só de vocês dois para tratar das mágoas do casal, devolvendo ao Gabriel o direito de ser apenas adolescente.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento estrutural! A intervenção demarca fronteiras nítidas em ato, destriangula o adolescente, diferencia o subsistema conjugal do subsistema executivo parental e promove um realinhamento hierárquico saudável (Minuchin)."
            },
            {
              text: "Vocês precisam fazer terapia de casal separada primeiro e suspender as sessões com o Gabriel, pois não existe nada que possa ser ajustado na parentalidade enquanto o casamento estiver distante.",
              quality: "poor",
              points: 0,
              feedback: "Embora o subsistema conjugal mereça cuidado próprio, romper abruptamente o trabalho familiar quando os pais acabaram de construir um primeiro alinhamento executivo desperdiça um momento fértil de reestruturação."
            },
            {
              text: "Da próxima vez que o Gabriel interromper, basta que o Roberto fale mais alto que ele para reassumir a autoridade da casa e mostrar quem manda.",
              quality: "ok",
              points: 1,
              feedback: "Buscar reposicionar o pai é relevante, mas igualar autoridade parental a imposição autoritária ('falar mais alto') sem alinhamento colaborativo entre os dois pais tende a escalar os conflitos."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Terapia Familiar Estrutural (Salvador Minuchin), você construiu joining com todos os subsistemas sem culpabilização, deslocou o olhar do adolescente 'paciente identificado' para o padrão circular, mapeou fronteiras difusas e coalizão intergeracional, utilizou a encenação (enactment) ao vivo e fortaleceu o subsistema executivo parental devolvendo ao jovem seu lugar geracional."
    },
    {
      id: "case-pat-psicose",
      title: "Daniel no Primeiro Episódio Psicótico",
      patientName: "Daniel, 21 anos",
      patientEmoji: "🌀",
      approachId: "psicopatologia",
      approachName: "Psicopatologia",
      difficulty: "dificil",
      summary: "Daniel, estudante universitário de 21 anos, é trazido à unidade de saúde pela irmã mais velha após cinco semanas de isolamento acentuado, insônia persistente, abandono das aulas e convicção crescente de que colegas instalaram microcâmeras no roteador de sua casa e comentam seus pensamentos através da parede.",
      objective: "Acolher o sofrimento afetivo sem validar o delírio nem confrontá-lo agressivamente, conduzir exame psicopatológico semiológico (pensamento, sensopercepção e insight segundo Dalgalarrondo), realizar raciocínio diagnóstico diferencial temporal pelo DSM-5-TR, avaliar riscos com articulação na RAPS/CAPS e oferecer psicoeducação acolhedora à família.",
      turns: [
        {
          speaker: "Daniel",
          context: "Acolhimento inicial — desconfiança persecutória intensa e manejo da relação diante do delírio",
          dialogue: "(Daniel entra olhando fixamente para o detector de fumaça no teto e abraça a mochila contra o peito.) Antes de eu sentar, quero saber se você também está trabalhando com o pessoal da minha turma. Eles esconderam microcâmeras no meu roteador e ficam comentando tudo o que eu faço através da parede. Você acredita em mim ou vai dizer que eu estou louco?",
          prompt: "Qual é a postura clínica adequada ao acolher um paciente em estado delirante persecutório?",
          options: [
            {
              text: "Daniel, não existe nenhuma câmera no seu roteador nem ninguém falando atrás da parede; isso é uma ideia delirante da sua cabeça e você precisa aceitar a realidade para melhorar.",
              quality: "poor",
              points: 0,
              feedback: "Confrontar diretamente a convicção delirante no primeiro contato aumenta a angústia, intensifica a desconfiança persecutória e frequentemente leva à ruptura imediata do vínculo ou à fuga do cuidado."
            },
            {
              text: "Eu não vejo câmeras aqui e não tenho nenhuma ligação com o pessoal da sua turma, Daniel, mas consigo perceber o quanto você tem vivido dias aterrorizantes e exaustivos sentindo-se vigiado o tempo todo. Você não precisa se defender aqui — estou deste lado para te escutar com respeito e te ajudar a encontrar um pouco de segurança.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A diretriz clínica no manejo da psicose é acolher e validar o afeto real (medo, hipervigilância, exaustão) sem confirmar o conteúdo delirante nem entrar em embate confrontativo, mantendo postura calma, clara e transparente."
            },
            {
              text: "Eu acredito totalmente que eles colocaram câmeras no seu roteador, Daniel. Pode confiar em mim que vamos investigar esses colegas juntos para descobrir quem está te perseguindo.",
              quality: "ok",
              points: 1,
              feedback: "Ainda que tenha a intenção de acalmar Daniel, conluir com o delírio (validando-o como fato objetivo) é clinicamente iatrogênico: reforça a crença persecutória, compromete a confiabilidade do profissional e dificulta a testagem de realidade futura."
            }
          ]
        },
        {
          speaker: "Daniel",
          context: "Exame psicopatológico semiológico (Dalgalarrondo) — sensopercepção, pensamento e insight",
          dialogue: "(Um pouco menos tenso, senta-se na ponta da cadeira.) É exaustivo mesmo... Eu escuto claramente duas vozes masculinas vindas de fora do meu quarto narrando cada movimento meu — 'agora ele levantou', 'agora ele fechou a cortina'. E quando o roteador pisca, eu sinto que eles puxam e roubam os meus pensamentos antes mesmo de eu terminar de pensar. Não adianta minha irmã falar em estresse: eu tenho certeza absoluta de que isso está acontecendo de verdade.",
          prompt: "Como descrever com precisão semiológica esses achados no exame do estado mental segundo Dalgalarrondo?",
          options: [
            {
              text: "Trata-se de ilusões auditivas provocadas por cansaço e pensamentos obsessivos intrusivos, com insight preservado porque Daniel sabe descrever claramente o que sente.",
              quality: "ok",
              points: 1,
              feedback: "Há imprecisões semiológicas importantes: na ilusão há deformação de um estímulo real presente, enquanto vozes nítidas sem estímulo externo são alucinações; além disso, descrever a vivência com certeza irredutível indica insight comprometido, não preservado."
            },
            {
              text: "Os relatos indicam simulação ou exagero dramático típico de conflito acadêmico, pois delírios verdadeiros nunca envolvem tecnologia moderna como roteadores de internet.",
              quality: "poor",
              points: 0,
              feedback: "O conteúdo dos delírios é historicamente moldado pelo repertório cultural e tecnológico de cada época (rádios, satélites, câmeras, roteadores); desacreditar o relato por isso é um erro semiológico grave."
            },
            {
              text: "Observam-se alterações da sensopercepção (alucinações auditivas verbais comentadoras de atos), alterações do conteúdo do pensamento (ideação delirante persecutória e vivência de roubo/influência do pensamento) e prejuízo acentuado do juízo crítico/insight — sendo fundamental completar o exame avaliando também curso do pensamento, orientação, atenção, humor e possível uso de substâncias.",
              quality: "best",
              points: 2,
              feedback: "Excelente rigor semiológico! Na semiologia de Dalgalarrondo, diferenciar sensopercepção (alucinações auditivas comentadoras), conteúdo do pensamento (delírio persecutório e roubo do pensamento) e insight, integrando as demais funções psíquicas, é a base de uma avaliação psicopatológica sólida."
            }
          ]
        },
        {
          speaker: "Irmã de Daniel (entrevista colateral)",
          context: "Diagnóstico diferencial longitudinal no DSM-5-TR e exclusão de causas orgânicas/substâncias",
          dialogue: "(Em entrevista colateral com ciência de Daniel, a irmã traz a linha do tempo.) Tudo começou há umas cinco semanas, depois de uma semana de provas: ele passou a dormir duas horas por noite, trancou as janelas e largou a faculdade. Nunca teve nada parecido antes, não teve febre nem bateu a cabeça. Nas férias, há três meses, fumou maconha algumas vezes com amigos, mas parou totalmente há mais de dois meses. Por favor, me diga a verdade: ele já tem esquizofrenia sem cura?",
          prompt: "Qual é o raciocínio diagnóstico diferencial adequado pelo DSM-5-TR diante dessa linha do tempo?",
          options: [
            {
              text: "Ainda é cedo para fechar diagnóstico de Esquizofrenia, que no DSM-5-TR exige pelo menos seis meses de perturbação contínua. Com cinco semanas de sintomas psicóticos (entre 1 e 6 meses), o recorte temporal atual é compatível com uma hipótese provisória de Transtorno Esquizofreniforme — e não Transtorno Psicótico Breve (menor que 1 mês) —, mas antes de concluir qualquer diagnóstico é indispensável investigação médica para excluir causas orgânicas/neurológicas, transtornos do humor com psicose e efeito de substâncias. Além disso, o primeiro episódio psicótico tem boas perspectivas de recuperação com tratamento precoce.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Combina precisão nos critérios temporais do DSM-5-TR (Breve < 1 mês; Esquizofreniforme 1 a 6 meses; Esquizofrenia ≥ 6 meses), rigor na exclusão de etiologias médicas/substâncias/humor e comunicação ética que evita sentenças estigmatizantes precoces."
            },
            {
              text: "Como ele tem alucinações auditivas comentadoras e delírio persecutório há mais de um mês, já podemos confirmar hoje o diagnóstico definitivo de Esquizofrenia, que é crônica e exige medicação pelo resto da vida.",
              quality: "ok",
              points: 1,
              feedback: "Embora um mês de sintomas ativos preencha o critério temporal da fase ativa, fechar Esquizofrenia com cinco semanas de evolução viola o critério de duração total mínima de 6 meses do DSM-5-TR e gera estigma prematuro."
            },
            {
              text: "Como ele fumou maconha há três meses, fica comprovado que se trata exclusivamente de psicose induzida por substância, dispensando avaliação psiquiátrica ou acompanhamento prolongado.",
              quality: "poor",
              points: 0,
              feedback: "O uso de cannabis pode ser um fator precipitante relevante em pessoas vulneráveis, mas sintomas que persistem após dois meses de abstinência não podem ser descartados simplisticamente sem investigação clínica e acompanhamento longitudinal."
            }
          ]
        },
        {
          speaker: "Daniel",
          context: "Avaliação de risco, manejo de crise e articulação na RAPS (CAPS e psiquiatria)",
          dialogue: "(Ao retornar à conversa individual, Daniel baixa a voz.) Tem uma coisa que não contei para minha irmã: faz três noites que eu não prego o olho porque as vozes ficaram mais agressivas e mandam eu arrombar o quadro de energia do prédio para desligar a vigilância. Eu estou no meu limite... ontem cheguei a pensar em acabar com tudo de uma vez só para essas vozes calarem a boca.",
          prompt: "Como conduzir a avaliação de risco e o encaminhamento interprofissional diante desses sinais de alerta?",
          options: [
            {
              text: "Vou agendar nosso próximo retorno psicoterápico para daqui a quinze dias e pedir que você tente dormir mais cedo e evite pensar nisso até lá.",
              quality: "ok",
              points: 1,
              feedback: "Manter acompanhamento espaçado sem intervenção imediata diante de alucinações de comando, privação grave de sono e ideação suicida subestima gravemente o risco agudo no Primeiro Episódio Psicótico."
            },
            {
              text: "Obrigado por confiar em mim para contar isso, Daniel — esse peso não dá para carregar sozinho. Ouvir vozes dando ordens, ficar sem dormir há dias e pensar em acabar com tudo são sinais de alerta importantes de que você precisa de cuidado intensivo agora. Vamos avaliar juntos a sua segurança neste momento, acionar sua irmã com transparência e articular hoje mesmo avaliação psiquiátrica e acompanhamento na rede (CAPS / urgência em saúde mental conforme a gravidade) para aliviar essas vozes e proteger você.",
              quality: "best",
              points: 2,
              feedback: "Excelente conduta! Reconhece fatores críticos de risco agudo (alucinações imperativas/de comando, insônia grave e ideação suicida), realiza avaliação estruturada de risco, preserva transparência ética com o paciente e articula prontamente cuidado interprofissional na RAPS (CAPS e psiquiatria)."
            },
            {
              text: "Como isso é sigilo profissional absoluto, não posso comentar nada com sua irmã nem acionar a equipe médica; vamos apenas trabalhar técnicas de respiração aqui na sala.",
              quality: "poor",
              points: 0,
              feedback: "Diante de risco iminente à vida ou à integridade física, o Código de Ética Profissional do Psicólogo e o dever de proteção exigem quebra criteriosa e transparente de sigilo (no menor prejuízo possível) e articulação imediata de cuidado em rede."
            }
          ]
        },
        {
          speaker: "Irmã de Daniel",
          context: "Fechamento — psicoeducação familiar baseada em evidências e manejo de emoção expressa",
          dialogue: "(Após os encaminhamentos articulados com o CAPS e a avaliação psiquiátrica, a irmã chora e pergunta:) Enquanto o tratamento começa a fazer efeito, como a nossa família deve agir em casa? A gente tem que ficar provando toda hora que não existem câmeras no roteador, ou é melhor deixar ele trancado no quarto sem conversar com ninguém para não agitar?",
          prompt: "Que orientações de psicoeducação familiar favorecem a estabilização no Primeiro Episódio Psicótico?",
          options: [
            {
              text: "O ideal é insistir firmemente e abrir o roteador na frente dele várias vezes ao dia até ele admitir racionalmente que está errado, caso contrário a doença só piora.",
              quality: "poor",
              points: 0,
              feedback: "Debates repetitivos para 'provar' o erro do delírio elevam a hostilidade e o estresse familiar (alta Emoção Expressa), piorando a desorganização e o risco de recaída."
            },
            {
              text: "Deixem ele isolado no quarto em silêncio absoluto e não conversem sobre o tratamento para não contrariá-lo; só levem às consultas quando o médico pedir.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir excesso de estímulos ajuda, mas o isolamento total e o silêncio rígido aumentam o desamparo e dificultam a supervisão protetiva e o engajamento no cuidado."
            },
            {
              text: "Nem entrar em discussões exaustivas para provar que não há câmeras, nem isolá-lo trancado no quarto. O que mais protege Daniel agora é um ambiente calmo, previsível e com baixa carga emocional crítica: falem em tom sereno, acolham o medo dele sem confirmar o delírio, garantam companhia segura e rotina básica de sono e alimentação, e mantenham contato próximo com a equipe multiprofissional do CAPS — inclusive cuidando do suporte emocional de vocês como família.",
              quality: "best",
              points: 2,
              feedback: "Excelente psicoeducação! Reduzir a Emoção Expressa (críticas hostis e superenvolvimento intrusivo), manter previsibilidade e comunicação serena, assegurar suporte protetivo sem isolamento punitivo e incluir a família na rede de cuidado do CAPS são pilares baseados em evidências para um melhor prognóstico no Primeiro Episódio Psicótico."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Psicopatologia, você acolheu o sofrimento de um jovem em Primeiro Episódio Psicótico sem validar nem confrontar agressivamente o delírio, aplicou a semiologia de Dalgalarrondo com precisão, conduziu o diagnóstico diferencial temporal pelo DSM-5-TR evitando estigmatização precoce, manejou riscos agudos em rede com CAPS e psiquiatria e ofereceu psicoeducação familiar voltada à baixa emoção expressa."
    }
  );
})();
