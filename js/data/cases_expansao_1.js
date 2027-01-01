(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-hos-paliativos",
      title: "Dona Clara e a Conferência na Enfermaria",
      patientName: "Dona Clara, 67 anos (e filha Mariana)",
      patientEmoji: "🏥",
      approachId: "hospitalar",
      approachName: "Psicologia Hospitalar",
      difficulty: "medio",
      summary: "Dona Clara está internada na enfermaria oncológica após progressão de neoplasia pulmonar sem resposta às linhas curativas, entrando em transição para cuidados paliativos exclusivos. Antes de você entrar no quarto, sua filha Mariana o intercepta no corredor exigindo que a equipe esconda o prognóstico da mãe.",
      objective: "Manejar a conspiração do silêncio, aplicar princípios do protocolo SPIKES, acolher a Dor Total (Cicely Saunders), promover autonomia com Diretivas Antecipadas de Vontade (DAV) e mediar conferência familiar.",
      turns: [
        {
          speaker: "Mariana (filha de Dona Clara)",
          context: "Corredor da enfermaria oncológica — manejo da conspiração do silêncio",
          dialogue: "Psicólogo, por favor, eu imploro: não deixa ninguém contar para a minha mãe que o tratamento parou de funcionar e que agora são cuidados paliativos. Ela sempre foi uma guerreira; se souber disso, vai perder a vontade de viver na mesma hora e desistir de lutar.",
          prompt: "Como você responde à solicitação de Mariana mantendo postura ética e acolhedora na Psicologia Hospitalar?",
          options: [
            {
              text: "Mariana, a lei e a ética garantem à sua mãe o direito de saber tudo sobre o diagnóstico dela. Eu não posso mentir para ela e vou entrar agora no quarto para explicar que o câncer avançou.",
              quality: "ok",
              points: 1,
              feedback: "A defesa do direito à informação da paciente está eticamente correta, mas uma postura confrontativa e apressada invalida a angústia de Mariana, rompe a aliança com a família e desrespeita o ritmo de comunicação clínica."
            },
            {
              text: "Eu percebo o quanto você ama a sua mãe e quer protegê-la desse sofrimento, Mariana. Ao mesmo tempo, nossa equipe não pode mentir se ela perguntar, porque o silêncio forçado costuma isolar o paciente quando ele já sente mudanças no próprio corpo. Podemos conversar com calma sobre o que você teme que aconteça e planejar junto com a equipe uma comunicação cuidadosa que respeite o que a Dona Clara deseja saber?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na conspiração do silêncio, acolhe-se a intenção protetora da família sem pactuar com a omissão. Explicar o risco do isolamento emocional e propor uma comunicação gradual, honesta e centrada no ritmo da paciente preserva a aliança e a autonomia."
            },
            {
              text: "Fique tranquila, Mariana. Como você conhece sua mãe melhor do que ninguém, vou pedir para a equipe falar apenas que os exames continuam em observação para não abalar o emocional dela.",
              quality: "poor",
              points: 0,
              feedback: "Pactuar com a conspiração do silêncio viola a autonomia da paciente, compromete a relação de confiança com a equipe multiprofissional e impede Dona Clara de tomar decisões e elaborar despedidas significativas."
            }
          ]
        },
        {
          speaker: "Dona Clara",
          context: "Atendimento à beira-leito — etapas iniciais do protocolo SPIKES (Percepção e Convite)",
          dialogue: "Moço, obrigada por sentar aqui um pouquinho. Eu ando reparando que os médicos cochicham na porta e a Mariana sai toda hora com o olho inchado. Meu corpo está mais fraco, a falta de ar aumentou... ninguém me fala nada direito, mas eu não sou boba. O que está acontecendo comigo?",
          prompt: "Considerando o protocolo SPIKES (Baile et al.), qual é a condução mais adequada neste momento?",
          options: [
            {
              text: "Dona Clara, eu valorizo muito a sua percepção e a sua franqueza. Antes de qualquer explicação técnica, queria ouvir da senhora o que já tem percebido sobre a sua saúde e até que ponto gostaria de conversar conosco e com o seu médico sobre os próximos passos do tratamento.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você aplicou as etapas cruciais do protocolo SPIKES: garantiu escuta acolhedora (Setting), explorou a percepção da paciente (Perception) e verificou o quanto ela deseja saber (Invitation), preparando uma comunicação compartilhada com a equipe médica."
            },
            {
              text: "Não precisa se preocupar com os cochichos, Dona Clara. A senhora está aqui para descansar e fortalecer o pulmão; vamos pensar em coisas boas que logo a senhora sai dessa.",
              quality: "poor",
              points: 0,
              feedback: "Bloquear a pergunta direta com tranquilização vazia aprofunda a conspiração do silêncio, invalida a percepção corporal lúcida de Dona Clara e intensifica a solidão diante da finitude."
            },
            {
              text: "A senhora tem razão em desconfiar: a quimioterapia não respondeu, o tumor progrediu para metástase e agora não há mais cura, apenas cuidados paliativos até o final da vida.",
              quality: "ok",
              points: 1,
              feedback: "Embora diga a verdade, despejar um prognóstico médico complexo abruptamente, sem checar o desejo de informação (Invitation), sem articulação com o médico assistente e sem preparo emocional, gera choque desnecessário e fere o cuidado previsto no SPIKES."
            }
          ]
        },
        {
          speaker: "Dona Clara",
          context: "Após alinhamento comunicacional com a equipe — expressão da Dor Total (Cicely Saunders)",
          dialogue: "Depois que o doutor explicou tudo com calma, até deu um alívio por não me tratarem mais como criança. O remédio diminuiu a pontada no peito, mas tem uma dor que não passa: eu me sinto um peso para a Mariana, tenho medo de perder a minha dignidade numa cama e fico me perguntando por que Deus permitiu que eu terminasse assim.",
          prompt: "Como acolher esse relato sob a ótica da Dor Total de Cicely Saunders na Psicologia Hospitalar?",
          options: [
            {
              text: "Vou chamar a enfermagem agora mesmo para o médico aumentar a dose da morfina, porque quando a dor física zerar completamente essas outras preocupações tendem a desaparecer.",
              quality: "poor",
              points: 0,
              feedback: "Reduzir a experiência de sofrimento apenas à analgesia farmacológica ignora o conceito de Dor Total de Cicely Saunders: dores psíquicas, sociais e espirituais não se resolvem apenas aumentando opioides."
            },
            {
              text: "A senhora não é um peso para ninguém e não deve questionar os planos de Deus, Dona Clara. Tente manter a fé firme e pensar nos momentos felizes que viveu com sua família.",
              quality: "ok",
              points: 1,
              feedback: "Apesar da intenção reconfortante, oferecer conselhos religiosos prontos e negar o sentimento de ser um fardo silencia a angústia existencial em vez de legitimá-la para elaboração."
            },
            {
              text: "A senhora está descrevendo algo muito real: além do desconforto físico, existe uma dor que atravessa o medo de perder autonomia, a preocupação com a família e perguntas profundas sobre sentido e fé. Podemos cuidar de cada uma dessas partes juntas — trabalhando esse medo de virar um peso, conversando com a equipe sobre conforto e, se a senhora desejar, trazendo também o apoio espiritual que faça sentido para a sua crença.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A resposta traduz na prática o conceito de Dor Total de Cicely Saunders, reconhecendo de forma integrada as dimensões física, psicológica, social e espiritual e articulando o cuidado multiprofissional centrado na paciente."
            }
          ]
        },
        {
          speaker: "Dona Clara",
          context: "Discussão sobre autonomia, finitude e Diretivas Antecipadas de Vontade (DAV)",
          dialogue: "Psicólogo, uma coisa eu tenho certeza na minha cabeça: eu vi meu marido passar vinte dias entubado na UTI, sem reconhecer ninguém, cheio de máquinas. Eu não quero isso para mim. Quero ficar sem dor, consciente o máximo que der e perto dos meus netos. Eu tenho direito de escolher isso ou os médicos decidem sozinhos?",
          prompt: "Como orientar e atuar diante do desejo expresso por Dona Clara?",
          options: [
            {
              text: "Eu anotei tudo no meu caderno pessoal, Dona Clara. Quando a senhora piorar, eu tento lembrar os médicos do plantão de que a senhora não gostaria de ir para a UTI.",
              quality: "ok",
              points: 1,
              feedback: "Validar o desejo é um bom começo, mas deixá-lo apenas em anotações informais sem registro formal em prontuário e sem alinhamento com a equipe médica e a família coloca em risco o cumprimento da autonomia da paciente."
            },
            {
              text: "Infelizmente, quando o quadro agrava, o hospital é obrigado por protocolo a entubar e levar para a UTI para tentar salvar a vida a qualquer custo, mesmo contra a vontade do paciente.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto tanto ética quanto normativamente. A obstinação terapêutica desproporcional (distanásia) não é obrigatória; a Resolução CFM nº 1.995/2012 reconhece as Diretivas Antecipadas de Vontade e o direito à ortotanásia em cuidados paliativos."
            },
            {
              text: "A senhora tem todo o direito de expressar seus valores e limites de cuidado, Dona Clara. No Brasil, existem as Diretivas Antecipadas de Vontade, que permitem registrar em prontuário, junto com o médico assistente e sua família, quais medidas de conforto a senhora prioriza e que não deseja procedimentos invasivos desproporcionais. Isso não é abandono, é cuidar da sua dignidade; posso articular essa conversa com o médico e com a Mariana?",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Você fortaleceu a autonomia bioética, esclareceu as Diretivas Antecipadas de Vontade (Res. CFM 1.995/2012), diferenciou cuidados paliativos/ortotanásia de abandono e propôs a formalização interdisciplinar em prontuário."
            }
          ]
        },
        {
          speaker: "Mariana (em conferência familiar)",
          context: "Sala reservada da enfermaria — mediação da conferência familiar com paciente e equipe",
          dialogue: "Mãe, eu só não queria que te contassem porque eu achei que aceitar cuidados paliativos era o mesmo que jogar a toalha e deixar você morrer sem ajuda. Ouvindo você falar agora, eu ainda morro de medo de te perder, mas entendi que eu estava sofrendo sozinha para tentar te poupar.",
          prompt: "Como facilitar o fechamento desta conferência familiar de maneira terapêutica e alinhada aos cuidados paliativos?",
          options: [
            {
              text: "Que momento importante vocês duas estão construindo aqui. Falar a verdade com cuidado não tira a esperança — ela apenas muda de lugar: sai da busca por uma cura que o corpo já não responde e passa para a esperança de viver cada dia com conforto, sem dor, com escolhas respeitadas e com afeto compartilhado. Vamos alinhar agora com a equipe o plano de conforto da Dona Clara e também que apoios a Mariana precisa para não carregar tudo sozinha?",
              quality: "best",
              points: 2,
              feedback: "Fechamento exemplar! Você validou o reencontro comunicacional, ressignificou a esperança realista nos cuidados paliativos, consolidou o plano terapêutico compartilhado e incluiu a cuidadora como unidade de cuidado."
            },
            {
              text: "Que bom que vocês se entenderam, Mariana. Agora que a Dona Clara já sabe de tudo, o melhor é evitar chorar na frente dela nos próximos dias para manter o ambiente do quarto sempre leve.",
              quality: "ok",
              points: 1,
              feedback: "Acolher o entendimento é positivo, mas prescrever que a filha esconda o choro recria uma nova forma de silenciamento emocional e impede a elaboração compartilhada do luto antecipatório."
            },
            {
              text: "Agora que a família concordou com os cuidados paliativos, meu trabalho psicológico aqui se encerra e a partir de amanhã apenas a enfermagem e a medicina seguem acompanhando o controle da dor.",
              quality: "poor",
              points: 0,
              feedback: "A Psicologia Hospitalar acompanha todo o processo de cuidados paliativos — incluindo elaboração do luto antecipatório, suporte à família, manejo de crises emocionais e cuidado no pós-óbito, não apenas o momento da comunicação diagnóstica."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Hospitalar em Cuidados Paliativos, o cuidado transcende a doença e alcança a biografia do sujeito e sua rede familiar. Desconstruir a conspiração do silêncio com empatia, aplicar o protocolo SPIKES, acolher a Dor Total de Cicely Saunders, garantir autonomia via Diretivas Antecipadas de Vontade (DAV) e mediar conferências familiares promove dignidade e reduz o sofrimento evitável."
    },
    {
      id: "case-jur-familia",
      title: "Estudo Psicossocial na Vara de Família",
      patientName: "Família Mendes (Lúcia, Roberto e Lucas, 9 anos)",
      patientEmoji: "⚖️",
      approachId: "juridica",
      approachName: "Jurídica & Forense",
      difficulty: "dificil",
      summary: "Você atua como psicólogo(a) perito(a) nomeado(a) pelo juízo em uma ação litigiosa de guarda e convivência envolvendo Lúcia, Roberto e o filho Lucas, de 9 anos. Roberto peticionou acusando a mãe de 'alienação parental' após o menino resistir a duas visitas, enquanto Lúcia relata discussões ríspidas e medo do filho.",
      objective: "Estabelecer enquadre pericial segundo o CPC e a Res. CFP 08/2010, diferenciar perícia de psicoterapia, adotar postura científica crítica frente à alegação automática de 'alienação parental', realizar escuta infantil protetiva e redigir laudo ético conforme a Res. CFP 06/2019.",
      turns: [
        {
          speaker: "Roberto (genitor)",
          context: "Início da entrevista pericial — enquadre jurídico, limites do sigilo e diferença entre perícia e psicoterapia",
          dialogue: "Doutor, ainda bem que o juiz mandou a gente para o psicólogo. Eu estou um caco com esse divórcio e preciso desabafar coisas bem íntimas da minha vida com você, mas quero sua garantia de sigilo absoluto de consultório — e aproveito para fazer terapia aqui com você durante o processo para eu ficar mais calmo.",
          prompt: "Como estabelecer corretamente o enquadre pericial logo na abertura do atendimento?",
          options: [
            {
              text: "Pode ficar tranquilo, Roberto. Todo psicólogo tem dever de sigilo absoluto, então nada do que você me contar aqui vai para o processo, e podemos sim aproveitar esses encontros como sessões de psicoterapia para te ajudar.",
              quality: "poor",
              points: 0,
              feedback: "Erro ético grave! Misturar papel de perito e psicoterapeuta viola o Código de Ética e a Res. CFP nº 08/2010, além de ser falso prometer sigilo absoluto quando o objetivo da perícia é produzir um laudo juntado aos autos judiciais."
            },
            {
              text: "Compreendo que esse processo seja muito desgastante, Roberto, e se você desejar psicoterapia, pode buscar um profissional externo. Aqui meu papel é exclusivo de perito do juízo, o que é diferente de terapia: não há sigilo absoluto, pois as informações pertinentes aos quesitos judiciais constarão no laudo enviado ao processo, preservando apenas aquilo que não disser respeito ao objeto da avaliação.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você cumpriu o enquadre ético-técnico previsto no CPC e nas normativas do CFP: distinguiu claramente avaliação pericial de psicoterapia, esclareceu previamente a relativização do sigilo no contexto forense e garantiu transparência às partes."
            },
            {
              text: "Aqui não é terapia, Roberto, é uma ordem judicial. Responda apenas sim ou não às minhas perguntas sobre o processo porque tudo o que você disser será usado contra ou a favor de você pelo juiz.",
              quality: "ok",
              points: 1,
              feedback: "Diferenciar perícia de terapia está correto, mas adotar um tom policialesco e intimidador compromete a qualidade técnica da entrevista psicológica e desconsidera a postura ética e respeitosa esperada do perito."
            }
          ]
        },
        {
          speaker: "Roberto (genitor)",
          context: "Demanda por rótulo diagnóstico — posicionamento científico crítico diante da alegação de 'alienação parental'",
          dialogue: "O senhor precisa colocar logo no laudo que a Lúcia tem Síndrome de Alienação Parental e está fazendo lavagem cerebral no Lucas. Ele disse duas vezes que não queria dormir lá em casa! Na internet eu li que quando a criança recusa o pai, já é prova fechada dessa síndrome.",
          prompt: "Qual posicionamento reflete rigor científico e as diretrizes técnicas do CFP diante dessa alegação?",
          options: [
            {
              text: "Eu registro a sua preocupação sobre a recusa do Lucas às visitas, Roberto. Porém, na Psicologia não aplicamos rótulos automáticos como 'Síndrome de Alienação Parental' — que inclusive carece de respaldo científico nos manuais diagnósticos atuais. Meu trabalho é avaliar amplamente a dinâmica familiar, o histórico dos vínculos, a comunicação entre os pais e o que o Lucas vivencia, sem partir de conclusões prontas.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Em consonância com a literatura científica e as notas técnicas do CFP (como a NT 04/2022), a 'SAP' de Gardner não possui validade científica nem consta no DSM-5 ou CID-11; a recusa infantil pode ter múltiplas causas (conflito de lealdade, desgaste parental, medo ou violências) e exige investigação multifatorial imparcial."
            },
            {
              text: "Realmente, duas recusas consecutivas são um indício muito forte de alienação parental. Vou observar a Lúcia com bastante desconfiança para confirmar se ela está manipulando o menino.",
              quality: "ok",
              points: 1,
              feedback: "Apesar de mencionar que ainda vai observar a mãe, assumir previamente um viés confirmatório rompe a imparcialidade pericial e valida a leitura reducionista da recusa infantil."
            },
            {
              text: "A Lei de Alienação Parental foi criada justamente para esses casos, então se o Lucas confirmar que não quer ir para sua casa, já podemos enquadrar a mãe nesse diagnóstico no laudo.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto técnica e eticamente. Transformar automaticamente a recusa da criança em diagnóstico de 'alienação parental' pode inclusive silenciar situações de desconforto real ou violência e desrespeita o método científico da avaliação psicológica."
            }
          ]
        },
        {
          speaker: "Lucas (9 anos)",
          context: "Entrevista psicológica com a criança — escuta qualificada sem indução nem revitimização",
          dialogue: "Tio, eu gosto de jogar videogame com o papai quando ele está calmo, mas semana passada ele gritou muito no telefone com a mamãe e eu fiquei com dor de barriga. Se eu falar aqui que prefiro ficar mais dias com a mamãe, o papai vai ficar bravo comigo? Eu tenho que escolher quem ganha na justiça?",
          prompt: "Como conduzir a escuta de Lucas protegendo seu desenvolvimento e evitando sugestionabilidade ou sobrecarga decisória?",
          options: [
            {
              text: "Não tenha medo, Lucas, mas você precisa me responder com clareza: você acha que a sua mãe fala mal do seu pai para você ficar com medo dele, ou é o seu pai que é violento com você?",
              quality: "ok",
              points: 1,
              feedback: "Tentar investigar as duas hipóteses é melhor do que assumir apenas uma, mas fazer perguntas fechadas, dicotômicas e indutivas aumenta o risco de sugestionabilidade infantil e sobrecarrega emocionalmente a criança."
            },
            {
              text: "Você tem 9 anos e já é bem grandinho para decidir, Lucas. Me diga exatamente com quem você quer morar para eu escrever no papel e o juiz dar a guarda para essa pessoa.",
              quality: "poor",
              points: 0,
              feedback: "Colocar a criança no lugar de juíza do litígio parental produz grave conflito de lealdade, culpa intensa e revitimização institucional; a decisão da guarda é responsabilidade exclusiva do magistrado."
            },
            {
              text: "Você não precisa escolher quem ganha nem carregar o peso dessa decisão, Lucas — quem decide essas coisas são os adultos e o juiz, pensando no que te faz bem. Eu só quero entender, no seu jeito, como você tem se sentido na casa da mamãe e na casa do papai. Você consegue me contar um pouco mais sobre esse dia em que ficou com dor de barriga?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você aliviou imediatamente o conflito de lealdade, esclareceu que a criança não decide a sentença e usou uma pergunta aberta, não indutiva e adequada ao desenvolvimento para explorar a vivência subjetiva de Lucas."
            }
          ]
        },
        {
          speaker: "Dr. Henrique (psicólogo assistente técnico indicado por Roberto)",
          context: "Articulação com assistente técnico — aplicação da Resolução CFP nº 08/2010",
          dialogue: "Colega, fui contratado como assistente técnico da parte autora. Quero entrar na sala junto com você na próxima entrevista com o Lucas e gravar todo o atendimento no meu celular para auditar se você não está fazendo perguntas tendenciosas.",
          prompt: "Como responder ao pedido do assistente técnico à luz da Resolução CFP nº 08/2010 e do CPC?",
          options: [
            {
              text: "Prezado colega, respeito plenamente o seu trabalho como assistente técnico e estou à disposição para dialogarmos sobre a metodologia, os quesitos e o planejamento técnico dentro das normas do processo. Contudo, conforme a Resolução CFP nº 08/2010, o assistente técnico não deve estar presente durante a realização dos procedimentos metodológicos de avaliação conduzidos pelo perito, pois isso interfere na autonomia técnica e no ambiente protetivo da criança.",
              quality: "best",
              points: 2,
              feedback: "Rigor normativo impecável! A Resolução CFP nº 08/2010 (art. 2º) veda a presença do assistente técnico durante a execução dos procedimentos avaliativos do perito para preservar a fidedignidade técnica e o bem-estar do avaliado, assegurando o diálogo ético e o acesso aos autos e quesitos."
            },
            {
              text: "Não tenho nada a esconder, então pode entrar na sala e gravar a entrevista com o Lucas; assim o juiz vê que meu trabalho é completamente transparente.",
              quality: "poor",
              points: 0,
              feedback: "Permitir a presença de terceiros e gravação informal durante a avaliação psicológica infantil viola a Res. CFP nº 08/2010, contamina a padronização técnica, intimida a criança e expõe sua intimidade."
            },
            {
              text: "Você não tem direito a saber nada sobre a minha perícia e não vou conversar com você em nenhum momento, porque você foi pago por uma das partes e é parcial.",
              quality: "ok",
              points: 1,
              feedback: "Recusar a entrada na sala está correto, porém desqualificar o papel legítimo do assistente técnico e negar interlocução técnica desrespeita o Código de Ética, o CPC e a própria Res. CFP nº 08/2010."
            }
          ]
        },
        {
          speaker: "Etapa final — elaboração do Laudo Psicológico",
          context: "Redação do documento psicológico para os autos conforme a Resolução CFP nº 06/2019",
          dialogue: "Após entrevistas individuais com Lúcia, Roberto e Lucas, observação das interações e contato escolar, você conclui que Lucas tem vínculo afetivo com ambos os pais, mas sofre com a intensa litigiosidade e as discussões ríspidas nas trocas de convivência. Nos quesitos, o advogado de Roberto pergunta: 'A mãe está mentindo no processo e deve perder a guarda imediatamente?'",
          prompt: "Como estruturar e redigir o Laudo Psicológico atendendo rigorosamente à Resolução CFP nº 06/2019?",
          options: [
            {
              text: "Escrever que Lúcia provavelmente está mentindo em parte dos relatos, decretar que a guarda deve ser revertida para o pai e anexar transcrições literais de todas as confidências íntimas do casal para fundamentar a sentença.",
              quality: "poor",
              points: 0,
              feedback: "Fere múltiplos dispositivos da Res. CFP nº 06/2019: faz juízo de valor sobre veracidade factual não observada, invade a competência jurisdicional do juiz e expõe intimidades desnecessárias aos autos."
            },
            {
              text: "Redigir um parecer informal de uma página sem descrever os procedimentos adotados, apenas recomendando que o casal faça terapia de casal para parar de brigar na frente do filho.",
              quality: "ok",
              points: 1,
              feedback: "Evitar julgamentos punitivos é positivo, mas o Laudo Psicológico exige estrutura obrigatória pela Res. CFP nº 06/2019 (Identificação, Descrição da Demanda, Procedimento, Análise e Conclusão), resposta técnica aos quesitos e fundamentação teórico-metodológica."
            },
            {
              text: "Estruturar o Laudo com Identificação, Descrição da Demanda, Procedimento, Análise fundamentada e Conclusão; esclarecer nos quesitos que não compete à Psicologia atestar 'mentira' jurídica nem definir a guarda, apresentando de forma objetiva os dados observados sobre os vínculos de Lucas, o impacto emocional do conflito parental e sugestões técnicas protetivas (como mediação familiar e transições de convivência sem exposição a discussões).",
              quality: "best",
              points: 2,
              feedback: "Excelente! O laudo cumpre rigorosamente a Resolução CFP nº 06/2019: respeita a estrutura obrigatória, mantém linguagem clara e fundamentada, delimita o escopo da ciência psicológica sem usurpar a decisão judicial e prioriza o melhor interesse da criança."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Jurídica em Varas de Família, a ética profissional sustenta a credibilidade técnica: diferenciar perícia de psicoterapia, manter postura científica crítica frente a rótulos sem validade como a 'SAP', escutar a criança sem sobrecarregá-la com a decisão judicial, observar a Res. CFP 08/2010 na relação com assistentes técnicos e redigir laudos rigorosos segundo a Res. CFP 06/2019."
    },
    {
      id: "case-esp-pressao",
      title: "Caio e o Bloqueio no Match Point",
      patientName: "Caio, 20 anos (pro-player competitivo)",
      patientEmoji: "🏆",
      approachId: "esporte",
      approachName: "Esporte & e-Sports",
      difficulty: "facil",
      summary: "Caio é jogador profissional de um título tático de e-Sports e tem ótimo desempenho nos treinos e fases classificatórias. Nas últimas três finais presenciais, porém, ele sofreu bloqueio decisório no match point (choking competitivo) e entrou em espiral de raiva e precipitação após cometer um erro simples (tilt).",
      objective: "Avaliar o perfil de ativação pela Teoria IZOF de Hanin, manejar o choking via foco externo contra o reinvestimento de Masters, reestruturar o self-talk no tilt pós-erro, construir rotina pré-competitiva (PST) e criar um protocolo rápido de reset emocional.",
      turns: [
        {
          speaker: "Caio",
          context: "Avaliação inicial — identificando a Zona Individual de Funcionamento Ótimo (IZOF de Hanin)",
          dialogue: "Nos treinos eu acerto praticamente tudo, mas quando o placar chega no match point com a torcida gritando, meu coração dispara e parece que minhas mãos travam. O técnico disse que eu tenho que entrar no palco totalmente zen, com zero nervosismo, mas quando tento ficar calmo demais eu fico lento e sem reflexo.",
          prompt: "Como abordar esse relato usando a Teoria da Zona Individual de Funcionamento Ótimo (IZOF) de Yuri Hanin?",
          options: [
            {
              text: "O seu técnico tem razão: qualquer nível de ansiedade prejudica a mira e a tomada de decisão. Vamos treinar relaxamento profundo até você jogar todas as finais completamente relaxado.",
              quality: "ok",
              points: 1,
              feedback: "Técnicas de relaxamento são úteis quando há hiperativação, mas presumir que todo atleta rende melhor com ativação mínima contraria a IZOF e ignora o próprio relato de Caio de que 'calmo demais' ele perde velocidade de reação."
            },
            {
              text: "Isso faz muito sentido à luz da teoria IZOF de Hanin: cada atleta tem uma faixa individual ótima de ativação emocional — nem sempre é 'zero nervosismo'. Vamos mapear suas melhores partidas em campeonatos para identificar em qual nível de energia e foco você joga solto, e quais sinais mostram quando passou do limite e entrou em sobrecarga.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A abordagem idiográfica da IZOF (Hanin) reconhece que alguns atletas rendem melhor com ativação moderada ou alta, desde que dentro da sua zona funcional; mapear o perfil ótimo de Caio orienta a autorregulação com precisão."
            },
            {
              text: "Se você trava no palco presencial, talvez seu perfil não seja para finais de campeonato. O ideal é pedir para ficar na reserva nos jogos decisivos até ganhar maturidade.",
              quality: "poor",
              points: 0,
              feedback: "Tratar o choking competitivo como traço fixo de incapacidade mina a autoeficácia do atleta e ignora que o controle da ativação sob pressão é uma habilidade psicológica treinável."
            }
          ]
        },
        {
          speaker: "Caio",
          context: "Análise do choking — Teoria do Reinvestimento (Masters) vs. Foco Externo (Wulf)",
          dialogue: "Na hora do match point eu fico tão apavorado de errar o disparo que começo a controlar cada detalhe da minha mão: 'dobra menos o punho, segura o mouse mais firme, puxa o dedo devagar, confere a postura'. Quanto mais eu tento fazer perfeito, mais duro e atrasado meu movimento fica!",
          prompt: "Como explicar e intervir sobre esse fenômeno na Psicologia do Esporte?",
          options: [
            {
              text: "Você ainda não treinou mecânica suficiente. Aumente em quatro horas diárias o treino repetitivo de postura do punho e posição dos dedos para pensar nisso ainda mais rápido na final.",
              quality: "poor",
              points: 0,
              feedback: "Mais controle consciente sobre a execução motora agrava o problema, além de elevar o risco de sobrecarga e lesão por esforço repetitivo sem resolver a causa cognitiva do bloqueio."
            },
            {
              text: "Tente não pensar em nada na hora do match point e deixe a mente completamente vazia para não atrapalhar sua mão.",
              quality: "ok",
              points: 1,
              feedback: "Tentar 'não pensar em nada' costuma gerar efeito rebote irônico (Wegner); é muito mais eficaz oferecer um alvo atencional claro e externo do que pedir esvaziamento mental abstrato."
            },
            {
              text: "O que você descreveu é um exemplo clássico da Teoria do Reinvestimento de Masters: sob pressão, você tenta controlar passo a passo uma habilidade motora que já está automatizada, e isso quebra a fluidez. Em vez de monitorar o punho (foco interno), vamos treinar você a ancorar a atenção em pistas externas da tarefa — como o ponto exato do objetivo no mapa e a leitura do adversário — deixando o corpo executar o que já sabe.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você aplicou com clareza a Teoria do Reinvestimento (Masters) e os achados sobre foco externo de atenção (Gabriele Wulf), deslocando o controle da mecânica corporal para o efeito/objetivo tático da ação."
            }
          ]
        },
        {
          speaker: "Caio",
          context: "Manejo do tilt pós-erro — reestruturação do self-talk (diálogo interno)",
          dialogue: "O pior é depois que eu erro uma jogada boba no meio da série. Minha cabeça começa a martelar: 'Sou um lixo, entreguei o mapa, o time inteiro está com raiva de mim'. Aí eu fico fervendo de raiva, paro de ouvir as chamadas do capitão e saio avançando sozinho para tentar compensar — e morro de novo.",
          prompt: "Qual intervenção de Psicologia do Esporte atua diretamente sobre o ciclo do tilt e o diálogo interno de Caio?",
          options: [
            {
              text: "Repara como o tilt nasce dessa conversa interna punitiva que sequestra sua atenção para o passado e te joga em decisões impulsivas. Vamos substituir esse diálogo sabotador por um self-talk instrucional e objetivo, focado na próxima ação concreta — por exemplo: 'erro passou, ouvir chamada, segurar ângulo' — tratando o erro como informação tática, não como sentença pessoal.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O self-talk instrucional (orientado à tarefa e ao presente) interrompe a ruminação pós-erro, reduz a reatividade emocional do tilt e devolve Caio à comunicação de equipe e ao plano tático."
            },
            {
              text: "Da próxima vez que você ficar com raiva por errar, bata na mesa uma vez para colocar a raiva para fora e depois diga para si mesmo que você é o melhor jogador do torneio.",
              quality: "poor",
              points: 0,
              feedback: "A descarga agressiva ('catarse') tende a aumentar a ativação simpática e piorar o tilt, além de frases grandiosas desligadas da tarefa não orientarem a execução técnica seguinte."
            },
            {
              text: "Você precisa ter mais disciplina emocional e simplesmente proibir pensamentos negativos durante a partida, focando apenas no troféu e no prêmio em dinheiro no final do torneio.",
              quality: "ok",
              points: 1,
              feedback: "Proibir pensamentos gera rebote cognitivo, e focar no resultado externo (troféu/prêmio) durante o jogo costuma elevar a ansiedade de desempenho em vez de melhorar a execução orientada ao processo."
            }
          ]
        },
        {
          speaker: "Caio",
          context: "Treinamento de Habilidades Psicológicas (PST) — estruturando rotina pré-competitiva",
          dialogue: "Fez muito sentido separar foco de processo e resultado. Só que antes de subir no palco eu fico andando de um lado para o outro mexendo nas redes sociais, lendo comentários da torcida e me sentindo cada vez mais pilhado. Como eu monto uma preparação mental que realmente funcione?",
          prompt: "Como estruturar uma rotina pré-competitiva baseada em Treinamento de Habilidades Psicológicas (PST)?",
          options: [
            {
              text: "Deixa para testar uma técnica de respiração nova só cinco minutos antes da grande final, porque na hora da adrenalina real é que a gente descobre se funciona.",
              quality: "poor",
              points: 0,
              feedback: "Na Psicologia do Esporte, habilidades psicológicas jamais devem estrear na competição principal sem treino prévio; a novidade sob alta pressão costuma aumentar o desconforto e a distração."
            },
            {
              text: "Vamos construir uma rotina pré-competitiva consistente e treiná-la já nos treinos diários: desconectar das redes sociais 1 hora antes, usar respiração cadenciada para ajustar sua ativação à sua IZOF, praticar 3 minutos de imagética/visualização executando decisões calmas em cenários de pressão e fechar com uma frase-âncora da equipe.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Uma rotina pré-competitiva eficaz combina controle de estímulos distratores, regulação autonômica calibrada à IZOF, imagética motora/tática de qualidade e repetição sistemática em treinos até a automatização."
            },
            {
              text: "Tente desligar o celular antes do jogo e ouvir qualquer música calma nos bastidores; se der vontade, pense um pouco no mapa antes de sentar na cadeira.",
              quality: "ok",
              points: 1,
              feedback: "Afastar o celular ajuda, mas uma orientação genérica e não estruturada carece de calibração à IZOF e de prática sistemática das habilidades psicológicas em ambiente de treino."
            }
          ]
        },
        {
          speaker: "Caio",
          context: "Consolidação prática — plano de reset emocional rápido entre rounds sob pressão",
          dialogue: "Estou bem mais confiante com essa rotina. Só me preocupa aquele intervalo curtinho de 15 segundos entre um round perdido e o próximo no match point: não dá tempo de fazer uma visualização longa ali na cadeira. O que eu faço nesses 15 segundos?",
          prompt: "Qual plano de reset emocional entre rounds é mais eficaz e aplicável em alta performance?",
          options: [
            {
              text: "Use esses 15 segundos para revisar mentalmente cada erro que você cometeu nos últimos cinco rounds e descobrir quem do time teve culpa para corrigir na hora.",
              quality: "poor",
              points: 0,
              feedback: "Analisar culpa e erros passados nos 15 segundos entre rounds mantém o sequestro atencional, alimenta o tilt e sabota a preparação tática para o próximo ponto."
            },
            {
              text: "Vamos desenhar um micro-protocolo de 4 passos para caber nos 15 segundos e treinar em simulações de placar apertado: 1) gesto físico curto de soltura nos ombros/mãos; 2) uma expiração lenta e prolongada para baixar o pico de tensão; 3) palavra-chave de foco ('próximo round'); e 4) olhar imediatamente para a tela e confirmar a chamada tática com o time.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Um protocolo de reset comportamental breve, sequenciado e ensaiado em treino simulado ancora Caio no presente, regula a fisiologia rapidamente e reconecta o atleta à execução coletiva."
            },
            {
              text: "Nesses 15 segundos, tente sorrir para a câmera e repetir que não tem problema perder o campeonato, para tirar o peso da partida das suas costas.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir a catastrofização tem algum valor, mas forçar indiferença ao resultado em um atleta competitivo costuma soar artificial e não oferece uma pista atencional concreta para o round seguinte."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia do Esporte e dos e-Sports, alta performance sob pressão depende de habilidades psicológicas treináveis: calibrar a ativação dentro da IZOF de Hanin, prevenir o choking substituindo o reinvestimento (Masters) por foco externo, transformar o diálogo interno pós-erro em self-talk instrucional e consolidar rotinas pré-competitivas e protocolos breves de reset emocional."
    },
    {
      id: "case-soc-suas",
      title: "Dona Raimunda e a Rede do Território no CRAS",
      patientName: "Dona Raimunda, 52 anos",
      patientEmoji: "🌍",
      approachId: "social",
      approachName: "Social & Comunitária",
      difficulty: "medio",
      summary: "Dona Raimunda, trabalhadora informal e responsável pelos dois netos após o falecimento da filha, chega ao CRAS bastante chorosa depois de perder duas faxinas semanais, acumular contas atrasadas e receber uma cobrança ríspida na escola sobre faltas do neto mais velho. Ela pede 'uma terapia para curar o nervoso'.",
      objective: "Atuar no PAIF/CRAS conforme referências do CREPOP/CFP e do SUAS, realizar escuta sem psicologizar a pobreza, enfrentar o assistencialismo e o familismo, articular a rede intersetorial e promover fortalecimento comunitário segundo Maritza Montero.",
      turns: [
        {
          speaker: "Dona Raimunda",
          context: "Acolhida no PAIF/CRAS — escuta qualificada sem psicologizar a pobreza",
          dialogue: "Moça, eu vim aqui no CRAS ver se a psicóloga me atende toda semana em terapia. Eu não durmo mais de nervoso: perdi duas faxinas, a luz vai cortar, o aluguel atrasou e eu crio meus dois netos sozinha. Acho que eu estou ficando doente da cabeça porque não aguento mais chorar.",
          prompt: "Como conduzir a acolhida inicial de Dona Raimunda alinhada às Referências Técnicas do CREPOP/CFP para o CRAS/SUAS?",
          options: [
            {
              text: "Eu escuto o peso imenso que a senhora está carregando sozinha, Dona Raimunda, e esse choro faz todo sentido diante de tanta sobrecarga — não significa que a senhora esteja 'doente da cabeça'. Aqui no CRAS não fazemos psicoterapia clínica individual, mas podemos construir juntas um acompanhamento no PAIF para acessar seus direitos socioassistenciais, revisar benefícios e fortalecer a sua rede de apoio; e se precisarmos de cuidado em saúde mental, articulamos também com a UBS do bairro.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você acolheu a dor sem psicologizar nem patologizar a vulnerabilidade socioeconômica, esclareceu o papel protetivo da Psicologia no PAIF/CRAS (CREPOP/CFP) e articulou garantia de direitos com a rede de saúde caso necessário."
            },
            {
              text: "Tudo bem, Dona Raimunda, vou abrir um prontuário de psicoterapia semanal aqui no CRAS para trabalharmos sua ansiedade e sua baixa autoestima com técnicas de relaxamento.",
              quality: "ok",
              points: 1,
              feedback: "A intenção de cuidar é genuína, porém transformar o CRAS em ambulatório psicoterápico foge à tipificação do SUAS e individualiza um sofrimento fortemente produzido por desproteção social e econômica."
            },
            {
              text: "Aqui no CRAS a psicologia não atende casos de tristeza nem problemas financeiros. A senhora precisa procurar o setor de cadastros lá fora e depois ir a um psiquiatra para pegar remédio para dormir.",
              quality: "poor",
              points: 0,
              feedback: "Burocratizar o atendimento e medicalizar imediatamente o sofrimento social rompe o vínculo de acolhida do PAIF e contraria o compromisso ético-político da Psicologia Social no SUAS."
            }
          ]
        },
        {
          speaker: "Técnico recém-chegado à equipe",
          context: "Discussão de caso em equipe — enfrentamento ao assistencialismo e ao familismo",
          dialogue: "Olha, antes de liberarmos o benefício eventual de alimentação para a Dona Raimunda, acho que a gente devia fazer ela assinar um termo se comprometendo a manter a casa impecável e a garantir que os netos nunca faltem à aula. Senão ela se acomoda com ajuda do governo e não cumpre o papel de mãe e avó.",
          prompt: "Como você se posiciona tecnicamente na equipe diante dessa fala?",
          options: [
            {
              text: "Concordo com o termo de compromisso, porque sem contrapartidas rígidas as famílias acabam dependendo da assistência social e perdem o incentivo para trabalhar.",
              quality: "poor",
              points: 0,
              feedback: "Reproduz o assistencialismo tutelar e o mito da 'acomodação', violando o princípio da Assistência Social como política pública de seguridade e direito de cidadania (LOAS/SUAS)."
            },
            {
              text: "Entendo sua preocupação com as crianças, mas precisamos ter cuidado para não cair no assistencialismo nem no familismo — que culpabiliza as mulheres pobres por falhas que são de acesso a políticas públicas. Benefício eventual e atualização do CadÚnico são direitos socioassistenciais, não favores condicionados à moralidade. Nosso papel no PAIF é investigar as barreiras concretas que impedem a frequência escolar e garantir proteção social.",
              quality: "best",
              points: 2,
              feedback: "Posicionamento exemplar! Você desconstruiu tanto o assistencialismo (favor x direito) quanto o familismo (sobrecarga moral sobre mulheres cuidadoras), reafirmando o caráter protetivo e garantidor de direitos do SUAS."
            },
            {
              text: "Melhor não pedir para ela assinar nada para não gerar confusão com a direção do CRAS, mas podemos dar uma bronca educativa nela durante a entrega da cesta básica para ela se organizar melhor.",
              quality: "ok",
              points: 1,
              feedback: "Evitar condicionalidades ilegais é melhor do que impô-las, porém manter uma 'bronca educativa' conserva a postura tutelar, moralizante e estigmatizadora incompatível com a atuação ética no SUAS."
            }
          ]
        },
        {
          speaker: "Dona Raimunda",
          context: "Construção do Plano de Acompanhamento Familiar — articulação intersetorial no território",
          dialogue: "O menino mais velho faltou na escola semana passada porque teve crise forte de asma e o remédio acabou; na escola a diretora já ameaçou me denunciar no Conselho Tutelar por negligência. E eu mesma estou com a pressão nas alturas faz meses, mas não consigo sair da fila de madrugada deixando os meninos sozinhos.",
          prompt: "Qual estratégia de trabalho em rede intersetorial respeita o ECA e as diretrizes do SUAS?",
          options: [
            {
              text: "Encaminhar Dona Raimunda apenas com um papel escrito à mão dizendo para ela procurar a UBS e o Conselho Tutelar sozinha na semana que vem para resolver essas pendências.",
              quality: "ok",
              points: 1,
              feedback: "Entregar encaminhamentos soltos ('encaminhologia') transfere toda a barreira institucional para a usuária sobrecarregada e não configura trabalho intersetorial articulado em rede."
            },
            {
              text: "Acionar imediatamente o Conselho Tutelar relatando possível negligência de Dona Raimunda pela falta escolar e pela falta de medicação, pedindo avaliação para acolhimento institucional dos netos.",
              quality: "poor",
              points: 0,
              feedback: "Grave violação de direitos! O art. 23 do ECA estabelece que a falta ou carência de recursos materiais não constitui motivo para perda ou suspensão do poder familiar; criminalizar a pobreza agrava a desproteção."
            },
            {
              text: "A falta de acesso a remédio e consulta não é negligência sua, Dona Raimunda — é falha no acesso a direitos. Com a sua concordância, vamos fazer contato direto com a equipe da UBS/Estratégia Saúde da Família para priorizar o acompanhamento da asma do seu neto e da sua pressão, e dialogar com a escola dentro do fluxo intersetorial para contextualizar as faltas por saúde e buscar alternativas de apoio, sem caráter punitivo.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você aplicou o princípio da intersetorialidade ativa (CRAS–UBS–Escola), respeitou o art. 23 do ECA contra a punição da pobreza e construiu os encaminhamentos de forma pactuada e corresponsável com a usuária."
            }
          ]
        },
        {
          speaker: "Grupo de Mulheres do PAIF",
          context: "Oficina coletiva no território — fortalecimento comunitário segundo Maritza Montero",
          dialogue: "Durante a roda semanal do PAIF, várias vizinhas concordam com Dona Raimunda: 'Aqui no bairro sempre foi assim, não tem creche perto, o ônibus atrasa e sobra tudo nas costas da mulher. Pobre nasceu para aguentar calado mesmo, não adianta fazer nada'.",
          prompt: "Como facilitar esse grupo sob o referencial da Psicologia Social Comunitária de Maritza Montero?",
          options: [
            {
              text: "Conduzir uma problematização participativa: acolher o cansaço legítimo, questionar a ideia de que a falta de creche e transporte seja 'destino natural' e mapear coletivamente os saberes, as redes de solidariedade que elas já constroem no bairro e quais direitos públicos estão faltando no território.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Na Psicologia Social Comunitária de Maritza Montero, o fortalecimento (empoderamento comunitário) ocorre pela problematização crítica que desnaturaliza desigualdades, valoriza o saber popular e desperta protagonismo coletivo."
            },
            {
              text: "Fazer uma palestra expositiva de quarenta minutos explicando a legislação da assistência social e ensinando dicas de administração doméstica para que cada mulher organize melhor o próprio orçamento.",
              quality: "poor",
              points: 0,
              feedback: "Adotar postura verticalizada ('bancária') e focar em dicas individuais de economia doméstica despolitiza demandas estruturais do território e enfraquece a participação comunitária."
            },
            {
              text: "Deixar o grupo desabafar livremente sobre as dificuldades sem fazer intervenções problematizadoras, encerrando com uma dinâmica motivacional sobre gratidão e pensamento positivo.",
              quality: "ok",
              points: 1,
              feedback: "Escutar o desabafo cria vínculo inicial, mas fechar com mensagens motivacionais genéricas naturaliza a desigualdade social em vez de promover consciência crítica e agência coletiva."
            }
          ]
        },
        {
          speaker: "Dona Raimunda (e lideranças do grupo)",
          context: "Encaminhamento comunitário — participação social, controle social e autonomia no território",
          dialogue: "Olha, conversando aqui a gente percebeu que quase metade das mulheres dessa rua perde trabalho porque não tem creche nem atividade no contraturno pros filhos. A senhora acha que isso tem jeito ou só o CRAS que pode resolver isso para a gente?",
          prompt: "Qual encaminhamento fortalece a cidadania ativa e o controle social sem abandonar o papel técnico do CRAS?",
          options: [
            {
              text: "Dizer que reivindicar creche é assunto político fora da alçada do CRAS e orientar que o grupo foque apenas nas oficinas de artesanato para gerar renda extra em casa.",
              quality: "poor",
              points: 0,
              feedback: "Desestimular a participação cidadã esvazia o caráter ético-político do SUAS e limita o serviço socioassistencial a atividades paliativas desvinculadas da garantia de direitos."
            },
            {
              text: "O CRAS sozinho não cria vagas de creche, mas também não deixa vocês sozinhas nisso. Podemos registrar essa demanda coletiva no diagnóstico socioterritorial do CRAS para encaminhar à gestão municipal e, junto com vocês, mapear espaços de controle social — como o Conselho Municipal de Assistência Social, o conselho da escola e a associação de moradores — para que a voz das mulheres do bairro chegue às decisões públicas.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Você articulou vigilância socioassistencial, protagonismo comunitário e controle social democrático, promovendo autonomia coletiva em coerência com o SUAS e com Maritza Montero."
            },
            {
              text: "Prometer que você mesma vai falar pessoalmente com um vereador amigo seu para conseguir duas vagas de creche para os netos de Dona Raimunda fora da fila oficial.",
              quality: "ok",
              points: 1,
              feedback: "Tentar 'dar um jeitinho' clientelista reproduz práticas patrimonialistas que enfraquecem a política pública universal e não enfrentam a demanda coletiva do território."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Social e Comunitária no SUAS, cuidar envolve romper com a psicologização da pobreza, com o assistencialismo tutelar e com o familismo. A atuação ética no PAIF/CRAS combina escuta qualificada, garantia de direitos, articulação intersetorial viva no território e fortalecimento comunitário (Maritza Montero) rumo à participação e ao controle social."
    },
    {
      id: "case-pot-burnout",
      title: "Renata e a Pressão no Setor Comercial",
      patientName: "Renata, 33 anos (e equipe comercial)",
      patientEmoji: "🏢",
      approachId: "pot",
      approachName: "Institucional & Trabalho",
      difficulty: "medio",
      summary: "Você atua em Psicologia Organizacional e do Trabalho (POT) em uma empresa de médio porte. Renata, executiva de contas do setor comercial, retorna de um afastamento médico por esgotamento extremo; o diretor da área pede a você um 'coaching rápido de resiliência' para ela, enquanto relatos informais apontam metas inatingíveis, mensagens às 22h e rankings vexatórios na equipe.",
      objective: "Ler queixas individuais como analisadores de adoecimento coletivo (Burnout e assédio moral organizacional), aplicar a Psicodinâmica do Trabalho de Christophe Dejours (trabalho prescrito vs. real), estruturar diagnóstico de riscos psicossociais à luz da NR-1 e propor intervenção institucional multinível.",
      turns: [
        {
          speaker: "Renata (e pedido paralelo do diretor comercial)",
          context: "Demanda inicial — recusa à individualização culpabilizadora e leitura do Burnout como fenômeno ocupacional",
          dialogue: "Eu voltei do atestado morrendo de vergonha. O diretor me disse na frente da equipe que 'quem não tem resiliência não aguenta o comercial' e pediu para você me ensinar a controlar o estresse. Mas o sistema trava todo dia, a meta dobrou sem aumentar a equipe, mandam cobrança no WhatsApp às dez da noite e colocam em vermelho no telão o nome de quem não bateu o número.",
          prompt: "Como enquadrar essa demanda na Psicologia Organizacional e do Trabalho (POT)?",
          options: [
            {
              text: "Aceitar o pedido do diretor e iniciar um plano individual de treinamento de resiliência e gestão do tempo para Renata, explicando a ela que o mercado comercial é naturalmente agressivo.",
              quality: "poor",
              points: 0,
              feedback: "Individualizar e culpabilizar a trabalhadora por condições organizacionais adoecedoras contradiz o conceito de Burnout na CID-11 (fenômeno ocupacional) e legitima práticas compatíveis com assédio moral organizacional."
            },
            {
              text: "Acolher Renata em sigilo e sugerir que ela procure terapia particular fora da empresa, mas não levar nenhum questionamento sobre o setor comercial à gestão para evitar conflitos internos.",
              quality: "ok",
              points: 1,
              feedback: "Acolher com sigilo e indicar cuidado externo quando necessário é ético, mas omitir a análise das condições de trabalho deixa intactas as causas organizacionais do adoecimento coletivo."
            },
            {
              text: "Acolher Renata sem culpabilizá-la, esclarecendo que o esgotamento descrito — compatível com sinais de Burnout (CID-11) e estresse ocupacional crônico — não é falta de resiliência individual, mas um analisador de problemas na organização do trabalho. Proponho acolhimento/encaminhamento adequado à saúde dela e, ao mesmo tempo, ampliar o olhar com a gestão para investigar os fatores coletivos no setor comercial.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na POT crítica e baseada em evidências, a queixa individual frequentemente denuncia um adoecimento coletivo; recusar a culpabilização e investigar a organização do trabalho é o primeiro passo ético e técnico."
            }
          ]
        },
        {
          speaker: "Equipe Comercial (em roda de escuta protegida)",
          context: "Análise organizacional — Psicodinâmica do Trabalho de Christophe Dejours (prescrito vs. real)",
          dialogue: "Olha, se a gente seguir exatamente o roteiro de 18 etapas que a diretoria cadastrou no CRM, não fecha nem metade da meta porque o sistema cai e o cliente real tem problemas que não estão no script. Para dar conta, a gente faz gambiarras no almoço e brinca que 'quem surtar primeiro paga o café', porque reclamar só rende rótulo de preguiçoso.",
          prompt: "Como interpretar esses relatos sob a ótica da Psicodinâmica do Trabalho de Christophe Dejours?",
          options: [
            {
              text: "Identificar a lacuna severa entre o trabalho prescrito (roteiros rígidos e metas descoladas) e o trabalho real (falhas do sistema e imprevistos). Quando a organização impede a autonomia, silencia a fala e não reconhece o esforço real, o sofrimento torna-se patogênico e a equipe recorre a estratégias defensivas coletivas — como o humor cínico — para suportar a pressão sem adoecer de imediato.",
              quality: "best",
              points: 2,
              feedback: "Análise primorosa de Christophe Dejours! Você articulou com precisão trabalho prescrito vs. trabalho real, inteligência prática silenciada, falta de reconhecimento e o papel das estratégias coletivas de defesa diante do sofrimento patogênico."
            },
            {
              text: "Concluir que os funcionários estão descumprindo procedimentos operacionais padrão e recomendar ao RH uma auditoria disciplinar para garantir que todos sigam as 18 etapas do CRM sem exceção.",
              quality: "poor",
              points: 0,
              feedback: "Punir o distanciamento do prescrito ignora que o trabalho real sempre exige adaptações diante dos imprevistos; rigidez autoritária destrói a inteligência prática e intensifica o adoecimento."
            },
            {
              text: "Perceber que o clima está bem-humorado por causa das piadas internas sobre o café e concluir que apenas o sistema de CRM precisa de uma atualização de TI para resolver o problema.",
              quality: "ok",
              points: 1,
              feedback: "Melhorar a ferramenta de TI ajuda, mas interpretar o humor cínico como sinal de bom clima deixa de enxergar a estratégia defensiva coletiva e as falhas graves de gestão e reconhecimento."
            }
          ]
        },
        {
          speaker: "Gerente de Recursos Humanos",
          context: "Diagnóstico institucional — mapeamento de Riscos Psicossociais e atualização da NR-1",
          dialogue: "Você me convenceu de que o problema não é só da Renata. Com a atualização da NR-1 exigindo a gestão de riscos psicossociais relacionados ao trabalho no PGR, como podemos diagnosticar isso de forma séria no setor comercial sem transformar numa caça às bruxas?",
          prompt: "Qual proposta diagnóstica alia rigor técnico, ética e conformidade com a NR-1?",
          options: [
            {
              text: "Aplicar um teste de personalidade em cada vendedor para descobrir quem tem maior propensão genética ou emocional ao estresse e remanejar essas pessoas de setor.",
              quality: "ok",
              points: 1,
              feedback: "Avaliar traços individuais como critério de triagem desvia o foco da NR-1, que exige identificar e gerenciar perigos e riscos presentes na organização do trabalho — e não selecionar 'sobreviventes' a ambientes tóxicos."
            },
            {
              text: "Estruturar um diagnóstico de riscos psicossociais integrado ao PGR/GRO (NR-1) e à equipe de SST, combinando instrumentos validados e anônimos com grupos focais voluntários e indicadores objetivos (absenteísmo, afastamentos, turnover e horas extras), avaliando sobrecarga, autonomia, clareza de papéis, suporte social e práticas de assédio — sempre garantindo sigilo absoluto das respostas individuais.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você alinhou a prática em POT às exigências atuais da NR-1 (Portaria MTE nº 1.419/2024): diagnóstico multifonte dos fatores organizacionais de risco psicossocial, integração com o PGR/SST e rigor ético no anonimato."
            },
            {
              text: "Criar uma planilha pública na intranet onde cada vendedor escreve seu nome completo e dá nota de zero a dez para o diretor comercial, facilitando a transparência imediata.",
              quality: "poor",
              points: 0,
              feedback: "Expor trabalhadores identificados para avaliar seu superior imediato viola o sigilo ético, gera medo de retaliação e produz dados distorcidos e inseguros."
            }
          ]
        },
        {
          speaker: "Diretor Comercial",
          context: "Devolutiva executiva — ética profissional frente à resistência e ao assédio moral organizacional",
          dialogue: "Eu não gostei nada desse relatório falando em 'assédio moral organizacional' por causa do nosso telão de metas. Pressão faz parte de vendas! Me passa agora os nomes de quem reclamou nessas entrevistas para eu chamar na minha sala e resolver isso frente a frente.",
          prompt: "Como responder ao diretor preservando o Código de Ética Profissional e a eficácia da intervenção institucional?",
          options: [
            {
              text: "Entregar os nomes de dois vendedores que mais falaram para manter boa relação com a diretoria, pedindo em troca que o diretor não demita ninguém nesta semana.",
              quality: "poor",
              points: 0,
              feedback: "Quebra grave do Código de Ética Profissional do Psicólogo (sigilo e não conivência com práticas abusivas), além de expor trabalhadores a retaliações diretas e destruir a confiança na Psicologia dentro da empresa."
            },
            {
              text: "Diretor, pelo Código de Ética da Psicologia e pelo próprio compromisso de confidencialidade do diagnóstico, não posso nem devo compartilhar nomes individuais — todos os dados são apresentados de forma agregada. Além disso, metas desafiadoras são diferentes de exposição vexatória e cobranças fora do expediente: essas práticas caracterizam riscos de assédio moral organizacional que elevam afastamentos, rotatividade e passivo jurídico, prejudicando inclusive a sustentabilidade dos resultados comerciais.",
              quality: "best",
              points: 2,
              feedback: "Posicionamento ético e estratégico irretocável! Você sustentou o sigilo profissional sem ceder à intimidação, diferenciou cobrança legítima de assédio moral organizacional e conectou saúde mental do trabalho à sustentabilidade institucional e legal."
            },
            {
              text: "Recusar-se a entregar os nomes, mas concordar em retirar do relatório qualquer menção ao telão punitivo e às mensagens noturnas para acalmar os ânimos da diretoria.",
              quality: "ok",
              points: 1,
              feedback: "Preservar os nomes é essencial, mas censurar achados centrais de risco psicossocial e assédio moral organizacional descaracteriza o diagnóstico técnico e mantém os trabalhadores desprotegidos."
            }
          ]
        },
        {
          speaker: "Comitê Executivo (Diretoria, RH e SST)",
          context: "Plano de ação — intervenção institucional multinível em saúde do trabalhador",
          dialogue: "Ficou claro que precisamos agir de verdade para estancar os afastamentos e adequar o PGR. Se a gente contratar uma aula semanal de mindfulness e oferecer um aplicativo de meditação para o time comercial, já resolvemos o problema do Burnout?",
          prompt: "Qual proposta de intervenção institucional reflete as melhores práticas da Psicologia Organizacional e do Trabalho?",
          options: [
            {
              text: "Ações de bem-estar como mindfulness podem ser complementares, mas sozinhas funcionam apenas como paliativo se a causa estrutural continuar intacta. Recomendo um plano multinível: prevenção primária na organização do trabalho (revisão realista de metas, fim do ranking vexatório, política de desconexão, formação de lideranças e espaços coletivos de discussão do trabalho à luz de Dejours); prevenção secundária (manejo de estresse e canal seguro contra assédio); e prevenção terciária (acolhimento e encaminhamento clínico ético para quem já adoeceu), com monitoramento contínuo no PGR.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Você aplicou o modelo clássico de prevenção multinível (primária, secundária e terciária), priorizando o redesenho das condições de trabalho (prevenção primária), incorporando espaços de deliberação coletiva (Dejours) e métricas contínuas."
            },
            {
              text: "Sim, o aplicativo de meditação somado a uma sexta-feira casual e uma palestra anual sobre saúde mental no Setembro Amarelo já atende muito bem às melhores práticas de prevenção ao Burnout.",
              quality: "ok",
              points: 1,
              feedback: "Ações pontuais e voltadas apenas ao indivíduo (prevenção secundária isolada) têm baixo impacto quando a gestão por medo, a sobrecarga e a ausência de autonomia permanecem inalteradas."
            },
            {
              text: "O mais eficiente é substituir gradualmente toda a equipe atual por profissionais recém-formados com mais energia e manter o mesmo modelo de metas e cobrança diária.",
              quality: "poor",
              points: 0,
              feedback: "Trocar pessoas mantendo um ambiente organizacional adoecedor apenas reproduz o ciclo de Burnout, eleva o turnover e viola o dever legal e ético de promover ambientes de trabalho seguros e saudáveis."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Organizacional e do Trabalho (POT), o Burnout e o assédio moral organizacional exigem olhar institucional: recusar a individualização culpabilizadora, analisar o fosso entre trabalho prescrito e real (Christophe Dejours), mapear riscos psicossociais com sigilo e rigor técnico em articulação com a NR-1 e priorizar intervenções primárias que transformem a organização do trabalho."
    }
  );
})();
