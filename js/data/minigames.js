(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  window.PsicoQuest.MINIGAMES = {
    whoSaidIt: [
      {
        id: "wsi-01",
        difficulty: "facil",
        quote: "Não foi a reunião em si que disparou sua angústia, mas o pensamento imediato de que 'todos perceberam que sou incompetente'. Vamos testar quais evidências sustentam ou refutam essa ideia?",
        context: "Sessão clínica trabalhando ansiedade no ambiente de trabalho",
        approachId: "tcc",
        correctApproachId: "tcc",
        options: ["TCC", "Psicanálise", "Behaviorismo", "Humanismo & Existencial"],
        correctIndex: 0,
        explanation: "A fala destaca a mediação do pensamento automático sobre a emoção e propõe o questionamento de evidências, pilares da Terapia Cognitivo-Comportamental."
      },
      {
        id: "wsi-02",
        difficulty: "facil",
        quote: "Perceba que, ao falar do seu chefe, você trocou sem querer o nome dele pelo nome do seu pai. Vamos escutar o que esse lapso pode estar revelando sobre o lugar que você ocupa nessa relação.",
        context: "Sessão clínica investigando conflitos com figuras de autoridade",
        approachId: "psicanalise",
        correctApproachId: "psicanalise",
        options: ["TCC", "Psicanálise", "Sistêmica", "Behaviorismo"],
        correctIndex: 1,
        explanation: "A atenção ao ato falho (lapso de linguagem) como formação do inconsciente e à repetição transferencial é típica da clínica psicanalítica."
      },
      {
        id: "wsi-03",
        difficulty: "facil",
        quote: "Toda vez que você evita entrar no elevador, o alívio imediato da ansiedade funciona como um reforço negativo, tornando ainda mais provável que você evite novamente na próxima vez.",
        context: "Psicoeducação sobre manutenção de medos e hábitos de esquiva",
        approachId: "behaviorismo",
        correctApproachId: "behaviorismo",
        options: ["Humanismo & Existencial", "Psicologia Analítica", "Behaviorismo", "Psicanálise"],
        correctIndex: 2,
        explanation: "Explicar a manutenção do comportamento de esquiva a partir de contingências e reforçamento negativo é característico do Behaviorismo e da Análise do Comportamento."
      },
      {
        id: "wsi-04",
        difficulty: "facil",
        quote: "Meu papel aqui não é lhe dizer quem você deve ser, mas oferecer um espaço de aceitação incondicional e escuta empática para que você confie na sua própria capacidade de crescimento.",
        context: "Acolhimento inicial em sessão de psicoterapia",
        approachId: "humanismo",
        correctApproachId: "humanismo",
        options: ["Behaviorismo", "TCC", "Sistêmica", "Humanismo & Existencial"],
        correctIndex: 3,
        explanation: "Aceitação positiva incondicional, empatia e confiança na tendência atualizante da pessoa são marcas centrais da Abordagem Centrada na Pessoa de Carl Rogers."
      },
      {
        id: "wsi-05",
        difficulty: "facil",
        quote: "Esse personagem ameaçador que insiste em aparecer nos seus sonhos pode representar aspectos da sua própria Sombra — qualidades e impulsos que você precisou esconder para sustentar sua máscara social.",
        context: "Exploração simbólica de sonhos recorrentes em sessão",
        approachId: "jung",
        correctApproachId: "jung",
        options: ["Psicologia Analítica", "Psicanálise", "TCC", "Sistêmica"],
        correctIndex: 0,
        explanation: "Os conceitos de Sombra, Persona (máscara social) e leitura simbólica dos sonhos pertencem à Psicologia Analítica de Carl Gustav Jung."
      },
      {
        id: "wsi-06",
        difficulty: "facil",
        quote: "Em vez de perguntar apenas 'o que há de errado com o seu filho?', vamos observar como as brigas do casal e as alianças em casa se organizam em torno do sintoma que ele apresenta.",
        context: "Atendimento com pais preocupados com o comportamento escolar do filho",
        approachId: "sistemica",
        correctApproachId: "sistemica",
        options: ["Behaviorismo", "Sistêmica", "TCC", "Psicologia Analítica"],
        correctIndex: 1,
        explanation: "Deslocar o foco do indivíduo isolado ('paciente identificado') para os padrões relacionais e subsistemas familiares é a base da Psicologia Sistêmica."
      },
      {
        id: "wsi-07",
        difficulty: "facil",
        quote: "Quando você conclui que 'toda a apresentação foi um desastre' só porque tropeçou em uma palavra, podemos estar diante de um filtro mental ou pensamento tudo-ou-nada. Que tal montarmos um registro de pensamentos?",
        context: "Sessão focada em autocrítica e perfeccionismo",
        approachId: "tcc",
        correctApproachId: "tcc",
        options: ["Psicanálise", "Humanismo & Existencial", "TCC", "Psicologia Analítica"],
        correctIndex: 2,
        explanation: "Identificar distorções cognitivas (como filtro mental e pensamento dicotômico) e usar o Registro de Pensamentos Disfuncionais são recursos clássicos da TCC."
      },
      {
        id: "wsi-08",
        difficulty: "facil",
        quote: "Não precisamos buscar uma causa oculta dentro da mente para começar a mudar: vamos mapear exatamente o que acontece antes (antecedente), o que você faz (resposta) e o que ganha ou evita depois (consequência).",
        context: "Planejamento de intervenção para mudança de hábito",
        approachId: "behaviorismo",
        correctApproachId: "behaviorismo",
        options: ["Sistêmica", "Psicanálise", "Humanismo & Existencial", "Behaviorismo"],
        correctIndex: 3,
        explanation: "A análise funcional baseada na tríplice contingência (antecedente, resposta e consequência) é a ferramenta central da Análise do Comportamento."
      },
      {
        id: "wsi-09",
        difficulty: "facil",
        quote: "Mesmo quando as circunstâncias externas não podem ser mudadas imediatamente, ainda existe um espaço de liberdade para escolher a atitude com que respondemos à vida e construir um sentido autêntico.",
        context: "Acompanhamento de um paciente em crise de propósito",
        approachId: "humanismo",
        correctApproachId: "humanismo",
        options: ["Humanismo & Existencial", "TCC", "Behaviorismo", "Psicanálise"],
        correctIndex: 0,
        explanation: "A busca de sentido, a liberdade de atitude diante do sofrimento e a responsabilidade pessoal refletem a Logoterapia de Viktor Frankl e a tradição existencial-humanista."
      },
      {
        id: "wsi-10",
        difficulty: "facil",
        quote: "Fale livremente tudo o que vier à sua cabeça, mesmo que pareça sem sentido, desconexo ou constrangedor; é justamente quando a censura diminui que o desejo inconsciente encontra brecha.",
        context: "Enquadre clínico explicando o método de trabalho ao paciente",
        approachId: "psicanalise",
        correctApproachId: "psicanalise",
        options: ["TCC", "Psicanálise", "Behaviorismo", "Sistêmica"],
        correctIndex: 1,
        explanation: "A regra fundamental da associação livre, voltada a contornar a censura do ego e acessar conteúdos inconscientes, define a técnica psicanalítica."
      },
      {
        id: "wsi-11",
        difficulty: "medio",
        quote: "Como o desânimo tem mantido você isolado no quarto, o seu cérebro quase não recebe experiências de prazer ou domínio. Vamos planejar pequenas atividades graduais nesta semana para reativar seu humor?",
        context: "Manejo clínico de um episódio depressivo moderado",
        approachId: "tcc",
        correctApproachId: "tcc",
        options: ["Psicologia Analítica", "Psicanálise", "TCC", "Sistêmica"],
        correctIndex: 2,
        explanation: "A Ativação Comportamental estruturada com monitoramento de prazer e domínio é uma intervenção central da TCC para depressão."
      },
      {
        id: "wsi-12",
        difficulty: "medio",
        quote: "Note como, sempre que nos aproximamos de lembranças ligadas à perda da sua mãe, você chega atrasado ou muda rapidamente de assunto. Essa resistência também nos conta algo muito importante sobre o que está recalcado.",
        context: "Sessão clínica após vários atrasos consecutivos do paciente",
        approachId: "psicanalise",
        correctApproachId: "psicanalise",
        options: ["Behaviorismo", "TCC", "Humanismo & Existencial", "Psicanálise"],
        correctIndex: 3,
        explanation: "Interpretar atrasos e desvios de tema como manifestações de resistência ligadas ao recalque é próprio da escuta psicanalítica."
      },
      {
        id: "wsi-13",
        difficulty: "medio",
        quote: "Em vez de exigir que a criança já permaneça sentada por uma hora inteira, vamos reforçar cada pequeno avanço — primeiro cinco minutos, depois dez — moldando gradualmente o repertório desejado.",
        context: "Orientação parental para manejo comportamental infantil",
        approachId: "behaviorismo",
        correctApproachId: "behaviorismo",
        options: ["Behaviorismo", "Sistêmica", "Psicanálise", "Psicologia Analítica"],
        correctIndex: 0,
        explanation: "O reforçamento diferencial de aproximações sucessivas até atingir o comportamento-alvo é a técnica comportamental da modelagem (shaping)."
      },
      {
        id: "wsi-14",
        difficulty: "medio",
        quote: "Vejo que você fala dessa raiva no passado e olhando para o chão. Como essa emoção está presente no seu corpo aqui e agora, enquanto você aperta os punhos na poltrona?",
        context: "Sessão experiencial trabalhando consciência emocional no presente",
        approachId: "humanismo",
        correctApproachId: "humanismo",
        options: ["TCC", "Humanismo & Existencial", "Psicanálise", "Behaviorismo"],
        correctIndex: 1,
        explanation: "O foco fenomenológico no 'aqui-e-agora', na percepção corporal e na ampliação da awareness caracteriza a Gestalt-terapia dentro do campo humanista-existencial."
      },
      {
        id: "wsi-15",
        difficulty: "medio",
        quote: "A sua reação explosiva ao simples atraso de um colega parece ter uma carga emocional muito maior do que a situação atual explica — como se um complexo autônomo tivesse tomado a frente do seu ego.",
        context: "Reflexão sobre reações afetivas desproporcionais em sessão",
        approachId: "jung",
        correctApproachId: "jung",
        options: ["Behaviorismo", "TCC", "Psicologia Analítica", "Sistêmica"],
        correctIndex: 2,
        explanation: "A noção de complexos carregados de afeto que operam de forma relativamente autônoma em relação ao ego foi formulada por Jung na Psicologia Analítica."
      },
      {
        id: "wsi-16",
        difficulty: "medio",
        quote: "Quanto mais você cobra proximidade, mais ele se recolhe em silêncio; e quanto mais ele se recolhe, mais você sente necessidade de cobrar. Não há um culpado linear, mas um ciclo circular que prende os dois.",
        context: "Sessão de terapia de casal sobre discussões repetitivas",
        approachId: "sistemica",
        correctApproachId: "sistemica",
        options: ["Psicanálise", "Behaviorismo", "Psicologia Analítica", "Sistêmica"],
        correctIndex: 3,
        explanation: "A leitura da causalidade circular (e da pontuação diferente da sequência comunicacional) em vez de culpa linear é um marco da terapia sistêmica."
      },
      {
        id: "wsi-17",
        difficulty: "medio",
        quote: "Ao desenharmos o genograma de três gerações da sua família, ficou visível como o segredo sobre perdas e o padrão de rompimentos se repetem dos seus avós até o seu casamento atual.",
        context: "Mapeamento histórico-relacional em atendimento familiar",
        approachId: "sistemica",
        correctApproachId: "sistemica",
        options: ["Sistêmica", "TCC", "Behaviorismo", "Humanismo & Existencial"],
        correctIndex: 0,
        explanation: "O genograma e a análise de padrões relacionais transgeracionais são ferramentas clássicas da terapia familiar sistêmica (como em Murray Bowen)."
      },
      {
        id: "wsi-18",
        difficulty: "medio",
        quote: "Sua crise aos quarenta anos não precisa ser vista apenas como uma falha, mas como um chamado à individuação: deixar de viver apenas para cumprir papéis externos e integrar a totalidade do seu Self.",
        context: "Atendimento de adulto em transição existencial na meia-idade",
        approachId: "jung",
        correctApproachId: "jung",
        options: ["TCC", "Psicologia Analítica", "Behaviorismo", "Psicanálise"],
        correctIndex: 1,
        explanation: "O processo de individuação (especialmente marcante na segunda metade da vida) e a integração em direção ao Self são conceitos centrais de Jung."
      },
      {
        id: "wsi-19",
        difficulty: "medio",
        quote: "Por que você acha que um cassino consegue manter o jogador puxando a alavanca por horas? Porque o esquema de razão variável produz uma taxa altíssima de resposta e grande resistência à extinção.",
        context: "Explicação clínica sobre comportamentos compulsivos e jogos de azar",
        approachId: "behaviorismo",
        correctApproachId: "behaviorismo",
        options: ["Psicanálise", "Humanismo & Existencial", "Behaviorismo", "Sistêmica"],
        correctIndex: 2,
        explanation: "Esquemas de reforçamento intermitente — especialmente o de razão variável — e resistência à extinção são conceitos fundamentais do condicionamento operante de Skinner."
      },
      {
        id: "wsi-20",
        difficulty: "medio",
        quote: "Essa sensação de 'viver um papel que não é meu' revela uma incongruência entre o seu organismo real e a imagem idealizada que você aprendeu que precisava manter para ser aceito pelos outros.",
        context: "Sessão abordando sofrimento com autoestima e autenticidade",
        approachId: "humanismo",
        correctApproachId: "humanismo",
        options: ["Sistêmica", "Psicanálise", "TCC", "Humanismo & Existencial"],
        correctIndex: 3,
        explanation: "O conceito de incongruência entre o self real (experiência organísmica) e o self ideal, gerada por condições de valor externas, é central na teoria de Carl Rogers."
      },
      {
        id: "wsi-21",
        difficulty: "dificil",
        quote: "Em vez de lutar para eliminar esse pensamento incômodo, experimente observá-lo como apenas palavras passando pela mente — 'estou tendo o pensamento de que vou fracassar' — e dar um passo concreto na direção dos seus valores.",
        context: "Intervenção de terceira onda para ansiedade crônica",
        approachId: "tcc",
        correctApproachId: "tcc",
        options: ["TCC", "Psicanálise", "Psicologia Analítica", "Sistêmica"],
        correctIndex: 0,
        explanation: "Desfusão cognitiva e ação comprometida com valores pertencem à ACT (Terapia de Aceitação e Compromisso), uma das abordagens de terceira onda da família cognitivo-comportamental."
      },
      {
        id: "wsi-22",
        difficulty: "dificil",
        quote: "Na melancolia, diferentemente do luto comum, a sombra do objeto perdido recai sobre o próprio ego; por isso, muitas das autoacusações ferozes que você dirige a si mesmo parecem endereçadas, no fundo, a alguém de quem você também guardava ambivalência.",
        context: "Formulação clínica em caso de depressão grave após rompimento afetivo",
        approachId: "psicanalise",
        correctApproachId: "psicanalise",
        options: ["Humanismo & Existencial", "Psicanálise", "TCC", "Behaviorismo"],
        correctIndex: 1,
        explanation: "A distinção entre luto e melancolia, a identificação narcísica com o objeto perdido e a ambivalência voltada contra o ego vêm diretamente da obra freudiana."
      },
      {
        id: "wsi-23",
        difficulty: "dificil",
        quote: "Em vez de interpretar imediatamente essa imagem do sonho, vamos usar a amplificação simbólica e a imaginação ativa: que mitos, histórias e sentidos pessoais dialogam com essa figura do 'velho sábio' que surgiu?",
        context: "Trabalho aprofundado com material onírico e simbólico",
        approachId: "jung",
        correctApproachId: "jung",
        options: ["Psicanálise", "Behaviorismo", "Psicologia Analítica", "Humanismo & Existencial"],
        correctIndex: 2,
        explanation: "Amplificação simbólica, imaginação ativa e reconhecimento de motivos arquetípicos (como o Velho Sábio) são métodos próprios da Psicologia Analítica."
      },
      {
        id: "wsi-24",
        difficulty: "dificil",
        quote: "Quando os pais evitam discutir suas próprias mágoas conjugais e convocam a filha para servir de confidente e mediadora, forma-se uma triangulação que sobrecarrega a jovem e borra as fronteiras entre os subsistemas.",
        context: "Avaliação estrutural de uma família com filha adolescente ansiosa",
        approachId: "sistemica",
        correctApproachId: "sistemica",
        options: ["TCC", "Psicanálise", "Humanismo & Existencial", "Sistêmica"],
        correctIndex: 3,
        explanation: "Triangulação, fronteiras difusas e subsistemas conjugal e parental são conceitos clássicos da terapia familiar estrutural (Minuchin) e sistêmica (Bowen)."
      },
      {
        id: "wsi-25",
        difficulty: "dificil",
        quote: "Ao suspendermos o reforçador que mantinha as birras, é esperado ocorrer inicialmente um aumento temporário na intensidade e frequência do choro — o chamado pico de extinção — antes que o comportamento diminua de fato.",
        context: "Preparação de cuidadores para um protocolo de extinção comportamental",
        approachId: "behaviorismo",
        correctApproachId: "behaviorismo",
        options: ["Behaviorismo", "Sistêmica", "TCC", "Psicanálise"],
        correctIndex: 0,
        explanation: "O pico (ou explosão) de extinção é um fenômeno empiricamente descrito na Análise do Comportamento quando um comportamento previamente reforçado deixa de produzir consequência reforçadora."
      },
      {
        id: "wsi-26",
        difficulty: "dificil",
        quote: "Vamos mapear sua crença nuclear de desvalor e identificar quais regras condicionais ('se eu não agradar a todos, serei abandonada') e estratégias compensatórias têm sustentado esse esquema desde a infância.",
        context: "Elaboração de conceitualização clínica longitudinal",
        approachId: "tcc",
        correctApproachId: "tcc",
        options: ["Psicanálise", "TCC", "Psicologia Analítica", "Humanismo & Existencial"],
        correctIndex: 1,
        explanation: "A conceitualização cognitiva relacionando crenças centrais/nucleares (como desvalor), crenças intermediárias (regras condicionais) e estratégias compensatórias é a espinha dorsal da TCC de Judith e Aaron Beck."
      },
      {
        id: "wsi-27",
        difficulty: "dificil",
        quote: "Você nota que está presa em uma mensagem contraditória constante: sua família diz 'seja espontânea e independente', mas pune afetivamente qualquer decisão autônoma sua. Esse duplo vínculo paralisa qualquer escolha.",
        context: "Análise de padrões comunicacionais disfuncionais na família",
        approachId: "sistemica",
        correctApproachId: "sistemica",
        options: ["Behaviorismo", "TCC", "Sistêmica", "Psicanálise"],
        correctIndex: 2,
        explanation: "A teoria do duplo vínculo (double bind), formulada por Gregory Bateson e o grupo de Palo Alto, descreve comunicações paradoxais das quais o indivíduo não consegue escapar sem ser punido."
      },
      {
        id: "wsi-28",
        difficulty: "dificil",
        quote: "Talvez o mais importante neste início não seja interpretar precocemente o seu sintoma, mas sustentar um ambiente suficientemente bom e confiável — um holding — onde seu verdadeiro self possa enfim existir sem precisar se defender o tempo todo.",
        context: "Manejo clínico de um paciente com profundo sentimento de futilidade",
        approachId: "psicanalise",
        correctApproachId: "psicanalise",
        options: ["Humanismo & Existencial", "Sistêmica", "Psicologia Analítica", "Psicanálise"],
        correctIndex: 3,
        explanation: "Holding, ambiente suficientemente bom e verdadeiro/falso self são formulações de Donald Winnicott, autor central da Psicanálise contemporânea (escola das relações objetais)."
      },
      {
        id: "wsi-29",
        difficulty: "dificil",
        quote: "Quando você projeta no seu parceiro uma perfeição quase mágica e, ao menor erro dele, cai em profunda decepção, vale explorar como a imagem inconsciente do Animus está mediando esse encantamento e essa cobrança.",
        context: "Análise de padrões amorosos repetitivos em terapia",
        approachId: "jung",
        correctApproachId: "jung",
        options: ["Psicologia Analítica", "TCC", "Sistêmica", "Behaviorismo"],
        correctIndex: 0,
        explanation: "A projeção da Anima ou do Animus sobre parceiros afetivos, gerando idealização intensa e posterior desilusão, é um conceito clássico da Psicologia Analítica junguiana."
      },
      {
        id: "wsi-30",
        difficulty: "dificil",
        quote: "A angústia que você sente diante da finitude e das escolhas não é um defeito mecânico a ser anestesiado; ela sinaliza que você está diante da responsabilidade radical de construir uma existência autêntica.",
        context: "Diálogo terapêutico sobre ansiedade diante de grandes escolhas de vida",
        approachId: "humanismo",
        correctApproachId: "humanismo",
        options: ["Behaviorismo", "Humanismo & Existencial", "TCC", "Psicanálise"],
        correctIndex: 1,
        explanation: "Compreender a angústia existencial diante da finitude, da liberdade e da autenticidade como parte estrutural da condição humana é marca da Psicologia Existencial e Humanista."
      }
    ],

    matchSets: [
      {
        id: "match-01",
        title: "Fundadores e Abordagens",
        subtitle: "Conecte cada autor clássico à escola psicológica que ajudou a fundar.",
        difficulty: "facil",
        pairs: [
          { left: "Aaron Beck", right: "Terapia Cognitivo-Comportamental (modelo cognitivo e tríade depressiva)" },
          { left: "Sigmund Freud", right: "Psicanálise (inconsciente, associação livre e aparelho psíquico)" },
          { left: "B. F. Skinner", right: "Behaviorismo Radical (condicionamento operante e análise funcional)" },
          { left: "Carl Rogers", right: "Psicologia Humanista (Abordagem Centrada na Pessoa e empatia)" },
          { left: "Carl Gustav Jung", right: "Psicologia Analítica (inconsciente coletivo, arquétipos e individuação)" }
        ]
      },
      {
        id: "match-02",
        title: "Distorções Cognitivas na TCC",
        subtitle: "Associe cada distorção cognitiva ao exemplo prático correspondente.",
        difficulty: "facil",
        pairs: [
          { left: "Catastrofização", right: "Prever o pior desfecho possível sem considerar cenários mais prováveis" },
          { left: "Leitura Mental", right: "Ter certeza do que o outro pensa negativamente sobre você sem evidências" },
          { left: "Pensamento Tudo-ou-Nada", right: "Avaliar situações em extremos absolutos ('ou sou perfeito ou um fracasso')" },
          { left: "Personalização", right: "Assumir culpa exclusiva por eventos externos fora do próprio controle" },
          { left: "Filtro Mental", right: "Focar em um único detalhe negativo e ignorar todo o restante positivo" }
        ]
      },
      {
        id: "match-03",
        title: "Mecanismos de Defesa na Psicanálise",
        subtitle: "Relacione cada defesa psíquica ao seu modo característico de operar.",
        difficulty: "medio",
        pairs: [
          { left: "Recalque (Repressão)", right: "Manter representações e desejos conflituosos afastados da consciência" },
          { left: "Projeção", right: "Atribuir a outra pessoa impulsos ou sentimentos inaceitáveis que são próprios" },
          { left: "Racionalização", right: "Criar justificativas aparentemente lógicas para encobrir motivos emocionais" },
          { left: "Deslocamento", right: "Redirecionar um afeto de seu alvo original para um substituto mais seguro" },
          { left: "Sublimação", right: "Canalizar energia pulsional para criações artísticas, intelectuais ou sociais" }
        ]
      },
      {
        id: "match-04",
        title: "Operantes no Behaviorismo",
        subtitle: "Conecte cada processo do condicionamento operante ao seu efeito no comportamento.",
        difficulty: "medio",
        pairs: [
          { left: "Reforço Positivo", right: "Adiciona um estímulo consequente e aumenta a frequência do comportamento" },
          { left: "Reforço Negativo", right: "Remove ou evita um estímulo aversivo e aumenta a frequência do comportamento" },
          { left: "Punição Positiva", right: "Apresenta um estímulo aversivo e reduz a probabilidade futura da resposta" },
          { left: "Extinção Operante", right: "Suspende o reforçador que mantinha a resposta, levando à sua diminuição gradual" },
          { left: "Modelagem (Shaping)", right: "Reforça aproximações sucessivas até construir um comportamento complexo" }
        ]
      },
      {
        id: "match-05",
        title: "Arquétipos de Jung",
        subtitle: "Associe os principais arquétipos e conceitos junguianos às suas definições.",
        difficulty: "medio",
        pairs: [
          { left: "Persona", right: "Máscara social adaptativa usada para interagir com papéis e expectativas coletivas" },
          { left: "Sombra", right: "Aspectos ocultos, rejeitados ou ainda não integrados da própria personalidade" },
          { left: "Self (Si-Mesmo)", right: "Arquétipo central da totalidade psíquica, unificando consciente e inconsciente" },
          { left: "Anima / Animus", right: "Imagens arquetípicas contrassexuais internas que mediam a relação com o inconsciente" },
          { left: "Individuação", right: "Processo contínuo de tornar-se quem se é integrando conteúdos conscientes e inconscientes" }
        ]
      },
      {
        id: "match-06",
        title: "Etapas de Piaget e Erikson",
        subtitle: "Relacione marcos do desenvolvimento cognitivo e psicossocial às suas características.",
        difficulty: "facil",
        pairs: [
          { left: "Sensório-Motor (Piaget)", right: "Descoberta do mundo pelos sentidos e conquista da permanência do objeto (0–2 anos)" },
          { left: "Pré-Operatório (Piaget)", right: "Pensamento simbólico, imaginação intensa e egocentrismo cognitivo (2–7 anos)" },
          { left: "Operatório Formal (Piaget)", right: "Raciocínio abstrato, hipotético-dedutivo e pensamento sobre possibilidades" },
          { left: "Confiança vs. Desconfiança", right: "Primeira crise psicossocial de Erikson, ligada ao cuidado previsível no primeiro ano" },
          { left: "Identidade vs. Confusão de Papéis", right: "Crise psicossocial típica da adolescência voltada à construção do senso de si" }
        ]
      },
      {
        id: "match-07",
        title: "Conceitos de Psicopatologia",
        subtitle: "Conecte cada termo da semiologia psíquica à sua definição precisa.",
        difficulty: "dificil",
        pairs: [
          { left: "Alucinação", right: "Percepção sensorial vívida na ausência de um estímulo externo correspondente" },
          { left: "Ilusão", right: "Percepção distorcida ou deformada de um objeto real presente no ambiente" },
          { left: "Delírio", right: "Crença falsa, fixa e irredutível à argumentação lógica, fora do consenso cultural" },
          { left: "Anedonia", right: "Perda ou acentuada diminuição da capacidade de sentir prazer em atividades habituais" },
          { left: "Insight (Juízo Crítico)", right: "Grau de consciência e reconhecimento que a pessoa tem sobre seu próprio adoecimento" }
        ]
      },
      {
        id: "match-08",
        title: "Avaliação Psicológica & Documentos CFP",
        subtitle: "Associe conceitos psicométricos e documentos da Resolução CFP nº 06/2019 às suas funções.",
        difficulty: "dificil",
        pairs: [
          { left: "SATEPSI", right: "Sistema do CFP que avalia e lista testes psicológicos com parecer favorável" },
          { left: "Fidedignidade", right: "Grau de consistência, estabilidade e precisão dos escores de um instrumento" },
          { left: "Declaração", right: "Documento objetivo que registra apenas comparecimento ou atendimento, sem análise clínica" },
          { left: "Laudo Psicológico", right: "Documento técnico resultante de um processo completo de Avaliação Psicológica" },
          { left: "Parecer Psicológico", right: "Pronunciamento técnico fundamentado que responde a uma questão-problema específica" }
        ]
      }
    ],

    trueOrMyth: [
      {
        id: "tom-01",
        statement: "A Terapia Cognitivo-Comportamental ignora as emoções e a história de vida do paciente, focando apenas em pensar positivo.",
        isTrue: false,
        difficulty: "facil",
        tag: "TCC",
        explanation: "Mito! A TCC trabalha intensamente emoções e investiga a história desenvolvimental para compreender a origem das crenças centrais; além disso, busca pensamento realista baseado em evidências, não 'positivismo tóxico'."
      },
      {
        id: "tom-02",
        statement: "Na TCC, a relação terapêutica colaborativa (empirismo colaborativo) é fundamental para que técnicas cognitivas e comportamentais funcionem bem.",
        isTrue: true,
        difficulty: "facil",
        tag: "TCC",
        explanation: "Verdade! Desde Aaron Beck, o empirismo colaborativo — parceria ativa, calorosa e transparente entre terapeuta e paciente — é considerado base indispensável do tratamento."
      },
      {
        id: "tom-03",
        statement: "Na TCC para transtornos de ansiedade, evitar sistematicamente tudo o que causa medo costuma reduzir o transtorno de forma duradoura.",
        isTrue: false,
        difficulty: "medio",
        tag: "TCC",
        explanation: "Mito! A evitação gera alívio momentâneo, mas impede a desconfirmação do perigo percebido e mantém ou agrava a ansiedade; por isso a exposição gradual é uma estratégia central."
      },
      {
        id: "tom-04",
        statement: "Na Psicanálise, os mecanismos de defesa são sempre sinais de doença mental grave e devem ser completamente eliminados.",
        isTrue: false,
        difficulty: "facil",
        tag: "Psicanálise",
        explanation: "Mito! Todos os seres humanos utilizam mecanismos de defesa para lidar com a angústia; o problema clínico surge quando as defesas se tornam excessivamente rígidas, primitivas ou empobrecedoras."
      },
      {
        id: "tom-05",
        statement: "Na clínica psicanalítica, a transferência não é apenas um obstáculo, mas um elemento central para compreender e elaborar padrões afetivos inconscientes.",
        isTrue: true,
        difficulty: "medio",
        tag: "Psicanálise",
        explanation: "Verdade! Freud percebeu que a reedição de afetos e vínculos passados na relação com o analista funciona como um instrumento privilegiado de trabalho analítico."
      },
      {
        id: "tom-06",
        statement: "Segundo Freud, o conceito de 'pulsão' (Trieb) refere-se a um conceito-limite entre o somático e o psíquico, e não apenas a um instinto biológico rígido.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Psicanálise",
        explanation: "Verdade! Diferente do instinto fixo dos animais, a pulsão humana possui objeto e destinos plásticos, moldados pela história subjetiva e pela cultura."
      },
      {
        id: "tom-07",
        statement: "No Behaviorismo, 'reforço negativo' significa aplicar uma punição severa para diminuir um comportamento indesejado.",
        isTrue: false,
        difficulty: "facil",
        tag: "Behaviorismo",
        explanation: "Mito clássico! Todo reforço AUMENTA a frequência do comportamento; o reforço negativo faz isso pela retirada ou evitação de um estímulo aversivo (ex.: tomar analgésico para remover dor de cabeça)."
      },
      {
        id: "tom-08",
        statement: "O Behaviorismo Radical de Skinner nega a existência de pensamentos, sentimentos e emoções humanas.",
        isTrue: false,
        difficulty: "medio",
        tag: "Behaviorismo",
        explanation: "Mito! Skinner reconhecia eventos privados (pensar, sentir) como comportamentos reais, mas defendia que eles também devem ser explicados pelas contingências ambientais e pela história do organismo, não como causas autônomas."
      },
      {
        id: "tom-09",
        statement: "Na Análise do Comportamento, comportamentos mantidos por reforçamento intermitente tendem a ser mais resistentes à extinção do que os mantidos por reforçamento contínuo.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Behaviorismo",
        explanation: "Verdade! Quando o reforço ocorre de modo intermitente (como em esquemas variáveis), o organismo demora muito mais para discriminar que a contingência foi suspensa."
      },
      {
        id: "tom-10",
        statement: "Na Abordagem Centrada na Pessoa de Carl Rogers, 'aceitação positiva incondicional' significa concordar com todas as atitudes destrutivas do cliente.",
        isTrue: false,
        difficulty: "facil",
        tag: "Humanismo",
        explanation: "Mito! Significa acolher a dignidade e a experiência da pessoa sem julgamento moral condenatório, o que não implica aprovar comportamentos prejudiciais ou abrir mão da autenticidade do terapeuta."
      },
      {
        id: "tom-11",
        statement: "Na Logoterapia de Viktor Frankl, o ser humano é movido primariamente por uma 'vontade de sentido', capaz de sustentar a resiliência mesmo em adversidades extremas.",
        isTrue: true,
        difficulty: "medio",
        tag: "Humanismo",
        explanation: "Verdade! Frankl propôs que a busca de sentido é a força motivacional primária do ser humano, podendo ser realizada por meio da criação, das experiências afetivas e da atitude diante do sofrimento inevitável."
      },
      {
        id: "tom-12",
        statement: "Na pirâmide de Maslow, uma pessoa jamais consegue vivenciar criatividade, afeto ou busca de sentido se não tiver satisfeito 100% de todas as necessidades inferiores.",
        isTrue: false,
        difficulty: "medio",
        tag: "Humanismo",
        explanation: "Mito! O próprio Maslow esclareceu que a hierarquia é dinâmica e flexível, não uma escada rígida de tudo ou nada; necessidades diferentes coexistem e variam em prioridade conforme o indivíduo e o contexto."
      },
      {
        id: "tom-13",
        statement: "Na Psicologia Analítica de Jung, a 'Sombra' contém apenas traços maus, violentos ou destrutivos da personalidade.",
        isTrue: false,
        difficulty: "medio",
        tag: "Jung",
        explanation: "Mito! Embora abrigue impulsos rejeitados, a Sombra também guarda potenciais criativos, vitalidade e talentos não desenvolvidos ('Sombra dourada') que ficaram excluídos da consciência."
      },
      {
        id: "tom-14",
        statement: "Para Jung, o processo de individuação significa isolar-se da sociedade e romper vínculos para tornar-se totalmente autossuficiente.",
        isTrue: false,
        difficulty: "dificil",
        tag: "Jung",
        explanation: "Mito! Jung diferenciava individuação de individualismo: tornar-se quem se é de forma autêntica permite justamente relações mais maduras, éticas e conscientes com a coletividade."
      },
      {
        id: "tom-15",
        statement: "Os tipos psicológicos propostos por Jung (como introversão e extroversão combinados às funções pensamento, sentimento, sensação e intuição) descrevem preferências dinâmicas e não caixas fixas.",
        isTrue: true,
        difficulty: "medio",
        tag: "Jung",
        explanation: "Verdade! Jung enfatizou que ninguém é um tipo 'puro' e que o desenvolvimento psicológico saudável envolve ampliar a consciência também sobre as funções menos desenvolvidas."
      },
      {
        id: "tom-16",
        statement: "De acordo com o primeiro axioma da comunicação humana proposto por Paul Watzlawick, 'é impossível não comunicar' quando duas pessoas estão em interação.",
        isTrue: true,
        difficulty: "facil",
        tag: "Sistêmica",
        explanation: "Verdade! Mesmo o silêncio, o desvio de olhar ou a imobilidade têm valor de mensagem dentro de um contexto relacional."
      },
      {
        id: "tom-17",
        statement: "A Terapia Sistêmica só pode ser realizada quando toda a família comparece junta às sessões presenciais.",
        isTrue: false,
        difficulty: "medio",
        tag: "Sistêmica",
        explanation: "Mito! A abordagem sistêmica é uma lente epistemológica e relacional: ela pode ser aplicada com famílias, casais, grupos e também em atendimento individual, mudando a forma de compreender o sintoma."
      },
      {
        id: "tom-18",
        statement: "Na perspectiva sistêmica, a homeostase familiar pode fazer com que o sistema resista a mudanças mesmo quando o padrão atual gera sofrimento.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Sistêmica",
        explanation: "Verdade! Sistemas tendem a preservar equilíbrios conhecidos; compreender a função do sintoma na manutenção da homeostase ajuda o terapeuta a manejar resistências à mudança."
      },
      {
        id: "tom-19",
        statement: "Os seres humanos utilizam apenas 10% do seu cérebro, deixando os outros 90% inativos esperando para serem ativados.",
        isTrue: false,
        difficulty: "facil",
        tag: "Neuropsicologia",
        explanation: "Mito clássico da neurociência! Exames de neuroimagem mostram que praticamente todas as áreas cerebrais têm funções específicas e são ativadas ao longo do dia, inclusive durante o sono."
      },
      {
        id: "tom-20",
        statement: "A neuroplasticidade não se encerra na infância: o cérebro adulto e idoso continua capaz de reorganizar conexões sinápticas por meio de aprendizagem e reabilitação.",
        isTrue: true,
        difficulty: "facil",
        tag: "Neuropsicologia",
        explanation: "Verdade! Embora a plasticidade seja maior em períodos precoces, o cérebro mantém capacidade adaptativa por toda a vida, sustentando a reabilitação neuropsicológica e novos aprendizados."
      },
      {
        id: "tom-21",
        statement: "As funções executivas, fortemente ligadas ao córtex pré-frontal, englobam habilidades como controle inibitório, memória operacional e flexibilidade cognitiva.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Neuropsicologia",
        explanation: "Verdade! Esse conjunto de processos de alto nível permite planejar metas, inibir impulsos, atualizar informações na mente e ajustar estratégias diante de mudanças."
      },
      {
        id: "tom-22",
        statement: "Na teoria sociocultural de Lev Vygotsky, a Zona de Desenvolvimento Proximal (ZDP) representa aquilo que a criança consegue realizar com mediação qualificada antes de dominar sozinha.",
        isTrue: true,
        difficulty: "medio",
        tag: "Desenvolvimento",
        explanation: "Verdade! Para Vygotsky, a boa aprendizagem se adianta ao desenvolvimento real, atuando exatamente na distância entre o que se faz sozinho e o que se realiza com ajuda."
      },
      {
        id: "tom-23",
        statement: "O desenvolvimento psicológico humano termina ao final da adolescência, restando na vida adulta e na velhice apenas declínio inevitável.",
        isTrue: false,
        difficulty: "facil",
        tag: "Desenvolvimento",
        explanation: "Mito! A perspectiva do curso de vida (life-span) mostra que o desenvolvimento ocorre do nascimento à morte, envolvendo ganhos, adaptações e reorganizações contínuas — inclusive na velhice."
      },
      {
        id: "tom-24",
        statement: "Na teoria do apego de John Bowlby e Mary Ainsworth, um apego seguro na infância funciona como base segura para a criança explorar o ambiente com maior autonomia.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Desenvolvimento",
        explanation: "Verdade! Ao contrário do mito de que acolhimento gera dependência excessiva, a previsibilidade afetiva do cuidador fortalece a segurança interna necessária para a exploração autônoma."
      },
      {
        id: "tom-25",
        statement: "Esquizofrenia significa ter 'múltiplas personalidades' alternando-se dentro da mesma pessoa.",
        isTrue: false,
        difficulty: "facil",
        tag: "Psicopatologia",
        explanation: "Mito muito difundido! A esquizofrenia é um transtorno psicótico marcado por alterações do pensamento, percepção (delírios, alucinações), afeto e cognição — não se confunde com Transtorno Dissociativo de Identidade."
      },
      {
        id: "tom-26",
        statement: "Perguntar de forma direta, cuidadosa e acolhedora se uma pessoa em sofrimento intenso está tendo pensamentos de suicídio 'planta a ideia' na cabeça dela.",
        isTrue: false,
        difficulty: "medio",
        tag: "Psicopatologia",
        explanation: "Mito perigoso! Evidências científicas mostram que abordar o tema de modo empático e aberto não induz ideação suicida; ao contrário, reduz o isolamento e abre caminho para o cuidado."
      },
      {
        id: "tom-27",
        statement: "No diagnóstico diferencial em Psicopatologia, um único episódio de mania bem caracterizado ao longo da vida é suficiente para caracterizar o Transtorno Bipolar Tipo I segundo o DSM-5-TR.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Psicopatologia",
        explanation: "Verdade! Para o Transtorno Bipolar Tipo I exige-se ao menos um episódio maníaco (mesmo que episódios depressivos sejam comuns, não são estritamente obrigatórios para o diagnóstico), diferenciando-o do Tipo II (hipomania + depressão maior)."
      },
      {
        id: "tom-28",
        statement: "No Brasil, qualquer teste psicológico encontrado na internet ou traduzido de livros estrangeiros pode ser usado livremente em laudos clínicos se o psicólogo achar seus resultados coerentes.",
        isTrue: false,
        difficulty: "dificil",
        tag: "Avaliação Psicológica",
        explanation: "Mito! Na prática profissional brasileira, testes psicológicos utilizados como fonte fundamental precisam obrigatoriamente ter parecer favorável vigente no SATEPSI (Resolução CFP nº 31/2022)."
      },
      {
        id: "tom-29",
        statement: "Um teste psicológico pode ter altíssima fidedignidade (precisão) e, ainda assim, não ser válido para o objetivo para o qual está sendo usado.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Avaliação Psicológica",
        explanation: "Verdade! Fidedignidade é condição necessária, mas não suficiente para a validade: uma balança desregulada pode marcar sempre o mesmo peso errado de forma consistente, mas sem medir com validade."
      },
      {
        id: "tom-30",
        statement: "Segundo a Resolução CFP nº 06/2019, a entrega de documentos decorrentes de Avaliação Psicológica deve ser acompanhada de entrevista devolutiva, garantindo compreensão ética dos resultados ao avaliado ou responsável.",
        isTrue: true,
        difficulty: "dificil",
        tag: "Avaliação Psicológica",
        explanation: "Verdade! A normativa do CFP assegura o direito à entrevista devolutiva, salvo impedimentos justificados, reforçando o caráter ético, transparente e cuidadoso da avaliação psicológica."
      }
    ]
  };
})();
