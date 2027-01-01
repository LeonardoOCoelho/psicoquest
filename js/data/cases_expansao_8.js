(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-neu-alzheimer",
      title: "Dona Nair: Memória, Diferencial e Cuidado Familiar",
      patientName: "Dona Nair, 76 anos (com a filha Cláudia)",
      patientEmoji: "🧩",
      approachId: "neuropsicologia",
      approachName: "Neuropsicologia",
      difficulty: "dificil",
      summary: "Dona Nair, aposentada com quatro anos de escolaridade formal, é trazida ao ambulatório de Neuropsicologia pela filha Cláudia devido a esquecimentos progressivos de fatos recentes há cerca de um ano. O atendimento exige avaliação funcional cuidadosa, investigação de diagnósticos diferenciais, interpretação ética de rastreios cognitivos, estratégias de compensação e acolhimento da cuidadora.",
      objective: "Diferenciar Comprometimento Cognitivo Leve de Transtorno Neurocognitivo Maior via análise de ABVDs e AIVDs, investigar pseudodemência depressiva e causas reversíveis, interpretar instrumentos considerando escolaridade e normas, planejar compensação cognitiva com dignidade e acolher a sobrecarga familiar.",
      turns: [
        {
          speaker: "Cláudia (filha) e Dona Nair",
          context: "Entrevista inicial — investigação funcional (ABVDs e AIVDs) e inclusão da paciente",
          dialogue: "Cláudia relata preocupada: 'Minha mãe repete a mesma pergunta cinco vezes no almoço, esqueceu o nome do remédio da pressão e na semana passada pagou duas vezes o mesmo boleto no banco.' Dona Nair franze a testa e rebate: 'Ela exagera demais! Eu ainda tomo meu banho sozinha, faço meu arroz com feijão todo dia e me visto sem ajuda de ninguém.'",
          prompt: "Como conduzir a anamnese inicial de forma ética e tecnicamente precisa na Neuropsicologia?",
          options: [
            {
              text: "Pedir que Dona Nair aguarde em silêncio enquanto Cláudia descreve todos os erros domésticos da semana, já que pacientes com queixa de memória tendem a minimizar seus déficits.",
              quality: "ok",
              points: 1,
              feedback: "Ouvir o informante é indispensável na avaliação de idosos devido à possível anosognosia, mas silenciar a paciente diante da filha compromete o vínculo, fere sua dignidade e impede observar sua comunicação espontânea."
            },
            {
              text: "Acolher a fala de Dona Nair dirigindo-se diretamente a ela com respeito e, com ambas, diferenciar sistematicamente a preservação das Atividades Básicas de Vida Diária (ABVDs, como banho e vestuário) de eventuais prejuízos em Atividades Instrumentais (AIVDs, como finanças, medicações e compras), investigando o impacto real na autonomia.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Incluir a idosa como sujeito ativo preserva a aliança, e mapear ABVDs versus AIVDs é o critério funcional central para diferenciar Comprometimento Cognitivo Leve (autonomia preservada com maior esforço/estratégias) de Transtorno Neurocognitivo Maior (interferência na independência cotidiana)."
            },
            {
              text: "Informar imediatamente à família que repetir perguntas e errar pagamentos aos 76 anos já confirma Doença de Alzheimer, dispensando maior investigação sobre a rotina diária.",
              quality: "poor",
              points: 0,
              feedback: "Fechar diagnóstico de Doença de Alzheimer apenas com relatos iniciais de esquecimento é um erro grave: exige avaliação clínica, funcional, neuropsicológica e exclusão de outras etiologias."
            }
          ]
        },
        {
          speaker: "Cláudia e Dona Nair",
          context: "Diagnóstico diferencial — pseudodemência depressiva e fatores potencialmente reversíveis",
          dialogue: "Ao aprofundar a linha do tempo, Cláudia conta que o esposo de Dona Nair faleceu há dez meses: 'Desde então ela chora escondido, quase não sente fome, passa a tarde deitada, começou a tomar um calmante que deram no pronto-socorro para dormir e faz mais de dois anos que não faz um exame de sangue.' Dona Nair suspira: 'Às vezes minha cabeça fica vazia e eu nem tenho vontade de tentar lembrar.'",
          prompt: "Qual conduta contempla corretamente o diagnóstico diferencial neuropsicológico neste momento?",
          options: [
            {
              text: "Descartar a influência do luto, do sono e dos exames clínicos porque falhas de memória episódica recente são exclusivas de processos neurodegenerativos como o Alzheimer.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto. Quadros depressivos graves (pseudodemência depressiva), sedativos/anticolinérgicos, privação de sono e causas metabólicas podem produzir prejuízos expressivos de atenção e memória que mimetizam ou agravam quadros demenciais."
            },
            {
              text: "Aplicar uma escala breve de depressão geriátrica e, se o resultado for positivo, encerrar a investigação neuropsicológica assumindo que todas as queixas cognitivas decorrem exclusivamente do luto.",
              quality: "ok",
              points: 1,
              feedback: "Avaliar sintomas depressivos é importante, porém depressão e declínio neurocognitivo frequentemente coexistem ou a depressão pode ser pródromo de demência; encerrar a investigação sem avaliação clínica e seguimento seria precipitado."
            },
            {
              text: "Investigar ativamente a hipótese de pseudodemência depressiva e causas potencialmente reversíveis (como deficiência de vitamina B12, alterações tireoidianas, distúrbios do sono e efeitos da polifarmácia/sedativos), articulando encaminhamento médico para exames laboratoriais e revisão medicamentosa enquanto se analisa o perfil cognitivo em detalhes.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O diagnóstico diferencial rigoroso na Neuropsicologia do envelhecimento exige rastrear fatores reversíveis e sintomas depressivos em trabalho interdisciplinar, além de observar se o déficit de memória melhora com pistas (mais típico de disfunção atencional/depressiva) ou revela prejuízo de consolidação."
            }
          ]
        },
        {
          speaker: "Cláudia (filha)",
          context: "Interpretação ética de instrumentos de rastreio — escolaridade, normas e limites dos escores",
          dialogue: "Cláudia retira da bolsa uma folha de uma consulta anterior: 'O médico do posto fez um teste rápido de 30 pontos e minha mãe tirou 21. Pesquisei na internet e vi que abaixo de 24 já é demência avançada! Esse número sozinho já confirma que o cérebro dela está muito comprometido?'",
          prompt: "Como interpretar e comunicar esse resultado com rigor psicométrico e ético?",
          options: [
            {
              text: "Explicar que um escore isolado em rastreio breve (como o MEEM) nunca estabelece diagnóstico nem define gravidade sozinho, pois os pontos de corte variam fortemente conforme a escolaridade — para 4 anos de estudo formal há normas brasileiras específicas — sendo indispensável integrar o desempenho qualitativo, a história pré-mórbida, a funcionalidade e uma bateria neuropsicológica adaptada.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A escolaridade exerce forte impacto sobre rastreios cognitivos como o MEEM e o MoCA no Brasil. Interpretar pontuações sem normas ajustadas ao nível educacional gera falsos positivos graves e fere a ética na avaliação neuropsicológica."
            },
            {
              text: "Confirmar que 21 pontos abaixo do corte universal de 24 indica demência moderada a grave, validando a pesquisa que Cláudia trouxe para manter transparência imediata.",
              quality: "poor",
              points: 0,
              feedback: "Aplicar um ponto de corte único (24/30) a uma idosa com baixa escolaridade ignora os estudos normativos brasileiros e causa sofrimento desnecessário com base em uma interpretação tecnicamente equivocada."
            },
            {
              text: "Dizer que testes de rastreio cognitivo não têm utilidade clínica em idosos e que apenas um exame de ressonância magnética consegue confirmar se há demência.",
              quality: "ok",
              points: 1,
              feedback: "Rastreios breves têm utilidade clínica importante quando usados com normas adequadas e como triagem inicial, e exames de neuroimagem são complementares — não substituem a avaliação clínica e neuropsicológica funcional."
            }
          ]
        },
        {
          speaker: "Dona Nair",
          context: "Reabilitação neuropsicológica — estratégias de compensação cognitiva e dignidade",
          dialogue: "Concluída a avaliação integrada (que apontou comprometimento amnéstico compatível com transtorno neurocognitivo em estágio inicial, em manejo conjunto com tratamento do humor), Dona Nair desabafa: 'A Cláudia tomou minha chave e meu caderno de receitas porque diz que vou me perder. Quando eu troco um nome ou esqueço um recado, ela me corrige alto na frente das visitas e eu me sinto uma criança incapaz.'",
          prompt: "Qual proposta de reabilitação neuropsicológica melhor equilibra funcionalidade, segurança e dignidade?",
          options: [
            {
              text: "Prescrever treinos intensivos diários de memorização de listas de palavras e jogos difíceis de celular para que Dona Nair recupere integralmente a memória perdida e volte ao nível anterior.",
              quality: "ok",
              points: 1,
              feedback: "Estimulação cognitiva agradável tem valor, mas prometer recuperação integral via treino abstrato em quadros neurodegenerativos é irrealista e costuma gerar frustração; a evidência favorece compensação ecológica e metas funcionais."
            },
            {
              text: "Orientar que Cláudia assuma todas as tarefas domésticas e decisões cotidianas imediatamente para eliminar riscos, corrigindo firmemente cada erro de memória para que Dona Nair tenha consciência do diagnóstico.",
              quality: "poor",
              points: 0,
              feedback: "Retirar precocemente atividades que a pessoa ainda consegue realizar acelera a perda funcional por desuso, enquanto correções constrangedoras geram vergonha, retraimento e sintomas comportamentais."
            },
            {
              text: "Construir um plano de compensação cognitiva ecológica que preserve a autonomia possível e a dignidade de Dona Nair: organizar auxílios externos (calendário de parede visível, quadro de rotina, porta-comprimidos por horário e caderno de receitas sinalizado), utilizar aprendizagem sem erro nas rotinas prioritárias e orientar a família a trocar correções humilhantes por pistas gentis e apoio discreto.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A reabilitação neuropsicológica em demências iniciais foca em funcionalidade, compensação ambiental, aprendizagem sem erro e preservação da identidade e autoestima do idoso."
            }
          ]
        },
        {
          speaker: "Cláudia (filha)",
          context: "Acolhimento da cuidadora — manejo da sobrecarga e rede de apoio",
          dialogue: "Em um momento reservado previamente pactuado, Cláudia começa a chorar: 'Eu amo minha mãe, mas estou no meu limite. Trabalho o dia inteiro, meus dois irmãos só aparecem no domingo para criticar, eu perco a paciência quando ela pergunta pela quinta vez que horas vamos sair e depois vou dormir me sentindo a pior filha do mundo.'",
          prompt: "Como acolher e intervir diante da sobrecarga da filha cuidadora?",
          options: [
            {
              text: "Reforçar que perder a paciência prejudica a memória de Dona Nair e pedir que Cláudia se esforce para controlar qualquer irritação sozinha, já que cuidar dos pais é um dever silencioso.",
              quality: "poor",
              points: 0,
              feedback: "Culpar a cuidadora intensifica o burnout, aumenta o risco de adoecimento físico e psíquico de Cláudia e prejudica indiretamente a qualidade do cuidado oferecido a Dona Nair."
            },
            {
              text: "Validar sem julgamento a exaustão e a culpa de Cláudia (sobrecarga do cuidador), psicoeducar sobre comunicação validante diante de repetições (responder com calma ou redirecionar suavemente sem confrontar), mapear divisão concreta de responsabilidades com os irmãos e incentivar participação em grupo de apoio a cuidadores e cuidado com sua própria saúde.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Cuidar de quem cuida é pilar indissociável da Neuropsicologia geriátrica: reduzir a sobrecarga, fortalecer a rede de apoio e ensinar manejo comunicacional melhora o bem-estar de toda a família."
            },
            {
              text: "Sugerir que Cláudia se afaste por um mês deixando Dona Nair integralmente com os irmãos sem orientações prévias, para que eles aprendam na prática o quanto o cuidado é difícil.",
              quality: "ok",
              points: 1,
              feedback: "Reconhecer a necessidade de descanso é válido, mas um afastamento abrupto sem transição estruturada pode gerar desorientação grave em Dona Nair e acirrar conflitos familiares em vez de construir corresponsabilidade."
            }
          ]
        }
      ],
      closingInsight: "Na Neuropsicologia do envelhecimento, o raciocínio clínico rigoroso integra funcionalidade (ABVDs e AIVDs), exclusão de pseudodemência depressiva e causas reversíveis, leitura ética de rastreios ajustada à escolaridade e intervenções ecológicas de compensação cognitiva — sempre preservando a dignidade da pessoa idosa e sustentando a saúde emocional da família cuidadora."
    },
    {
      id: "case-hos-pediatria",
      title: "Enzo, 5 Anos, e o Preparo para a Cirurgia",
      patientName: "Enzo, 5 anos (e mãe Patrícia)",
      patientEmoji: "🧸",
      approachId: "hospitalar",
      approachName: "Psicologia Hospitalar",
      difficulty: "facil",
      summary: "Enzo foi internado na enfermaria pediátrica para uma cirurgia eletiva de correção de hérnia inguinal na manhã seguinte. Agarrado ao pescoço da mãe, ele treme toda vez que vê alguém de jaleco branco, enquanto Patrícia chora escondido com medo da anestesia e sem saber o que contar ao filho.",
      objective: "Praticar acolhimento da díade mãe-criança no hospital, utilizar o Brinquedo Terapêutico Instrucional sem mentir sobre procedimentos, garantir o direito ao acompanhante segundo o ECA, articular manejo da dor com a enfermagem e conduzir elaboração lúdica no pós-operatório.",
      turns: [
        {
          speaker: "Patrícia (mãe) e Enzo",
          context: "Acolhimento inicial na pediatria — abordagem à díade criança-cuidadora",
          dialogue: "Assim que você entra no quarto, Enzo esconde o rosto no ombro da mãe. Patrícia sussurra com os olhos marejados: 'Psicóloga, eu falei para ele que viemos dormir num hotel diferente e que o doutor vai dar só um xaropinho mágico para ele não ficar assustado. Mas ele não para de tremer quando alguém entra de jaleco.'",
          prompt: "Qual é o melhor manejo inicial da Psicologia Hospitalar diante da criança e da mãe ansiosa?",
          options: [
            {
              text: "Aproximar-se com calma na altura do olhar de Enzo respeitando seu ritmo, acolher o medo de Patrícia sem repreendê-la e explicar com delicadeza que crianças percebem a tensão ao redor, razão pela qual informações verdadeiras, simples e lúdicas reduzem a fantasia assustadora e preservam a confiança dela com o filho.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na pediatria hospitalar, cuida-se da díade: acolher a ansiedade materna sem julgamento e orientar comunicação honesta e adequada à idade evita a quebra de confiança que ocorre quando a criança descobre que foi enganada."
            },
            {
              text: "Acolher a angústia de Patrícia, mas manter a história do 'hotel diferente' até a hora da cirurgia para evitar que Enzo comece a chorar na enfermaria ainda hoje.",
              quality: "ok",
              points: 1,
              feedback: "Embora a intenção seja evitar choro imediato, sustentar uma mentira aumenta muito a angústia e o sentimento de traição quando a criança se depara com o centro cirúrgico e os procedimentos reais."
            },
            {
              text: "Corrigir Patrícia na frente do filho por ter inventado uma história e contar diretamente a Enzo que amanhã ele tomará injeção, anestesia e levará pontos porque precisa encarar a realidade.",
              quality: "poor",
              points: 0,
              feedback: "Desautorizar a mãe diante da criança enfraquece sua figura de segurança, e despejar detalhes invasivos sem preparo lúdico intensifica o pavor pré-operatório."
            }
          ]
        },
        {
          speaker: "Enzo, 5 anos",
          context: "Preparo pré-operatório — Brinquedo Terapêutico Instrucional (BTI)",
          dialogue: "Depois de alguns minutos de aproximação gentil, Enzo observa curioso a caixa lúdica que você trouxe e pergunta baixinho: 'O doutor vai cortar minha barriga toda enquanto eu estou acordado? Vai doer muito?'",
          prompt: "Como aplicar o Brinquedo Terapêutico Instrucional para preparar Enzo sem mentir?",
          options: [
            {
              text: "Prometer a Enzo que não vai doer nada em nenhum momento da internação e colocar um desenho animado no celular para distraí-lo e fazê-lo esquecer da cirurgia.",
              quality: "poor",
              points: 0,
              feedback: "Prometer ausência total de dor é irrealista (pode haver picada ou incômodo pós-operatório) e quebra a credibilidade da equipe; apenas distrair sem simbolizar mantém as fantasias catastróficas intactas."
            },
            {
              text: "Convidar Enzo a brincar com um boneco e materiais lúdicos (máscara de anestesia, touca, pulseira e estetoscópio), dramatizando em linguagem concreta que ele respirará um 'cheirinho de dormir' especial para não sentir dor durante o conserto da barriguinha, que depois acordará podendo sentir uma dorzinha que a equipe sabe cuidar com remédio e que a mamãe estará por perto.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O Brinquedo Terapêutico Instrucional permite à criança pré-escolar compreender concretamente o passo a passo do procedimento, desfazer fantasias de mutilação, ganhar senso de previsibilidade e lidar melhor com o desconforto real."
            },
            {
              text: "Entregar um folheto escrito sobre anestesia pediátrica para Patrícia ler em voz alta para Enzo, evitando mostrar máscara ou boneco hospitalar para não aumentar a apreensão.",
              quality: "ok",
              points: 1,
              feedback: "Informar a mãe é útil, mas aos 5 anos a criança elabora experiências pelo brincar concreto e simbólico, não por textos expositivos; evitar objetos hospitalares impede a dessensibilização segura."
            }
          ]
        },
        {
          speaker: "Patrícia (mãe)",
          context: "Garantia de direitos (ECA) e separação cuidadosa no centro cirúrgico",
          dialogue: "No corredor, uma profissional apressada comenta que a enfermaria está lotada e sugere que Patrícia saia discretamente na hora em que buscarem Enzo para o centro cirúrgico 'para evitar escândalo'. Patrícia fica aflita: 'Eu tenho direito de ficar aqui o tempo todo com ele? E se ele acordar achando que eu sumi?'",
          prompt: "Qual posicionamento protege os direitos da criança e da família no ambiente hospitalar?",
          options: [
            {
              text: "Sugerir que Patrícia aceite sair escondida para não contrariar a rotina do setor, prometendo que você explicará para Enzo depois da cirurgia que a mãe precisou ir ao banheiro.",
              quality: "ok",
              points: 1,
              feedback: "Sair escondida acentua a ansiedade de separação e o medo de abandono na criança hospitalizada; a Psicologia Hospitalar atua justamente para mediar fluxos mais humanizados."
            },
            {
              text: "Informar que o acompanhamento em tempo integral só é garantido por lei para bebês menores de dois anos e que crianças de cinco anos já devem permanecer sozinhas na enfermaria.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto. O art. 12 do Estatuto da Criança e do Adolescente (ECA — Lei 8.069/1990) assegura a permanência em tempo integral de um dos pais ou responsável durante toda a internação de crianças e adolescentes."
            },
            {
              text: "Garantir e informar a Patrícia o direito legal previsto no ECA (Lei 8.069/1990, art. 12) à permanência integral de acompanhante durante toda a internação, articular com a equipe a presença dela até o momento viável no centro cirúrgico (como na indução anestésica, conforme rotina) e combinar uma despedida verdadeira e previsível — nunca escondida — dizendo exatamente onde ela estará ao acordar.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Defender a presença do acompanhante conforme o ECA e estruturar despedidas claras e previsíveis reduz drasticamente o estresse traumático da hospitalização infantil."
            }
          ]
        },
        {
          speaker: "Equipe de enfermagem e Enzo",
          context: "Manejo interdisciplinar da dor e ansiedade durante procedimento invasivo",
          dialogue: "Na hora da punção venosa no braço, Enzo chora alto e puxa a mão. A técnica de enfermagem suspira pressionada pelo plantão: 'Se você não ficar quietinho, Enzo, vou chamar mais gente para te segurar e vai doer mais! Menino grande de cinco anos não chora por uma picadinha.'",
          prompt: "Como intervir de forma colaborativa com a enfermagem para manejar a dor e a ansiedade de Enzo?",
          options: [
            {
              text: "Mediar com respeito à equipe de enfermagem e propor estratégias não farmacológicas de manejo: validar o choro sem envergonhar Enzo, posicionar o menino no colo da mãe com segurança, oferecer uma pequena escolha (qual braço tentar ou segurar o boneco), guiar respiração lúdica ('soprar bolhas de sabão imaginárias') durante a punção e registrar em prontuário os recursos que ajudaram.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A atuação interdisciplinar acolhe a sobrecarga da enfermagem sem confronto, substitui ameaças e invalidação emocional ('menino grande não chora') por técnicas baseadas em evidências de controle da dor e distração ativa."
            },
            {
              text: "Reforçar que meninos corajosos não choram e pedir que Patrícia saia do quarto para que a equipe contenha Enzo rapidamente e conclua a punção sem atraso.",
              quality: "poor",
              points: 0,
              feedback: "Afastar a mãe, invalidar a dor e usar contenção punitiva ou ameaças potencializa o trauma procedimental e dificulta futuras adesões a cuidados de saúde."
            },
            {
              text: "Solicitar à equipe que cancele a punção venosa e adie a cirurgia indefinidamente para que Enzo não experimente nenhum desconforto ou choro no hospital.",
              quality: "ok",
              points: 1,
              feedback: "Evitar procedimentos clinicamente necessários não protege a criança; o papel da Psicologia Hospitalar é ajudar a criança a atravessar o procedimento necessário com menos dor, medo e desamparo."
            }
          ]
        },
        {
          speaker: "Enzo e Patrícia",
          context: "Pós-operatório — acompanhamento lúdico e preparo para a alta",
          dialogue: "No pós-operatório, já acordado e estável no leito, Enzo coloca o boneco deitado sobre o travesseiro, encosta a seringa de brinquedo no bracinho dele e repete várias vezes: 'Fica calmo, boneco, já vai acabar, a mamãe voltou!' Patrícia olha apreensiva: 'Psicóloga, será que ele ficou traumatizado por ficar repetindo a cena do hospital?'",
          prompt: "Como conduzir o acompanhamento pós-operatório lúdico e orientar a mãe para a alta?",
          options: [
            {
              text: "Sugerir que Patrícia guarde os brinquedos médicos imediatamente e troque de assunto sempre que Enzo falar da cirurgia, ajudando-o a esquecer a internação o mais rápido possível.",
              quality: "ok",
              points: 1,
              feedback: "Silenciar ou bloquear a brincadeira impede a criança de simbolizar o vivido; repetir a experiência no brincar costuma ser um mecanismo natural de elaboração, não algo a ser reprimido."
            },
            {
              text: "Tranquilizar Patrícia explicando que essa repetição lúdica (Brinquedo Terapêutico Dramático/Catártico) é uma forma saudável de Enzo elaborar o medo, passando de uma posição passiva para ativa; acompanhar o brincar valorizando a coragem dele, checar sinais de dor e orientar para a alta sobre eventuais regressões breves (como querer dormir perto dos pais) e retomada gradual da rotina.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! O brincar dramático no pós-operatório favorece a descarga emocional e a integração da experiência hospitalar, enquanto a psicoeducação para a alta prepara a família para a recuperação em casa."
            },
            {
              text: "Alertar que repetir cenas de procedimentos no brincar caracteriza Transtorno de Estresse Pós-Traumático instalado, exigindo avaliação psiquiátrica imediata antes da alta.",
              quality: "poor",
              points: 0,
              feedback: "Patologizar uma brincadeira elaborativa logo no pós-operatório imediato ignora o desenvolvimento infantil e gera alarme injustificado na família."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia Hospitalar pediátrica, cuidar da criança significa cuidar de toda a rede afetiva e institucional: comunicação verdadeira aliada ao Brinquedo Terapêutico Instrucional e Dramático, garantia efetiva do direito ao acompanhante pelo ECA e manejo interdisciplinar humanizado da dor transformam a internação de ameaça desorganizadora em experiência elaborável."
    },
    {
      id: "case-esc-inclusao",
      title: "Artur, o PEI e a Escola Inclusiva",
      patientName: "Artur, 8 anos (equipe escolar e pais)",
      patientEmoji: "🏫",
      approachId: "escolar",
      approachName: "Escolar & Educação",
      difficulty: "medio",
      summary: "Artur, estudante de 8 anos com Transtorno do Espectro Autista (TEA) e sensibilidade auditiva, acaba de se matricular no 3º ano de uma escola regular. Diante da insegurança da professora regente, de dúvidas da gestão sobre laudos e AEE e de barreiras no convívio escolar, você atua como psicólogo(a) escolar para construir uma inclusão efetiva.",
      objective: "Assegurar o direito à inclusão pela LBI (Lei 13.146/2015) sem condicionar o apoio pedagógico a laudo médico, diferenciar integração de inclusão e situar o AEE, construir colaborativamente o PEI e o DUA, enfrentar barreiras atitudinais e fortalecer a parceria escola-família.",
      turns: [
        {
          speaker: "Professora Carla (3º ano)",
          context: "Acolhimento docente e marco legal — LBI (Lei 13.146/2015) e desvinculação do laudo médico",
          dialogue: "Na sala dos professores, Carla desabafa tensa: 'Não tenho nada contra o Artur, mas tenho 27 alunos e nunca fiz especialização em autismo. Além disso, a família ainda está atualizando o laudo neurológico deste ano. Sem laudo atualizado na pasta, a escola não deveria esperar antes de adaptar qualquer atividade ou orientar uma escola especial?'",
          prompt: "Como responder à professora unindo acolhimento institucional e fundamento legal da educação inclusiva?",
          options: [
            {
              text: "Concordar que sem laudo médico atualizado a escola está legalmente impedida de adaptar atividades e sugerir à direção que recomende à família uma instituição exclusivamente especial até sair o novo parecer.",
              quality: "poor",
              points: 0,
              feedback: "Recusar matrícula ou condicionar adaptações pedagógicas à apresentação de laudo médico viola a Lei Brasileira de Inclusão (Lei 13.146/2015) e as diretrizes do MEC/SECADI (Nota Técnica nº 04/2014)."
            },
            {
              text: "Citar os artigos sancionadores da LBI e advertir Carla de que sua fala pode gerar processo administrativo, encerrando a conversa sem explorar suas dificuldades práticas em sala.",
              quality: "ok",
              points: 1,
              feedback: "O fundamento legal está correto, mas adotar postura punitiva e fiscalizatória distancia o docente da Psicologia Escolar e reforça resistências em vez de construir apoio real."
            },
            {
              text: "Acolher a insegurança e a sobrecarga de Carla sem culpabilizá-la, esclarecer que a LBI (Lei 13.146/2015) garante o direito de Artur à escola regular com apoios e que o planejamento pedagógico inclusivo não exige laudo médico prévio (conforme Nota Técnica nº 04/2014 do MEC), propondo observar a turma juntos para planejar estratégias viáveis.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Psicologia Escolar crítica acolhe o mal-estar docente, sustenta com clareza o direito à educação inclusiva desvinculado de medicalização/laudo obrigatório e se coloca como parceira na transformação das práticas."
            }
          ]
        },
        {
          speaker: "Coordenadora Pedagógica Helena",
          context: "Integração versus inclusão e papel complementar do AEE",
          dialogue: "Em reunião de gestão, Helena sugere: 'Para aliviar a Carla, pensei em deixar o Artur colorindo desenhos no fundo da sala nas aulas de português e matemática, e tirar ele da turma durante metade do turno para a professora do AEE alfabetizá-lo separadamente na Sala de Recursos. Assim estamos fazendo inclusão, certo?'",
          prompt: "Como esclarecer a diferença entre integração e inclusão e o papel do Atendimento Educacional Especializado (AEE)?",
          options: [
            {
              text: "Diferenciar com clareza integração (presença física na escola enquanto o aluno fica à margem ou precisa se moldar sozinho) de inclusão (eliminação de barreiras pedagógicas e ambientais para participação efetiva na sala comum), destacando que o AEE acontece no contraturno com função complementar ou suplementar — elaborando recursos e estratégias de acessibilidade — sem jamais substituir o ensino regular.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Deixar o aluno isolado no fundo da sala ou retirá-lo da turma regular para ser ensinado na Sala de Recursos reproduz exclusão intramuros; o AEE complementa e articula-se com a sala comum no contraturno."
            },
            {
              text: "Aprovar a proposta de Helena, pois manter Artur na Sala de Recursos durante português e matemática evita que ele atrapalhe o ritmo da turma e cumpre o papel substitutivo do AEE.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto. A Política Nacional de Educação Especial na Perspectiva da Educação Inclusiva determina que o AEE não tem caráter substitutivo da escolarização comum."
            },
            {
              text: "Dizer que o AEE é desnecessário para alunos com TEA matriculados no ensino regular e orientar que Artur não frequente a Sala de Recursos no contraturno.",
              quality: "ok",
              points: 1,
              feedback: "Embora o foco seja a inclusão na sala comum, dispensar o AEE priva Artur e os docentes de um suporte pedagógico especializado valioso para construir acessibilidade e autonomia."
            }
          ]
        },
        {
          speaker: "Professora Carla e Professora do AEE",
          context: "Construção colaborativa do PEI e Desenho Universal para Aprendizagem (DUA)",
          dialogue: "Após observação conjunta, vocês percebem que Artur tem excelente raciocínio visual e interesse por mapas e geometria, mas desorganiza-se com instruções orais extensas, ruído intenso nas transições e provas longas só com texto corrido. Carla pergunta: 'Como eu adapto o ensino sem criar um currículo infantilizado e totalmente separado para ele?'",
          prompt: "Qual estratégia aplica corretamente o Plano Educacional Individualizado (PEI) e o Desenho Universal para Aprendizagem (DUA)?",
          options: [
            {
              text: "Elaborar sozinho na sala de psicologia um PEI centrado nos déficits comportamentais de Artur e entregar pronto para Carla cumprir, mantendo exatamente a mesma prova extensa para preservar igualdade formal.",
              quality: "ok",
              points: 1,
              feedback: "O PEI deve ser construído colaborativamente pela equipe pedagógica (com família e, quando possível, o estudante) e focado em potencialidades e acessibilidade; igualdade formal sem equidade mantém barreiras."
            },
            {
              text: "Construir coletivamente o PEI articulado ao Desenho Universal para Aprendizagem (DUA): apoiar-se nos interesses visuais de Artur para diversificar meios de representação, engajamento e expressão — como rotina visual no quadro, comandos segmentados, uso opcional de abafador em momentos ruidosos e avaliações com apoio gráfico ou respostas objetivas — garantindo objetivos ricos de 3º ano que beneficiam toda a turma.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O DUA amplia a acessibilidade curricular para todos os estudantes, enquanto o PEI personaliza metas e apoios específicos a partir das potencialidades de Artur, sem empobrecer nem infantilizar o currículo."
            },
            {
              text: "Substituir os conteúdos do 3º ano por atividades repetitivas de educação infantil (como cobrir pontilhados) para que Artur permaneça calmo e não sobrecarregue o planejamento das aulas.",
              quality: "poor",
              points: 0,
              feedback: "Infantilizar o currículo subestima o potencial cognitivo de Artur, nega-lhe o direito à aprendizagem significativa e reforça o capacitismo escolar."
            }
          ]
        },
        {
          speaker: "Conselho de Classe",
          context: "Barreiras atitudinais e convivência escolar anticapacitista",
          dialogue: "No conselho de classe, surge um relato preocupante: alguns colegas evitam incluir Artur nos trabalhos em grupo e o inspetor de pátio prefere deixá-lo sentado sozinho numa mesa perto da secretaria durante o recreio 'para ninguém mexer com o menino especial e evitar qualquer confusão'.",
          prompt: "Como a Psicologia Escolar deve atuar diante dessas barreiras atitudinais na instituição?",
          options: [
            {
              text: "Convidar Artur a passar todos os recreios dentro da sala da psicologia para ficar protegido do barulho do pátio e evitar frustrações com os colegas.",
              quality: "ok",
              points: 1,
              feedback: "Oferecer um espaço calmo eventual quando o aluno precisar se autorregular é positivo, mas retirá-lo sistematicamente do recreio perpetua o isolamento em vez de transformar a cultura do pátio."
            },
            {
              text: "Concluir que o isolamento no recreio decorre apenas das características do autismo de Artur e manter a mesa próxima à secretaria como medida permanente de segurança.",
              quality: "poor",
              points: 0,
              feedback: "Naturalizar a segregação atribuindo-a inteiramente ao diagnóstico individualiza um problema institucional e ignora o papel das barreiras atitudinais previstas na LBI."
            },
            {
              text: "Sinalizar essas práticas como barreiras atitudinais (exclusão disfarçada de proteção) e propor ações institucionais: formação continuada com docentes e inspetores sobre anticapacitismo, mediação de brincadeiras cooperativas e oferta de um canto sensorial de descompressão de uso livre no pátio, além de atividades em sala que favoreçam o pertencimento e a amizade entre pares.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Enfrentar barreiras atitudinais envolve toda a comunidade escolar — inclusive funcionários de apoio e colegas — promovendo convivência respeitosa e pertencimento real."
            }
          ]
        },
        {
          speaker: "Renata e Fábio (pais de Artur)",
          context: "Parceria escola-família e diálogo intersetorial",
          dialogue: "Na reunião de acompanhamento, Renata chega tensa segurando uma pasta grossa de relatórios: 'Na escola antiga só chamavam a gente quando acontecia uma crise, como se a culpa fosse nossa ou do Artur. Temos medo de que aqui também ninguém escute o que já sabemos que funciona com ele.'",
          prompt: "Como conduzir a reunião para consolidar uma parceria escola-família ética e horizontal?",
          options: [
            {
              text: "Acolher o desgaste prévio da família, iniciar destacando os avanços concretos e potencialidades de Artur na escola, incluir Renata e Fábio na construção e revisão periódica do PEI valorizando seu saber cotidiano e pactuar um canal de comunicação contínuo — articulando, com autorização dos pais, diálogo com a rede externa sem transferir à clínica a responsabilidade pedagógica.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Uma aliança escola-família horizontal rompe o ciclo de culpabilização mútua, reconhece os pais como parceiros essenciais e alinha objetivos educacionais claros para o desenvolvimento de Artur."
            },
            {
              text: "Apresentar o PEI já finalizado apenas para assinatura de ciência, explicando que as escolhas pedagógicas pertencem exclusivamente à escola e não devem ser modificadas por sugestões familiares.",
              quality: "ok",
              points: 1,
              feedback: "Embora a escola tenha autonomia pedagógica, excluir a família da construção do PEI desperdiça informações valiosas sobre o estudante e fragiliza a confiança mútua."
            },
            {
              text: "Cobrar que os pais aumentem a carga horária de terapias clínicas e ajustem a medicação de Artur antes de solicitar novas adaptações à escola.",
              quality: "poor",
              points: 0,
              feedback: "Terceirizar para a área médica ou clínica o dever educacional da escola caracteriza patologização e desresponsabilização institucional."
            }
          ]
        }
      ],
      closingInsight: "A Psicologia Escolar na perspectiva inclusiva desloca o foco do 'déficit do aluno' para a remoção de barreiras pedagógicas, comunicacionais e atitudinais: fundamenta-se na LBI sem condicionar cuidado a laudos, articula PEI, DUA e AEE complementar no contraturno e fortalece uma aliança horizontal entre docentes, funcionários, pares e família."
    },
    {
      id: "case-ava-terapeutica",
      title: "Carolina e a Avaliação Terapêutica Colaborativa",
      patientName: "Carolina, 31 anos",
      patientEmoji: "🔍",
      approachId: "avaliacao",
      approachName: "Avaliação Psicológica",
      difficulty: "medio",
      summary: "Carolina, arquiteta reconhecida pela competência técnica, procura voluntariamente uma avaliação psicológica por sentir autocrítica implacável e bloqueios paralisantes diante de projetos importantes. Você conduz o processo segundo a Avaliação Terapêutica colaborativa de Stephen Finn, aliando rigor psicométrico, controle de vieses e devolutiva humanizada.",
      objective: "Formular perguntas de avaliação em parceria com a cliente, neutralizar vieses como Efeito Halo e Efeito Barnum na interpretação multimétodo, conduzir a sessão de intervenção avaliativa, estruturar devolutiva graduada por níveis de acessibilidade emocional e elaborar síntese escrita compreensível.",
      turns: [
        {
          speaker: "Carolina",
          context: "Sessão inicial — contrato colaborativo e formulação de Perguntas de Avaliação (Stephen Finn)",
          dialogue: "Carolina abre um caderno impecavelmente organizado e comenta: 'Sempre achei que avaliação psicológica fosse fazer vários testes calada para no fim alguém me entregar um rótulo dizendo o que há de errado comigo. Mas o que eu queria de verdade era entender por que eu travo e me critico tanto justo quando um projeto importante está indo bem.'",
          prompt: "Como estruturar o início do processo na perspectiva da Avaliação Terapêutica de Stephen Finn?",
          options: [
            {
              text: "Tranquilizar Carolina dizendo que não haverá julgamento, mas explicar que você definirá todos os objetivos e testes sem compartilhá-los previamente para não contaminar os resultados.",
              quality: "ok",
              points: 1,
              feedback: "Esse formato descreve a avaliação tradicional de coleta unilateral de informações; na Avaliação Terapêutica de Finn, a transparência e a colaboração desde o primeiro encontro são elementos centrais de engajamento e mudança."
            },
            {
              text: "Confirmar que o objetivo principal de toda avaliação psicológica é fechar rapidamente um código diagnóstico psiquiátrico que explique os bloqueios profissionais, dispensando perguntas pessoais da avalianda.",
              quality: "poor",
              points: 0,
              feedback: "Reduzir a avaliação psicológica a uma busca mecânica por rótulos ignora a singularidade do sujeito, a demanda real de autoconhecimento e o potencial terapêutico do processo avaliativo."
            },
            {
              text: "Apresentar a Avaliação Terapêutica como uma investigação colaborativa e convidar Carolina a formular juntas suas próprias 'Perguntas de Avaliação' — como 'O que ativa minha autocrítica paralisante diante de projetos importantes?' — explicando que essas perguntas nortearão a escolha de entrevistas e instrumentos validados e serão respondidas em parceria ao final.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A co-construção das Perguntas de Avaliação é o primeiro passo estruturante do modelo de Stephen Finn: reduz a ansiedade defensiva, ativa a curiosidade da cliente sobre si mesma e ancora toda a bateria na sua vivência concreta."
            }
          ]
        },
        {
          speaker: "Reflexão técnica durante a análise dos dados",
          context: "Análise multimétodo — vigilância contra Efeito Halo e Efeito Barnum",
          dialogue: "Após entrevistas, um inventário de personalidade com parecer favorável no SATEPSI e uma técnica expressiva, você percebe dois riscos no seu rascunho de interpretação: impressionado(a) pela eloquência e sucesso aparente de Carolina, quase minimizou indicadores consistentes de angústia e rigidez perfeccionista como 'mero capricho profissional'; além disso, anotou a frase genérica 'Você possui grande potencial, mas às vezes duvida de si mesma'.",
          prompt: "Qual postura metodológica garante rigor técnico e controle de vieses avaliativos?",
          options: [
            {
              text: "Reconhecer e corrigir ativamente o Efeito Halo (não deixar a boa articulação e o prestígio profissional mascararem indicadores reais de sofrimento) e o Efeito Barnum/Forer (eliminar descrições vagas que serviriam para qualquer pessoa), realizando integração multimétodo ancorada em normas válidas, convergências e divergências entre entrevistas e instrumentos.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! O controle consciente de vieses cognitivos do avaliador (Efeito Halo, viés de confirmação e Efeito Barnum) e a triangulação multimétodo são pilares da qualidade técnica e ética da Avaliação Psicológica (Resolução CFP nº 31/2022)."
            },
            {
              text: "Manter a frase genérica porque formulações amplas costumam soar agradáveis na devolutiva e relativizar os indicadores de rigidez do teste expressivo já que Carolina parece segura durante a entrevista.",
              quality: "ok",
              points: 1,
              feedback: "Usar afirmações genéricas (Efeito Barnum) cria falsa sensação de precisão sem oferecer compreensão útil, e ignorar discrepâncias entre entrevista e instrumentos desperdiça dados clínicos essenciais."
            },
            {
              text: "Basear toda a conclusão exclusivamente nos escores numéricos do inventário de autorrelato, descartando observações comportamentais e dados da entrevista para garantir objetividade absoluta.",
              quality: "poor",
              points: 0,
              feedback: "Nenhum teste isolado captura a complexidade psicológica; a Avaliação Psicológica ética exige integração de múltiplas fontes e contextualização clínica dos escores."
            }
          ]
        },
        {
          speaker: "Carolina",
          context: "Sessão de Intervenção Avaliativa — exploração experiencial em parceria",
          dialogue: "Os dados multimétodo convergem para um padrão claro: diante de tarefas abertas sem um gabarito exato, Carolina antecipa reprovação, cobra genialidade imediata e trava. Na Sessão de Intervenção Avaliativa, você propõe um exercício breve com estímulos abertos relacionado a esse achado, e ela congela respirando curto: 'Viu? Deu branco na hora! Se eu não der a resposta perfeita de primeira, sinto que vou ser desmascarada como uma fraude.'",
          prompt: "Como conduzir esse momento dentro da Sessão de Intervenção Avaliativa?",
          options: [
            {
              text: "Interromper a atividade em silêncio, anotar na prancheta 'alta rigidez e baixa tolerância à frustração' e dizer que discutirá essa falha apenas na entrega do laudo final.",
              quality: "poor",
              points: 0,
              feedback: "Tratar a cliente como objeto passivo de observação durante um momento vulnerável confirma seu medo de julgamento e anula o propósito transformador da Sessão de Intervenção Avaliativa."
            },
            {
              text: "Explorar o fenômeno ao vivo com empatia e curiosidade conjunta: nomear o gatilho da ambiguidade que apareceu ali e nos testes, convidar Carolina a experimentar na hora uma resposta alternativa segura (como gerar três ideias deliberadamente 'imperfeitas' sem se censurar) e refletir juntas sobre o que mudou na ansiedade quando o critério de perfeição foi flexibilizado.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Sessão de Intervenção Avaliativa de Finn traz o padrão revelado nos testes para a sala de modo seguro, permitindo à cliente vivenciar na prática novas compreensões e estratégias antes mesmo da devolutiva formal."
            },
            {
              text: "Fazer uma exposição teórica detalhada sobre perfeccionismo desadaptativo e síndrome do impostor, sem investigar a experiência emocional imediata nem testar estratégias durante a sessão.",
              quality: "ok",
              points: 1,
              feedback: "Psicoeducação tem seu valor, mas manter a interação apenas no plano intelectual perde a potência experiencial que diferencia a Sessão de Intervenção Avaliativa de uma aula."
            }
          ]
        },
        {
          speaker: "Carolina",
          context: "Sessão de Discussão e Resumo — devolutiva graduada por níveis de acessibilidade emocional",
          dialogue: "Na sessão de devolutiva, você tem três blocos de achados: (1) Carolina reconhece facilmente seu alto senso de responsabilidade e autocrítica; (2) os dados mostram que o bloqueio funciona como tentativa de proteção contra vergonha e erro; e (3) há um forte anseio por acolhimento e cuidado que ela costuma rejeitar com desconforto ('detesto precisar de alguém').",
          prompt: "Qual organização de devolutiva segue o modelo graduado de Stephen Finn?",
          options: [
            {
              text: "Começar pelo achado mais difícil — confrontando Carolina logo de início sobre sua necessidade reprimida de dependência afetiva — e exibir todos os gráficos estatísticos brutos de uma só vez.",
              quality: "poor",
              points: 0,
              feedback: "Iniciar por informações altamente discrepantes da autoimagem (Nível 3) ativa defesas intensas, provoca fechamento emocional e pode comprometer toda a assimilação dos resultados."
            },
            {
              text: "Apresentar apenas os pontos que ela já sabe sobre sua dedicação e omitir totalmente tanto a função protetiva do bloqueio quanto a necessidade de apoio, para evitar qualquer desconforto emocional.",
              quality: "ok",
              points: 1,
              feedback: "Restringir a devolutiva somente ao que já é óbvio (Nível 1) mantém o conforto imediato, mas empobrece a avaliação e não responde plenamente às perguntas que motivaram Carolina a buscar ajuda."
            },
            {
              text: "Graduar a conversa em parceria pelos níveis de acessibilidade emocional: iniciar pelos achados de Nível 1 (congruentes com sua autopercepção e recursos), avançar para os de Nível 2 (ressignificando a autocrítica e o bloqueio como armadura protetiva) e introduzir com delicadeza e curiosidade os aspectos de Nível 3 (a busca por apoio por trás da autossuficiência), verificando sempre como cada hipótese ressoa para ela.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A organização em Níveis 1, 2 e 3 de Finn cria uma ponte segura entre o conhecido e o novo, favorecendo insight genuíno, autocompaixão e apropriação dos resultados pela cliente."
            }
          ]
        },
        {
          speaker: "Carolina",
          context: "Síntese escrita humanizada e encerramento ético",
          dialogue: "Ao final da sessão de discussão, Carolina respira aliviada: 'Faz muito sentido enxergar esse bloqueio como uma armadura antiga e não como defeito de caráter. Você consegue me entregar um registro por escrito para eu reler com calma e compartilhar com a psicoterapeuta que vou procurar?'",
          prompt: "Como elaborar a devolutiva escrita aliando rigor ético e acessibilidade?",
          options: [
            {
              text: "Entregar apenas cópias das folhas de resposta e tabelas com percentis brutos dos testes, orientando que a futura psicoterapeuta interprete os números para Carolina.",
              quality: "ok",
              points: 1,
              feedback: "Entregar escores brutos sem contextualização não cumpre adequadamente a função comunicativa da devolutiva e pode gerar interpretações distorcidas, além de contrariar boas práticas na produção de documentos psicológicos."
            },
            {
              text: "Escrever uma síntese/carta de devolutiva humanizada em linguagem clara e não estigmatizante — respondendo diretamente às Perguntas de Avaliação de Carolina, integrando potencialidades, padrões compreendidos e recomendações para a psicoterapia — e, quando houver emissão de documento psicológico formal (como laudo ou relatório), seguir rigorosamente a Resolução CFP nº 06/2019.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Na Avaliação Terapêutica, a carta/síntese escrita em linguagem acessível consolida os ganhos emocionais do processo e serve como ponte valiosa para a psicoterapia, mantendo pleno alinhamento às normas do CFP."
            },
            {
              text: "Redigir um texto técnico denso repleto de termos psicopatológicos e siglas psicométricas sem tradução, pois simplificar a linguagem retiraria a credibilidade científica do trabalho.",
              quality: "poor",
              points: 0,
              feedback: "A Resolução CFP nº 06/2019 orienta clareza, precisão e adequação da linguagem ao destinatário; jargão hermético afasta o avaliando de sua própria história e fere o propósito ético da devolutiva."
            }
          ]
        }
      ],
      closingInsight: "A Avaliação Terapêutica de Stephen Finn demonstra que rigor técnico e humanização caminham juntos: ao formular perguntas com a cliente, neutralizar vieses como Efeito Halo e Efeito Barnum, explorar padrões ao vivo na intervenção avaliativa e graduar a devolutiva oral e escrita em linguagem compreensível, a avaliação torna-se um instrumento de autoconhecimento e transformação."
    },
    {
      id: "case-des-infancia",
      title: "Miguel aos 3 Anos: Apego, Brincar e Sinais de Alerta",
      patientName: "Miguel, 3 anos (pais Bruno e Marina)",
      patientEmoji: "🧸",
      approachId: "desenvolvimento",
      approachName: "Desenvolvimento",
      difficulty: "facil",
      summary: "Bruno e Marina procuram acompanhamento em Psicologia do Desenvolvimento preocupados com Miguel, de 3 anos e 2 meses, que usa poucas palavras isoladas, chora intensamente em pequenas separações e passa cerca de quatro horas diárias assistindo a vídeos no tablet. O trabalho envolve escuta acolhedora sem rotulação precipitada, análise dos marcos do desenvolvimento, Teoria do Apego e valorização do brincar compartilhado.",
      objective: "Conduzir observação lúdica sem rotulação precipitada nem minimização, ler marcos do desenvolvimento e sinais de alerta para encaminhamento interdisciplinar precoce, aplicar conceitos de base segura (Bowlby/Ainsworth), fortalecer o brincar simbólico reduzindo excesso de telas e orientar pais com rotina e reforço afetivo.",
      turns: [
        {
          speaker: "Marina e Bruno (pais de Miguel)",
          context: "Acolhimento inicial e observação lúdica — cuidado sem rotulação precipitada",
          dialogue: "Enquanto Miguel alinha carrinhos no tapete sem olhar quando chamado, Marina desabafa aflita: 'Minha cunhada disse que com três anos ele já tinha que falar frases inteiras e que isso só pode ser autismo. Já o antigo pediatra falou que menino demora mesmo e que até os cinco anos ele desembesta a falar. A gente não sabe o que fazer.'",
          prompt: "Como acolher os pais e conduzir o olhar inicial na Psicologia do Desenvolvimento?",
          options: [
            {
              text: "Acolher a preocupação legítima dos pais explicando que tanto rotular precipitadamente no primeiro contato quanto adotar a postura passiva de 'esperar até os cinco anos' não ajudam Miguel; propor uma escuta detalhada da história de desenvolvimento e observação lúdica cuidadosa para identificar potencialidades e eventuais sinais que mereçam apoio precoce.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na primeira infância, o equilíbrio ético está em levar a sério a preocupação parental e observar o desenvolvimento de forma sistemática, evitando tanto diagnósticos apressados quanto a negligência do 'cada criança tem seu tempo'."
            },
            {
              text: "Confirmar já nos primeiros minutos que o alinhamento de carrinhos e a pouca fala fecham diagnóstico de Transtorno do Espectro Autista, para que os pais aceitem o quadro sem perder tempo.",
              quality: "poor",
              points: 0,
              feedback: "Fechar diagnóstico em poucos minutos a partir de comportamentos isolados é tecnicamente incorreto e eticamente imprudente; diagnósticos no neurodesenvolvimento demandam avaliação ampla e longitudinal."
            },
            {
              text: "Tranquilizar os pais afirmando que meninos costumam mesmo atrasar a fala e recomendar que retornem apenas quando Miguel completar quatro anos e meio se ainda não formar frases.",
              quality: "ok",
              points: 1,
              feedback: "Embora busque acalmar a família, o mito de que 'menino demora mais para falar' atrasa o aproveitamento da janela crítica de neuroplasticidade quando há sinais de alerta reais."
            }
          ]
        },
        {
          speaker: "Bruno (pai de Miguel)",
          context: "Marcos do desenvolvimento e sinais de alerta para avaliação interdisciplinar precoce",
          dialogue: "Durante a observação lúdica, nota-se que Miguel utiliza cerca de quinze palavras isoladas, raramente aponta para mostrar algo de seu interesse aos pais (baixa atenção compartilhada), quase não inicia brincadeiras de faz de conta e responde de modo inconsistente quando chamado pelo nome. Bruno pergunta: 'A gente precisa esperar ter um diagnóstico fechado para começar algum acompanhamento?'",
          prompt: "Como orientar os pais com base nos marcos do desenvolvimento infantil e na intervenção precoce?",
          options: [
            {
              text: "Orientar que aguardem um laudo neuropediátrico definitivo antes de iniciar qualquer terapia ou checagem médica, pois intervir antes poderia mascarar o quadro diagnóstico.",
              quality: "ok",
              points: 1,
              feedback: "Esperar laudo fechado para iniciar estimulação desperdiça um período crucial de desenvolvimento cerebral; intervenção precoce baseada em sinais de alerta é recomendada justamente antes de definições diagnósticas rígidas."
            },
            {
              text: "Explicar com clareza os marcos esperados aos 3 anos (combinação de palavras, atenção compartilhada, imitação e início do brincar simbólico) e sinalizar que os indicadores observados justificam avaliação e estimulação interdisciplinar precoces — incluindo revisão pediátrica com avaliação auditiva e acompanhamento fonoaudiológico — sem depender de rótulo fechado, aproveitando a alta neuroplasticidade dessa fase.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Reconhecer sinais de alerta em comunicação, atenção compartilhada e brincar simbólico — sem esquecer a investigação auditiva — permite intervenção precoce interdisciplinar altamente benéfica, independentemente de um diagnóstico definitivo."
            },
            {
              text: "Informar que apenas o número de palavras faladas importa aos 3 anos e que audição, gestos comunicativos e brincadeira de faz de conta não interferem no desenvolvimento da linguagem.",
              quality: "poor",
              points: 0,
              feedback: "A linguagem emerge de precursores socioemocionais e sensoriais fundamentais, como audição íntegra, atenção compartilhada, gestos, imitação e simbolização no brincar."
            }
          ]
        },
        {
          speaker: "Marina (mãe de Miguel)",
          context: "Teoria do Apego (Bowlby e Ainsworth) — base segura e responsividade parental",
          dialogue: "Marina relata uma angústia frequente: 'Quando preciso ir ao banheiro ou deixo o Miguel uma horinha com minha mãe, ele chora desesperado e se joga no chão. Uns amigos disseram que eu estou mimando demais ao dar colo e que eu devia trancá-lo chorando no quarto até ele aprender a ser independente.'",
          prompt: "Como orientar a família à luz da Teoria do Apego de Bowlby e Ainsworth?",
          options: [
            {
              text: "Concordar que oferecer colo durante o choro cria dependência emocional e orientar que deixem Miguel chorando sozinho no quarto até se acalmar por conta própria.",
              quality: "poor",
              points: 0,
              feedback: "Deixar a criança pequena em desamparo emocional não ensina autonomia; pelo contrário, eleva o estresse tóxico e fragiliza a confiança nos cuidadores como fonte de segurança."
            },
            {
              text: "Recomendar que Marina nunca se separe de Miguel, nem por períodos breves com a avó, evitando qualquer frustração para não comprometer o apego seguro.",
              quality: "ok",
              points: 1,
              feedback: "Apego seguro não significa fusão permanente sem separações; a superproteção impede que a criança descubra que é capaz de explorar o mundo e confiar no retorno previsível dos cuidadores."
            },
            {
              text: "Explicar o conceito de 'base segura' de Bowlby e Ainsworth: crianças de 3 anos ainda dependem da responsividade afetiva dos cuidadores para regular emoções intensas (corregulação), e é justamente sentir-se acolhido que sustenta a futura autonomia; orientar despedidas breves, verdadeiras e previsíveis com a avó e validação calma no reencontro, sem punição nem superproteção.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Teoria do Apego mostra que sensibilidade responsiva e previsibilidade constroem um modelo interno seguro, permitindo à criança tolerar separações graduais e explorar o ambiente com confiança."
            }
          ]
        },
        {
          speaker: "Bruno e Marina",
          context: "Brincar simbólico compartilhado e redução empática do excesso de telas",
          dialogue: "Ao falar da rotina doméstica, Bruno abaixa os olhos envergonhado: 'A gente chega exausto do trabalho e, para conseguir cozinhar e arrumar a casa sem crise, o Miguel acaba ficando umas quatro horas por dia em vídeos no tablet. Agora estou me sentindo culpado — será que a gente estragou o desenvolvimento do nosso filho?'",
          prompt: "Como abordar o excesso de telas e promover o brincar simbólico compartilhado de forma acolhedora e efetiva?",
          options: [
            {
              text: "Acolher os pais sem culpabilização — reconhecendo a sobrecarga real da rotina — e explicar, segundo recomendações para a primeira infância (SBP/OMS), que telas em excesso reduzem trocas recíprocas face a face ('servir e devolver'); construir um plano gradual e realista de redução do tablet, introduzindo momentos diários curtos de brincar simbólico compartilhado (dar comida ao boneco, oficina de carrinhos, músicas com gestos).",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A culpa paralisa os pais, enquanto a psicoeducação empática combinada a metas graduais e brincadeiras simples do cotidiano fortalece a interação afetiva, a simbolização e a linguagem de Miguel."
            },
            {
              text: "Exigir a retirada abrupta e total das telas a partir de hoje sem planejar alternativas para os horários críticos da casa, enfatizando a gravidade do erro cometido pelo casal.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir drasticamente telas é desejável, mas impor mudanças sem acolher a logística familiar e reforçando culpa costuma gerar frustração, recaídas e abandono do acompanhamento."
            },
            {
              text: "Garantir que quatro horas diárias de vídeos infantis no tablet são ótimas para ampliar o vocabulário aos 3 anos e sugerir manter o hábito sempre que Miguel ficar agitado.",
              quality: "poor",
              points: 0,
              feedback: "Exposição prolongada e passiva a telas na primeira infância associa-se a piores desfechos de linguagem, sono e autorregulação; crianças aprendem comunicação sobretudo na interação humana responsiva."
            }
          ]
        },
        {
          speaker: "Marina e Bruno",
          context: "Orientação parental — rotina previsível, reforço afetivo e comunicação no cotidiano",
          dialogue: "Mais aliviados ao final do atendimento, Marina e Bruno perguntam: 'O que a gente pode começar a fazer já nesta semana em casa para ajudar o Miguel a se comunicar e ficar mais tranquilo, sem transformar nossa casa numa clínica cheia de cobranças?'",
          prompt: "Qual plano de orientação parental melhor sustenta o desenvolvimento socioemocional e comunicativo de Miguel?",
          options: [
            {
              text: "Criar treinos diários de duas horas sentados à mesa com cartões de figuras, só entregando o brinquedo desejado quando Miguel pronunciar cada palavra sem nenhum erro.",
              quality: "ok",
              points: 1,
              feedback: "Exigir perfeição articulatória em treinos rígidos e longos para uma criança de 3 anos tende a gerar frustração, aversão à comunicação e desgaste na relação afetiva."
            },
            {
              text: "Evitar conversar muito com Miguel e entregar imediatamente tudo o que ele aponta ou puxa sem nomear o objeto, para evitar que ele se frustre tentando falar.",
              quality: "poor",
              points: 0,
              feedback: "Antecipar tudo em silêncio retira oportunidades naturais de interação e modelagem linguística; nomear com afeto e oferecer pequenos espaços de espera incentiva a iniciativa comunicativa."
            },
            {
              text: "Estruturar uma rotina previsível de sono, alimentação e brincadeiras, descer à altura do olhar de Miguel seguindo seu interesse no brincar, narrar o cotidiano com frases curtas e afetuosas, celebrar com reforço afetivo genuíno cada iniciativa comunicativa (olhar, gesto, som ou palavra aproximada) expandindo suavemente o que ele traz e alinhar o acompanhamento com a escola infantil e a equipe interdisciplinar.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! Rotina previsível, seguimento do interesse da criança, modelagem natural de linguagem e reforço afetivo de aproximações comunicativas promovem desenvolvimento consistente dentro de vínculos seguros e prazerosos."
            }
          ]
        }
      ],
      closingInsight: "Na Psicologia do Desenvolvimento da primeira infância, o cuidado eficaz combina leitura atenta dos marcos e sinais de alerta com encaminhamento interdisciplinar precoce sem rotulação apressada — sustentado pela base segura da Teoria do Apego, pela substituição gradual do excesso de telas pelo brincar simbólico compartilhado e por uma orientação parental acolhedora baseada em rotina e reforço afetivo."
    }
  );
})();
