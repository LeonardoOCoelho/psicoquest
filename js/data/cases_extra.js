(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];

  var extraCases = [
    {
      id: "case-neu-avc",
      title: "Sr. Antônio e o Lado Esquecido do Mundo",
      patientName: "Sr. Antônio, 64 anos",
      patientEmoji: "🧠",
      approachId: "neuropsicologia",
      approachName: "Neuropsicologia",
      difficulty: "medio",
      summary: "Sr. Antônio, marceneiro aposentado, sofreu um AVC isquêmico no lobo parietal direito há dois meses. Ele chega à reabilitação neuropsicológica acompanhado da esposa, Dona Lúcia, apresentando heminegligência espacial esquerda, esbarrões em batentes e esquecimentos frequentes de compromissos e horários de remédios.",
      objective: "Praticar avaliação funcional ecológica pós-AVC, diferenciar heminegligência de cegueira visual primária, construir metas funcionais SMART, aplicar aprendizagem sem erro com compensações externas e orientar a cuidadora.",
      turns: [
        {
          speaker: "Sr. Antônio (com Dona Lúcia)",
          context: "Avaliação inicial — indo além dos escores isolados para a avaliação funcional",
          dialogue: "Doutora, eu não sei por que a Lúcia insiste que eu preciso disso. Eu consigo conversar direito, lembro do nome de todos os meus netos! Só que ela reclama que eu deixo metade da comida no prato, esqueço de tomar o remédio da pressão e ontem bati o ombro na porta do banheiro de novo.",
          prompt: "Como iniciar a avaliação neuropsicológica de forma ecológica e funcional?",
          options: [
            {
              text: "Vamos encerrar essa conversa rápida e aplicar imediatamente uma bateria de quatro horas de testes de QI e memória no papel para descobrir todos os déficits dele antes de ouvir a rotina.",
              quality: "poor",
              points: 0,
              feedback: "Uma bateria longa e desconectada das queixas reais fadiga um paciente pós-AVC e ignora a validade ecológica; na reabilitação neuropsicológica, entender o impacto na vida diária vem antes de acumular escores isolados."
            },
            {
              text: "O senhor tem razão: sua linguagem e memória antiga estão bem preservadas, e isso é um ótimo recurso! Ao mesmo tempo, esbarrar no batente, deixar metade do prato e esquecer os remédios são pistas preciosas. Vamos combinar testes breves com um mapeamento detalhado da sua rotina em casa para ver exatamente onde o AVC está atrapalhando sua independência?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A reabilitação neuropsicológica contemporânea (Barbara Wilson) integra avaliação psicométrica breve com avaliação funcional ecológica, valorizando funções preservadas e focando nas limitações reais do cotidiano."
            },
            {
              text: "Se o senhor lembra bem dos seus netos e conversa normalmente, então a sua memória está ótima; provavelmente os esbarrões são apenas falta de atenção comum da idade.",
              quality: "ok",
              points: 1,
              feedback: "Validar as habilidades preservadas ajuda no vínculo, mas atribuir sinais clássicos de lesão parietal direita e falhas de memória prospectiva à 'idade' atrasa o diagnóstico funcional e o plano de reabilitação."
            }
          ]
        },
        {
          speaker: "Dona Lúcia (esposa)",
          context: "Psicoeducação neuropsicológica — diferenciando heminegligência de cegueira",
          dialogue: "Mas eu não entendo, doutora! O oftalmologista disse que o olho esquerdo dele está perfeitamente saudável e o óculos está no grau certo. Então por que ele só faz a barba do lado direito do rosto e só lê o lado direito do jornal? Ele está fazendo corpo mole ou ficando cego mesmo?",
          prompt: "Como explicar à família a diferença entre heminegligência espacial e cegueira ocular?",
          options: [
            {
              text: "Não é corpo mole nem problema nos olhos, Dona Lúcia. O AVC atingiu o lobo parietal direito, que funciona como o 'holofote da atenção espacial' voltado para o lado esquerdo do corpo e do ambiente. Os olhos dele captam a imagem, mas o cérebro deixou de direcionar atenção automática para a esquerda — isso se chama heminegligência espacial unilateral, e tem treino específico.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Explicar com metáfora clara ('holofote da atenção') diferencia um déficit atencional cortical pós-lesão parietal direita de uma cegueira primária, reduzindo conflitos familiares e desculpabilizando o paciente."
            },
            {
              text: "Na verdade, quando o cérebro não enxerga metade do prato, é uma forma de cegueira definitiva do nervo óptico que o oftalmologista não detectou; infelizmente não há o que treinar.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! Heminegligência não é lesão do nervo óptico nem cegueira irrecuperável — trata-se de alteração na rede atencional parietal, responsiva a estratégias de varredura visual e reabilitação."
            },
            {
              text: "Isso acontece porque ele tem uma síndrome de negligência hemiespacial contralateral por disfunção da rede frontoparietal dorsal direita e desbalanço inter-hemisférico.",
              quality: "ok",
              points: 1,
              feedback: "O conteúdo neuroanatômico está correto, mas o excesso de jargão técnico sem tradução acessível dificulta que a esposa compreenda o fenômeno e consiga ajudar no dia a dia."
            }
          ]
        },
        {
          speaker: "Sr. Antônio",
          context: "Planejamento da reabilitação — definindo metas funcionais SMART",
          dialogue: "Agora que entendi que é o 'holofote' do cérebro, eu quero melhorar! Minha meta é ficar 100% igual eu era antes do AVC e nunca mais esquecer nada nem esbarrar em nada.",
          prompt: "Como transformar esse desejo amplo em metas funcionais SMART na reabilitação neuropsicológica?",
          options: [
            {
              text: "Ótima meta, Sr. Antônio! Vamos trabalhar para recuperar 100% da sua memória e da sua atenção exatamente como eram antes do AVC até o fim do mês.",
              quality: "poor",
              points: 0,
              feedback: "Prometer recuperação total com prazo irreal gera frustração, fere a ética profissional e não orienta intervenções concretas e mensuráveis no cotidiano."
            },
            {
              text: "Acho melhor eu mesma definir as metas aqui no meu prontuário com base nos seus testes, porque o objetivo principal agora é aumentar em 20 pontos a sua nota no teste de cancelamento de sinos.",
              quality: "ok",
              points: 1,
              feedback: "Melhorar escores em testes de papel e lápis não garante transferência automática para a vida real; na reabilitação centrada na pessoa, as metas devem ser funcionais e construídas junto ao paciente."
            },
            {
              text: "Sua vontade de voltar a ter autonomia é o motor da reabilitação. Para conseguirmos medir avanços reais, vamos transformar isso em metas concretas para as próximas quatro semanas — por exemplo: ler as notícias da manhã sem pular o início das linhas usando uma fita guia à esquerda, e tomar os três remédios diários no horário certo com apoio de um organizador e alarme?",
              quality: "best",
              points: 2,
              feedback: "Excelente! As metas são SMART (específicas, mensuráveis, alcançáveis, relevantes para a rotina dele e com prazo definido), centradas em autonomia funcional e co-construídas com o paciente."
            }
          ]
        },
        {
          speaker: "Sr. Antônio",
          context: "Intervenção cognitiva — aplicando aprendizagem sem erro e estratégias compensatórias",
          dialogue: "Essa ideia dos remédios e do jornal faz sentido! Mas na semana passada tentei decorar sozinho os horários dos cinco comprimidos chutando até acertar, e acabei tomando um remédio duas vezes. Fico com vergonha de usar caixinha ou bilhete, parece coisa de quem perdeu a cabeça.",
          prompt: "Como orientar estratégias de aprendizagem sem erro e compensação externa para os esquecimentos?",
          options: [
            {
              text: "Continue treinando decorar de cabeça sem olhar anotações; mesmo que erre algumas vezes no começo, forçar a memória por tentativa e erro é o único jeito de o cérebro voltar a funcionar.",
              quality: "poor",
              points: 0,
              feedback: "A tentativa e erro em pacientes com déficits de memória tende a consolidar justamente as respostas erradas (além do risco clínico com medicação!). Na reabilitação, evita-se erro durante a aprendizagem."
            },
            {
              text: "Usar apoios externos não é sinal de fraqueza — todo profissional organizado usa agenda e alarme! Em vez de adivinhar por tentativa e erro, vamos usar a aprendizagem sem erro e compensações práticas: um porta-comprimidos por turno com alarme no celular, um checklist fixo na cozinha e uma faixa vermelha na margem esquerda do jornal para lembrar seu olhar de começar sempre pela esquerda.",
              quality: "best",
              points: 2,
              feedback: "Impecável! A aprendizagem sem erro (errorless learning) reduz a consolidação de falhas, e as estratégias compensatórias (pista visual à esquerda + apoios externos de memória prospectiva) restauram autonomia com segurança e sem estigma."
            },
            {
              text: "Se o senhor tem vergonha de usar caixinha de remédio, então deixe que a Dona Lúcia dê todos os comprimidos na sua boca todos os dias para não correr risco.",
              quality: "ok",
              points: 1,
              feedback: "Garante segurança imediata, porém retira do Sr. Antônio a oportunidade de recuperar independência por meio de compensações bem aceitas e aumenta a sobrecarga da esposa."
            }
          ]
        },
        {
          speaker: "Dona Lúcia (esposa)",
          context: "Orientação familiar — equilibrando suporte, autonomia e cuidado com a cuidadora",
          dialogue: "Eu fico tão aflita vendo ele tropeçar ou demorar para se vestir que acabo vestindo a camisa nele, girando o prato e fazendo tudo rápido. Só que no fim do dia eu choro escondida de cansaço, e ele fica irritado dizendo que virou criança.",
          prompt: "Como orientar Dona Lúcia sobre manejo ambiental, autonomia e saúde da cuidadora?",
          options: [
            {
              text: "O seu cansaço é muito legítimo, Dona Lúcia — cuidar sozinha após um AVC pesa demais. Quando você faz tudo por ele, acaba se sobrecarregando e tirando o treino que o cérebro dele precisa. Que tal combinarmos pistas curtas em vez de fazer por ele ('olha até a fita vermelha do prato'), organizar objetos importantes à direita inicialmente para segurança enquanto treinamos o lado esquerdo, e incluir uma rede de apoio para você também descansar?",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Você validou a sobrecarga da cuidadora, orientou o uso de pistas graduadas que preservam a dignidade e o treino de autonomia do Sr. Antônio, e contemplou adaptações ambientais e rede de suporte familiar."
            },
            {
              text: "A senhora precisa parar de chorar e ser firme: nunca mais ajude o Sr. Antônio em nada, nem dê pistas, porque só sofrendo com a dificuldade ele vai se esforçar de verdade.",
              quality: "poor",
              points: 0,
              feedback: "Retirar todo apoio abruptamente aumenta risco de acidentes, frustração e conflitos conjugais, além de invalidar o esgotamento emocional da cuidadora."
            },
            {
              text: "Continue fazendo as tarefas mais difíceis por ele nos próximos meses até ele estar totalmente curado, mas tente dormir mais cedo para não ficar tão cansada.",
              quality: "ok",
              points: 1,
              feedback: "Embora demonstre preocupação com o cansaço de Dona Lúcia, manter a superproteção impede a generalização das estratégias compensatórias na rotina doméstica e mantém o ciclo de irritação e dependência."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Neuropsicologia aplicada à reabilitação pós-AVC, você percorreu os pilares da prática baseada em evidências: combinou avaliação funcional ecológica com psicoeducação clara sobre heminegligência parietal direita, transformou desejos vagos em metas SMART, aplicou aprendizagem sem erro e compensações externas (pista visual à esquerda e organizadores) e incluiu a esposa cuidadora no plano de autonomia e cuidado."
    },
    {
      id: "case-pat-diferencial",
      title: "Camila e a Depressão Que Não Respondia",
      patientName: "Camila, 29 anos",
      patientEmoji: "🩺",
      approachId: "psicopatologia",
      approachName: "Psicopatologia",
      difficulty: "dificil",
      summary: "Camila, arquiteta de 29 anos, procura atendimento psicológico frustrada por tratar há quatro anos uma 'depressão resistente' com diferentes antidepressivos que, segundo ela, ou não funcionam ou a deixam agitada e irritada. Uma investigação longitudinal cuidadosa revelará nuances decisivas para o diagnóstico diferencial.",
      objective: "Conduzir anamnese longitudinal além do episódio depressivo atual, investigar critérios de hipomania, realizar diagnóstico diferencial entre Depressão Unipolar, Bipolar Tipo II e Borderline, comunicar hipóteses sem rotulação e articular cuidado colaborativo com a psiquiatria.",
      turns: [
        {
          speaker: "Camila",
          context: "Acolhimento inicial — olhando além do recorte transversal da depressão atual",
          dialogue: "Já passei por três antidepressivos nos últimos anos e nada segura meu humor. Agora estou há quase dois meses sem energia, dormindo demais, chorando à toa e me sentindo um fracasso. Só não entendo por que da última vez que aumentaram a dose do remédio eu fiquei ligada no 220V, brigando com todo mundo e sem conseguir parar quieta.",
          prompt: "Qual é o passo investigativo mais relevante na avaliação psicopatológica neste momento?",
          options: [
            {
              text: "Isso mostra que você tem depressão grave resistente mesmo; não precisamos investigar fases anteriores da sua vida, vamos focar apenas em técnicas para aliviar a tristeza desta semana.",
              quality: "poor",
              points: 0,
              feedback: "Ignorar a história longitudinal e a reação atípica de agitação ao aumento de antidepressivo é uma das principais causas de subdiagnóstico do espectro bipolar na clínica."
            },
            {
              text: "Ficar agitada com antidepressivo significa que o remédio fez efeito colateral comum de ansiedade, então você provavelmente tem apenas depressão com Transtorno de Ansiedade Generalizada.",
              quality: "ok",
              points: 1,
              feedback: "Ativação inicial pode ocorrer em transtornos ansiosos, porém concluir isso sem investigar episódios prévios de elevação de humor ou energia deixa de rastrear uma pista clínica crítica."
            },
            {
              text: "Imagino o quanto tem sido cansativo tentar tantos caminhos sem sentir estabilidade, Camila. Esse relato de vários episódios depressivos e de ficar 'no 220V' quando subiram o antidepressivo é um dado importante: além das fases de queda, eu gostaria de explorar sua linha do tempo para saber se já houve períodos em que você se sentiu diferente do seu habitual — com energia, humor ou ritmo muito acima do normal.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Em Psicopatologia, o diagnóstico diferencial de depressão recorrente ou refratária exige avaliação longitudinal ativa de possíveis episódios prévios de hipomania ou mania — que raramente o paciente traz de forma espontânea."
            }
          ]
        },
        {
          speaker: "Camila",
          context: "Investigação semiológica — rastreando critérios específicos de hipomania",
          dialogue: "Olha, pensando bem... uns seis meses atrás eu tive uma semana incrível! Eu achei que finalmente tinha me curado da depressão. Mas será que conta como problema? Eu estava super produtiva, não precisava ir ao hospital nem nada disso.",
          prompt: "Quais perguntas investigam com precisão clínica um possível episódio hipomaníaco (DSM-5-TR)?",
          options: [
            {
              text: "Se você estava produtiva e não precisou de internação nem teve alucinações, então foi apenas uma semana boa de recuperação normal e podemos descartar qualquer alteração de humor.",
              quality: "poor",
              points: 0,
              feedback: "Erro clássico! Diferentemente da mania (Tipo I), a hipomania (Tipo II) NÃO envolve psicose nem exige hospitalização e muitas vezes é vivida inicialmente como 'alta produtividade', durando ao menos 4 dias consecutivos."
            },
            {
              text: "Justamente por muitas vezes parecer uma 'semana super produtiva', vale olharmos os detalhes com cuidado: naqueles dias, quantas horas você dormia e como acordava? Sua fala e pensamentos ficaram acelerados? Você assumiu projetos, gastos ou compromissos impulsivos por pelo menos quatro dias seguidos, a ponto de pessoas próximas notarem que você não parecia no seu ritmo habitual?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você investigou marcadores nucleares da hipomania no DSM-5-TR: redução da necessidade de sono (sentir-se descansada com poucas horas, diferente de insônia), pressão de fala/pensamento acelerado, aumento de atividade/impulsividade, duração mínima de 4 dias e mudança observável por terceiros."
            },
            {
              text: "Você se sentiu feliz naquela semana? Porque se sentiu felicidade intensa por um ou dois dias depois de um elogio no trabalho, já podemos fechar o diagnóstico de mania.",
              quality: "ok",
              points: 1,
              feedback: "Alegria reativa breve de 1 ou 2 dias não fecha critério para hipomania (mínimo 4 dias) nem para mania (mínimo 7 dias com prejuízo marcante/internação ou psicose); é preciso rigor na duração e nos sintomas energéticos."
            }
          ]
        },
        {
          speaker: "Camila",
          context: "Diagnóstico diferencial — Depressão Unipolar vs. Bipolar Tipo II vs. Borderline",
          dialogue: "Sim! Durou quase seis dias: eu dormia só três horas por noite e acordava elétrica, falando sem parar, abri um projeto de loja online de madrugada, gastei metade da reserva no cartão e minha sócia perguntou o que tinha acontecido comigo. Aí depois desabei de novo. Mas uma amiga minha disse que oscilar de humor assim é 'coisa de Borderline'. Como diferenciar?",
          prompt: "Como conduzir o raciocínio do diagnóstico diferencial entre Bipolar Tipo II e Transtorno da Personalidade Borderline?",
          options: [
            {
              text: "Essa é uma diferenciação clínica muito importante. Na hipomania do espectro Bipolar Tipo II, vemos episódios distintos que duram dias seguidos — com mudança clara de energia, ritmo acelerado e redução da necessidade de sono — alternando com episódios depressivos mais longos. Já no Transtorno da Personalidade Borderline, a instabilidade afetiva costuma ser mais rápida (horas), muito reativa a gatilhos interpessoais de rejeição ou abandono, ligada a padrões persistentes de identidade e vínculos. Também avaliamos se há traços que coexistem, sem conclusões apressadas.",
              quality: "best",
              points: 2,
              feedback: "Excelente raciocínio diferencial! Distinguir episodicidade sustentada com alteração sono/energia (Bipolar II) de labilidade afetiva reativa rápida e instabilidade identitária/relacional (TPB) — reconhecendo também a possibilidade de comorbidade — é o padrão-ouro em Psicopatologia."
            },
            {
              text: "Bipolaridade e Borderline são praticamente o mesmo transtorno com nomes diferentes; como você oscilou entre tristeza e empolgação, qualquer um dos dois diagnósticos serve igual para o tratamento.",
              quality: "poor",
              points: 0,
              feedback: "Equívoco grave! São condições distintas com implicações terapêuticas e farmacológicas muito diferentes — confundir os dois pode levar a condutas inadequadas tanto na psicoterapia quanto na medicação."
            },
            {
              text: "Como você gastou dinheiro impulsivamente naquela semana, isso exclui totalmente o Transtorno Bipolar e confirma automaticamente Transtorno da Personalidade Borderline.",
              quality: "ok",
              points: 1,
              feedback: "Impulsividade ocorre em ambos os quadros, por isso não serve isoladamente como critério excludente; o diferencial depende do contexto temporal (episódio discreto com redução da necessidade de sono vs. padrão longitudinal de personalidade)."
            }
          ]
        },
        {
          speaker: "Camila",
          context: "Comunicação ética — compartilhando a hipótese diagnóstica sem rotulação",
          dialogue: "Nossa, faz tanto sentido... ninguém nunca tinha me perguntado sobre essas semanas de dormir três horas e ficar elétrica. Mas me dá um gelo no estômago ouvir a palavra 'bipolar'. Isso quer dizer que eu sou louca, instável para sempre e nunca vou ter uma vida normal?",
          prompt: "Como comunicar a hipótese clínica com ética, clareza e sem estigmatização?",
          options: [
            {
              text: "Não se preocupe, vamos evitar usar qualquer nome técnico ou hipótese diagnóstica para você não ficar assustada; rótulos nunca ajudam em nada.",
              quality: "ok",
              points: 1,
              feedback: "Embora a intenção seja proteger Camila do estigma, sonegar uma hipótese relevante impede a psicoeducação e atrasa o acesso ao tratamento correto (especialmente quando há uso de antidepressivo em monoterapia)."
            },
            {
              text: "Infelizmente, sendo bipolar você vai precisar aceitar que é uma pessoa cronicamente instável e que sua carreira de arquiteta provavelmente será limitada por isso.",
              quality: "poor",
              points: 0,
              feedback: "Fatalismo estigmatizante e cientificamente falso! Com tratamento adequado, pessoas com Transtorno Bipolar Tipo II podem ter longos períodos de eutimia, autonomia e realização profissional."
            },
            {
              text: "É completamente compreensível sentir esse receio diante de uma palavra tão cercada de estereótipos. Primeiro, o que construímos hoje é uma hipótese clínica cuidadosa, não um rótulo que define quem você é. Um diagnóstico bem feito não é uma sentença de 'loucura' — ele funciona como um mapa para explicar por que o tratamento anterior não funcionou e orientar cuidados que promovem estabilidade e qualidade de vida.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A comunicação ética desfaz estigmas, diferencia a pessoa do transtorno, apresenta a hipótese como instrumento de cuidado e oferece esperança realista baseada em evidências."
            }
          ]
        },
        {
          speaker: "Camila",
          context: "Encaminhamento interdisciplinar — articulando psicoterapia e psiquiatria",
          dialogue: "Ouvir isso como um mapa alivia muito. Então já devo parar de tomar o meu antidepressivo hoje à noite sozinha e ficar só na terapia?",
          prompt: "Qual é a conduta ética e técnica correta quanto à medicação e ao trabalho com a psiquiatria?",
          options: [
            {
              text: "Sim, pare o antidepressivo imediatamente hoje mesmo, porque se for Bipolar Tipo II ele só está piorando tudo; depois de um mês você marca um médico.",
              quality: "poor",
              points: 0,
              feedback: "Infração ética e risco clínico! O psicólogo não prescreve nem suspende medicações, e a interrupção abrupta de antidepressivos pode causar síndrome de descontinuação e agravamento severo do humor ou risco suicida."
            },
            {
              text: "Não interrompa sua medicação por conta própria — mudanças farmacológicas precisam ser conduzidas pelo psiquiatra para evitar efeitos de retirada ou nova desestabilização. Com a sua autorização, podemos elaborar um breve relatório com essa linha do tempo longitudinal para uma reavaliação psiquiátrica colaborativa, enquanto na psicoterapia seguimos trabalhando psicoeducação, regularidade de sono/rotina e sinais precoces de alteração de humor.",
              quality: "best",
              points: 2,
              feedback: "Conduta exemplar! Respeita os limites éticos da Psicologia, protege a segurança clínica de Camila, promove articulação interdisciplinar com a psiquiatria (com consentimento) e define o papel fundamental da psicoterapia no manejo do espectro bipolar."
            },
            {
              text: "Continue tomando a mesma dose sem contar nada ao psiquiatra sobre essas fases de energia alta, para não correr o risco de ele trocar o remédio.",
              quality: "ok",
              points: 1,
              feedback: "Manter a medicação sem suspender sozinha evita retirada abrupta, mas omitir dados longitudinais decisivos ao médico prolonga um esquema terapêutico potencialmente inadequado."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicopatologia e Diagnóstico Diferencial, você praticou uma avaliação longitudinal rigorosa diante de uma suposta 'depressão resistente', rastreou critérios de hipomania (redução da necessidade de sono, fala acelerada e aumento de atividade por 4+ dias), diferenciou Bipolar Tipo II de Depressão Unipolar e Transtorno da Personalidade Borderline, comunicou a hipótese sem estigma e articulou encaminhamento ético e colaborativo com a psiquiatria."
    },
    {
      id: "case-des-adolescencia",
      title: "Gabriel Entre a Porta Fechada e o Futuro",
      patientName: "Gabriel, 15 anos (e pais)",
      patientEmoji: "🎧",
      approachId: "desenvolvimento",
      approachName: "Desenvolvimento",
      difficulty: "facil",
      summary: "Os pais de Gabriel, de 15 anos, procuram orientação psicológica preocupados porque o filho passa mais tempo no quarto ouvindo música, questiona regras da casa, mudou o estilo de se vestir e disse que talvez não queira fazer Engenharia como o pai. A família vive discussões diárias sobre notas e escolhas.",
      objective: "Distinguir busca normativa de identidade (moratória psicossocial de Erikson/Marcia) de sofrimento clínico, explicar a maturação cerebral adolescente, orientar sobre estilo parental autoritativo vs. controle psicológico e facilitar diálogo autêntico.",
      turns: [
        {
          speaker: "Pai e Mãe de Gabriel (sessão inicial)",
          context: "Avaliação desenvolvimental — diferenciando moratória identitária de adoecimento clínico",
          dialogue: "Doutor, nosso filho mudou da água para o vinho! Ele era um menino tão obediente, ia a todos os almoços conosco. Agora quer ficar de fone no quarto, questiona tudo o que falamos e diz que talvez queira estudar Design em vez de Engenharia. A gente tem medo de ele estar com depressão grave ou ficando revoltado sem rumo!",
          prompt: "Como avaliar se essas mudanças expressam desenvolvimento normativo ou sofrimento clínico?",
          options: [
            {
              text: "A preocupação de vocês nasce do cuidado, e vale investigarmos com calma os dois lados. Na adolescência, questionar valores da família, buscar privacidade e testar interesses diferentes faz parte da moratória psicossocial na construção da identidade (Erikson e Marcia). Para diferenciar esse processo saudável de sofrimento clínico, vamos escutar o Gabriel e observar como estão o sono, o apetite, o vínculo com amigos, o prazer nas atividades que ele curte e o bem-estar emocional dele.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você acolheu os pais, contextualizou a exploração identitária normativa (Erikson/Marcia) e indicou critérios concretos de rastreio clínico (funcionalidade, sono, anedonia, vínculos com pares e sofrimento subjetivo) antes de patologizar."
            },
            {
              text: "Ficar no quarto de fone e discordar da profissão do pai são sinais claros de Transtorno Opositivo-Desafiador e início de depressão severa; precisamos iniciar um protocolo rígido de correção já.",
              quality: "poor",
              points: 0,
              feedback: "Patologizar comportamentos típicos de diferenciação adolescente cria estigma, aumenta a vigilância familiar e agrava exatamente o conflito que os pais desejam resolver."
            },
            {
              text: "Adolescente é assim mesmo, tudo é fase e não precisa nem conversar com o Gabriel nem avaliar como ele está se sentindo por dentro; logo passa sozinho.",
              quality: "ok",
              points: 1,
              feedback: "Evitar alarmismo é bom, mas minimizar tudo como 'fase' sem escutar o adolescente pode deixar passar sinais reais de sofrimento ou ansiedade escolar caso existam."
            }
          ]
        },
        {
          speaker: "Mãe de Gabriel",
          context: "Psicoeducação — explicando a maturação cerebral adolescente",
          dialogue: "Conversamos com ele e vimos que ele dorme bem, ri muito com os amigos na quadra e ama desenhar no computador. Mesmo assim, fico louca porque às vezes ele toma decisões por impulso, fica super sensível ao que os amigos pensam e parece não calcular as consequências das notas do bimestre!",
          prompt: "Como explicar esse comportamento à luz da neurociência do desenvolvimento adolescente?",
          options: [
            {
              text: "O cérebro já nasce completamente maduro aos 12 anos, então quando ele age por impulso aos 15 é puramente falta de vergonha ou desrespeito calculado contra vocês.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! A neurociência mostra que a maturação cerebral — especialmente das redes pré-frontais de autorregulação — continua ativa até meados dos 20 anos."
            },
            {
              text: "Os hormônios destroem temporariamente a capacidade de pensar dos adolescentes, por isso vocês não podem esperar nenhuma responsabilidade dele até os 25 anos.",
              quality: "ok",
              points: 1,
              feedback: "Atribuir tudo a 'hormônios que anulam a razão' é um estereótipo reducionista e incentiva a permissividade; o adolescente já desenvolve pensamento abstrato e precisa de orientação gradual."
            },
            {
              text: "Na adolescência acontece um descompasso natural na maturação cerebral: as redes ligadas à emoção, recompensa e aceitação pelos pares ficam muito ativas mais cedo, enquanto o córtex pré-frontal — responsável por planejamento de longo prazo e freio de impulsos — ainda está em plena construção. Isso não é falha de caráter, e mostra por que ele precisa de adultos que ofereçam estrutura calma em vez de explosões.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O modelo de maturação dual explica com precisão científica a sensibilidade aos pares e à recompensa frente ao amadurecimento gradual do córtex pré-frontal, legitimando o papel orientador (não punitivo) dos pais."
            }
          ]
        },
        {
          speaker: "Pai de Gabriel",
          context: "Orientação parental — estilo autoritativo vs. controle psicológico",
          dialogue: "Entendi essa parte do cérebro. Então, para garantir o futuro dele, eu pensei em trancar o celular dele a semana toda, tirar o acesso ao computador de desenho e avisar que, se ele não estudar para Engenharia, vai decepcionar profundamente a nossa família.",
          prompt: "Como orientar os pais com base nos estudos sobre estilos parentais (Diana Baumrind)?",
          options: [
            {
              text: "Excelente ideia: fazer chantagem emocional e cortar tudo o que ele gosta garante obediência imediata e forma adultos muito seguros de si.",
              quality: "poor",
              points: 0,
              feedback: "Controle psicológico (culpabilização, retirada de afeto) e estilo autoritário rígido estão associados na literatura a maior ansiedade, mentiras, distanciamento afetivo e baixa autonomia."
            },
            {
              text: "Cuidado com a diferença entre limite firme e controle psicológico. Ameaçar decepção afetiva e cortar o que dá sentido a ele costuma gerar revolta ou submissão ansiosa, fechando ainda mais a porta do quarto. O estilo autoritativo — que combina alto acolhimento, diálogo e limites claros negociados com justificativa — é o que melhor protege a saúde mental e o desempenho escolar.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A pesquisa de Baumrind e Steinberg confirma consistentemente que a parentalidade autoritativa (responsividade + exigência razoável e previsível) favorece autorregulação, vínculo e autonomia muito mais do que o controle psicológico."
            },
            {
              text: "Então o melhor é não colocar regra nenhuma de horário de estudo nem de celular, deixando o Gabriel decidir absolutamente tudo sozinho desde já.",
              quality: "ok",
              points: 1,
              feedback: "Sair do extremo autoritário para o extremo permissivo também prejudica o desenvolvimento; adolescentes se beneficiam de fronteiras claras e previsíveis construídas com respeito."
            }
          ]
        },
        {
          speaker: "Gabriel (15 anos)",
          context: "Escuta do adolescente — pressão escolar e construção autônoma de identidade",
          dialogue: "Valeu por me ouvir sem já me dar sermão! Eu não odeio estudar, só que toda vez que eu abro a boca em casa vira palestra sobre vestibular e sobre meu pai ter sido engenheiro. Eu nem tenho certeza se quero Design mesmo — eu só queria poder pesquisar, errar um pouco e respirar sem sentir que minha vida já está decidida.",
          prompt: "Como validar a fala de Gabriel e apoiar sua exploração identitária saudável?",
          options: [
            {
              text: "Faz todo sentido o que você trouxe, Gabriel: aos 15 anos você não precisa ter a profissão da vida inteira fechada — ter espaço para pesquisar e testar possibilidades faz parte de construir uma identidade própria, e não apenas herdar um roteiro pronto. Vamos pensar juntos em como mostrar aos seus pais que você leva seus estudos a sério, ao mesmo tempo em que pede espaço para explorar caminhos com calma?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você validou a autonomia de Gabriel, protegeu-o de uma 'identidade outorgada' (foreclosure, em James Marcia) imposta pela família e o convidou a assumir responsabilidade ativa na negociação com os pais."
            },
            {
              text: "Você tem razão, seus pais estão sendo injustos; ignore o que eles dizem sobre a escola e decida hoje mesmo que vai fazer Design para provar sua independência.",
              quality: "poor",
              points: 0,
              feedback: "Fazer coalizão contra os pais e empurrar uma decisão reativa imediata não ajuda Gabriel a explorar com liberdade e intensifica a guerra familiar."
            },
            {
              text: "Seus pais só querem o seu bem porque Engenharia dá mais dinheiro; talvez seja mais fácil você aceitar o plano deles agora para acabar com as brigas em casa.",
              quality: "ok",
              points: 1,
              feedback: "Empurrar o adolescente para conformidade imediata silencia sua voz e reforça uma identidade outorgada sem exploração genuína."
            }
          ]
        },
        {
          speaker: "Sessão conjunta (Gabriel e pais)",
          context: "Construção de diálogo autêntico e acordos familiares",
          dialogue: "Pai: 'Eu não sabia que minhas cobranças soavam como se eu já tivesse decidido sua vida inteira. Eu só tenho medo de você se arrepender.' / Gabriel: 'E eu não quero brigar toda noite, só quero ter meu tempo no quarto sem invasão e poder conversar sem tudo virar cobrança de nota.'",
          prompt: "Como ajudar a família a consolidar um acordo prático que sustente esse diálogo em casa?",
          options: [
            {
              text: "Já que vocês se emocionaram e conversaram bonito hoje, não precisa combinar nada prático para a rotina de casa — o amor resolve tudo daqui para frente.",
              quality: "ok",
              points: 1,
              feedback: "O momento emocional de reconexão é precioso, mas sem combinados concretos para o dia a dia (rotina de estudos, privacidade e momentos de convivência) os padrões antigos de cobrança tendem a voltar."
            },
            {
              text: "Vamos assinar um contrato rígido prevendo castigos severos cada vez que Gabriel tirar nota abaixo de 8 ou ficar mais de 30 minutos no quarto.",
              quality: "poor",
              points: 0,
              feedback: "Transformar a reconexão recém-criada em um contrato punitivo unilateral destrói a confiança e reinstala o ciclo de controle e afastamento."
            },
            {
              text: "Olha que ponte importante vocês acabaram de construir: o medo do pai virou cuidado dito em voz alta, e a porta fechada do Gabriel virou um pedido claro por espaço e escuta. Que tal fecharmos três combinados concretos juntos: um horário definido de estudos proposto pelo Gabriel, respeito à privacidade do quarto no tempo livre e um momento semanal em família livre de pautas sobre notas ou vestibular?",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Você traduziu a aproximação emocional em acordos claros e bidirecionais (autonomia + responsabilidade + vínculo), consolidando um clima familiar autoritativo e respeitoso."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia do Desenvolvimento na Adolescência, você distinguiu a busca normativa de identidade (moratória psicossocial de Erikson/Marcia) de quadros clínicos, explicou a maturação cerebral dual sem estigmas, promoveu o estilo parental autoritativo frente ao controle psicológico e facilitou acordos autênticos que integram autonomia adolescente e vínculo familiar."
    },
    {
      id: "case-jung-sombra",
      title: "Beatriz e a Visita da Figura Selvagem",
      patientName: "Beatriz, 39 anos",
      patientEmoji: "🌙",
      approachId: "jung",
      approachName: "Psicologia Analítica",
      difficulty: "medio",
      summary: "Beatriz, 39 anos, advogada elogiada por ser sempre gentil, impecável e incapaz de dizer 'não', chega à terapia esgotada pela rigidez da própria Persona. Há semanas ela tem um sonho recorrente em que uma mulher selvagem e descalça entra em sua casa toda branca e derruba objetos organizados.",
      objective: "Praticar escuta simbólica do sonho sem dicionário pronto, trabalhar o nível subjetivo do sonho, reconhecer a projeção da Sombra nas relações cotidianas, apoiar a integração saudável da Sombra e situar a individuação na meia-idade.",
      turns: [
        {
          speaker: "Beatriz",
          context: "Acolhimento do sonho — escuta simbólica sem 'dicionário pronto'",
          dialogue: "Já sonhei três vezes neste mês com a mesma cena: estou na minha casa toda branca, milimetricamente arrumada, e de repente entra uma mulher descalça, de cabelos soltos e olhar feroz, batendo a porta e jogando minhas pastas no chão. Eu acordo assustada! O que significa sonhar com uma invasora descalça? Deve ser sinal de traição ou prejuízo financeiro, né?",
          prompt: "Como abordar esse sonho dentro da Psicologia Analítica de Carl Gustav Jung?",
          options: [
            {
              text: "Sim, nos manuais de símbolos, uma mulher descalça invadindo a casa sempre significa perda de dinheiro ou uma rival tentando sabotar sua carreira; fique atenta no escritório.",
              quality: "poor",
              points: 0,
              feedback: "Jung criticava veementemente 'dicionários de sonhos' padronizados: um símbolo vivo nunca tem tradução fixa universal e só ganha sentido no contexto singular da psique do sonhador."
            },
            {
              text: "Na Psicologia Analítica não usamos um dicionário pronto, porque o sonho fala na sua língua própria, Beatriz. Antes de concluir qualquer coisa, vamos circundar essas imagens juntas: o que essa 'casa toda branca e impecável' te faz sentir, e que associações, lembranças ou emoções surgem quando você imagina o olhar feroz e os pés descalços dessa figura?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A circundação (associações pessoais em torno da imagem onírica) respeita o símbolo como expressão viva do inconsciente, evitando reduções mecânicas ou interpretações apressadas."
            },
            {
              text: "Sonhos recorrentes assim são apenas descargas aleatórias de estresse no cérebro durante o sono REM; não vale a pena perder tempo da sessão analisando essa cena.",
              quality: "ok",
              points: 1,
              feedback: "Descartar o material onírico ignora um dos principais caminhos de diálogo com o inconsciente na clínica junguiana, especialmente quando o sonho se repete com forte carga afetiva."
            }
          ]
        },
        {
          speaker: "Beatriz",
          context: "Interpretação no nível subjetivo — função compensatória do sonho e Persona",
          dialogue: "Pensando bem, a casa toda branca parece a minha vida: eu nunca atraso, nunca levanto a voz, digo 'sim' para cada tarefa extra no escritório e para todos os pedidos da minha família. Já aquela mulher descalça me assusta, mas também me dá um estranho arrepio de vitalidade — ela não pede desculpas por ocupar espaço.",
          prompt: "Como convidar Beatriz a ler o sonho no nível subjetivo e reconhecer sua função compensatória?",
          options: [
            {
              text: "Isso prova que existe alguma mulher agressiva na sua família tentando destruir a sua paz, e o sonho está apenas reproduzindo uma lembrança literal dela.",
              quality: "poor",
              points: 0,
              feedback: "Ficar preso apenas ao nível objetivo/literal perde a riqueza psicológica central do sonho quando a própria paciente já conectou a casa branca à sua postura de vida."
            },
            {
              text: "Você está claramente reprimindo um desejo de largar a advocacia e ir morar no mato; o sonho está ordenando que você abandone sua carreira.",
              quality: "ok",
              points: 1,
              feedback: "Interpretar o símbolo de modo literal e prescritivo ('largar tudo') confunde uma imagem psíquica compensatória com uma ordem concreta de atuação impulsiva."
            },
            {
              text: "E se olharmos esse sonho no nível subjetivo — como se tanto a casa impecável quanto a mulher selvagem fossem partes da sua própria psique? Enquanto sua Persona sustenta essa versão sempre gentil e organizada, o inconsciente parece compensar trazendo uma energia viva, firme e sem pedidos de desculpa que ficou trancada do lado de fora.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Em Jung, a leitura no nível subjetivo reconhece os personagens oníricos como aspectos internos do sonhador, e a função compensatória dos sonhos busca equilibrar a unilateralidade de uma Persona excessivamente rígida."
            }
          ]
        },
        {
          speaker: "Beatriz",
          context: "Projeção da Sombra — reconhecendo o espelho nas irritações cotidianas",
          dialogue: "Engraçado você falar disso... esta semana eu passei uma raiva desproporcional com a Marina, uma colega nova no escritório. Ela não fez nada antiético, mas quando o sócio pediu uma demanda fora do horário ela respondeu calma: 'Hoje não consigo, entrego amanhã às dez'. Eu fiquei furiosa pensando: 'Que folgada, que egoísta!' — e passei a noite remoendo isso.",
          prompt: "Como trabalhar essa reação intensa à colega sob a ótica da projeção da Sombra?",
          options: [
            {
              text: "Essa irritação desproporcional que fica 'remoendo' costuma ser uma pista valiosa da projeção da Sombra. Repare no que exatamente te tirou do sério na Marina: ela exerceu com tranquilidade o direito de dizer 'não' e preservar limites — algo que você se proíbe radicalmente. Será que parte da raiva dela não carrega uma energia da sua própria Sombra que pede passagem em você?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na Psicologia Analítica, afetos intensos e desproporcionais diante de traços alheios sinalizam projeção da Sombra — inclusive da chamada 'Sombra dourada', que abriga potenciais saudáveis (como assertividade) excluídos pela Persona."
            },
            {
              text: "A Marina realmente foi muito folgada e antiética; você fez muito bem em ficar indignada, porque bons profissionais nunca dizem não aos chefes.",
              quality: "poor",
              points: 0,
              feedback: "Reforçar a identificação com a Persona perfeccionista e alimentar a projeção impede Beatriz de recolher o conteúdo psíquico que pertence a ela mesma."
            },
            {
              text: "Você está apenas com inveja feia da sua colega, Beatriz; tente meditar para eliminar qualquer sentimento de raiva ou irritação do seu coração.",
              quality: "ok",
              points: 1,
              feedback: "Moralizar a raiva e mandar 'eliminá-la' apenas empurra o conteúdo ainda mais fundo na Sombra, em vez de transformá-lo em consciência."
            }
          ]
        },
        {
          speaker: "Beatriz",
          context: "Integração da Sombra — transformando energia bruta em limites saudáveis",
          dialogue: "Dói admitir, mas é verdade: eu tive inveja de ela conseguir dizer 'não' sem desabar de culpa. Só que eu tenho medo — se eu deixar essa 'mulher selvagem' entrar na minha casa, não vou virar uma pessoa grossa, egoísta e sair brigando com todo mundo?",
          prompt: "Como orientar Beatriz sobre o que significa integrar a Sombra de forma consciente?",
          options: [
            {
              text: "Sim, para curar o perfeccionismo você precisa deixar a fera solta: amanhã mesmo diga não de forma dura para todo mundo e pare de se importar com o sentimento dos outros.",
              quality: "poor",
              points: 0,
              feedback: "Passar de um extremo ao outro (enantiodromia inconsciente) não é integração da Sombra, mas sim possessão por ela — substituindo uma unilateralidade por outra."
            },
            {
              text: "Integrar a Sombra não é 'soltar a fera' de modo destrutivo nem expulsá-la de volta para o porão. Quando ela fica trancada fora, aparece nos sonhos derrubando tudo; quando você a convida à mesa com consciência, essa força bruta se refina em firmeza ética — a capacidade de dizer um 'não' respeitoso, colocar limites claros e proteger seu descanso sem precisar agredir ninguém.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Em Jung, tornar a Sombra consciente reduz seu caráter destrutivo ou compulsivo e libera sua energia vital para escolhas mais inteiras, assertivas e éticas."
            },
            {
              text: "Se isso te dá medo, é melhor manter sua Persona gentil exatamente como está e só explorar essa figura selvagem na imaginação, sem mudar nada nas suas relações reais.",
              quality: "ok",
              points: 1,
              feedback: "A imaginação é um recurso rico, mas sem tradução ética na vida concreta a integração fica apenas intelectualizada e o esgotamento da Persona persiste."
            }
          ]
        },
        {
          speaker: "Beatriz",
          context: "Horizonte clínico — a crise dos 40 anos e o chamado à individuação",
          dialogue: "Percebo que passei os meus 20 e 30 anos inteiros tentando construir a imagem perfeita para ser aceita. Agora, chegando aos 40, essa armadura apertou demais. Parece que não basta só consertar um problema no trabalho — algo maior em mim está pedindo mudança.",
          prompt: "Como acolher essa transição na perspectiva junguiana da individuação na meia-idade?",
          options: [
            {
              text: "Isso é só a famosa 'crise dos 40' passageira; logo você se acostuma de novo com a rotina do escritório e volta a se sentir bem sendo a profissional impecável de sempre.",
              quality: "poor",
              points: 0,
              feedback: "Tentar devolver a paciente à antiga Persona ignora o sentido teleológico da crise de meia-idade na Psicologia Analítica."
            },
            {
              text: "Chegar aos 40 significa que a primeira fase da vida já acabou mesmo, então agora o caminho é se afastar das pessoas e do trabalho para viver isolada consigo mesma.",
              quality: "ok",
              points: 1,
              feedback: "Jung diferenciava individuação de individualismo ou isolamento: amadurecer na segunda metade da vida renova — e não destrói — o vínculo autêntico com o mundo."
            },
            {
              text: "Jung observava que, na primeira metade da vida, construir uma Persona adaptada ao mundo é necessário; mas por volta da meia-idade a psique frequentemente nos convoca a um passo mais profundo — a individuação. Esse aperto na armadura não é um colapso sem sentido: é o chamado do Self para que você deixe de viver apenas para corresponder a expectativas externas e passe a habitar uma vida mais inteira e autêntica.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Você situou o sofrimento de Beatriz no horizonte teleológico da individuação na segunda metade da vida, integrando Persona, Sombra e Self com profundidade clínica."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em Psicologia Analítica, você conduziu um percurso junguiano autêntico: escutou o sonho pela circundação simbólica sem dicionário pronto, trabalhou o nível subjetivo e a função compensatória frente à Persona rígida, reconheceu a projeção da Sombra nas irritações cotidianas, orientou a integração consciente em forma de limites saudáveis e acolheu a crise da meia-idade como chamado à individuação."
    },
    {
      id: "case-ppb-memoria",
      title: "Oficina: Memória, Atenção e Decisões Sob Pressão",
      patientName: "Oficina: Equipe Jurídica e Gestores",
      patientEmoji: "👁️",
      approachId: "ppb",
      approachName: "Processos Básicos",
      difficulty: "facil",
      summary: "Você foi convidado(a) como psicólogo(a) especialista em Processos Psicológicos Básicos para conduzir uma oficina aplicada com uma equipe de juristas, investigadores internos e gestores de treinamento. Eles enfrentam divergências em relatos de testemunhas, erros de julgamento em comitês e baixa retenção nos cursos da empresa.",
      objective: "Explicar o efeito de desinformação e falsas memórias (Loftus), prevenir perguntas indutivas, mitigar viés de confirmação e heurística da disponibilidade, demonstrar cegueira por desatenção e aplicar revisão espaçada e efeito de testagem.",
      turns: [
        {
          speaker: "Dr. Marcelo (Coordenador Jurídico)",
          context: "Memória reconstrutiva — efeito de desinformação e falsas memórias (Elizabeth Loftus)",
          dialogue: "Na nossa última sindicância sobre um acidente no pátio, uma testemunha tinha 100% de certeza de que viu vidro estilhaçado no chão, mesmo as câmeras provando depois que nenhum vidro quebrou! Ou ela mentiu de má-fé, ou tem algum problema neurológico grave, certo?",
          prompt: "Como explicar esse fenômeno com base nas pesquisas de Processos Psicológicos Básicos sobre memória?",
          options: [
            {
              text: "Se ela tinha 100% de certeza e o fato não ocorreu, só pode ser mentira intencional, porque a memória humana grava eventos traumáticos com fidelidade fotográfica.",
              quality: "poor",
              points: 0,
              feedback: "Mito clássico! A ciência cognitiva refuta a metáfora da memória como 'gravador de vídeo' — confiança subjetiva elevada não garante acurácia factual."
            },
            {
              text: "Provavelmente ela tem um quadro inicial de demência, porque pessoas saudáveis jamais recordam detalhes que não estavam na cena original.",
              quality: "ok",
              points: 1,
              feedback: "Falsas memórias são um subproduto normal da natureza reconstrutiva da memória humana saudável, não um sinal automático de demência."
            },
            {
              text: "Nem necessariamente mentira nem doença, Dr. Marcelo. As pesquisas de Elizabeth Loftus mostram que a memória humana não é uma filmadora, mas um processo reconstrutivo: informações ouvidas depois do acidente — em conversas no corredor ou notícias — podem se misturar à lembrança original (efeito de desinformação), gerando falsas memórias vividas com altíssima confiança.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Explicar a memória reconstrutiva, o efeito de desinformação (Loftus) e a dissociação entre confiança e acurácia desfaz julgamentos apressados e melhora a qualidade das apurações."
            }
          ]
        },
        {
          speaker: "Patrícia (Analista de Compliance)",
          context: "Coleta de relatos — evitando perguntas indutivas",
          dialogue: "Nossa, que alerta! Pensando bem, na entrevista eu mesma perguntei para essa testemunha: 'A que velocidade a empilhadeira estava quando esmagou a lateral da prateleira?'. Uma simples escolha de palavra na pergunta realmente muda o que a pessoa lembra?",
          prompt: "Como responder e orientar boas práticas de entrevista baseadas na Psicologia Cognitiva?",
          options: [
            {
              text: "Muda muito! No famoso experimento de Loftus e Palmer, trocar o verbo 'encostaram' por 'esmagaram' fez testemunhas estimarem velocidades maiores e até 'lembrarem' de vidro quebrado inexistente. Para preservar a memória, devemos começar com relato livre e perguntas abertas e neutras ('conte tudo o que você viu, do início ao fim'), sem sugerir detalhes nem pressupor conclusões.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você citou com precisão o clássico estudo de Loftus & Palmer (1974) e traduziu a evidência em protocolo prático: relato livre aberto e neutralidade lexical."
            },
            {
              text: "Não muda nada; as palavras da pergunta só confundem crianças pequenas, mas adultos conseguem separar perfeitamente o verbo usado pela entrevistadora da própria memória.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! Os experimentos clássicos de efeito de desinformação foram conduzidos justamente com adultos saudáveis e demonstram forte suscetibilidade a perguntas indutivas."
            },
            {
              text: "A solução então é entrevistar todas as testemunhas juntas na mesma sala para que uma corrija a memória da outra em tempo real.",
              quality: "ok",
              points: 1,
              feedback: "Entrevistar testemunhas em conjunto potencializa ainda mais o contágio mnemônico e a conformidade social, contaminando relatos independentes."
            }
          ]
        },
        {
          speaker: "Ricardo (Gestor de Operações)",
          context: "Tomada de decisão — viés de confirmação e heurística da disponibilidade",
          dialogue: "Outro desafio no nosso comitê: semana passada houve um problema chamativo com um fornecedor novo que viralizou nos grupos internos, e agora todo mundo tem certeza de que 'fornecedores novos quase sempre falham', mesmo os relatórios mostrando 94% de sucesso! Além disso, quando suspeitamos de uma falha, só procuramos e-mails que provem nossa suspeita.",
          prompt: "Como nomear esses vieses cognitivos e propor salvaguardas práticas para o comitê?",
          options: [
            {
              text: "Isso acontece porque vocês estão usando a intuição de forma insuficiente; decisões executivas mais rápidas e emocionais costumam eliminar esses erros de julgamento.",
              quality: "poor",
              points: 0,
              feedback: "Decisões rápidas guiadas pelo Sistema 1 (Kahneman) sem checagem deliberada justamente amplificam atalhos heurísticos e vieses cognitivos."
            },
            {
              text: "Vocês descreveram dois vieses clássicos estudados por Kahneman e Tversky: a heurística da disponibilidade (superestimar o risco porque um caso vívido e recente vem fácil à mente) e o viés de confirmação (buscar apenas evidências que reforcem a hipótese inicial). Para reduzi-los, vale consultar taxas-base estatísticas antes de debater e designar alguém no comitê para o papel de 'advogado do diabo', buscando ativamente evidências contrárias.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Nomear corretamente heurística da disponibilidade e viés de confirmação e propor procedimentos institucionais (taxas-base + busca ativa de contraevidências) transforma teoria cognitiva em decisão qualificada."
            },
            {
              text: "Basta pedir no início da reunião para todo mundo prometer que vai ser 100% imparcial; quando as pessoas decidem ser racionais, os vieses cognitivos desaparecem.",
              quality: "ok",
              points: 1,
              feedback: "Apenas declarar intenção de imparcialidade pouco reduz vieses automáticos (viés do ponto cego); são necessários protocolos estruturados que obriguem a revisão de dados e hipóteses alternativas."
            }
          ]
        },
        {
          speaker: "Patrícia (Analista de Compliance)",
          context: "Atenção seletiva — explicando a cegueira por desatenção",
          dialogue: "E uma dúvida que sempre surge nas auditorias de segurança: um operador estava focado checando códigos na tela e não viu um carrinho amarelo grande passando bem na frente do campo de visão dele. Como alguém com visão perfeita não enxerga algo tão óbvio?",
          prompt: "Como explicar esse fenômeno com base nos estudos de atenção seletiva?",
          options: [
            {
              text: "Se o carrinho entrou no campo visual e ele não viu, é impossível ser questão de atenção — ele certamente fechou os olhos ou mentiu que estava olhando.",
              quality: "poor",
              points: 0,
              feedback: "Equívoco! Olhar para a direção de um estímulo não garante percepção consciente quando os recursos atencionais estão totalmente absorvidos em outra tarefa."
            },
            {
              text: "Isso mostra que o ser humano consegue prestar atenção consciente plena em até cinco tarefas complexas ao mesmo tempo, mas esse operador em específico estava desmotivado.",
              quality: "ok",
              points: 1,
              feedback: "Incorreto: a atenção consciente tem capacidade estreita e limitada; multitarefa simultânea complexa degrada drasticamente a detecção de estímulos inesperados."
            },
            {
              text: "Esse é um exemplo clássico de cegueira por desatenção, famoso no experimento do 'gorila invisível' de Simons e Chabris: nossa atenção funciona como um filtro limitado. Quando estamos intensamente absorvidos contando ou conferindo códigos, estímulos inesperados — mesmo grandes e visíveis — podem não alcançar a percepção consciente. Por isso sistemas de segurança devem evitar tarefas concorrentes críticas e usar alertas sonoros/físicos redundantes.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Explicar a cegueira por desatenção (Simons & Chabris) conecta psicologia da atenção à ergonomia e à prevenção de acidentes sem culpabilizar injustamente o trabalhador."
            }
          ]
        },
        {
          speaker: "Ricardo (Gestor de Operações)",
          context: "Aprendizagem baseada em evidências — revisão espaçada e efeito de testagem",
          dialogue: "Para fechar: nossos treinamentos de normas de segurança duram 6 horas seguidas num único dia, com os funcionários lendo apostilas e grifando tudo. No dia eles dizem que entenderam perfeitamente, mas um mês depois esquecem quase tudo! Como redesenhar isso usando ciência da memória?",
          prompt: "Quais estratégias científicas de memória superam a curva do esquecimento e a ilusão de fluência?",
          options: [
            {
              text: "A releitura intensiva num único dia cria 'ilusão de fluência' (o texto parece familiar na hora, mas desaparece rápido na curva do esquecimento de Ebbinghaus). Para retenção duradoura, troquem a maratona por sessões mais curtas distribuídas em semanas (revisão espaçada) combinadas a mini-simulados e perguntas práticas onde a equipe precise resgatar o conteúdo da memória sem consultar (efeito de testagem / prática de recuperação).",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Prática espaçada (Ebbinghaus) e efeito de testagem / recuperação ativa (Roediger & Karpicke) são duas das intervenções mais robustas da ciência cognitiva para consolidar memória de longo prazo."
            },
            {
              text: "Aumentem a maratona para 10 horas seguidas no mesmo dia e peçam para eles relerem a apostila três vezes seguidas usando marca-texto de duas cores diferentes.",
              quality: "poor",
              points: 0,
              feedback: "Estudo concentrado ('cramming') e releitura passiva com grifos estão entre as técnicas de menor eficácia para retenção de longo prazo segundo revisões científicas (Dunlosky et al.)."
            },
            {
              text: "Mantenham as 6 horas num único dia, mas troquem a apostila por música clássica ao fundo e vídeos acelerados em 2x para o cérebro absorver o conteúdo de forma passiva.",
              quality: "ok",
              points: 1,
              feedback: "Consumo passivo acelerado não fortalece traços de memória de longo prazo nem substitui o esforço ativo de recuperação espaçada no tempo."
            }
          ]
        }
      ],
      closingInsight: "Nesta consultoria aplicada de Processos Psicológicos Básicos, você levou evidências clássicas da ciência cognitiva para a prática institucional: explicou a memória reconstrutiva e o efeito de desinformação (Loftus), protegeu entrevistas contra perguntas indutivas, mitigou viés de confirmação e heurística da disponibilidade (Kahneman & Tversky), esclareceu a cegueira por desatenção (Simons & Chabris) e aplicou revisão espaçada e efeito de testagem para aprendizagem duradoura."
    }
  ];

  for (var i = 0; i < extraCases.length; i++) {
    window.PsicoQuest.CLINICAL_CASES.push(extraCases[i]);
  }
})();
