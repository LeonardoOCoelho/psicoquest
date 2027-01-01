(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-jur-violencia",
      title: "Patrícia e o Acolhimento na Rede de Proteção",
      patientName: "Patrícia, 34 anos",
      patientEmoji: "⚖️",
      approachId: "juridica",
      approachName: "Jurídica & Forense",
      difficulty: "medio",
      summary: "Patrícia procura o Centro de Referência de Atendimento à Mulher (CRAM) após mais um episódio de agressão verbal e empurrões do companheiro, com quem vive há nove anos. Envergonhada e ambivalente, ela relata ter voltado atrás em uma denúncia anterior e pergunta se terapia de casal resolveria o relacionamento.",
      objective: "Compreender o Ciclo da Violência (Lenore Walker) sem culpabilização, reconhecer as cinco formas de violência da Lei Maria da Penha (Lei nº 11.340/2006), realizar escuta não revitimizante, contraindicar mediação/terapia conjunta em violência ativa e pactuar plano de segurança e articulação na rede.",
      turns: [
        {
          speaker: "Patrícia",
          context: "Acolhimento inicial no CRAM — vergonha, autoculpabilização e Ciclo da Violência (Lenore Walker)",
          dialogue: "Eu sei que vocês devem me achar boba, doutora. Há seis meses eu cheguei a ir na delegacia, mas depois ele chorou, pediu perdão, comprou flores e passou dois meses me tratando como rainha. Aí achei que tinha mudado e voltei atrás. Hoje estou aqui de novo morrendo de vergonha... por que eu não consegui simplesmente ir embora da primeira vez?",
          prompt: "Como acolher Patrícia sem culpabilizá-la, integrando a compreensão do Ciclo da Violência?",
          options: [
            {
              text: "Patrícia, isso se chama fase da lua de mel no Ciclo da Violência de Lenore Walker. Infelizmente muitas mulheres caem nessa armadilha emocional e acabam retirando a queixa; desta vez você precisa ser firme e não acreditar mais nas promessas dele.",
              quality: "ok",
              points: 1,
              feedback: "A referência conceitual ao Ciclo da Violência está correta, mas o tom diretivo ('cair na armadilha', 'precisa ser firme') transmite cobrança e culpabilização sutil, desconsiderando os fatores emocionais, econômicos e de segurança que dificultam a ruptura."
            },
            {
              text: "Você não tem motivo para sentir vergonha aqui, Patrícia. O que você descreve é muito comum em relacionamentos abusivos: momentos de tensão crescente, explosão e depois uma fase de arrependimento e carinho que reacende a esperança de mudança. Voltar atrás não significa fraqueza sua, mas mostra como esse ciclo aprisiona e confunde; aqui você vai ser escutada sem julgamentos e no seu tempo.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Acolher a vergonha, desculpabilizar a mulher e traduzir de forma acessível o Ciclo da Violência de Lenore Walker (aumento da tensão, ato de violência e lua de mel/reconciliação) fortalece o vínculo e protege contra a revitimização."
            },
            {
              text: "Realmente, quando a mulher volta atrás na denúncia, o agressor sente que pode continuar fazendo o mesmo. Se você não decidir se separar hoje de forma definitiva, fica difícil a rede conseguir te ajudar.",
              quality: "poor",
              points: 0,
              feedback: "Condicionar o atendimento à ruptura imediata e responsabilizar a vítima pela continuidade das agressões constitui violência institucional e revitimização, violando os princípios de acolhimento da Psicologia Jurídica e da política de enfrentamento à violência."
            }
          ]
        },
        {
          speaker: "Patrícia",
          context: "Reconhecimento das cinco formas de violência previstas na Lei Maria da Penha (Lei nº 11.340/2006)",
          dialogue: "Na verdade, ele só me empurrou forte na parede duas vezes, nunca chegou a me deixar roxa. O que mais acaba comigo é ele esconder meu cartão do banco, rasgar minhas roupas quando vou sair para ver minhas irmãs, me chamar de 'inútil' na frente da vizinha e insistir em ter relação sexual mesmo quando eu digo que não quero, dizendo que é minha obrigação de esposa.",
          prompt: "Como nomear e psicoeducar sobre essas vivências à luz da Lei nº 11.340/2006?",
          options: [
            {
              text: "Os empurrões são de fato os mais graves porque configuram agressão física e geram prova para o processo. As outras situações são desentendimentos conjugais sérios, mas juridicamente só o que deixa marca no corpo costuma ter peso na delegacia.",
              quality: "poor",
              points: 0,
              feedback: "Reduzir a violência doméstica apenas à agressão física com hematomas contradiz frontalmente o art. 7º da Lei Maria da Penha, minimiza violações gravíssimas (incluindo violência sexual conjugal) e desinforma a usuária sobre seus direitos."
            },
            {
              text: "Tudo isso é abusivo, Patrícia, especialmente a violência psicológica e o desrespeito no casamento. Porém, como não há hematoma visível hoje, talvez seja melhor esperar juntar mais provas antes de considerar que isso é crime.",
              quality: "ok",
              points: 1,
              feedback: "Reconhecer a violência psicológica é um passo importante, mas sugerir que ela espere 'marcas visíveis' ou subestimar a violência sexual e patrimonial coloca Patrícia em risco e ignora que a palavra da vítima e o conjunto de violências têm amparo legal."
            },
            {
              text: "Patrícia, violência doméstica não existe só quando há hematoma. A Lei Maria da Penha reconhece cinco formas de violência, e no seu relato aparecem todas elas: física nos empurrões, patrimonial ao reter seu cartão e rasgar roupas, moral ao humilhá-la diante da vizinha, psicológica no isolamento e controle, e sexual quando ele desrespeita seu 'não' — casamento nenhum anula o seu direito ao consentimento.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Nomear com clareza e sensibilidade as cinco tipologias do art. 7º da Lei nº 11.340/2006 (física, psicológica, sexual, patrimonial e moral) ajuda a romper a naturalização do abuso e amplia a consciência de direitos de Patrícia."
            }
          ]
        },
        {
          speaker: "Patrícia",
          context: "Escuta qualificada e prevenção da revitimização institucional",
          dialogue: "Eu estou com muito medo de procurar a delegacia ou o fórum porque da outra vez tive que contar detalhes horríveis três vezes seguidas para pessoas diferentes, e um atendente me perguntou o que eu tinha falado para tirar meu marido do sério. Aqui eu vou ter que repetir cada cena da agressão sexual para você fazer um relatório?",
          prompt: "Qual postura garante uma escuta ética, protegida e não revitimizante?",
          options: [
            {
              text: "Aqui você não precisa repetir detalhes invasivos que te façam reviver a dor, Patrícia. Meu papel no CRAM é oferecer escuta acolhedora e proteção, não fazer um interrogatório policial. Você compartilha apenas o que se sentir segura para falar, e nós articulamos com a rede — como a Delegacia da Mulher e a Defensoria — para evitar que você passe por perguntas culpabilizantes ou repetições desnecessárias.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Psicologia Jurídica e a Lei nº 11.340/2006 (art. 10-A) preconizam o atendimento humanizado e não revitimizante, diferenciando o acolhimento psicossocial da inquirição investigativa e rejeitando qualquer questionamento que responsabilize a mulher."
            },
            {
              text: "Infelizmente, se você quiser que a Justiça acredite em você, vai precisar detalhar minuto a minuto tudo o que aconteceu, inclusive o que você respondeu a ele antes dos empurrões, para que eu consiga provar a verdade no laudo.",
              quality: "poor",
              points: 0,
              feedback: "Exigir relato exaustivo e questionar a conduta prévia da vítima reproduz a violência institucional, confunde acolhimento com inquérito policial e agrava o sofrimento traumático de Patrícia."
            },
            {
              text: "Você não precisa contar tudo hoje se estiver muito emocionada, mas na próxima semana vamos ter que repassar cada episódio com detalhes precisos para preencher o formulário padrão do serviço.",
              quality: "ok",
              points: 1,
              feedback: "Respeitar o limite emocional imediato é positivo, mas manter a exigência futura de relato pormenorizado por mera burocracia de formulário desconsidera a diretriz de escuta qualificada e centrada nas necessidades da mulher."
            }
          ]
        },
        {
          speaker: "Patrícia",
          context: "Demanda por mediação familiar / terapia de casal em contexto de violência ativa",
          dialogue: "Uma amiga da igreja sugeriu que eu trouxesse ele aqui para fazermos uma terapia de casal ou uma sessão de mediação, assim você ajuda a gente a conversar com calma e ele aprende a controlar o gênio. Você atende nós dois juntos?",
          prompt: "Como responder tecnicamente e eticamente ao pedido de mediação ou atendimento conjunto com o agressor?",
          options: [
            {
              text: "Eu posso atender vocês juntos apenas uma vez para avaliar se ele está mesmo disposto a mudar. Se ele se alterar durante a sessão, eu encerro na hora e sigo só com você.",
              quality: "ok",
              points: 1,
              feedback: "Mesmo uma sessão conjunta exploratória coloca Patrícia em risco de intimidação, silenciamento e retaliação posterior em casa; na presença de violência doméstica ativa, o atendimento conjunto é tecnicamente contraindicado."
            },
            {
              text: "Sim, a terapia de casal e a mediação são ótimas formas de pacificar a família, pois permitem que cada um reconheça a sua parcela de culpa nos conflitos e restaure o diálogo no lar.",
              quality: "poor",
              points: 0,
              feedback: "Tratar violência doméstica como 'conflito conjugal simétrico' com 'parcela de culpa' da vítima é um erro ético grave. Recomendações técnicas do CFP, da ONU Mulheres e do CNJ contraindicam mediação e terapia de casal quando há violência ativa."
            },
            {
              text: "Entendo o desejo de que ele mude sem precisar de mais conflito, Patrícia, mas em situações de violência doméstica ativa não realizamos terapia de casal nem mediação conjunta. Esses espaços exigem igualdade de poder e segurança para falar livremente — o que não existe quando há medo ou controle, podendo até aumentar o risco de retaliação depois da sessão. O cuidado aqui é focado na sua proteção, e para autores de violência existem grupos reflexivos específicos na rede.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Você explicou com empatia e rigor técnico por que a assimetria de poder e o risco de retaliação contraindicam mediação ou terapia de casal em violência ativa, além de diferenciar corretamente o espaço de proteção à mulher dos grupos reflexivos responsabilizantes para autores de violência."
            }
          ]
        },
        {
          speaker: "Patrícia",
          context: "Pactuação de plano de segurança, medidas protetivas e articulação intersetorial",
          dialogue: "Faz muito sentido o que você explicou... acho que eu nunca tinha percebido o tamanho do risco que estou correndo. Mas eu ainda tenho medo de sair de casa de uma hora para outra sem ter para onde ir nem dinheiro separado. O que eu posso fazer agora para ficar mais segura?",
          prompt: "Qual é a condução mais adequada para encerrar o acolhimento e pactuar proteção com Patrícia?",
          options: [
            {
              text: "Vamos construir juntas um plano de segurança personalizado, respeitando o seu ritmo e as suas decisões: identificar pessoas e locais seguros de apoio, deixar cópias de documentos e contatos de emergência (180, 190 e CRAM) em lugar acessível, e explicar passo a passo como funcionam as Medidas Protetivas de Urgência na DEAM ou Defensoria, além de articular apoio socioassistencial e de saúde caso você deseje.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Construir um plano de segurança concreto, informar sobre as Medidas Protetivas de Urgência (arts. 22 a 24 da Lei Maria da Penha) e ativar a rede intersetorial (DEAM, Defensoria, SUAS, SUS) respeitando o protagonismo da mulher é o padrão-ouro na área."
            },
            {
              text: "Podemos conversar sobre as Medidas Protetivas na semana que vem, depois que você pensar com calma em casa. Por hoje, tente evitar discussões com ele para não piorar a situação até o nosso próximo encontro.",
              quality: "ok",
              points: 1,
              feedback: "Respeitar o tempo de decisão é válido, mas deixá-la sair sem pactuar estratégias concretas de segurança imediata e sugerir que ela 'evite discussões' transfere para a vítima a responsabilidade pelo comportamento do agressor."
            },
            {
              text: "Você não pode voltar para aquela casa hoje de jeito nenhum. Vou acionar a polícia agora mesmo para conduzir você à delegacia e abrir o boletim de ocorrência contra a sua vontade, porque a sua vida está em risco.",
              quality: "poor",
              points: 0,
              feedback: "Impor uma condução policial à força contra a vontade de uma mulher adulta e lúcida viola sua autonomia, rompe a confiança no serviço e pode elevar drasticamente o risco de violência letal quando não há plano de proteção pactuado."
            }
          ]
        }
      ],
      closingInsight: "No atendimento a mulheres em situação de violência na Psicologia Jurídica e na rede de proteção, o cuidado ético articula acolhimento sem culpabilização, compreensão do Ciclo da Violência de Lenore Walker, reconhecimento das cinco formas de violência da Lei Maria da Penha (11.340/2006), escuta não revitimizante, contraindicação de mediação ou terapia de casal em violência ativa e construção participativa de plano de segurança integrado à rede."
    },
    {
      id: "case-esp-lesao",
      title: "Bruno, a Cirurgia no Joelho e o Medo de Voltar",
      patientName: "Bruno, 23 anos (atleta de vôlei)",
      patientEmoji: "🏃",
      approachId: "esporte",
      approachName: "Esporte & e-Sports",
      difficulty: "medio",
      summary: "Bruno, ponteiro de uma equipe adulta de vôlei, sofreu ruptura do ligamento cruzado anterior (LCA) durante uma semifinal e passou por reconstrução cirúrgica há três semanas. Afastado das quadras por cerca de oito meses, ele demonstra apatia, desânimo com a fisioterapia e receio de nunca mais saltar como antes.",
      objective: "Acolher o luto esportivo e trabalhar a identidade atlética exclusiva (Brewer), aplicar o Modelo Integrado de Wiese-Bjornstal, fortalecer adesão à reabilitação e uso de imagética motora, manejar cinesiofobia no retorno ao esporte e manter comunicação ética com a comissão técnica.",
      turns: [
        {
          speaker: "Bruno",
          context: "Pós-operatório inicial (3ª semana) — luto esportivo e identidade atlética exclusiva (Brewer)",
          dialogue: "Desde os doze anos minha vida inteira é acordar, treinar, viajar e jogar vôlei. Agora eu olho essa perna inchada no sofá, vejo os caras treinando nos stories e sinto um vazio absurdo. Sem a quadra eu não sou ninguém; parece que minha carreira acabou aos 23 anos.",
          prompt: "Como acolher Bruno trabalhando o impacto da lesão sobre sua identidade atlética?",
          options: [
            {
              text: "Para com isso, Bruno! Você tem só 23 anos e vários atletas famosos operaram o LCA e voltaram ainda melhores. Precisa focar 100% em pensar positivo porque tristeza atrasa a cicatrização.",
              quality: "poor",
              points: 0,
              feedback: "A positividade tóxica invalida o luto esportivo real provocado pela perda temporária de funcionalidade e rotina, fazendo o atleta sentir culpa pelas próprias emoções em vez de elaborá-las."
            },
            {
              text: "Faz todo sentido sentir esse impacto tão fundo, Bruno. Quando o esporte ocupa quase 100% de quem somos — o que chamamos de identidade atlética exclusiva —, uma lesão longa não machuca só o ligamento, ela abala o nosso senso de valor e pertencimento. Podemos acolher esse luto pela rotina que parou e, aos poucos, resgatar outras partes de quem você é além do jogador em quadra.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você validou o luto esportivo e trouxe de forma acessível o conceito de identidade atlética exclusiva (Brewer, 1993), fator de risco conhecido para sintomas depressivos pós-lesão, abrindo espaço para diversificação identitária saudável."
            },
            {
              text: "É realmente uma fase muito triste e difícil. Como você não pode jogar agora, talvez o melhor seja parar de seguir o time nas redes sociais e esquecer o vôlei pelos próximos oito meses para sofrer menos.",
              quality: "ok",
              points: 1,
              feedback: "Validar a tristeza ajuda inicialmente, mas sugerir afastamento total da equipe pode romper o suporte social esportivo — um dos principais fatores protetores na reabilitação — em vez de renegociar um contato saudável com o grupo."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "2º mês de reabilitação — avaliação cognitiva no Modelo Integrado de Wiese-Bjornstal",
          dialogue: "Ontem faltei na fisioterapia porque acordei pensando: 'Não adianta fazer esses exercícios chatos de dobrar o joelho, meu joelho nunca vai ficar igual e o técnico já vai contratar outro ponteiro para o meu lugar'. Aí fiquei deitado o dia inteiro com raiva de tudo.",
          prompt: "Como intervir utilizando o Modelo Integrado de Resposta Psicológica à Lesão de Wiese-Bjornstal?",
          options: [
            {
              text: "Bruno, percebe a cadeia que se formou ontem? O pensamento catastrófico de que 'nada adianta' disparou desânimo e raiva, e isso levou a faltar à fisioterapia — o que reforça ainda mais a sensação de atraso. Vamos olhar juntos o que está sob o seu controle nesta semana, transformando a reabilitação em metas pequenas de processo, como alcançar o ângulo de flexão combinado com o fisioterapeuta.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O Modelo Integrado de Wiese-Bjornstal et al. (1998) mostra como a avaliação cognitiva influencia diretamente as respostas emocionais e comportamentais (como adesão à reabilitação). Reestruturar a avaliação e definir metas de processo controláveis restaura a autoeficácia."
            },
            {
              text: "Entendo a sua raiva, Bruno, mas faltar na fisioterapia é um erro grave. Você precisa manter a disciplina de atleta profissional mesmo sem vontade, senão vai mesmo perder espaço no elenco.",
              quality: "ok",
              points: 1,
              feedback: "Lembrar a importância da fisioterapia é verdadeiro, mas apelar para cobrança rígida e reforçar o medo de perder espaço aumenta a ameaça percebida e tende a piorar a desregulação emocional."
            },
            {
              text: "Se o exercício de ontem estava te causando raiva, é sinal de que seu corpo precisava de descanso emocional. Quando você se sentir desmotivado assim, descanse em casa até a motivação voltar naturalmente.",
              quality: "poor",
              points: 0,
              feedback: "Incentivar a evitação das sessões sempre que surgir desconforto compromete diretamente a recuperação clínica do LCA e reforça o padrão de esquiva comportamental diante do desânimo."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "Fase de fortalecimento — uso de imagética motora e habilidades psicológicas na imobilização/reabilitação",
          dialogue: "Estou voltando a ir certinho na fisioterapia e batendo as metas de ganho de força, mas fico angustiado achando que estou enferrujando tecnicamente sem tocar na bola. Existe algo mental que eu possa treinar agora enquanto ainda não posso saltar?",
          prompt: "Qual estratégia baseada em evidências da Psicologia do Esporte você propõe neste estágio?",
          options: [
            {
              text: "Você pode assistir a vídeos de jogos antigos seus durante três horas por dia para não esquecer as jogadas, tentando ignorar qualquer desconforto que sentir ao se ver jogando antes da lesão.",
              quality: "ok",
              points: 1,
              feedback: "A observação de vídeo tem valor complementar, mas assistir passivamente por horas a jogos pré-lesão sem estruturação técnica pode intensificar a frustração e a comparação nostálgica em vez de treinar o gesto motor."
            },
            {
              text: "Enquanto o joelho não estiver 100% liberado para impacto, o ideal é não imaginar nenhum movimento de salto ou ataque, porque pensar no gesto esportivo sem poder executá-lo só gera ansiedade.",
              quality: "poor",
              points: 0,
              feedback: "Evitar a prática mental desperdiça uma das ferramentas mais consolidadas na reabilitação esportiva; estudos neurofisiológicos mostram que a imagética motora ativa circuitos sensório-motores similares à execução real e reduz a perda de desempenho."
            },
            {
              text: "Sim! Podemos treinar imagética motora estruturada — por exemplo, usando o modelo PETTLEP em sessões curtas de 10 minutos, combinando imagem cinestésica de passe, leitura de bloqueio e aterrissagem estável em tempo real, além de visualizações de cicatrização e confiança. Isso mantém os circuitos motores e a tomada de decisão ativos sem sobrecarregar o ligamento.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A imagética motora estruturada (como o modelo PETTLEP — físico, ambiente, tarefa, tempo, aprendizagem, emoção e perspectiva) é uma intervenção com forte evidência na reabilitação de LCA para preservar a proficiência técnica, aumentar a autoeficácia e reduzir a ansiedade de retorno."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "7º mês — liberação médica parcial e manejo da cinesiofobia (medo de relesão)",
          dialogue: "O ortopedista e o fisioterapeuta disseram que meu teste de força já está excelente e liberaram saltos controlados em quadra. Só que na hora de saltar para atacar, meu coração dispara, eu travo a perna operada e desisto no meio do movimento com pavor de ouvir aquele 'estalo' de novo.",
          prompt: "Como abordar a cinesiofobia e a prontidão psicológica para o retorno ao esporte?",
          options: [
            {
              text: "Esse travamento tem nome — cinesiofobia, o medo de movimento e de nova lesão — e é muito frequente mesmo quando o joelho já está forte fisicamente. Vamos avaliar sua prontidão psicológica e planejar, junto com a fisioterapia e a preparação física, uma exposição gradual aos gestos temidos: primeiro saltos bilaterais simples, depois aterrissagens com foco externo na bola e respiração reguladora, avançando conforme sua confiança real aumenta.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A prontidão biológica não equivale automaticamente à prontidão psicológica (medida em escalas como a ACL-RSI). Nomear a cinesiofobia e construir uma hierarquia interdisciplinar de exposição gradual com foco atencional externo reduz o medo de relesão com segurança."
            },
            {
              text: "Se o médico já garantiu que o ligamento está firme, o medo está só na sua cabeça. No próximo treino, feche os olhos para o medo e salte com força máxima logo na primeira bola para provar para si mesmo que não vai romper.",
              quality: "poor",
              points: 0,
              feedback: "Forçar exposição abrupta em intensidade máxima sob alta ativação ansiosa gera tensão muscular excessiva e alteração biomecânica na aterrissagem, aumentando de fato o risco de relesão e reforçando o pânico."
            },
            {
              text: "Então peça ao técnico mais dois meses afastado da quadra sem saltar nada. Só faz sentido voltar a tentar quando o medo desaparecer completamente por conta própria.",
              quality: "ok",
              points: 1,
              feedback: "Respeitar o desconforto é bem-intencionado, mas a evitação total do movimento raramente extingue a cinesiofobia sozinha; o medo diminui de forma consistente por meio de experiências graduais e bem-sucedidas de domínio motor."
            }
          ]
        },
        {
          speaker: "Treinador Márcio (em reunião com a equipe multidisciplinar)",
          context: "8º mês — diálogo ético com a comissão técnica, sigilo e decisão compartilhada de retorno",
          dialogue: "Psicólogo, semana que vem temos a estreia do campeonato estadual e eu preciso saber logo: o Bruno está chorando escondido nas sessões? Ele confessou que está inseguro ou com problema pessoal? Me conta exatamente o que ele te falou para eu decidir se coloco ele de titular no sábado.",
          prompt: "Como responder ao treinador preservando o sigilo profissional e a saúde do atleta?",
          options: [
            {
              text: "Márcio, sendo transparente com a comissão: o Bruno chorou bastante no começo e ainda está com medo de saltar e ouvir o joelho estalar de novo. Acho melhor você não escalá-lo porque ele me contou que se sente muito pressionado por você.",
              quality: "poor",
              points: 0,
              feedback: "Revelar conteúdos íntimos e confidenciais das sessões viola diretamente o art. 9º do Código de Ética Profissional do Psicólogo, destrói a aliança terapêutica com o atleta e compromete a credibilidade da Psicologia no clube."
            },
            {
              text: "Márcio, eu não posso falar absolutamente nada sobre o Bruno nem participar dessa conversa sobre a volta dele porque tudo na psicologia é sigiloso.",
              quality: "ok",
              points: 1,
              feedback: "Proteger o sigilo é essencial, mas adotar uma postura fechada que impede qualquer diálogo técnico e interdisciplinar perde a oportunidade de contribuir para um plano seguro de reintegração gradual acordado com o atleta."
            },
            {
              text: "Márcio, pelo nosso Código de Ética eu mantenho sigilo sobre o conteúdo pessoal das sessões do Bruno, o que inclusive é o que garante a confiança dele no trabalho. O que podemos construir em conjunto — e alinhar diretamente com o Bruno e o departamento médico — é um plano funcional de retorno progressivo, observando critérios objetivos de adaptação em treino coletivo antes de definir minutagem em jogo oficial.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você sustentou com firmeza o sigilo ético (art. 9º do Código de Ética), manteve parceria respeitosa com a comissão técnica e direcionou a decisão de retorno ao esporte para critérios biopsicossociais transparentes e pactuados com o próprio atleta."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia do Esporte aplicada a lesões graves como a ruptura de LCA, o trabalho abrange o acolhimento do luto esportivo e da identidade atlética exclusiva (Brewer), a compreensão das avaliações cognitivas no Modelo Integrado de Wiese-Bjornstal, o uso de metas de processo e imagética motora (PETTLEP), o manejo gradual da cinesiofobia e uma comunicação interdisciplinar pautada pelo sigilo ético."
    },
    {
      id: "case-soc-rua",
      title: "Consultório na Rua: Vínculo, Redução de Danos e Direitos",
      patientName: "Seu Marcos, 46 anos (pessoa em situação de rua)",
      patientEmoji: "🤝",
      approachId: "social",
      approachName: "Social & Comunitária",
      difficulty: "dificil",
      summary: "Você atua como psicólogo em uma equipe de Consultório na Rua (eCR/SUS) que acompanha Seu Marcos, 46 anos, morador da região central há quatro anos, sem documentos civis e com uso diário e intenso de álcool. Ele desconfia de serviços públicos após episódios anteriores de violência e recolhimento de seus pertences.",
      objective: "Construir vínculo territorial sem exigir abstinência, aplicar estratégias de Redução de Danos, enfrentar a aporofobia e demandas higienistas, articular a rede intersetorial SUS/SUAS/Centro POP e pactuar um Projeto Terapêutico Singular (PTS) respeitando a autonomia do usuário.",
      turns: [
        {
          speaker: "Seu Marcos",
          context: "Primeira aproximação na praça — construção de vínculo na rua sem imposição de abstinência",
          dialogue: "Lá vem o pessoal do colete de novo... Se vocês vieram me mandar para clínica fechada ou dizer que eu só posso pegar remédio se parar de beber hoje, podem seguir andando. A minha cachaça é o que me segura no frio de madrugada e ninguém aqui perguntou do que eu preciso de verdade.",
          prompt: "Como responder para iniciar a vinculação segundo a lógica do Consultório na Rua?",
          options: [
            {
              text: "Seu Marcos, a gente é da equipe do Consultório na Rua do SUS e não viemos te obrigar a nada nem exigir que o senhor pare de beber hoje. Nosso trabalho é cuidar da saúde aqui onde o senhor está, respeitando a sua história. Se o senhor permitir, podemos sentar um pouco e ouvir primeiro o que tem te incomodado mais nos últimos dias?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A atuação na rua exige baixa exigência de entrada, reconhecimento da autonomia, respeito ao território de vida e escuta legítima antes de qualquer prescrição, desfazendo a associação imediata entre saúde e coerção."
            },
            {
              text: "Seu Marcos, não vamos obrigar o senhor a ir para clínica hoje, mas precisamos ser sinceros: enquanto o senhor continuar bebendo todo dia, nenhum tratamento de saúde vai funcionar direito. Que tal marcar uma consulta no CAPS AD para iniciar a desintoxicação?",
              quality: "ok",
              points: 1,
              feedback: "Evitar coerção é positivo, mas condicionar a efetividade do cuidado à abstinência imediata e propor um encaminhamento prematuro sem vínculo consolidado costuma afastar pessoas em situação de extrema vulnerabilidade."
            },
            {
              text: "O senhor está sendo resistente porque o álcool já tomou conta da sua razão. Sem internação e abstinência total não há como sair dessa situação, então é melhor aceitar logo a vaga que a prefeitura oferece.",
              quality: "poor",
              points: 0,
              feedback: "Desqualificar o sujeito e defender internação compulsória ou moralista viola os princípios da Reforma Psiquiátrica (Lei nº 10.216/2001), da Política Nacional para a População em Situação de Rua e do Código de Ética da Psicologia."
            }
          ]
        },
        {
          speaker: "Seu Marcos",
          context: "3º encontro no território — aplicação prática da Redução de Danos",
          dialogue: "Olha, até que vocês cumprem o que falam e cuidaram bem do meu pé machucado semana passada. Vou te confessar um negócio: eu ando acordando tremendo muito, com dor forte no estômago e às vezes passo dois dias sem comer nada, só bebendo. Mas não dou conta de parar de beber de uma vez, fico desesperado só de pensar.",
          prompt: "Qual conduta aplica corretamente a estratégia de Redução de Danos junto a Seu Marcos?",
          options: [
            {
              text: "Se o senhor está tremendo e com dor de estômago, não tem jeito: tem que cortar o álcool de zero a cem hoje mesmo, porque reduzir aos poucos só prolonga o vício.",
              quality: "poor",
              points: 0,
              feedback: "Além de contrariar a Redução de Danos, exigir interrupção abrupta em alguém com sinais de dependência grave e tremores representa risco clínico sério (síndrome de abstinência alcoólica grave, convulsões e delirium tremens)."
            },
            {
              text: "Obrigada pela confiança em contar isso, Seu Marcos. Parar de uma vez, especialmente com esses tremores, nem é seguro sem avaliação médica. Na Redução de Danos, podemos combinar passos possíveis agora: intercalar a bebida com água, garantir pelo menos uma refeição quente antes de beber, avaliar a dor de estômago e os tremores com o médico da equipe e cuidar do seu corpo sem exigir o que hoje não cabe.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A Redução de Danos valoriza a vida concreta e a segurança clínica, pactuando metas alcançáveis (hidratação, alimentação, cuidado clínico dos sintomas de abstinência e gastrite) que ampliam o cuidado sem romper o vínculo."
            },
            {
              text: "Tudo bem o senhor não conseguir parar agora; então vamos continuar apenas fazendo o curativo do seu pé e deixamos o assunto do álcool de lado para não pressionar.",
              quality: "ok",
              points: 1,
              feedback: "Evitar pressão moral é adequado, mas deixar de oferecer cuidado clínico para os tremores e estratégias concretas de redução de riscos desperdiça uma abertura genuína de Seu Marcos para ampliar a proteção à saúde."
            }
          ]
        },
        {
          speaker: "Comerciante da praça (abordando a equipe durante o atendimento)",
          context: "Conflito no território — enfrentamento à aporofobia e pressões de higienização social",
          dialogue: "Moça, vocês da saúde ficam dando atenção e água para esse pessoal aqui na frente da minha loja e aí eles não saem mais! A associação do bairro vai pedir para a guarda recolher todo mundo e levar para fora do centro. Vocês não podem dar um laudo dizendo que ele é incapaz para internar logo à força?",
          prompt: "Como se posicionar eticamente diante da demanda higienista e aporofóbica?",
          options: [
            {
              text: "Senhor, nós entendemos que atrapalha o movimento da loja; vamos pedir para o Seu Marcos se afastar três quarteirões daqui e tentar convencê-lo a assinar uma internação para resolver o incômodo do comércio.",
              quality: "poor",
              points: 0,
              feedback: "Aderir a práticas de higienização social e usar a Psicologia para remover cidadãos do espaço público fere frontalmente o Código de Ética (princípios fundamentais de defesa dos direitos humanos) e legitima a aporofobia."
            },
            {
              text: "Não fazemos laudo de internação na rua, mas recomendo que o senhor procure a guarda municipal ou a assistência social para ver se eles conseguem retirar as pessoas daqui.",
              quality: "ok",
              points: 1,
              feedback: "Recusar o laudo indevido é correto, porém incentivar o acionamento repressivo para remoção reforça a lógica higienista e desprotege a população em situação de rua."
            },
            {
              text: "Senhor, nossa equipe do SUS não emite laudos para internação forçada nem participa de ações de remoção; a praça é um espaço público e o Seu Marcos é um cidadão com direito constitucional à saúde e à circulação. Cuidado digno em rede — e não recolhimento compulsório — é o que promove convivência segura no território; podemos conversar em outro momento com a associação sobre a rede de políticas públicas do bairro, mas agora vou preservar o sigilo e o atendimento dele.",
              quality: "best",
              points: 2,
              feedback: "Excelente posicionamento ético-político! Você recusou a instrumentalização higienista da Psicologia, afirmou os direitos humanos previstos na Constituição e na Política Nacional para a População em Situação de Rua (Decreto nº 7.053/2009) e protegeu o sigilo e a dignidade de Seu Marcos."
            }
          ]
        },
        {
          speaker: "Seu Marcos",
          context: "Articulação intersetorial — SUS, Centro POP, SUAS e acesso a direitos civis",
          dialogue: "Depois de tanto tempo sendo enxotado, fiquei pensando em uma coisa que eu tinha enterrado: eu perdi meu RG e minha certidão quando levaram minha mochila ano passado. Queria pelo menos tirar um documento de novo, tomar um banho tranquilo e ver se consigo algum auxílio para não dormir no chão molhado no inverno.",
          prompt: "Como articular a rede intersetorial para viabilizar os direitos desejados por Seu Marcos?",
          options: [
            {
              text: "Isso é questão de assistência social, Seu Marcos, não é da saúde. O senhor precisa ir sozinho ao cartório e ao CRAS na outra ponta da cidade e trazer os documentos prontos para a gente continuar o atendimento.",
              quality: "poor",
              points: 0,
              feedback: "Fragmentar o cuidado ('não é da saúde') e impor barreiras burocráticas solitárias a quem não tem documento nem transporte reproduz a exclusão institucional que mantém pessoas em situação de rua fora das políticas públicas."
            },
            {
              text: "Que passo importante, Seu Marcos! Como saúde e assistência caminham juntas no território, vamos articular diretamente com o Centro POP e o SUAS para acompanharmos você na emissão gratuita da segunda via dos documentos, garantir acesso a banho, guarda-volumes e alimentação, além de verificar inclusão no Cadastro Único e benefícios socioassistenciais — sem exigir nada em troca que você não deseje.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A intersetorialidade entre eCR (SUS) e Centro POP/CREAS/CRAS (SUAS), com acompanhamento ativo (busca e ponte concreta), é essencial para superar barreiras de acesso e materializar cidadania."
            },
            {
              text: "Vou te dar o endereço do Centro POP anotado neste papel. Se você conseguir chegar lá às 7h da manhã e estiver totalmente sóbrio, talvez consiga uma ficha para tirar o RG.",
              quality: "ok",
              points: 1,
              feedback: "Indicar o Centro POP está na direção certa, mas fazer encaminhamento meramente burocrático ('guia no papel') e impor sobriedade como barreira de acesso contraria o cuidado compartilhado e a garantia de direitos."
            }
          ]
        },
        {
          speaker: "Seu Marcos",
          context: "Construção do Projeto Terapêutico Singular (PTS) — autonomia e protagonismo do sujeito",
          dialogue: "Já consegui dar entrada no meu RG no Centro POP e estou me sentindo mais forte com a medicação do estômago. Na reunião da sua equipe vocês vão decidir agora para qual abrigo eu devo ir e se eu tenho que começar no CAPS AD semana que vem?",
          prompt: "Como construir o Projeto Terapêutico Singular (PTS) respeitando a autonomia de Seu Marcos?",
          options: [
            {
              text: "Na reunião de equipe nós vamos definir o melhor plano técnico para você, Seu Marcos — provavelmente vaga em abrigo fixo e frequência diária no CAPS AD — e depois trazemos tudo decidido para você assinar.",
              quality: "ok",
              points: 1,
              feedback: "A discussão em equipe multiprofissional é importante, mas elaborar o PTS sem a participação ativa do usuário transforma o instrumento de cogestão em prescrição unilateral, reduzindo adesão e autonomia."
            },
            {
              text: "Como você já tirou o documento e melhorou do estômago, nosso trabalho no Consultório na Rua terminou. Agora você decide sua vida por conta própria e procura o posto de saúde se passar mal de novo.",
              quality: "poor",
              points: 0,
              feedback: "Dar alta abrupta sem pactuar continuidade do cuidado longitudinal e corresponsabilização na rede abandona o sujeito num momento decisivo de fortalecimento de autonomia."
            },
            {
              text: "Quem decide os rumos do seu Projeto Terapêutico Singular é você junto conosco, Seu Marcos — nada é imposto pelas costas. Podemos sentar juntos para mapear seus objetivos de curto e médio prazo: se quer conhecer o CAPS AD em uma visita acompanhada, como prefere lidar com a moradia ou pernoite no inverno e quais referências da equipe ficam ao seu lado nesse processo.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! O PTS na clínica ampliada e na Psicologia Social Comunitária é construído de forma coparticipativa, integrando metas clínicas, sociais e existenciais definidas com o sujeito e sustentadas pela corresponsabilização em rede."
            }
          ]
        }
      ],
      closingInsight: "A atuação da Psicologia Social e Comunitária no Consultório na Rua articula vinculação territorial de baixa exigência, Redução de Danos, enfrentamento ético-político à aporofobia e à higienização social, trabalho intersetorial entre SUS e SUAS (Centro POP) e construção compartilhada do Projeto Terapêutico Singular (PTS) com foco na cidadania e na autonomia."
    },
    {
      id: "case-pot-conflito",
      title: "Grupo Operativo e Inclusão PCD na Instituição",
      patientName: "Setor de Atendimento (Elaine, 31 anos, e equipe)",
      patientEmoji: "🏛️",
      approachId: "pot",
      approachName: "Institucional & Trabalho",
      difficulty: "medio",
      summary: "Você é psicóloga organizacional em uma autarquia pública e recebe o pedido de um gerente para 'dar uma orientação individual' a Elaine, 31 anos, servidora surda oralizada e usuária de Libras contratada pela reserva de vagas (Lei de Cotas). O setor relata falhas de comunicação, retrabalho e tensão crescente entre colegas.",
      objective: "Fazer leitura institucional para além do conflito individual (encomenda vs. demanda), combater o capacitismo à luz da LBI (Lei nº 13.146/2015) e da Lei de Cotas, conduzir Grupo Operativo de Enrique Pichon-Rivière (tarefa, porta-voz e ansiedades básicas) e pactuar mudanças organizacionais sustentáveis.",
      turns: [
        {
          speaker: "Rodrigo (gerente do setor)",
          context: "Recebimento da encomenda — análise institucional para além da individualização do conflito",
          dialogue: "Psicóloga, preciso que você converse em particular com a Elaine para ela se esforçar mais na comunicação. A equipe reclama que ela não responde rápido quando chamam de costas, que precisa de resumo escrito nas reuniões e que isso atrasa todo mundo. Nós cumprimos a cota contratando uma PCD, mas ela precisa se adaptar ao ritmo do setor.",
          prompt: "Como responder à encomenda do gestor realizando uma leitura institucional em POT?",
          options: [
            {
              text: "Rodrigo, vou chamar a Elaine hoje mesmo para trabalhar assertividade e postura profissional, e peço para você também ter um pouco mais de paciência com a deficiência dela nas próximas semanas.",
              quality: "ok",
              points: 1,
              feedback: "Pedir paciência ao gestor tem boa intenção, mas aceitar a encomenda de 'corrigir' Elaine individualmente reproduz a psicologização de um problema organizacional e mantém intactas as barreiras de acessibilidade do setor."
            },
            {
              text: "Você tem razão, Rodrigo: se a autarquia já cumpriu a cota contratando-a, cabe à servidora se adaptar às rotinas já existentes. Vou avaliá-la individualmente para ver se ela tem perfil para continuar nesse setor.",
              quality: "poor",
              points: 0,
              feedback: "Patologizar e avaliar a permanência da trabalhadora por falta de adaptações da própria instituição configura prática capacitista, viola a Lei Brasileira de Inclusão (LBI) e transforma a Psicologia em instrumento de exclusão."
            },
            {
              text: "Rodrigo, antes de qualquer atendimento individual, precisamos olhar para a organização do trabalho como um todo. Quando uma servidora surda é chamada de costas ou participa de reuniões sem registro visual ou intérprete, o obstáculo não está na pessoa, mas nas barreiras comunicacionais do ambiente. Proponho escutar a Elaine, você e a equipe para mapear o processo de trabalho e construir acessibilidade real.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na Psicologia Institucional e do Trabalho (POT), diferenciar a encomenda inicial da demanda institucional e deslocar o olhar do 'déficit individual' para as barreiras organizacionais (modelo social da deficiência) é o primeiro passo ético."
            }
          ]
        },
        {
          speaker: "Elaine (em escuta individual prévia, com acessibilidade garantida)",
          context: "Combate ao capacitismo — modelo social da deficiência, LBI (Lei nº 13.146/2015) e Lei de Cotas",
          dialogue: "Eu tenho formação superior e experiência na área, mas aqui me sinto invisível. Nas reuniões falam todos ao mesmo tempo sem olhar para mim, não tem intérprete nem ata prévia, e ontem um colega riu dizendo que 'só me contrataram para preencher a cota'. Eu já pedi mudanças simples no fluxo de mensagens, mas dizem que não dá tempo.",
          prompt: "Como validar Elaine e fundamentar a atuação institucional na LBI e no enfrentamento ao capacitismo?",
          options: [
            {
              text: "O que você está vivendo não é falha sua, Elaine — são barreiras comunicacionais e falas capacitistas que violam a Lei Brasileira de Inclusão. Cumprir a Lei de Cotas sem garantir acessibilidade e adaptação razoável não é inclusão, é exclusão dentro do trabalho. Vamos levar o redesenho da comunicação e o enfrentamento ao capacitismo como pauta institucional da gestão e da equipe, garantindo que você não seja exposta como 'o problema'.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você aplicou o modelo social da deficiência consagrado na LBI (Lei nº 13.146/2015): a deficiência surge na interação entre impedimentos e barreiras ambientais/atitudinais, sendo dever institucional promover acessibilidade comunicacional e combater o capacitismo."
            },
            {
              text: "Sinto muito por essas piadas, Elaine, isso é realmente desagradável. Para evitar mais atrito enquanto a gente pensa em algo, talvez você possa sentar sempre na primeira cadeira das reuniões e pedir ajuda a uma colega de confiança para anotar o que perder.",
              quality: "poor",
              points: 0,
              feedback: "Improvisar soluções informais dependentes de favores pessoais mantém Elaine em posição de dependência e desresponsabiliza a autarquia pela obrigação legal e ética de prover acessibilidade institucional."
            },
            {
              text: "Isso que o seu colega falou é muito errado. Vou fazer uma advertência formal contra ele na gestão agora mesmo e solicitar que você seja transferida para um setor mais silencioso onde trabalhe mais no computador.",
              quality: "ok",
              points: 1,
              feedback: "Enfrentar a fala discriminatória é necessário, mas transferir Elaine para um setor isolado ('mais silencioso') reforça a segregação ocupacional em vez de transformar a cultura e os fluxos do ambiente onde ela tem pleno direito de atuar."
            }
          ]
        },
        {
          speaker: "Fernanda (colega de equipe, no início do Grupo Operativo com intérprete de Libras)",
          context: "Condução de Grupo Operativo (Pichon-Rivière) — leitura de porta-voz, bode expiatório e ansiedades básicas",
          dialogue: "Olha, já que estamos em roda, vou falar a verdade que ninguém quer dizer: desde que a meta de atendimentos subiu 30% no semestre passado, todo mundo aqui está no limite. A gente já não dá conta do volume de trabalho e ainda querem inventar novas regras de reunião e sistema de mensagens. Não é nada contra a Elaine, mas mudar tudo agora só vai atrasar mais!",
          prompt: "Sob a ótica do Grupo Operativo de Enrique Pichon-Rivière, como você lê e intervém diante da fala de Fernanda?",
          options: [
            {
              text: "Fernanda, esse comentário é resistente e prejudica a inclusão da Elaine. Peço que você foque apenas em como acolher a colega, porque o aumento de metas não faz parte da pauta deste encontro.",
              quality: "poor",
              points: 0,
              feedback: "Censurar a fala que traz a sobrecarga de metas ignora a leitura grupal pichoniana: impede a emergência da tarefa implícita e mantém Elaine na posição de depositária (bode expiatório) de uma angústia institucional mais ampla."
            },
            {
              text: "Obrigada por trazer isso de forma aberta, Fernanda. Parece que sua fala funciona como porta-voz de uma sobrecarga que já atravessava o setor inteiro com o aumento das metas — e, diante do medo de perder o controle da rotina, o desconforto acabou sendo depositado na comunicação com a Elaine. Vamos olhar juntos para a nossa tarefa: como reorganizar nossos fluxos de comunicação para que fiquem mais claros e eficientes para toda a equipe, incluindo a Elaine?",
              quality: "best",
              points: 2,
              feedback: "Excelente leitura de Pichon-Rivière! Você identificou Fernanda como porta-voz do latente grupal, desfez a depositação em bode expiatório, nomeou a ansiedade básica (medo da perda/resistência à mudança) e reposicionou o grupo em torno da tarefa comum."
            },
            {
              text: "Entendo que as metas subiram e vocês estão cansados, Fernanda. Então vamos deixar o tema da acessibilidade para o próximo trimestre, quando o volume de atendimentos baixar um pouco.",
              quality: "ok",
              points: 1,
              feedback: "Reconhecer a sobrecarga da equipe é importante, mas adiar indefinidamente um direito básico de acessibilidade valida a resistência à mudança e perpetua a exclusão cotidiana de Elaine."
            }
          ]
        },
        {
          speaker: "Colega do setor (meio do Grupo Operativo)",
          context: "Elaboração grupal — superando o silêncio e construindo comunicação acessível como tarefa coletiva",
          dialogue: "Parando para pensar, a gente já sofria antes com recados soltos no corredor e reuniões sem pauta — metade do retrabalho do setor vinha de combinados falados que ninguém anotava. Só que eu também tenho receio de errar ao falar com a Elaine ou fazer algo inadequado, então acabo evitando conversar com ela.",
          prompt: "Como facilitar a elaboração dessa ansiedade (medo do ataque/de errar) no Grupo Operativo?",
          options: [
            {
              text: "Fico feliz que você reconheceu o erro de evitar a Elaine. A partir de hoje, cada um deve estudar Libras em casa no fim de semana para ninguém mais passar vergonha no trabalho.",
              quality: "ok",
              points: 1,
              feedback: "Incentivar o aprendizado de Libras é positivo, mas impor isso como dever individual fora do expediente em tom repreensivo não constrói soluções coletivas nem responsabiliza a instituição pela formação continuada."
            },
            {
              text: "Veja que descoberta potente do grupo: a falta de registro claro prejudicava todo mundo, e melhorar a acessibilidade comunicacional organiza o trabalho de todos — isso é desenho universal. Quanto ao receio de errar ao interagir com a Elaine, ele diminui quando perguntamos diretamente e construímos combinados objetivos juntos. Que práticas simples de comunicação visual, pauta prévia e avisos no sistema vocês e a Elaine podem pactuar já nesta roda?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você operou como coordenadora de Grupo Operativo facilitando a passagem da pré-tarefa (evitação/medo do ataque) para a tarefa criativa, articulando o conceito de desenho universal e o protagonismo coletivo sem tutelar Elaine."
            },
            {
              text: "Não precisa ficar com receio, basta falar bem devagar e bem alto perto dela que resolve a maior parte das situações do dia a dia.",
              quality: "poor",
              points: 0,
              feedback: "Recomendar 'falar alto e exageradamente devagar' reproduz mitos capacitistas sobre pessoas surdas, atrapalha a leitura orofacial e ignora a importância de ouvir a própria trabalhadora sobre seus recursos comunicacionais."
            }
          ]
        },
        {
          speaker: "Rodrigo (gerente, no fechamento do processo institucional)",
          context: "Pactuação organizacional — sustentabilidade da inclusão, capacitação e acompanhamento",
          dialogue: "A conversa no grupo destravou muita coisa que estava entalada aqui. Agora, para não ficar só em uma dinâmica bonita que a gente esquece na semana que vem, o que precisamos formalizar como autarquia?",
          prompt: "Qual encaminhamento consolida uma política institucional efetiva de inclusão em POT?",
          options: [
            {
              text: "Vamos formalizar um plano de ação institucional com responsáveis e prazos: garantir intérprete de Libras e legendagem/pautas escritas em reuniões e treinamentos, padronizar comunicados nos canais visuais do setor, incluir capacitação em acessibilidade e enfrentamento ao capacitismo no horário de trabalho, revisar a sobrecarga de metas com a gestão e agendar encontros bimestrais de acompanhamento com a equipe e com a Elaine.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Uma intervenção consistente em Psicologia Institucional e do Trabalho ultrapassa ações pontuais e transforma normas, recursos de acessibilidade, formação em serviço, condições de trabalho e avaliação continuada."
            },
            {
              text: "Podemos elaborar uma cartilha de boas maneiras sobre inclusão para enviar por e-mail ao setor e encerrar o acompanhamento hoje, já que o clima melhorou bastante.",
              quality: "ok",
              points: 1,
              feedback: "Materiais informativos têm algum valor de apoio, mas sem mudanças estruturais nos fluxos, previsão de recursos de acessibilidade e acompanhamento contínuo, os avanços do grupo tendem a se perder."
            },
            {
              text: "O mais prático agora é nomear a própria Elaine como responsável voluntária por treinar todos os colegas e fiscalizar se eles estão usando o chat corretamente.",
              quality: "poor",
              points: 0,
              feedback: "Transferir à trabalhadora com deficiência a sobrecarga de educar e fiscalizar a própria instituição que deve garantir seus direitos é injusto, sobrecarrega Elaine e exime a gestão de sua responsabilidade legal."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Institucional e do Trabalho (POT), demandas de 'conflito com trabalhador PCD' exigem deslocar o foco da adaptação individual para as barreiras organizacionais e o capacitismo (LBI e Lei de Cotas). O Grupo Operativo de Pichon-Rivière permite ler porta-vozes, desfazer o papel de bode expiatório, elaborar ansiedades básicas e construir pactos institucionais concretos de acessibilidade e desenho universal."
    },
    {
      id: "case-sae-emergencia",
      title: "Primeiros Cuidados Psicológicos no Abrigo Após Enchente",
      patientName: "Abrigo Municipal (Dona Sônia, 58 anos, e equipe)",
      patientEmoji: "🚨",
      approachId: "saude_etica",
      approachName: "História, Ética & SUS",
      difficulty: "medio",
      summary: "Após chuvas extremas e um deslizamento que atingiu dois bairros, você atua como psicóloga da rede SUS em um abrigo municipal montado em uma escola pública há menos de 24 horas. Cerca de 120 pessoas desabrigadas chegam assustadas, molhadas e buscando notícias de familiares, enquanto voluntários pedem orientações sobre como agir.",
      objective: "Aplicar os três princípios de Primeiros Cuidados Psicológicos (PCP/OMS: Observar, Escutar e Conectar), contraindicar debriefing psicológico obrigatório, normalizar reações agudas de estresse sem patologizar precocemente, articular Defesa Civil/SUAS/RAPS e cuidar da equipe em emergências e desastres.",
      turns: [
        {
          speaker: "Tiago (coordenador do abrigo)",
          context: "Chegada ao abrigo (< 24h do desastre) — princípios dos Primeiros Cuidados Psicológicos (OMS: Observar, Escutar, Conectar)",
          dialogue: "Psicóloga, que bom que você chegou! O ginásio está cheio: tem gente chorando nos colchões, idosos sem seus remédios de pressão, uma senhora parada perto do portão tremendo com roupa molhada e famílias sem saber onde estão os parentes. Por onde a psicologia deve começar agora?",
          prompt: "Qual é a primeira conduta coerente com o guia de Primeiros Cuidados Psicológicos (PCP) da OMS?",
          options: [
            {
              text: "Vamos montar imediatamente uma sala fechada de psicoterapia e chamar todo mundo por ordem alfabética para fazer triagem diagnóstica de Transtorno de Estresse Pós-Traumático.",
              quality: "poor",
              points: 0,
              feedback: "Nas primeiras 24 horas de um desastre, fazer triagem diagnóstica de TEPT (que sequer pode ser diagnosticado nesse prazo) ou impor psicoterapia formal ignora as necessidades imediatas de segurança, abrigo e regulação básica."
            },
            {
              text: "Peça para os voluntários distribuírem água e cobertores lá fora; eu vou ficar numa mesa aqui no fundo esperando quem quiser vir conversar sobre seus sentimentos.",
              quality: "ok",
              points: 1,
              feedback: "Garantir necessidades básicas é importante, mas a psicóloga em emergências não fica passiva esperando demanda espontânea — o primeiro princípio do PCP ('Observar') envolve circular atentamente para identificar riscos, urgências e pessoas em sofrimento agudo."
            },
            {
              text: "Vamos seguir os três princípios dos Primeiros Cuidados Psicológicos: primeiro Observar a segurança do espaço, necessidades básicas urgentes — como roupa seca, água, alimentação e medicação contínua — e quem apresenta angústia grave, como aquela senhora no portão; depois Escutar com calma quem aceitar contato, sem invadir; e Conectar as pessoas a serviços, informações confiáveis e busca de familiares.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Os Primeiros Cuidados Psicológicos (PCP) da OMS estruturam-se em Observar, Escutar e Conectar, priorizando segurança física, satisfação de necessidades básicas, apoio humano não intrusivo e acesso a informações e vínculos."
            }
          ]
        },
        {
          speaker: "Camila (voluntária recém-chegada ao abrigo)",
          context: "Manejo técnico e ético — contraindicação do debriefing psicológico obrigatório",
          dialogue: "Eu li na internet que quando acontece uma tragédia a gente precisa juntar todas as vítimas em uma roda no primeiro dia e fazer cada uma contar em detalhes o momento em que a água invadiu a casa, para 'botar o trauma para fora' logo. Posso organizar essa roda de relato agora depois do almoço?",
          prompt: "Como orientar Camila com base nas evidências e diretrizes da OMS e do CFP para emergências e desastres?",
          options: [
            {
              text: "Camila, agradeço muito a disposição em ajudar, mas essa prática de debriefing psicológico em grupo — forçar as pessoas a reviverem em detalhes o evento traumático logo após o desastre — é contraindicada pela OMS. Evidências mostram que ela não previne estresse pós-traumático e pode retraumatizar quem está em choque. Em vez disso, oferecemos presença calma, apoio prático e escuta voluntária apenas se e quando a pessoa desejar falar.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Diretrizes da OMS, da IASC e do CFP/CREPOP contraindicam expressamente o debriefing psicológico obrigatório (CISD) em situações agudas de desastre, por risco de intensificar a ativação traumática e desrespeitar as defesas protetoras iniciais."
            },
            {
              text: "Pode fazer a roda sim, Camila, desde que você peça para quem não quiser chorar sair da sala, assim só participa quem estiver pronto para desabafar tudo o que viu.",
              quality: "ok",
              points: 1,
              feedback: "Embora permita saída, promover rodas coletivas de relato detalhado do evento nas primeiras 24h continua expondo participantes à ativação traumática vicária e contraria as recomendações dos Primeiros Cuidados Psicológicos."
            },
            {
              text: "Ótima ideia! Quanto antes eles narrarem cada detalhe do deslizamento em voz alta na frente do grupo, mais rápido o cérebro processa a memória e evita depressão no futuro.",
              quality: "poor",
              points: 0,
              feedback: "Essa crença contradiz décadas de revisão sistemática em saúde mental em desastres: forçar catarse e exposição detalhada precoce pode agravar sintomas de estresse agudo e prejudicar a recuperação natural."
            }
          ]
        },
        {
          speaker: "Dona Sônia (moradora abrigada, já com roupa seca e chá quente)",
          context: "Escuta acolhedora — normalização de reações agudas de estresse sem patologização precoce",
          dialogue: "Doutora, eu acho que estou ficando louca. Não preguei o olho a noite toda, meu coração dispara com qualquer barulho de chuva no telhado, não consigo lembrar nem o número do meu CPF direito e alterno entre chorar sem parar e ficar totalmente amortecida. Será que eu já estou com uma doença mental grave e preciso de remédio tarja preta?",
          prompt: "Como responder a Dona Sônia acolhendo seu sofrimento sem patologizar reações esperadas ao desastre?",
          options: [
            {
              text: "Dona Sônia, esses sintomas de sobressalto, insônia e esquecimento indicam um quadro de estresse pós-traumático bem claro. Vou pedir ao médico plantonista um calmante forte hoje mesmo para cortar essa crise.",
              quality: "ok",
              points: 1,
              feedback: "Oferecer atenção médica quando necessário faz parte da rede, mas diagnosticar TEPT em 24 horas e medicalizar precocemente com benzodiazepínicos reações agudas esperadas pode interferir na elaboração natural e gerar dependência."
            },
            {
              text: "Dona Sônia, você não está ficando louca. Passar por uma enchente e perder a segurança da própria casa é um evento extremo; insônia, coração acelerado com barulho de chuva, esquecimentos e ondas de choro ou dormência são reações esperadas do corpo e da mente tentando se proteger diante de algo anormal. Vamos respirar juntas com calma, cuidar do que a senhora precisa hoje e acompanhar como esses sinais evoluem nos próximos dias.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Normalizar reações agudas de estresse como 'respostas esperadas a uma situação anormal' reduz o pavor de 'estar enlouquecendo', evita a patologização e medicalização precoces e fortalece estratégias simples de ancoragem e enfrentamento."
            },
            {
              text: "A senhora precisa ser forte agora porque tem gente no abrigo que perdeu muito mais do que a senhora. Tente não chorar para não assustar as crianças aqui perto.",
              quality: "poor",
              points: 0,
              feedback: "Comparar dores e silenciar o choro invalida o sofrimento de Dona Sônia, aumenta a culpa e contraria os princípios básicos de escuta empática e respeitosa em emergências."
            }
          ]
        },
        {
          speaker: "Tiago (coordenador do abrigo)",
          context: "Articulação intersetorial — Defesa Civil, SUAS, RAPS e critérios de encaminhamento especializado",
          dialogue: "Psicóloga, tem duas situações que estão me preocupando: um grupo de moradores quer voltar para a área interditada porque ninguém informou oficialmente como estão as casas, e um rapaz ali no canto está muito agitado, falando que ouve vozes mandando ele se machucar porque ficou três dias sem a medicação psiquiátrica que perdeu na enchente. Como organizamos isso?",
          prompt: "Como atuar na articulação intersetorial com Defesa Civil, SUAS e RAPS diante dessas duas demandas?",
          options: [
            {
              text: "São duas frentes complementares de rede: para os moradores, precisamos articular com a Defesa Civil e o SUAS boletins claros, acessíveis e periódicos em um mural e em reuniões breves — informação confiável reduz boatos e comportamentos de risco. Já para o rapaz com risco imediato e interrupção de psicofármaco, realizamos acolhimento calmo em local seguro e acionamos imediatamente a RAPS (CAPS/UPA/SAMU) e a equipe de saúde para avaliação clínica e reposição segura do tratamento.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A atuação da Psicologia em emergências no SUS articula gestão da informação confiável com Defesa Civil/SUAS (eixo Conectar do PCP) e identifica corretamente sinais de alerta que exigem encaminhamento especializado imediato à RAPS."
            },
            {
              text: "Sobre as casas, diga para eles que está tudo sob controle para acalmar os ânimos, mesmo sem confirmação da Defesa Civil. E quanto ao rapaz, vamos apenas pedir que ele respire fundo e aguarde o posto de saúde abrir na segunda-feira.",
              quality: "poor",
              points: 0,
              feedback: "Passar informações falsas ou sem confirmação destrói a confiança da população abrigada, e adiar o cuidado diante de ideação autolesiva e descompensação aguda por perda de medicação representa grave omissão de risco."
            },
            {
              text: "Eu assumo o atendimento do rapaz aqui no corredor mesmo e tento convencê-lo a não voltar para casa, enquanto você resolve sozinho com a Defesa Civil porque informação sobre imóveis não tem relação com saúde mental.",
              quality: "ok",
              points: 1,
              feedback: "Olhar para o rapaz é importante, mas desconhecer que a incerteza informacional é um dos maiores estressores no abrigo e deixar de acionar a RAPS diante de risco autolesivo fragmenta o cuidado em emergência."
            }
          ]
        },
        {
          speaker: "Camila (voluntária, no final do 2º dia de operação)",
          context: "Ética em emergências e cuidado da equipe — prevenção de fadiga por compaixão e limites de atuação",
          dialogue: "Estou há quase vinte horas seguidas aqui no abrigo sem dormir direito nem comer sentada. Toda vez que penso em ir descansar sinto uma culpa horrível, como se estivesse abandonando essas famílias. Além disso, um jornalista pediu para filmar o rosto da Dona Sônia chorando durante o atendimento para conseguir mais doações. O que eu faço?",
          prompt: "Qual orientação integra ética profissional (CFP), proteção dos abrigados e cuidado com a equipe?",
          options: [
            {
              text: "Deixe o jornalista filmar rapidamente porque as doações vão ajudar o abrigo, mas vá tomar um café forte para aguentar mais um turno até a madrugada.",
              quality: "poor",
              points: 0,
              feedback: "Expor pessoas em vulnerabilidade aguda à mídia viola a dignidade e o sigilo (Código de Ética do Psicólogo), e estimular jornadas exaustivas sem descanso favorece erro técnico, esgotamento e estresse traumático secundário."
            },
            {
              text: "Não deixe o jornalista filmar a Dona Sônia, pois expor moradores sem cuidado fere a privacidade deles. Quanto ao seu turno, se você ainda estiver aguentando, pode ficar mais algumas horas porque realmente está faltando gente.",
              quality: "ok",
              points: 1,
              feedback: "Proteger a imagem e a dignidade dos abrigados está correto, porém legitimar turnos de mais de vinte horas sem escala de revezamento compromete a saúde da trabalhadora e a qualidade do cuidado prestado."
            },
            {
              text: "Primeiro, protegemos firmemente a dignidade e o sigilo dos abrigados: não se autoriza filmagem de pessoas em sofrimento ou em atendimento — qualquer divulgação institucional precisa passar pela coordenação sem expor rostos ou histórias íntimas. Segundo, cuidar de quem cuida é obrigação ética e técnica em emergências: precisamos organizar escalas de revezamento, pausas reais, alimentação e espaços breves de suporte entre pares para prevenir fadiga por compaixão e manter um cuidado seguro.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Você articulou a proteção ética da privacidade em contextos de vulnerabilidade com as diretrizes da OMS e do CFP sobre gestão de escalas e cuidado à saúde mental das equipes em emergências e desastres."
            }
          ]
        }
      ],
      closingInsight: "Na atuação em emergências e desastres no âmbito do SUS e da Ética Profissional, a Psicologia aplica os Primeiros Cuidados Psicológicos da OMS (Observar, Escutar e Conectar), evita o debriefing psicológico obrigatório, normaliza reações agudas de estresse sem patologizá-las precocemente, articula Defesa Civil, SUAS e RAPS, protege a dignidade dos abrigados e promove o cuidado sistemático das equipes."
    }
  );
})();
