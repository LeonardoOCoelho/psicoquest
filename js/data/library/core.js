(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  var lib = {
    intro: {
      title: "Como estudar Psicologia nesta Biblioteca",
      lead: "Esta Biblioteca foi estruturada como um manual de estudos completo: cada área e cada teoria oferece tanto uma visão condensada (Modo Reduzido) para revisão ágil quanto um estudo universitário aprofundado (Modo Completo), apoiado nos livros originais dos autores e em artigos científicos reconhecidos.",
      paragraphs: [
        "A Psicologia não possui uma única matriz explicativa porque o fenômeno humano articula biologia, história, linguagem, cognição, inconsciente, vínculos, cultura e instituições. Estudar cada abordagem e área fundamental pelas suas obras originais — sem perder a clareza didática — permite compreender por que determinado conceito foi criado, qual problema clínico ou científico ele tenta responder e quais são seus limites.",
        "Use o alternador Reduzido / Completo no topo de qualquer página conforme o seu momento de estudo: comece pelo Modo Reduzido para construir o mapa mental da área, mergulhe no Modo Completo para dominar autores, mecanismos conceituais (como o Complexo de Édipo em Freud ou os Esquemas em Beck) e referências bibliográficas, e consolide o aprendizado nos Quizzes, Flashcards e no Caderno."
      ],
      quickTips: [
        {
          title: "Estudo Ativo + Efeito de Testagem",
          text: "Leia um tema no Modo Completo, responda mentalmente às Perguntas de Autoavaliação, salve suas sínteses no Caderno e pratique logo em seguida no Quiz ou nos Flashcards."
        },
        {
          title: "Livros dos Autores & Artigos Reconhecidos",
          text: "No rodapé de cada guia e de cada teoria você encontra a bibliografia em padrão APA (obras clássicas dos autores e artigos científicos de referência) para aprofundar pesquisas, provas e TCC."
        },
        {
          title: "Compare as Lentes Clínicas",
          text: "Use o Comparador Interativo para observar lado a lado como 6 abordagens psicoterapêuticas interpretam a mesma situação humana."
        }
      ]
    },

    approaches: [],
    areasById: {},
    topics: {},
    topicGuides: {},
    topicDeep: {},
    branchesByApproach: {},

    caseComparisons: [
      {
        id: "caso-depressao",
        title: "Tristeza persistente e perda de vontade (Depressão)",
        vignette: "Lucas, 28 anos, perdeu o interesse pelas coisas que amava há meses. Sente cansaço constante, se isola em casa e pensa frequentemente: 'Eu não sirvo para nada e nada vai melhorar.'",
        perspectives: {
          tcc: "Identifica a Tríade Cognitiva Negativa (visão distorcida de si, do mundo e do futuro — Beck, 1979). Trabalha reestruturação desses pensamentos via empirismo colaborativo e Ativação Comportamental para retomar fontes de prazer e domínio.",
          psicanalise: "A partir de 'Luto e Melancolia' (Freud, 1917), escuta o que foi perdido concreta ou simbolicamente e investiga por que recriminações ambivalentes dirigidas ao objeto perdido se voltaram contra o próprio Eu sob um Superego severo.",
          sistemica: "Observa como o isolamento de Lucas se insere em padrões relacionais e ciclos familiares (homeostase, lealdades, papéis), investigando o que o sintoma comunica no sistema e mobilizando recursos da rede afetiva.",
          behaviorismo: "Analisa a redução drástica de reforçadores positivos contingentes ao comportamento (Ferster, 1973; Lewinsohn) e o peso da esquiva (reforço negativo). Rearranja contingências (ABC) para reconstruir repertórios reforçadores.",
          humanismo: "Oferece empatia, congruência e aceitação positiva incondicional (Rogers, 1961) para explorar a incongruência entre Self real e Self ideal e, na ótica existencial (Frankl), investigar o vazio de sentido e valores silenciados.",
          jung: "Vê a depressão como um recolhimento profundo da energia psíquica (regressão criativa da libido). Investiga sonhos, complexos constelados e o esgotamento de uma Persona rígida para abrir caminho à individuação."
        }
      },
      {
        id: "caso-falar-publico",
        title: "Medo intenso de falar em público",
        vignette: "Mariana trava toda vez que precisa apresentar um trabalho. Seu coração dispara, as mãos suam e ela inventa desculpas para faltar, mesmo sabendo que isso prejudica sua carreira.",
        perspectives: {
          tcc: "Aplica o modelo de Clark & Wells (1995): reduz atenção autofocada, identifica previsões catastróficas ('vão me julgar incompetente'), elimina comportamentos de segurança e conduz experimentos comportamentais graduais.",
          psicanalise: "Investiga o valor simbólico do olhar do Outro para Mariana — fantasias de exposição, castração, ideais exigentes do Superego e repetições ligadas à aprovação de figuras parentais.",
          sistemica: "Explora mensagens transgeracionais sobre erro, sucesso e exposição na família de origem e verifica como as reações de familiares ou colegas mantêm ciclos de proteção ou cobrança.",
          behaviorismo: "Explica o medo pelo modelo dos dois fatores (Mowrer): condicionamento respondente do pavor somado à manutenção por reforço negativo (faltar traz alívio imediato). Intervém com exposição gradual e reforçamento de aproximações.",
          humanismo: "Explora condições de valor introjetadas ('só mereço afeto se for perfeita'), trabalha presença no aqui-e-agora (Gestalt) e autenticidade frente ao medo do julgamento.",
          jung: "Analisa a identificação excessiva com a Persona ('preciso parecer impecável') e o temor de que vulnerabilidades relegadas à Sombra venham à tona, trabalhando integração e flexibilidade psíquica."
        }
      },
      {
        id: "caso-procrastinacao",
        title: "Procrastinação crônica e culpa",
        vignette: "Rafael adia há semanas um projeto pessoal importante. Quanto mais adia, mais culpado se sente — e para fugir da culpa, passa horas rolando redes sociais.",
        perspectives: {
          tcc: "Detecta perfeccionismo disfuncional, crenças intermediárias ('se não ficar ótimo, não vale começar') e intolerância ao desconforto. Fraciona metas, testa previsões e intervém na regulação emocional.",
          psicanalise: "Questiona o sentido inconsciente da inibição (Freud, 1926): o que concluir o projeto simboliza — rivalidade edípica, medo de frustrar o Ideal do Eu ou autopunição diante de um Superego tirânico?",
          sistemica: "Examina a função relacional do adiamento: a procrastinação pode integrar um ciclo de cobrança–resistência com familiares ou chefias que exige renegociação de fronteiras e autonomia.",
          behaviorismo: "Mapeia a competição entre consequências imediatas (alívio aversivo por reforço negativo + reforço intermitente das redes sociais) e reforçadores atrasados do projeto, reestruturando controle de estímulos e micro-reforçadores.",
          humanismo: "Verifica se o projeto nasce de um desejo autêntico ou de uma introjeção externa; na Gestalt, investiga em que ponto do ciclo de contato Rafael interrompe sua própria mobilização de energia.",
          jung: "Investiga o atrito entre a vontade unilateral do Ego e resistências simbólicas do inconsciente ou complexos ligados ao fracasso, buscando síntese criativa via diálogo interno."
        }
      }
    ],

    glossary: [
      { term: "Abordagem Psicológica", approach: "Geral", desc: "Conjunto coerente de teorias, conceitos e métodos clínicos usados para compreender a mente e o comportamento humano." },
      { term: "Adultez Emergente", approach: "Desenvolvimento", desc: "Período transicional proposto por Jeffrey Arnett (aproximadamente entre 18 e 25–29 anos) em sociedades contemporâneas, marcado por exploração identitária, instabilidade e transição gradual para papéis adultos." },
      { term: "Aliança Terapêutica", approach: "Geral", desc: "Vínculo de confiança, respeito e colaboração construído entre terapeuta e paciente — um dos maiores preditores de melhora em qualquer abordagem." },
      { term: "Alucinação", approach: "Psicopatologia", desc: "Percepção sensorial vívida (como ouvir vozes) que ocorre na ausência de um estímulo externo real correspondente." },
      { term: "Analisador Institucional", approach: "POT & Institucional", desc: "Acontecimento espontâneo (crise, greve, absenteísmo) ou dispositivo criado pela intervenção que revela contradições, desejos e relações de poder até então ocultos na instituição." },
      { term: "Análise de Implicação", approach: "POT & Institucional", desc: "Conceito da Análise Institucional que rejeita a ilusão de neutralidade absoluta: exige que o psicólogo examine continuamente seus vínculos afetivos, profissionais, ideológicos e institucionais com o campo onde atua." },
      { term: "Análise Funcional (ABC)", approach: "Behaviorismo", desc: "Método que investiga o Antecedente, o Comportamento e a Consequência para descobrir qual função uma ação cumpre na vida da pessoa." },
      { term: "Apego Seguro", approach: "Desenvolvimento", desc: "Vínculo afetivo em que a criança confia que seu cuidador estará disponível, permitindo explorar o mundo com segurança." },
      { term: "Aprendizagem Significativa", approach: "Escolar & Educação", desc: "Conceito de David Ausubel: o novo conhecimento se integra de forma não arbitrária aos conhecimentos prévios relevantes (subsunçores) do estudante." },
      { term: "Arquétipo", approach: "Psicologia Analítica", desc: "Padrão universal e herdado de organizar experiências humanas no inconsciente coletivo (ex: Herói, Sombra, Persona, Self)." },
      { term: "Associação Livre", approach: "Psicanálise", desc: "Regra fundamental da psicanálise: convidar o paciente a dizer tudo o que lhe ocorre, sem filtrar por parecer bobo, incoerente ou embaraçoso." },
      { term: "Ativação Comportamental", approach: "TCC", desc: "Estratégia central contra a depressão que incentiva a retomada gradual de atividades com valor, prazer e senso de domínio." },
      { term: "Awareness", approach: "Humanismo & Existencial", desc: "Termo da Gestalt-terapia para a consciência plena e integrada do que se sente, pensa e faz no momento presente." },
      { term: "Branquitude e Racismo Estrutural", approach: "Social & Comunitária", desc: "Conceitos centrais dos estudos raciais brasileiros (Maria Aparecida Bento e Silvio Almeida): a branquitude analisa o lugar simbólico e material de privilégio racial frequentemente invisibilizado, enquanto o racismo estrutural evidencia sua reprodução histórica nas instituições e subjetividades." },
      { term: "Causalidade Circular", approach: "Sistêmica", desc: "Visão de que nas relações humanas as ações se retroalimentam em ciclos, em vez de haver um único culpado linear." },
      { term: "Choking (Sob Pressão)", approach: "Esporte & e-Sports", desc: "Queda abrupta de rendimento sob alta pressão competitiva em habilidades motoras ou cognitivas que o atleta já domina." },
      { term: "Clínica da Atividade", approach: "POT & Institucional", desc: "Vertente francesa das Clínicas do Trabalho criada por Yves Clot que diferencia atividade realizada e real da atividade (incluindo o que foi impedido), usando métodos como a autoconfrontação para ampliar o poder de agir." },
      { term: "Complexo de Édipo", approach: "Psicanálise", desc: "Conceito nuclear da teoria freudiana (1900–1924): trama inconsciente de desejos amorosos e hostis vivida pela criança diante das figuras parentais na fase fálica, cuja dissolução pela angústia de castração e identificação estrutura o Superego e a lei simbólica." },
      { term: "Consultório na Rua", approach: "Social & Comunitária", desc: "Equipe multiprofissional itinerante da Atenção Primária do SUS voltada ao cuidado integral em saúde física e mental da população em situação de rua, operando no território com vínculo, baixa exigência e Redução de Danos." },
      { term: "Crença Central", approach: "TCC", desc: "Ideia profunda e rígida que uma pessoa desenvolve sobre si mesma, os outros ou o futuro, influenciando seus pensamentos automáticos." },
      { term: "Delírio", approach: "Psicopatologia", desc: "Crença falsa, fixa e resistente a evidências contrárias, não compartilhada pelo contexto cultural da pessoa." },
      { term: "Desenvolvimento do Ciclo Vital", approach: "Desenvolvimento", desc: "Paradigma contemporâneo (Paul Baltes; Papalia & Martorell) que compreende o desenvolvimento humano como processo contínuo, multidimensional, multidirecional e plástico da concepção à velhice." },
      { term: "Desfusão Cognitiva (ACT)", approach: "TCC", desc: "Habilidade de perceber pensamentos apenas como palavras passando pela mente, em vez de verdades literais que comandam nossas ações." },
      { term: "Distorção Cognitiva", approach: "TCC", desc: "Padrão sistemático de erro na interpretação de eventos (como catastrofização, filtro mental ou pensamento tudo-ou-nada)." },
      { term: "Dor Total", approach: "Hospitalar", desc: "Conceito formulado por Cicely Saunders nos Cuidados Paliativos indicando que o sofrimento no adoecimento grave articula quatro dimensões inseparáveis: física, psíquica, social e espiritual." },
      { term: "Empatia", approach: "Humanismo & Existencial", desc: "Capacidade de compreender o mundo interno do outro a partir da perspectiva dele, sem perder a clareza de quem você é." },
      { term: "Empirismo Colaborativo", approach: "TCC", desc: "Postura técnica proposta por Aaron Beck em que terapeuta e paciente atuam em parceria investigativa para formular e testar hipóteses sobre pensamentos e crenças por meio de evidências reais." },
      { term: "Equilibração Majorante", approach: "Desenvolvimento", desc: "Mecanismo autorregulador central na Epistemologia Genética de Jean Piaget que coordena assimilação e acomodação para construir estruturas cognitivas cada vez mais estáveis e abrangentes." },
      { term: "Equipes eMulti na Atenção Primária", approach: "Saúde, Ética & SUS", desc: "Equipes multiprofissionais da Atenção Primária à Saúde no SUS (incluindo psicólogos) que atuam integradas às Unidades Básicas de Saúde e à Estratégia Saúde da Família por meio de atendimento compartilhado, grupos e apoio matricial." },
      { term: "Ergologia", approach: "POT & Institucional", desc: "Abordagem pluridisciplinar proposta por Yves Schwartz segundo a qual trabalhar envolve sempre 'usos de si' e renormalizações singulares diante das normas antecedentes da organização." },
      { term: "Escuta Especializada e Depoimento Especial", approach: "Jurídica & Forense", desc: "Procedimentos distintos previstos na Lei nº 13.431/2017 para crianças e adolescentes vítimas ou testemunhas de violência: a Escuta Especializada ocorre na rede de proteção com foco no cuidado, e o Depoimento Especial ocorre no Judiciário sob protocolo protegido para evitar revitimização." },
      { term: "Esquema Inicial Desadaptativo", approach: "TCC", desc: "Na Terapia dos Esquemas (Jeffrey Young), padrão emocional e cognitivo profundo formado na infância quando necessidades afetivas centrais não foram atendidas." },
      { term: "Esquiva", approach: "Behaviorismo", desc: "Comportamento que impede ou adia o contato com algo temido ou desconfortável; traz alívio curto, mas costuma manter fobias vivas." },
      { term: "Estado de Flow", approach: "Esporte & e-Sports", desc: "Experiência ótima de imersão total, foco sem esforço e equilíbrio entre desafio e habilidade descrita por Mihaly Csikszentmihalyi." },
      { term: "Externalização do Problema", approach: "Sistêmica", desc: "Técnica da Terapia Narrativa (Michael White) que separa a identidade da pessoa do sintoma ('a pessoa não é o problema; o problema é o problema')." },
      { term: "Fidedignidade (Precisão)", approach: "Avaliação Psicológica", desc: "Consistência e estabilidade dos escores de um teste psicológico ao longo do tempo ou entre diferentes itens/avaliadores." },
      { term: "Funções Executivas", approach: "Neuropsicologia", desc: "Conjunto de habilidades mentais de planejamento, controle inibitório, memória de trabalho e flexibilidade cognitiva." },
      { term: "Genograma", approach: "Sistêmica", desc: "Representação gráfica padronizada (McGoldrick & Gerson) de pelo menos três gerações de uma família, mapeando estrutura, vínculos, conflitos e padrões transgeracionais." },
      { term: "Grupos Operativos", approach: "POT & Institucional", desc: "Técnica de intervenção grupal desenvolvida por Enrique Pichon-Rivière centrada em uma tarefa comum, buscando mobilizar papéis, elaborar ansiedades de perda e ataque e promover aprendizagem coletiva." },
      { term: "Holding (Winnicott)", approach: "Psicanálise", desc: "Sustentação física e emocional oferecida por um ambiente suficientemente bom, que dá ao bebê (e ao paciente) sensação de continuidade e segurança." },
      { term: "Individuação", approach: "Psicologia Analítica", desc: "Processo contínuo ao longo da vida de integrar aspectos conscientes e inconscientes para se tornar um indivíduo único e inteiro." },
      { term: "Instituído e Instituinte", approach: "POT & Institucional", desc: "Na Análise Institucional (Lourau e Lapassade), o instituído representa normas, leis e hábitos consolidados, enquanto o instituinte corresponde às forças criativas de contestação e transformação que geram a institucionalização." },
      { term: "Interconsulta Psicológica", approach: "Hospitalar", desc: "Modelo de atuação no hospital em que o psicólogo é solicitado por outra especialidade para avaliar, escutar e orientar o manejo de um paciente, família ou impasse clínico específico." },
      { term: "Interseccionalidade", approach: "Social & Comunitária", desc: "Conceito sistematizado por Kimberlé Crenshaw e aprofundado pelo feminismo negro brasileiro que analisa como marcadores sociais (raça, gênero, classe, deficiência e sexualidade) se entrelaçam estruturalmente na produção de desigualdades e subjetividades." },
      { term: "ISRS e Latência Terapêutica", approach: "Neuropsicologia", desc: "Inibidores Seletivos da Recaptação de Serotonina (ex.: fluoxetina, sertralina), classe de primeira linha para depressão e ansiedade cuja resposta clínica plena costuma exigir 2 a 4 semanas (latência terapêutica) em razão de adaptações de receptores e neuroplasticidade." },
      { term: "Justiça Restaurativa", approach: "Jurídica & Forense", desc: "Paradigma de resolução de conflitos sistematizado por Howard Zehr que desloca o foco exclusivo da punição retributiva para a reparação de danos, a escuta das vítimas, a responsabilização consciente e a reconstrução de vínculos comunitários." },
      { term: "Laudo Psicológico", approach: "Avaliação Psicológica", desc: "Documento técnico resultante de um processo de Avaliação Psicológica, regulamentado pela Resolução CFP nº 06/2019." },
      { term: "Mecanismo de Defesa", approach: "Psicanálise", desc: "Operação inconsciente usada pelo Ego para reduzir angústia diante de conflitos internos (ex: recalque, projeção, negação, sublimação)." },
      { term: "Medicalização da Educação", approach: "Escolar & Educação", desc: "Processo indevido de transformar dificuldades pedagógicas, sociais ou afetivas em supostos transtornos médicos tratados com remédios." },
      { term: "Modelo Biopsicossocial", approach: "História, Ética & SUS", desc: "Paradigma formulado por George Engel (Science, 1977) que supera o reducionismo biomédico ao integrar fatores biológicos, psicológicos e socioculturais na compreensão da saúde e do adoecimento." },
      { term: "Modelo SOC de Baltes", approach: "Desenvolvimento", desc: "Estratégia de regulação adaptativa ao longo da vida e especialmente na velhice baseada em Seleção (escolher metas prioritárias), Otimização (investir recursos nelas) e Compensação (usar novos meios frente a perdas)." },
      { term: "Neuroplasticidade", approach: "Neuropsicologia", desc: "Capacidade do cérebro de criar e reorganizar conexões neurais ao longo da vida em resposta à aprendizagem ou lesões." },
      { term: "Ortotanásia vs. Distanásia", approach: "Hospitalar", desc: "Ortotanásia é a morte digna no tempo natural, com alívio de sintomas e sem abreviar nem prolongar artificialmente o morrer; Distanásia é a obstinação terapêutica fútil que prolonga a agonia sem benefício ao paciente." },
      { term: "Paciente Identificado", approach: "Sistêmica", desc: "Membro da família que carrega o sintoma visível, muitas vezes expressando uma dificuldade de todo o sistema familiar." },
      { term: "Pergunta do Milagre", approach: "Sistêmica", desc: "Intervenção clássica da Terapia Focada na Solução (Steve de Shazer) para ajudar o cliente a visualizar sinais concretos do futuro desejado." },
      { term: "Perito Judicial vs. Assistente Técnico", approach: "Jurídica & Forense", desc: "Pela Resolução CFP nº 08/2010, o perito é o psicólogo nomeado pelo juiz para realizar avaliação imparcial no processo, enquanto o assistente técnico é contratado pela parte para formular quesitos e analisar criticamente o laudo — ambos sem acumular papel de psicoterapeuta." },
      { term: "P-hacking e HARKing", approach: "Pesquisa & Evidências", desc: "Práticas questionáveis de pesquisa (QRPs) que inflacionam falsos positivos: p-hacking consiste em manipular análises ou dados até obter p < 0,05, e HARKing consiste em apresentar uma hipótese criada após conhecer os resultados como se fosse prévia." },
      { term: "Plano Individual de Atendimento (PIA / SINASE)", approach: "Jurídica & Forense", desc: "Instrumento pedagógico e protetivo previsto na Lei do SINASE (Lei nº 12.594/2012), construído de forma participativa com o adolescente em medida socioeducativa e sua família para planejar escolarização, saúde, cultura e projetos de vida." },
      { term: "Posvenção do Suicídio", approach: "Saúde, Ética & SUS", desc: "Conjunto de ações clínicas, comunitárias e institucionais de acolhimento, cuidado ao luto complexo e prevenção de contágio dirigidas a familiares, amigos, escolas e equipes impactados após um suicídio." },
      { term: "Primeiros Cuidados Psicológicos (PCP)", approach: "Saúde, Ética & SUS", desc: "Intervenção humanitária baseada em evidências recomendada pela OMS para emergências e desastres, estruturada nos princípios de Observar, Escutar e Conectar — oferecendo apoio prático e acolhimento sem forçar relatos traumáticos." },
      { term: "Protocolo PRISMA e Estratégia PICO", approach: "Pesquisa & Evidências", desc: "Ferramentas-chave de revisões sistemáticas e metanálises: a estratégia PICO (População, Intervenção, Comparador e Desfecho) estrutura a pergunta de pesquisa, enquanto o protocolo PRISMA garante transparência na busca, triagem e seleção dos estudos." },
      { term: "Protocolo SPIKES", approach: "Hospitalar", desc: "Diretriz em seis etapas (Setting, Perception, Invitation, Knowledge, Emotions e Strategy/Summary) criada por Buckman e Baile para a comunicação empática, clara e estruturada de más notícias em saúde." },
      { term: "Psicofármacos Estabilizadores de Humor", approach: "Neuropsicologia", desc: "Classe medicamentosa (como carbonato de lítio, valproato e lamotrigina) fundamental no tratamento do Transtorno Bipolar para prevenir oscilações extremas entre episódios de mania/hipomania e depressão, com atenção a monitoramento médico contínuo." },
      { term: "Pulsão (Trieb)", approach: "Psicanálise", desc: "Conceito-limite entre o somático e o psíquico formulado por Freud (1915): força constante de origem interna (diferente do instinto biológico fixo) composta por fonte, pressão, meta e objeto variável." },
      { term: "Queixa Escolar", approach: "Escolar & Educação", desc: "Demanda apresentada pela escola sobre um aluno que, na perspectiva crítica, deve ser compreendida na rede de relações e práticas pedagógicas — nunca apenas como defeito individual." },
      { term: "Real, Simbólico e Imaginário", approach: "Psicanálise", desc: "Os três registros fundamentais propostos por Jacques Lacan para compreender a constituição do sujeito humano." },
      { term: "Recalque (Repressão)", approach: "Psicanálise", desc: "Mecanismo pelo qual conteúdos, desejos ou memórias dolorosas são mantidos afastados da consciência." },
      { term: "Reforço Negativo", approach: "Behaviorismo", desc: "Aumento da frequência de um comportamento porque ele retira ou evita um estímulo desagradável (NÃO é punição!)." },
      { term: "SATEPSI", approach: "Avaliação Psicológica", desc: "Sistema do Conselho Federal de Psicologia que avalia e lista os testes psicológicos cientificamente favoráveis para uso no Brasil." },
      { term: "Saturação Teórica e Reflexividade", approach: "Pesquisa & Evidências", desc: "Critérios de rigor em pesquisa qualitativa: saturação indica o ponto em que novas entrevistas não acrescentam sentidos substancialmente novos ao fenômeno, e reflexividade é o exame crítico contínuo da posição do pesquisador na produção dos dados." },
      { term: "Síndrome da Alienação Parental (Crítica Científica)", approach: "Jurídica & Forense", desc: "Termo proposto por Richard Gardner sem validação científica no DSM-5-TR nem na CID-11; fortemente criticado pelo CFP e pela literatura forense por patologizar litígios familiares complexos e poder encobrir denúncias reais de violência doméstica ou abuso." },
      { term: "Síndrome de Descontinuação", approach: "Neuropsicologia", desc: "Conjunto de sintomas físicos e emocionais (tontura, náusea, irritabilidade, insônia e sensações de 'choque elétrico') desencadeados pela interrupção abrupta de psicofármacos como antidepressivos ou ansiolíticos, exigindo desmame médico gradual." },
      { term: "Sombra", approach: "Psicologia Analítica", desc: "Aspectos da personalidade que o Ego rejeita, desconhece ou esconde — inclui tanto fragilidades quanto potenciais não desenvolvidos." },
      { term: "Teoria da Mente", approach: "Desenvolvimento", desc: "Capacidade cognitivo-social, consolidada de modo marcante na Segunda Infância, de atribuir estados mentais próprios e alheios (crenças, intenções, desejos e falsas crenças) distintos dos seus." },
      { term: "Teratógenos", approach: "Desenvolvimento", desc: "Agentes ambientais (como álcool, tabaco, certas infecções, radiação ou fármacos) capazes de interferir no desenvolvimento pré-natal e causar malformações ou prejuízos neurodesenvolvimentais." },
      { term: "Tilt (e-Sports)", approach: "Esporte & e-Sports", desc: "Estado de frustração ou raiva aguda durante partidas competitivas que prejudica a tomada de decisão, a comunicação e a precisão mecânica." },
      { term: "Tomada de Decisão Apoiada (LBI)", approach: "Jurídica & Forense", desc: "Instituto previsto na Lei Brasileira de Inclusão (Lei nº 13.146/2015) que preserva a capacidade civil da pessoa com deficiência, permitindo-lhe escolher ao menos duas pessoas de confiança para apoiá-la na tomada de decisões sobre atos da vida civil." },
      { term: "Transferência", approach: "Psicanálise", desc: "Fenômeno em que afetos, expectativas e padrões de relações passadas são atualizados na relação com o analista." },
      { term: "TREC (Albert Ellis)", approach: "TCC", desc: "Terapia Racional Emotivo-Comportamental: pioneira das terapias cognitivas, focada em debater exigências absolutistas ('tenho que/deveria') pelo modelo ABCDE." },
      { term: "Tríade Hospitalar", approach: "Hospitalar", desc: "Eixo estruturante da Psicologia Hospitalar que compreende o cuidado como ação integrada sobre três polos indissociáveis: o paciente, a família/rede afetiva e a equipe multiprofissional." },
      { term: "Validade (Psicometria)", approach: "Avaliação Psicológica", desc: "Grau em que as evidências e a teoria sustentam que um teste mede realmente o construto que pretende avaliar." },
      { term: "Vontade de Sentido", approach: "Humanismo & Existencial", desc: "Conceito central de Viktor Frankl segundo o qual a busca por um significado próprio é a força motivadora primária do ser humano." },
      { term: "Zona de Desenvolvimento Proximal (ZDP)", approach: "Desenvolvimento", desc: "Conceito de Vygotsky para a distância entre o que a pessoa faz sozinha e o que consegue realizar com mediação de alguém mais experiente." }
    ]
  };

  function registerArea(areaGuide) {
    if (!areaGuide || !areaGuide.id) return;
    lib.areasById[areaGuide.id] = areaGuide;

    // Auto-build compatible entry in lib.approaches (keeps engine.js Match-Column & Search 100% synced!)
    var compatConcepts = (areaGuide.deepConcepts || []).map(function (c) {
      return {
        term: c.term,
        plain: c.shortPlain || c.deepAnalysis || ""
      };
    });

    var compat = {
      id: areaGuide.id,
      tagline: areaGuide.tagline || "",
      summary: areaGuide.summary || "",
      everydayExample: areaGuide.everydayExample || { title: "", scenario: "", breakdown: [] },
      keyConcepts: compatConcepts,
      clinicalView: areaGuide.clinicalView || { title: "Aplicação Prática", items: [] },
      myths: areaGuide.myths || []
    };

    var idx = -1;
    for (var i = 0; i < lib.approaches.length; i++) {
      if (lib.approaches[i].id === areaGuide.id) {
        idx = i;
        break;
      }
    }
    if (idx >= 0) lib.approaches[idx] = compat;
    else lib.approaches.push(compat);

    if (areaGuide.branches && areaGuide.branches.length) {
      lib.branchesByApproach[areaGuide.id] = areaGuide.branches;
    }
  }

  function registerTopics(map) {
    if (!map) return;
    for (var id in map) {
      if (!Object.prototype.hasOwnProperty.call(map, id)) continue;
      var t = map[id];
      lib.topics[id] = t;

      // Sync lightweight topicGuides for Global Search
      lib.topicGuides[id] = {
        intro: t.summary || "",
        keyPoints: t.keyPoints || [],
        example: t.example || ""
      };

      // Sync topicDeep for Flashcards SRS (engine.js getAllFlashcards reads topicDeep[*].technicalTerms)
      var terms = (t.coreConcepts || []).map(function (c) {
        return {
          term: c.term,
          def: c.shortDef || c.deepExplanation || ""
        };
      });
      lib.topicDeep[id] = {
        context: t.context || "",
        deepExplanation: t.deepExplanation || [],
        technicalTerms: terms,
        practice: t.practice || "",
        critiquesOrLimits: t.critiquesOrLimits || "",
        references: []
      };
    }
  }

  window.PsicoQuest.LIBRARY = lib;
  window.PsicoQuest.LibraryAPI = {
    registerArea: registerArea,
    registerTopics: registerTopics
  };
})();