(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-pat-tept",
      title: "Fábio e os Flashbacks Após o Assalto",
      patientName: "Fábio, 34 anos",
      patientEmoji: "🌩️",
      approachId: "psicopatologia",
      approachName: "Psicopatologia",
      difficulty: "dificil",
      summary: "Fábio, representante comercial de 34 anos, sofreu um assalto à mão armada parado em um semáforo há três meses. Desde então, evita dirigir à noite, acorda sobressaltado com pesadelos recorrentes e relata episódios de distanciamento de si mesmo quando ouve motos freando bruscamente.",
      objective: "Conduzir avaliação clínica respeitosa de TEPT pelo DSM-5-TR sem forçar revivência prematura, diferenciar Transtorno de Estresse Agudo de TEPT, mapear os quatro clusters sintomáticos, investigar o especificador dissociativo e estruturar estabilização e encaminhamento baseado em evidências.",
      turns: [
        {
          speaker: "Fábio",
          context: "Acolhimento inicial — avaliação clínica sem forçar revivência prematura",
          dialogue: "Olha, doutora, já vou avisando que eu mal consegui chegar até aqui. Só de mencionar o semáforo minha mão começa a suar e meu coração dispara. Se eu tiver que contar agora cada segundo da arma apontada para a minha cabeça, acho que vou travar e ir embora.",
          prompt: "Como conduzir o início da avaliação clínica respeitando a janela de tolerância de Fábio?",
          options: [
            {
              text: "Entendo que seja difícil, Fábio, mas para eu fechar a anamnese logo hoje preciso que você me conte em ordem cronológica exatamente tudo o que o assaltante disse e fez naquele semáforo.",
              quality: "ok",
              points: 1,
              feedback: "Embora demonstre alguma empatia inicial, exigir o relato detalhado do evento traumático já na primeira entrevista sem estabelecer segurança pode desencadear desregulação intensa e abandono do acompanhamento."
            },
            {
              text: "Você não precisa reviver nem detalhar a cena do assalto hoje, Fábio. Para a avaliação clínica inicial, o mais importante é entendermos com segurança como esses sintomas estão afetando o seu dia a dia agora, no ritmo que o seu corpo conseguir sustentar, combinando pausas sempre que precisar.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A avaliação informada pelo trauma prioriza segurança, previsibilidade e respeito à janela de tolerância: é possível investigar critérios diagnósticos e impacto funcional sem forçar exposição narrativa prematura."
            },
            {
              text: "Se você não enfrentar agora e contar cada detalhe da arma até chorar tudo o que está preso, o trauma vai ficar bloqueado dentro de você. Respire fundo e descreva a cena inteira do começo ao fim.",
              quality: "poor",
              points: 0,
              feedback: "Forçar catarse ou debriefing detalhado imediato é contraindicado pelas diretrizes clínicas atuais, pois aumenta o risco de retraumatização, piora da hiperexcitabilidade e evasão do cuidado."
            }
          ]
        },
        {
          speaker: "Fábio",
          context: "Critério temporal — diferenciando Transtorno de Estresse Agudo (TEA) e TEPT no DSM-5-TR",
          dialogue: "Que alívio ouvir isso... Sabe, na primeira semana depois do assalto eu já não dormia direito, mas um amigo me disse que isso é só estresse agudo, que passa sozinho e que só poderia ser estresse pós-traumático depois de um ano. Já faz três meses e eu sinto que piorei.",
          prompt: "Como esclarecer a diferença temporal entre Transtorno de Estresse Agudo e TEPT segundo o DSM-5-TR?",
          options: [
            {
              text: "Seu amigo tem razão em parte: o TEPT só pode ser considerado após seis meses a um ano de sintomas; com três meses ainda estamos apenas em uma reação normal de estresse agudo que tende a desaparecer sozinha.",
              quality: "poor",
              points: 0,
              feedback: "Incorreto! Pelo DSM-5-TR, não se espera seis meses ou um ano: a persistência dos sintomas além de um mês já ultrapassa o limite do Transtorno de Estresse Agudo e justifica investigar TEPT."
            },
            {
              text: "Na verdade, qualquer pessoa que sofre um assalto à mão armada já recebe diagnóstico de TEPT a partir do terceiro dia, então você já tinha TEPT desde a primeira semana.",
              quality: "ok",
              points: 1,
              feedback: "Você reconheceu a gravidade clínica do quadro, mas confundiu os marcos diagnósticos do DSM-5-TR: entre 3 dias e 1 mês após o trauma, o quadro compatível é o Transtorno de Estresse Agudo, e não TEPT."
            },
            {
              text: "Pelo DSM-5-TR, o Transtorno de Estresse Agudo compreende os sintomas que duram de três dias até um mês após o evento traumático. Quando o quadro persiste por mais de um mês — e no seu caso já são três meses com sofrimento e impacto na rotina —, investigamos a hipótese de TEPT, sem esperar que passe sozinho.",
              quality: "best",
              points: 2,
              feedback: "Precisão impecável! No DSM-5-TR, o divisor temporal entre Transtorno de Estresse Agudo (3 dias a 1 mês) e TEPT (mais de 1 mês — Critério F) é fundamental para evitar subdiagnóstico e atraso no tratamento."
            }
          ]
        },
        {
          speaker: "Fábio",
          context: "Avaliação sindrômica — mapeando os quatro clusters diagnósticos do TEPT",
          dialogue: "O que mais me incomoda são os flashbacks quando uma moto freia perto do meu carro — parece que estou lá de novo. Mas tirando esses sustos e os pesadelos, acho que o resto é só eu ficando mais fechado e sem paciência com a minha família.",
          prompt: "Como estruturar a investigação clínica dos quatro clusters do TEPT no DSM-5-TR?",
          options: [
            {
              text: "Esses flashbacks e pesadelos mostram o grupo de sintomas intrusivos, mas para avaliar bem o quadro precisamos mapear os quatro grupos do DSM-5-TR: além das intrusões, quero entender o que você passou a evitar (lugares, trajetos ou conversas), se surgiram mudanças de humor ou crenças rígidas de perigo e culpa, e sinais de alerta constante como insônia, irritabilidade e hipervigilância.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A avaliação completa do TEPT no DSM-5-TR exige verificar além do Critério A (exposição) os quatro clusters: B (intrusão), C (evitação), D (alterações negativas em cognições e humor) e E (alterações na excitabilidade e reatividade)."
            },
            {
              text: "Se o gatilho principal é o barulho de moto no trânsito, então estamos diante de uma fobia específica de motos; não há necessidade de investigar humor, culpa ou irritabilidade com a família.",
              quality: "poor",
              points: 0,
              feedback: "Reduzir o quadro a uma fobia específica ignora o evento traumático, os flashbacks, a hiperexcitabilidade generalizada e o embotamento afetivo — elementos centrais do diagnóstico diferencial com TEPT."
            },
            {
              text: "Os flashbacks e os pesadelos já bastam para fechar o diagnóstico de TEPT; ficar mais irritado e distante da família é apenas consequência secundária de dormir mal e não entra nos critérios.",
              quality: "ok",
              points: 1,
              feedback: "Os sintomas intrusivos são centrais, porém o DSM-5-TR exige presença de sintomas em todos os quatro clusters (incluindo evitação, alterações negativas de cognição/humor e hiperexcitabilidade/irritabilidade)."
            }
          ]
        },
        {
          speaker: "Fábio",
          context: "Especificador clínico — investigando sintomas dissociativos (despersonalização e desrealização)",
          dialogue: "Tem uma coisa que eu nunca contei nem para a minha esposa por vergonha. Às vezes, quando paro num sinal vermelho, eu sinto como se estivesse flutuando fora do meu corpo, assistindo a mim mesmo dirigir de longe, e as ruas parecem um cenário de plástico, meio irreal. Eu sei que é estranho, não acho que alguém me enfeitiçou, mas tenho pavor de estar ficando esquizofrênico.",
          prompt: "Como avaliar e psicoeducar Fábio diante desses relatos?",
          options: [
            {
              text: "Sentir que saiu do corpo ou que a rua parece irreal é um sinal clássico de início de surto psicótico e esquizofrenia; precisamos interromper a conversa sobre o assalto e focar em alucinações.",
              quality: "poor",
              points: 0,
              feedback: "Erro diagnóstico com potencial iatrogênico! Fábio preserva o teste de realidade ('sei que é estranho'), o que diferencia fenômenos dissociativos pós-traumáticos de delírios ou alucinações psicóticas."
            },
            {
              text: "O que você descreveu não é sinal de loucura nem de esquizofrenia — você mantém o senso de realidade intacto. São sintomas dissociativos: despersonalização (sentir-se fora ou distante do próprio corpo) e desrealização (sentir o ambiente irreal), que o cérebro aciona como defesa diante de sobrecarga extrema. No DSM-5-TR existe inclusive o especificador 'com sintomas dissociativos' no TEPT; vamos investigar a frequência, os gatilhos e descartar causas médicas ou de substâncias.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Você diferenciou dissociação de psicose (preservação do juízo crítico), nomeou com clareza despersonalização e desrealização, articulou o especificador do DSM-5-TR e lembrou o descarte orgânico/substâncias."
            },
            {
              text: "Fique tranquilo, isso é só tontura normal de ansiedade e estresse no trânsito; não tem importância diagnóstica nem muda nada na forma como o tratamento é planejado.",
              quality: "ok",
              points: 1,
              feedback: "Acolher o medo de 'enlouquecer' ajuda, mas minimizar despersonalização e desrealização deixa de identificar um especificador clínico importante que exige estabilização e ancoragem antes de técnicas de exposição."
            }
          ]
        },
        {
          speaker: "Fábio",
          context: "Conduta e plano terapêutico — estabilização e tratamento baseado em evidências",
          dialogue: "Saber que isso tem nome e não significa que eu perdi a cabeça já me tira um peso enorme. Mas o que eu faço agora para conseguir voltar a dirigir, dormir melhor e não travar quando a sensação de irrealidade aparecer?",
          prompt: "Qual encaminhamento e plano clínico está alinhado às diretrizes baseadas em evidências para TEPT?",
          options: [
            {
              text: "Por enquanto, o ideal é você parar de dirigir por tempo indeterminado e evitar qualquer lugar que lembre o assalto até se sentir 100% curado, sem iniciar terapia focada no trauma agora.",
              quality: "ok",
              points: 1,
              feedback: "Reduzir sobrecarga aguda faz sentido no curtíssimo prazo, mas estimular evitação indefinida mantém e cronifica o TEPT ao impedir a aprendizagem corretiva de segurança."
            },
            {
              text: "Para resolver rápido, hoje à noite você deve dirigir sozinho até o mesmo semáforo do assalto e ficar lá por uma hora até o pânico zerar, além de pedir um calmante benzodiazepínico de uso diário como tratamento principal.",
              quality: "poor",
              points: 0,
              feedback: "Inundação desassistida sem estabilização pode agravar dissociação e trauma, e diretrizes clínicas (APA/NICE) desaconselham benzodiazepínicos como tratamento de primeira linha no TEPT por risco de dependência e interferência na extinção do medo."
            },
            {
              text: "Vamos começar com uma fase de estabilização: psicoeducação sobre a resposta ao trauma e técnicas práticas de ancoragem sensorial (grounding) para quando surgirem flashbacks ou dissociação. A partir daí, estruturamos psicoterapia baseada em evidências focada no trauma — como TCC focada no trauma, Terapia de Processamento Cognitivo ou EMDR — e avaliamos com a psiquiatria se há indicação de suporte medicamentoso de primeira linha (como ISRS) para insônia e hiperexcitabilidade.",
              quality: "best",
              points: 2,
              feedback: "Conduta exemplar! Combina estabilização e grounding (essenciais diante do especificador dissociativo), psicoterapia de primeira linha baseada em evidências para TEPT e articulação interdisciplinar prudente com a psiquiatria."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicopatologia aplicada ao TEPT, você conduziu uma avaliação clinicamente rigorosa e humanizada: respeitou a janela de tolerância evitando revivência forçada, diferenciou o marco temporal do Transtorno de Estresse Agudo (3 dias a 1 mês) em relação ao TEPT (> 1 mês no DSM-5-TR), mapeou os quatro clusters diagnósticos, identificou o especificador dissociativo (despersonalização e desrealização) sem confundi-lo com psicose e estruturou estabilização seguida de tratamento baseado em evidências."
    },
    {
      id: "case-neu-tdah",
      title: "Lívia, o Hiperfoco e os Prazos Perdidos",
      patientName: "Lívia, 22 anos",
      patientEmoji: "🧠",
      approachId: "neuropsicologia",
      approachName: "Neuropsicologia",
      difficulty: "medio",
      summary: "Lívia, estudante de 22 anos no sexto período de Design Digital, busca avaliação neuropsicológica após perder prazos importantes, acumular pendências burocráticas e esquecer compromissos. Apesar disso, ouve de professores que 'não pode ter TDAH' porque passa horas absorta criando ilustrações.",
      objective: "Desconstruir o mito de que hiperfoco exclui TDAH, investigar história desenvolvimental anterior aos 12 anos e prejuízo em múltiplos contextos, situar o papel complementar da avaliação neuropsicológica das funções executivas, conduzir diagnóstico diferencial com ansiedade e privação de sono e planejar estratégias compensatórias com interface médica.",
      turns: [
        {
          speaker: "Lívia",
          context: "Demanda inicial — desconstruindo o mito de que hiperfoco exclui TDAH",
          dialogue: "Eu estou quase desistindo de investigar isso. Perdi a entrega de dois relatórios teóricos e esqueci a rematrícula, mas quando comentei a suspeita de TDAH um professor riu e disse: 'Impossível, você fica seis horas direto ilustrando no tablet sem nem lembrar de almoçar! Quem tem déficit de atenção não consegue focar desse jeito'.",
          prompt: "Como responder neuropsicologicamente à afirmação de que o hiperfoco exclui o TDAH?",
          options: [
            {
              text: "O seu professor tem um ponto importante: se você consegue manter atenção contínua por seis horas em uma atividade criativa, isso descarta déficit de atenção e indica apenas falta de interesse nas matérias teóricas.",
              quality: "poor",
              points: 0,
              feedback: "Mito clínico muito comum! O TDAH não é incapacidade absoluta de concentrar-se em qualquer tarefa, mas dificuldade de regular, iniciar, sustentar e redirecionar o foco independentemente do nível de estímulo."
            },
            {
              text: "Na verdade, ficar absorta por horas em algo muito estimulante não exclui TDAH — pelo contrário, ilustra o que chamamos de hiperfoco. Do ponto de vista neuropsicológico, o TDAH não é 'ausência total de atenção', mas uma desregulação da atenção e das funções executivas: atividades de alto interesse e recompensa imediata capturam o foco intensamente, enquanto tarefas longas, monótonas ou burocráticas exigem esforço desproporcional para iniciar e manter.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Explicar o TDAH como falha na regulação atencional e motivacional ligada às redes frontoestriatais desfaz o estigma, esclarece o fenômeno do hiperfoco e abre espaço para uma investigação criteriosa."
            },
            {
              text: "Ficar seis horas desenhando sem almoçar já é a prova definitiva de que você tem TDAH com hiperfoco; não precisa nem dar ouvidos ao que o professor disse.",
              quality: "ok",
              points: 1,
              feedback: "Você afastou o mito corretamente, porém o hiperfoco isolado não é critério diagnóstico nem confirma TDAH sozinho — a hipótese exige investigação longitudinal e diferencial completa."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Anamnese longitudinal — critério desenvolvimental antes dos 12 anos e múltiplos contextos",
          dialogue: "Nossa, faz muito sentido! Mas eu só comecei a reprovar e perder prazos mesmo quando entrei na faculdade e fui morar sozinha. Na escola eu tirava notas boas, apesar de perder casacos, deixar trabalhos para a madrugada e viver ouvindo no boletim que era 'inteligente, porém avoada'. Isso conta?",
          prompt: "Como conduzir a investigação da história desenvolvimental e do impacto funcional no TDAH?",
          options: [
            {
              text: "Conta muito! Como o TDAH é um transtorno do neurodesenvolvimento, precisamos investigar sistematicamente a presença de vários sintomas antes dos 12 anos — revisando boletins antigos e relatos familiares — e verificar prejuízo em dois ou mais contextos, como faculdade, casa e relações. Muitas jovens com bom potencial cognitivo e estrutura familiar compensam os sintomas na escola, e a descompensação aparece quando a autonomia universitária exige mais funções executivas.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Você articulou os critérios do DSM-5-TR (início antes dos 12 anos e múltiplos contextos) e reconheceu o fenômeno bem documentado da compensação escolar em apresentações predominantemente desatentas."
            },
            {
              text: "O passado escolar pouco importa agora; o mais eficiente é aplicarmos uma escala de autorrelato sobre os últimos seis meses na faculdade, porque se a pontuação der alta já confirmamos o TDAH.",
              quality: "ok",
              points: 1,
              feedback: "Escalas de autorrelato (como a ASRS) são bons instrumentos de rastreio, mas sem investigar a trajetória infantil (< 12 anos) e múltiplos ambientes aumenta muito o risco de falsos positivos."
            },
            {
              text: "Se você tirava notas boas no ensino fundamental e não era uma criança agitada que atrapalhava a aula, então o critério de infância não foi cumprido e podemos descartar TDAH.",
              quality: "poor",
              points: 0,
              feedback: "Descartar TDAH por boas notas ou ausência de hiperatividade motora ignora a apresentação predominantemente desatenta (muito frequente em mulheres) e o papel do suporte parental/alto desempenho cognitivo na infância."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Papel da avaliação neuropsicológica — funções executivas sem torná-la critério isolado",
          dialogue: "Entendi. E os testes neuropsicológicos funcionam como um exame de sangue que dá 'positivo' ou 'negativo' para TDAH? Se meus testes de atenção aqui na sala derem dentro da média, quer dizer que eu não tenho nada?",
          prompt: "Como explicar corretamente o papel e os limites da avaliação neuropsicológica na investigação de TDAH?",
          options: [
            {
              text: "Sim, os testes de atenção e funções executivas são o único critério confiável: somente se você ficar abaixo do esperado estatisticamente no teste computadorizado é que se pode confirmar TDAH.",
              quality: "ok",
              points: 1,
              feedback: "Embora os testes cognitivos tragam dados objetivos relevantes, exigir déficit estatístico em testes de consultório como condição obrigatória desconsidera a baixa sensibilidade isolada desses testes no TDAH (problema de validade ecológica)."
            },
            {
              text: "Na verdade, testes neuropsicológicos não têm utilidade alguma em adultos com suspeita de TDAH; basta uma conversa de trinta minutos para fechar tudo.",
              quality: "poor",
              points: 0,
              feedback: "Subestimar a avaliação neuropsicológica desperdiça informações valiosas sobre perfil cognitivo, memória operacional, velocidade de processamento, comorbidades de aprendizagem e planejamento de reabilitação."
            },
            {
              text: "Não existe um teste neuropsicológico que dê 'positivo ou negativo' isoladamente — o diagnóstico de TDAH é eminentemente clínico, integrando anamnese, história desenvolvimental, escalas e múltiplos informantes. A avaliação neuropsicológica tem papel complementar muito rico: mapeia suas funções executivas (atenção, memória operacional, controle inibitório, planejamento) e seus pontos fortes para guiar o tratamento, sabendo que o ambiente silencioso e estruturado do consultório pode mascarar dificuldades reais da rotina.",
              quality: "best",
              points: 2,
              feedback: "Explicação impecável! Reflete o consenso contemporâneo (como destacado por Russell Barkley e diretrizes internacionais): a avaliação neuropsicológica qualifica o perfil funcional e apoia o diagnóstico diferencial, sem substituir o raciocínio clínico."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Diagnóstico diferencial e comorbidades — ansiedade e privação de sono",
          dialogue: "Falando na minha rotina... preciso confessar que no último ano eu tenho dormido entre quatro e cinco horas por noite, tomo quatro xícaras de café depois das 16h e fico com a cabeça a mil de madrugada com medo de perder bolsas e reprovar. Na prova, às vezes me dá um branco total.",
          prompt: "Como integrar esses dados no diagnóstico diferencial neuropsicológico?",
          options: [
            {
              text: "Esses dados são fundamentais para o diagnóstico diferencial: privação crônica de sono, excesso de cafeína e ansiedade intensa comprometem diretamente o córtex pré-frontal, prejudicando atenção e memória operacional, podendo tanto mimetizar quanto agravar um TDAH. Vamos cruzar a linha do tempo para verificar o que já existia na infância antes dessa rotina de sono ruim, avaliar escalas de ansiedade e incluir investigação de causas clínicas paralelas.",
              quality: "best",
              points: 2,
              feedback: "Excelente raciocínio clínico! Diferenciar fatores confundidores (sono, estresse, ansiedade, quadros médicos) de comorbidades reais evita diagnósticos apressados e torna o plano terapêutico muito mais eficaz."
            },
            {
              text: "Então está resolvido: seu problema é apenas ansiedade universitária e falta de sono, não há mais motivo para prosseguir com a investigação de TDAH.",
              quality: "poor",
              points: 0,
              feedback: "Conclusão precipitada! Ansiedade e desregulação do sono são altamente comórbidas com TDAH (e frequentemente consequências da sobrecarga executiva); descartar o TDAH sem cruzar a história desenvolvimental é erro metodológico."
            },
            {
              text: "Quem tem TDAH costuma dormir pouco mesmo, então não precisamos nos preocupar com essas quatro horas de sono nem com o café — vamos focar só nos escores de atenção.",
              quality: "ok",
              points: 1,
              feedback: "Embora alterações de sono sejam comuns no TDAH, ignorar privação severa de sono e ansiedade distorce o desempenho nos testes neuropsicológicos e deixa sem cuidado fatores diretamente tratáveis."
            }
          ]
        },
        {
          speaker: "Lívia",
          context: "Devolutiva e plano de ação — estratégias compensatórias executivas e interface médica",
          dialogue: "Após as sessões, os dados longitudinais, escalas e perfil executivo apontaram forte hipótese de TDAH apresentação predominantemente desatenta associada a privação de sono e ansiedade situacional. O que eu posso fazer na prática a partir desta semana?",
          prompt: "Como estruturar um plano neuropsicológico prático e interdisciplinar com Lívia?",
          options: [
            {
              text: "Agora é só ter disciplina e força de vontade para largar o celular; se achar necessário, comece tomando 30 mg de psicoestimulante pela manhã e depois avise um médico.",
              quality: "poor",
              points: 0,
              feedback: "Moralizar o déficit executivo ('força de vontade') invalida o quadro, e prescrever ou sugerir posologia medicamentosa ultrapassa gravemente os limites éticos e legais da atuação em Psicologia."
            },
            {
              text: "Vamos construir um plano multimodal: na rotina, vamos 'externalizar' as funções executivas usando agenda visual única, fragmentação de trabalhos longos em microetapas com prazos curtos, timers visuais e higiene do sono gradual; somar psicoterapia focada em habilidades executivas/TCC para TDAH; e encaminhar um relatório técnico claro para avaliação médica (psiquiatra ou neurologista), que avaliará exames clínicos e eventual indicação farmacológica.",
              quality: "best",
              points: 2,
              feedback: "Plano exemplar! Integra compensações ambientais concretas baseadas no modelo de externalização das funções executivas, cuidado com sono/ansiedade, psicoterapia baseada em evidências e interface ética com a medicina."
            },
            {
              text: "Com essa hipótese levantada, o melhor é não mexer na sua rotina agora e apenas levar o relatório ao psiquiatra para iniciar medicação, porque estratégias de organização raramente funcionam no TDAH.",
              quality: "ok",
              points: 1,
              feedback: "O encaminhamento médico é pertinente, mas a medicação não ensina habilidades de planejamento nem reorganiza a rotina; diretrizes clínicas recomendam abordagem combinada com intervenções psicossociais e estratégias compensatórias."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Neuropsicologia aplicada ao TDAH em jovens adultos, você superou o mito do hiperfoco explicando a desregulação atencional e executiva, priorizou o critério desenvolvimental antes dos 12 anos e o prejuízo em múltiplos contextos, situou a avaliação neuropsicológica como recurso complementar de alta riqueza funcional, conduziu diagnóstico diferencial rigoroso frente à privação de sono e ansiedade e desenhou um plano multimodal de estratégias compensatórias com interface médica ética."
    },
    {
      id: "case-ava-laudo",
      title: "Devolutiva e Laudo Sob Pressão Externa",
      patientName: "Rafael, 36 anos (processo avaliativo)",
      patientEmoji: "📋",
      approachId: "avaliacao",
      approachName: "Avaliação Psicológica",
      difficulty: "dificil",
      summary: "Rafael, analista financeiro de 36 anos, foi encaminhado para avaliação psicológica em clínica particular no contexto de uma demanda jurídica sobre capacidade laboral e adoecimento emocional. Ao longo do processo, a advogada solicitante pressiona por documentos simplificados, resultados direcionados e cópias dos testes aplicados.",
      objective: "Aplicar com rigor ético e técnico a Resolução CFP nº 06/2019 e a Resolução CFP nº 31/2022: diferenciar Declaração, Atestado, Relatório e Laudo Psicológico, consultar o SATEPSI, recusar pressões por 'laudo pronto' e exposição de protocolos de testes, assegurar entrevista devolutiva ao avaliando e cumprir a guarda sigilosa mínima de 5 anos.",
      turns: [
        {
          speaker: "Dra. Renata (advogada solicitante)",
          context: "Escolha da modalidade documental — Resolução CFP nº 06/2019",
          dialogue: "Psicóloga, o prazo do processo está curto! Não precisa fazer toda aquela burocracia de avaliação psicológica. Me manda hoje mesmo só uma Declaração simples dizendo que o Rafael tem quadro de estresse laboral severo e está inapto para retornar ao setor dele, que já resolve para a gente.",
          prompt: "Como responder à luz das modalidades documentais previstas na Resolução CFP nº 06/2019?",
          options: [
            {
              text: "Declaração realmente não serve, mas posso emitir um Atestado Psicológico hoje mesmo depois de uma conversa rápida de vinte minutos para cumprir o seu prazo sem fazer avaliação completa.",
              quality: "ok",
              points: 1,
              feedback: "Você acertou ao recusar o uso indevido da Declaração, porém o Atestado Psicológico (Res. CFP nº 06/2019) também exige fundamentação rigorosa em processo de avaliação psicológica, não podendo ser emitido a partir de uma conversa breve."
            },
            {
              text: "Claro, se é urgente eu posso redigir uma Declaração curta informando o comparecimento dele e já registrando que ele apresenta estresse laboral e inaptidão para o setor.",
              quality: "poor",
              points: 0,
              feedback: "Infração direta à Resolução CFP nº 06/2019! A Declaração restringe-se a informar comparecimentos, horários ou acompanhamento em curso, sendo expressamente vedado registrar sintomas, situações ou estados psicológicos."
            },
            {
              text: "Pela Resolução CFP nº 06/2019, a Declaração registra apenas informações objetivas como comparecimento ou acompanhamento, sendo proibido incluir sintomas ou estados psicológicos. Atestar aptidão ou condição psicológica (Atestado) ou responder a uma demanda avaliativa complexa (Laudo Psicológico — distinto do Relatório Psicológico, que descreve atuação/acompanhamento) exige obrigatoriamente um processo completo de Avaliação Psicológica, com método técnico e prazo compatível.",
              quality: "best",
              points: 2,
              feedback: "Domínio técnico impecável da Res. CFP nº 06/2019! Você diferenciou Declaração, Atestado, Relatório e Laudo Psicológico com clareza e sustentou o tempo técnico necessário para uma avaliação ética."
            }
          ]
        },
        {
          speaker: "Colega de clínica (em supervisão de pares)",
          context: "Escolha de instrumentos — consulta obrigatória ao SATEPSI e fontes de informação (Res. CFP nº 31/2022)",
          dialogue: "Já que você vai conduzir a avaliação completa do Rafael, eu tenho aqui na minha estante um teste projetivo clássico comprado há quinze anos que os advogados adoram ver citado, além de um questionário ótimo de estresse que baixei de um blog. Quer usar na bateria?",
          prompt: "Qual conduta segue rigorosamente a Resolução CFP nº 31/2022 na seleção de instrumentos?",
          options: [
            {
              text: "Antes de escolher qualquer teste psicológico, é obrigatório consultar o SATEPSI para verificar se o instrumento tem parecer favorável e estudos normativos dentro do prazo de validade vigente. Além disso, pela Resolução CFP nº 31/2022, a avaliação deve integrar múltiplas fontes fundamentais — entrevistas, observações e testes favoráveis no SATEPSI — e não pode se apoiar em testes desfavoráveis ou questionários sem respaldo científico da internet.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A consulta atualizada ao SATEPSI é dever ético e normativo (Res. CFP nº 31/2022), garantindo validade, precisão e normas atualizadas, além da integração de múltiplas fontes fundamentais."
            },
            {
              text: "Vou dispensar o questionário do blog, mas posso usar o teste clássico de quinze anos sem checar o SATEPSI porque testes consagrados pela tradição clínica continuam válidos indefinidamente.",
              quality: "ok",
              points: 1,
              feedback: "Descartar o questionário informal foi acertado, mas na Res. CFP nº 31/2022 testes psicológicos precisam passar por revisões periódicas de normas e evidências psicométricas — instrumentos tradicionais podem estar com parecer desfavorável no SATEPSI."
            },
            {
              text: "Ótima ideia! Usar o teste antigo que os advogados reconhecem junto com o questionário do blog dá uma bateria mais robusta e convincente para o processo.",
              quality: "poor",
              points: 0,
              feedback: "Falta ética grave! Utilizar teste psicológico com parecer desfavorável no SATEPSI ou instrumento sem fundamentação científica como base de avaliação viola a Res. CFP nº 31/2022 e o Código de Ética."
            }
          ]
        },
        {
          speaker: "Dra. Renata (advogada solicitante)",
          context: "Autonomia técnica e sigilo instrumental — recusa a 'laudo pronto' e exposição de protocolos",
          dialogue: "Olha, como o nosso cliente está pagando pelos honorários, precisamos que a conclusão do laudo já confirme nexo causal absoluto com o trabalho. E mais: quero que você anexe no processo cópias escaneadas das folhas de respostas, dos cadernos de aplicação e dos crivos de correção dos testes para dar peso à prova.",
          prompt: "Como responder eticamente à pressão por conclusão direcionada e ao pedido de cópias dos protocolos dos testes?",
          options: [
            {
              text: "Como vocês estão contratando o serviço, vou redigir a conclusão na linha do nexo causal pedido e anexar as folhas de respostas preenchidas para fortalecer o processo.",
              quality: "poor",
              points: 0,
              feedback: "Dupla violação ética severa: compromete a autonomia técnica e a veracidade profissional ao produzir 'laudo sob encomenda' e viola o sigilo e a segurança dos testes psicológicos."
            },
            {
              text: "A conclusão do Laudo Psicológico decorre exclusivamente dos dados técnicos obtidos na avaliação, não podendo ser direcionada previamente por quem contrata ou solicita. Além disso, é vedado entregar a terceiros ou leigos folhas de respostas, cadernos de itens ou crivos de correção dos testes, pois isso viola o sigilo profissional e compromete a segurança e a validade dos instrumentos psicológicos; entregarei apenas o Laudo fundamentado nos limites pertinentes à demanda.",
              quality: "best",
              points: 2,
              feedback: "Posicionamento ético exemplar! Protege a independência técnica da psicóloga contra pressão externa e preserva o sigilo dos materiais restritos de testes (Código de Ética, Res. CFP nº 06/2019 e Res. CFP nº 31/2022)."
            },
            {
              text: "Não posso prometer a conclusão antes de analisar os resultados, mas para mostrar transparência técnica posso anexar as cópias dos cadernos de aplicação e folhas de respostas ao final do laudo.",
              quality: "ok",
              points: 1,
              feedback: "Manter a imparcialidade na conclusão foi correto, porém expor itens, protocolos e crivos de testes psicológicos a terceiros fere a proteção aos instrumentos restritos e o sigilo dos dados brutos."
            }
          ]
        },
        {
          speaker: "Dra. Renata (advogada solicitante)",
          context: "Entrevista devolutiva obrigatória e limites éticos da escrita do laudo",
          dialogue: "Fiquei sabendo que você concluiu o laudo. Por favor, mande o PDF direto para o meu e-mail ainda hoje e não precisa marcar encontro devolutivo com o Rafael para não atrasar. E aproveite para colocar no texto tudo o que ele contou na entrevista, inclusive os detalhes das brigas íntimas com a esposa dele.",
          prompt: "Como proceder quanto à entrevista devolutiva e ao sigilo na redação do Laudo Psicológico?",
          options: [
            {
              text: "Vou fazer a entrevista devolutiva com o Rafael antes de liberar o documento, mas vou registrar no laudo todos os detalhes das brigas conjugais dele para que nenhum dado da entrevista fique de fora.",
              quality: "ok",
              points: 1,
              feedback: "Garantir a devolutiva ao avaliando está correto, porém o Código de Ética e a Res. CFP nº 06/2019 determinam registrar apenas informações estritamente necessárias à demanda, preservando a intimidade que não guarda nexo com o objetivo avaliativo."
            },
            {
              text: "Pela Resolução CFP nº 06/2019, a entrevista devolutiva com o avaliando é parte obrigatória da entrega do resultado, garantindo ao Rafael compreender as conclusões em linguagem acessível e esclarecer dúvidas. Quanto ao conteúdo do laudo, devo incluir apenas informações estritamente pertinentes à demanda avaliada, resguardando o sigilo sobre questões conjugais íntimas sem relação com o objetivo do documento.",
              quality: "best",
              points: 2,
              feedback: "Impecável! Garante o direito do avaliando à entrevista devolutiva (Res. CFP nº 06/2019) e aplica o princípio ético da estrita pertinência e proteção da privacidade na escrita documental."
            },
            {
              text: "Como o documento é destinado ao processo conduzido pela senhora, vou enviar o PDF direto ao seu escritório hoje mesmo sem precisar fazer devolutiva com o Rafael.",
              quality: "poor",
              points: 0,
              feedback: "Desrespeita a Resolução CFP nº 06/2019, que estabelece a obrigatoriedade da entrevista devolutiva ao avaliando (ou responsável legal, quando cabível), independentemente de quem solicitou ou financiou a avaliação."
            }
          ]
        },
        {
          speaker: "Estagiário da clínica",
          context: "Guarda documental e responsabilidade ética pós-avaliação",
          dialogue: "Professora, agora que o Rafael já fez a entrevista devolutiva e assinou o protocolo de recebimento do laudo, posso triturar as folhas de respostas dos testes e apagar as anotações da avaliação para não acumular arquivo nem correr risco de vazamento?",
          prompt: "Qual orientação cumpre as normativas do CFP sobre a guarda de documentos e protocolos de avaliação psicológica?",
          options: [
            {
              text: "De jeito nenhum! Os registros documentais, protocolos de testes e cópia do laudo emitido devem ser arquivados sob sigilo rigoroso e acesso restrito por, no mínimo, cinco anos, conforme a Resolução CFP nº 06/2019 e a Resolução CFP nº 01/2009, podendo esse prazo ser ampliado por exigência legal, judicial ou necessidade técnica.",
              quality: "best",
              points: 2,
              feedback: "Correto! A guarda sigilosa pelo prazo mínimo de 5 anos (Res. CFP nº 06/2019 e Res. CFP nº 01/2009) protege tanto o avaliando quanto a rastreabilidade técnica e ética do trabalho realizado pela psicóloga."
            },
            {
              text: "Sim, pode triturar tudo hoje mesmo! Depois que o laudo é entregue e assinado, destruir os protocolos imediatamente é a melhor forma de garantir o sigilo do paciente.",
              quality: "poor",
              points: 0,
              feedback: "Violação normativa grave! O descarte imediato impede auditoria ética ou defesa técnica em eventual questionamento judicial e descumpre o prazo mínimo obrigatório de cinco anos de guarda sigilosa."
            },
            {
              text: "Guarde apenas o PDF final do laudo por um ano em uma pasta comum do computador da recepção e já pode descartar os protocolos brutos dos testes hoje.",
              quality: "ok",
              points: 1,
              feedback: "Preservar apenas o laudo por um ano em pasta acessível à recepção falha triplamente: o prazo mínimo é de 5 anos, os protocolos de avaliação integram o registro documental e o acesso deve ser estritamente sigiloso."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Avaliação Psicológica sob pressão externa, você aplicou os marcos centrais da Resolução CFP nº 06/2019, da Resolução CFP nº 31/2022 e do Código de Ética: diferenciou Declaração, Atestado, Relatório e Laudo, garantiu consulta obrigatória ao SATEPSI e uso de múltiplas fontes, sustentou autonomia técnica contra 'laudos prontos' e exposição de protocolos, realizou entrevista devolutiva protegendo informações íntimas não pertinentes e assegurou a guarda sigilosa por no mínimo cinco anos."
    },
    {
      id: "case-esc-bullying",
      title: "Turma do 8º B: Cyberbullying e Círculo de Paz",
      patientName: "Turma do 8º B (13–14 anos)",
      patientEmoji: "🎓",
      approachId: "escolar",
      approachName: "Escolar & Educação",
      difficulty: "facil",
      summary: "A psicóloga escolar é acionada pela direção após um caso grave de cyberbullying no 8º B: montagens humilhantes com a foto de Marina, de 13 anos, circularam em um grupo de mensagens da turma acompanhadas de exclusão sistemática no recreio. A gestão cogita expulsar dois estudantes para encerrar o assunto rapidamente.",
      objective: "Superar respostas meramente punitivas, realizar escuta protegida da estudante alvo, mobilizar o papel decisivo dos espectadores segundo Dan Olweus, conduzir dispositivos de Justiça Restaurativa/Círculos de Convivência e pactuar ações institucionais e familiares à luz da Lei nº 13.185/2015.",
      turns: [
        {
          speaker: "Diretora Cláudia",
          context: "Leitura institucional — superando a resposta exclusivamente punitiva",
          dialogue: "Psicóloga, descobrimos os dois alunos do 8º B que editaram a foto da Marina no grupo de mensagens. Minha vontade é suspender os dois hoje mesmo, sugerir transferência e dar uma bronca geral na turma no pátio para acabar com esse problema até sexta-feira!",
          prompt: "Como posicionar a atuação da Psicologia Escolar diante dessa demanda punitiva imediata?",
          options: [
            {
              text: "Acho que estamos exagerando um pouco, diretora. Montagens e apelidos em grupo de celular fazem parte da adolescência no 8º ano; se a Marina sair do grupo, em duas semanas todo mundo esquece.",
              quality: "poor",
              points: 0,
              feedback: "Naturalizar cyberbullying como 'coisa de adolescente' invisibiliza uma forma grave de violência sistemática, desprotege a estudante alvo e omite a responsabilidade legal e educativa da escola."
            },
            {
              text: "Concordo com a suspensão imediata dos dois autores como medida principal; depois eu chamo a Marina para sessões individuais na minha sala para ela aprender a se defender melhor.",
              quality: "ok",
              points: 1,
              feedback: "Garantir consequência aos autores e apoiar Marina tem intenção protetiva, porém focar apenas na punição individual e no 'fortalecimento' isolado da vítima não transforma a cultura grupal que sustenta o cyberbullying."
            },
            {
              text: "A gravidade da situação exige proteção imediata para a Marina e responsabilização clara, mas responder apenas com punição ou expulsão costuma deslocar o conflito para fora dos olhos da escola sem mudar a dinâmica do grupo. Proponho atuarmos de forma sistêmica: escuta protegida com a Marina, responsabilização educativa dos envolvidos, trabalho coletivo com o 8º B e alinhamento com professores e famílias.",
              quality: "best",
              points: 2,
              feedback: "Excelente leitura institucional! A Psicologia Escolar crítica supera o binômio 'omissão vs. punição excludente', combinando proteção imediata, responsabilização educativa e transformação das relações coletivas."
            }
          ]
        },
        {
          speaker: "Marina (aluna alvo, 13 anos)",
          context: "Escuta protegida — acolhimento sem culpabilização nem revitimização",
          dialogue: "Eu não quero voltar para aquela sala nunca mais... Todo mundo riu das figurinhas com a minha cara no grupo. Se a escola chamar os meninos, eu tenho medo de ficar pior ainda. Às vezes eu acho que a culpa foi minha por ter postado uma foto sorrindo no meu perfil.",
          prompt: "Como conduzir a escuta protegida de Marina neste momento?",
          options: [
            {
              text: "Marina, quero deixar muito claro antes de qualquer coisa: a culpa não é sua em nada — postar uma foto sua nunca justifica humilhação ou violência. O que você está sentindo faz todo sentido. Vamos combinar juntas medidas imediatas para você se sentir segura na escola, conversar com sua família com seu conhecimento e conduzir os próximos passos sem expor você a nenhum confronto constrangedor.",
              quality: "best",
              points: 2,
              feedback: "Acolhimento exemplar! Você desculpabilizou Marina explicitamente, validou seu sofrimento, garantiu previsibilidade e proteção concreta e evitou qualquer exposição revitimizante."
            },
            {
              text: "Você precisa ser forte, voltar para a sala de cabeça erguida e fingir que não ligou para as figurinhas; quando eles virem que você não chora, vão perder a graça e parar sozinhos.",
              quality: "poor",
              points: 0,
              feedback: "Transferir para a vítima a responsabilidade de 'suportar' a agressão agrava o desamparo, não interrompe o cyberbullying (que tem alcance contínuo) e falha no dever institucional de proteção."
            },
            {
              text: "Que bom que você desabafou! Para resolvermos logo, vou chamar os dois colegas aqui na sala hoje à tarde para ficarem frente a frente com você, pedirem desculpas e vocês apertarem as mãos.",
              quality: "ok",
              points: 1,
              feedback: "Embora busque reparação rápida, impor mediação face a face forçada em situação de assimetria de poder e sofrimento agudo pode intimidar e revitimizar a aluna alvo."
            }
          ]
        },
        {
          speaker: "Coordenação Pedagógica",
          context: "Dinâmica grupal — o papel decisivo dos espectadores segundo Dan Olweus",
          dialogue: "Olhando o relato da turma, vimos que só dois meninos criaram a montagem, mas uns vinte colegas reagiram com risadas, encaminharam no privado ou viram tudo calados com medo de virarem o próximo alvo. Como só dois criaram a imagem, devemos trabalhar apenas com esses dois?",
          prompt: "Como fundamentar a intervenção coletiva a partir do modelo de Dan Olweus sobre os espectadores?",
          options: [
            {
              text: "Sim, só os dois que editaram a foto cometeram bullying; os outros vinte apenas assistiram ou riram, então não faz sentido envolver o restante da turma no trabalho.",
              quality: "ok",
              points: 1,
              feedback: "Ignorar os colegas que reforçaram ou se calaram deixa intacta a engrenagem social que recompensa o agressor e isola quem sofre a violência."
            },
            {
              text: "Pelo modelo de Dan Olweus, o bullying e o cyberbullying são fenômenos essencialmente grupais sustentados pela plateia de espectadores — tanto quem ri e repassa (reforçadores) quanto quem silencia por medo (observadores passivos). Quando fortalecemos a maioria espectadora para retirar o aplauso social, apoiar de forma segura quem sofre e acionar adultos de referência, a violência perde sua recompensa e o clima da turma muda profundamente.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Dan Olweus demonstrou que mobilizar a maioria espectadora é uma das alavancas mais potentes na prevenção e interrupção do bullying escolar."
            },
            {
              text: "Já que quase todo mundo estava no grupo, o melhor é cancelar o recreio e a excursão do 8º B inteiro por um mês para que todos sintam o peso da punição coletiva.",
              quality: "poor",
              points: 0,
              feedback: "Punições coletivas indiscriminadas costumam gerar raiva contra a gestão e ressentimento direcionado justamente à vítima ('perdemos a excursão por culpa dela'), piorando a exclusão."
            }
          ]
        },
        {
          speaker: "Professora regente do 8º B",
          context: "Intervenção coletiva — Justiça Restaurativa e Círculos de Convivência",
          dialogue: "Os alunos estão muito agitados e divididos em panelinhas. Como podemos conversar com o 8º B inteiro sem transformar a aula em um tribunal de acusações nem fingir que nada grave aconteceu?",
          prompt: "Qual dispositivo grupal promove responsabilização educativa e reconstrução do clima escolar?",
          options: [
            {
              text: "Vamos projetar na lousa os prints das figurinhas ofensivas e apontar quem riu de cada mensagem para que a turma inteira sinta vergonha do que fez.",
              quality: "poor",
              points: 0,
              feedback: "Expor os conteúdos ofensivos e constranger alunos publicamente revitimiza Marina, alimenta espetacularização e reproduz a própria lógica de humilhação que se pretende combater."
            },
            {
              text: "Podemos conduzir um Círculo de Construção de Paz inspirado na Justiça Restaurativa: organizamos a turma em roda com combinados claros de escuta, respeito e não exposição, refletindo sobre impactos reais da convivência presencial e digital, promovendo responsabilização ativa e construindo juntos acordos de cuidado e reparação — sempre respeitando a voluntariedade e a proteção da Marina.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Os Círculos de Convivência / Justiça Restaurativa deslocam o foco da punição estigmatizante para a compreensão do dano, a responsabilização consciente e a coautoria de pactos de respeito."
            },
            {
              text: "Vou preparar uma palestra expositiva de cinquenta minutos lendo artigos sobre crimes virtuais para dar um choque de realidade neles enquanto ficam em silêncio nas carteiras.",
              quality: "ok",
              points: 1,
              feedback: "Informar sobre consequências legais tem valor pontual, mas palestras expositivas e amedrontadoras raramente promovem empatia, escuta mútua ou transformação duradoura das normas do grupo."
            }
          ]
        },
        {
          speaker: "Diretora Cláudia (reunião com gestão e famílias)",
          context: "Pactuação institucional e marco legal — Lei nº 13.185/2015",
          dialogue: "Os círculos trouxeram conversas muito maduras e a Marina já conseguiu retornar com apoio da turma. Agora, alguns pais argumentam que o grupo de mensagens era fora da escola e que não há mais o que fazer depois desta semana. Como estruturar o compromisso contínuo da instituição?",
          prompt: "Como orientar a gestão escolar e as famílias com base na Lei nº 13.185/2015?",
          options: [
            {
              text: "A Lei nº 13.185/2015 inclui expressamente o cyberbullying e determina que as escolas assegurem medidas contínuas de conscientização, prevenção, diagnose e combate à intimidação sistemática, evitando o quanto possível a punição meramente excludente e priorizando ações pedagógicas. Vamos pactuar formação docente, canal seguro de acolhimento, diálogo corresponsável com as famílias de todos os envolvidos e acompanhamento contínuo do clima escolar.",
              quality: "best",
              points: 2,
              feedback: "Fechamento rigoroso! Articula o marco legal brasileiro (Lei nº 13.185/2015 — Programa de Combate à Intimidação Sistemática) a uma política escolar permanente de convivência e corresponsabilidade família-escola."
            },
            {
              text: "Como o episódio do 8º B já acalmou, basta pedir aos pais dos dois autores que assinem uma ata de advertência na secretaria e encerrar o projeto escolar sobre o tema.",
              quality: "ok",
              points: 1,
              feedback: "Formalizar conversas com as famílias tem sua função, mas encerrar o trabalho após o apagamento do foco agudo contraria o caráter contínuo e preventivo preconizado pela Lei nº 13.185/2015."
            },
            {
              text: "Os pais têm razão: se as mensagens foram enviadas pelo celular fora do horário de aula, a escola deve registrar que não tem competência nem responsabilidade sobre o cyberbullying.",
              quality: "poor",
              points: 0,
              feedback: "Equívoco legal e pedagógico! A Lei nº 13.185/2015 abrange explicitamente a intimidação sistemática na rede mundial de computadores (cyberbullying), especialmente quando envolve a comunidade escolar e impacta o ambiente educativo."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia Escolar e Educacional, você construiu uma resposta sistêmica e restaurativa ao cyberbullying: superou a lógica meramente punitiva, protegeu e desculpabilizou a estudante alvo, mobilizou o papel estratégico dos espectadores segundo Dan Olweus, utilizou dispositivos de Justiça Restaurativa (Círculos de Paz) e consolidou uma pactuação contínua entre escola e famílias alinhada à Lei nº 13.185/2015."
    },
    {
      id: "case-des-envelhecimento",
      title: "Dona Tereza e os Novos Planos aos 72",
      patientName: "Dona Tereza, 72 anos",
      patientEmoji: "🌿",
      approachId: "desenvolvimento",
      approachName: "Desenvolvimento",
      difficulty: "facil",
      summary: "Dona Tereza, ex-bibliotecária de 72 anos, aposentada recentemente, comparece à clínica trazida pelo filho superprotetor, Eduardo, de 44 anos. Preocupado após a mãe esquecer nomes de atores e demorar um pouco mais para aprender um novo aplicativo bancário, Eduardo teme 'início de demência' e quer assumir suas finanças e cancelar suas aulas de espanhol.",
      objective: "Distinguir senescência de senilidade na perspectiva do desenvolvimento ao longo do curso de vida (life-span), enfrentar o etarismo familiar preservando autonomia, aplicar o modelo SOC de Paul Baltes (seleção, otimização e compensação), valorizar vínculos pela Teoria da Seletividade Socioemocional de Carstensen e fortalecer projetos de vida.",
      turns: [
        {
          speaker: "Eduardo (filho, 44 anos)",
          context: "Avaliação desenvolvimental — diferenciando senescência e senilidade",
          dialogue: "Psicóloga, eu trouxe minha mãe porque estou muito preocupado. Aos 72 anos ela esqueceu duas vezes o nome de uma atriz na novela e demorou bem mais para aprender o aplicativo novo do banco. Ela ainda cozinha, lê livros e paga as contas direitinho, mas essa lentidão já é começo de demência, não é?",
          prompt: "Como responder diferenciando senescência e senilidade na Psicologia do Desenvolvimento?",
          options: [
            {
              text: "Fique tranquilo, Eduardo: qualquer esquecimento depois dos 70 anos é totalmente normal da idade e nunca precisa de acompanhamento ou atenção clínica.",
              quality: "ok",
              points: 1,
              feedback: "Acalmar o alarme imediato ajuda, mas generalizar que todo esquecimento é 'normal' sem explicar o critério de funcionalidade pode atrasar a identificação de sinais reais de declínio patológico caso surjam no futuro."
            },
            {
              text: "É compreensível sua preocupação, Eduardo, mas precisamos diferenciar senescência de senilidade. Na senescência — o envelhecimento natural e saudável — é esperado haver leve lentificação no processamento e pequenas falhas benignas para evocar nomes, mantendo intactas a autonomia e a aprendizagem. Já a senilidade envolve processos patológicos, como demências, com declínio progressivo que compromete a funcionalidade cotidiana — o que não parece ser o retrato que vocês descrevem, embora check-ups clínicos de rotina sejam sempre bem-vindos.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Diferenciar senescência (envelhecimento normativo com preservação funcional e plasticidade) de senilidade (declínio patológico com perda de autonomia) combate a patologização do envelhecimento com rigor técnico."
            },
            {
              text: "Sim, aos 72 anos esquecer nomes de atores e demorar para aprender aplicativos já são indícios claros de demência inicial; o mais seguro é começar a retirar a autonomia dela agora.",
              quality: "poor",
              points: 0,
              feedback: "Erro técnico e estigmatizante! Leve lentificação de processamento e fenômeno 'na ponta da língua' sem prejuízo funcional são típicos da senescência normal e não justificam presumir demência nem restringir autonomia."
            }
          ]
        },
        {
          speaker: "Dona Tereza (após interrupção de Eduardo)",
          context: "Enfrentamento do etarismo — preservando protagonismo e autonomia da pessoa idosa",
          dialogue: "Eduardo responde por ela novamente: 'Eu amo minha mãe, doutora, por isso já falei que vou cancelar a aula de espanhol, ficar com o cartão dela e trazê-la para morar comigo só descansando na frente da TV'. Dona Tereza suspira e murmura: 'Parece que fiz 72 anos e de repente virei criança sem direito de opinar sobre a minha própria vida'.",
          prompt: "Como intervir diante do etarismo superprotetor e resgatar o protagonismo de Dona Tereza?",
          options: [
            {
              text: "Eduardo, vamos combinar entre nós dois como vai ficar a agenda da sua mãe e os horários do cartão bancário, porque na idade dela é mais prático decidirmos juntos por ela.",
              quality: "poor",
              points: 0,
              feedback: "Reproduz o etarismo institucional dentro do próprio consultório! Falar 'sobre' a pessoa idosa ignorando sua voz anula sua dignidade e reforça a infantilização."
            },
            {
              text: "Eduardo, o senhor precisa sair da sala agora porque está sendo autoritário e sufocando a sua mãe; não vou permitir que você controle a vida dela.",
              quality: "ok",
              points: 1,
              feedback: "Defender o espaço de Dona Tereza é importante, porém confrontar Eduardo de modo hostil e expulsá-lo sem mediar o medo subjacente ao cuidado pode gerar ruptura familiar."
            },
            {
              text: "Dona Tereza, a sua voz é central aqui e eu quero ouvir o que a senhora deseja para a sua rotina. Eduardo, dá para perceber que sua intenção nasce do carinho e do medo de vê-la em risco, mas existe uma forma sutil de etarismo — o etarismo benevolente — em que a superproteção infantiliza a pessoa idosa e retira sua autonomia, o que ironicamente aumenta a tristeza e o declínio funcional. Vamos construir um cuidado que apoie sem substituir as decisões dela?",
              quality: "best",
              points: 2,
              feedback: "Intervenção primorosa! Você devolveu o protagonismo a Dona Tereza, reconheceu o afeto de Eduardo sem validar o controle, nomeou o etarismo benevolente e vinculou autonomia à saúde mental no envelhecimento."
            }
          ]
        },
        {
          speaker: "Dona Tereza",
          context: "Desenvolvimento life-span — aplicando o Modelo SOC de Paul Baltes",
          dialogue: "Obrigada por me ouvir! Eu quero muito continuar ativa, mas sendo honesta comigo mesma, eu percebo que não tenho mais o mesmo fôlego dos 40 anos para fazer cinco compromissos num dia só, e às vezes me atrapalho com tantas senhas diferentes no celular. Isso quer dizer que devo desistir das minhas metas?",
          prompt: "Como aplicar o Modelo SOC de Paul Baltes (Seleção, Otimização e Compensação) ao cotidiano de Dona Tereza?",
          options: [
            {
              text: "De forma alguma! Na Psicologia do Desenvolvimento ao longo da vida, Paul Baltes descreve o Modelo SOC para um envelhecimento bem-sucedido: Seleção (escolher com prioridade o que mais faz sentido hoje, como o espanhol e o coral, abrindo mão do excesso), Otimização (investir energia e prática nessas escolhas nos horários em que a senhora se sente mais disposta) e Compensação (usar apoios inteligentes diante de limites naturais, como um caderno organizado de passo a passo para o celular, fonte maior e lembretes).",
              quality: "best",
              points: 2,
              feedback: "Aplicação impecável do Modelo SOC de Baltes! Mostra que envelhecer bem envolve gerir ganhos e perdas com sabedoria adaptativa, preservando metas significativas através de seleção, otimização e compensação."
            },
            {
              text: "Para provar ao seu filho que não envelheceu, a senhora deve manter exatamente os cinco compromissos por dia no mesmo ritmo dos 40 anos, sem usar anotações nem lembretes.",
              quality: "ok",
              points: 1,
              feedback: "Incentivar atividade é positivo, mas negar os limites fisiológicos naturais e recusar estratégias compensatórias gera exaustão e frustração desnecessárias."
            },
            {
              text: "Se cinco atividades já cansam e as senhas confundem, talvez seja mais prudente abandonar o espanhol e o celular para focar apenas em tarefas domésticas bem simples.",
              quality: "poor",
              points: 0,
              feedback: "Desestimular desafios cognitivos e projetos significativos contraria a perspectiva life-span e reduz a reserva cognitiva e o senso de autoeficácia de Dona Tereza."
            }
          ]
        },
        {
          speaker: "Dona Tereza",
          context: "Vínculos e afetividade — Teoria da Seletividade Socioemocional de Laura Carstensen",
          dialogue: "Outra coisa que o Eduardo estranha é que, quando eu era mais jovem, adorava festas enormes com dezenas de colegas. Hoje eu prefiro almoços tranquilos com três amigas queridas e o grupo do coral, e recuso convites barulhentos com gente com quem não tenho afinidade. Ele acha que isso é sinal de isolamento e depressão.",
          prompt: "Como interpretar essa mudança nos vínculos sociais à luz da Teoria da Seletividade Socioemocional de Carstensen?",
          options: [
            {
              text: "Reduzir o número de contatos sociais depois dos 70 anos é um critério diagnóstico claro de depressão geriátrica; precisamos investigar imediatamente esse isolamento.",
              quality: "poor",
              points: 0,
              feedback: "Equívoco conceitual! Diminuição do tamanho da rede social acompanhada de alto prazer e investimento em vínculos íntimos não caracteriza depressão, mas uma reorganização emocional saudável."
            },
            {
              text: "Pela Teoria da Seletividade Socioemocional de Laura Carstensen, conforme o horizonte temporal passa a ser sentido como mais valioso ao longo da vida, é natural e adaptativo priorizar a qualidade emocional dos vínculos em vez da quantidade de contatos. Escolher investir tempo em amigas próximas e no coral que trazem afeto e significado fortalece a regulação emocional — o que é muito diferente de isolamento depressivo com perda de prazer.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Teoria da Seletividade Socioemocional explica por que pessoas idosas saudáveis afinam sua rede social para priorizar intimidade, sentido e bem-estar emocional."
            },
            {
              text: "Mesmo preferindo encontros pequenos, a senhora deveria se forçar a ir a festas grandes toda semana para fazer dezenas de conhecidos novos e manter a mesma agenda social da juventude.",
              quality: "ok",
              points: 1,
              feedback: "Valorizar socialização é válido, mas impor padrões sociais típicos de outras fases da vida ignora a seletividade emocional saudável descrita por Carstensen."
            }
          ]
        },
        {
          speaker: "Dona Tereza (e Eduardo)",
          context: "Fechamento — projetos de vida, generatividade e pactuação familiar respeitosa",
          dialogue: "Dona Tereza sorri animada: 'Além do espanhol e do coral, estou pensando em abrir uma oficina voluntária de leitura na biblioteca do bairro!'. Eduardo respira aliviado e pergunta: 'Psicóloga, como eu posso apoiar esses projetos da minha mãe sem voltar a sufocá-la?'",
          prompt: "Como encerrar fortalecendo os projetos de vida de Dona Tereza e pactuando uma relação familiar saudável?",
          options: [
            {
              text: "Dona Tereza, para evitar novos atritos, talvez seja mais fácil a senhora organizar a oficina de leitura sem contar os detalhes ao Eduardo.",
              quality: "ok",
              points: 1,
              feedback: "Proteger a autonomia da mãe é importante, porém estimular segredo em vez de comunicação transparente perde a chance de transformar o vínculo familiar agora que Eduardo se mostrou aberto a aprender."
            },
            {
              text: "A oficina de leitura parece um compromisso pesado demais para quem já tem 72 anos; o ideal nesta fase é descansar e evitar assumir responsabilidades novas na comunidade.",
              quality: "poor",
              points: 0,
              feedback: "Visão etarista que ignora o papel protetor do propósito de vida, da generatividade e da participação comunitária na saúde física, cognitiva e emocional no envelhecimento."
            },
            {
              text: "Que projeto lindo, Dona Tereza! Compartilhar sua experiência de bibliotecária numa oficina de leitura fortalece o propósito de vida, a generatividade e a saúde cognitiva — mostrando que o desenvolvimento continua em todo o ciclo vital. Eduardo, a melhor forma de apoiar é perguntar antes de agir: respeitar a autonomia decisória e financeira dela, oferecer ajuda pontual quando ela solicitar (como revisar juntos um passo do aplicativo sem tomar o controle) e celebrar com ela suas novas conquistas.",
              quality: "best",
              points: 2,
              feedback: "Fechamento inspirador e rigoroso! Valoriza projetos de vida e generatividade no envelhecimento ativo, consolida o respeito à autonomia decisória e traduz o cuidado filial em parceria saudável."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de Psicologia do Desenvolvimento voltada ao envelhecimento saudável, você diferenciou senescência de senilidade sem patologizar a velhice, enfrentou o etarismo benevolente devolvendo protagonismo a Dona Tereza, aplicou o Modelo SOC de Paul Baltes (Seleção, Otimização e Compensação), esclareceu a priorização de vínculos íntimos pela Teoria da Seletividade Socioemocional de Laura Carstensen e fortaleceu projetos de vida com pactuação familiar respeitosa."
    }
  );
})();
