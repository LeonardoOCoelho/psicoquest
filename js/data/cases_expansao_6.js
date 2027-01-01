(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-pes-quali",
      title: "Pesquisa Qualitativa na Clínica: Entrevista, Rigor e Ética",
      patientName: "Bruno, 27 anos (mestrando em Psicologia)",
      patientEmoji: "📊",
      approachId: "pesquisa",
      approachName: "Pesquisa & Evidências",
      difficulty: "medio",
      summary: "Bruno é mestrando em Psicologia Clínica e prepara uma pesquisa qualitativa com cuidadores familiares de idosos com demência atendidos em um ambulatório público. Em reunião de orientação metodológica, ele traz dúvidas sobre o roteiro de entrevista, reflexividade, Análise Temática Reflexiva, proteção de anonimato e devolutiva ética.",
      objective: "Aplicar critérios de rigor metodológico e ético em pesquisa qualitativa: formular entrevista semiestruturada sem indução, praticar reflexividade em diário de campo, conduzir Análise Temática Reflexiva (Braun & Clarke), proteger o anonimato contra identificação indireta e planejar devolutiva ética.",
      turns: [
        {
          speaker: "Bruno",
          context: "Desenho da entrevista semiestruturada — evitando perguntas indutivas e enviesadas",
          dialogue: "Montei meu roteiro para entrevistar os cuidadores e quero garantir que eles falem da sobrecarga. Coloquei assim na pergunta dois: 'Você não sente que a sua família te abandonou sozinho cuidando do seu parente e que isso destruiu a sua saúde mental?'. Achei direto ao ponto, o que você acha?",
          prompt: "Como orientar Bruno na construção do roteiro de entrevista semiestruturada?",
          options: [
            {
              text: "A pergunta está boa para ir direto ao tema da sua dissertação, basta acrescentar no final 'sim ou não?' para facilitar a comparação das respostas entre todos os cuidadores.",
              quality: "ok",
              points: 1,
              feedback: "Mesmo buscando foco no objeto de estudo, transformar a questão em dicotômica ('sim ou não') e manter a formulação carregada empobrece a densidade narrativa e descaracteriza a entrevista qualitativa semiestruturada."
            },
            {
              text: "Essa formulação induz a resposta porque já pressupõe abandono familiar e destruição da saúde mental. Na entrevista semiestruturada, vale reformular com perguntas abertas e exploratórias — como 'Como tem sido a sua rotina de cuidados e de que modo outras pessoas participam disso?' — e usar perguntas de aprofundamento a partir do que o próprio participante trouxer.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Perguntas abertas, neutras e flexíveis evitam viés de confirmação e permitem que sentidos singulares — inclusive ambivalências, redes informais ou aspectos protetivos — emerjam da experiência do entrevistado."
            },
            {
              text: "Na pesquisa qualitativa, o ideal é não levar nenhum roteiro nem tópicos orientadores; apenas sente-se diante do cuidador e deixe-o falar livremente sobre qualquer assunto para não contaminar os dados.",
              quality: "poor",
              points: 0,
              feedback: "Confundir pesquisa qualitativa com ausência total de planejamento é um equívoco metodológico: entrevistas semiestruturadas articulam um guia flexível alinhado aos objetivos de pesquisa sem engessar a escuta."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "Reflexividade e diário de campo — lidando com a subjetividade do pesquisador",
          dialogue: "Confesso que estou inseguro com outra coisa: minha avó teve Alzheimer e minha mãe ficou muito sobrecarregada cuidando dela. Na primeira entrevista piloto, quase chorei quando a participante falou da culpa ao pensar em uma instituição de longa permanência. Isso invalida a minha pesquisa por falta de neutralidade?",
          prompt: "Como trabalhar o lugar da subjetividade e da reflexividade na pesquisa qualitativa?",
          options: [
            {
              text: "Infelizmente, sim: se você tem vínculo pessoal com o tema e se emocionou no piloto, perdeu a objetividade científica e deve trocar de objeto de estudo ou pedir a um colega sem relação com o tema para fazer todas as entrevistas.",
              quality: "poor",
              points: 0,
              feedback: "Essa visão reproduz um ideal positivista de neutralidade asséptica incompatível com a epistemologia qualitativa contemporânea; a implicação do pesquisador não invalida o estudo quando é examinada com rigor."
            },
            {
              text: "Não precisa trocar de tema, mas tente bloquear completamente suas emoções durante a coleta e não mencione sua história pessoal na dissertação para que a banca não questione a seriedade dos dados.",
              quality: "ok",
              points: 1,
              feedback: "Manter o tema é adequado, mas ocultar a posição do pesquisador compromete a transparência metodológica; na pesquisa qualitativa, ignorar pressupostos aumenta o risco de projeção não examinada sobre os dados."
            },
            {
              text: "Sua história não invalida o estudo; na pesquisa qualitativa, a subjetividade é um recurso analítico quando acompanhada de reflexividade sistemática. Use um diário de campo após cada entrevista para registrar afetos, pressupostos e momentos de identificação, discuta esses registros na supervisão e explicite seu posicionamento no método.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A reflexividade contínua — operacionalizada pelo diário de campo e pela explicitação do lugar de fala e dos pressupostos do pesquisador — é um critério central de rigor e auditabilidade na pesquisa qualitativa."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "Análise Temática Reflexiva (Braun & Clarke) vs. saturação mecânica e consenso entre codificadores",
          dialogue: "Escolhi a Análise Temática Reflexiva de Braun e Clarke para analisar as transcrições. Um colega me disse que preciso parar exatamente na décima entrevista por 'saturação de códigos' e chamar dois juízes independentes para calcular o índice kappa de concordância, senão o método não tem rigor. Devo fazer isso?",
          prompt: "Qual orientação preserva a coerência epistemológica da Análise Temática Reflexiva?",
          options: [
            {
              text: "Na Análise Temática Reflexiva de Braun e Clarke, o rigor não vem de concordância estatística entre juízes nem de uma 'saturação' mecânica vista como esgotamento objetivo; os temas são construídos ativamente em um processo iterativo. Em vez de kappa e livro de códigos rígido, avaliamos o poder de informação da amostra, a profundidade interpretativa e a coerência teórica do percurso analítico.",
              quality: "best",
              points: 2,
              feedback: "Excelente domínio metodológico! Braun e Clarke criticam o uso automático de 'saturação' e de confiabilidade intercodificadores (típicos da abordagem pós-positivista de coding reliability) dentro da Análise Temática Reflexiva, propondo critérios como 'information power' (Malterud), reflexividade e engajamento analítico profundo."
            },
            {
              text: "Seu colega tem razão: sem índice kappa acima de 0,80 entre dois avaliadores cegos e comprovação matemática de saturação na décima entrevista, nenhuma revista científica aceita uma Análise Temática Reflexiva.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! Importar critérios quantitativos/pós-positivistas de confiabilidade interavaliadores para a Análise Temática Reflexiva gera incoerência epistemológica — erro frequentemente apontado por Braun e Clarke em revisões por pares."
            },
            {
              text: "Você pode dispensar o índice kappa, mas mantenha a regra fixa de dez entrevistas por saturação, pois a Análise Temática exige apenas agrupar frases literais parecidas em categorias descritivas simples.",
              quality: "ok",
              points: 1,
              feedback: "Dispensar o kappa é coerente, mas tratar o tamanho amostral como regra fixa de saturação e reduzir temas a resumos literais de tópicos empobrece a Análise Temática Reflexiva, que busca padrões de significado compartilhado."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "Ética em pesquisa (Resoluções CNS 466/2012 e 510/2016) — anonimato e identificadores indiretos",
          dialogue: "Já tenho a aprovação do Comitê de Ética e todos assinaram o TCLE. Para ilustrar um tema na dissertação, quero citar a fala de um participante usando o pseudônimo 'Carlos', mas mantendo a descrição completa: 'filho único, maestro aposentado da orquestra municipal, que cuida da mãe de 94 anos há sete anos no ambulatório X'. Como troquei o nome, o sigilo está garantido, certo?",
          prompt: "Como avaliar a proteção ao anonimato nesse trecho de relatório qualitativo?",
          options: [
            {
              text: "Trocar o nome já cumpre formalmente a exigência do Comitê de Ética; se quiser ser ainda mais cuidadoso, basta trocar apenas o nome do ambulatório e manter a profissão rara e a idade exata.",
              quality: "ok",
              points: 1,
              feedback: "Remover o nome do serviço ajuda, mas ainda é insuficiente quando a combinação de atributos muito singulares (como uma profissão rara na cidade e idade muito avançada) permite a reidentificação dedutiva pela equipe ou por outros usuários."
            },
            {
              text: "Como o participante assinou o TCLE autorizando a publicação dos dados, você pode até manter a profissão e os detalhes todos sem preocupação; a responsabilidade pela privacidade fica coberta pela assinatura.",
              quality: "poor",
              points: 0,
              feedback: "A assinatura do TCLE nunca isenta o pesquisador do dever contínuo de proteger a privacidade e minimizar riscos (Resoluções CNS 466/2012 e 510/2016); expor dados reidentificáveis viola o sigilo ético."
            },
            {
              text: "Em serviços pequenos, apenas trocar o nome não basta por causa da identificação indireta (ou dedutiva). Além do pseudônimo, precisamos generalizar ou omitir marcadores altamente singulares — como 'maestro da orquestra municipal', idade exata e nome do ambulatório — preservando o sentido clínico da fala sem tornar o participante reconhecível.",
              quality: "best",
              points: 2,
              feedback: "Impecável! A ética na pesquisa qualitativa exige cuidado contra a identificação dedutiva/indireta, equilibrando riqueza contextual com anonimização efetiva de atributos combinados que revelariam a identidade do participante."
            }
          ]
        },
        {
          speaker: "Bruno",
          context: "Devolutiva ética dos resultados — restituição aos participantes e compromisso social",
          dialogue: "Depois que eu defender a dissertação, meu plano era apenas enviar o PDF de 160 páginas para a biblioteca da universidade e submeter um artigo em inglês. Pensei que voltar ao ambulatório para conversar com os cuidadores sobre os achados poderia atrapalhar a rotina ou até expor quem participou.",
          prompt: "Qual conduta representa a melhor prática de devolutiva ética na pesquisa qualitativa?",
          options: [
            {
              text: "Planejar uma devolutiva acessível e eticamente cuidadosa — como um encontro aberto de diálogo ou material breve em linguagem clara para cuidadores e equipe do ambulatório — apresentando os temas coletivos sem identificar falas individuais, cumprindo o compromisso de retorno social previsto nas diretrizes éticas.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! A restituição dos resultados em formato acessível — preservando rigorosamente o sigilo individual — concretiza a justiça e a responsabilidade social na pesquisa em Ciências Humanas e Sociais (Resolução CNS 510/2016) e evita uma relação extrativista com o campo."
            },
            {
              text: "Enviar o PDF integral da dissertação para a chefia do ambulatório com a lista dos participantes para que ela repasse individualmente a cada cuidador já resolve a devolutiva com praticidade.",
              quality: "ok",
              points: 1,
              feedback: "Embora demonstre intenção de retorno ao serviço, compartilhar a lista de participantes rompe o sigilo da participação, e um documento acadêmico extenso costuma ser pouco acessível para cuidadores leigos."
            },
            {
              text: "Você está certo em não voltar ao ambulatório: a função do pesquisador termina na defesa da banca, e qualquer retorno aos participantes configuraria intervenção clínica indevida fora do protocolo.",
              quality: "poor",
              points: 0,
              feedback: "Tratar o campo apenas como fonte de extração de dados contradiz o compromisso ético da pesquisa com seres humanos; a devolutiva dos achados coletivos é prevista eticamente e não se confunde com psicoterapia."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Pesquisa & Evidências, você percorreu pilares essenciais do rigor qualitativo: elaboração de entrevista semiestruturada aberta e não indutiva, reflexividade documentada em diário de campo, coerência epistemológica na Análise Temática Reflexiva de Braun & Clarke (superando o uso mecânico de saturação e kappa), proteção contra reidentificação indireta e devolutiva ética acessível aos participantes e ao serviço."
    },
    {
      id: "case-ppb-sono",
      title: "Oficina Universitária: Sono, Atenção e Consolidação da Memória",
      patientName: "Turma de Graduação (Oficina de Estudos)",
      patientEmoji: "🌙",
      approachId: "ppb",
      approachName: "Processos Básicos",
      difficulty: "facil",
      summary: "Você é psicóloga do núcleo de apoio estudantil e conduz uma oficina sobre Processos Psicológicos Básicos para graduandos em plena semana de provas finais. Os alunos relatam noites em claro, dificuldade para se concentrar, estudo com várias telas abertas e frustração por esquecerem o conteúdo apesar de horas relendo resumos.",
      objective: "Aplicar fundamentos científicos de sono e consolidação mnemônica (NREM/REM), atenção sustentada e memória de trabalho (Baddeley), limites da atenção dividida/multitarefa, efeito de testagem e prática distribuída, e regulação circadiana pela luz.",
      turns: [
        {
          speaker: "Estudante (Pedro, 20 anos)",
          context: "Arquitetura do sono (NREM/REM) e consolidação da memória vs. privação de sono",
          dialogue: "Psicóloga, vou ser sincero: na véspera de anatomia eu sempre viro a noite tomando café para revisar tudo. Meu raciocínio é simples — dormir oito horas é perder oito horas que eu podia estar gravando matéria na cabeça, não é?",
          prompt: "Como explicar cientificamente o papel da arquitetura do sono na consolidação da memória?",
          options: [
            {
              text: "Virar a noite até funciona bem para provas teóricas porque o cérebro só usa o sono para descansar os músculos; a consolidação de fatos acadêmicos acontece quase toda enquanto estamos acordados lendo.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! O sono não é um estado passivo de mero repouso muscular: trata-se de um processo ativo e indispensável para a plasticidade sináptica e a consolidação da memória."
            },
            {
              text: "Na verdade, dormir faz parte do estudo: durante o sono NREM de ondas lentas, o cérebro reativa e transfere memórias declarativas recém-aprendidas do hipocampo para o neocórtex, enquanto o sono REM integra associações complexas e memórias emocionais e procedimentais. Virar a noite sabota tanto a consolidação do que você estudou quanto a capacidade do hipocampo de codificar novas informações no dia seguinte.",
              quality: "best",
              points: 2,
              feedback: "Excelente explicação! A arquitetura do sono (ciclos NREM — especialmente ondas lentas/N3 — e REM) desempenha papéis complementares na consolidação sistêmica, na estabilização sináptica e na integração do conhecimento."
            },
            {
              text: "Virar a noite faz mal apenas porque você fica sonolento na hora da prova, mas o conteúdo que você leu de madrugada já fica salvo na memória de longo prazo se você prestar bastante atenção.",
              quality: "ok",
              points: 1,
              feedback: "A sonolência na prova de fato prejudica o desempenho, porém essa resposta subestima que a privação de sono pós-aprendizagem compromete diretamente a consolidação neural do traço mnemônico."
            }
          ]
        },
        {
          speaker: "Estudante (Lara, 19 anos)",
          context: "Privação de sono, atenção sustentada e Memória de Trabalho (Modelo de Baddeley)",
          dialogue: "Quando eu durmo só quatro horas, acontece uma coisa bizarra na prova: eu leio o enunciado inteiro, chego na última linha e já esqueci o que dizia na primeira, além de errar conta básica por desatenção. Por que o cansaço bagunça tanto a minha cabeça assim?",
          prompt: "Como conectar o relato de Lara à atenção sustentada e à Memória de Trabalho de Baddeley?",
          options: [
            {
              text: "A privação de sono afeta fortemente o córtex pré-frontal, gerando lapsos breves na atenção sustentada e sobrecarregando a Memória de Trabalho — que, no modelo de Baddeley, articula o executivo central, a alça fonológica, o esboço visuoespacial e o retentor episódico para manter e manipular dados em tempo real. Sem sono adequado, o executivo central perde eficiência para sustentar o começo do enunciado enquanto processa o restante.",
              quality: "best",
              points: 2,
              feedback: "Precisão conceitual exemplar! Você articulou os lapsos de vigilância (atenção sustentada) ao funcionamento do modelo multicomponente da Memória de Trabalho de Baddeley, explicando de forma acessível por que o enunciado 'escapa' da mente."
            },
            {
              text: "Isso acontece porque a falta de sono apaga diretamente os arquivos antigos da memória de longo prazo, fazendo você perder o vocabulário e as regras matemáticas que já tinha aprendido na escola.",
              quality: "ok",
              points: 1,
              feedback: "Embora a evocação possa ficar mais lenta sob fadiga, o relato clássico de ler e esquecer o início da frase descreve sobretudo prejuízo de atenção sustentada e memória de trabalho, não apagamento de memórias antigas."
            },
            {
              text: "Se você lê e esquece a primeira linha, isso é sinal de que seu QI ou sua capacidade de memória de curto prazo são naturalmente baixos; a solução é apenas reler o texto em voz bem alta com mais força de vontade.",
              quality: "poor",
              points: 0,
              feedback: "Atribuir um efeito fisiológico bem documentado da privação de sono a déficit intelectual fixo ou falta de força de vontade é cientificamente incorreto e estigmatizante."
            }
          ]
        },
        {
          speaker: "Estudante (Thiago, 21 anos)",
          context: "Atenção dividida vs. alternância atencional (task switching) e mitos da multitarefa",
          dialogue: "Eu até tento estudar cedo, mas só consigo render se deixo uma série passando no segundo monitor, o grupo da sala aberto no celular e o PDF da disciplina no meio. Acho que a nossa geração já nasceu multitarefa e consegue dividir a atenção sem perder nada, né?",
          prompt: "Como responder ao mito da multitarefa com base na psicologia da atenção?",
          options: [
            {
              text: "Depende da pessoa: quem cresceu usando telas realmente desenvolveu a capacidade de processar duas tarefas verbais complexas em paralelo sem perda, desde que o volume da série fique baixo.",
              quality: "ok",
              points: 1,
              feedback: "Atenção: embora tarefas altamente automatizadas (como caminhar e conversar) possam coexistir, tarefas que competem pelos mesmos recursos cognitivos e verbais (ler PDF, ouvir diálogos e responder mensagens) sofrem interferência severa em qualquer geração."
            },
            {
              text: "O cérebro humano não executa duas tarefas cognitivamente exigentes ao mesmo tempo com plena eficiência; o que parece 'multitarefa' é alternância atencional rápida (task switching). Cada troca de foco impõe um custo de tempo e sobrecarga ao executivo central, fragmenta a atenção seletiva e favorece uma codificação superficial na memória.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Diferenciar atenção dividida em tarefas automatizadas do custo de troca (switch cost) em tarefas complexas desmistifica a multitarefa acadêmica e explica por que notificações sabotam a aprendizagem profunda."
            },
            {
              text: "Atenção dividida é sempre benéfica nos estudos porque manter vários estímulos simultâneos mantém o cérebro em alerta máximo e impede que a pessoa sinta tédio durante a leitura.",
              quality: "poor",
              points: 0,
              feedback: "O excesso de estímulos concorrentes gera distração e interferência na alça fonológica e no executivo central, piorando a compreensão e a retenção, apesar da sensação subjetiva de estar 'ocupado'."
            }
          ]
        },
        {
          speaker: "Estudante (Camila, 20 anos)",
          context: "Efeito de testagem (prática de recuperação) e prática distribuída vs. releitura passiva",
          dialogue: "O que mais me frustra é que eu estudo certinho: na véspera eu releio meus slides quatro vezes seguidas e passo marca-texto colorido em quase tudo. Na hora parece que eu sei a matéria inteira de cor, mas quando abro a prova discursiva dá um branco total.",
          prompt: "Como explicar esse fenômeno e propor estratégias mnemônicas baseadas em evidências?",
          options: [
            {
              text: "O problema é que quatro releituras ainda são poucas; você precisa aumentar para oito releituras seguidas na véspera e copiar os slides palavra por palavra para fixar o conteúdo.",
              quality: "poor",
              points: 0,
              feedback: "Repetir mais vezes uma estratégia passiva e concentrada (prática massificada) reforça a fadiga e a ilusão de domínio sem melhorar de forma robusta a evocação livre em provas."
            },
            {
              text: "Usar marca-texto funciona melhor se você trocar as cores por código temático e continuar relendo os slides na véspera, deixando para fazer exercícios só se sobrar tempo no final.",
              quality: "ok",
              points: 1,
              feedback: "Organizar visualmente pode trazer leve ajuda na leitura inicial, mas manter a releitura massificada como eixo central e deixar a recuperação ativa em segundo plano contraria as evidências mais fortes da psicologia cognitiva."
            },
            {
              text: "Reler e grifar geram uma 'ilusão de fluência': o texto fica familiar aos olhos e o cérebro confunde reconhecimento com capacidade de evocar. As evidências mostram resultados muito superiores com o efeito de testagem (fechar o material e tentar explicar, responder questões ou usar flashcards) combinado à prática distribuída em blocos espaçados ao longo da semana.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A psicologia cognitiva (como nos estudos de Roediger & Karpicke e Dunlosky) demonstra que a prática de recuperação ativa (testing effect) e o espaçamento (spacing effect) superam amplamente a releitura passiva e o grifo."
            }
          ]
        },
        {
          speaker: "Estudante (Pedro, 20 anos)",
          context: "Regulação do ritmo circadiano, luz azul e higiene do sono aplicável",
          dialogue: "Beleza, vocês me convenceram a parar de virar a noite! Só que mesmo quando eu deito cedo, fico rolando na cama até as duas da manhã mexendo no celular no escuro e tomando energético às 19h para terminar o trabalho. O que realmente regula esse relógio do sono?",
          prompt: "Como orientar sobre o ritmo circadiano, luz azul e hábitos de regulação do sono?",
          options: [
            {
              text: "Nosso ritmo circadiano é coordenado pelo núcleo supraquiasmático em resposta à luz: a exposição noturna à luz intensa de telas (rica em espectro azul) sinaliza 'dia' pela retina e suprime a liberação de melatonina, atrasando o início do sono. Somado à cafeína tardia — que bloqueia receptores de adenosina por horas — o sono demora a chegar; reduzir telas 1 hora antes de dormir, evitar cafeína no fim da tarde, manter horários regulares e tomar luz natural pela manhã ajudam a realinhar o relógio biológico.",
              quality: "best",
              points: 2,
              feedback: "Fechamento brilhante! Você integrou os dois processos da regulação do sono (processo circadiano — luz/núcleo supraquiasmático/melatonina — e pressão homeostática — adenosina/cafeína) em orientações práticas e realistas."
            },
            {
              text: "O único culpado é o celular: basta ativar o filtro amarelo na tela e você pode continuar no celular até adormecer e tomar energético às 19h sem nenhum impacto na arquitetura do sono.",
              quality: "poor",
              points: 0,
              feedback: "Mesmo com filtro de cor, a estimulação cognitiva/emocional do celular e a cafeína tardia (que possui meia-vida longa e reduz o sono profundo NREM) continuam prejudicando o adormecer e a qualidade do sono."
            },
            {
              text: "Como o universitário tem rotina corrida, a solução mais prática é tomar melatonina em doses altas por conta própria toda vez que quiser dormir cedo em semana de provas.",
              quality: "ok",
              points: 1,
              feedback: "Automedicação ou uso indiscriminado de suplementos em doses altas sem orientação médica não substitui os sincronizadores ambientais (luz natural diurna, redução de luz noturna, controle da cafeína e regularidade)."
            }
          ]
        }
      ],
      closingInsight: "Nesta oficina de Processos Básicos, você traduziu evidências da neurociência e da psicologia cognitiva para o cotidiano universitário: o papel ativo do sono NREM e REM na consolidação mnemônica, o impacto da privação de sono sobre a atenção sustentada e a Memória de Trabalho de Baddeley, o custo de troca por trás do mito da multitarefa, a superioridade do efeito de testagem e da prática distribuída sobre a releitura passiva e o alinhamento do ritmo circadiano."
    },
    {
      id: "case-tcc-fobia-social",
      title: "Bianca e o Pavor de Falar em Público",
      patientName: "Bianca, 26 anos",
      patientEmoji: "🎤",
      approachId: "tcc",
      approachName: "TCC",
      difficulty: "medio",
      summary: "Bianca é analista de projetos recém-promovida e procurou psicoterapia por medo intenso de falar em reuniões e apresentações corporativas. Ela relata rubor, tremor nas mãos, sensação de estar sendo julgada como incompetente e noites em claro repassando cada frase após falar em público.",
      objective: "Aplicar o modelo cognitivo de Clark & Wells para o Transtorno de Ansiedade Social: mapear a atenção autofocada e o 'eu como objeto social', identificar comportamentos de segurança sutis, treinar deslocamento atencional externo, conduzir experimento com feedback de vídeo e manejar o processamento pós-evento.",
      turns: [
        {
          speaker: "Bianca",
          context: "Atenção autofocada e imagem distorcida do 'eu como objeto social' (modelo de Clark & Wells)",
          dialogue: "Ontem precisei apresentar cinco slides para a diretoria. Assim que abri a boca senti o rosto esquentar e o coração disparar; na minha cabeça já veio uma imagem nítida de mim mesma vermelha como um pimentão, gaguejando e com todo mundo na sala se olhando pensando 'como promoveram essa menina?'. Tenho certeza de que eles perceberam tudo.",
          prompt: "Como formular esse momento com Bianca usando o modelo cognitivo de Clark & Wells?",
          options: [
            {
              text: "Bianca, você só precisa melhorar a sua autoestima e repetir para si mesma antes de entrar na sala que é competente; se você acreditar mais em si, o rosto para de esquentar na hora.",
              quality: "ok",
              points: 1,
              feedback: "Tentar suprimir sintomas fisiológicos com afirmações genéricas de autoestima não aborda os mecanismos mantenedores da ansiedade social e frequentemente aumenta a pressão por 'não poder sentir ansiedade'."
            },
            {
              text: "É provável que algumas pessoas realmente tenham notado o rosto vermelho, mas o segredo é evitar apresentações presenciais por alguns meses até você se sentir completamente calma e sem tremor.",
              quality: "poor",
              points: 0,
              feedback: "Recomendar evitação prolongada reforça negativamente a ansiedade social e impede Bianca de descobrir que suas previsões catastróficas não correspondem à realidade."
            },
            {
              text: "Veja o mecanismo que entrou em ação ali: assim que sentiu o rosto aquecer, sua atenção se voltou toda para dentro, monitorando cada sensação física, e sua mente construiu uma imagem interna de como você estaria sendo vista — o 'eu como objeto social'. Quando usamos sensações internas como prova do que os outros veem, acabamos enxergando uma versão muito mais dramática do que realmente aparece fora.",
              quality: "best",
              points: 2,
              feedback: "Excelente! No modelo de Clark & Wells, a virada para a atenção autofocada (self-focused attention) e a construção de uma imagem mental em perspectiva de observador baseada em sensações interoceptivas são motores centrais da ansiedade social."
            }
          ]
        },
        {
          speaker: "Bianca",
          context: "Identificação de comportamentos de segurança sutis e seu papel mantenedor",
          dialogue: "Para não passar vergonha, eu tenho meus truques: decoro cada vírgula do discurso na noite anterior, seguro o passador de slides com as duas mãos bem apertadas para ninguém ver tremor, evito olhar nos olhos da diretoria e falo bem rápido para acabar logo. Pelo menos assim eu consigo sobreviver às reuniões!",
          prompt: "Como abordar esses 'truques' de Bianca dentro da formulação cognitiva da ansiedade social?",
          options: [
            {
              text: "Faz todo sentido que você tenha criado essas estratégias para se proteger, mas na TCC chamamos isso de comportamentos de segurança. Perceba o efeito paradoxal: decorar cada palavra aumenta o medo de 'dar branco', apertar o controle pode aumentar a tensão, evitar contato visual impede de ver sinais reais de interesse da sala e, no fim, faz você atribuir o sucesso ao 'truque' — mantendo a crença de que sem eles seria um desastre.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Reconhecer a função protetora inicial e demonstrar de modo colaborativo como os comportamentos de segurança impedem a desconfirmação das crenças e ainda consomem recursos atencionais é um passo crucial no protocolo de Clark & Wells."
            },
            {
              text: "Decorar o texto e segurar firme o passador são boas técnicas de oratória; vamos mantê-las e trabalhar apenas para você falar um pouco mais devagar na próxima reunião.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir a velocidade da fala ajuda, mas manter comportamentos de segurança centrais (como memorização rígida palavra por palavra e evitação visual) preserva a ansiedade e impede a aprendizagem corretiva."
            },
            {
              text: "Essas estratégias são ótimas muletas para o começo; podemos até acrescentar mais algumas, como usar blusa de gola alta para esconder o pescoço e ler tudo no papel sem levantar a cabeça.",
              quality: "poor",
              points: 0,
              feedback: "Adicionar novos comportamentos de segurança intensifica a atenção autofocada, reforça a percepção de perigo social e agrava o prejuízo no desempenho comunicativo."
            }
          ]
        },
        {
          speaker: "Bianca",
          context: "Treino de deslocamento atencional — mudando do foco interno para o ambiente externo",
          dialogue: "Faz muito sentido! Quando eu falo em público, parece que 90% da minha atenção fica dentro da minha cabeça checando se minha voz está tremendo e se eu esqueci a próxima frase, e eu quase nem sei o que está acontecendo na sala. Como eu treino sair dessa bolha?",
          prompt: "Qual exercício aplica adequadamente o treino de deslocamento atencional na TCC?",
          options: [
            {
              text: "Durante a apresentação, concentre-se ao máximo em monitorar sua respiração e sua frequência cardíaca a cada dez segundos para garantir que nenhum sintoma físico passe do limite.",
              quality: "poor",
              points: 0,
              feedback: "Checar constantemente sinais internos intensifica justamente a atenção autofocada que alimenta o ciclo da ansiedade social no modelo de Clark & Wells."
            },
            {
              text: "Podemos fazer aqui um exercício experiencial em duas rodadas: primeiro você explica um projeto usando seus comportamentos de segurança e focando nas sensações internas; na segunda, abandona os comportamentos de segurança e direciona deliberadamente sua atenção para fora — observando cores da sala, expressões reais do ouvinte e o sentido da mensagem — para compararmos o nível de ansiedade e fluidez nas duas condições.",
              quality: "best",
              points: 2,
              feedback: "Excelente intervenção! O experimento em sessão comparando 'atenção autofocada + comportamentos de segurança' versus 'atenção externa + abandono dos comportamentos de segurança' é uma das técnicas mais potentes de Clark & Wells."
            },
            {
              text: "Apenas decida não pensar em si mesma na próxima reunião; toda vez que notar o coração acelerar, repita mentalmente 'pare de pensar nisso' até o sintoma sumir.",
              quality: "ok",
              points: 1,
              feedback: "Tentar suprimir pensamentos ('não pense nisso') costuma gerar efeito rebote; na TCC, treina-se de forma prática e experiencial o redirecionamento ativo da atenção para estímulos externos relevantes."
            }
          ]
        },
        {
          speaker: "Bianca",
          context: "Experimento comportamental com feedback de vídeo — confrontando a imagem interna distorcida",
          dialogue: "Acabamos de gravar aquela fala de dois minutos sem eu decorar o texto. Só de lembrar já fico envergonhada: tenho certeza de que no vídeo eu pareço em pânico, minha mão balança visivelmente o tempo todo e minha voz falha em quase todas as frases.",
          prompt: "Como conduzir o feedback de vídeo para maximizar a reestruturação da imagem distorcida?",
          options: [
            {
              text: "Vamos dar play no vídeo imediatamente sem conversar antes, e eu já vou te adiantando que você ficou ótima e não pareceu nem um pouco nervosa.",
              quality: "ok",
              points: 1,
              feedback: "Reassegurar antes do vídeo reduz o impacto da descoberta experiencial e, sem especificar previsões concretas antes de assistir, o paciente pode apenas procurar qualquer microdetalhe para confirmar sua autocrítica."
            },
            {
              text: "Antes de assistir, vamos anotar e pontuar de 0 a 10 suas previsões concretas e observáveis — como 'mão tremendo visivelmente o tempo todo' e 'voz falhando em quase todas as frases' — e até imitar como você imagina que pareceu. Depois assistimos ao vídeo com um olhar de observadora neutra, como se fosse uma desconhecida na tela, para comparar sua imagem mental com os dados reais.",
              quality: "best",
              points: 2,
              feedback: "Execução impecável do protocolo de feedback de vídeo de Clark & Wells! Operacionalizar previsões específicas previamente e adotar postura de observadora imparcial impede o processamento seletivo e corrige a imagem distorcida do 'eu como objeto social'."
            },
            {
              text: "Se ver o vídeo te deixa desconfortável, melhor apagar a gravação agora para evitar qualquer exposição à vergonha; conversar sobre o seu medo já é suficiente.",
              quality: "poor",
              points: 0,
              feedback: "Apagar o vídeo por desconforto leve colude com a evitação experiencial e desperdiça uma das ferramentas empíricas mais eficazes para atualizar a imagem mental distorcida na ansiedade social."
            }
          ]
        },
        {
          speaker: "Bianca",
          context: "Manejo do processamento pós-evento (ruminação pós-apresentação)",
          dialogue: "Nossa, ver o vídeo foi revelador — meu rosto nem estava vermelho e a voz saiu firme! Mas tem outra armadilha que sempre me pega: mesmo quando a reunião vai razoavelmente bem, eu passo a noite inteira fazendo uma 'autópsia mental' de cada segundo, lembrando só de uma palavra que eu troquei e ficando arrasada.",
          prompt: "Como intervir no processamento pós-evento (ruminação) na ansiedade social?",
          options: [
            {
              text: "Essa revisão detalhada à noite na verdade é útil para você detectar todas as falhas de oratória; vale reservar uma hora depois de cada reunião para listar tudo o que poderia ter saído mais perfeito.",
              quality: "poor",
              points: 0,
              feedback: "Incentivar a revisão perfeccionista pós-evento alimenta diretamente a ruminação enviesada que consolida memórias negativas e intensifica a ansiedade antecipatória para a próxima apresentação."
            },
            {
              text: "Quando a ruminação começar à noite, tente apenas se distrair assistindo televisão até esquecer que a reunião aconteceu.",
              quality: "ok",
              points: 1,
              feedback: "Engajar-se em atividades pode ajudar momentaneamente, mas sem psicoeducação sobre a função e os custos do processamento pós-evento, Bianca tende a retomar a 'autópsia mental' como suposta forma de prevenção."
            },
            {
              text: "Esse padrão é chamado de processamento pós-evento: como sua memória prioriza a imagem interna negativa, repassar a cena vira uma 'autópsia enviesada' que aumenta a vergonha em vez de gerar aprendizado real. Vamos mapear vantagens e desvantagens dessa ruminação, limitar qualquer avaliação prática a dois minutos objetivos baseados em fatos (incluindo o que funcionou) e redirecionar sua atenção para atividades valorizadas da noite.",
              quality: "best",
              points: 2,
              feedback: "Excelente fechamento! No modelo de Clark & Wells, nomear o processamento pós-evento, examinar sua utilidade real e substituí-lo por revisão breve factual e desengajamento atencional quebra o ciclo de manutenção da ansiedade social."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de TCC para Transtorno de Ansiedade Social (modelo de Clark & Wells), você trabalhou todos os elos de manutenção do transtorno: mapeamento da atenção autofocada e da imagem distorcida do 'eu como objeto social', identificação e abandono gradual dos comportamentos de segurança, treino experiencial de deslocamento atencional para o ambiente externo, experimento com feedback de vídeo estruturado e manejo do processamento pós-evento."
    },
    {
      id: "case-tcc-dbt",
      title: "Lívia e a Tempestade Emocional na DBT",
      patientName: "Lívia, 23 anos",
      patientEmoji: "🌊",
      approachId: "tcc",
      approachName: "TCC",
      difficulty: "dificil",
      summary: "Lívia é universitária e está em acompanhamento na Terapia Comportamental Dialética (DBT) por vulnerabilidade emocional intensa e episódios de impulsividade em vínculos afetivos. Após o término recente de um namoro, chega à sessão relatando ter enviado trinta mensagens impulsivas de madrugada, seguidas de vergonha devastadora e forte impulso de se machucar (sem ideação ou plano suicida atual).",
      objective: "Praticar a postura dialética da DBT de Marsha Linehan: equilibrar validação emocional profunda e foco em mudança, conduzir análise em cadeia comportamental sem julgamento, ativar habilidades TIPP de tolerância ao mal-estar, promover acesso à Mente Sábia e treinar efetividade interpessoal com DEAR MAN.",
      turns: [
        {
          speaker: "Lívia",
          context: "Postura dialética — equilibrando validação emocional profunda e compromisso com mudança",
          dialogue: "Eu estraguei tudo de novo! Quando vi que ele não respondeu ontem à noite, entrei em desespero, mandei trinta mensagens cobrando e xingando, depois me senti um lixo e fiquei com uma vontade absurda de me cortar só para a dor parar. Não fiz, mas parece que eu nunca vou aprender — sou mesmo 'dramática demais' como ele falou.",
          prompt: "Como responder aplicando a postura dialética da DBT (aceitação + mudança)?",
          options: [
            {
              text: "Faz todo sentido que a dor desse término e o silêncio dele tenham ativado um desespero imenso em você — perder alguém importante dói de verdade, e reconhecer isso não te torna 'dramática'. Ao mesmo tempo, você conseguiu não se machucar mesmo no auge da tempestade, e podemos olhar juntas para o que aconteceu para que você tenha saídas mais seguras quando essa onda vier de novo.",
              quality: "best",
              points: 2,
              feedback: "Excelente síntese dialética! Na DBT de Marsha Linehan, validar o que é compreensível na dor (aceitação) enquanto se reforça o comportamento habilidoso de não se autolesionar e se convida à mudança evita tanto a invalidação quanto a estagnação."
            },
            {
              text: "Lívia, mandar trinta mensagens xingando realmente piora tudo e afasta as pessoas. Você já sabe na teoria que não pode agir por impulso; precisa se controlar mais racionalmente na próxima vez.",
              quality: "poor",
              points: 0,
              feedback: "Focar apenas na correção sem validar o sofrimento reproduz o ambiente invalidante descrito no modelo biossocial da DBT, intensificando a vergonha e a desregulação."
            },
            {
              text: "Coitada, ninguém aguenta ser ignorada depois de um término; é totalmente normal perder a cabeça e mandar trinta mensagens quando se está sofrendo assim, não precisa se cobrar de mudar nada por enquanto.",
              quality: "ok",
              points: 1,
              feedback: "Acolher a dor é importante, mas validar o comportamento disfuncional como se não houvesse alternativa desequilibra a dialética para o polo passivo e não protege Lívia das consequências que aumentam sua própria vergonha."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Análise em cadeia comportamental — mapeando elos sem julgamento moral",
          dialogue: "O pior é que eu nem sei direito como cheguei da tristeza até mandar trinta mensagens em menos de uma hora. Parece que simplesmente 'apaguei' e quando vi já tinha feito. Você vai me dar bronca por eu não ter preenchido o cartão diário ontem?",
          prompt: "Como conduzir a Análise em Cadeia comportamental na DBT?",
          options: [
            {
              text: "Primeiro precisamos conversar seriamente sobre você ter falhado no cartão diário, porque sem disciplina estrita não adianta analisar o que aconteceu na madrugada.",
              quality: "ok",
              points: 1,
              feedback: "O cartão diário é parte importante da DBT, mas abordá-lo em tom punitivo ou de 'bronca' rompe a postura não julgadora e ativa vergonha secundária que dificulta a investigação funcional."
            },
            {
              text: "Aqui não existe bronca nem julgamento — o nosso papel é agir como detetives curiosas. Vamos reconstruir juntas, passo a passo, a análise em cadeia daquela noite: fatores de vulnerabilidade (como sono ou alimentação), o evento desencadeante exato, cada pensamento, sensação corporal e emoção que foram escalando até o envio das mensagens, e as consequências imediatas e depois — assim descobrimos onde encaixar habilidades.",
              quality: "best",
              points: 2,
              feedback: "Impecável! A análise em cadeia comportamental da DBT é descritiva, detalhada e livre de julgamento moral: mapeia vulnerabilidades, evento precipitante, elos internos/externos, comportamento-alvo e consequências para localizar pontos precisos de intervenção."
            },
            {
              text: "Não precisamos revisitar os detalhes daquela noite para não te deixar triste de novo; vamos apenas combinar que, se sentir vontade de mandar mensagem, você vai desligar o celular e pronto.",
              quality: "poor",
              points: 0,
              feedback: "Pular a análise em cadeia impede identificar os gatilhos, as vulnerabilidades e a função do comportamento impulsivo, reduzindo a chance de uma solução genérica funcionar no auge da crise."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Tolerância ao Mal-Estar — aplicando o protocolo TIPP em crise de alta ativação emocional",
          dialogue: "Olhando a cadeia agora, percebi que na hora em que vi a foto dele online meu peito travou, comecei a tremer, minha ansiedade foi para 10 de 10 e meu cérebro parecia em chamas. Nesse nível de desespero, eu até lembro de tentar 'pensar positivo' ou escrever um diário racional, mas simplesmente não consigo raciocinar!",
          prompt: "Qual conjunto de habilidades da DBT é indicado para crises de ativação emocional extrema?",
          options: [
            {
              text: "Mesmo com a emoção em 10 de 10, você precisa se forçar a preencher uma tabela completa de reestruturação cognitiva antes de fazer qualquer outra coisa, porque só a lógica resolve a crise.",
              quality: "poor",
              points: 0,
              feedback: "Em ativação fisiológica extrema, a capacidade de processamento cognitivo complexo fica drasticamente reduzida; insistir apenas em debate verbal nesse pico costuma gerar frustração e sensação de fracasso."
            },
            {
              text: "Quando a emoção chega a 10, a melhor estratégia é conversar longamente por telefone com o ex-namorado para esclarecer os sentimentos naquela mesma hora e aliviar a angústia.",
              quality: "ok",
              points: 1,
              feedback: "Tentar resolver conflitos relacionais no auge da desregulação emocional geralmente agrava a crise e gera arrependimento; primeiro é necessário reduzir a ativação fisiológica para não piorar a situação."
            },
            {
              text: "Você descreveu exatamente por que a DBT prioriza mudar a química corporal primeiro quando a ativação passa de 7 ou 8: usamos o protocolo TIPP de Tolerância ao Mal-Estar — Temperatura fria no rosto (ativando o reflexo de mergulho e o sistema parassimpático), Exercício Intenso breve, Respiração Ritmada com expiração mais longa e Relaxamento Muscular Pareado — para baixar a tempestade fisiológica antes de tomar decisões.",
              quality: "best",
              points: 2,
              feedback: "Excelente! As habilidades TIPP (Temperatura, Exercício Intenso, Respiração Ritmada e Relaxamento Muscular Pareado) atuam rapidamente sobre o sistema nervoso autônomo em crises agudas, prevenindo comportamentos impulsivos e abrindo espaço para estratégias cognitivas depois."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Mindfulness na DBT — acessando a Mente Sábia (síntese de Mente Emocional e Mente Racional)",
          dialogue: "Entendi o TIPP, faz muito sentido baixar o fogo do corpo primeiro. Só fico com medo de que fazer terapia signifique virar uma pessoa fria e calculista que nunca sente nada, ou então continuar refém das minhas explosões. Como eu sei qual decisão tomar quando estou sofrendo?",
          prompt: "Como trabalhar o conceito de Mente Sábia com Lívia?",
          options: [
            {
              text: "Na DBT não queremos desligar suas emoções para viver só na Mente Racional fria, nem deixar a Mente Emocional assumir o volante sozinha. A prática de mindfulness busca a Mente Sábia — o ponto de integração em que você reconhece e respeita sua tristeza pelo término, mas também considera os fatos e seus valores de longo prazo, perguntando a si mesma: 'O que seria eficaz e digno para mim agora?'",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A Mente Sábia é o núcleo dialético do módulo de Mindfulness na DBT: ela integra a informação legítima da Mente Emocional com a clareza da Mente Racional, orientando ações alinhadas aos valores e à eficácia."
            },
            {
              text: "Durante o primeiro ano após um término, o ideal é operar apenas na Mente Racional e ignorar completamente a Mente Emocional, porque emoções intensas sempre nos enganam.",
              quality: "ok",
              points: 1,
              feedback: "Embora busque evitar impulsividade, demonizar a Mente Emocional nega a dialética da DBT: emoções comunicam necessidades e valores legítimos quando integradas à razão na Mente Sábia."
            },
            {
              text: "A Mente Sábia significa seguir o primeiro impulso do coração sem pensar nas consequências, já que a intuição emocional é sempre mais verdadeira do que a razão.",
              quality: "poor",
              points: 0,
              feedback: "Agir pelo primeiro impulso afetivo caracteriza a Mente Emocional pura, não a Mente Sábia — que exige pausa, consciência plena e integração entre emoção, realidade e eficácia."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Efetividade Interpessoal — estruturando uma conversa difícil com a habilidade DEAR MAN",
          dialogue: "No sábado preciso combinar com ele a devolução das minhas chaves e dos meus livros, e quero pedir um tempo sem contato nas redes para eu me recuperar. Só tenho medo de travar e aceitar tudo calada, ou então de perder a calma de novo e começar a acusá-lo.",
          prompt: "Como preparar essa comunicação usando a habilidade DEAR MAN da DBT?",
          options: [
            {
              text: "Melhor escrever uma mensagem longa desabafando toda a mágoa acumulada dos últimos seis meses para que ele finalmente entenda o quanto te feriu antes de devolver suas coisas.",
              quality: "ok",
              points: 1,
              feedback: "Misturar o objetivo prático imediato (devolução de pertences e limite de contato) com um longo desabafo reativo aumenta a chance de escalada emocional e reduz a efetividade interpessoal."
            },
            {
              text: "Para evitar qualquer risco de desconforto emocional, o melhor é desistir dos seus livros, trocar a fechadura em silêncio e nunca mais comunicar nenhum limite claramente.",
              quality: "poor",
              points: 0,
              feedback: "Evitar sistematicamente pedidos legítimos compromete os objetivos pessoais e o autorrespeito, em vez de desenvolver repertório assertivo seguro."
            },
            {
              text: "Vamos ensaiar essa conversa com o roteiro DEAR MAN: Descrever os fatos sem julgamento ('Temos pertences um do outro para devolver'), Expressar como se sente em primeira pessoa, Pedir (Assert) objetivamente a entrega no sábado e um período sem contato, Reforçar o benefício mútuo de um encerramento respeitoso, Manter-se focada (Mindful) se houver desvios, Aparentar confiança e Negociar apenas horário ou local se necessário.",
              quality: "best",
              points: 2,
              feedback: "Excelente aplicação! O acrônimo DEAR MAN (Describe, Express, Assert, Reinforce, Mindful, Appear confident, Negotiate) estrutura pedidos e limites claros com foco em efetividade objetiva, evitando tanto a submissão quanto a explosão impulsiva."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento em DBT (Terapia Comportamental Dialética de Marsha Linehan), você integrou os quatro pilares do modelo: postura dialética unindo validação profunda e compromisso com mudança, análise em cadeia comportamental livre de julgamento, habilidades TIPP de tolerância ao mal-estar para crises de alta ativação, acesso à Mente Sábia via mindfulness e comunicação assertiva estruturada com DEAR MAN."
    },
    {
      id: "case-psi-histeria",
      title: "Clara e a Afonia Sem Causa Orgânica",
      patientName: "Clara, 30 anos",
      patientEmoji: "🎭",
      approachId: "psicanalise",
      approachName: "Psicanálise",
      difficulty: "medio",
      summary: "Clara é professora de música e procura atendimento psicanalítico após três episódios recorrentes de afonia súbita ao longo de seis meses. Avaliações otorrinolaringológicas e fonoaudiológicas descartaram alterações orgânicas nas pregas vocais, e ela chega magoada após ouvir que 'não tinha nada' e que poderia estar 'inventando para chamar atenção'.",
      objective: "Manejar uma escuta psicanalítica rigorosa da histeria e da conversão somática: validar a realidade do sofrimento corporal sem reduzi-lo a simulação, escutar o corpo erógeno e o sintoma como formação de compromisso, atentar aos significantes e à história afetiva, manejar a transferência histérica e sustentar a associação livre.",
      turns: [
        {
          speaker: "Clara",
          context: "Acolhimento inicial — legitimando o sofrimento corporal real e descartando simulação",
          dialogue: "(Falando em um sussurro tenso) Olha, já vim preparada para você também achar que é frescura. Fiz todos os exames de laringe e deu tudo normal; o último médico praticamente insinuou que eu estou fingindo perder a voz para escapar das aulas ou chamar atenção da minha família. Mas eu juro que tento falar e o som simplesmente não sai!",
          prompt: "Como acolher Clara no início da escuta psicanalítica diante da suspeita médica de 'fingimento'?",
          options: [
            {
              text: "Se todos os exames médicos deram normais, então realmente não existe nada físico acontecendo; o primeiro passo é você admitir que está produzindo essa rouquidão voluntariamente para evitar conflitos.",
              quality: "poor",
              points: 0,
              feedback: "Equiparar conversão somática a simulação consciente ou manipulação repete exatamente o erro histórico pré-freudiano que silenciava pacientes histéricas e destrói qualquer possibilidade de trabalho analítico."
            },
            {
              text: "Aqui a sua perda de voz não é tratada como fingimento nem frescura, Clara. Mesmo sem uma lesão anatômica nas pregas vocais, o sofrimento no seu corpo é absolutamente real e involuntário — e na psicanálise nos interessa escutar o que esse sintoma está expressando na sua história, e não duvidar da sua dor.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Desde os 'Estudos sobre a Histeria' de Freud, a psicanálise distingue radicalmente conversão de simulação: o sintoma conversivo é real, escapa ao controle consciente e merece escuta ética como produção subjetiva legítima."
            },
            {
              text: "Não se preocupe, acredito que você não esteja fingindo; vamos apenas fazer alguns exercícios de relaxamento vocal aqui no consultório para ver se sua voz volta antes do fim da sessão.",
              quality: "ok",
              points: 1,
              feedback: "Validar que não é fingimento é um bom ponto de partida, porém focar em técnicas diretivas de eliminação imediata do sintoma afasta o enquadre da escuta analítica do conflito inconsciente subjacente."
            }
          ]
        },
        {
          speaker: "Clara",
          context: "Corpo erógeno/simbólico e o sintoma conversivo como formação de compromisso",
          dialogue: "Que alívio ouvir isso... Mas eu ainda fico confusa: se minhas cordas vocais estão perfeitas no exame, como é possível o corpo travar assim do nada? Quer dizer que 'afonia sempre significa raiva guardada', como eu li num site de psicossomática?",
          prompt: "Como situar a compreensão psicanalítica do corpo e do sintoma conversivo sem cair em simbologias prontas?",
          options: [
            {
              text: "Sim, na psicanálise existe uma tabela simbólica exata: problemas na garganta e na voz sempre significam raiva reprimida contra o pai ou contra figuras de autoridade.",
              quality: "ok",
              points: 1,
              feedback: "Embora o corpo histérico se articule à linguagem, a psicanálise rejeita dicionários simbólicos universais e mecânicos; cada sintoma é singular e sobredeterminado pela história própria do sujeito."
            },
            {
              text: "Na verdade, se o corpo está travando sem lesão, significa apenas que o seu sistema nervoso está cansado de dar aulas de música e não tem nenhuma relação com desejos ou conflitos afetivos.",
              quality: "poor",
              points: 0,
              feedback: "Descartar a dimensão simbólica e conflitiva reduz a clínica ao orgânico/funcional e ignora a descoberta psicanalítica central sobre a conversão histérica."
            },
            {
              text: "Para a psicanálise, o corpo não é apenas um organismo biológico, mas um corpo erógeno e atravessado pela linguagem e pelos afetos. O sintoma conversivo funciona como uma formação de compromisso ligada ao recalque — ele expressa e, ao mesmo tempo, oculta um conflito singular. Por isso não existe um 'dicionário pronto': o sentido dessa afonia só pode emergir a partir da sua própria história e das suas palavras.",
              quality: "best",
              points: 2,
              feedback: "Precisão teórica e clínica admirável! Você diferenciou o organismo anatômico do corpo pulsional/erógeno, apresentou o sintoma como formação de compromisso sobredeterminada e recusou interpretações padronizadas."
            }
          ]
        },
        {
          speaker: "Clara",
          context: "Escuta dos significantes e da cena afetiva ligada ao irrompimento do sintoma",
          dialogue: "Pensando bem, as três vezes em que perdi a voz aconteceram sempre depois dos almoços de domingo na casa dos meus pais. Meu pai anuncia decisões sobre o negócio da família — onde quer que eu largue a música para assumir a contabilidade — e minha mãe me olha pedindo para eu 'não dar um pio'. Eu sempre engulo em seco para manter a paz... e na segunda-feira acordo completamente sem voz.",
          prompt: "Como intervir a partir dos significantes e do contexto trazidos por Clara?",
          options: [
            {
              text: "Repara nas expressões que apareceram na sua própria fala: 'não dar um pio', 'engolir em seco' e, logo em seguida, acordar sem voz. O que vem à sua mente quando você escuta essas palavras juntas com a cena de ter de largar a música nesses domingos?",
              quality: "best",
              points: 2,
              feedback: "Excelente pontuação analítica! Ao destacar os próprios significantes trazidos pela paciente ('não dar um pio', 'engolir em seco') e devolvê-los em forma de abertura associativa, o analista favorece a emergência do sentido singular sem impor uma explicação fechada."
            },
            {
              text: "Ficou claríssimo: você precisa dizer para o seu pai já no próximo domingo que não vai trabalhar na contabilidade, porque assim a sua afonia vai desaparecer na mesma hora.",
              quality: "ok",
              points: 1,
              feedback: "Embora o conflito familiar seja evidente, prescrever uma conduta pronta de enfrentamento substitui a elaboração subjetiva pelo aconselhamento diretivo e desconsidera a ambivalência e o desejo inconsciente envolvidos."
            },
            {
              text: "Almoços de família costumam mesmo ser tensos, mas vamos deixar seus pais de lado por hoje e focar apenas na sua rotina de trabalho na escola de música durante a semana.",
              quality: "poor",
              points: 0,
              feedback: "Desviar justamente do ponto nodal onde o sintoma se articula aos significantes e à história afetiva equivale a resistir à escuta do inconsciente."
            }
          ]
        },
        {
          speaker: "Clara",
          context: "Manejo da transferência histérica — diante da demanda por uma resposta imediata de mestre",
          dialogue: "Nossa, eu nunca tinha juntado 'não dar um pio' com perder a voz... Mas agora que você percebeu isso, me diz logo de uma vez: o que está escondido no meu inconsciente? Você é o especialista, me dê o diagnóstico exato do meu trauma para eu resolver isso rápido e voltar a cantar!",
          prompt: "Como manejar eticamente essa demanda na transferência histérica?",
          options: [
            {
              text: "Eu já tenho a resposta completa: você tem um complexo paterno não resolvido e se pune perdendo a voz porque sente culpa por desejar o fracasso do negócio dele. Aceite essa interpretação que você vai melhorar.",
              quality: "poor",
              points: 0,
              feedback: "Ocupar o lugar de mestre onipotente e despejar uma interpretação selvagem/fechada alimenta a alienação da paciente a um saber externo e costuma gerar resistência ou fechamento do inconsciente."
            },
            {
              text: "Entendo a urgência de encontrar uma resposta rápida para poder voltar a cantar, Clara. Mas o saber sobre o que sustenta esse sintoma não está guardado pronto comigo — ele se constrói na sua própria fala, à medida que você escuta o que escapa entre o desejo pela música e o lugar que ocupa diante dos seus pais. Meu papel é sustentar essa escuta com você, não falar no seu lugar.",
              quality: "best",
              points: 2,
              feedback: "Manejo impecável da transferência! Na clínica psicanalítica da histeria, acolher a transferência sem encarnar o 'mestre que tudo sabe' devolve ao sujeito a autoria de sua questão e evita repetir o silenciamento de quem 'fala por ela'."
            },
            {
              text: "Na psicanálise eu não posso responder perguntas dos pacientes; prefiro ficar em silêncio absoluto até você descobrir sozinha o que quer dizer sobre o seu trauma.",
              quality: "ok",
              points: 1,
              feedback: "Recusar o lugar de mestre é importante, mas responder com frieza rígida ou silêncio punitivo pode ser vivido como abandono ou indiferença, dificultando o estabelecimento da aliança transferencial inicial."
            }
          ]
        },
        {
          speaker: "Clara",
          context: "Sustentação da associação livre — abrindo espaço para a palavra e a implicação subjetiva",
          dialogue: "Engraçado... quando você disse 'não falar no meu lugar', me deu um nó na garganta e lembrei de quando eu tinha doze anos e meu pai decidiu em qual escola eu estudaria sem me perguntar. Mas talvez isso não tenha nada a ver com a minha garganta hoje, estou misturando assuntos bobos, desculpe.",
          prompt: "Como sustentar a regra fundamental da associação livre nesse fechamento?",
          options: [
            {
              text: "Não há assunto 'bobo' ou fora de lugar aqui, Clara — justamente esse nó na garganta e essa lembrança que veio de repente merecem espaço. Convido você a seguir pela associação livre, trazendo o que lhe ocorrer — lembranças, sonhos, tropeços ou contradições — mesmo quando parecer sem sentido, para que o que hoje se inscreve no corpo possa encontrar voz na palavra.",
              quality: "best",
              points: 2,
              feedback: "Excelente sustentação da regra fundamental! A associação livre acolhe justamente aquilo que a censura consciente tenta descartar como 'bobo' ou 'sem conexão', criando condições para a elaboração simbólica do sintoma conversivo."
            },
            {
              text: "Realmente, memórias de quando você tinha doze anos podem nos dispersar agora; na próxima sessão vamos manter o foco estritamente nos eventos desta semana para sermos mais objetivos.",
              quality: "poor",
              points: 0,
              feedback: "Censurar lembranças espontâneas em nome da 'objetividade' contraria frontalmente a regra fundamental da associação livre e bloqueia a rede associativa do sintoma."
            },
            {
              text: "Pode continuar falando sobre essa memória dos doze anos, mas tente antes organizar os fatos em ordem cronológica em casa para trazer um resumo bem estruturado na semana que vem.",
              quality: "ok",
              points: 1,
              feedback: "Acolher a lembrança é positivo, porém pedir um resumo pré-organizado e cronológico convida a censura defensiva do ego e reduz a espontaneidade da associação livre."
            }
          ]
        }
      ],
      closingInsight: "Neste caso psicanalítico de histeria e conversão somática, você sustentou a ética da escuta do inconsciente: acolheu o sofrimento corporal real afastando a ideia de fingimento, diferenciou o organismo anatômico do corpo erógeno onde o sintoma opera como formação de compromisso, pontuou significantes singulares da história afetiva, manejou a demanda transferencial sem ocupar o lugar de mestre que fala pelo sujeito e sustentou a associação livre."
    }
  );
})();
