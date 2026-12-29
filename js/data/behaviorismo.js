(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};

  window.PsicoQuest.questionsByLevel["beh-teoria-condicionamento"] = [
    {
      id: "beh-teoria-condicionamento-01",
      difficulty: "facil",
      question: "Nos experimentos clássicos de Ivan Pavlov com cães, a carne colocada na boca do animal provoca salivação automática, sem necessidade de pareamento prévio. Na terminologia do condicionamento respondente, a carne e essa salivação inicial correspondem, respectivamente, a:",
      options: [
        "Estímulo condicionado (EC) e resposta condicionada (RC) adquiridos por associação.",
        "Estímulo incondicionado (EI) e resposta incondicionada (RI) de base filogenética.",
        "Estímulo discriminativo (Sd) e resposta operante selecionada pelas consequências.",
        "Estímulo neutro (EN) e resposta preparatória eliciada após múltiplos emparelhamentos."
      ],
      correctIndex: 1,
      explanation: "Para Pavlov (1927), o EI elicia naturalmente a RI devido à história evolutiva da espécie, dispensando aprendizagem prévia. O erro comum é confundi-los com EC e RC, que só surgem após pareamentos contingentes com o EI."
    },
    {
      id: "beh-teoria-condicionamento-02",
      difficulty: "facil",
      question: "No paradigma pavloviano contemporâneo, qual condição faz um estímulo inicialmente neutro (como um som) passar a funcionar como estímulo condicionado (EC) capaz de eliciar uma resposta condicionada?",
      options: [
        "Apresentá-lo isoladamente em sessões repetidas até gerar habituação fisiológica estável.",
        "Retirá-lo imediatamente após uma resposta motora voluntária para fortalecer o comportamento.",
        "Pareá-lo de modo contingente e preditivo com um estímulo incondicionado (EI) relevante.",
        "Apresentá-lo sempre após o estímulo incondicionado para suprimir reflexos biológicos inatos."
      ],
      correctIndex: 2,
      explanation: "Pavlov (1927) e Rescorla (1988) mostraram que o EN torna-se EC ao estabelecer relação contingente e preditiva com o EI. A apresentação isolada apenas gera habituação, enquanto retirar estímulos após respostas é operante."
    },
    {
      id: "beh-teoria-condicionamento-03",
      difficulty: "medio",
      question: "Um paciente em tratamento oncológico cuja quimioterapia produz náusea intensa passa a sentir enjoo forte apenas ao sentir o cheiro do corredor da clínica, antes da infusão. Na análise comportamental, o cheiro da clínica e esse enjoo antecipatório são, respectivamente:",
      options: [
        "Estímulo condicionado (EC) e resposta condicionada (RC) respondente.",
        "Estímulo incondicionado (EI) e resposta incondicionada (RI) biológica.",
        "Estímulo discriminativo (Sd) e resposta operante de fuga antecipatória.",
        "Operação estabelecedora (OE) e comportamento governado por regras verbais."
      ],
      correctIndex: 0,
      explanation: "Ao ser pareado repetidamente com a droga emetogênica (EI) que provoca náusea (RI), o cheiro ambiental torna-se EC e elicia o enjoo antecipatório (RC). Não é resposta operante nem Sd, pois a náusea é reflexa e involuntária."
    },
    {
      id: "beh-teoria-condicionamento-04",
      difficulty: "medio",
      question: "Após ser mordida por um cão pastor alemão, uma criança passa a apresentar taquicardia e choro intenso não só diante dessa raça, mas também diante de cães pequenos e dóceis de outras raças. Esse fenômeno respondente é denominado:",
      options: [
        "Discriminação respondente entre estímulos sinalizadores de ameaça.",
        "Extinção respondente incompleta diante de novos estímulos ambientais.",
        "Recuperação espontânea do reflexo defensivo após intervalo de repouso.",
        "Generalização de estímulos a partir do estímulo condicionado original."
      ],
      correctIndex: 3,
      explanation: "Na generalização de estímulos (Pavlov, 1927), estímulos fisicamente semelhantes ao EC original também passam a eliciar a RC sem pareamento direto com o EI. A discriminação é o processo oposto de responder seletivamente."
    },
    {
      id: "beh-teoria-condicionamento-05",
      difficulty: "medio",
      question: "Em um procedimento de laboratório, um som agudo é sempre seguido de alimento, enquanto um som grave é apresentado repetidas vezes sem alimento. Após dezenas de tentativas, o animal saliva apenas diante do som agudo. Esse resultado ilustra:",
      options: [
        "Generalização respondente ampliada entre sinais auditivos próximos.",
        "Discriminação de estímulos construída por pareamento diferencial.",
        "Condicionamento operante mantido em esquema de razão fixa constante.",
        "Recuperação espontânea da resposta incondicionada após pausa longa."
      ],
      correctIndex: 1,
      explanation: "Na discriminação respondente (Pavlov, 1927), o organismo passa a emitir a RC seletivamente diante do EC pareado ao EI e deixa de responder ao estímulo não pareado. A generalização faria o cão salivar para ambos os sons."
    },
    {
      id: "beh-teoria-condicionamento-06",
      difficulty: "facil",
      question: "No condicionamento clássico, qual procedimento caracteriza rigorosamente a extinção respondente de uma resposta emocional ou fisiológica condicionada?",
      options: [
        "Apresentar um estímulo aversivo contingente toda vez que a resposta surgir.",
        "Impedir definitivamente qualquer contato com o estímulo condicionado por meses.",
        "Apresentar repetidamente o estímulo condicionado (EC) na ausência do EI.",
        "Substituir o estímulo incondicionado por um reforçador secundário generalizado."
      ],
      correctIndex: 2,
      explanation: "A extinção respondente ocorre quando o EC é exposto repetidamente sem ser seguido pelo EI, enfraquecendo gradualmente a força da RC (Pavlov, 1927). Evitar totalmente o EC apenas preserva o condicionamento sem extingui-lo."
    },
    {
      id: "beh-teoria-condicionamento-07",
      difficulty: "medio",
      question: "Após a extinção completa da salivação condicionada diante de uma campainha, o cão permanece dias sem ir ao laboratório. Ao retornar e ouvir o mesmo som sem alimento, volta a salivar brevemente em menor intensidade. Esse fenômeno denomina-se:",
      options: [
        "Recuperação espontânea da resposta condicionada.",
        "Contracondicionamento recíproco por intervalo livre.",
        "Generalização secundária de estímulos condicionados.",
        "Recondicionamento operante por reforço intermitente."
      ],
      correctIndex: 0,
      explanation: "A recuperação espontânea (Pavlov, 1927) é o retorno temporário de uma RC extinta após um período de pausa, provando que a extinção inibe — e não apaga — a aprendizagem original. Não se trata de contracondicionamento."
    },
    {
      id: "beh-teoria-condicionamento-08",
      difficulty: "facil",
      question: "Qual proposição epistemológica caracteriza com maior fidelidade o Behaviorismo Metodológico lançado por John B. Watson em seu manifesto de 1913?",
      options: [
        "A psicologia deve investigar conflitos inconscientes por meio da associação livre.",
        "Os eventos privados constituem o objeto principal, analisados pela introspecção.",
        "A conduta humana decorre de forças hereditárias imutáveis e instintos fixos.",
        "A psicologia científica deve estudar o comportamento observável, rejeitando a introspecção."
      ],
      correctIndex: 3,
      explanation: "No manifesto de 1913, Watson propôs alinhar a psicologia às ciências naturais, elegendo o comportamento publicamente observável como objeto e descartando a introspecção por falta de consenso objetivo e replicabilidade."
    },
    {
      id: "beh-teoria-condicionamento-09",
      difficulty: "facil",
      question: "No célebre estudo do Pequeno Albert (Watson e Rayner, 1920), hoje eticamente inaceitável, qual procedimento produziu o medo condicionado do bebê diante de um rato branco?",
      options: [
        "Retirar os brinquedos prediletos do bebê sempre que ele se aproximava do rato.",
        "Emparelhar a presença do rato branco a um ruído metálico súbito e assustador.",
        "Aplicar isolamento temporário toda vez que a criança chorava diante de animais.",
        "Oferecer alimento apenas quando a criança se afastava de objetos brancos felpudos."
      ],
      correctIndex: 1,
      explanation: "Watson e Rayner parearam o rato branco (EN) com o golpe de martelo em uma barra de aço (EI) que eliciava sobressalto e choro (RI), convertendo o animal em EC de medo. Retirar brinquedos seria punição negativa operante."
    },
    {
      id: "beh-teoria-condicionamento-10",
      difficulty: "dificil",
      question: "Qual diferença filosófica separa o Behaviorismo Radical de B. F. Skinner (1945, 1974) do Behaviorismo Metodológico inaugurado por John B. Watson?",
      options: [
        "Skinner excluiu pensamentos e sentimentos da ciência, enquanto Watson os analisava.",
        "Skinner restringiu o comportamento ao modelo reflexo S-R, recusando consequências.",
        "Skinner incluiu eventos privados como comportamentos legítimos sujeitos às mesmas leis.",
        "Skinner tratou emoções internas como causas mentais autônomas do comportamento público."
      ],
      correctIndex: 2,
      explanation: "Em 'The Operational Analysis of Psychological Terms' (1945) e 'About Behaviorism' (1974), Skinner rompeu com Watson ao incluir eventos privados na ciência, mas recusando o mentalismo que os trata como causas autônomas."
    },
    {
      id: "beh-teoria-condicionamento-11",
      difficulty: "dificil",
      question: "Na epistemologia do Behaviorismo Radical de Skinner (1953, 1974), como devem ser analisados eventos privados como pensar em silêncio, imaginar ou sentir angústia?",
      options: [
        "Como comportamentos sob a pele explicados pela história de interação ambiental.",
        "Como causas iniciadoras internas que explicam de modo final as ações públicas.",
        "Como entidades imateriais fora do alcance de qualquer investigação científica.",
        "Como reflexos filogenéticos imutáveis que não sofrem influência da cultura verbal."
      ],
      correctIndex: 0,
      explanation: "Para Skinner (1974), eventos privados têm a mesma natureza física dos públicos, diferindo apenas na acessibilidade restrita ao sujeito. Tratá-los como causas finais recai no mentalismo, encerrando a busca das contingências."
    },
    {
      id: "beh-teoria-condicionamento-12",
      difficulty: "medio",
      question: "Qual formulação diferencia com maior precisão técnica o comportamento respondente (Pavlov) do comportamento operante (Skinner)?",
      options: [
        "O respondente ocorre apenas em nível consciente; o operante ocorre fora da consciência.",
        "O respondente recruta músculos esqueléticos; o operante envolve somente glândulas.",
        "O respondente depende de reforço condicionado; o operante depende de estímulos neutros.",
        "O respondente é eliciado por antecedentes; o operante é selecionado por consequências."
      ],
      correctIndex: 3,
      explanation: "Segundo Skinner (1953), respostas respondentes (autonômicas/reflexas) são eliciadas por estímulos antecedentes (S->R), enquanto respostas operantes são emitidas e têm sua probabilidade futura selecionada pelas consequências."
    },
    {
      id: "beh-teoria-condicionamento-13",
      difficulty: "medio",
      question: "Assinale a alternativa que apresenta, nessa ordem exata, um exemplo de comportamento respondente e um exemplo de comportamento operante:",
      options: [
        "Estudar para uma prova difícil e abrir o guarda-chuva quando começa a chover.",
        "Lacrimejar ao cortar cebola e colocar óculos escuros ao sair sob sol intenso.",
        "Pedir um copo de água com sede e responder a uma mensagem urgente no celular.",
        "Contrair a pupila diante de luz forte e suar intensamente em um dia muito quente."
      ],
      correctIndex: 1,
      explanation: "Lacrimejar frente ao vapor da cebola é um reflexo eliciado (respondente), enquanto colocar óculos escuros é um operante mantido por reforço negativo (reduzir o ofuscamento). Na última opção, ambos são reflexos respondentes."
    },
    {
      id: "beh-teoria-condicionamento-14",
      difficulty: "dificil",
      question: "Na Análise do Comportamento (Skinner, 1953), qual critério define rigorosamente se uma consequência ambiental atuou como reforçamento?",
      options: [
        "O fato de a consequência ser socialmente valorizada ou considerada agradável.",
        "A intenção educativa ou benevolente da pessoa que apresentou a consequência.",
        "O aumento ou manutenção da probabilidade futura da classe de respostas emitida.",
        "A entrega imediata de um estímulo físico tangível logo após a emissão da ação."
      ],
      correctIndex: 2,
      explanation: "O reforçamento é definido estritamente por sua função — fortalecer a probabilidade futura da classe de respostas — e não por intenções ou valoração cultural (Skinner, 1953). Uma bronca pode reforçar se aumentar o comportamento."
    },
    {
      id: "beh-teoria-condicionamento-15",
      difficulty: "facil",
      question: "Uma analista entrega relatórios revisados antes do prazo e passa a receber elogios públicos e bonificações mensais; nos trimestres seguintes, sua frequência de entregas antecipadas cresce. Essa contingência exemplifica:",
      options: [
        "Reforçamento positivo por adição de estímulos reforçadores.",
        "Reforçamento negativo por eliminação de exigência aversiva.",
        "Punição positiva por exposição a avaliação pública frequente.",
        "Extinção operante por suspensão de metas de desempenho fixas."
      ],
      correctIndex: 0,
      explanation: "Houve apresentação (adição) de consequências contingentes à resposta com consequente aumento na frequência futura do comportamento — definição clássica de reforçamento positivo (Skinner, 1953), distinto da remoção aversiva."
    },
    {
      id: "beh-teoria-condicionamento-16",
      difficulty: "facil",
      question: "Na terminologia técnica da Análise do Comportamento, qual operação ambiental e qual efeito definem com exatidão o reforçamento negativo?",
      options: [
        "Acrescentar uma consequência aversiva após o erro para suprimir respostas futuras.",
        "Retirar um privilégio valorizado após a resposta para reduzir sua recorrência futura.",
        "Suspender o reforçador mantenedor de uma ação até que sua frequência caia à base.",
        "Remover, atenuar ou adiar um evento aversivo, fortalecendo a resposta que o fez."
      ],
      correctIndex: 3,
      explanation: "Em Skinner (1953), 'negativo' indica subtração/evitação de estímulo e 'reforçamento' indica aumento da probabilidade futura da resposta. O erro mais frequente é confundir reforço negativo com punição positiva ou negativa."
    },
    {
      id: "beh-teoria-condicionamento-17",
      difficulty: "dificil",
      question: "Um estudante afirma: 'Aplicar uma multa ou dar uma bronca para reduzir infrações é reforço negativo'. Por que essa afirmação viola a definição técnica de Skinner (1953)?",
      options: [
        "Porque multas e broncas funcionam como reforçadores primários incondicionados.",
        "Porque reforço negativo fortalece respostas ao remover aversivos; apresentar aversivo que reduz resposta é punição positiva.",
        "Porque o conceito de reforçamento negativo pertence exclusivamente ao paradigma pavloviano clássico.",
        "Porque retirar estímulos desejáveis após uma infração caracteriza reforçamento positivo indireto."
      ],
      correctIndex: 1,
      explanation: "Reforçamento (positivo ou negativo) sempre aumenta a probabilidade futura da resposta; punição sempre a reduz (Skinner, 1953). Apresentar bronca ou multa reduzindo a infração é punição positiva, jamais reforço negativo."
    },
    {
      id: "beh-teoria-condicionamento-18",
      difficulty: "medio",
      question: "Ao ligar o carro, um alarme sonoro estridente dispara no painel; o motorista afivela o cinto de segurança e o som cessa imediatamente. Com o tempo, passa a colocar o cinto cada vez mais depressa. Qual contingência opera?",
      options: [
        "Punição negativa por retirada do sinal acústico.",
        "Punição positiva por apresentação inicial do apito.",
        "Reforçamento negativo por fuga de estímulo aversivo.",
        "Extinção respondente do alerta sonoro do painel."
      ],
      correctIndex: 2,
      explanation: "A resposta de afivelar o cinto interrompe um estímulo aversivo já presente (fuga) e torna-se mais provável no futuro — exemplo prototípico de reforçamento negativo (Skinner, 1953), não punição negativa (que reduz respostas)."
    },
    {
      id: "beh-teoria-condicionamento-19",
      difficulty: "facil",
      question: "Sempre que um condutor excede o limite de velocidade em certa avenida, recebe uma multa pesada e, em consequência disso, passa a respeitar o limite naquele trecho. Na Análise do Comportamento, essa contingência constitui:",
      options: [
        "Punição positiva, pela apresentação de estímulo aversivo que reduz a resposta.",
        "Reforçamento negativo, pela redução da velocidade diante do radar eletrônico.",
        "Punição negativa, pela remoção indireta do prazer de dirigir rapidamente.",
        "Extinção operante, pela interrupção do ganho de tempo no deslocamento diário."
      ],
      correctIndex: 0,
      explanation: "A resposta de exceder a velocidade é seguida pela apresentação (adição) de um evento aversivo (multa), diminuindo sua frequência futura: trata-se de punição positiva (Skinner, 1953). Já o reforço negativo aumentaria a resposta."
    },
    {
      id: "beh-teoria-condicionamento-20",
      difficulty: "facil",
      question: "Um adolescente insulta o irmão e, como consequência imediata, perde o acesso ao videogame pelo restante do dia; nas semanas seguintes, os insultos diminuem drasticamente. Essa operação consequencial caracteriza:",
      options: [
        "Reforçamento negativo por interrupção do conflito familiar imediato.",
        "Punição positiva por acréscimo de uma regra disciplinar doméstica.",
        "Extinção operante por ignorar o comportamento verbal agressivo.",
        "Punição negativa por retirada de reforçador que reduz a resposta."
      ],
      correctIndex: 3,
      explanation: "Na punição negativa (ou custo de resposta), retira-se um estímulo reforçador contingente ao comportamento, diminuindo sua probabilidade futura (Skinner, 1953). Difere da extinção, que retira o reforçador mantenedor específico."
    },
    {
      id: "beh-teoria-condicionamento-21",
      difficulty: "dificil",
      question: "Reforçamento negativo e punição negativa compartilham a operação de retirada de um estímulo após a resposta. Qual critério funcional distingue decisivamente ambos os processos?",
      options: [
        "O reforço negativo utiliza eventos sociais verbais; a punição negativa usa estímulos biológicos.",
        "O reforço negativo fortalece a resposta retirando um aversivo; a punição negativa enfraquece retirando um reforçador.",
        "O reforço negativo exige esquema intermitente contínuo; a punição negativa opera apenas em laboratório.",
        "O reforço negativo atua sobre reflexos inatos; a punição negativa atua sobre operantes verbais complexos."
      ],
      correctIndex: 1,
      explanation: "Em ambos há subtração ('negativo'), mas os efeitos sobre a frequência futura são opostos: o reforço negativo aumenta a resposta ao remover/evitar um aversivo, enquanto a punição negativa a reduz ao retirar um reforçador (Skinner, 1953)."
    },
    {
      id: "beh-teoria-condicionamento-22",
      difficulty: "medio",
      question: "Tanto o reforçamento positivo quanto a punição positiva envolvem a adição de um estímulo após o comportamento. O que determina funcionalmente a diferença entre eles?",
      options: [
        "A intensidade sensorial ou magnitude física do estímulo apresentado.",
        "A presença de um estímulo condicionado antes da resposta operante.",
        "O efeito na frequência futura: o reforço a eleva e a punição a reduz.",
        "A distinção entre comportamento operante emitido e reflexo eliciado."
      ],
      correctIndex: 2,
      explanation: "Na análise skinneriana (1953), 'positivo' significa apenas acréscimo de estímulo. Somente a direção da mudança na probabilidade futura da resposta define se houve reforçamento (aumento) ou punição (diminuição)."
    },
    {
      id: "beh-teoria-condicionamento-23",
      difficulty: "dificil",
      question: "Por que Skinner (1953) e a Análise do Comportamento contemporânea desaconselham o uso sistemático da punição como estratégia educativa e clínica principal?",
      options: [
        "Ela não ensina repertórios alternativos e gera medo, esquiva do punidor e contracontrole.",
        "Ela jamais produz qualquer supressão imediata sobre comportamentos considerados indesejados.",
        "Ela bloqueia definitivamente o condicionamento respondente e inibe reflexos fisiológicos.",
        "Ela apaga permanentemente a resposta punida sem exigir manutenção de novas contingências."
      ],
      correctIndex: 0,
      explanation: "Skinner (1953) mostrou que a punição pode suprimir rapidamente uma resposta na presença do punidor, mas não constrói repertórios funcionais e gera efeitos colaterais graves: ansiedade, fuga, esquiva e contracontrole agressivo."
    },
    {
      id: "beh-teoria-condicionamento-24",
      difficulty: "dificil",
      question: "Uma criança castigada com gritos sempre que tira notas baixas não desenvolve melhores hábitos de estudo, mas passa a esconder provas e mentir sobre avaliações. Esse desfecho ilustra:",
      options: [
        "Reforçamento positivo do hábito de estudo independente sob pressão.",
        "Extinção respondente gradual da ansiedade ligada ao ambiente escolar.",
        "Discriminação precisa entre reforçadores primários e generalizados.",
        "Subproduto do controle aversivo: esquiva e ocultação diante do punidor."
      ],
      correctIndex: 3,
      explanation: "Conforme Skinner (1953), quando o agente punidor torna-se estímulo aversivo condicionado, o indivíduo fortalece por reforço negativo respostas de esquiva (mentir, esconder erros) em vez de aprender o comportamento desejado."
    },
    {
      id: "beh-teoria-condicionamento-25",
      difficulty: "facil",
      question: "Qual conjunto abaixo reúne exclusivamente exemplos de reforçadores primários (ou incondicionados) segundo a Análise do Comportamento?",
      options: [
        "Dinheiro, medalhas de mérito, notas escolares e curtidas digitais.",
        "Água, alimento, abrigo térmico adequado e alívio de dor física.",
        "Elogios verbais, fichas de troca, diplomas e promoções salariais.",
        "Sorrisos sociais, aplausos, certificados e pontos de fidelidade."
      ],
      correctIndex: 1,
      explanation: "Reforçadores primários (incondicionados) possuem valor fortalecedor derivado diretamente da filogênese e da sobrevivência biológica, sem exigir história prévia de emparelhamento — ao contrário de dinheiro, elogios e fichas."
    },
    {
      id: "beh-teoria-condicionamento-26",
      difficulty: "medio",
      question: "Por qual processo um estímulo inicialmente neutro — como um elogio verbal, um sorriso ou uma ficha — adquire função de reforçador secundário (condicionado)?",
      options: [
        "Por maturação biológica programada que se consolida na adolescência.",
        "Pela retirada abrupta de estímulos aversivos em contextos punitivos.",
        "Pelo pareamento repetido com reforçadores primários ou já condicionados.",
        "Pela extinção completa das respostas respondentes ligadas ao ambiente."
      ],
      correctIndex: 2,
      explanation: "Na análise operante (Skinner, 1953), estímulos neutros tornam-se reforçadores condicionados ao serem pareados historicamente com reforçadores incondicionados ou com outros reforçadores condicionados já estabelecidos."
    },
    {
      id: "beh-teoria-condicionamento-27",
      difficulty: "dificil",
      question: "Por que o dinheiro é o exemplo clássico de reforçador condicionado generalizado na formulação de B. F. Skinner (1953)?",
      options: [
        "Por ser pareado a múltiplos reforçadores, mantendo força sem depender de uma só privação.",
        "Por satisfazer diretamente necessidades fisiológicas básicas sem mediação social prévia.",
        "Por operar exclusivamente mediante reflexos respondentes inatos compartilhados na espécie.",
        "Por perder imediatamente seu valor reforçador logo após qualquer episódio de saciação."
      ],
      correctIndex: 0,
      explanation: "Segundo Skinner (1953), um reforçador condicionado generalizado (como dinheiro, fichas ou atenção social) dá acesso a diversos reforçadores primários e secundários, tornando-se menos vulnerável a uma única saciação."
    },
    {
      id: "beh-teoria-condicionamento-28",
      difficulty: "medio",
      question: "Uma pessoa que pede refeições regularmente por aplicativo passa a salivar e sentir apetite assim que ouve o toque específico que anuncia a chegada do entregador. Esse episódio cotidiano exemplifica:",
      options: [
        "Punição negativa operante por atraso na entrega da comida.",
        "Contracontrole aversivo diante de notificações digitais frequentes.",
        "Extinção de estímulos incondicionados por repetição do som.",
        "Condicionamento clássico em que o toque se tornou estímulo condicionado."
      ],
      correctIndex: 3,
      explanation: "O toque sonoro (antes neutro) foi repetidamente pareado com a chegada iminente do alimento (EI), tornando-se um EC capaz de eliciar salivação preparatória (RC), conforme o modelo pavloviano e preditivo de Rescorla (1988)."
    },
    {
      id: "beh-teoria-condicionamento-29",
      difficulty: "dificil",
      question: "Um professor elogia efusivamente, diante da turma inteira, um aluno muito tímido sempre que ele faz uma pergunta; em vez de participar mais, o aluno para de perguntar. Funcionalmente, o elogio público atuou como:",
      options: [
        "Reforçamento positivo, porque elogios são reforçadores por definição universal.",
        "Punição positiva, pois a apresentação do elogio reduziu a frequência futura da ação.",
        "Reforçamento negativo, porque retirou a dúvida acadêmica imediata do estudante.",
        "Extinção operante, pois o docente deixou de fornecer atenção individual ao aluno."
      ],
      correctIndex: 1,
      explanation: "Na Análise do Comportamento (Skinner, 1953), não existe reforçador 'em abstrato': a função define-se pelo efeito real sobre o comportamento. Como o acréscimo do elogio público reduziu as perguntas, funcionou como punição positiva."
    },
    {
      id: "beh-teoria-condicionamento-30",
      difficulty: "dificil",
      question: "Em seu artigo clássico 'Selection by Consequences' (1981), B. F. Skinner sintetizou a determinação do comportamento humano em três níveis integrados de seleção. Quais são eles?",
      options: [
        "Inconsciente, pré-consciente e consciente na dinâmica pulsional.",
        "Estímulo neutro, estímulo condicionado e recuperação espontânea.",
        "Filogenético (evolução), ontogenético (operante) e cultural (práticas).",
        "Sensório-motor, operatório concreto e operatório formal cognitivo."
      ],
      correctIndex: 2,
      explanation: "Em 'Selection by Consequences' (1981), Skinner demonstrou que o comportamento humano emerge da interação entre seleção natural da espécie (filogênese), aprendizagem individual (ontogênese) e evolução das práticas culturais."
    }
  ];

  window.PsicoQuest.questionsByLevel["beh-teoria-funcional"] = [
    {
      id: "beh-teoria-funcional-01",
      difficulty: "facil",
      question: "Na Análise Funcional do comportamento operante (Skinner, 1953), a unidade analítica básica chamada tríplice contingência (modelo ABC) articula quais três termos?",
      options: [
        "Antecedente (ocasião discriminativa), Comportamento (resposta) e Consequência.",
        "Afeto reprimido, Biografia familiar precoce e Crença nuclear desadaptativa.",
        "Atenção seletiva, Bloqueio emocional agudo e Condicionamento reflexo inato.",
        "Ativação fisiológica, Bioquímica sináptica e Catarse expressiva imediata."
      ],
      correctIndex: 0,
      explanation: "A tríplice contingência (Sd -> R -> Sr) descreve a relação funcional entre o contexto antecedente que sinaliza disponibilidade do reforço, a resposta emitida e as consequências que selecionam sua recorrência (Skinner, 1953)."
    },
    {
      id: "beh-teoria-funcional-02",
      difficulty: "dificil",
      question: "Uma criança chora na sala de aula em três ocasiões: às vezes consegue atenção da professora, em outras escapa de uma tarefa difícil e, em outras, recebe remédio para dor de ouvido. Essa constatação clínica demonstra que:",
      options: [
        "A topografia observável de uma resposta garante sempre a mesma causa clínica.",
        "O choro infantil é um reflexo estritamente respondente imune às consequências.",
        "Uma mesma topografia comportamental pode cumprir funções distintas conforme o contexto.",
        "A análise funcional deve classificar o sintoma pela intensidade, ignorando consequências."
      ],
      correctIndex: 2,
      explanation: "Como demonstraram Skinner (1953) e o protocolo de avaliação funcional de Iwata et al. (1994), topografia (forma aparente) e função (variáveis mantenedoras) são independentes: chorar pode servir a atenção, fuga ou alívio físico."
    },
    {
      id: "beh-teoria-funcional-03",
      difficulty: "facil",
      question: "Dentro da tríplice contingência operante, qual é o papel funcional preciso de um estímulo discriminativo (Sd)?",
      options: [
        "Eliciar mecanicamente um reflexo involuntário sem história de aprendizagem operante.",
        "Sinalizar que, em sua presença, certa resposta tem alta chance de ser reforçada.",
        "Reduzir o valor biológico de um reforçador primário após consumo abundante prévio.",
        "Impedir fisicamente que a resposta ocorra mediante aplicação de punição imediata."
      ],
      correctIndex: 1,
      explanation: "Diferentemente do estímulo eliciador no reflexo pavloviano, o Sd não força mecanicamente a resposta operante: ele estabelece a ocasião em que emitir a resposta provavelmente produzirá reforçamento (Skinner, 1953)."
    },
    {
      id: "beh-teoria-funcional-04",
      difficulty: "facil",
      question: "Ao ver a placa 'Fechado' na porta de sua padaria habitual, uma cliente nem tenta girar a maçaneta e segue adiante. Em termos de controle de estímulos, a placa 'Fechado' opera para a resposta de abrir a porta como:",
      options: [
        "Estímulo incondicionado (EI) eliciador de evitação reflexa.",
        "Estímulo discriminativo positivo (Sd) para abertura imediata.",
        "Operação estabelecedora (OE) que eleva o valor do alimento.",
        "Estímulo delta (S-delta) que sinaliza indisponibilidade do reforço."
      ],
      correctIndex: 3,
      explanation: "O estímulo delta (S-delta) sinaliza condição de extinção — isto é, que emitir a resposta naquele contexto não produzirá o reforçador esperado — diminuindo sua probabilidade. Difere da OE, que altera o valor do reforçador."
    },
    {
      id: "beh-teoria-funcional-05",
      difficulty: "medio",
      question: "Por qual procedimento experimental ou clínico se estabelece uma discriminação operante sólida entre um estímulo discriminativo (Sd) e um estímulo delta (S-delta)?",
      options: [
        "Reforçar a resposta diante do Sd e colocá-la em extinção diante do S-delta.",
        "Apresentar Sd e S-delta simultaneamente sem exigir resposta motora do sujeito.",
        "Reforçar igualmente a resposta na presença do Sd e na presença do S-delta.",
        "Aplicar reforçamento contínuo apenas durante períodos prolongados de inatividade."
      ],
      correctIndex: 0,
      explanation: "A discriminação operante baseia-se no reforçamento diferencial (Skinner, 1953): a resposta é reforçada na presença do Sd e não reforçada diante do S-delta, refinando o controle de estímulos antecedentes."
    },
    {
      id: "beh-teoria-funcional-06",
      difficulty: "dificil",
      question: "Um corredor treina sob sol forte por duas horas sem ingerir líquidos; ao final, água gelada torna-se extremamente eficaz para reforçar qualquer resposta voltada a obtê-la. Na formulação de Jack Michael (1982), a privação hídrica atuou como:",
      options: [
        "Estímulo delta (S-delta) sinalizando ausência de bebida no local.",
        "Punição negativa por retirada temporária do reforçador primário.",
        "Operação motivadora estabelecedora (OE) que eleva o valor da água.",
        "Esquema de intervalo fixo regulado pelo tempo total de corrida."
      ],
      correctIndex: 2,
      explanation: "Para Jack Michael (1982), uma Operação Estabelecedora (OE) produz dois efeitos momentâneos: aumenta o valor reforçador de uma consequência (efeito alterador de valor) e evoca comportamentos historicamente reforçados por ela."
    },
    {
      id: "beh-teoria-funcional-07",
      difficulty: "dificil",
      question: "Logo após um almoço farto, um cliente passa diante de sua lanchonete predileta — aberta e iluminada (Sd presente) — mas não entra para comprar comida. Na contingência de quatro termos (Michael, 1982), a saciação operou como:",
      options: [
        "Extinção respondente da fachada iluminada da lanchonete.",
        "Operação abolidora (OA), reduzindo momentaneamente o valor do alimento.",
        "Estímulo discriminativo (Sd) para acelerar o consumo alimentar posterior.",
        "Punição positiva indireta associada ao excesso de comida ingerida."
      ],
      correctIndex: 1,
      explanation: "A saciação atua como Operação Abolidora (OA): mesmo com o Sd indicando que o alimento está disponível, ela diminui momentaneamente o valor reforçador da comida e reduz a evocação das respostas de busca (Michael, 1982)."
    },
    {
      id: "beh-teoria-funcional-08",
      difficulty: "dificil",
      question: "Qual distinção conceitual formulada por Jack Michael (1982) separa rigorosamente uma Operação Motivadora (OM) de um Estímulo Discriminativo (Sd)?",
      options: [
        "A OM ocorre sempre após a resposta; o Sd ocorre exclusivamente antes da resposta.",
        "A OM aplica-se apenas a privações animais; o Sd aplica-se somente a humanos verbais.",
        "A OM controla apenas contingências punitivas; o Sd controla apenas reforços positivos.",
        "A OM altera quanto o reforçador vale agora; o Sd sinaliza se ele está disponível."
      ],
      correctIndex: 3,
      explanation: "Ambos são eventos antecedentes, mas cumprem funções distintas (Michael, 1982): a OM modifica o valor momentâneo do reforçador (ex.: sede), enquanto o Sd sinaliza a disponibilidade diferencial dele (ex.: ver um bebedouro funcionando)."
    },
    {
      id: "beh-teoria-funcional-09",
      difficulty: "facil",
      question: "Ao ensinar um repertório totalmente novo a um aprendiz, por que a Análise do Comportamento recomenda iniciar com reforçamento contínuo (CRF)?",
      options: [
        "Porque reforçar cada ocorrência acelera a aquisição inicial da nova relação.",
        "Porque o reforçamento contínuo gera a maior resistência à extinção existente.",
        "Porque o reforçamento contínuo dispensa a presença de estímulos discriminativos.",
        "Porque esquemas intermitentes só funcionam após a consolidação da linguagem."
      ],
      correctIndex: 0,
      explanation: "Ferster e Skinner (1957) demonstraram que o esquema CRF acelera a instalação inicial de novas respostas. Porém, gera baixa resistência à extinção — por isso, após a aquisição, recomenda-se migrar para esquemas intermitentes."
    },
    {
      id: "beh-teoria-funcional-10",
      difficulty: "facil",
      question: "Na comparação entre esquemas intermitentes e reforçamento contínuo (CRF) para manter comportamentos já instalados, qual vantagem principal caracteriza os esquemas intermitentes?",
      options: [
        "Exigem entrega muito maior de reforçadores por cada resposta emitida.",
        "Produzem saciação acelerada, estabilizando o ritmo em níveis mínimos.",
        "Geram manutenção mais duradoura e maior resistência à extinção futura.",
        "Dispensam definitivamente a ocorrência de consequências após o treino."
      ],
      correctIndex: 2,
      explanation: "Nos esquemas intermitentes (Ferster & Skinner, 1957), reforçar parte das respostas retarda a saciação e dificulta discriminar a suspensão definitiva do reforço, produzindo o efeito do reforçamento parcial (alta resistência à extinção)."
    },
    {
      id: "beh-teoria-funcional-11",
      difficulty: "medio",
      question: "Segundo Ferster e Skinner (1957), qual padrão de desempenho caracteriza tipicamente um esquema de Razão Fixa (RF), sobretudo quando a razão exigida é moderada ou alta?",
      options: [
        "Taxas muito baixas e irregulares sem relação direta com a entrega do reforço.",
        "Alta taxa constante durante a execução seguida de pausa pós-reforçamento.",
        "Aceleração progressiva apenas nos minutos finais de um prazo cronometrado.",
        "Manutenção contínua sem qualquer pausa mesmo após grandes reforçadores."
      ],
      correctIndex: 1,
      explanation: "Em Razão Fixa (RF), quanto mais rápido o organismo responde, mais depressa atinge o número exigido; logo após receber o reforço, porém, surge a pausa pós-reforçamento (Ferster & Skinner, 1957). O padrão de prazo final pertence ao IF."
    },
    {
      id: "beh-teoria-funcional-12",
      difficulty: "facil",
      question: "Uma cafeteria oferece 1 café gratuito exatamente a cada 10 cafés comprados no cartão fidelidade, e uma costureira recebe valor fixo a cada lote de 20 camisas entregues. Esses exemplos ilustram o esquema de:",
      options: [
        "Intervalo fixo (IF) baseado em prazos regulares.",
        "Intervalo variável (IV) com pausas imprevisíveis.",
        "Razão variável (RV) em torno de média flutuante.",
        "Razão fixa (RF) exigindo número constante de respostas."
      ],
      correctIndex: 3,
      explanation: "Em ambos os cenários, o reforçador depende estritamente de um número exato e invariável de respostas emitidas (10 compras ou 20 peças), caracterizando Razão Fixa (Ferster & Skinner, 1957) e não passagem de tempo."
    },
    {
      id: "beh-teoria-funcional-13",
      difficulty: "medio",
      question: "Por que o esquema de Razão Variável (RV) sustenta taxas de resposta extremamente elevadas e contínuas, praticamente sem pausas pós-reforçamento?",
      options: [
        "Porque o número exigido varia imprevisivelmente e a próxima resposta já pode reforçar.",
        "Porque o reforçador chega após um tempo fixo independentemente do ritmo de respostas.",
        "Porque toda emissão individual da resposta produz consequência imediata garantida.",
        "Porque o organismo consegue calcular com precisão qual tentativa exata será premiada."
      ],
      correctIndex: 0,
      explanation: "Em Razão Variável (Ferster & Skinner, 1957), o reforço depende do número de respostas em torno de uma média imprevisível; como o próximo reforço pode surgir imediatamente após o anterior, não há pausa pós-reforçamento."
    },
    {
      id: "beh-teoria-funcional-14",
      difficulty: "facil",
      question: "Máquinas caça-níqueis, apostas esportivas de resultados imprevisíveis e vendas por prospecção telefônica (número variável de ligações até o fechamento) exemplificam qual esquema de reforçamento?",
      options: [
        "Reforçamento contínuo (CRF) de resposta única.",
        "Intervalo fixo (IF) com aceleração em vieira.",
        "Razão variável (RV) de alta resistência à extinção.",
        "Intervalo variável (IV) de ritmo baixo e estável."
      ],
      correctIndex: 2,
      explanation: "Em caça-níqueis e prospecção de vendas, o reforçador depende da quantidade de tentativas emitidas, variando imprevisivelmente em torno de uma média (RV) — o que explica taxas elevadas e fortíssima resistência à extinção (Ferster & Skinner, 1957)."
    },
    {
      id: "beh-teoria-funcional-15",
      difficulty: "medio",
      question: "No esquema de Intervalo Fixo (IF), a primeira resposta emitida após decorrer um intervalo constante é reforçada. Qual curva comportamental típica emerge nesse esquema?",
      options: [
        "Taxa máxima e uniforme desde o primeiro segundo após cada reforço.",
        "Padrão em festão (vieira): queda pós-reforço e aceleração perto do prazo.",
        "Interrupção abrupta somente nos instantes finais antes do reforçador.",
        "Extinção imediata assim que o organismo recebe o segundo reforçador."
      ],
      correctIndex: 1,
      explanation: "Ferster e Skinner (1957) identificaram no IF o padrão em festão (scallop): como respostas logo após o reforço não são reforçadas antes do tempo expirar, a taxa cai após o ganho e acelera abruptamente ao aproximar-se o prazo."
    },
    {
      id: "beh-teoria-funcional-16",
      difficulty: "medio",
      question: "Um universitário tem avaliações agendadas sempre na última sexta-feira do mês; logo após cada prova quase não estuda, mas intensifica drasticamente a leitura nos três dias anteriores à prova seguinte. Esse padrão lembra:",
      options: [
        "Razão variável (RV) com responder elevado e contínuo.",
        "Reforçamento contínuo (CRF) em fase de aquisição inicial.",
        "Intervalo variável (IV) com taxa moderada sem pausas.",
        "Intervalo fixo (IF) com aceleração próxima ao prazo."
      ],
      correctIndex: 3,
      explanation: "A baixa frequência de estudo logo após o reforço seguida de aceleração acentuada às vésperas de uma data fixa reproduz o padrão em festão típico do Intervalo Fixo (Ferster & Skinner, 1957), distinto da constância do IV."
    },
    {
      id: "beh-teoria-funcional-17",
      difficulty: "medio",
      question: "Como opera o esquema de Intervalo Variável (IV) e qual assinatura comportamental ele costuma produzir nos experimentos de Ferster e Skinner (1957)?",
      options: [
        "Reforça a primeira resposta após tempos imprevisíveis, gerando ritmo moderado e estável.",
        "Reforça após número variável de respostas, gerando pausas extensas pós-reforçamento.",
        "Reforça em horários rigorosamente fixos, gerando aceleração somente no minuto final.",
        "Reforça exclusivamente sob privação severa, gerando surtos irregulares de respostas."
      ],
      correctIndex: 0,
      explanation: "No esquema IV, a disponibilidade do reforço ocorre após intervalos de tempo imprevisíveis em torno de uma média; sem saber quando o prazo vence, o organismo responde em taxa moderada, constante e resistente à extinção."
    },
    {
      id: "beh-teoria-funcional-18",
      difficulty: "medio",
      question: "Uma profissional aguarda um e-mail decisivo que pode chegar a qualquer hora sem aviso prévio, verificando a caixa de entrada em ritmo regular e constante ao longo do dia. Esse padrão aproxima-se do esquema de:",
      options: [
        "Razão fixa (RF), pois cada atualização acelera a entrega.",
        "Intervalo fixo (IF), pois a mensagem chega em hora marcada.",
        "Intervalo variável (IV), pois a chegada ocorre após tempos incertos.",
        "Reforçamento contínuo (CRF), pois toda checagem traz retorno."
      ],
      correctIndex: 2,
      explanation: "Atualizar mais vezes não faz o e-mail chegar antes (logo não é razão), mas como ele se torna disponível após intervalos imprevisíveis de tempo, mantém checagens regulares e constantes — característica central do IV (Ferster & Skinner, 1957)."
    },
    {
      id: "beh-teoria-funcional-19",
      difficulty: "facil",
      question: "Em termos técnicos rigorosos, no que consiste o procedimento de extinção operante descrito por Skinner (1953)?",
      options: [
        "Aplicar estímulos aversivos contingentes sempre que a resposta indesejada ocorrer.",
        "Suspender a entrega do reforçador que mantinha a resposta, reduzindo sua frequência.",
        "Retirar fisicamente o organismo do ambiente para bloquear a emissão de respostas.",
        "Substituir o reforçador atual por outro reforçador condicionado de maior magnitude."
      ],
      correctIndex: 1,
      explanation: "Na extinção operante, a resposta continua podendo ser emitida, mas deixa de produzir a consequência reforçadora que a mantinha, levando à queda gradual de frequência (Skinner, 1953). Diferente da punição, nada aversivo é acrescentado."
    },
    {
      id: "beh-teoria-funcional-20",
      difficulty: "medio",
      question: "Você aperta o botão do elevador e a luz não acende; antes de desistir, pressiona o botão várias vezes seguidas, com mais força e de ângulos diferentes. Esse fenômeno inicial típico da extinção operante chama-se:",
      options: [
        "Recuperação espontânea após período de descanso.",
        "Encadeamento reverso de respostas instrumentais.",
        "Operação abolidora da resposta de apertar o botão.",
        "Explosão de extinção (extinction burst) com variabilidade."
      ],
      correctIndex: 3,
      explanation: "Quando o reforço é suspenso, ocorre frequentemente o extinction burst: elevação temporária na frequência, intensidade e variabilidade da resposta, acompanhada de frustração. Ceder justamente nesse pico modela formas ainda mais intensas."
    },
    {
      id: "beh-teoria-funcional-21",
      difficulty: "dificil",
      question: "Qual proposição sobre resistência à extinção (efeito do reforçamento parcial) está de acordo com os achados experimentais de Ferster e Skinner (1957)?",
      options: [
        "Esquemas intermitentes — sobretudo variáveis (RV/IV) — resistem muito mais à extinção que o CRF.",
        "Respostas mantidas em reforçamento contínuo (CRF) jamais entram em processo de extinção.",
        "Quanto mais previsível o esquema de reforço, maior a dificuldade de discriminar sua suspensão.",
        "A resistência à extinção independe do esquema prévio, dependendo apenas do tipo de reforçador."
      ],
      correctIndex: 0,
      explanation: "Em esquemas intermitentes variáveis (RV e IV), o organismo já tem longa história de emitir várias respostas sem reforço antes de ser reforçado, demorando muito mais para discriminar a entrada em extinção do que no CRF."
    },
    {
      id: "beh-teoria-funcional-22",
      difficulty: "facil",
      question: "O procedimento de modelagem (shaping) é empregado para instalar habilidades ainda inexistentes no repertório do indivíduo. Como ele funciona tecnicamente?",
      options: [
        "Demonstrando o comportamento pronto para o aprendiz imitá-lo perfeitamente de imediato.",
        "Aplicando punições leves sucessivas até que a resposta final correta surja ao acaso.",
        "Reforçando diferencialmente aproximações sucessivas e extinguindo as versões anteriores.",
        "Aguardando passivamente o comportamento completo emergir para reforçá-lo uma única vez."
      ],
      correctIndex: 2,
      explanation: "Na modelagem (Skinner, 1953), elevam-se gradualmente os critérios de reforçamento diferencial por aproximações sucessivas enquanto etapas anteriores entram em extinção. A demonstração por modelo corresponde à modelação de Bandura (1977)."
    },
    {
      id: "beh-teoria-funcional-23",
      difficulty: "facil",
      question: "Para ensinar uma criança com atraso de fala a dizer 'água', a terapeuta reforça inicialmente o som 'a', depois passa a reforçar apenas 'agá' e, por fim, apenas a pronúncia completa 'água'. Esse procedimento ilustra:",
      options: [
        "Extinção respondente de vocalizações imprecisas.",
        "Modelagem por aproximações sucessivas (shaping).",
        "Comportamento governado por regras explícitas.",
        "Modelação vicária por observação de pares."
      ],
      correctIndex: 1,
      explanation: "Ao reforçar progressivamente respostas vocais cada vez mais próximas da topografia-alvo e suspender o reforço das anteriores, aplica-se modelagem por aproximações sucessivas (Skinner, 1953) — distinta da modelação observacional de Bandura."
    },
    {
      id: "beh-teoria-funcional-24",
      difficulty: "dificil",
      question: "Sequências complexas como escovar os dentes ou preparar café costumam ser ensinadas por encadeamento (chaining). Como os elos sucessivos de uma cadeia operante mantêm-se ligados?",
      options: [
        "Cada etapa depende de um reflexo incondicionado independente eliciado no ambiente.",
        "Apenas o primeiro elo recebe controle discriminativo; os demais ocorrem por acaso.",
        "Todos os passos da sequência são mantidos simultaneamente por punição positiva leve.",
        "O efeito de cada elo atua como reforçador condicionado do anterior e Sd do seguinte."
      ],
      correctIndex: 3,
      explanation: "No encadeamento (Catania, 1998; Skinner, 1953), a mudança ambiental produzida ao concluir um passo reforça condicionalmente a resposta recém-emitida e funciona como Sd para o passo seguinte, até alcançar o reforçador terminal."
    },
    {
      id: "beh-teoria-funcional-25",
      difficulty: "medio",
      question: "Na Análise do Comportamento contemporânea (Skinner, 1957; Hayes, 1989), o que define o comportamento governado por regras?",
      options: [
        "Ação sob controle de estímulos verbais que especificam contingências sem exposição direta.",
        "Ação adquirida exclusivamente por tentativa e erro direto diante de consequências naturais.",
        "Qualquer resposta reflexa mediada pelo sistema nervoso autônomo em situações de perigo.",
        "Ação mantida unicamente por reforçadores primários biológicos sem mediação comunitária."
      ],
      correctIndex: 0,
      explanation: "Regras são estímulos verbais especificadores de contingências (ex.: avisos de segurança ou autorregras) que permitem agir sem sofrer diretamente consequências perigosas ou remotas, diferindo da aprendizagem por exposição direta."
    },
    {
      id: "beh-teoria-funcional-26",
      difficulty: "dificil",
      question: "Assinale a alternativa que apresenta, respectivamente, um exemplo de comportamento modelado por contingências diretas e um exemplo de comportamento governado por regras:",
      options: [
        "Seguir uma receita escrita passo a passo e ler o manual de um eletrodoméstico.",
        "Obedecer a uma placa de limite de velocidade e cumprir o código de uma empresa.",
        "Ajustar o equilíbrio na bicicleta pela prática e montar um móvel seguindo o manual.",
        "Salivar ao sentir o aroma de limão fresco e piscar diante de um clarão repentino."
      ],
      correctIndex: 2,
      explanation: "Equilibrar-se na bicicleta é afinado pelo feedback imediato das consequências motoras (modelado por contingências), enquanto montar um móvel por instruções ilustra controle por regras verbais (Skinner, 1957; Hayes, 1989)."
    },
    {
      id: "beh-teoria-funcional-27",
      difficulty: "dificil",
      question: "Estudos experimentais clássicos (Shimoff, Catania & Matthews, 1981) revelaram uma limitação clínica importante do comportamento governado por regras rígidas. Qual é ela?",
      options: [
        "Impede a aquisição posterior de novos operantes verbais ecoicos ou intraverbais.",
        "Produz maior insensibilidade comportamental quando as contingências reais mudam.",
        "Opera somente sob esquemas contínuos e desaparece sob reforçamento intermitente.",
        "Elimina automaticamente a influência das operações motivadoras sobre o organismo."
      ],
      correctIndex: 1,
      explanation: "Shimoff, Catania e Matthews (1981) demonstraram o efeito de insensibilidade às contingências: quando o controle instrucional ou por aquiescência social (pliance) é rígido, o sujeito repete a regra mesmo após o ambiente mudar."
    },
    {
      id: "beh-teoria-funcional-28",
      difficulty: "dificil",
      question: "Na taxonomia de 'Verbal Behavior' (Skinner, 1957), uma criança com sede diz 'água!' e recebe o copo do cuidador. Esse operante verbal, controlado por operação motivadora e mantido pelo reforçador específico, é um:",
      options: [
        "Tato controlado por estímulo visual ambiental sob elogio social.",
        "Ecoico mantido por correspondência formal com um modelo auditivo.",
        "Intraverbal evocado por estímulo verbal prévio sem forma idêntica.",
        "Mando controlado por privação que especifica o próprio reforçador."
      ],
      correctIndex: 3,
      explanation: "Em Skinner (1957), o mando (pedidos, ordens, perguntas) é evocado por uma operação motivadora (privação/aversão) e reforçado diretamente pelo item ou ação especificada. Já o tato nomeia estímulos sob reforço social generalizado."
    },
    {
      id: "beh-teoria-funcional-29",
      difficulty: "dificil",
      question: "Ao olhar pela janela sem querer sair, alguém comenta 'Está chovendo!' e o amigo responde 'Verdade, fechou o tempo!'. Na classificação skinneriana (1957), esse operante controlado por evento não verbal sob reforço social generalizado é um:",
      options: [
        "Tato, pois descreve um evento ambiental sob reforço social.",
        "Mando, pois solicita implicitamente que fechem todas as janelas.",
        "Ecoico, pois reproduz ponto a ponto um estímulo auditivo ouvido.",
        "Intraverbal, pois responde apenas a uma pergunta verbal anterior."
      ],
      correctIndex: 0,
      explanation: "Para Skinner (1957), o tato é evocado por um objeto, propriedade ou evento (público ou privado) e mantido por reforçamento social generalizado, beneficiando primariamente o ouvinte. Diferente do mando, não depende de privação específica."
    },
    {
      id: "beh-teoria-funcional-30",
      difficulty: "medio",
      question: "Em uma sessão de ensino de linguagem, a terapeuta diz 'bola' e a criança repete imediatamente 'bola', recebendo um elogio caloroso. Na classificação dos operantes verbais de Skinner (1957), a resposta da criança é um:",
      options: [
        "Mando vocal controlado por operação estabelecedora lúdica.",
        "Tato vocal controlado pela presença visual direta do objeto.",
        "Ecoico com correspondência ponto a ponto ao estímulo vocal.",
        "Autoclítico que qualifica a força da própria fala do falante."
      ],
      correctIndex: 2,
      explanation: "O ecoico (Skinner, 1957) é evocado por um estímulo verbal vocal e apresenta similaridade formal e correspondência ponto a ponto entre o estímulo ouvido e a resposta falada. Já o autoclítico comenta ou modula o próprio falar."
    }
  ];

  window.PsicoQuest.questionsByLevel["beh-problema-fobias"] = [
    {
      id: "beh-problema-fobias-01",
      difficulty: "facil",
      question: "Segundo a Teoria dos Dois Fatores formulada por O. H. Mowrer (1947, 1960), quais dois processos explicam respectivamente a aquisição e a manutenção crônica de uma fobia?",
      options: [
        "Aquisição por reforçamento positivo social e manutenção por punição negativa.",
        "Aquisição por condicionamento respondente e manutenção por reforço negativo da esquiva.",
        "Aquisição em esquema de razão fixa e manutenção por extinção respondente parcial.",
        "Aquisição por regras verbais rígidas e manutenção exclusiva por reforço primário."
      ],
      correctIndex: 1,
      explanation: "No modelo bifatorial de Mowrer (1947), o medo instala-se por pareamento respondente (1º fator) e perpetua-se por condicionamento operante: evitar ou fugir produz alívio imediato que reforça negativamente a esquiva (2º fator)."
    },
    {
      id: "beh-problema-fobias-02",
      difficulty: "facil",
      question: "Por que evitar sistematicamente o estímulo fóbico (como elevadores ou cães) impede que o medo se extinga naturalmente com o passar dos anos?",
      options: [
        "Porque evitar o estímulo eleva a privação biológica por eventos aversivos intensos.",
        "Porque a esquiva transforma o medo condicionado em reforçador primário biológico.",
        "Porque a esquiva atua como punição positiva aplicada sobre os reflexos autônomos.",
        "Porque a esquiva impede o contato seguro sem catástrofe, bloqueando a extinção."
      ],
      correctIndex: 3,
      explanation: "A extinção do medo exige contato sustentado com o EC na ausência do desfecho aversivo temido (Mowrer, 1960). Ao esquivar-se, o indivíduo obtém alívio imediato e nunca desconfirma a previsão de ameaça, preservando a fobia."
    },
    {
      id: "beh-problema-fobias-03",
      difficulty: "medio",
      question: "Na análise do controle aversivo (Skinner, 1953), qual critério temporal diferencia tecnicamente o comportamento de fuga do comportamento de esquiva?",
      options: [
        "A fuga interrompe um aversivo já presente; a esquiva previne ou adia sua ocorrência.",
        "A fuga decorre de punição positiva; a esquiva decorre de reforçamento positivo social.",
        "A fuga constitui sempre reflexo respondente; a esquiva constitui apenas ação verbal.",
        "A fuga restringe-se a fobias específicas; a esquiva restringe-se ao transtorno obsessivo."
      ],
      correctIndex: 0,
      explanation: "Ambos são operantes mantidos por reforçamento negativo (Skinner, 1953), mas diferem no momento do contato: a fuga encerra uma estimulação aversiva em curso, enquanto a esquiva impede que o evento aversivo chegue a acontecer."
    },
    {
      id: "beh-problema-fobias-04",
      difficulty: "facil",
      question: "Uma pessoa com claustrofobia entra em um elevador lotado, sente taquicardia e falta de ar intensas e sai apressada no andar seguinte, experimentando alívio súbito. Sair do elevador exemplifica:",
      options: [
        "Punição negativa por interrupção abrupta do trajeto.",
        "Reforçamento positivo por atenção dos demais passageiros.",
        "Comportamento de fuga mantido por reforçamento negativo.",
        "Dessensibilização sistemática por exposição graduada breve."
      ],
      correctIndex: 2,
      explanation: "Como o estímulo aversivo (estar no elevador lotado em alta ativação ansiosa) já estava presente e a ação de sair o interrompeu gerando alívio imediato, trata-se de fuga por reforço negativo — não de esquiva preventiva."
    },
    {
      id: "beh-problema-fobias-05",
      difficulty: "facil",
      question: "Após uma crise de ansiedade no elevador, um trabalhador passa a subir oito lances de escada diariamente para nem sequer se aproximar das portas metálicas. Escolher sempre a escada caracteriza:",
      options: [
        "Comportamento de fuga de um aversivo já instalado.",
        "Comportamento de esquiva por reforçamento negativo.",
        "Extinção operante do medo de ambientes fechados.",
        "Contracondicionamento por esforço físico aeróbico."
      ],
      correctIndex: 1,
      explanation: "Ao optar preventivamente pela escada, o trabalhador evita o contato com o estímulo aversivo antes mesmo que ele ocorra, ilustrando esquiva mantida por reforçamento negativo — diferentemente da fuga, que encerra um aversivo já presente."
    },
    {
      id: "beh-problema-fobias-06",
      difficulty: "dificil",
      question: "Um motorista fóbico vê no GPS o aviso de um túnel a dois quilômetros e imediatamente muda a rota para um trajeto muito mais longo. Na esquiva sinalizada, o alerta do GPS funciona como:",
      options: [
        "Reforçador primário que reduz definitivamente o medo do túnel.",
        "Estímulo delta que bloqueia qualquer resposta motora de direção.",
        "Operação abolidora que elimina o desconforto de dirigir na estrada.",
        "Estímulo aversivo condicionado que sinaliza ameaça e evoca esquiva."
      ],
      correctIndex: 3,
      explanation: "Na esquiva sinalizada (Mowrer, 1960; Sidman), o sinal antecedente que prediz o estímulo temido adquire função aversiva condicionada; desviar a rota remove esse sinal de aviso e adia o encontro com o túnel, reforçando negativamente a esquiva."
    },
    {
      id: "beh-problema-fobias-07",
      difficulty: "facil",
      question: "Quais são os três componentes estruturais da dessensibilização sistemática desenvolvida por Joseph Wolpe (1958) para o tratamento de fobias?",
      options: [
        "Treino de relaxamento, hierarquia de ansiedade e exposição graduada pareada.",
        "Aplicação de choque aversivo, punição negativa e isolamento de estímulos.",
        "Associação livre contínua, relato de sonhos e interpretação transferencial.",
        "Economia de fichas, extinção em bloco único e reforçamento em razão fixa."
      ],
      correctIndex: 0,
      explanation: "Em 'Psychotherapy by Reciprocal Inhibition' (1958), Wolpe estruturou o protocolo em três etapas: treinar uma resposta antagônica à ansiedade (relaxamento), ordenar gatilhos numa hierarquia SUDS e pareá-los gradualmente ao relaxamento."
    },
    {
      id: "beh-problema-fobias-08",
      difficulty: "medio",
      question: "O mecanismo clínico clássico proposto por Joseph Wolpe (1958) na dessensibilização sistemática é a inibição recíproca (contracondicionamento). O que isso significa na prática?",
      options: [
        "Substituir um reforçador secundário por reforçador primário alimentar imediato.",
        "Punir relatos de ansiedade até que o paciente suprima expressões autonômicas.",
        "Parear o estímulo fóbico a uma resposta fisiológica incompatível com a ansiedade.",
        "Bloquear qualquer contato imaginário ou real com o estímulo temido na terapia."
      ],
      correctIndex: 2,
      explanation: "Inspirado em Sherrington, Wolpe (1958) propôs que evocar uma resposta fisiologicamente incompatível com a ansiedade (relaxamento muscular) na presença graduada do estímulo temido enfraquece a resposta condicionada de medo."
    },
    {
      id: "beh-problema-fobias-09",
      difficulty: "facil",
      question: "A Exposição com Prevenção de Resposta (EPR) é intervenção comportamental de primeira linha para o TOC e fobias. Qual descrição define com precisão esse procedimento?",
      options: [
        "Reforçar rituais compulsivos até que a fadiga física produza sua extinção natural.",
        "Promover contato planejado com gatilhos temidos bloqueando rituais e esquivas.",
        "Debater apenas a improbabilidade lógica dos medos sem contato com os estímulos.",
        "Substituir o ritual compulsivo por punição positiva aplicada pelos familiares."
      ],
      correctIndex: 1,
      explanation: "A EPR combina exposição sistemática aos estímulos ansiogênicos com o bloqueio de compulsões e neutralizações (Barlow, 2002). Sem o alívio artificial do ritual, quebra-se o reforço negativo e promove-se nova aprendizagem de segurança."
    },
    {
      id: "beh-problema-fobias-10",
      difficulty: "facil",
      question: "Um paciente com obsessões de contaminação toca a maçaneta de um banheiro público com apoio do terapeuta e permanece sem lavar as mãos nem passar álcool até a ansiedade ceder. Esse exercício exemplifica:",
      options: [
        "Reforçamento diferencial de baixas taxas de limpeza.",
        "Encadeamento reverso de rituais de descontaminação.",
        "Punição positiva aplicada sobre pensamentos intrusivos.",
        "Exposição com Prevenção de Resposta (EPR) em sessão."
      ],
      correctIndex: 3,
      explanation: "O cliente entra em contato direto com o gatilho temido (exposição in vivo) e abstém-se do ritual de lavagem que trazia alívio imediato (prevenção de resposta), permitindo desconfirmar previsões catastróficas e enfraquecer o ciclo do TOC."
    },
    {
      id: "beh-problema-fobias-11",
      difficulty: "dificil",
      question: "Durante uma exposição para acrofobia, o cliente atinge o pico de ansiedade e abandona subitamente o local, sentindo alívio imediato ao descer. Por que interromper o exercício nesse momento é contraproducente?",
      options: [
        "O alívio imediato reforça negativamente a fuga e tende a fortalecer ainda mais a fobia.",
        "A ansiedade cai depressa demais e impede a consolidação da memória sobre a altura.",
        "A interrupção converte o comportamento operante de fuga em reflexo inato imutável.",
        "O abandono configura uma economia de fichas invertida sem controle discriminativo."
      ],
      correctIndex: 0,
      explanation: "Sair no pico da ativação entrega alívio imediato contingente à fuga (reforçamento negativo), confirmando a previsão de perigo e impedindo a violação de expectativas necessária à aprendizagem inibitória (Craske et al., 2014)."
    },
    {
      id: "beh-problema-fobias-12",
      difficulty: "dificil",
      question: "Segundo o modelo contemporâneo de aprendizagem inibitória (Craske et al., 2014), o que ocorre realmente quando a terapia de exposição trata com êxito uma fobia?",
      options: [
        "A memória original de ameaça é apagada da amígdala, impedindo qualquer recaída.",
        "O estímulo fóbico deixa de ser processado pelos receptores sensoriais periféricos.",
        "Cria-se uma nova associação inibitória de segurança que compete com o traço de medo.",
        "O medo original é deslocado inevitavelmente para outro estímulo neutro substituto."
      ],
      correctIndex: 2,
      explanation: "Craske et al. (2014) demonstraram que a extinção não apaga o traço original de medo, mas constrói novas memórias inibitórias dependentes de contexto. Por isso, variar contextos e violar expectativas previne renovação e retorno do medo."
    },
    {
      id: "beh-problema-fobias-13",
      difficulty: "medio",
      question: "Uma pessoa com TOC verifica cinco vezes se o fogão está fechado sempre que surge o pensamento de incêndio; após checar, a angústia diminui rapidamente. Qual contingência mantém o ritual?",
      options: [
        "Punição positiva produzida pelo pensamento intrusivo inicial.",
        "Reforçamento negativo imediato pelo alívio rápido da angústia.",
        "Reforçamento contínuo primário baseado em privação orgânica.",
        "Extinção operante progressiva do comportamento de verificação."
      ],
      correctIndex: 1,
      explanation: "As compulsões funcionam como respostas de fuga/esquiva frente ao mal-estar obsessivo: a queda imediata da ansiedade reforça negativamente a checagem, mantendo o transtorno ativo apesar do enorme custo de longo prazo."
    },
    {
      id: "beh-problema-fobias-14",
      difficulty: "dificil",
      question: "Uma cliente com transtorno de pânico aceita ir ao supermercado sozinha, mas apenas carregando ansiolítico 'de reserva' na bolsa e mantendo o marido ao telefone. Como a terapia de exposição interpreta esses 'comportamentos de segurança'?",
      options: [
        "Como evidência final de que a extinção do pânico já se consolidou plenamente.",
        "Como reforçadores primários indispensáveis à manutenção da exposição in vivo.",
        "Como exemplos de comportamento ecoico que favorecem a inibição recíproca.",
        "Como esquivas sutis que atribuem a segurança ao amuleto e limitam a extinção."
      ],
      correctIndex: 3,
      explanation: "Segundo Barlow (2002) e Craske et al. (2014), comportamentos de segurança preservam a crença de ameaça ('só não desmaiei porque tinha o remédio/telefone'), bloqueando a violação plena de expectativas e devendo ser removidos gradualmente."
    },
    {
      id: "beh-problema-fobias-15",
      difficulty: "facil",
      question: "Na técnica comportamental de economia de fichas (token economy), qual função técnica cumprem as fichas, estrelas ou pontos entregues após comportamentos-alvo?",
      options: [
        "Funcionam como reforçadores condicionados generalizados trocáveis por itens de apoio.",
        "Funcionam como punições negativas brandas destinadas a gerar ansiedade produtiva.",
        "Funcionam como estímulos incondicionados que dispensam qualquer troca subsequente.",
        "Funcionam como estímulos delta que suprimem a variabilidade dos comportamentos."
      ],
      correctIndex: 0,
      explanation: "As fichas atuam como reforçadores condicionados generalizados (Skinner, 1953; Martin & Pear, 2019), permitindo reforço imediato sem interromper a atividade nem gerar saciação rápida, fazendo ponte para reforçadores de apoio."
    },
    {
      id: "beh-problema-fobias-16",
      difficulty: "dificil",
      question: "Ao estruturar uma economia de fichas ética e eficaz para apoiar a rotina escolar de uma criança, qual diretriz comportamental é indispensável?",
      options: [
        "Estabelecer metas amplas como 'comportar-se bem' com trocas apenas semestrais.",
        "Confiscar todas as fichas ganhas na semana inteira diante de um único deslize.",
        "Definir respostas observáveis, trocar com frequência inicial e planejar esvanecimento.",
        "Manter fichas artificiais indefinidamente sem jamais pareá-las a reforços naturais."
      ],
      correctIndex: 2,
      explanation: "Pelas dimensões da ABA (Baer, Wolf & Risley, 1968; Cooper et al., 2020), a economia de fichas exige critérios comportamentais claros, alta densidade inicial de trocas e esvanecimento gradual rumo aos reforçadores naturais."
    },
    {
      id: "beh-problema-fobias-17",
      difficulty: "facil",
      question: "No manejo comportamental de hábitos cotidianos, no que consiste aplicar estratégias de controle de estímulos?",
      options: [
        "Suprimir pensamentos sobre o hábito antigo por meio de esforço mental isolado.",
        "Reorganizar antecedentes ambientais para facilitar bons gatilhos e remover distrações.",
        "Aguardar o surgimento espontâneo de motivação antes de ajustar a rotina diária.",
        "Aplicar punições físicas leves toda vez que o comportamento antigo reaparecer."
      ],
      correctIndex: 1,
      explanation: "O controle de estímulos (Skinner, 1953; Martin & Pear, 2019) intervém sobre os antecedentes (A) da tríplice contingência, fortalecendo Sds de hábitos desejados e retirando sinais discriminativos que evocam hábitos concorrentes."
    },
    {
      id: "beh-problema-fobias-18",
      difficulty: "medio",
      question: "Um estudante distraído por redes sociais deixa o celular carregando em outro cômodo, desativa notificações do computador e mantém apenas o caderno aberto na mesa. Essa estratégia cotidiana ilustra:",
      options: [
        "Dessensibilização sistemática contra distrações digitais.",
        "Condicionamento clássico aversivo ao uso de tecnologia.",
        "Explosão de extinção provocada pela ausência de alertas.",
        "Controle de estímulos e aumento do custo de resposta."
      ],
      correctIndex: 3,
      explanation: "Retirar o aparelho do campo visual elimina o Sd que evocava checagens automáticas e eleva o esforço (custo de resposta) para acessar distrações — estratégia central de autocontrole ambiental (Skinner, 1953; Rachlin, 2000)."
    },
    {
      id: "beh-problema-fobias-19",
      difficulty: "medio",
      question: "Na análise funcional da procrastinação (Steel, 2007), qual combinação de contingências explica por que adiar tarefas difíceis se torna um padrão tão tenaz?",
      options: [
        "Reforço negativo imediato pelo alívio aversivo somado a reforços positivos instantâneos.",
        "Punição positiva atrasada de receber nota baixa ou crítica profissional semanas depois.",
        "Operação abolidora imediata que suprime qualquer motivação para concluir metas futuras.",
        "Condicionamento respondente inato que torna todo esforço intelectual aversivo por si."
      ],
      correctIndex: 0,
      explanation: "Tarefas difíceis funcionam como estímulos aversivos condicionados; escapar delas gera alívio imediato (reforço negativo), frequentemente somado ao reforço positivo instantâneo de redes sociais, superando consequências atrasadas."
    },
    {
      id: "beh-problema-fobias-20",
      difficulty: "dificil",
      question: "Pelo fenômeno do desconto hiperbólico do atraso (Ainslie, 1975; Rachlin, 2000), por que muitas pessoas planejam poupar ou exercitar-se, mas cedem a prazeres menores no momento da escolha?",
      options: [
        "Porque reforçadores grandes e atrasados possuem sempre força maior que os imediatos.",
        "Porque seres humanos não conseguem formular regras verbais sobre ganhos futuros.",
        "Porque o valor subjetivo cai com o atraso e reforçadores imediatos invertem a preferência.",
        "Porque hábitos de longo prazo são imunes aos princípios do condicionamento operante."
      ],
      correctIndex: 2,
      explanation: "Ainslie (1975) e Rachlin (2000) mostraram que recompensas futuras sofrem desconto hiperbólico: à distância preferimos o ganho maior e tardio, mas quando o reforçador menor e imediato fica ao alcance, ocorre reversão de preferência."
    },
    {
      id: "beh-problema-fobias-21",
      difficulty: "dificil",
      question: "Em 'Science and Human Behavior' (1953), B. F. Skinner rejeitou a noção mentalista de 'força de vontade' e redefiniu o autocontrole como uma relação entre duas respostas. Qual é essa relação?",
      options: [
        "Uma resposta respondente inata que anula o efeito das consequências ambientais.",
        "Uma resposta controladora que altera o ambiente para mudar a resposta controlada.",
        "A supressão completa de eventos privados indesejados mediante treino introspectivo.",
        "A aplicação sistemática de autopunição positiva após cada falha de comportamento."
      ],
      correctIndex: 1,
      explanation: "Para Skinner (1953), autocontrole não é força interna mística: consiste em emitir respostas controladoras prévias (mudar o ambiente, pré-comprometer-se) que alteram as variáveis das quais a resposta controlada depende."
    },
    {
      id: "beh-problema-fobias-22",
      difficulty: "medio",
      question: "Para frear compras impulsivas on-line, uma pessoa apaga os dados do cartão salvos no navegador e cria a regra de esperar 48 horas antes de comprar itens supérfluos. Na ótica skinneriana, essas ações constituem:",
      options: [
        "Extinção respondente dos anúncios comerciais digitais.",
        "Comportamento de fuga diante de necessidades financeiras.",
        "Reforçamento negativo das respostas de consumo imediato.",
        "Respostas controladoras que elevam custo e atraso da compra."
      ],
      correctIndex: 3,
      explanation: "Ao remover o pagamento em um clique e introduzir atraso deliberado, a pessoa emite respostas controladoras (Skinner, 1953) que aumentam o custo de resposta e protegem o plano futuro contra a reversão de preferência impulsiva."
    },
    {
      id: "beh-problema-fobias-23",
      difficulty: "medio",
      question: "Em ABA e clínica comportamental (Cooper et al., 2020), qual procedimento define rigorosamente o Reforçamento Diferencial de Comportamentos Alternativos (DRA)?",
      options: [
        "Reforçar uma resposta funcional alternativa enquanto o comportamento-problema entra em extinção.",
        "Reforçar o comportamento-problema somente em dias alternados para enfraquecê-lo gradualmente.",
        "Aplicar punição negativa a qualquer conduta até o indivíduo permanecer em repouso estável.",
        "Entregar reforçadores em intervalos fixos independentemente da resposta emitida no período."
      ],
      correctIndex: 0,
      explanation: "No DRA (Cooper et al., 2020), fortalece-se um comportamento adaptativo que frequentemente cumpre a mesma função do comportamento-problema (como pedir ajuda), enquanto o problema deixa de ser reforçado — alternativa ética à punição."
    },
    {
      id: "beh-problema-fobias-24",
      difficulty: "medio",
      question: "Um aluno grita para chamar a professora até sua mesa. A equipe passa a não atender aos gritos (extinção) e a responder prontamente sempre que ele levanta a mão ou entrega um cartão de pedido. Esse plano exemplifica:",
      options: [
        "Punição positiva mediante reprovação silenciosa em sala.",
        "Dessensibilização sistemática da ansiedade escolar aguda.",
        "Reforçamento Diferencial de Comportamentos Alternativos (DRA).",
        "Condicionamento clássico de segunda ordem em grupo."
      ],
      correctIndex: 2,
      explanation: "Levantar a mão ou entregar o cartão cumpre a mesma função (atenção/ajuda) de modo comunicativo funcional (também alinhado ao FCT), sendo reforçado enquanto o grito entra em extinção — exemplo clássico de DRA (Cooper et al., 2020)."
    },
    {
      id: "beh-problema-fobias-25",
      difficulty: "dificil",
      question: "O que distingue especificamente o Reforçamento Diferencial de Comportamentos Incompatíveis (DRI) em relação ao DRA mais amplo?",
      options: [
        "O DRI emprega exclusivamente reforçadores primários biológicos no treino inicial.",
        "No DRI, a resposta reforçada é fisicamente impossível de ocorrer junto com o problema.",
        "O DRI dispensa suspender o reforçamento que mantém o comportamento indesejado.",
        "No DRI, o comportamento-problema passa a ser reforçado em esquema de razão variável."
      ],
      correctIndex: 1,
      explanation: "O DRI é um subtipo de DRA em que a resposta alternativa escolhida é topograficamente incompatível com a resposta indesejada — não podendo ambas ocorrer no mesmo instante (Cooper et al., 2020), o que potencializa o bloqueio."
    },
    {
      id: "beh-problema-fobias-26",
      difficulty: "medio",
      question: "Um adulto que rói unhas em reuniões on-line treina e reforça o hábito de segurar e pressionar uma bola antiestresse com ambas as mãos ao sentir urgência de levar os dedos à boca. Esse procedimento ilustra:",
      options: [
        "Extinção respondente da tensão muscular das mãos.",
        "Punição negativa por restrição de movimentos livres.",
        "Encadeamento reverso de comportamentos motores finos.",
        "Reforçamento Diferencial de Comportamentos Incompatíveis (DRI)."
      ],
      correctIndex: 3,
      explanation: "Manter ambas as mãos ocupadas na bola é fisicamente incompatível com roer unhas, configurando resposta concorrente incompatível (DRI) — base comportamental do treino de reversão de hábitos sem uso de punição aversiva."
    },
    {
      id: "beh-problema-fobias-27",
      difficulty: "medio",
      question: "Ao iniciar uma intervenção comportamental para mudar hábitos ou manejo de rotina, por que o clínico solicita um registro de automonitoramento (diário ABC)?",
      options: [
        "Para mapear antecedentes e consequências reais e gerar reatividade consciente imediata.",
        "Para impor um custo burocrático punitivo até o cliente abandonar o hábito antigo.",
        "Para substituir definitivamente a necessidade de rearranjar contingências no ambiente.",
        "Para aferir somente reflexos autonômicos incondicionados ocorridos durante o sono."
      ],
      correctIndex: 0,
      explanation: "O registro ABC coleta dados empíricos sobre gatilhos, operações motivadoras e reforçadores mantenedores (Martin & Pear, 2019), além de produzir reatividade terapêutica que amplia o autoconhecimento funcional do cliente."
    },
    {
      id: "beh-problema-fobias-28",
      difficulty: "facil",
      question: "Uma pessoa sedentária tenta correr 10 km no primeiro dia, sente dores e desiste; em outra estratégia, inicia caminhando 10 minutos diários, registra o progresso e amplia o tempo semanalmente. Essa segunda via aplica:",
      options: [
        "Inundação aversiva para eliminar rapidamente o sedentarismo.",
        "Punição positiva da inatividade física durante a rotina.",
        "Modelagem de rotina por aproximações sucessivas graduais.",
        "Extinção operante da resposta de caminhar em ritmo leve."
      ],
      correctIndex: 2,
      explanation: "Fracionar uma meta distante em microetapas de baixo custo de resposta e reforçáveis reduz a aversividade inicial e constrói o hábito gradualmente por modelagem (Skinner, 1953; Martin & Pear, 2019), ao contrário da meta abrupta."
    },
    {
      id: "beh-problema-fobias-29",
      difficulty: "dificil",
      question: "Na perspectiva da Análise do Comportamento (Skinner, 1953; Rachlin, 2000), por que promessas genéricas e autocrítica severa ('segunda-feira terei força de vontade') costumam fracassar na mudança de hábitos?",
      options: [
        "Porque padrões comportamentais adultos tornam-se biologicamente imutáveis após os 25 anos.",
        "Porque não alteram antecedentes nem consequências imediatas nem instalam respostas alternativas.",
        "Porque promessas verbais configuram reflexos respondentes irreversíveis sem controle operante.",
        "Porque estratégias de reforçamento positivo só produzem efeitos estáveis na primeira infância."
      ],
      correctIndex: 1,
      explanation: "Autocrítica e promessas vagas não modificam as variáveis ambientais (Sds, custo de resposta e reforçadores imediatos) que mantêm o hábito antigo, gerando apenas estimulação aversiva que pode até aumentar a esquiva (procrastinação)."
    },
    {
      id: "beh-problema-fobias-30",
      difficulty: "dificil",
      question: "Para prevenir recaídas e assegurar generalização duradoura após tratar fobias ou consolidar novos hábitos (Baer et al., 1968; Craske et al., 2014), qual conduta clínica é mais consistente?",
      options: [
        "Restringir os treinos a um único ambiente controlado, evitando qualquer variação externa.",
        "Manter indefinidamente reforçadores artificiais em esquema contínuo por toda a vida.",
        "Evitar sistematicamente todo contexto que lembre o estímulo ou hábito problemático.",
        "Treinar as novas respostas em múltiplos contextos e conectá-las a reforços naturais."
      ],
      correctIndex: 3,
      explanation: "A generalidade é uma das 7 dimensões da ABA (Baer et al., 1968), e a aprendizagem inibitória (Craske et al., 2014) mostra que variar contextos reduz a renovação do medo enquanto reforçadores naturais garantem manutenção autônoma."
    }
  ];
})();
