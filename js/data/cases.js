(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  window.PsicoQuest.CLINICAL_CASES = [
    {
      id: "case-tcc-depressao",
      title: "Lucas e o Peso dos Dias Cinzentos",
      patientName: "Lucas, 28 anos",
      patientEmoji: "🧑‍💻",
      approachId: "tcc",
      approachName: "TCC",
      difficulty: "facil",
      summary: "Lucas é desenvolvedor de sistemas e há três meses relata desânimo intenso, isolamento social e autocrítica constante após receber um feedback corretivo no trabalho. Nesta sessão inicial, ele traz visões rígidas sobre si mesmo, o mundo e o futuro.",
      objective: "Praticar validação empática, identificação de distorções cognitivas, questionamento socrático, ativação comportamental gradual e experimento comportamental na TCC.",
      turns: [
        {
          speaker: "Lucas",
          context: "Início da sessão — relato de humor deprimido e tríade cognitiva negativa",
          dialogue: "Essa semana eu mal consegui sair da cama antes das dez. Sinto que virei um peso morto no trabalho, que as pessoas ao meu redor só fingem paciência comigo e que nada vai mudar nos próximos anos. Sendo bem honesto, acho que eu simplesmente não dou conta da vida adulta.",
          prompt: "Como você responde neste início de sessão dentro da TCC?",
          options: [
            {
              text: "Isso que você está dizendo é claramente uma tríade cognitiva negativa de Beck. Vamos listar agora cinco provas de que você consegue dar conta da vida adulta para corrigir esse erro de pensamento.",
              quality: "ok",
              points: 1,
              feedback: "Identificar a tríade cognitiva faz parte da TCC, mas saltar direto para o debate técnico e jargões sem acolher a dor primeiro costuma soar invalidante e enfraquece a aliança terapêutica."
            },
            {
              text: "Dá para sentir o quanto tem sido exaustivo carregar esse peso todos os dias, Lucas. Quando o desânimo toma conta assim, é comum a mente pintar a nós mesmos, os outros e o futuro com cores bem escuras; posso te convidar a olhar comigo para o que aconteceu nessa semana com calma?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na TCC, a empatia colaborativa vem antes de qualquer reestruturação: validar o sofrimento cria segurança, normaliza o viés depressivo sem concordar com a desesperança e abre espaço para investigação conjunta."
            },
            {
              text: "Você tem um emprego bom, saúde e família por perto, então não faz sentido pensar assim. Tente focar nas coisas boas do seu dia e afastar esses pensamentos negativos da cabeça.",
              quality: "poor",
              points: 0,
              feedback: "Invalidar o sofrimento com positividade forçada ('pense positivo') não funciona na depressão e foge da TCC, que trabalha examinando pensamentos com empirismo colaborativo, e não reprimindo-os."
            }
          ]
        },
        {
          speaker: "Lucas",
          context: "Exploração situacional — identificando pensamentos automáticos e distorções",
          dialogue: "Na quarta-feira entreguei um relatório que tinha quatro partes. Meu gestor elogiou a clareza dos gráficos, mas pediu para eu revisar dois cálculos que ficaram inconsistentes. Desde aquele momento só consigo pensar: 'Eu sempre estrago tudo o que toco, sou um completo incompetente'.",
          prompt: "Qual intervenção ajuda Lucas a reconhecer o pensamento automático e a distorção cognitiva envolvida?",
          options: [
            {
              text: "Mas o seu gestor também elogiou os gráficos, então você não deveria ter ficado triste. Da próxima vez, revise os números duas vezes antes de enviar para não se sentir assim.",
              quality: "poor",
              points: 0,
              feedback: "Dar sermão ou soluções práticas prematuras ignora o processo cognitivo central e reforça a autocrítica de Lucas em vez de ensiná-lo a observar como sua mente interpreta o evento."
            },
            {
              text: "Parece que você está cometendo uma distorção de filtro mental e rotulação ao se chamar de incompetente. Anote esses dois nomes no caderno para não cair nisso de novo.",
              quality: "ok",
              points: 1,
              feedback: "O reconhecimento das distorções está correto (filtro mental e rotulação/generalização), porém apenas rotular de forma diretiva é menos eficaz do que guiar o paciente para que ele próprio perceba o viés."
            },
            {
              text: "Repara no salto que a sua mente fez ali: houve dois cálculos para ajustar e também elogios aos gráficos, mas o pensamento 'eu sempre estrago tudo, sou incompetente' apagou o restante e virou um rótulo geral sobre quem você é. Você percebe como a mente filtrou só o erro e transformou um deslize em identidade?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A descoberta guiada ajuda Lucas a diferenciar o fato específico da interpretação distorcida (filtro mental e rotulação), fortalecendo a metacognição de forma colaborativa e acessível."
            }
          ]
        },
        {
          speaker: "Lucas",
          context: "Reestruturação cognitiva — questionamento socrático diante da rigidez da crença",
          dialogue: "Olhando assim até parece exagero, mas na prática eu continuo acreditando uns 80% que sou incompetente. Se eu fosse realmente capaz, não teria deixado passar dois cálculos bobos num relatório importante.",
          prompt: "Como conduzir o questionamento socrático para flexibilizar esse pensamento?",
          options: [
            {
              text: "Se um colega de equipe que você respeita cometesse dois erros de cálculo em um relatório com quatro partes bem elogiadas, você concluiria que ele é totalmente incompetente? Que outras evidências da sua trajetória apoiam ou contradizem essa ideia de que você sempre estraga tudo?",
              quality: "best",
              points: 2,
              feedback: "Ótima intervenção! O duplo padrão ('como você avaliaria um colega?') combinado ao exame equilibrado de evidências a favor e contra é clássico no questionamento socrático da TCC para construir um pensamento alternativo realista."
            },
            {
              text: "Todo mundo erra, Lucas, ninguém é perfeito e você precisa aceitar isso. Vamos trocar esse pensamento por 'eu sou um ótimo profissional e faço tudo muito bem'.",
              quality: "ok",
              points: 1,
              feedback: "Substituir um pensamento negativo por uma frase excessivamente positiva e genérica tende a não convencer o paciente deprimido; a TCC busca pensamentos realistas e baseados em evidências, não slogans otimistas."
            },
            {
              text: "Por que você acha que na sua infância aprendeu a se cobrar tanto por erros de cálculo? Talvez seu pai fosse muito exigente quando você tirava notas baixas na escola.",
              quality: "poor",
              points: 0,
              feedback: "Embora a história de vida ajude a entender crenças centrais em momentos oportunos, especular interpretações prontas sobre o passado neste ponto interrompe o exame estruturado da cognição atual."
            }
          ]
        },
        {
          speaker: "Lucas",
          context: "Ativação comportamental — enfrentando a inércia e a perda de prazer",
          dialogue: "Faz sentido... eu não chamaria um colega de incompetente por isso. Só que mesmo entendendo racionalmente, quando chego em casa às 18h eu fico jogado no sofá rolando o celular até dormir. Não tenho motivação nenhuma para voltar à academia ou sair com meus amigos.",
          prompt: "Qual proposta aplica corretamente a Ativação Comportamental na TCC?",
          options: [
            {
              text: "Então vamos combinar uma virada completa já nesta semana: academia cinco dias, jantar com os amigos na quinta e zero celular depois das 20h para quebrar esse ciclo de vez.",
              quality: "poor",
              points: 0,
              feedback: "Metas grandiosas e rígidas num quadro depressivo aumentam muito a chance de fracasso, o que acaba confirmando a crença de incapacidade de Lucas e aprofundando o desânimo."
            },
            {
              text: "Na depressão, a motivação geralmente não vem antes da ação, ela costuma aparecer depois que a gente se movimenta um pouco. Qual seria uma atividade bem pequena e possível para você testar em dois dias desta semana — como caminhar 10 minutos na rua ou mandar uma mensagem para um amigo — e anotar seu humor antes e depois?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A Ativação Comportamental parte do princípio de que ação precede motivação, usa metas graduadas e realistas escolhidas com o paciente e monitora o impacto real no humor (domínio e prazer)."
            },
            {
              text: "Entendo, então talvez seja melhor esperar o seu ânimo melhorar um pouco nas próximas semanas antes de tentar qualquer atividade fora do sofá, para não se forçar demais.",
              quality: "ok",
              points: 1,
              feedback: "Respeitar o ritmo do paciente é importante, mas esperar passivamente a motivação surgir mantém o ciclo de inatividade e reduz ainda mais o contato com reforçadores positivos."
            }
          ]
        },
        {
          speaker: "Lucas",
          context: "Fechamento — planejando um experimento comportamental entre sessões",
          dialogue: "Caminhar 10 minutos depois do trabalho até parece viável, e eu poderia chamar meu amigo Thiago para um café rápido no sábado. Só que já bate aquele pensamento: 'Ele vai achar um saco me ver desanimado assim e vai se arrepender de ir'.",
          prompt: "Como transformar essa previsão negativa em um experimento comportamental para a semana?",
          options: [
            {
              text: "Pode confiar que o Thiago é seu amigo e não vai achar um saco; não dê bola para esse pensamento e vá ao café pensando positivo.",
              quality: "poor",
              points: 0,
              feedback: "Apenas tranquilizar o paciente ('confie que vai dar certo') gera alívio momentâneo, mas não ensina Lucas a testar empiricamente suas previsões catastróficas na vida real."
            },
            {
              text: "Que bom que você percebeu esse pensamento. Vamos anotá-lo no Registro de Pensamentos Disfuncionais e conversar sobre ele na próxima sessão antes de você decidir se chama o Thiago.",
              quality: "ok",
              points: 1,
              feedback: "Registrar o pensamento é útil, porém adiar indefinidamente o encontro pode reforçar a evitação social quando Lucas já demonstrou abertura para um passo pequeno e seguro."
            },
            {
              text: "Que tal tratarmos essa previsão como uma hipótese científica para testar no sábado? Você combina um café curto de 40 minutos com o Thiago, anota antes o que espera que aconteça e observa sinais concretos durante o encontro — como o tom dele ou se ele puxa assunto — para avaliarmos juntos na próxima sessão o que os dados mostraram.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Um experimento comportamental bem desenhado operacionaliza a previsão negativa como hipótese testável, define um passo manejável e usa dados reais da experiência para modificar crenças."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em TCC, você praticou a sequência essencial do trabalho com depressão: acolhimento empático antes da técnica, descoberta guiada de distorções cognitivas, questionamento socrático baseado em evidências, ativação comportamental em passos graduais e um experimento comportamental para testar previsões negativas na prática."
    },
    {
      id: "case-beh-fobia",
      title: "Sofia e o Volante Bloqueado",
      patientName: "Sofia, 24 anos",
      patientEmoji: "🚗",
      approachId: "behaviorismo",
      approachName: "Behaviorismo",
      difficulty: "facil",
      summary: "Sofia tirou a habilitação há dois anos, mas após uma freada brusca em uma avenida movimentada passou a evitar dirigir completamente. Hoje ela gasta boa parte do salário em aplicativos e sente vergonha por depender de caronas.",
      objective: "Aplicar análise funcional (A-B-C), identificar o reforço negativo da esquiva, estruturar hierarquia de exposição gradual, manejar picos de ansiedade sem fuga e reforçar aproximações sucessivas.",
      turns: [
        {
          speaker: "Sofia",
          context: "Investigação inicial — mapeando a tríplice contingência (A-B-C)",
          dialogue: "Eu sei que preciso voltar a dirigir, mas só de pensar no carro na garagem meu coração já dispara. Na semana passada eu estava pronta para ir trabalhar dirigindo e, no último minuto, desisti de novo. Eu sou muito covarde, nunca vou perder esse trauma.",
          prompt: "Como você inicia a Análise Funcional (A-B-C) do comportamento de Sofia?",
          options: [
            {
              text: "Em vez de chamar isso de covardia, vamos mapear a cena como uma sequência concreta: o que estava acontecendo logo antes de você desistir, exatamente o que você fez naquele instante e o que aconteceu com a sua ansiedade logo depois que cancelou a ida de carro?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Na Análise do Comportamento, evitamos rótulos internalistas ('covardia') e investigamos a tríplice contingência: Antecedentes (A), Comportamento observável/encoberto (B) e Consequências imediatas (C)."
            },
            {
              text: "Esse medo provavelmente representa um conflito inconsciente sobre perder o controle da sua própria vida adulta, e o carro virou o símbolo disso. Vamos explorar o que independência significa para você.",
              quality: "poor",
              points: 0,
              feedback: "Essa interpretação simbolista pertence a outra matriz teórica e se afasta da Análise do Comportamento, que foca nas variáveis ambientais e contingências funcionais que mantêm a resposta."
            },
            {
              text: "Vamos começar listando todas as vezes em que você evitou dirigir nos últimos seis meses e dar uma nota de 0 a 10 para o seu nível de medo em cada uma delas.",
              quality: "ok",
              points: 1,
              feedback: "Quantificar o medo e levantar frequência ajuda na linha de base, mas sem identificar os antecedentes e as consequências imediatas de um episódio específico ainda não há análise funcional completa."
            }
          ]
        },
        {
          speaker: "Sofia",
          context: "Identificação das consequências — compreendendo o reforço negativo",
          dialogue: "Foi assim: peguei a chave, desci até a garagem e vi o trânsito barulhento lá fora pela grade. Minhas mãos suaram, eu subi correndo, guardei a chave e pedi um carro por aplicativo. Na hora que confirmei a corrida, parecia que tinham tirado uma tonelada das minhas costas... só que depois no trabalho eu me senti péssima por ter fugido.",
          prompt: "Como explicar funcionalmente a Sofia o que mantém esse ciclo de esquiva?",
          options: [
            {
              text: "Você continua evitando porque se sente péssima no trabalho depois; essa culpa acaba punindo você e impedindo que você tenha coragem na manhã seguinte.",
              quality: "poor",
              points: 0,
              feedback: "A culpa tardia é uma consequência aversiva atrasada, mas o comportamento de esquiva é controlado principalmente pela consequência imediata — o alívio rápido da ansiedade."
            },
            {
              text: "Isso mostra que você aprendeu por condicionamento clássico a associar o barulho do trânsito ao perigo, então basta racionalizar que dirigir é seguro para o medo sumir.",
              quality: "ok",
              points: 1,
              feedback: "O condicionamento respondente ajuda a explicar a aquisição da resposta de medo, mas não explica sozinho por que a esquiva se fortalece — e apenas racionalizar não extingue uma contingência mantida por reforço negativo."
            },
            {
              text: "Olha a peça-chave nessa sequência: quando você sobe e pede o aplicativo, o alívio imediato de 'tirar uma tonelada das costas' funciona como um reforço negativo poderosíssimo. Por acontecer na hora, ele ensina ao seu organismo que fugir do carro traz segurança, mesmo que horas depois venha a frustração.",
              quality: "best",
              points: 2,
              feedback: "Exato! Explicar o reforço negativo (retirada imediata de um estímulo aversivo — a ansiedade — aumentando a probabilidade futura da esquiva) desculpabiliza Sofia e mostra exatamente onde precisamos intervir."
            }
          ]
        },
        {
          speaker: "Sofia",
          context: "Planejamento da intervenção — hierarquia de exposição gradual",
          dialogue: "Nossa, faz total sentido! É exatamente esse alívio na hora que me prende. Então o jeito é eu encarar logo a avenida movimentada amanhã no horário de pico para quebrar o medo de uma vez?",
          prompt: "Como responder à proposta de Sofia usando os princípios comportamentais de exposição?",
          options: [
            {
              text: "Sim, ir direto para a avenida no horário de pico é a forma mais rápida porque você enfrenta o pior cenário logo no primeiro dia e já resolve o problema.",
              quality: "poor",
              points: 0,
              feedback: "Jogar a paciente sem preparo no topo da hierarquia traz alto risco de pânico intenso e nova fuga, o que reforçaria negativamente ainda mais a esquiva e poderia causar abandono do processo."
            },
            {
              text: "Não precisamos pular direto para o cenário mais difícil. Vamos construir juntas uma hierarquia graduada de situações — começando por algo de ansiedade leve, como sentar no banco do motorista com o carro desligado, depois dar a volta no quarteirão num domingo cedo — e avançar degrau por degrau conforme o medo diminuir.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A exposição gradual (ou dessensibilização/aproximações graduadas) permite contato controlado com os estímulos ansiogênicos em níveis manejáveis, promovendo habituação e nova aprendizagem sem fuga."
            },
            {
              text: "Antes de chegar perto do carro, vamos passar os próximos meses apenas fazendo exercícios de respiração aqui no consultório até você não sentir mais nenhuma ansiedade ao pensar em trânsito.",
              quality: "ok",
              points: 1,
              feedback: "Treinar regulação fisiológica pode ser um apoio, mas evitar por meses o contato real com o estímulo mantém a esquiva; a meta não é zerar a ansiedade antes de agir, e sim aprender a agir em contato com ela."
            }
          ]
        },
        {
          speaker: "Sofia",
          context: "Preparo para o treino — manejo do pico de ansiedade sem resposta de fuga",
          dialogue: "Gostei da ideia dos degraus! No primeiro passo eu topo sentar no carro, ligar o motor e ficar ali na garagem por uns minutos. Mas e se meu coração disparar e eu sentir aquela vontade absurda de desligar tudo e subir correndo? Eu devo parar na hora?",
          prompt: "Qual orientação é coerente com o processo de extinção da esquiva e habituação?",
          options: [
            {
              text: "Se você sair correndo no pico da ansiedade, o alívio imediato volta a reforçar o medo. A proposta é combinar um passo que você consiga sustentar e permanecer no carro até notar a ansiedade começar a cair naturalmente — como uma onda que sobe, atinge um topo e depois desce sem que você precise fugir.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Permanecer em contato com o estímulo temido até a redução da ativação (prevenção da resposta de fuga/esquiva) quebra a contingência de reforço negativo e promove extinção respondente/operante."
            },
            {
              text: "Assim que o coração acelerar, desligue o carro e saia imediatamente para não criar outro trauma. No dia seguinte você tenta ficar trinta segundos a mais.",
              quality: "poor",
              points: 0,
              feedback: "Sair exatamente no momento de maior ansiedade produz alívio imediato contingente à fuga, reforçando negativamente o comportamento de evitar o carro."
            },
            {
              text: "Se o coração disparar, coloque uma música alta e converse no telefone o tempo todo para distrair totalmente a mente e não perceber que está dentro do carro.",
              quality: "ok",
              points: 1,
              feedback: "Distração excessiva funciona como comportamento de segurança/esquiva sutil, reduzindo o contato real com a situação e prejudicando a consolidação da nova aprendizagem."
            }
          ]
        },
        {
          speaker: "Sofia",
          context: "Sessão seguinte — reforço diferencial de aproximações sucessivas (modelagem)",
          dialogue: "Eu consegui fazer o degrau 1 três vezes nessa semana e ontem até dei a volta no quarteirão com o trânsito bem calmo! Mas ainda me sinto meio boba comemorando isso... uma pessoa normal atravessa a cidade inteira e eu mal dei uma volta na quadra.",
          prompt: "Como você utiliza modelagem e reforço positivo diante desse avanço de Sofia?",
          options: [
            {
              text: "Você tem razão em querer mais; dar uma volta no quarteirão é muito pouco ainda, então amanhã já vamos passar direto para a avenida principal para acelerar o resultado.",
              quality: "poor",
              points: 0,
              feedback: "Desvalorizar um ganho real e saltar degraus abruptamente funciona como punição/extinção do esforço de aproximação e ameaça a adesão ao plano comportamental."
            },
            {
              text: "Não se compare com os outros, cada pessoa tem seu tempo. Tente pensar positivo e se amar mais, que logo você estará atravessando a cidade sem problemas.",
              quality: "ok",
              points: 1,
              feedback: "Acolher é gentil, mas falta explicitar o princípio comportamental da modelagem e conectar o ganho concreto de Sofia a reforçadores naturais e planejados."
            },
            {
              text: "O que você fez não é pequeno: você rompeu dois anos de esquiva e praticou aproximações sucessivas reais! Na modelagem, cada degrau cumprido — ligar o carro, dar a volta na quadra — merece ser reconhecido e reforçado, porque é exatamente o acúmulo dessas vitórias concretas que constrói repertório para trajetos maiores.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Validar e reforçar diferencialmente aproximações sucessivas consolida o novo repertório operante, substitui a autocrítica por dados concretos de progresso e prepara o próximo degrau da hierarquia."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Behaviorismo, você aplicou a lógica da Análise do Comportamento de ponta a ponta: mapeou a tríplice contingência (A-B-C), identificou o reforço negativo que sustenta a esquiva, construiu uma hierarquia de exposição gradual, orientou o manejo do pico ansioso sem fuga e reforçou aproximações sucessivas por meio da modelagem."
    },
    {
      id: "case-hum-sentido",
      title: "Helena e o Silêncio Depois da Promoção",
      patientName: "Helena, 42 anos",
      patientEmoji: "🌅",
      approachId: "humanismo",
      approachName: "Humanismo & Existencial",
      difficulty: "medio",
      summary: "Helena acabou de conquistar a diretoria que planejou por dez anos, mas em vez de realização sente um vazio silencioso e desconexão com a própria rotina. Ela chega à terapia temendo parecer ingrata e sem saber o que realmente deseja.",
      objective: "Praticar escuta empática não diretiva, consideração positiva incondicional, exploração da incongruência Self real vs. Self ideal, awareness no aqui-e-agora (Gestalt) e busca de sentido em Frankl.",
      turns: [
        {
          speaker: "Helena",
          context: "Abertura da sessão — expressão de vazio e busca por acolhimento genuíno",
          dialogue: "Passei uma década correndo atrás dessa diretoria. Quando assinei a promoção no mês passado, todo mundo brindou e disse que eu zerei a vida. Só que eu chego em casa, tiro o salto e me dá um vazio tão grande que eu mal me reconheço no espelho.",
          prompt: "Como responder dentro da Abordagem Centrada na Pessoa (Carl Rogers)?",
          options: [
            {
              text: "Você provavelmente está com sintomas de burnout por trabalhar demais nos últimos anos. Eu recomendo tirar quinze dias de férias, começar yoga e delegar mais tarefas à sua equipe.",
              quality: "poor",
              points: 0,
              feedback: "Dar conselhos prontos e diagnósticos rápidos coloca o terapeuta como especialista que decide pela cliente, afastando-se da escuta fenomenológica e da autonomia da pessoa no Humanismo."
            },
            {
              text: "Entendo que você esteja se sentindo vazia, mas essa promoção foi uma conquista enorme. Talvez você só precise de uns meses para se acostumar com o cargo novo.",
              quality: "ok",
              points: 1,
              feedback: "Apesar do tom acolhedor, tentar amenizar o desconforto minimiza a experiência vivida por Helena no presente e fecha a exploração do que esse vazio está comunicando."
            },
            {
              text: "Parece haver um contraste muito doloroso entre a celebração de fora e o silêncio pesado que você sente quando fica sozinha consigo mesma — como se alcançar esse lugar tão esperado tivesse deixado a sensação de não se reconhecer mais nele.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O reflexo empático capta o significado emocional vivido por Helena sem julgar, interpretar de fora ou apressar soluções, convidando-a a aprofundar o contato com sua experiência interna."
            }
          ]
        },
        {
          speaker: "Helena",
          context: "Aprofundamento — lidando com culpa por meio da consideração positiva incondicional",
          dialogue: "É exatamente isso... e eu sinto até vergonha de falar em voz alta. Tem tanta gente querendo uma vaga dessas, meus pais têm tanto orgulho de mim, e eu aqui reclamando. Às vezes acho que sou egoísta e mimada por não ficar feliz com o que tenho.",
          prompt: "Como sustentar a consideração positiva incondicional diante da autocensura de Helena?",
          options: [
            {
              text: "Aqui você não precisa justificar ou merecer o direito de sentir o que sente, Helena. Ter gratidão pelas suas conquistas e, ao mesmo tempo, experimentar um vazio verdadeiro não te torna egoísta — há espaço inteiro para essa contradição existir aqui sem julgamento.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A consideração positiva incondicional de Rogers oferece aceitação genuína sem condições de valor, permitindo que Helena baixe as defesas e escute sua experiência organísmica com honestidade."
            },
            {
              text: "Você não é egoísta, você é uma mulher batalhadora e admirável! Não deveria sentir vergonha nenhuma, precisa ter mais orgulho de si mesma.",
              quality: "ok",
              points: 1,
              feedback: "Elogiar e dizer o que ela 'deveria' sentir nasce de boa intenção, mas ainda opera com julgamentos de valor externos em vez de acolher livremente o conflito interno tal como ela o vive."
            },
            {
              text: "Na verdade, se você olhasse para pessoas em situações financeiras mais difíceis, talvez conseguisse valorizar melhor essa conquista e superar esse sentimento de ingratidão.",
              quality: "poor",
              points: 0,
              feedback: "Moralizar o sofrimento com comparações reforça a culpa e as condições de valor que justamente aprisionam Helena, contrariando frontalmente a postura humanista."
            }
          ]
        },
        {
          speaker: "Helena",
          context: "Exploração da identidade — incongruência entre Self real e Self ideal",
          dialogue: "Falar isso sem ser julgada dá até um nó na garganta. Pensando bem, desde a faculdade eu fui construindo a 'Helena impecável': sempre disponível, sempre promovida, a filha exemplar. Só que quase nunca parei para perguntar o que eu, de verdade, gostava de fazer com os meus dias.",
          prompt: "Como ajudar Helena a explorar a distância entre seu Self real e seu Self ideal?",
          options: [
            {
              text: "Então está claro que você precisa pedir demissão dessa diretoria e romper com as expectativas dos seus pais para finalmente ser autêntica.",
              quality: "poor",
              points: 0,
              feedback: "Prescrever rupturas drásticas desrespeita a autodeterminação da cliente; no Humanismo, a escolha autêntica precisa emergir da própria pessoa, não de uma diretriz do terapeuta."
            },
            {
              text: "Você está descrevendo duas versões muito presentes: essa 'Helena impecável' que aprendeu a atender expectativas para ser valorizada, e uma outra parte sua que ficou silenciosa por anos. O que essa Helena mais genuína sente que ficou de fora enquanto você sustentava esse papel?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A pergunta ilumina com delicadeza a incongruência entre valores introjetados (Self ideal/condições de valor) e a experiência organísmica (Self real), favorecendo a tendência atualizante."
            },
            {
              text: "Isso em psicologia se chama incongruência do Self segundo Carl Rogers, quando as condições de valor dos pais afastam o organismo da tendência atualizante. Você já leu algo sobre isso?",
              quality: "ok",
              points: 1,
              feedback: "A referência teórica é precisa, mas transformar um momento emocionalmente vivo em aula expositiva intelectualiza a sessão e distancia Helena do contato com seus sentimentos."
            }
          ]
        },
        {
          speaker: "Helena",
          context: "Presença no aqui-e-agora — recurso fenomenológico da Gestalt-terapia",
          dialogue: "Quando você pergunta o que ficou de fora, eu começo a falar rápido, dou uma risadinha nervosa e já tento mudar de assunto para os prazos da empresa. Meu peito fica apertado e meus ombros sobem na hora.",
          prompt: "Como trabalhar esse momento no aqui-e-agora sob a perspectiva da Gestalt-terapia?",
          options: [
            {
              text: "Vamos deixar essas sensações físicas de lado por enquanto e fazer uma lista racional de prós e contras da sua carreira para manter o foco objetivo.",
              quality: "poor",
              points: 0,
              feedback: "Descartar os sinais corporais presentes reforça exatamente a desconexão e a intelectualização que Helena utiliza para evitar o contato com a própria experiência."
            },
            {
              text: "Esse aperto no peito provavelmente é ansiedade acumulada dos prazos da empresa. Respire fundo três vezes e me conte o que aconteceu na última reunião de diretoria.",
              quality: "ok",
              points: 1,
              feedback: "Redirecionar o assunto para a reunião tira Helena do momento presente e perde uma oportunidade rica de ampliar a awareness sobre o que emerge ali na sala."
            },
            {
              text: "Fique um instante com isso que você acabou de notar, sem pressa de fugir para os prazos: perceba seus ombros tensos e esse aperto no peito agora. Se esse aperto pudesse dizer uma frase em primeira pessoa para você neste momento, o que ele diria?",
              quality: "best",
              points: 2,
              feedback: "Muito bom! Convidar Helena à awareness no aqui-e-agora e dar voz fenomenológica à experiência corporal é uma intervenção clássica da Gestalt-terapia para integrar o que está sendo evitado."
            }
          ]
        },
        {
          speaker: "Helena",
          context: "Horizonte existencial — liberdade, responsabilidade e descoberta de sentido (Frankl)",
          dialogue: "Se ele falasse, diria: 'Eu estou cansada de só cumprir metas que não aquecem minha alma'. Eu sempre quis ensinar, mentorar pessoas mais novas, ter tempo de criar projetos com impacto social... mas sinto medo de descobrir o que fazer com a minha liberdade agora.",
          prompt: "Como integrar o olhar da Logoterapia (Viktor Frankl) nesse encerramento reflexivo?",
          options: [
            {
              text: "Essa fala revela valores muito vivos em você — contribuir, ensinar, criar algo que importe. Em vez de perguntar o que a vida ainda te deve ou esperar uma resposta pronta, que pequeno passo responsável você poderia escolher, dentro da sua realidade atual, para aproximar seus dias desse sentido?",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Em Viktor Frankl, o sentido não é inventado do nada nem imposto de fora, mas descoberto por meio de valores criativos, vivenciais e atitudinais, exercendo liberdade com responsabilidade concreta."
            },
            {
              text: "O sentido da vida é sempre ajudar os outros, então o caminho certo para você é montar uma ONG e abandonar o mundo corporativo o quanto antes.",
              quality: "poor",
              points: 0,
              feedback: "Para Frankl, o sentido é único e intransferível para cada pessoa em cada situação; o terapeuta jamais deve ditar qual é o sentido 'correto' da vida do cliente."
            },
            {
              text: "Que bom que você percebeu que gosta de ensinar! Isso prova que o vazio acabou e que agora basta organizar a sua agenda para tudo ficar resolvido.",
              quality: "ok",
              points: 1,
              feedback: "Celebrar a descoberta é positivo, porém simplificar o processo existencial como 'problema resolvido' ignora a angústia legítima da liberdade e o caminho contínuo de escolhas responsáveis."
            }
          ]
        }
      ],
      closingInsight: "Nesta sessão Humanista-Existencial, você praticou a postura fenomenológica centrada na pessoa: acolheu sem conselhos prontos, sustentou consideração positiva incondicional, iluminou a incongruência entre Self real e Self ideal, cultivou awareness no aqui-e-agora da Gestalt e abriu caminho para escolhas de sentido e responsabilidade inspiradas em Frankl."
    },
    {
      id: "case-psi-luto",
      title: "Rafael e a Sombra da Perda",
      patientName: "Rafael, 31 anos",
      patientEmoji: "🕯️",
      approachId: "psicanalise",
      approachName: "Psicanálise",
      difficulty: "medio",
      summary: "Há oito meses Rafael terminou um relacionamento de seis anos após descobrir uma traição e, pouco depois, enfrentou a morte súbita do tio que o criou. Desde então alterna insônia, sensação de vazio e ataques implacáveis contra si mesmo.",
      objective: "Sustentar a associação livre, pontuar atos falhos sem interpretação selvagem, escutar ambivalência afetiva no luto/melancolia, manejar a transferência e respeitar o tempo da elaboração.",
      turns: [
        {
          speaker: "Rafael",
          context: "Início da sessão — resistência e sustentação da associação livre",
          dialogue: "Hoje eu vim sem saber direito o que falar. Fiquei lembrando de uma cena boba da minha infância, da bicicleta quebrada na garagem do meu tio, nada a ver com o término nem com a minha insônia. Desculpa, acho que estou desviando do assunto e tomando o seu tempo à toa.",
          prompt: "Como você sustenta a regra fundamental da associação livre nesse momento?",
          options: [
            {
              text: "Realmente, é melhor mantermos o foco na pauta de hoje que é a sua insônia e o término do namoro, para aproveitarmos bem os cinquenta minutos.",
              quality: "poor",
              points: 0,
              feedback: "Conduzir rigidamente a pauta censura justamente os derivados do inconsciente que surgem de modo aparentemente 'sem sentido' na associação livre."
            },
            {
              text: "Nada do que vem à mente aqui é à toa, Rafael. Justamente quando algo parece 'bobo' ou fora do assunto, pode haver um fio importante pedindo escuta — o que mais te veio junto com essa lembrança da bicicleta quebrada?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A regra fundamental convida o analisando a falar o que lhe ocorrer sem censura prévia; acolher o que parece irrelevante abre caminho para associações inconscientes sobre perda e reparação."
            },
            {
              text: "A bicicleta quebrada claramente simboliza o seu relacionamento que quebrou e o desamparo diante da morte do seu tio. Vamos analisar esse símbolo agora.",
              quality: "ok",
              points: 1,
              feedback: "Embora a hipótese possa ter ressonância, decifrar o símbolo de imediato no lugar do paciente fecha a associação livre em vez de permitir que o próprio Rafael construa sentidos."
            }
          ]
        },
        {
          speaker: "Rafael",
          context: "Escuta do inconsciente — pontuando um ato falho sem interpretação selvagem",
          dialogue: "Meu tio sempre consertava tudo com paciência, nunca gritava. Já com a Camila foi o oposto no final... eu fiz de tudo para salvar o namoro, eu realmente só queria que ela ficasse... quer dizer, que ela sumisse — nossa, não, que ela ficasse comigo! Que besteira, troquei as palavras porque dormi mal.",
          prompt: "Qual é o manejo analítico mais adequado diante desse ato falho?",
          options: [
            {
              text: "Você disse 'que ela sumisse' e logo tentou apagar como besteira do cansaço. Antes de passar por cima dessa troca, o que aparece em você quando escuta essa palavra que escapou?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Na psicanálise, o ato falho é uma formação do inconsciente: pontuar com delicadeza e devolver a pergunta ao sujeito abre espaço de elaboração sem impor uma verdade pronta."
            },
            {
              text: "Isso foi um ato falho freudiano clássico: seu inconsciente odeia a Camila e deseja a destruição dela, por isso você se sabota com insônia.",
              quality: "poor",
              points: 0,
              feedback: "Essa é uma 'interpretação selvagem' — autoritária, prematura e invasiva — que tende a intensificar resistências e culpa em vez de promover simbolização."
            },
            {
              text: "Fica tranquilo, acontece com todo mundo trocar palavras quando está cansado. Continue me contando o que você fez para tentar salvar o namoro.",
              quality: "ok",
              points: 1,
              feedback: "Embora evite invadir o paciente, concordar com a racionalização do cansaço desperdiça um significante precioso que emergiu na fala de Rafael."
            }
          ]
        },
        {
          speaker: "Rafael",
          context: "Luto e melancolia — trabalhando ambivalência afetiva e autocrítica severa",
          dialogue: "Me dá um alívio estranho e ao mesmo tempo um horror admitir que eu tenho raiva dela — e até raiva do meu tio por ter partido sem se despedir. Só que logo depois essa raiva some e eu só consigo pensar que o lixo aqui sou eu, que eu sou defeituoso e não mereço ser amado por ninguém.",
          prompt: "Como escutar e intervir sobre essa virada da raiva contra o próprio Eu?",
          options: [
            {
              text: "Você não tem motivo para sentir raiva do seu tio que morreu, isso é injusto com a memória dele. Tente guardar apenas as lembranças boas de quem te criou.",
              quality: "poor",
              points: 0,
              feedback: "Censurar a raiva alimenta o recalque e a culpa moral, empurrando ainda mais a agressividade contra o próprio Eu — dinâmica central na melancolia descrita por Freud."
            },
            {
              text: "Percebo que você está muito duro consigo mesmo. Vamos listar três qualidades suas para combater essa ideia de que você não merece ser amado.",
              quality: "ok",
              points: 1,
              feedback: "Tentar contrapor a autocrítica com elogios ou listas racionais pertence a outra lógica clínica e não toca no conflito de ambivalência afetiva que está operando na fala de Rafael."
            },
            {
              text: "É muito marcante esse movimento que você acabou de descrever: quando a raiva por quem te feriu ou te deixou parece insuportável de sentir, ela dá meia-volta e recai inteira sobre você mesmo em forma de ataque. Como se amar alguém e sentir raiva pela perda não pudessem caber juntos.",
              quality: "best",
              points: 2,
              feedback: "Excelente leitura psicanalítica! Inspirada em 'Luto e Melancolia' de Freud, a intervenção evidencia como a ambivalência não tolerada se volta contra o próprio ego sob forma de autoacusações severas."
            }
          ]
        },
        {
          speaker: "Rafael",
          context: "Manejo da transferência — quando o vínculo terapêutico entra em cena",
          dialogue: "Sabe, às vezes eu olho para você aqui em silêncio e tenho certeza de que você está me achando fraco e repetitivo, contando as mesmas lamentações há semanas. É igualzinho ao jeito que eu sentia que a Camila já não tinha mais paciência comigo no final.",
          prompt: "Como manejar essa fala transferencial em sessão?",
          options: [
            {
              text: "De jeito nenhum, Rafael! Eu nunca acho meus pacientes fracos, você pode ter certeza absoluta de que eu gosto muito de atender você.",
              quality: "ok",
              points: 1,
              feedback: "Tranquilizar rapidamente pode acalmar na superfície, mas fecha a análise da transferência — perdendo a chance de investigar como uma cena relacional antiga está se atualizando ali."
            },
            {
              text: "Você trouxe algo muito importante para a nossa conversa: aqui mesmo, no meu silêncio, surgiu essa certeza de ser visto como alguém cansativo e fraco — bem parecida com o que você viveu com a Camila. Vale escutarmos o que esse olhar crítico desperta em você quando se sente exposto.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Em vez de negar defensivamente ou confirmar a fantasia, o analista acolhe a transferência como material clínico vivo, permitindo que Rafael reconheça a repetição no vínculo."
            },
            {
              text: "Se você acha que estou sem paciência com você, talvez seja melhor encerrarmos o processo ou você procurar outro profissional com quem se sinta mais à vontade.",
              quality: "poor",
              points: 0,
              feedback: "Reagir defensivamente à transferência atua a própria rejeição temida pelo paciente, rompendo o enquadre analítico justamente quando o material mais importante emerge."
            }
          ]
        },
        {
          speaker: "Rafael",
          context: "Encerramento — sustentando a elaboração sem pressa de 'eliminar o sintoma'",
          dialogue: "É duro perceber que eu fico esperando ser rejeitado antes mesmo de falar... Mas me diz uma coisa: quantas sessões mais até essa dor do término e da falta do meu tio sumir de vez? Eu só queria uma técnica para apagar isso logo.",
          prompt: "Qual posicionamento reflete a ética psicanalítica sobre o tempo do luto e da elaboração?",
          options: [
            {
              text: "Eu compreendo a urgência de querer apagar uma dor que cansa tanto. Na análise, porém, o luto não funciona como um botão de apagar: elaborar leva um tempo singular para que essas perdas ganhem lugar na sua história sem que você precise continuar se destruindo por dentro. Podemos seguir construindo esse espaço no seu ritmo.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A psicanálise não promete eliminação rápida de sintomas como mercadoria, mas sustenta o trabalho de luto e elaboração (Durcharbeiten) respeitando a singularidade temporal do sujeito."
            },
            {
              text: "Se você seguir direitinho tudo o que conversarmos, em exatamente seis sessões essa dor vai desaparecer por completo e você estará pronto para outro relacionamento.",
              quality: "poor",
              points: 0,
              feedback: "Prometer prazos fixos de cura e apagamento da dor desrespeita a complexidade do luto e a ética clínica, além de gerar frustração inevitável."
            },
            {
              text: "A psicanálise não tem prazo porque o inconsciente é infinito, então não adianta perguntar quando a dor vai melhorar; o certo é aceitar sofrer em silêncio.",
              quality: "ok",
              points: 1,
              feedback: "Embora seja verdade que não há prazo fixo, responder de forma fria e fatalista ('aceitar sofrer') soa desacolhedor e não transmite o sentido vivo da elaboração psíquica."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento psicanalítico, você exercitou pilares da escuta clínica: sustentou a associação livre diante da censura, pontuou um ato falho sem cair em interpretação selvagem, reconheceu a ambivalência e a autocrítica melancólica, acolheu a transferência como material de trabalho e respeitou o tempo singular da elaboração do luto."
    },
    {
      id: "case-sis-casal",
      title: "Marina, Diego e a Dança do Silêncio e da Cobrança",
      patientName: "Marina (35) e Diego (37)",
      patientEmoji: "🧩",
      approachId: "sistemica",
      approachName: "Sistêmica",
      difficulty: "dificil",
      summary: "Casados há sete anos, Marina e Diego chegam à terapia de casal exaustos de discussões semanais que terminam com ela chorando e ele se trancando no escritório. Cada um acredita que o problema se resolveria se o outro mudasse primeiro.",
      objective: "Manter neutralidade sistêmica, formular perguntas circulares, superar a causalidade linear, aplicar conotação positiva/reenquadre e propor mudança concreta no padrão interacional.",
      turns: [
        {
          speaker: "Marina",
          context: "Início da sessão — ambos tentam puxar o terapeuta para o papel de juiz",
          dialogue: "Doutor(a), fala a verdade para ele: toda vez que eu tento conversar sobre a casa ou sobre nós dois, o Diego pega o celular ou vai para o escritório e me deixa falando sozinha! Eu só aumento o tom porque ele me ignora. Não está óbvio que quem destrói o diálogo aqui é ele?",
          prompt: "Como manter a neutralidade e a curiosidade sistêmica diante desse convite para tomar partido?",
          options: [
            {
              text: "Marina tem razão em um ponto, Diego: sair da sala e pegar o celular quando sua esposa quer conversar realmente é desrespeitoso e precisa parar hoje mesmo.",
              quality: "poor",
              points: 0,
              feedback: "Tomar partido de um cônjuge rompe a neutralidade sistêmica, faz Diego se sentir julgado e tende a sabotar a aliança terapêutica com o sistema do casal."
            },
            {
              text: "Marina, você também precisa reconhecer que levantar o tom de voz assusta o Diego, então os dois estão errados igualmente nessa briga.",
              quality: "ok",
              points: 1,
              feedback: "Distribuir culpa ('os dois estão errados') ainda opera na lógica moral de tribunal, em vez de despertar curiosidade sobre o padrão relacional que prende ambos."
            },
            {
              text: "Marina, dá para perceber o quanto dói sentir que você fala e não é alcançada; e Diego, imagino que desse lado também exista uma leitura muito diferente do que acontece nessa hora. Em vez de procurar um culpado hoje, quero entender com vocês dois como essa conversa acaba sempre travando no mesmo lugar.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A neutralidade sistêmica (ou multiparcialidade) valida a experiência de ambos sem virar juiz, deslocando o foco do 'quem está errado' para o padrão interacional do casal."
            }
          ]
        },
        {
          speaker: "Diego",
          context: "Aprofundamento — usando perguntas circulares para ampliar perspectivas",
          dialogue: "Eu não ignoro por maldade! É que quando ela já chega apontando o dedo e listando tudo o que eu fiz errado, eu sinto que qualquer coisa que eu disser vai virar uma briga de duas horas. Aí eu me fecho para não falar besteira e não piorar tudo.",
          prompt: "Qual pergunta exemplifica uma Pergunta Circular da Terapia Sistêmica?",
          options: [
            {
              text: "Diego, por que você tem tanta dificuldade emocional de lidar com críticas desde a sua infância?",
              quality: "poor",
              points: 0,
              feedback: "Essa pergunta individualiza o problema e busca uma causa intrapsíquica linear em Diego, perdendo o foco sistêmico na interação presente entre o casal."
            },
            {
              text: "Diego, quando você se fecha e vai para o escritório para evitar que a briga cresça, o que você imagina que passa pela cabeça da Marina lá na sala — e o que ela costuma fazer logo em seguida?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A pergunta circular convida um membro a observar o impacto recíproco de suas ações no outro, revelando conexões relacionais que costumam ficar invisíveis no calor da briga."
            },
            {
              text: "Vocês dois concordam que precisam fazer um curso de comunicação não violenta para aprender a conversar com calma?",
              quality: "ok",
              points: 1,
              feedback: "É uma pergunta fechada e prescritiva que não explora como os comportamentos de Marina e Diego se retroalimentam mutuamente."
            }
          ]
        },
        {
          speaker: "Marina e Diego",
          context: "Quebra da causalidade linear — evidenciando o ciclo perseguidor-distanciador",
          dialogue: "Marina: 'Eu acho que ele não liga para mim e vou atrás dele no escritório falando mais alto!' Diego: 'E quando ela bate na porta falando mais alto, eu travo ainda mais e fico mudo. Mas só aconteceu porque ela começou cobrando!' Marina: 'Não, começou quando você sumiu no domingo!'",
          prompt: "Como sair da disputa linear de 'quem começou' e tornar o ciclo visível ao casal?",
          options: [
            {
              text: "Olhem o desenho que acabou de aparecer aqui na nossa frente: quanto mais a Marina busca contato com urgência para não se sentir sozinha, mais o Diego se retrai para evitar explosão — e quanto mais o Diego se retrai, mais a Marina insiste. Ninguém 'começa' sozinho; vocês estão presos numa dança circular onde o inimigo comum é esse ciclo, não um ao outro.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Sair da pontuação linear ('quem começou') para a causalidade circular externaliza o padrão perseguidor-distanciador e une o casal contra o ciclo em vez de um contra o outro."
            },
            {
              text: "Vamos voltar no calendário do domingo passado passo a passo para descobrir exatamente quem falou a primeira frase áspera e encerrar essa dúvida.",
              quality: "poor",
              points: 0,
              feedback: "Tentar arbitrar o ponto zero de uma briga cai exatamente na armadilha da pontuação linear (Watzlawick) e só alimenta a escalada simétrica de acusações."
            },
            {
              text: "Parece que vocês têm estilos de personalidade incompatíveis: Marina é muito expansiva e Diego é muito reservado, então sempre haverá atrito.",
              quality: "ok",
              points: 1,
              feedback: "Rotular o problema como traços fixos de personalidade engessa o casal e tira a esperança de transformação interacional, algo que a visão sistêmica busca evitar."
            }
          ]
        },
        {
          speaker: "Diego",
          context: "Reenquadre e conotação positiva — reconhecendo a intenção protetiva oculta",
          dialogue: "Nunca tinha visto como uma dança... mas faz sentido, parece mesmo um disco riscado. Só fico triste porque parece que a gente só se machuca tentando conversar.",
          prompt: "Como utilizar a Conotação Positiva / Reenquadre Sistêmico nesse momento?",
          options: [
            {
              text: "Se vocês se machucam toda vez que conversam, o melhor é evitar qualquer assunto delicado por um mês para dar um descanso ao casamento.",
              quality: "poor",
              points: 0,
              feedback: "Prescrever evitação generalizada reforça o polo distanciador e mantém o casal preso em assuntos não resolvidos, sem transformar o significado do padrão."
            },
            {
              text: "O lado bom é que vocês ainda brigam, porque casal que não briga já desistiu do relacionamento; então continuem discutindo até se entenderem.",
              quality: "ok",
              points: 1,
              feedback: "Apesar de tentar trazer um olhar menos catastrófico, incentivar que continuem brigando do mesmo jeito é simplista e não ilumina as necessidades afetivas subjacentes."
            },
            {
              text: "Por mais doloroso que esse ciclo seja, chama atenção que os dois estão tentando proteger a relação à sua maneira: a insistência da Marina luta para que vocês não percam a conexão, e o silêncio do Diego tenta impedir que uma briga fira vocês de forma irreversível. O paradoxo é que duas tentativas de cuidado acabam disparando o medo do outro.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A conotação positiva reenquadra comportamentos vistos como hostis em tentativas desencontradas de proteção e vínculo, reduzindo a defensividade e abrindo empatia mútua."
            }
          ]
        },
        {
          speaker: "Marina",
          context: "Intervenção interacional — construindo um novo passo na dança do casal",
          dialogue: "Ouvir que ele fica quieto com medo de nos machucar muda bastante a forma como eu olho para a porta fechada... Mas em casa, na hora da tensão, como a gente faz para não cair na mesma dança de sempre?",
          prompt: "Qual proposta promove uma mudança concreta no padrão interacional do casal?",
          options: [
            {
              text: "Cada um escreve uma lista secreta com dez defeitos do outro para trazer na próxima semana, assim avaliamos quem cedeu mais.",
              quality: "poor",
              points: 0,
              feedback: "Listas de acusações reativam a competição e a causalidade linear, indo na contramão de qualquer mudança interacional colaborativa."
            },
            {
              text: "Vamos ensaiar um sinal novo para quebrar o roteiro: quando o Diego sentir que está travando, em vez de sumir em silêncio, ele diz 'preciso de 20 minutos para acalmar e eu volto às 20h para te ouvir'; e quando a Marina ouvir esse compromisso com hora marcada, ela experimenta segurar a cobrança até ele voltar. Como soa esse experimento para vocês?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Uma tarefa interacional específica e negociada altera simultaneamente os dois polos do sistema — oferecendo segurança de retorno para Marina e espaço de regulação para Diego."
            },
            {
              text: "A partir de hoje, toda vez que começarem a discutir, respirem fundo e lembrem que vocês se amam; só essa consciência já vai impedir novas brigas.",
              quality: "ok",
              points: 1,
              feedback: "O insight emocional é valioso, mas sem traduzir essa compreensão em um novo comportamento concreto e combinado entre ambos, o sistema tende a retornar à homeostase antiga sob estresse."
            }
          ]
        }
      ],
      closingInsight: "Nesta sessão de Terapia Sistêmica de Casal, você praticou habilidades avançadas de manejo relacional: preservou a neutralidade diante do convite ao julgamento, usou perguntas circulares, substituiu a causalidade linear pela leitura do ciclo perseguidor-distanciador, aplicou conotação positiva e desenhou uma mudança concreta no padrão interacional."
    },
    {
      id: "case-ava-psicodiagnostico",
      title: "Pedro e a Investigação Além do Rótulo",
      patientName: "Pedro, 19 anos",
      patientEmoji: "📋",
      approachId: "avaliacao",
      approachName: "Avaliação Psicológica",
      difficulty: "dificil",
      summary: "Pedro é calouro de Engenharia e foi encaminhado pela família após reprovar em duas disciplinas e relatar dificuldade intensa de concentração. Os pais já chegam convencidos de que ele tem TDAH e querem um laudo rápido para pedir tempo extra na faculdade.",
      objective: "Conduzir enquadre sem diagnóstico precipitado, selecionar métodos consultando o SATEPSI, integrar múltiplas fontes de dados, sustentar ética profissional diante de pressão familiar e realizar devolutiva clara.",
      turns: [
        {
          speaker: "Pedro",
          context: "Entrevista inicial — enquadre do psicodiagnóstico e hipóteses abertas",
          dialogue: "Meus pais viram vários vídeos na internet e têm certeza de que eu tenho TDAH. Eu até me desconcentro bastante nas aulas de cálculo, fico mexendo no celular e esqueço prazos, mas na escola eu nunca tive tanta dificuldade assim. Você já consegue me dizer hoje se eu tenho TDAH?",
          prompt: "Como você conduz o enquadre inicial e responde à pergunta de Pedro?",
          options: [
            {
              text: "Ainda não posso afirmar nem descartar TDAH hoje, Pedro. A avaliação psicológica é um processo investigativo em etapas: vamos levantar sua história escolar, rotina de sono, estado emocional e funcionamento cognitivo com calma para entender de verdade o que está afetando sua atenção — sem pular para rótulos prontos.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O psicodiagnóstico exige enquadre claro, postura investigativa e levantamento amplo de hipóteses diferenciais (incluindo ansiedade, adaptação universitária, sono e histórico de desenvolvimento — já que o TDAH requer sinais na infância)."
            },
            {
              text: "Pelo que você descreveu de mexer no celular, esquecer prazos e se desconcentrar em cálculo, parece muito um quadro de TDAH desatento. Vamos aplicar um questionário rápido hoje para já confirmar.",
              quality: "poor",
              points: 0,
              feedback: "Fechar ou sugerir diagnóstico na primeira fala com base em sintomas inespecíficos (comuns em estresse, privação de sono e ansiedade) viola o rigor técnico da Avaliação Psicológica."
            },
            {
              text: "Como você ia bem na escola, já dá para descartar TDAH agora mesmo. Vamos focar a avaliação apenas em técnicas de estudo e organização de agenda.",
              quality: "ok",
              points: 1,
              feedback: "Embora o histórico escolar seja um dado relevante para o critério de início na infância, descartar precocemente sem investigar compensações ou outros contextos também fecha a investigação cedo demais."
            }
          ]
        },
        {
          speaker: "Pedro",
          context: "Planejamento técnico — seleção multimétodo e verificação no SATEPSI",
          dialogue: "Entendi! Achei que avaliação psicológica fosse só responder um teste impresso de atenção que tem na internet e pronto. Como você escolhe quais testes e ferramentas usar comigo?",
          prompt: "Como explicar e estruturar a escolha dos instrumentos segundo as normas brasileiras (CFP/SATEPSI)?",
          options: [
            {
              text: "Eu uso sempre a mesma bateria fixa de dez testes para todos os jovens de 19 anos, incluindo um questionário gratuito de TDAH que encontrei traduzido em um blog americano.",
              quality: "poor",
              points: 0,
              feedback: "Usar baterias rígidas sem critério clínico e aplicar instrumentos sem validação brasileira ou parecer favorável no SATEPSI fere gravemente as resoluções do CFP."
            },
            {
              text: "Vamos aplicar um teste de inteligência famoso para ver se você acompanha Engenharia; se a pontuação for alta, o problema de concentração está automaticamente explicado.",
              quality: "ok",
              points: 1,
              feedback: "Apoiar-se em um único teste ou constructo isolado não atende à abordagem multimétodo e pode gerar conclusões reducionistas sobre um fenômeno complexo."
            },
            {
              text: "Usamos uma estratégia multimétodo: combinamos entrevistas clínicas, escalas e testes psicológicos selecionados especificamente para a sua faixa etária e suas hipóteses — e todo teste psicológico aplicado precisa ter parecer favorável e atualizado no SATEPSI do CFP, além de evidências de validade e normas para a população brasileira.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A Resolução CFP vigente estabelece a consulta obrigatória ao SATEPSI para testes psicológicos e recomenda a integração de fontes fundamentais e complementares adequadas ao público e objetivo avaliado."
            }
          ]
        },
        {
          speaker: "Pedro",
          context: "Integração de dados — articulando testes, entrevista, rotina e fatores emocionais",
          dialogue: "Nas sessões de testagem eu fui bem na maioria das tarefas de atenção concentrada, mas na última eu estava morto de sono e errei bastante. Pensando agora, desde que mudei de cidade para fazer faculdade eu durmo quatro horas por noite, fico ansioso com medo de decepcionar meus pais e mal saio do quarto.",
          prompt: "Como integrar esse conjunto de informações na análise psicológica do caso?",
          options: [
            {
              text: "Como você errou bastante na última tarefa de atenção, o escore baixo já fecha objetivamente o diagnóstico de TDAH, independentemente do sono ou da ansiedade.",
              quality: "poor",
              points: 0,
              feedback: "Interpretar um escore isolado de forma mecânica, ignorando variáveis situacionais (privação de sono, fadiga, ansiedade) e o histórico desenvolvimental, é um erro psicométrico e clínico grave."
            },
            {
              text: "Esse seu relato é fundamental para não lermos os números fora de contexto: seu desempenho preservado na maior parte das tarefas, a ausência de prejuízos marcantes na infância e a sobrecarga atual de privação de sono e ansiedade na transição universitária precisam ser integrados juntos para compreender a queda atencional.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A interpretação em avaliação psicológica nunca reduz a pessoa a um escore isolado: ela triangula resultados psicométricos, observação comportamental, história de vida e contexto emocional atual."
            },
            {
              text: "Então os testes não serviram para nada porque o sono atrapalhou; vamos jogar esses resultados fora e fazer apenas terapia conversada sem documento nenhum.",
              quality: "ok",
              points: 1,
              feedback: "Mesmo quando variáveis contextuais interferem em um subteste, o desempenho nas demais tarefas e a observação durante a aplicação fornecem dados valiosos quando interpretados com rigor técnico."
            }
          ]
        },
        {
          speaker: "Mãe de Pedro (por telefone, com ciência de Pedro)",
          context: "Dilema ético — pressão familiar por laudo direcionado",
          dialogue: "Psicólogo(a), eu sei que você ainda está fechando os resultados, mas a prova final do Pedro é mês que vem e nós estamos pagando particular justamente para agilizar. Você não pode já colocar TDAH no laudo para a faculdade liberar o tempo extra? A gente assume toda a responsabilidade.",
          prompt: "Qual postura atende ao Código de Ética Profissional do Psicólogo e às normas de documentos psicológicos?",
          options: [
            {
              text: "Compreendo a preocupação da senhora com o semestre do Pedro, mas eticamente e tecnicamente o laudo psicológico só pode registrar conclusões fundamentadas nos dados efetivamente avaliados — não é permitido emitir diagnóstico por solicitação prévia. Além disso, como Pedro é maior de idade, o compartilhamento das informações depende da autorização dele.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Você defendeu simultaneamente a autonomia técnica, a fidedignidade documental (Resolução CFP de documentos psicológicos), o sigilo de um paciente adulto e a postura respeitosa mas firme diante da pressão."
            },
            {
              text: "Como vocês estão pagando e o tempo extra só vai ajudar o Pedro na prova, posso colocar uma suspeita forte de TDAH no laudo provisório para não prejudicar a nota dele.",
              quality: "poor",
              points: 0,
              feedback: "Falsificar ou distorcer conclusões em documento psicológico sob pressão financeira ou familiar configura falta ética grave passível de sanção pelo Conselho Regional de Psicologia."
            },
            {
              text: "Não posso colocar TDAH porque os testes mostraram que o problema do Pedro é ansiedade por causa da cobrança de vocês e falta de sono; vou escrever isso no laudo e mandar para o seu e-mail.",
              quality: "ok",
              points: 1,
              feedback: "Recusar o laudo indevido está certo, mas revelar resultados clínicos do filho adulto diretamente à mãe sem autorização prévia de Pedro quebra o sigilo profissional e culpabiliza a família de forma inadequada."
            }
          ]
        },
        {
          speaker: "Pedro",
          context: "Entrevista devolutiva — comunicação acessível, ética e construtiva",
          dialogue: "Chegou o dia da devolutiva e eu confesso que estou nervoso. Afinal, o que tudo isso que a gente fez mostrou sobre mim? E o que eu faço a partir de agora?",
          prompt: "Como conduzir uma entrevista devolutiva clara e útil para Pedro?",
          options: [
            {
              text: "Aqui está o laudo impresso: você ficou no percentil 75 em atenção sustentada, percentil 20 na última prova sob fadiga e elevou o escore T de ansiedade clínica. Pode ler em casa e pesquisar os termos que não entender.",
              quality: "poor",
              points: 0,
              feedback: "Entregar números técnicos e jargões sem mediação verbal deixa o avaliando confuso e ansioso, desrespeitando a função terapêutica e educativa da entrevista devolutiva."
            },
            {
              text: "A boa notícia é que você não tem TDAH, então está tudo ótimo com você! É só dormir oito horas por noite que suas notas em cálculo vão melhorar sozinhas.",
              quality: "ok",
              points: 1,
              feedback: "Descartar um diagnóstico sem explicar o que de fato está causando o sofrimento e sem oferecer encaminhamentos deixa Pedro desamparado diante de dificuldades reais."
            },
            {
              text: "Vamos passar juntos pelos pontos principais em linguagem clara: seus resultados integrados não sustentam um diagnóstico de TDAH, pois suas capacidades atencionais estão preservadas quando descansado e não houve padrão semelhante na infância. O que aparece com força é o impacto da privação severa de sono e da ansiedade na adaptação à faculdade — por isso o laudo traz recomendações práticas de psicoterapia, higiene do sono e estratégias de estudo, e podemos tirar todas as suas dúvidas agora.",
              quality: "best",
              points: 2,
              feedback: "Excelente devolutiva! Une rigor técnico, linguagem acessível, reconhecimento das potencialidades e dificuldades reais, encaminhamentos construtivos e abertura para o diálogo ativo com o avaliando."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Avaliação Psicológica, você conduziu um psicodiagnóstico ético e rigoroso: estabeleceu enquadre sem diagnóstico precipitado, planejou avaliação multimétodo alinhada ao SATEPSI/CFP, integrou escores com história e contexto emocional, sustentou o sigilo e a integridade ética diante de pressão familiar e entregou uma devolutiva clara e orientadora."
    },
    {
      id: "case-esc-queixa",
      title: "Mateus, o 4º Ano e o Rótulo de 'Aluno-Problema'",
      patientName: "Escola Municipal Aurora (Mateus, 9 anos)",
      patientEmoji: "🎓",
      approachId: "escolar",
      approachName: "Escolar & Educação",
      difficulty: "medio",
      summary: "A coordenação de uma escola pública procura você (psicólogo escolar) pedindo para 'atender clinicamente o Mateus na sala ao lado' e encaminhá-lo ao neurologista porque ele conversa muito, levanta da carteira e não termina as cópias do quadro.",
      objective: "Atuar na perspectiva crítica da Psicologia Escolar: superar o modelo clínico individualizante, investigar o contexto pedagógico-relacional, evitar medicalização precipitada e envolver escola e família.",
      turns: [
        {
          speaker: "Coordenadora Pedagógica",
          context: "Recebimento da demanda — transformando a queixa individual em olhar institucional",
          dialogue: "Psicólogo(a), que bom que você chegou pela rede pública! Estamos encaminhando o Mateus do 4º ano para você atender toda semana em terapia aqui na escola e ver se ele precisa de remédio para hiperatividade. A turma inteira anda agitada, mas ele é o que mais dá trabalho.",
          prompt: "Qual posicionamento reflete a atuação ética e crítica da Psicologia Escolar?",
          options: [
            {
              text: "Pode deixar comigo: vou puxar o Mateus da sala toda terça-feira para fazer psicoterapia individual e já preparar um bilhete pedindo medicação ao pediatra.",
              quality: "poor",
              points: 0,
              feedback: "Fazer psicoterapia clínica individual na escola e induzir medicação reproduz o modelo médico-higienista criticado por Maria Helena Souza Patto e descaracteriza o papel institucional do psicólogo escolar."
            },
            {
              text: "Antes de focar apenas no Mateus como 'o problema', gostaria de observar a dinâmica do 4º ano, conversar com a professora sobre a rotina pedagógica e ouvir também o próprio Mateus e sua família. Assim entendemos a queixa escolar dentro do contexto completo.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Psicologia Escolar crítica olha a queixa escolar como produção relacional e institucional, envolvendo escola, práticas pedagógicas, turma, aluno e família em vez de patologizar a criança."
            },
            {
              text: "Não posso avaliar o Mateus porque psicólogos escolares não conversam com alunos; apenas realizo palestras gerais para os pais uma vez por semestre.",
              quality: "ok",
              points: 1,
              feedback: "Embora não faça psicoterapia clínica tradicional, o psicólogo escolar pode e deve escutar estudantes e observar salas de aula como parte de sua atuação institucional integrada."
            }
          ]
        },
        {
          speaker: "Professora Cláudia (4º ano)",
          context: "Observação em sala e escuta docente — sem culpabilizar a professora",
          dialogue: "Desculpa o desabafo, mas são 34 alunos, o livro didático é muito repetitivo e eu fico exausta tentando manter silêncio para eles copiarem do quadro. O Mateus termina de ler rápido, mas odeia copiar texto longo e aí começa a circular pela sala e puxar conversa.",
          prompt: "Como acolher a professora e ler esse dado pedagógico com base nas teorias da aprendizagem?",
          options: [
            {
              text: "A culpa então é da sua aula que está entediante e tradicional demais, professora. Se você parasse de passar cópia, o Mateus ficaria quieto.",
              quality: "poor",
              points: 0,
              feedback: "Trocar a culpabilização do aluno pela culpabilização individual da professora cria resistência e ignora as condições reais de trabalho docente (turma superlotada, sobrecarga)."
            },
            {
              text: "Obrigado por compartilhar isso com tanta sinceridade — conduzir 34 alunos com pouco apoio realmente sobrecarrega muito. Chama atenção que o Mateus compreende a leitura rápido e se agita na cópia mecânica; podemos pensar juntos em atividades colaborativas ou desafios na Zona de Desenvolvimento Proximal dele e da turma?",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Você acolheu o cansaço docente sem julgar e articulou a observação com Vygotsky e Ausubel: tarefas mecânicas sem significado desconectam o estudante, enquanto mediação e desafios colaborativos engajam toda a turma."
            },
            {
              text: "Se ele odeia copiar do quadro, então provavelmente tem disgrafia ou TDAH mesmo. Vamos aguardar o laudo médico para saber o que fazer em sala.",
              quality: "ok",
              points: 1,
              feedback: "Esperar um laudo médico para ajustar estratégias pedagógicas atrasa intervenções simples e reforça a lógica da medicalização da aprendizagem."
            }
          ]
        },
        {
          speaker: "Mateus (9 anos)",
          context: "Escuta do estudante — dando voz à criança para além do rótulo",
          dialogue: "Todo mundo aqui fala que eu sou bagunceiro e que tenho 'parafuso solto'. Mas eu gosto muito de ciências e de ajudar o Pedro a ler! Só que quando tem três lousas cheias pra copiar eu fico com a mão doendo e com tédio, aí eu levanto.",
          prompt: "Como valorizar a fala de Mateus e fortalecer sua autoestima no espaço escolar?",
          options: [
            {
              text: "Mateus, criança educada obedece e copia tudo sem reclamar; se você continuar levantando, vai acabar repetindo de ano.",
              quality: "poor",
              points: 0,
              feedback: "Ameaças e broncas reforçam o estigma de 'aluno-problema', minam o vínculo afetivo com a escola (Wallon) e não atacam a causa pedagógica do desengajamento."
            },
            {
              text: "Que legal ouvir o que você realmente curte, Mateus! Percebo que você gosta de aprender ciências e de ajudar colegas, e que os rótulos de 'bagunceiro' te chateiam. Vamos conversar com a professora para encontrar jeitos de usar essa sua curiosidade e vontade de ajudar nas aulas, combinando também momentos de foco.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Escutar a criança como sujeito de direitos, desfazer rótulos estigmatizantes e transformar interesses reais em pontes de participação (aprendizagem significativa e protagonismo) é o coração da prática escolar emancipatória."
            },
            {
              text: "Você é super inteligente, Mateus! Vou dizer para a professora deixar você livre para passear pela escola sempre que sentir tédio.",
              quality: "ok",
              points: 1,
              feedback: "Validar as qualidades de Mateus é importante, mas isentá-lo completamente dos combinados coletivos não promove convivência nem autorregulação em grupo."
            }
          ]
        },
        {
          speaker: "Mãe de Mateus",
          context: "Encontro família-escola — construindo parceria sem acusações",
          dialogue: "Vim aqui já com medo de levar bronca de novo... Toda semana me chamam só para reclamar do meu filho! Em casa ele é curioso, monta brinquedos e me ajuda, mas estou até pensando em pedir um remédio no posto porque a escola diz que ele não tem jeito.",
          prompt: "Como conduzir esse encontro entre família e escola?",
          options: [
            {
              text: "Fique tranquila: hoje chamamos a senhora justamente para construir uma parceria, não para acusar ninguém. O Mateus mostrou ótimas habilidades de leitura, interesse por ciências e colaboração com colegas; antes de qualquer ideia de medicação, vamos testar ajustes pedagógicos e combinados na sala e acompanhar juntos a evolução dele.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Acolher a família destacando potencialidades reais, desconstruir a pressa por medicalização e propor um plano conjunto rompe o ciclo histórico de culpabilização entre escola e familiares."
            },
            {
              text: "Realmente, se a escola já reclamou várias vezes, é melhor a senhora ir logo ao posto pedir um encaminhamento psiquiátrico e colocar limites mais rígidos em casa.",
              quality: "poor",
              points: 0,
              feedback: "Transferir a responsabilidade exclusivamente para a família e empurrar para medicação sem avaliação pedagógica e contextual reforça a patologização da infância."
            },
            {
              text: "A escola é que está exagerando com o seu filho; ignore os recados da agenda porque ele é perfeitamente normal e não precisa de nenhum acompanhamento.",
              quality: "ok",
              points: 1,
              feedback: "Desqualificar a escola diante da mãe rompe a ponte família-escola necessária para sustentar mudanças reais no cotidiano de Mateus."
            }
          ]
        },
        {
          speaker: "Equipe Escolar (Reunião de HTPC / Conselho)",
          context: "Fechamento institucional — consolidando mudanças coletivas na escola",
          dialogue: "Depois de duas semanas usando duplas colaborativas de leitura e reduzindo cópias mecânicas, o Mateus ficou super engajado e até outros três alunos que ficavam dispersos melhoraram muito! Como podemos manter esse olhar na escola toda?",
          prompt: "Qual proposta consolida uma atuação institucional duradoura da Psicologia Escolar?",
          options: [
            {
              text: "Como o caso do Mateus melhorou, meu trabalho aqui terminou; só me chamem de novo quando surgir outro aluno indisciplinado.",
              quality: "poor",
              points: 0,
              feedback: "Voltar a uma postura meramente reativa ('apagar incêndios individuais') desperdiça a chance de transformar a cultura institucional e o clima escolar."
            },
            {
              text: "Podemos incorporar essa experiência no Projeto Político-Pedagógico (PPP), criar espaços periódicos de escuta e formação com docentes sobre metodologias ativas, inclusão e mediação de conflitos, e revisar o fluxo de encaminhamentos para que dificuldades pedagógicas sejam pensadas coletivamente antes de gerar rótulos.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Participar do PPP, fortalecer coletivos docentes e qualificar o olhar institucional sobre a queixa escolar materializa as diretrizes do CFP/CREPOP e da Lei 13.935/2019."
            },
            {
              text: "Vamos aplicar um teste de QI em todos os alunos do 1º ao 5º ano no início do semestre para já separar em salas diferentes os rápidos e os lentos.",
              quality: "ok",
              points: 1,
              feedback: "Classificar e segregar turmas por testes psicométricos ressuscita práticas excludentes superadas pela Educação Inclusiva e pela Psicologia Escolar contemporânea."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia Escolar e da Educação, você aplicou os pilares da atuação institucional crítica: transformou uma demanda individualizante em análise do contexto pedagógico, acolheu o trabalho docente sem culpabilização, deu voz ao estudante, fortaleceu a parceria família-escola contra a medicalização precoce e consolidou ações no Projeto Político-Pedagógico."
    }
  ];
})();
