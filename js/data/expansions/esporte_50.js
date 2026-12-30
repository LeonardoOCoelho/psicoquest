(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. FUNDAMENTOS DA PSICOLOGIA DO ESPORTE (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-teoria-fundamentos", [
    {
      id: "esp-teoria-fundamentos-e01",
      difficulty: "facil",
      question: "Qual marco institucional de 1965, realizado em Roma sob liderança do psiquiatra italiano Ferruccio Antonelli, consolidou a organização internacional da Psicologia do Esporte?",
      options: [
        "A criação da Associação Americana de Treinadores Olímpicos de Atletismo.",
        "A fundação da Sociedade Internacional de Psicologia do Esporte (ISSP).",
        "A assinatura do primeiro código mundial antidoping pelo Comitê Olímpico.",
        "A inauguração do laboratório experimental de comportamento motor em Illinois."
      ],
      correctIndex: 1,
      explanation: "O Primeiro Congresso Mundial de Psicologia do Esporte, realizado em Roma em 1965, deu origem à International Society of Sport Psychology (ISSP), presidida por Ferruccio Antonelli. Esse evento institucionalizou o intercâmbio científico global e impulsionou o lançamento do International Journal of Sport Psychology em 1970 (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e02",
      difficulty: "facil",
      question: "Além de fundar o laboratório pioneiro na Universidade de Illinois em 1925, qual contribuição bibliográfica consolidou Coleman Griffith como referência inaugural da Psicologia do Esporte?",
      options: [
        "A tradução de manuais de medicina esportiva europeus sobre fisiologia muscular.",
        "A redação de regulamentos oficiais de arbitragem para ligas universitárias.",
        "A publicação do primeiro tratado sobre treinamento de esportes eletrônicos.",
        "A publicação das obras 'Psychology of Coaching' (1926) e 'Psychology of Athletics' (1928)."
      ],
      correctIndex: 3,
      explanation: "Coleman Griffith não se limitou ao laboratório: sistematizou entrevistas com técnicos e atletas lendários e publicou 'Psychology of Coaching' (1926) e 'Psychology of Athletics' (1928), os primeiros livros dedicados especificamente à aplicação psicológica no esporte. Suas investigações abrangeram atenção, tempo de reação, personalidade e liderança esportiva."
    },
    {
      id: "esp-teoria-fundamentos-e03",
      difficulty: "facil",
      question: "Na década de 1920, paralelamente ao trabalho de Coleman Griffith nos Estados Unidos, dois pesquisadores lideraram o desenvolvimento pioneiro da Psicologia do Esporte na União Soviética. Quem foram eles?",
      options: [
        "Piotr Roudik e Avksenty Puni, fundadores de laboratórios em Moscou e Leningrado.",
        "Ivan Pavlov e Lev Vygotsky, atuando como treinadores de seleções olímpicas.",
        "Yuri Hanin e Alexander Luria, dedicados exclusivamente ao futebol profissional.",
        "Sergei Rubinstein e Mikhail Bakhtin, voltados à análise literária de esportistas."
      ],
      correctIndex: 0,
      explanation: "Na década de 1920, Piotr Roudik (em Moscou) e Avksenty Puni (em Leningrado) criaram laboratórios pioneiros voltados à preparação psicológica de atletas, tempo de reação e autorregulação no esporte soviético. Essa tradição influenciou fortemente a metodologia de treinamento mental adotada posteriormente no Leste Europeu (Samulski, 2009)."
    },
    {
      id: "esp-teoria-fundamentos-e04",
      difficulty: "facil",
      question: "No Brasil, qual pesquisador de origem alemã radicado na Universidade Federal de Minas Gerais (UFMG) desempenhou papel central na sistematização acadêmica e didática da Psicologia do Esporte a partir dos anos 1980?",
      options: [
        "Norman Triplett, autor dos experimentos clássicos com ciclistas em pistas.",
        "Coleman Griffith, fundador do primeiro curso brasileiro de avaliação atlética.",
        "Dietmar Samulski, autor de manuais de referência e formador de pesquisadores.",
        "Robert Weinberg, criador da Sociedade Brasileira de Psicologia do Esporte."
      ],
      correctIndex: 2,
      explanation: "Dietmar Samulski foi figura central na consolidação acadêmica da Psicologia do Esporte no Brasil, liderando o Laboratório de Psicologia do Esporte (LAPES/UFMG), orientando gerações de pesquisadores e publicando obras de referência sobre motivação, estresse, liderança e treinamento mental no contexto esportivo."
    },
    {
      id: "esp-teoria-fundamentos-e05",
      difficulty: "facil",
      question: "Qual entidade científica brasileira, fundada em 2006 com participação marcante de pesquisadoras como Katia Rubio, passou a congregar psicólogos e pesquisadores da Psicologia do Esporte no país?",
      options: [
        "Conselho Nacional de Arbitragem e Fisiologia Desportiva (CNAFD).",
        "Associação Brasileira de Psicologia do Esporte (ABRAPESP).",
        "Confederação Brasileira de Coaching de Alta Performance (CBCAP).",
        "Instituto Nacional de Psicomotricidade e Medicina Atlética (INPMA)."
      ],
      correctIndex: 1,
      explanation: "A Associação Brasileira de Psicologia do Esporte (ABRAPESP), fundada em 2006, tornou-se a principal entidade representativa da área no país, promovendo congressos, diálogo com o Conselho Federal de Psicologia e produção científica comprometida com a ética e a realidade sociocultural brasileira (Rubio, 2011)."
    },
    {
      id: "esp-teoria-fundamentos-e06",
      difficulty: "facil",
      question: "Em que ano o Conselho Federal de Psicologia (CFP) reconheceu oficialmente a Psicologia no Esporte como especialidade profissional no Brasil por meio da Resolução CFP nº 014/2000?",
      options: [
        "Em 2000, formalizando critérios de qualificação para o título de especialista.",
        "Em 1958, imediatamente após a conquista da Copa do Mundo na Suécia.",
        "Em 1979, durante a fundação dos primeiros clubes olímpicos universitários.",
        "Em 2016, por ocasião exclusiva dos Jogos Olímpicos realizados no Rio de Janeiro."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 014/2000 instituiu o título profissional de Especialista em Psicologia e incluiu a Psicologia no Esporte entre as especialidades reconhecidas, posteriormente atualizada por resoluções como a nº 013/2007 e a nº 023/2022. Esse marco fortaleceu a identidade profissional e os critérios técnicos de formação na área."
    },
    {
      id: "esp-teoria-fundamentos-e07",
      difficulty: "facil",
      question: "Na divisão proposta por Weinberg e Gould sobre a atuação aplicada na Psicologia do Esporte, o que distingue o especialista em Psicologia do Esporte Clínica do especialista em Psicologia do Esporte Educacional?",
      options: [
        "O clínico atua apenas em esportes coletivos; o educacional restringe-se a modalidades individuais.",
        "O clínico aplica apenas testes físicos; o educacional prescreve medicação ansiolítica leve.",
        "O educacional trata transtornos psiquiátricos graves; o clínico organiza recreação infantil.",
        "O clínico trata psicopatologias em atletas; o educacional ensina habilidades mentais de performance."
      ],
      correctIndex: 3,
      explanation: "Weinberg e Gould (2017) diferenciam o especialista clínico (habilitado a diagnosticar e tratar transtornos mentais como depressão, transtornos alimentares e dependência química em atletas) do especialista educacional (focado no ensino sistemático de habilidades mentais como foco, metas e regulação de ativação), destacando que no Brasil a atuação psicológica requer registro no CRP."
    },
    {
      id: "esp-teoria-fundamentos-e08",
      difficulty: "facil",
      question: "Qual é o objetivo central da Psicologia do Esporte aplicada ao contexto de reabilitação e ao paradesporto (esporte adaptado)?",
      options: [
        "Selecionar somente atletas paralímpicos com menor grau de limitação funcional visível.",
        "Substituir integralmente a fisioterapia motora por técnicas de sugestão verbal em grupo.",
        "Favorecer autonomia, reconstrução identitária, inclusão social e desempenho sem capacitismo.",
        "Limitar a prática esportiva de pessoas com deficiência a exercícios recreativos sem competição."
      ],
      correctIndex: 2,
      explanation: "No paradesporto e na reabilitação, a Psicologia do Esporte atua tanto na promoção de autonomia, autoestima e superação de barreiras capacitistas quanto na preparação psicológica de alto rendimento de atletas paralímpicos, reconhecendo-os plenamente como sujeitos esportivos de direitos e excelência (Samulski, 2009; Rubio, 2011)."
    },
    {
      id: "esp-teoria-fundamentos-e09",
      difficulty: "facil",
      question: "Segundo a legislação profissional brasileira regulamentada pelo CFP, qual atividade dentro de um clube esportivo é estritamente privativa do psicólogo devidamente inscrito no CRP?",
      options: [
        "A aplicação, correção e interpretação de testes psicológicos regulamentados pelo SATEPSI.",
        "A condução de aquecimento articular e alongamento muscular antes das sessões de treino.",
        "A elaboração de planilhas de periodização de carga física para torneios de longa duração.",
        "A realização de preleções táticas sobre posicionamento defensivo no intervalo das partidas."
      ],
      correctIndex: 0,
      explanation: "Pela Lei nº 4.119/1962 e pelas resoluções do CFP sobre avaliação psicológica (SATEPSI), o uso de testes psicológicos com finalidade de diagnóstico, orientação ou seleção é função privativa do psicólogo. O uso por coaches ou profissionais sem CRP configura exercício ilegal da profissão e compromete o rigor técnico e ético."
    },
    {
      id: "esp-teoria-fundamentos-e10",
      difficulty: "facil",
      question: "Além dos atletas, quais outros atores do ecossistema esportivo constituem público legítimo de intervenção da Psicologia do Esporte?",
      options: [
        "Exclusivamente os torcedores organizados que frequentam arquibancadas em dias de jogo.",
        "Somente médicos ortopedistas e nutricionistas que atuam fora do centro de treinamento.",
        "Apenas patrocinadores interessados em aumentar a visibilidade comercial das equipes.",
        "Treinadores, árbitros, famílias, dirigentes e membros da equipe multidisciplinar."
      ],
      correctIndex: 3,
      explanation: "A Psicologia do Esporte contemporânea abrange todos os agentes envolvidos no fenômeno esportivo: apoia treinadores em liderança e comunicação, árbitros na tomada de decisão sob pressão, famílias na mediação da iniciação esportiva e dirigentes na construção de culturas organizacionais saudáveis (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e11",
      difficulty: "facil",
      question: "Por que a Psicologia do Esporte também inclui a chamada Psicologia do Exercício e da Atividade Física em seu campo de conhecimento?",
      options: [
        "Porque restringe o exercício físico apenas a ex-atletas profissionais aposentados.",
        "Porque estuda determinantes psicológicos da prática física e seus efeitos na saúde mental geral.",
        "Porque determina que toda academia de bairro deve formar atletas para jogos olímpicos.",
        "Porque substitui a educação física escolar por intervenções exclusivamente verbais."
      ],
      correctIndex: 1,
      explanation: "A Psicologia do Exercício investiga tanto os antecedentes psicológicos da adesão à prática física regular quanto os benefícios do exercício sobre humor, ansiedade, depressão, sono e qualidade de vida na população geral — incluindo adultos sedentários, idosos e grupos clínicos (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e12",
      difficulty: "medio",
      question: "Na análise histórica crítica realizada por Katia Rubio sobre a participação de João Carvalhaes na Seleção Brasileira de 1958, qual cautela metodológica contemporânea é destacada a partir daquele episódio pioneiro?",
      options: [
        "Confirmou-se que testes projetivos isolados preveem com 100% de precisão o sucesso em Copas.",
        "Demonstrou-se que psicólogos jamais devem integrar delegações esportivas em viagens oficiais.",
        "Evidenciou-se o risco de diagnósticos psicométricos reducionistas dissociados do contexto do jogo.",
        "Provou-se que a inteligência tática em campo independe completamente de processos cognitivos."
      ],
      correctIndex: 2,
      explanation: "Embora João Carvalhaes tenha aberto portas históricas em 1958, avaliações isoladas da época apontaram suposta 'imaturidade' ou baixos escores em testes gerais para jogadores geniais como Pelé e Garrincha. A Psicologia do Esporte atual aprendeu com esse marco a evitar rótulos deterministas fora do contexto situacional e ecológico da modalidade (Rubio, 2011)."
    },
    {
      id: "esp-teoria-fundamentos-e13",
      difficulty: "medio",
      question: "Em 1913, antes mesmo da fundação dos laboratórios da década de 1920, o Congresso de Psicologia e Fisiologia do Esporte em Lausanne representou um marco histórico importante porque:",
      options: [
        "Foi idealizado por Pierre de Coubertin para discutir dimensões psicológicas e pedagógicas do olimpismo.",
        "Instituiu obrigatoriamente a presença de psicólogos clínicos em todas as federações mundiais.",
        "Lançou o primeiro inventário computadorizado para avaliação de ansiedade competitiva somática.",
        "Proibiu o estudo científico das emoções no esporte por considerá-lo contrário ao amadorismo."
      ],
      correctIndex: 0,
      explanation: "Idealizado pelo Barão Pierre de Coubertin, o Congresso de Lausanne (1913) marcou a entrada formal da expressão 'Psicologia do Esporte' no movimento olímpico moderno, debatendo temas como caráter, autocontrole, educação moral e fadiga nervosa na prática esportiva."
    },
    {
      id: "esp-teoria-fundamentos-e14",
      difficulty: "medio",
      question: "Por que a atuação do psicólogo do esporte no Brasil com arbitragem esportiva requer foco distinto daquele voltado a atletas de alto rendimento?",
      options: [
        "Porque árbitros não sofrem pressão social, críticas públicas nem desgaste emocional em campo.",
        "Porque árbitros não precisam de atenção sustentada nem de regulação fisiológica nas partidas.",
        "Porque o Código de Ética veda o atendimento psicológico a árbitros vinculados a federações.",
        "Porque demanda manejo de hostilidade constante, decisão rápida sob erro visível e assertividade imparcial."
      ],
      correctIndex: 3,
      explanation: "Árbitros competem sob uma assimetria peculiar: acertos raramente são celebrados, enquanto qualquer erro gera hostilidade imediata de atletas, torcida e mídia. O trabalho psicológico com arbitragem focaliza tomada de decisão sob estresse, reset pós-erro, comunicação assertiva e manejo de estigma (Samulski, 2009)."
    },
    {
      id: "esp-teoria-fundamentos-e15",
      difficulty: "medio",
      question: "Ao contrastar o 'psicodiagnóstico esportivo ecológico' contemporâneo com a seleção esportiva baseada apenas em traços fixos de personalidade, qual afirmação reflete o consenso científico atual?",
      options: [
        "Inventários de personalidade geral bastam para prever quais jovens se tornarão campeões olímpicos.",
        "Perfis isolados não predizem sucesso; avaliam-se habilidades situacionais, contexto e demandas da tarefa.",
        "A personalidade do atleta não influencia em nada sua forma de lidar com estresse ou comunicação.",
        "Avaliações psicológicas no esporte devem ser eliminadas porque nenhum instrumento possui validade."
      ],
      correctIndex: 1,
      explanation: "Décadas de pesquisa sintetizadas por Weinberg e Gould (2017) mostraram que traços amplos de personalidade não distinguem confiavelmente campeões de não campeões. A avaliação contemporânea é multifatorial e ecológica, integrando entrevista, observação em treino/jogo e instrumentos específicos para orientar desenvolvimento, não exclusão."
    },
    {
      id: "esp-teoria-fundamentos-e16",
      difficulty: "medio",
      question: "Em um clube profissional, qual é a diferença prática entre 'Psicologia NO Esporte' (aplicação de saberes psicológicos ao contexto) e a postura redutora de 'apagar incêndios' em momentos de crise?",
      options: [
        "Atuar em crises dispensa conhecimento científico prévio sobre a modalidade acompanhada.",
        "A Psicologia no Esporte substitui a comissão técnica na elaboração de treinos táticos semanais.",
        "O trabalho estruturado integra avaliação contínua, prevenção e periodização mental ao ciclo anual.",
        "Apagar incêndios na véspera de finais apresenta evidência superior de mudança comportamental."
      ],
      correctIndex: 2,
      explanation: "A inserção madura da Psicologia do Esporte exige planejamento integrado à periodização anual (pré-temporada, fase competitiva e transição), com diagnóstico institucional, prevenção e treino contínuo — superando a cultura reativa que aciona o psicólogo apenas após derrotas ou crises agudas (Samulski, 2009)."
    },
    {
      id: "esp-teoria-fundamentos-e17",
      difficulty: "medio",
      question: "Durante viagens e concentrações esportivas, o psicólogo frequentemente conversa com atletas em corredores de hotel, ônibus ou refeitórios ('psicologia de corredor'). Qual cuidado ético-técnico é essencial nesse setting ampliado?",
      options: [
        "Proteger privacidade, evitar expor conteúdos sensíveis em público e manter clareza de papel profissional.",
        "Recusar qualquer contato informal fora de uma sala fechada para preservar neutralidade absoluta.",
        "Transformar refeições coletivas em sessões abertas de psicoterapia para ganhar tempo com o elenco.",
        "Compartilhar impressões obtidas em conversas informais com jornalistas que acompanham a delegação."
      ],
      correctIndex: 0,
      explanation: "No esporte, o setting é móvel e a proximidade cotidiana fortalece vínculo e observação naturalística ('hang-out therapy'). Contudo, o psicólogo deve manter rigoroso setting interno, preservar fronteiras profissionais e transferir temas sensíveis para espaços privados que assegurem sigilo (Rubio, 2011; Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e18",
      difficulty: "medio",
      question: "Na prática do esporte voltado à promoção da saúde em pessoas idosas, qual objetivo orienta de forma prioritária a atuação do psicólogo do esporte e do exercício?",
      options: [
        "Exigir quebra periódica de recordes cronometrados para combater o declínio funcional natural.",
        "Substituir o convívio em grupo por treinos solitários para evitar comparações sociais entre idosos.",
        "Aplicar técnicas de hiperativação pré-competitiva voltadas a esportes de contato intenso.",
        "Fortalecer autoeficácia física, vínculos sociais, autonomia funcional e prazer na atividade regular."
      ],
      correctIndex: 3,
      explanation: "Na velhice, a prática física orientada sob perspectiva psicológica protege cognição, humor e independência funcional. Trabalhar autoeficácia, superação de crenças etaristas, socialização e metas realistas aumenta drasticamente a adesão sustentável ao movimento."
    },
    {
      id: "esp-teoria-fundamentos-e19",
      difficulty: "medio",
      question: "Qual crítica fundamental a Psicologia do Esporte baseada em evidências dirige a promessas populares de 'coaching mental milagroso' que garantem eliminar completamente o medo ou assegurar títulos?",
      options: [
        "Essas promessas utilizam excesso de artigos revisados por pares e linguagem científica complexa.",
        "Ignoram fatores multifatoriais do desempenho, patologizam emoções normais e carecem de rigor ético.",
        "Essas práticas funcionam apenas para modalidades olímpicas individuais, falhando em times coletivos.",
        "O coaching motivacional é criticado apenas por cobrar honorários inferiores aos dos psicólogos."
      ],
      correctIndex: 1,
      explanation: "Prometer 'mente blindada sem medo' ou garantia de vitórias viola a ética profissional e contradiz a ciência psicológica: emoções competitivas são naturais e moduláveis, e o resultado depende de múltiplos fatores técnicos, táticos, físicos, psicológicos e contextuais."
    },
    {
      id: "esp-teoria-fundamentos-e20",
      difficulty: "medio",
      question: "Em categorias de base que atendem atletas adolescentes menores de 18 anos, como o psicólogo do esporte deve equilibrar o direito ao sigilo do jovem e o dever de comunicação com pais ou responsáveis?",
      options: [
        "Entregar cópia integral de todas as anotações das sessões aos pais ao final de cada mês.",
        "Jamais dialogar com os responsáveis legais, mesmo diante de risco grave à integridade física do jovem.",
        "Pactuar sigilo dos detalhes íntimos e compartilhar com responsáveis apenas orientações gerais ou riscos graves.",
        "Delegar ao treinador da categoria a decisão sobre quais conteúdos das sessões chegam à família."
      ],
      correctIndex: 2,
      explanation: "Conforme o Código de Ética Profissional do Psicólogo e o ECA, o adolescente tem direito a um espaço confiável e sigiloso, enquanto os responsáveis precisam de devolutivas orientativas gerais. A quebra estrita de sigilo restringe-se a situações de risco grave à integridade, comunicada com transparência e cuidado."
    },
    {
      id: "esp-teoria-fundamentos-e21",
      difficulty: "medio",
      question: "Qual é a relevância dos estudos de memória olímpica e narrativas biográficas de atletas desenvolvidos por Katia Rubio na Universidade de São Paulo (USP)?",
      options: [
        "Resgatar a subjetividade, trajetória sócio-histórica e construção identitária além das estatísticas.",
        "Substituir completamente a pesquisa experimental quantitativa por biografias comerciais de atletas.",
        "Demonstrar que fatores socioeconômicos não interferem no acesso ao esporte de alto rendimento.",
        "Classificar atletas olímpicos antigos segundo escores padronizados de inteligência fluida."
      ],
      correctIndex: 0,
      explanation: "O Grupo de Estudos Olímpicos da USP, coordenado por Katia Rubio, consolidou extensa pesquisa com histórias de vida de atletas olímpicos brasileiros, evidenciando como gênero, classe, políticas públicas, transições de carreira e memória coletiva constituem a experiência esportiva para além de números e medalhas."
    },
    {
      id: "esp-teoria-fundamentos-e22",
      difficulty: "medio",
      question: "Ao atuar em um clube de futebol feminino ou masculino, por que o psicólogo do esporte deve compreender a cultura organizacional, a linguagem técnica e as regras da modalidade acompanhada?",
      options: [
        "Para poder substituir o técnico principal caso este seja suspenso durante uma competição.",
        "Para corrigir diretamente erros biomecânicos e prescrever sistemas táticos ofensivos aos atletas.",
        "Para validar instrumentos psicométricos criados pelos próprios preparadores físicos do elenco.",
        "Para ganhar credibilidade, contextualizar demandas reais e traduzir intervenções à ecologia do jogo."
      ],
      correctIndex: 3,
      explanation: "Conhecer profundamente a lógica interna da modalidade — sem invadir a competência técnica do treinador — permite ao psicólogo formular intervenções ecologicamente válidas, interpretar comportamentos sob estresse real de jogo e estabelecer aliança sólida com atletas e comissão (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e23",
      difficulty: "dificil",
      question: "Um grande clube solicita que o psicólogo aplique uma bateria de testes em 60 adolescentes de 13 anos durante uma 'peneira' e entregue uma lista classificando quem tem 'perfil psicológico de vencedor' para dispensar os demais. Qual análise ética e técnica deve orientar a recusa fundamentada?",
      options: [
        "Aceitar o pedido desde que os testes sejam aplicados em grupo e sem entrevista individual.",
        "Recusar uso determinista: características juvenis estão em desenvolvimento e testes não preveem campeões.",
        "Realizar a triagem solicitada, mas manter os laudos confidenciais apenas com o presidente do clube.",
        "Substituir os testes psicológicos por entrevistas rápidas conduzidas pelos próprios treinadores."
      ],
      correctIndex: 1,
      explanation: "Utilizar avaliação psicológica para rotular e excluir adolescentes como 'sem perfil vencedor' carece de validade preditiva científica e viola o compromisso ético do CFP contra práticas discriminatórias ou deterministas. Na base, avaliações devem subsidiar desenvolvimento pedagógico e acolhimento, nunca sentenças definitivas."
    },
    {
      id: "esp-teoria-fundamentos-e24",
      difficulty: "dificil",
      question: "Após uma derrota marcante em campeonato nacional, uma emissora de TV procura o psicólogo do clube pedindo uma entrevista analisando 'o desequilíbrio emocional do atacante que perdeu o gol decisivo'. Qual conduta respeita o Código de Ética do CFP?",
      options: [
        "Comentar o caso citando apenas traços de ansiedade do atacante sem mencionar dados familiares.",
        "Confirmar em entrevista que o atleta está em tratamento psicológico para demonstrar cuidado do clube.",
        "Recusar comentar qualquer atleta específico, limitando eventuais falas públicas a temas psicoeducativos gerais.",
        "Autorizar a entrevista apenas se a diretoria de comunicação do clube aprovar o roteiro das perguntas."
      ],
      correctIndex: 2,
      explanation: "Pelo Código de Ética Profissional do Psicólogo (arts. 9º e 20), é vedado expor usuários, divulgar diagnósticos ou analisar publicamente casos de pessoas atendidas — mesmo sem citar detalhes íntimos. Na relação com a imprensa, o psicólogo pode prestar esclarecimentos conceituais gerais sobre psicologia do esporte, preservando integralmente o sigilo."
    },
    {
      id: "esp-teoria-fundamentos-e25",
      difficulty: "dificil",
      question: "Um psicólogo do esporte contratado em tempo integral por um clube acompanha o elenco no dia a dia, mas um atleta solicita iniciar psicoterapia profunda para elaborar traumas severos de infância não ligados diretamente à rotina esportiva. Qual análise sobre fronteiras de papel (múltiplas relações) é mais rigorosa?",
      options: [
        "Avaliar conflito de papéis: no clube há convívio diário e vínculo institucional, recomendando encaminhar terapia externa.",
        "Conduzir a psicoterapia profunda no próprio vestiário, pois o vínculo prévio elimina conflitos de papel.",
        "Recusar qualquer escuta inicial do sofrimento do atleta, já que psicólogos do esporte não lidam com emoções.",
        "Informar imediatamente a comissão técnica sobre o trauma infantil para ajustar a carga de treinamentos."
      ],
      correctIndex: 0,
      explanation: "No contexto institucional esportivo, o psicólogo convive diariamente com o atleta, colegas e comissão técnica, configurando múltiplos papéis. Quando emerge demanda de psicoterapia clínica prolongada e profunda, o encaminhamento a um psicoterapeuta externo (mantendo acolhimento e suporte esportivo no clube) protege a neutralidade, o sigilo e o processo terapêutico (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e26",
      difficulty: "dificil",
      question: "A diretoria de um clube tradicional decide substituir o psicólogo do esporte por um ex-jogador famoso certificado em um curso de fim de semana de 'programação neurolinguística e coaching quântico', alegando que ele 'conhece o vestiário'. Qual argumento científico e institucional diferencia rigorosamente os dois papéis?",
      options: [
        "Ex-atletas jamais podem contribuir como mentores esportivos, mesmo em funções de gestão ou assistência.",
        "O psicólogo deve assumir a função de ex-atleta líder de vestiário para competir no mesmo espaço.",
        "A diferença resume-se ao diploma universitário, pois ambos empregam métodos validados equivalentes.",
        "Mentoria experiencial não substitui formação científica regulamentada, avaliação ética e manejo em saúde mental."
      ],
      correctIndex: 3,
      explanation: "Ex-atletas podem exercer papéis valiosos como mentores, auxiliares técnicos ou gestores, mas sua experiência vivida não equivale à formação científica em Psicologia, regulamentada pelo CFP, capacitada para avaliação psicológica, intervenções baseadas em evidências, manejo ético do sigilo e detecção de psicopatologias."
    },
    {
      id: "esp-teoria-fundamentos-e27",
      difficulty: "dificil",
      question: "Em um projeto social esportivo financiado por edital público, o gestor exige reduzir as oficinas socioeducativas para focar apenas em treinos exaustivos que garantam troféus e visibilidade aos patrocinadores. À luz da Psicologia do Esporte crítica (Katia Rubio), qual posicionamento é adequado?",
      options: [
        "Acatar a mudança integralmente, pois vitórias em torneios são a única forma de legitimar o projeto.",
        "Problematizar a instrumentalização do jovem e defender a missão educacional, inclusiva e cidadã do projeto.",
        "Substituir os treinos esportivos por aulas teóricas, eliminando competições amistosas do calendário.",
        "Selecionar os participantes mais velhos para competir e desligar crianças com menor aptidão motora."
      ],
      correctIndex: 1,
      explanation: "Na leitura crítica de Katia Rubio, projetos sociais correm o risco de reproduzir a lógica excludente do esporte-espetáculo quando subordinam o desenvolvimento juvenil a troféus para patrocinadores. Compete ao psicólogo articular gestores, educadores e comunidade para preservar o caráter inclusivo, formativo e protetivo do projeto."
    },
    {
      id: "esp-teoria-fundamentos-e28",
      difficulty: "dificil",
      question: "Durante um atendimento individual, um atleta profissional revela uso clandestino de substância proibida pela agência antidoping, mas afirma que não há risco agudo de morte e proíbe o psicólogo de contar ao médico do clube. Considerando o Código de Ética do CFP, como o psicólogo deve proceder?",
      options: [
        "Denunciar imediatamente o atleta à agência antidoping nacional, pois infrações esportivas anulam o sigilo.",
        "Comunicar o caso em segredo ao diretor executivo do clube para evitar sanções financeiras à instituição.",
        "Manter o sigilo profissional, explorar motivações e riscos à saúde e trabalhar a decisão responsável do atleta.",
        "Interromper o atendimento na hora em protesto moral, registrando o motivo no prontuário aberto do clube."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética do CFP (arts. 9º e 10) protege o sigilo estrito, admitindo quebra apenas em situações excepcionais que envolvam menor prejuízo ou risco grave iminente à vida/integridade — o que não se confunde com fiscalização desportiva. Cabe ao psicólogo manter o sigilo, acolher sem julgamento, problematizar riscos clínicos/éticos do doping e apoiar a autonomia responsável do atleta."
    },
    {
      id: "esp-teoria-fundamentos-e29",
      difficulty: "dificil",
      question: "Um comitê paralímpico contrata um psicólogo sem experiência prévia em paradesporto. Ao planejar o programa anual, qual princípio epistemológico e ético deve evitar vieses capacitistas na intervenção?",
      options: [
        "Adotar metas competitivas menos exigentes do que no esporte olímpico para poupar frustrações.",
        "Focar todo o acompanhamento psicológico exclusivamente na elaboração traumática da deficiência.",
        "Evitar o uso de treinamento de habilidades mentais avançadas por suposta sobrecarga cognitiva.",
        "Tratar atletas paralímpicos como competidores plenos de alto rendimento, adaptando acessibilidade sem infantilizar."
      ],
      correctIndex: 3,
      explanation: "Um erro capacitista frequente é reduzir o atleta paralímpico à sua deficiência ou tratá-lo sob a ótica assistencialista da 'superação inspiradora'. A Psicologia do Esporte ética oferece preparação mental de excelência equivalente ao esporte olímpico, respeitando singularidades, acessibilidade e protagonismo do atleta."
    },
    {
      id: "esp-teoria-fundamentos-e30",
      difficulty: "dificil",
      question: "Ao ingressar em uma federação esportiva que nunca teve setor de Psicologia, o profissional enfrenta forte desconfiança dos atletas ('quem vai ao psicólogo está fraco ou vai perder vaga'). Qual estratégia inicial de inserção institucional é mais eficaz?",
      options: [
        "Integrar-se à rotina de treinos, desmistificar a área com ações coletivas, clarificar sigilo e construir vínculo gradual.",
        "Tornar obrigatórias sessões clínicas semanais com lista de presença enviada ao treinador principal.",
        "Permanecer restrito a uma sala afastada aguardando que atletas em crise procurem ajuda espontaneamente.",
        "Aplicar testes de personalidade na primeira semana e publicar perfis comparativos no mural do clube."
      ],
      correctIndex: 0,
      explanation: "A inserção bem-sucedida em ambientes resistentes ao estigma exige presença cotidiana respeitosa nos treinos, psicoeducação que associe a Psicologia à performance e saúde (não à 'fraqueza'), garantia visível e inviolável do sigilo e intervenções grupais práticas que gerem confiança progressiva (Samulski, 2009; Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-fundamentos-e31",
      difficulty: "dificil",
      question: "Comparando os modelos de atuação clínica, educacional e organizacional/sistêmica na Psicologia do Esporte moderna, qual diagnóstico demonstra integração madura frente à queda de rendimento de um clube inteiro?",
      options: [
        "Concluir de antemão que todos os atletas possuem déficit individual de resiliência emocional.",
        "Investigar simultaneamente variáveis individuais, dinâmica grupal, estilo de liderança e cultura do clube.",
        "Reduzir o problema a variáveis fisiológicas, suspendendo avaliações psicológicas da comissão técnica.",
        "Restringir a intervenção a técnicas individuais de relaxamento sem ouvir dirigentes nem comissão."
      ],
      correctIndex: 1,
      explanation: "A Psicologia do Esporte contemporânea supera o psicologismo individualizante ao integrar níveis de análise: observa habilidades mentais e saúde individual, coesão e comunicação da equipe, liderança técnica e estressores organizacionais do clube (salários atrasados, pressão midiática, gestão de conflitos)."
    },
    {
      id: "esp-teoria-fundamentos-e32",
      difficulty: "dificil",
      question: "Qual distinção epistemológica separa a Psicologia do Esporte acadêmico-científica do uso instrumental puramente mercadológico da subjetividade do atleta ('máquina de vencer a qualquer custo')?",
      options: [
        "A Psicologia científica rejeita a busca por medalhas e recordes no esporte profissional moderno.",
        "O modelo mercadológico é superior porque prioriza exclusivamente a velocidade de resultados imediatos.",
        "A Psicologia ética articula busca de alto desempenho com dignidade humana, autonomia e saúde integral.",
        "Não há tensão ética no alto rendimento, pois desempenho extremo e saúde mental coincidem sempre."
      ],
      correctIndex: 2,
      explanation: "Autores brasileiros como Katia Rubio e consensos internacionais (COI) destacam que alto rendimento e saúde mental frequentemente entram em tensão. A Psicologia do Esporte comprometida eticamente promove excelência esportiva sem instrumentalizar o atleta, defendendo dignidade, autonomia e sustentabilidade de vida para além das competições."
    }
  ]);

  // =========================================================================
  // 2. ATIVACAO, ANSIEDADE & ESTADO DE FLOW (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-teoria-arousal-flow", [
    {
      id: "esp-teoria-arousal-flow-e01",
      difficulty: "facil",
      question: "Segundo a Teoria do Impulso (Drive Theory), originalmente formulada por Clark Hull e aplicada ao desempenho motor por Kenneth Spence, qual relação existe entre ativação e performance?",
      options: [
        "O aumento da ativação reduz linearmente o desempenho em todos os níveis de habilidade.",
        "O desempenho independe do nível de ativação quando o atleta compete diante de torcidas.",
        "A ativação eleva a chance de emitir a resposta dominante: ajuda experts e atrapalha novatos.",
        "A relação entre ativação e desempenho assume sempre a forma simétrica de um U invertido."
      ],
      correctIndex: 2,
      explanation: "Na Teoria do Impulso (Desempenho = Hábito × Impulso), a elevação da ativação intensifica a emissão da resposta dominante. Em atletas experientes com técnicas corretas automatizadas (resposta dominante correta), maior ativação tende a facilitar o desempenho; em iniciantes (cuja resposta dominante ainda contém erros), a hiperativação agrava falhas (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-arousal-flow-e02",
      difficulty: "facil",
      question: "Qual instrumento psicométrico clássico, desenvolvido por Rainer Martens e colaboradores (1990), avalia especificamente a ansiedade-estado competitiva em três subescalas: ansiedade cognitiva, ansiedade somática e autoconfiança?",
      options: [
        "CSAI-2 (Competitive State Anxiety Inventory-2).",
        "ABQ (Athlete Burnout Questionnaire).",
        "GEQ (Group Environment Questionnaire).",
        "PETTLEP (Imagery Equivalence Checklist)."
      ],
      correctIndex: 0,
      explanation: "O CSAI-2 (Martens, Burton, Vealey, Bump & Smith, 1990), posteriormente revisado como CSAI-2R, é o instrumento de referência da Teoria Multidimensional da Ansiedade, medindo situacionalmente antes da prova a ansiedade cognitiva, a ansiedade somática e a autoconfiança competitiva."
    },
    {
      id: "esp-teoria-arousal-flow-e03",
      difficulty: "facil",
      question: "Na Teoria da Reversão aplicada ao esporte por John Kerr (a partir de Michael Apter), o que determina se uma alta ativação fisiológica será vivenciada pelo atleta como excitação prazerosa ou como ansiedade desagradável?",
      options: [
        "Exclusivamente a idade biológica do competidor e o tempo total de treino semanal.",
        "Apenas o número de batimentos cardíacos por minuto medido por frequencímetro.",
        "O tipo de modalidade disputada, pois esportes coletivos geram só estados agradáveis.",
        "A interpretação cognitiva no estado metamotivacional ativo (paratélico ou télico)."
      ],
      correctIndex: 3,
      explanation: "Na Teoria da Reversão (Apter; Kerr), a mesma ativação fisiológica alta é experimentada como ansiedade desagradável no estado télico (sério, focado em resultados e evitação de falhas), mas como excitação revigorante no estado paratélico (lúdico, focado no prazer do processo), podendo reverter rapidamente durante o jogo."
    },
    {
      id: "esp-teoria-arousal-flow-e04",
      difficulty: "facil",
      question: "No estudo da psicofisiologia da ativação esportiva, quais marcadores fisiológicos são classicamente utilizados em conjunto com escalas de autorrelato para mensurar o nível de arousal do atleta?",
      options: [
        "Apenas medidas antropométricas de estatura, envergadura e peso corporal total.",
        "Frequência cardíaca, condutância eletrodérmica da pele, tensão muscular (EMG) e cortisol.",
        "Exclusivamente inventários de traços de personalidade aplicados uma vez por década.",
        "Somente a velocidade média de leitura silenciosa e a memória semântica de longo prazo."
      ],
      correctIndex: 1,
      explanation: "A ativação envolve resposta integrada do sistema nervoso autônomo e eixo HPA, podendo ser avaliada por frequência cardíaca e sua variabilidade (VFC), condutância cutânea (suor palmar), eletromiografia (tensão muscular) e níveis salivares de cortisol, sempre interpretados junto ao autorrelato subjetivo (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-arousal-flow-e05",
      difficulty: "facil",
      question: "Entre os instrumentos desenvolvidos para mensurar ansiedade-traço competitiva (predisposição estável a perceber competições como ameaçadoras), qual é o teste pioneiro de Rainer Martens (1977)?",
      options: [
        "POMS (Profile of Mood States).",
        "ACL-RSI (Return to Sport after Injury Scale).",
        "SCAT (Sport Competition Anxiety Test).",
        "FSS-2 (Flow State Scale-2)."
      ],
      correctIndex: 2,
      explanation: "O SCAT (Sport Competition Anxiety Test), elaborado por Rainer Martens (1977), foi um dos primeiros inventários específicos do esporte voltados a avaliar a ansiedade-traço competitiva, posteriormente complementado por escalas multidimensionais como a Sport Anxiety Scale (SAS-2) de Smith e colaboradores."
    },
    {
      id: "esp-teoria-arousal-flow-e06",
      difficulty: "facil",
      question: "Entre as nove dimensões do Estado de Flow sistematizadas por Mihaly Csikszentmihalyi e Susan Jackson para o esporte, o que caracteriza especificamente a dimensão 'experiência autotélica'?",
      options: [
        "A atividade torna-se intrinsecamente recompensadora, vivida pelo próprio prazer de executá-la.",
        "O competidor passa a depender exclusivamente de prêmios financeiros para manter atenção.",
        "O atleta perde a consciência das regras da modalidade e improvisa gestos fora da tática.",
        "A percepção do tempo acelera-se tanto que o jogador não percebe o término da competição."
      ],
      correctIndex: 0,
      explanation: "Do grego auto (em si) e telos (finalidade), a experiência autotélica significa que a prática esportiva em Flow gera satisfação profunda intrínseca, tornando-se sua própria recompensa e fortalecendo a motivação futura para retornar à atividade (Jackson & Csikszentmihalyi, 1999)."
    },
    {
      id: "esp-teoria-arousal-flow-e07",
      difficulty: "facil",
      question: "No modelo das nove dimensões do Flow de Jackson e Csikszentmihalyi, o que significa a dimensão 'fusão entre ação e consciência' durante uma disputa esportiva?",
      options: [
        "Analisar conscientemente cada contração muscular antes de executar qualquer movimento.",
        "Agir com fluidez tão absorvente que a execução parece espontânea e integrada sem esforço forçado.",
        "Desligar-se dos estímulos da quadra para devanear sobre a celebração após a vitória.",
        "Dividir a atenção igualmente entre o gesto motor, a torcida e os comentários do banco."
      ],
      correctIndex: 1,
      explanation: "Na fusão entre ação e consciência, o atleta está tão absorvido no momento presente que não se percebe separado da ação executada: os movimentos fluem automaticamente com alta precisão, sem a interferência paralisante do pensamento excessivamente analítico."
    },
    {
      id: "esp-teoria-arousal-flow-e08",
      difficulty: "facil",
      question: "De acordo com a hipótese do U invertido (Yerkes & Dodson, 1908), o que ocorre com o desempenho de um atleta quando ele entra em quadra com nível de ativação excessivamente baixo (subativação)?",
      options: [
        "Atinge automaticamente seu pico máximo de precisão e velocidade decisória.",
        "Desenvolve imediatamente rigidez muscular extrema e estreitamento severo da visão.",
        "Mantém exatamente o mesmo rendimento que alcançaria na zona ótima moderada.",
        "Apresenta lentidão de reação, apatia, falta de prontidão e descuido com pistas relevantes."
      ],
      correctIndex: 3,
      explanation: "No extremo esquerdo da curva em U invertido, a subativação compromete a atenção seletiva (foco excessivamente amplo e disperso) e a prontidão neuromotora, resultando em apatia, tempo de reação lento e erros por desengajamento (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-arousal-flow-e09",
      difficulty: "facil",
      question: "No modelo de Yuri Hanin (IZOF), por que o termo 'Zonas' aparece no plural e acompanhado do adjetivo 'Individuais'?",
      options: [
        "Porque cada esporte coletivo possui áreas geográficas fixas na quadra para sentir emoções.",
        "Porque o modelo se restringe apenas a esportes individuais, excluindo modalidades coletivas.",
        "Porque o funcionamento ótimo corresponde a uma faixa própria de cada atleta, não a um ponto único.",
        "Porque todos os atletas apresentam múltiplas zonas ótimas idênticas definidas por idade e sexo."
      ],
      correctIndex: 2,
      explanation: "Yuri Hanin demonstrou empiricamente que o desempenho ótimo não ocorre em um único ponto exato nem em um mesmo patamar para todos: cada atleta tem sua própria faixa (zona) de intensidade emocional ótima, que varia em nível e largura de indivíduo para indivíduo."
    },
    {
      id: "esp-teoria-arousal-flow-e10",
      difficulty: "facil",
      question: "Na dimensão 'perda da autoconsciência' descrita por Csikszentmihalyi no Estado de Flow, o que exatamente desaparece durante a performance de pico?",
      options: [
        "A preocupação egoica com julgamento alheio e autocrítica, preservando a consciência corporal.",
        "A propriocepção física e a capacidade de perceber onde estão companheiros e adversários.",
        "A memória das regras oficiais e do plano tático treinado ao longo da semana competitiva.",
        "A capacidade de sentir alegria ou envolvimento ao encerrar a competição esportiva."
      ],
      correctIndex: 0,
      explanation: "Perder a autoconsciência no Flow não significa perder consciência corporal ou tática; pelo contrário, o atleta fica hiperconsciente dos sinais da tarefa, mas livre da voz crítica e defensiva preocupada em 'como estou parecendo para os outros' (Jackson & Csikszentmihalyi, 1999)."
    },
    {
      id: "esp-teoria-arousal-flow-e11",
      difficulty: "facil",
      question: "Qual característica diferencia fundamentalmente a Teoria da Catástrofe de Fazey e Hardy (1988) da Lei do U Invertido de Yerkes-Dodson?",
      options: [
        "A Teoria da Catástrofe nega que a ativação fisiológica tenha qualquer efeito no desempenho.",
        "A Teoria da Catástrofe inclui a ansiedade cognitiva e prevê quedas abruptas e assimétricas.",
        "A Lei do U Invertido considera exclusivamente esportes de combate, enquanto a Catástrofe foca o xadrez.",
        "A Teoria da Catástrofe sustenta que após um erro o atleta recupera o auge instantaneamente."
      ],
      correctIndex: 1,
      explanation: "Enquanto o U invertido é bidimensional e simétrico (sugerindo declínio gradual e recuperação simples), o modelo tridimensional de Fazey e Hardy (1988) mostra que alta ansiedade cognitiva interage com a ativação fisiológica gerando colapsos súbitos e assimétricos difíceis de reverter."
    },
    {
      id: "esp-teoria-arousal-flow-e12",
      difficulty: "medio",
      question: "Segundo a Teoria Multidimensional da Ansiedade (Martens et al., 1990), como evoluem tipicamente ao longo do tempo a ansiedade cognitiva e a ansiedade somática nos dias e minutos que antecedem o início de uma competição?",
      options: [
        "A somática começa alta uma semana antes; a cognitiva surge apenas nos cinco minutos finais.",
        "Ambas mantêm-se em zero até o apito inicial e atingem o ápice somente após o fim do jogo.",
        "A cognitiva desaparece horas antes da prova; a somática permanece constante por vários dias.",
        "A cognitiva surge cedo e fica estável; a somática sobe perto do início e cai ao começar a ação."
      ],
      correctIndex: 3,
      explanation: "Estudos clássicos com o CSAI-2 (Martens et al., 1990) mostram padrões temporais distintos: a ansiedade cognitiva tende a se elevar dias antes da prova e permanece relativamente estável (a menos que mude a percepção de chance de sucesso), enquanto a ansiedade somática dispara nas últimas horas/minutos e declina rapidamente após o início da disputa."
    },
    {
      id: "esp-teoria-arousal-flow-e13",
      difficulty: "medio",
      question: "Na versão expandida do Modelo IZOF de Yuri Hanin (2000), as emoções competitivas são classificadas em quatro categorias combinando tonalidade hedônica (agradável/desagradável) e impacto funcional. Qual exemplo ilustra corretamente uma emoção 'agradável-disfuncional' (P-)?",
      options: [
        "Raiva controlada que impulsiona um judoca a entrar mais focado e agressivo na pegada.",
        "Euforia excessiva e complacência após abrir grande vantagem, levando a erros por relaxamento.",
        "Pânico paralisante diante de uma final que gera tremores nas mãos e bloqueio decisório.",
        "Serenidade confiante que sustenta precisão máxima de um arqueiro na última flecha."
      ],
      correctIndex: 1,
      explanation: "A matriz 2×2 de Hanin revela que nem toda emoção agradável ajuda o desempenho: alegria excessiva, complacência ou alívio prematuro (categoria P-: agradável-disfuncional) frequentemente reduzem prontidão e vigilância tática, gerando viradas inesperadas."
    },
    {
      id: "esp-teoria-arousal-flow-e14",
      difficulty: "medio",
      question: "Na Teoria da Reversão (Apter; Kerr), como se comportam os estados de baixa ativação fisiológica nos modos metamotivacionais télico e paratélico, respectivamente?",
      options: [
        "No estado télico, baixa ativação é vivida como relaxamento agradável; no paratélico, como tédio.",
        "No estado télico, baixa ativação é vivida como pânico; no paratélico, como euforia extrema.",
        "Em ambos os estados, baixa ativação produz invariavelmente ansiedade somática debilitadora.",
        "A Teoria da Reversão aplica-se somente a estados de hiperativação, ignorando baixa ativação."
      ],
      correctIndex: 0,
      explanation: "O modelo de Kerr (baseado em Apter) estabelece pares opostos: no estado télico (orientado a metas sérias), baixa ativação é agradável (relaxamento) e alta é aversiva (ansiedade); no paratélico (espontâneo/lúdico), baixa ativação é aversiva (tédio) e alta é agradável (excitação)."
    },
    {
      id: "esp-teoria-arousal-flow-e15",
      difficulty: "medio",
      question: "No modelo de canais de experiência ótima derivado de Mihaly Csikszentmihalyi (modelo de quatro quadrantes desafio × habilidade), qual estado subjetivo emerge quando tanto o desafio percebido quanto a habilidade percebida estão ABAIXO da média do atleta?",
      options: [
        "Estado de Flow profundo com elevada absorção cognitiva.",
        "Estado de ansiedade competitiva aguda com hiperativação.",
        "Estado de apatia, marcado por baixo engajamento e desinteresse.",
        "Estado de excitação paratélica com busca intensa de risco."
      ],
      correctIndex: 2,
      explanation: "Csikszentmihalyi refinou o modelo inicial demonstrando que o equilíbrio simples entre baixo desafio e baixa habilidade não produz Flow, mas sim Apatia (baixo investimento atencional e falta de energia). O Flow exige que desafio e habilidade estejam equilibrados em patamar elevado (acima da média pessoal)."
    },
    {
      id: "esp-teoria-arousal-flow-e16",
      difficulty: "medio",
      question: "Qual mecanismo atencional, originalmente descrito por Easterbrook (1959) na Hipótese da Utilização de Pistas, ajuda a explicar por que níveis extremos de ativação prejudicam o desempenho em esportes coletivos abertos?",
      options: [
        "A hiperativação expande indefinidamente o campo visual, trazendo estímulos irrelevantes da torcida.",
        "A ativação elevada melhora sempre a captação simultânea de pistas centrais e periféricas.",
        "A subativação estreita demais a visão periférica, impedindo enxergar colegas distantes.",
        "A hiperativação estreita excessivamente o foco atencional, excluindo pistas periféricas essenciais."
      ],
      correctIndex: 3,
      explanation: "Na Hipótese da Utilização de Pistas (Easterbrook, 1959), conforme a ativação sobe, o foco atencional estreita-se progressivamente: até o nível ótimo, isso elimina distrações irrelevantes; além desse ponto, o estreitamento excessivo ('visão de túnel') bloqueia pistas táticas periféricas cruciais."
    },
    {
      id: "esp-teoria-arousal-flow-e17",
      difficulty: "medio",
      question: "Em relação às limitações empíricas da Teoria do Impulso (Hull-Spence) no esporte de alto rendimento, por que a Psicologia do Esporte moderna abandonou-a como explicação geral da relação ativação-desempenho?",
      options: [
        "Porque estudos demonstram que atletas iniciantes sempre rendem melhor sob pânico extremo.",
        "Porque nem mesmo atletas de elite melhoram indefinidamente com ativação crescente e há diferença entre tarefas.",
        "Porque a teoria se concentra demais na distinção entre ansiedade cognitiva e autoconfiança.",
        "Porque não existem evidências de que respostas motoras possam ser automatizadas com a prática."
      ],
      correctIndex: 1,
      explanation: "A Teoria do Impulso prevê aumento linear indefinido para experts, o que é refutado na prática: mesmo campeões olímpicos sofrem quedas drásticas quando a ativação excede limites funcionais, especialmente em tarefas de precisão fina ou alta complexidade decisória (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-arousal-flow-e18",
      difficulty: "medio",
      question: "Na literatura sobre Flow no esporte (Jackson & Csikszentmihalyi, 1999), quais fatores situacionais atuam frequentemente como bloqueadores imediatos da entrada ou manutenção do Estado de Flow?",
      options: [
        "Interrupções arbitrais prolongadas, dor física aguda, foco excessivo no placar e autocrítica.",
        "Metas claras de processo, feedback imediato da ação e preparação física compatível com o desafio.",
        "Ambiente previsível de rotina pré-competitiva e concentração integral nos sinais do presente.",
        "Percepção elevada de controle sobre a própria execução técnica e equilíbrio desafio-habilidade."
      ],
      correctIndex: 0,
      explanation: "Pesquisas qualitativas com atletas olímpicos (Jackson, 1995; Jackson & Csikszentmihalyi, 1999) apontam que o Flow é frágil diante de interrupções externas (VAR demorado, atrasos), lesões/dor, pensamentos sobre consequências futuras, ambiente negativo da equipe e queda súbita de confiança."
    },
    {
      id: "esp-teoria-arousal-flow-e19",
      difficulty: "medio",
      question: "Em um diagnóstico baseado no Modelo IZOF de Yuri Hanin, como o psicólogo do esporte identifica empiricamente a zona ótima de funcionamento de um atleta específico?",
      options: [
        "Aplicando uma fórmula matemática fixa baseada apenas no peso corporal e na modalidade.",
        "Consultando tabelas normativas universais que definem o escore ideal idêntico para todos os atletas.",
        "Combinando recordação de melhores/piores jogos e registro repetido de emoções e desempenho ao longo da temporada.",
        "Induzindo estados artificiais de pânico em laboratório até que o atleta desista da tarefa."
      ],
      correctIndex: 2,
      explanation: "O perfilagem IZOF utiliza tanto recordações sistemáticas de atuações ótimas e ruins quanto monitoramento longitudinal prospectivo (escalas idiográficas antes/depois de competições), mapeando quais descritores emocionais e faixas de intensidade distinguem consistentemente as melhores performances daquele atleta."
    },
    {
      id: "esp-teoria-arousal-flow-e20",
      difficulty: "medio",
      question: "Na distinção conceitual recente da Psicologia do Esporte (Swann et al., 2017), qual diferença separa o Estado de Flow do chamado 'Estado Clutch' (performance decisiva sob pressão extrema)?",
      options: [
        "O Flow ocorre apenas sob pressão extrema de finais; o estado Clutch ocorre só em treinos leves.",
        "No estado Clutch o atleta sente completa ausência de esforço; no Flow o esforço é sempre penoso.",
        "Não há qualquer distinção: Clutch é apenas a tradução inglesa recente do termo Flow.",
        "O Flow envolve fluidez sem esforço percebido; o Clutch envolve esforço deliberado intenso sob alta pressão."
      ],
      correctIndex: 3,
      explanation: "Estudos de Christian Swann e colaboradores distinguiram duas formas de performance de excelência: 'letting it happen' (Flow — fluidez automática, prazer, ausência de esforço forçado) e 'making it happen' (Clutch — foco hiperdeliberado, elevação consciente de esforço e ativação para vencer momentos críticos)."
    },
    {
      id: "esp-teoria-arousal-flow-e21",
      difficulty: "medio",
      question: "Segundo a extensão do Modelo da Catástrofe proposta por Lew Hardy (1996), qual papel a autoconfiança elevada exerce quando um atleta compete com níveis altos de ansiedade cognitiva e ativação fisiológica?",
      options: [
        "Atua como amortecedor, permitindo sustentar alta ativação e rendimento antes de ocorrer queda brusca.",
        "Acelera imediatamente o colapso catastrófico por gerar complacência em todos os esportes.",
        "Elimina completamente a possibilidade de histerese mesmo após uma queda acentuada de performance.",
        "Neutraliza a influência da ansiedade cognitiva tornando o modelo idêntico à Teoria do Impulso."
      ],
      correctIndex: 0,
      explanation: "Ao incorporar a autoconfiança ao modelo da catástrofe, Hardy (1996) observou que atletas altamente confiantes toleram níveis mais altos de ativação fisiológica e ansiedade cognitiva antes de atingir o ponto de ruptura, funcionando como fator protetor contra quedas precoces."
    },
    {
      id: "esp-teoria-arousal-flow-e22",
      difficulty: "medio",
      question: "Entre as nove dimensões do Flow descritas por Csikszentmihalyi, três são frequentemente categorizadas pela literatura como condições antecedentes estruturais que propiciam a entrada no estado. Quais são elas?",
      options: [
        "Distorção temporal, experiência autotélica e perda da autoconsciência crítica.",
        "Equilíbrio desafio-habilidade, metas claras e feedback imediato e inequívoco.",
        "Hiperativação simpática, pressão extrema de público e orientação estrita para o ego.",
        "Relaxamento muscular profundo, ausência de placar e falta de adversários competitivos."
      ],
      correctIndex: 1,
      explanation: "Pesquisadores como Nakamura e Csikszentmihalyi distinguem as condições proximais que estruturam a entrada no Flow — equilíbrio elevado desafio-habilidade, metas claras momento a momento e feedback imediato — das características fenomenológicas vividas dentro do estado (fusão ação-consciência, controle, distorção temporal, etc.)."
    },
    {
      id: "esp-teoria-arousal-flow-e23",
      difficulty: "dificil",
      question: "Na final de ginástica artística, uma atleta compete com alta ansiedade cognitiva ('se eu cair na trave, perco a vaga olímpica'). Na metade da série, sua frequência cardíaca dispara além do limiar ótimo e ela sofre duas quedas seguidas. Conforme a Teoria da Catástrofe (Fazey & Hardy), por que apenas respirar uma vez não devolve seu desempenho ao nível anterior?",
      options: [
        "Porque o modelo prevê que a ansiedade cognitiva não interfere na recuperação pós-erro.",
        "Porque a curva de recuperação segue exatamente o mesmo trajeto suave da subida de ativação.",
        "Pelo fenômeno de histerese: após o colapso, é preciso reduzir muito a ativação para retornar ao topo.",
        "Porque atletas de modalidades estéticas não respondem a estratégias de regulação autonômica."
      ],
      correctIndex: 2,
      explanation: "A histerese é a assinatura central do modelo cúspide de Fazey e Hardy (1988): sob alta ansiedade cognitiva, uma vez ocorrida a queda abrupta (catástrofe), o desempenho cai para a folha inferior da superfície e não se recupera apenas baixando ligeiramente a ativação — exige redução substancial da ativação fisiológica (e/ou da preocupação cognitiva) para retornar à trajetória funcional."
    },
    {
      id: "esp-teoria-arousal-flow-e24",
      difficulty: "dificil",
      question: "Durante um duelo de tênis, uma jogadora sente o coração acelerado e adrenalina alta no início do set decisivo: nos primeiros games, interpreta a sensação como empolgação lúdica pelo desafio e joga solta; após duas marcações contestadas, passa a pensar obsessivamente em 'não perder o ranking' e a mesma adrenalina vira pânico travado. Qual teoria explica com maior precisão essa mudança abrupta sem alteração da ativação fisiológica?",
      options: [
        "Lei do U Invertido de Yerkes-Dodson, pois o rendimento muda apenas quando a FC muda.",
        "Teoria do Impulso de Hull-Spence, pois atletas experientes sempre pioram sob adrenalina.",
        "Modelo de Nideffer isolado, pois explica exclusivamente variações de humor paratélico.",
        "Teoria da Reversão (Apter; Kerr), evidenciando virada súbita do estado paratélico para o télico."
      ],
      correctIndex: 3,
      explanation: "A Teoria da Reversão (Apter; Kerr) explica especificamente como a mesma intensidade de ativação fisiológica muda instantaneamente de valência hedônica e impacto funcional quando um evento contingente (como erros arbitrais ou foco ameaçador no ranking) dispara uma reversão metamotivacional do estado paratélico (excitação) para o télico (ansiedade)."
    },
    {
      id: "esp-teoria-arousal-flow-e25",
      difficulty: "dificil",
      question: "Um levantador de peso obtém seus recordes mundiais com escore 8/10 de ansiedade somática e tensão raivosa (IZOF alta), enquanto um atirador esportivo da mesma delegação atinge seu auge em 2/10 com calma serena (IZOF baixa). Se um preparador aplicar a ambos a mesma rotina intensa de ativação musical pré-prova, qual previsão decorre do modelo IZOF de Yuri Hanin?",
      options: [
        "O levantador tende a permanecer em sua zona ótima, mas o atirador sairá da IZOF com queda de precisão.",
        "Ambos melhorarão igualmente porque música de alto estímulo é universalmente facilitadora no esporte.",
        "Ambos piorarão porque qualquer elevação de ativação afasta o atleta do estado de calma ideal.",
        "Apenas o levantador será prejudicado, pois esportes de força exigem ativação mínima antes da tentativa."
      ],
      correctIndex: 0,
      explanation: "Pela regra 'in-out of the zone' de Yuri Hanin, o desempenho ótimo ocorre quando os estados psicobiossociais permanecem dentro da zona idiográfica do atleta. Intervenções padronizadas em massa ignoram tanto a variabilidade interindividual quanto as demandas específicas da tarefa, empurrando o atirador para fora de sua zona ótima."
    },
    {
      id: "esp-teoria-arousal-flow-e26",
      difficulty: "dificil",
      question: "Um pesquisador aplica o CSAI-2 em 40 nadadores 48 horas antes, 2 horas antes e 15 minutos antes da final, observando que a ansiedade cognitiva manteve-se estável em nível moderado-alto durante os dois dias, mas só degradou o tempo dos atletas que a avaliaram como 'debilitadora' na escala direcional. Quais dois referenciais teóricos integram esses achados?",
      options: [
        "Teoria do Impulso de Spence e Modelo de Estresse e Lesão de Andersen & Williams.",
        "Teoria Multidimensional da Ansiedade (Martens) e Modelo de Interpretação Direcional (Graham Jones).",
        "Teoria da Catástrofe (Fazey & Hardy) e Modelo de Comprometimento de Raedeke.",
        "Lei de Yerkes-Dodson clássica e Modelo de Liderança de Chelladurai."
      ],
      correctIndex: 1,
      explanation: "Os dados combinam a estabilidade temporal pré-competitiva da ansiedade cognitiva prevista por Martens et al. (CSAI-2) com o achado de Graham Jones (1995) de que a interpretação direcional (facilitadora vs. debilitadora), mediada pela percepção de controle e autoconfiança, prediz melhor o desempenho do que a intensidade bruta isolada."
    },
    {
      id: "esp-teoria-arousal-flow-e27",
      difficulty: "dificil",
      question: "Um maratonista de elite relata que, nos primeiros 25 km, correu com leveza absoluta, sem perceber o passar das horas e sem esforço consciente; nos últimos 4 km, sob forte dor muscular e ameaça do rival, ativou foco estreito, elevou deliberadamente o esforço e sustentou o ritmo até cruzar em primeiro. À luz da literatura contemporânea (Csikszentmihalyi; Swann et al.), como analisar a transição entre os dois trechos?",
      options: [
        "O primeiro trecho foi apatia por baixa habilidade; o segundo trecho foi pânico catastrófico.",
        "Apenas o primeiro trecho representa excelência psicológica; o segundo indica perda total de controle.",
        "Ambos os trechos representam exatamente o mesmo estado fenomenológico de Flow autotélico.",
        "Houve transição funcional do Estado de Flow ('deixar fluir') para o Estado Clutch ('fazer acontecer')."
      ],
      correctIndex: 3,
      explanation: "Swann e colaboradores mostraram que atletas de elite frequentemente transitam do Estado de Flow (absorção fluida, distorção temporal, baixo esforço percebido) para o Estado Clutch (esforço deliberado, hiperconcentração sob pressão e desconforto físico) na reta final, sendo ambos estados psicológicos ótimos complementares."
    },
    {
      id: "esp-teoria-arousal-flow-e28",
      difficulty: "dificil",
      question: "Em um estudo sobre atenção e ativação, um armador de handebol precisa perceber três colegas em infiltração simultânea, mas em finais tensas relata: 'Só enxergo o marcador na minha frente e perco os pontas livres'. Qual mecanismo explica esse fenômeno e qual direção de intervenção psicofisiológica é indicada?",
      options: [
        "Subativação crônica ampliando demais o foco; aplicar técnicas energizantes para estreitar a visão.",
        "Estado de tédio paratélico; elevar a cobrança sobre o placar para restaurar alerta periférico.",
        "Estreitamento atencional excessivo por hiperativação (Easterbrook); modular ativação e ampliar leitura.",
        "Perda da autoconsciência típica do Flow; estimular autocrítica intensa durante as jogadas ofensivas."
      ],
      correctIndex: 2,
      explanation: "Segundo a Hipótese da Utilização de Pistas de Easterbrook (1959), hiperativação excessiva provoca estreitamento perceptivo extremo ('visão de túnel'), eliminando pistas periféricas vitais em esportes coletivos. Reduzir a ativação para a zona ótima restaura a largura atencional necessária à leitura tática."
    },
    {
      id: "esp-teoria-arousal-flow-e29",
      difficulty: "dificil",
      question: "Um técnico tenta 'forçar o Flow' na equipe antes de uma semifinal repetindo insistentemente: 'Vocês precisam entrar em Flow hoje, fiquem atentos para ver se estão em Flow a cada lance!'. Por que essa instrução tende a produzir o efeito exatamente oposto?",
      options: [
        "Porque monitorar se está em Flow induz autoconsciência avaliativa e quebra a fusão ação-consciência.",
        "Porque o Estado de Flow só acontece em treinamentos individuais, jamais em jogos de semifinal.",
        "Porque metas claras e concentração na tarefa são incompatíveis com o surgimento do Flow.",
        "Porque atletas profissionais só entram em Flow quando enfrentam adversários tecnicamente inferiores."
      ],
      correctIndex: 0,
      explanation: "O Flow é um subproduto emergente, não um alvo que se obtém por monitoramento direto (Jackson & Csikszentmihalyi, 1999). Vigiar o próprio estado ('estou em Flow agora?') ativa a autoconsciência reflexiva e desvia atenção das pistas imediatas da tarefa; o caminho eficaz é estruturar metas de processo, equilíbrio desafio-habilidade e presença plena."
    },
    {
      id: "esp-teoria-arousal-flow-e30",
      difficulty: "dificil",
      question: "Ao avaliar um jogador de futebol com o CSAI-2 imediatamente antes da partida, observa-se ansiedade cognitiva muito baixa, autoconfiança elevada e ansiedade somática muito elevada, mas o atleta afirma sentir-se 'elétrico e pronto para devorar o campo'. Como a integração da Teoria Multidimensional com a IZOF e Graham Jones interpreta esse perfil?",
      options: [
        "O atleta entrará inevitavelmente em catástrofe porque toda ansiedade somática alta é nociva.",
        "O perfil indica transtorno de pânico agudo mascarado por negação psicológica defensiva.",
        "O atleta está em estado de apatia do modelo de Flow devido à baixa ansiedade cognitiva.",
        "Com baixa ansiedade cognitiva e alta confiança, a ativação somática alta pode ser facilitadora na IZOF."
      ],
      correctIndex: 3,
      explanation: "Sob baixa ansiedade cognitiva e alta autoconfiança, um nível somático elevado frequentemente é interpretado como facilitador (Graham Jones) e pode situar-se exatamente dentro da zona ótima de funcionamento (IZOF) de um jogador de contato/intensidade, sem disparar a superfície catastrófica de Fazey e Hardy."
    },
    {
      id: "esp-teoria-arousal-flow-e31",
      difficulty: "dificil",
      question: "Na análise crítica comparativa entre a Teoria Multidimensional da Ansiedade (Martens) e o Modelo da Catástrofe (Fazey & Hardy), qual falha preditiva empírica da Teoria Multidimensional o Modelo da Catástrofe procurou superar?",
      options: [
        "A Teoria Multidimensional ignorava completamente o conceito de ansiedade cognitiva em atletas.",
        "A Teoria Multidimensional tratava ansiedade cognitiva e somática como efeitos independentes, sem interação.",
        "A Teoria Multidimensional afirmava que ansiedade somática melhora linearmente o rendimento motor.",
        "A Teoria Multidimensional descartava a possibilidade de aplicar questionários antes das competições."
      ],
      correctIndex: 1,
      explanation: "O modelo de Martens et al. previa efeitos separados (aditivos) — linear negativo para ansiedade cognitiva e U invertido para somática — sem modelar a interação entre ambas. Fazey e Hardy (1988) superaram essa limitação demonstrando que a ansiedade cognitiva modera a forma da curva ativação-desempenho, podendo até elevar o pico se a ativação permanecer controlada, mas provocando colapso se exceder o limiar."
    },
    {
      id: "esp-teoria-arousal-flow-e32",
      difficulty: "dificil",
      question: "Em um programa de periodização psicológica para uma equipe de basquete, como o psicólogo pode articular o Modelo IZOF (Hanin) com a Teoria da Reversão (Kerr) para orientar atletas que oscilam entre apatia em jogos contra lanternas e pânico em clássicos?",
      options: [
        "Aplicando o mesmo áudio de relaxamento profundo antes de todos os jogos da temporada inteira.",
        "Aumentando punições financeiras contra adversários fracos para gerar medo equivalente ao dos clássicos.",
        "Mapeando a IZOF individual e treinando gatilhos que elevem desafio (contra tédio) e induzam reversão paratélica sob pressão.",
        "Eliminando o uso de escalas emocionais para evitar que os atletas tomem consciência de seu arousal."
      ],
      correctIndex: 2,
      explanation: "Articular IZOF e Teoria da Reversão permite regulação bidirecional inteligente: contra rivais mais fracos, criar metas desafiadoras de processo e estratégias energizantes tira o atleta da subativação/tédio para sua IZOF; em clássicos, reenquadramento cognitivo e foco lúdico-competitivo promovem reversão do télico (ameaça) para o paratélico/desafio (excitação funcional)."
    }
  ]);

  // =========================================================================
  // 3. TREINAMENTO DE HABILIDADES PSICOLOGICAS - PST (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-teoria-habilidades", [
    {
      id: "esp-teoria-habilidades-e01",
      difficulty: "facil",
      question: "No Treinamento de Habilidades Psicológicas (PST), qual é o objetivo principal da fase inicial denominada 'Fase de Educação'?",
      options: [
        "Automatizar técnicas mentais avançadas sob ruído extremo em finais oficiais.",
        "Aplicar sanções disciplinares a atletas que demonstram desconhecimento teórico.",
        "Substituir integralmente os treinos táticos semanais por aulas expositivas longas.",
        "Esclarecer como habilidades mentais afetam a performance e diagnosticar necessidades."
      ],
      correctIndex: 3,
      explanation: "Segundo Weinberg e Gould (2017), na fase de Educação muitos atletas ainda acreditam que habilidades mentais são 'dons inatos'. Essa etapa desmistifica o PST, demonstra sua treinabilidade científica e realiza uma avaliação inicial das forças e lacunas psicológicas do atleta."
    },
    {
      id: "esp-teoria-habilidades-e02",
      difficulty: "facil",
      question: "Qual técnica clássica de regulação autonômica, desenvolvida por Edmund Jacobson (1938), consiste em contrair voluntariamente grupos musculares específicos por alguns segundos e depois relaxá-los profundamente para desenvolver consciência da tensão?",
      options: [
        "Treinamento Autógeno de sugestões térmicas passivas.",
        "Relaxamento Muscular Progressivo (RMP).",
        "Visualização externa em câmera lenta.",
        "Parada abrupta do pensamento (thought stopping)."
      ],
      correctIndex: 1,
      explanation: "O Relaxamento Muscular Progressivo (RMP) de Edmund Jacobson ensina o atleta a discriminar com precisão o contraste sensorial entre tensão e relaxamento muscular. Com a prática sistemática, o competidor aprende a liberar rapidamente tensões excessivas em ombros, mandíbula e membros durante o jogo."
    },
    {
      id: "esp-teoria-habilidades-e03",
      difficulty: "facil",
      question: "Na Teoria do Estabelecimento de Metas de Edwin Locke e Gary Latham, quais são os quatro mecanismos clássicos pelos quais metas bem formuladas elevam o desempenho esportivo?",
      options: [
        "Direcionam a atenção, mobilizam esforço, sustentam persistência e estimulam novas estratégias.",
        "Eliminam completamente a fadiga muscular, reduzem o tempo de treino e anulam a ansiedade.",
        "Garantem vitórias contra rivais mais fortes, aumentam patrocínios e dispensam feedback técnico.",
        "Substituem o aquecimento físico, bloqueiam emoções competitivas e reduzem a coesão grupal."
      ],
      correctIndex: 0,
      explanation: "Locke e Latham demonstraram que metas claras e desafiadoras funcionam por quatro vias: canalizam a atenção para aspectos relevantes da tarefa, mobilizam energia/esforço proporcional, prolongam a persistência diante de obstáculos e incentivam a busca de novas estratégias de aprendizagem."
    },
    {
      id: "esp-teoria-habilidades-e04",
      difficulty: "facil",
      question: "No estudo da visualização mental (imagética esportiva), o que mede a habilidade de 'controlabilidade' da imagem, distinta da 'vividez'?",
      options: [
        "Apenas o nível de nitidez visual e sensorial das cores e sons imaginados pelo atleta.",
        "O número máximo de horas seguidas que o competidor consegue permanecer de olhos fechados.",
        "A capacidade de manipular a imagem mental exatamente como desejado, corrigindo falhas mentais.",
        "A preferência exclusiva por assistir a gravações de vídeo em vez de imaginar os gestos."
      ],
      correctIndex: 2,
      explanation: "A imagética eficaz requer dois pilares: vividez (riqueza polissensorial — visual, auditiva e cinestésica) e controlabilidade (capacidade de conduzir o roteiro mental e reescrever imediatamente uma imagem de erro para uma execução bem-sucedida), ambas treináveis no PST (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-habilidades-e05",
      difficulty: "facil",
      question: "Na técnica de 'centramento' (centering), difundida por Robert Nideffer para uso rápido em plena competição, qual é o foco imediato do atleta?",
      options: [
        "Deitar-se no vestiário por 30 minutos realizando relaxamento muscular completo.",
        "Debater intensamente com o árbitro para descarregar a adrenalina acumulada.",
        "Revisar mentalmente todas as estatísticas negativas acumuladas durante o campeonato.",
        "Expirar soltando ombros e mandíbula enquanto ancora a atenção no centro de gravidade abdominal."
      ],
      correctIndex: 3,
      explanation: "O centramento (Nideffer) é uma técnica rápida de regulação psicofisiológica aplicável em poucos segundos entre jogadas: ao inspirar profundamente pelo diafragma e expirar liberando tensões superiores enquanto direciona o foco ao centro corporal, o atleta reequilibra ativação e prontidão atencional."
    },
    {
      id: "esp-teoria-habilidades-e06",
      difficulty: "facil",
      question: "Qual método clássico de relaxamento, criado pelo psiquiatra alemão Johannes Schultz (1932), utiliza fórmulas mentais autossugestivas voltadas a sensações de peso, calor, ritmo cardíaco calmo e respiração tranquila?",
      options: [
        "Relaxamento Muscular Progressivo ativo.",
        "Treinamento Autógeno.",
        "Biofeedback eletromiográfico de alta frequência.",
        "Dessensibilização sistemática por exposição rápida."
      ],
      correctIndex: 1,
      explanation: "O Treinamento Autógeno de Johannes Schultz emprega seis exercícios padrão de autoindução passiva (peso nos membros, calor vascular, regulação cardíaca, respiratória, calor abdominal e frescor na testa), promovendo resposta parassimpática profunda muito utilizada na recuperação esportiva (Samulski, 2009)."
    },
    {
      id: "esp-teoria-habilidades-e07",
      difficulty: "facil",
      question: "No planejamento de metas esportivas, o que caracteriza a estratégia conhecida como 'escada de metas'?",
      options: [
        "Definir apenas uma grande meta olímpica distante sem estabelecer passos intermediários.",
        "Alterar os objetivos aleatoriamente a cada semana sem registro nem avaliação de progresso.",
        "Conectar metas de longo prazo a degraus progressivos de médio e curto prazo focados no processo.",
        "Comparar publicamente os resultados de todos os atletas em um ranking punitivo de vestiário."
      ],
      correctIndex: 2,
      explanation: "A 'escada de metas' vincula a meta de longo prazo (sonho ou objetivo da temporada) a degraus intermediários e semanais de desempenho e processo, fornecendo feedback frequente, senso de progresso contínuo e fortalecimento da autoeficácia (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-teoria-habilidades-e08",
      difficulty: "facil",
      question: "Quando um atleta entra em quadra apático, sonolento e abaixo de sua zona ótima de ativação, qual conjunto de estratégias do PST é indicado para elevar a energia funcional?",
      options: [
        "Respiração mais ritmada e vigorosa, música estimulante, postura expansiva e autodiálogo energizante.",
        "Relaxamento muscular progressivo longo em sala escura com música lenta imediatamente antes do jogo.",
        "Treinamento autógeno focado em sensações de peso extremo e sonolência nos braços e pernas.",
        "Redução total do aquecimento físico e isolamento silencioso sem pistas verbais ou visuais."
      ],
      correctIndex: 0,
      explanation: "O PST regula a ativação nos dois sentidos — não apenas reduzindo hiperativação, mas também elevando energia em casos de subativação. Estratégias energizantes incluem aumento intencional do ritmo respiratório, aquecimento dinâmico, postura ativa, visualização de vigor e palavras-chave energizantes ('explosão', 'ritmo')."
    },
    {
      id: "esp-teoria-habilidades-e09",
      difficulty: "facil",
      question: "Por que as palavras-chave (cue words) empregadas no autodiálogo estratégico durante a execução de gestos esportivos rápidos devem ser curtas, específicas e formuladas de modo afirmativo?",
      options: [
        "Porque frases longas e complexas aumentam a velocidade dos reflexos musculares.",
        "Porque palavras negativas ativam menos a memória visual durante disputas acirradas.",
        "Porque o regulamento esportivo proíbe qualquer pensamento superior a três palavras.",
        "Porque frases curtas preservam a memória de trabalho e guiam a ação sem gerar análise excessiva."
      ],
      correctIndex: 3,
      explanation: "Em ações motoras dinâmicas, longos discursos internos sobrecarregam a atenção e fragmentam a fluidez. Gatilhos verbais concisos e afirmativos ('cotovelo alto', 'solto', 'ataca o aro') orientam o foco imediatamente para a ação desejada sem bloquear o controle motor automático."
    },
    {
      id: "esp-teoria-habilidades-e10",
      difficulty: "facil",
      question: "Qual instrumento participativo, criado por Richard Butler e Lew Hardy (1992), convida o próprio atleta a listar as qualidades físicas, técnicas, táticas e psicológicas essenciais de sua modalidade e autoavaliar seu nível atual versus o ideal?",
      options: [
        "Inventário de Ansiedade-Estado Competitiva (CSAI-2).",
        "Perfil de Desempenho (Performance Profiling).",
        "Escala de Coesão de Grupo no Esporte (GEQ).",
        "Questionário de Burnout Atlético (ABQ)."
      ],
      correctIndex: 1,
      explanation: "O Perfil de Desempenho (Performance Profiling, Butler & Hardy, 1992), inspirado na Teoria dos Construtos Pessoais de Kelly, aumenta a autonomia e o engajamento do atleta na fase inicial do PST ao identificar lacunas percebidas e embasar metas altamente personalizadas."
    },
    {
      id: "esp-teoria-habilidades-e11",
      difficulty: "facil",
      question: "Na fase final do PST chamada 'Fase de Prática', qual é o principal objetivo da transferência das habilidades mentais?",
      options: [
        "Integrar e automatizar as habilidades mentais em treinos realistas até transferi-las às competições.",
        "Abandonar completamente o uso de metas, visualização e respiração durante jogos oficiais.",
        "Praticar as habilidades exclusivamente sentado em consultório silencioso, longe da quadra.",
        "Avaliar o atleta apenas por provas escritas sobre teorias clássicas de psicologia do esporte."
      ],
      correctIndex: 0,
      explanation: "Na Fase de Prática do PST (Weinberg & Gould, 2017), as habilidades adquiridas são inicialmente automatizadas em baixa pressão, depois integradas sistematicamente aos treinos técnicos/táticos e a simulações competitivas até se tornarem recursos confiáveis sob estresse real."
    },
    {
      id: "esp-teoria-habilidades-e12",
      difficulty: "medio",
      question: "Qual hipótese neurofisiológica clássica da visualização mental (associada a William Carpenter e Edmund Jacobson) explica que imaginar vividamente um movimento produz microcontrações elétricas específicas nos mesmos grupos musculares envolvidos na execução real?",
      options: [
        "Teoria da Distração da Memória de Trabalho.",
        "Teoria da Reversão Metamotivacional.",
        "Teoria Psiconeuromuscular.",
        "Hipótese da Utilização de Pistas Periféricas."
      ],
      correctIndex: 2,
      explanation: "A Teoria Psiconeuromuscular postula que a imaginação vívida ativa padrões neurais e impulsos eferentes subliminares semelhantes aos da ação física real, fortalecendo o esquema neuromotor — achado corroborado posteriormente por estudos de neuroimagem funcional sobre sobreposição de redes motoras."
    },
    {
      id: "esp-teoria-habilidades-e13",
      difficulty: "medio",
      question: "Como a Teoria Bioinformacional de Peter Lang (1979) complementa as explicações puramente visuais sobre a eficácia da visualização mental no esporte?",
      options: [
        "Destaca que a imagem mental precisa incluir proposições de estímulo e proposições de resposta corporal/emocional.",
        "Afirma que imagens eficazes devem conter apenas detalhes estáticos do ginásio sem emoção ou movimento.",
        "Propõe que a visualização funciona exclusivamente quando realizada em terceira pessoa sem cinestesia.",
        "Sustenta que a imaginação mental só altera o desempenho de tarefas puramente verbais e matemáticas."
      ],
      correctIndex: 0,
      explanation: "Peter Lang demonstrou que imagens mentais são redes proposicionais compostas por proposições de estímulo (características do cenário/alvo) e proposições de resposta (reações fisiológicas, musculares e emocionais do sujeito). Incluir proposições de resposta ativa muito mais intensamente os circuitos psicofisiológicos e eleva a eficácia da visualização."
    },
    {
      id: "esp-teoria-habilidades-e14",
      difficulty: "medio",
      question: "No Modelo Aplicado da Imagética no Esporte de Martin, Moritz e Hall (1999), baseado nas cinco funções de Paivio/Hall, qual função é ativada quando um atleta se visualiza mantendo calma, confiança e controle diante de uma torcida hostil em momento decisivo?",
      options: [
        "Cognitiva Específica (CS).",
        "Motivacional Geral-Maestria (MG-M).",
        "Cognitiva Geral (CG).",
        "Motivacional Específica (MS)."
      ],
      correctIndex: 1,
      explanation: "Nas cinco funções da imagética esportiva (Hall et al., 1998), a Motivacional Geral-Maestria (MG-M) consiste em imaginar-se mentalmente forte, confiante, focado e lidando com maestria diante de adversidades — sendo o tipo mais fortemente associado ao aumento da autoconfiança competitiva."
    },
    {
      id: "esp-teoria-habilidades-e15",
      difficulty: "medio",
      question: "Ainda segundo a taxonomia das cinco funções da imagética esportiva (Hall; Martin et al.), qual correspondência entre tipo de imagética e exemplo esportivo está correta?",
      options: [
        "Cognitiva Geral (CG): visualizar-se recebendo a medalha de ouro no pódio olímpico.",
        "Motivacional Específica (MS): ensaiar mentalmente a biomecânica exata de uma cortada no vôlei.",
        "Motivacional Geral-Ativação (MG-A): repassar a sequência de jogadas ensaiadas de escanteio.",
        "Cognitiva Específica (CS): ensaiar um gesto técnico; Cognitiva Geral (CG): ensaiar estratégia/tática."
      ],
      correctIndex: 3,
      explanation: "Na taxonomia de Paivio/Hall: Cognitiva Específica (CS) ensaia habilidades técnicas individuais; Cognitiva Geral (CG) ensaia planos táticos e rotinas estratégicas; Motivacional Específica (MS) visualiza metas/pódio; MG-A regula ativação/relaxamento; e MG-M fortalece confiança e enfrentamento."
    },
    {
      id: "esp-teoria-habilidades-e16",
      difficulty: "medio",
      question: "No modelo PETTLEP de Holmes e Collins (2001), o que significa especificamente o componente 'Learning' (Aprendizagem) durante o acompanhamento ao longo de uma temporada?",
      options: [
        "Manter exatamente o mesmo roteiro mental fixo do iniciante até o fim da carreira profissional.",
        "Aplicar visualização apenas durante a infância, suspendendo-a após a técnica estar consolidada.",
        "Atualizar continuamente o conteúdo da imagética conforme o nível técnico e motor do atleta evolui.",
        "Substituir a visualização sinestésica pela leitura teórica de livros sobre anatomia do esporte."
      ],
      correctIndex: 2,
      explanation: "O componente 'Learning' do PETTLEP estabelece que o roteiro de visualização não pode ficar congelado no tempo: à medida que o atleta domina o gesto, muda detalhes técnicos ou passa a enfrentar desafios mais rápidos, o roteiro mental deve ser revisado para manter equivalência funcional com seu estágio atual."
    },
    {
      id: "esp-teoria-habilidades-e17",
      difficulty: "medio",
      question: "Na literatura contemporânea sobre autodiálogo no esporte (Latinjak et al., 2019), qual diferença conceitual separa o 'autodiálogo orgânico' do 'autodiálogo estratégico'?",
      options: [
        "O orgânico ocorre espontaneamente refletindo estados internos; o estratégico é planejado como intervenção.",
        "O orgânico é sempre positivo e motivador; o estratégico é sempre crítico e focado em falhas técnicas.",
        "O orgânico é falado em voz alta pelo treinador; o estratégico ocorre apenas durante o sono profundo.",
        "Não há diferença prática entre ambos, pois todo pensamento em competição é conscientemente roteirizado."
      ],
      correctIndex: 0,
      explanation: "Alexander Latinjak e colaboradores propuseram distinguir o autodiálogo orgânico (spontaneous/goal-directed que emerge naturalmente na mente do atleta) do autodiálogo estratégico (frases ou cue words deliberadamente prescritas e treinadas no PST para regular atenção, emoção ou técnica)."
    },
    {
      id: "esp-teoria-habilidades-e18",
      difficulty: "medio",
      question: "Estudos experimentais sobre 'autodiálogo distanciado' (usar a 2ª pessoa 'você consegue, mantém o ritmo' ou o próprio nome em vez da 1ª pessoa 'eu consigo', pesquisado por Ethan Kross e aplicado ao esporte) indicam que falar consigo em 2ª pessoa sob estresse:",
      options: [
        "Induz confusão identitária aguda e deteriora imediatamente o foco na tarefa esportiva.",
        "Favorece distanciamento psicológico adaptativo, reduz reatividade emocional e melhora a autorregulação.",
        "Funciona exclusivamente em modalidades coletivas quando gritado em voz alta na quadra.",
        "Reduz a percepção de responsabilidade pessoal e aumenta a tendência à vadiagem social."
      ],
      correctIndex: 1,
      explanation: "Pesquisas sobre self-talk em 2ª pessoa ('você treinou para isso, foca no alvo') evidenciam que o autodiistanciamento linguístico reduz a fusão emocional com a ameaça, recruta regulação semelhante ao aconselhamento de um aliado externo e melhora desempenho sob pressão (Kross et al., 2014; Hardy et al.)."
    },
    {
      id: "esp-teoria-habilidades-e19",
      difficulty: "medio",
      question: "Na teoria dos estilos atencionais de Robert Nideffer (avaliada pelo TAIS), qual armadilha atencional ocorre quando um atleta fica preso ao 'foco estreito-interno' durante uma partida dinâmica de esportes coletivos?",
      options: [
        "Leitura tática ultrarrápida de todos os espaços vazios da quadra em tempo real.",
        "Capacidade excepcional de filtrar dores musculares enquanto executa passes criativos.",
        "Foco automático exclusivamente no alvo final sem consciência de pensamentos intrusivos.",
        "Ruminação fechada sobre erros ou sensações corporais, perdendo sinais vitais do ambiente de jogo."
      ],
      correctIndex: 3,
      explanation: "Embora o foco estreito-interno seja útil brevemente para checar a respiração ou um ajuste corporal em pausas, ficar preso nele durante a ação contínua gera 'sobrecarga interna' e ruminação, impedindo o atleta de alternar para o foco externo exigido pela leitura do jogo (Nideffer, 1976)."
    },
    {
      id: "esp-teoria-habilidades-e20",
      difficulty: "medio",
      question: "No planejamento de programas de PST, qual erro clássico compromete frequentemente a eficácia do estabelecimento de metas ao longo de uma temporada esportiva?",
      options: [
        "Incluir metas de processo mensuráveis e revisá-las mensalmente em parceria com o atleta.",
        "Equilibrar metas de treino cotidiano com metas competitivas específicas por posição.",
        "Estabelecer metas excessivas, focar apenas em resultados e negligenciar feedback e reajustes.",
        "Envolver o atleta na construção participativa dos degraus de curto e médio prazo."
      ],
      correctIndex: 2,
      explanation: "Weinberg e Gould (2017) listam armadilhas recorrentes no goal setting: estipular metas demais simultaneamente, omitir avaliação e feedback contínuo, fixar apenas metas de resultado incontroláveis e deixar de reajustar metas após lesões ou mudanças bruscas de contexto."
    },
    {
      id: "esp-teoria-habilidades-e21",
      difficulty: "medio",
      question: "O que são os chamados 'planos de contingência' (planos 'E se...' / 'What if') integrados às rotinas pré-competitivas e competitivas no PST?",
      options: [
        "Roteiros prévios de resposta adaptativa para imprevistos (atraso, chuva, arbitragem, equipamento).",
        "Desculpas antecipadas preparadas pelo atleta para justificar eventuais derrotas à imprensa.",
        "Mudanças radicais na técnica esportiva decididas de última hora no vestiário antes do jogo.",
        "Protocolos rígidos que proíbem o atleta de adaptar sua rotina caso o calendário sofra atraso."
      ],
      correctIndex: 0,
      explanation: "Planos 'E se...' (ex.: 'se o jogo atrasar 40 minutos por chuva, farei tal sequência curta de reativação') reduzem a surpresa cognitiva e protegem o senso de controle diante de imprevistos inevitáveis em competições reais, evitando desorganização emocional (Orlick; Weinberg & Gould)."
    },
    {
      id: "esp-teoria-habilidades-e22",
      difficulty: "medio",
      question: "Segundo a Teoria da Aprendizagem Simbólica (Sackett, 1934) sobre visualização mental, em qual tipo de tarefa esportiva a imagética costuma produzir ganhos particularmente acentuados na fase inicial de aprendizagem?",
      options: [
        "Apenas em tarefas de força bruta máxima sem qualquer sequência tática ou espacial.",
        "Exclusivamente em reflexos medulares involuntários que independem de processamento cortical.",
        "Somente em atletas veteranos que já não aprendem mais nenhuma sequência nova.",
        "Em tarefas com forte componente cognitivo, sequencial e estratégico (ex.: rotinas, jogadas, percursos)."
      ],
      correctIndex: 3,
      explanation: "A Teoria da Aprendizagem Simbólica propõe que a imagética funciona como sistema de codificação mental que ajuda o atleta a consolidar a sequência espaço-temporal e decisória de uma tarefa — explicando por que tarefas com alta carga cognitiva/sequencial (esqui, ginástica, padrões táticos) respondem muito bem à prática mental."
    },
    {
      id: "esp-teoria-habilidades-e23",
      difficulty: "dificil",
      question: "Um nadador de 200m medley quer usar o PST para reduzir a queda de ritmo nos últimos 50 metros, quando sente forte ardência muscular e pensa 'não vou aguentar, estou travando'. Qual combinação baseada em evidências de metas, self-talk e visualização ataca diretamente o mecanismo desse problema?",
      options: [
        "Meta exclusiva de bater o recorde mundial, self-talk negativo punitivo e visualização do pódio.",
        "Meta de processo de frequência de braçadas, self-talk motivacional curto e imagética MG-M com sensação real de fadiga.",
        "Relaxamento muscular progressivo de 25 minutos antes da prova para eliminar toda a adrenalina.",
        "Evitar pensar nos últimos 50 metros durante os treinos para não ativar memórias de desconforto."
      ],
      correctIndex: 1,
      explanation: "Na reta final sob fadiga fisiológica intensa, pesquisas de Hatzigeorgiadis e do modelo PETTLEP/Lang recomendam: foco em meta de processo controlável (ritmo de braçada), self-talk motivacional conciso ('forte até a parede') e imagética MG-M/PETTLEP incorporando realisticamente as proposições de resposta da fadiga para treinar enfrentamento."
    },
    {
      id: "esp-teoria-habilidades-e24",
      difficulty: "dificil",
      question: "Uma arqueira de alto rendimento relata que, ao tentar usar a visualização mental recomendada pelo técnico, imagina constantemente a flecha errando o alvo e saindo da zona de pontuação, ficando ainda mais ansiosa antes da prova. Como o psicólogo deve diagnosticar e intervir nesse quadro?",
      options: [
        "Concluir que visualização mental é contraindicada no tiro com arco e suspender o PST.",
        "Orientar a atleta a insistir na imagem do erro até que deixe de sentir medo por habituação.",
        "Identificar baixa controlabilidade da imagem, treinar técnica de 'rebobinar/editar' e ancorar em imagens vívidas de execução correta.",
        "Trocar o esporte de precisão por treino exclusivo de relaxamento autógeno durante as séries de tiro."
      ],
      correctIndex: 2,
      explanation: "Imagens mentais negativas descontroladas prejudicam o desempenho e minam a autoeficácia (Woolfolk et al.). O manejo técnico envolve diagnosticar baixa controlabilidade, ensinar estratégias de interrupção/edição imediata ('pausar, rebobinar e executar o disparo limpo'), usar vídeos de acertos reais como âncora e estruturar roteiros PETTLEP graduais."
    },
    {
      id: "esp-teoria-habilidades-e25",
      difficulty: "dificil",
      question: "Durante um treino de basquete, um treinador instrui um ala experiente a repetir mentalmente sete detalhes biomecânicos diferentes ('flexiona joelho, alinha cotovelo, estende punho, segura dedo indicador...') durante o arremesso de jogo, e o aproveitamento do atleta despenca. Qual princípio do self-talk e do controle atencional explica o fracasso?",
      options: [
        "Self-talk instrucional excessivamente detalhado sobrecarrega atenção e fragmenta um gesto já automatizado.",
        "Atletas experientes jamais se beneficiam de qualquer tipo de pista verbal durante treinamentos.",
        "O autodiálogo instrucional só funciona quando recitado em voz alta diante de toda a equipe.",
        "A queda ocorreu porque faltou acrescentar mais três regras biomecânicas para completar o gesto."
      ],
      correctIndex: 0,
      explanation: "Conforme Hatzigeorgiadis e a literatura de controle motor, o self-talk instrucional detalhado é útil na aquisição inicial de um gesto novo; em atletas experientes com gesto automatizado, excesso de pistas mecânicas induz hipercontrole consciente e quebra a fluidez. Nesse nível, preferem-se gatilhos holísticos simples ('suave', 'arco alto') ou motivacionais."
    },
    {
      id: "esp-teoria-habilidades-e26",
      difficulty: "dificil",
      question: "Um levantador de vôlei precisa estruturar uma rotina pré-saque que o proteja tanto de ruídos hostis da torcida quanto de atrasos imprevisíveis causados por revisão de vídeo (desafio). Qual arquitetura de rotina pré-performance melhor traduz os princípios de Nideffer e do PST?",
      options: [
        "Sequência rígida de 15 passos obrigatórios que precisam ser reiniciados do zero a cada apito.",
        "Sequência breve e flexível (centramento → escolha do alvo → palavra-chave → foco estreito-externo) com plano 'E se' para pausas.",
        "Ritual supersticioso baseado em quicar a bola sempre exatamente sete vezes com o pé esquerdo na linha.",
        "Ausência total de preparação prévia para responder de maneira puramente instintiva a cada ponto."
      ],
      correctIndex: 1,
      explanation: "Rotinas pré-performance de elite são compactas, consistentes e adaptáveis: combinam regulação rápida (centramento), definição do plano, gatilho verbal conciso e estreitamento externo para a execução, além de um plano de contingência ('E se houver desafio?') que permite reiniciar a rotina sem perder o controle."
    },
    {
      id: "esp-teoria-habilidades-e27",
      difficulty: "dificil",
      question: "Na aplicação do modelo PETTLEP (Holmes & Collins) para um corredor de 100m rasos aprimorar a saída de bloco, qual afirmação avalia corretamente o uso do componente 'Timing' (Tempo)?",
      options: [
        "A visualização deve ser conduzida sempre em velocidade cinco vezes mais lenta para fixar detalhes.",
        "A velocidade da visualização é irrelevante, pois o cérebro não codifica parâmetros temporais.",
        "O atleta deve acelerar o tempo mental ao dobro da velocidade real para aumentar o reflexo.",
        "Prioriza-se o tempo real para equivalência neuromotora, reservando câmera lenta apenas a ajustes pontuais."
      ],
      correctIndex: 3,
      explanation: "No componente Timing do PETTLEP, estudos cronométricos mostram que imaginar o gesto em tempo real (equivalência temporal) preserva a organização temporal exata dos programas motores. A câmera lenta pode ser usada pontualmente na aprendizagem de um detalhe técnico, mas deve retornar sempre ao tempo real antes da competição."
    },
    {
      id: "esp-teoria-habilidades-e28",
      difficulty: "dificil",
      question: "Um clube de futebol implementa metas coletivas e individuais no início do semestre, mas no 3º mês o atacante principal sofre lesão moderada de 5 semanas, tornando matematicamente impossível atingir sua meta de gols do turno — levando-o a abandonar todo o plano de PST. Qual falha de gestão do estabelecimento de metas explica a desistência e como corrigi-la?",
      options: [
        "O erro foi ter incluído metas de processo junto às metas de desempenho no início da temporada.",
        "A desistência prova que metas numéricas não funcionam em esportes coletivos com risco de lesão.",
        "Faltaram revisão periódica e flexibilidade para recalibrar metas de processo e reabilitação diante de imprevistos.",
        "O psicólogo deveria ter mantido a meta original inalterada para forçar o retorno precoce do atacante."
      ],
      correctIndex: 2,
      explanation: "Segundo Weinberg e Gould (2017), metas são instrumentos vivos e não contratos rígidos. Quando imprevistos alteram a viabilidade de uma meta de resultado/desempenho, a falta de reavaliação gera desamparo e abandono; recalibrar rapidamente para metas desafiadoras e realistas de reabilitação e retorno mantém engajamento e senso de domínio."
    },
    {
      id: "esp-teoria-habilidades-e29",
      difficulty: "dificil",
      question: "No treinamento de controle de distratores (simulation training) da Fase de Prática do PST, um psicólogo e um treinador de tênis de mesa inserem ruído gravado de ginásio lotado, marcações propositalmente duvidosas e placar desfavorável (7-9) nos treinos. Qual é a justificativa científica desse protocolo?",
      options: [
        "Promover transferência ecológica das habilidades mentais (foco, centramento e cue words) sob estímulos estressores reais.",
        "Punir os jogadores com estresse artificial até que desenvolvam insensibilidade emocional permanente.",
        "Substituir a necessidade de ensinar técnicas básicas na Fase de Aquisição, pulando direto para o estresse.",
        "Demonstrar aos atletas que o ambiente competitivo é imprevisível demais para o uso de rotinas mentais."
      ],
      correctIndex: 0,
      explanation: "Na Fase de Prática do PST, treinar habilidades mentais sob simulações progressivas de estresse e distratores garante que o centramento, o autodiálogo e o redirecionamento atencional sejam testados e refinados em condições ecologicamente próximas às da competição oficial (Orlick; Weinberg & Gould)."
    },
    {
      id: "esp-teoria-habilidades-e30",
      difficulty: "dificil",
      question: "Uma equipe utiliza biofeedback de Variabilidade da Frequência Cardíaca (VFC/HRV) na pré-temporada, mas em torneios oficiais os atletas relatam que 'sem olhar a tela do sensor no tablet, não conseguem se acalmar'. Qual princípio da Fase de Prática do PST foi negligenciado?",
      options: [
        "Faltou aumentar a duração da visualização em câmera lenta para duas horas por noite.",
        "Faltou planejar o desmame gradual do aparelho para transferir a percepção interoceptiva ao ambiente real.",
        "O biofeedback de VFC não possui validade científica para esportes de alto rendimento.",
        "Os atletas deveriam obter permissão regulamentar para competir olhando o sensor continuamente."
      ],
      correctIndex: 1,
      explanation: "No treinamento com biofeedback, o equipamento é uma 'rodinha auxiliar' pedagógica para calibrar a interocepção. Um protocolo completo exige uma etapa sistemática de retirada gradual do feedback visual (fading) e prática em condições de jogo para evitar dependência do dispositivo (Blumenstein & Orbach)."
    },
    {
      id: "esp-teoria-habilidades-e31",
      difficulty: "dificil",
      question: "Ao comparar o Relaxamento Muscular Progressivo (Jacobson) com técnicas cognitivas de respiração/mindfulness em dois atletas — o Atleta X apresenta forte tensão somática nos ombros e mandíbula, enquanto o Atleta Y relata mente acelerada com ruminação sem tensão muscular relevante —, qual princípio de prescrição do PST (hipótese da correspondência / matching hypothesis de Davidson & Schwartz) deve orientar a escolha?",
      options: [
        "Aplicar exatamente a mesma técnica cognitiva em ambos, ignorando o canal predominante dos sintomas.",
        "Evitar qualquer técnica somática no Atleta X, pois relaxamento corporal piora rigidez muscular.",
        "Ajustar a técnica ao canal predominante: RMP/respiração somática para X e desfusão/self-talk/mindfulness para Y.",
        "Prescrever técnicas energizantes de ativação para ambos a fim de mascarar os sintomas ansiosos."
      ],
      correctIndex: 2,
      explanation: "A Hipótese da Correspondência (Matching Hypothesis, Davidson & Schwartz, 1976; aplicada ao esporte por Maynard et al.) propõe alinhar a modalidade de intervenção ao sintoma predominante: técnicas somáticas (RMP, respiração, biofeedback EMG) atuam prioritariamente sobre ansiedade somática, enquanto técnicas cognitivas (reestruturação, self-talk, MAC) atuam prioritariamente sobre ansiedade cognitiva — com efeitos cruzados benéficos."
    },
    {
      id: "esp-teoria-habilidades-e32",
      difficulty: "dificil",
      question: "Em um programa anual de PST para uma seleção juvenil, o psicólogo avalia os resultados no fim da temporada apenas perguntando informalmente se os atletas 'gostaram das dinâmicas'. Qual critério metodológico falta para assegurar a eficácia e melhoria contínua do programa?",
      options: [
        "Substituir toda avaliação de processo por punições vinculadas exclusivamente às medalhas conquistadas.",
        "Manter sigilo sobre os objetivos do programa inclusive para os próprios atletas participantes.",
        "Aplicar apenas questionários de satisfação lúdica após palestras motivacionais esporádicas.",
        "Avaliar múltiplos indicadores (adesão às rotinas, escalas de habilidades mentais, percepção do técnico e transferência em jogo)."
      ],
      correctIndex: 3,
      explanation: "A avaliação rigorosa de um programa de PST (Weinberg & Gould, 2017) vai além da impressão subjetiva de 'agradar': requer triangulação entre indicadores comportamentais em treino/competição, instrumentos padronizados de habilidades mentais (ex.: TOPS/OMSAT), feedback do atleta e da comissão técnica e acompanhamento longitudinal."
    }
  ]);

  // =========================================================================
  // 4. PSICOLOGIA DOS E-SPORTS & PERFORMANCE DIGITAL (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-teoria-esports", [
    {
      id: "esp-teoria-esports-e01",
      difficulty: "facil",
      question: "Na avaliação cognitiva de atletas de e-Sports, qual função executiva permite abandonar rapidamente um plano tático que falhou após uma jogada inesperada do adversário e adaptar a estratégia em segundos?",
      options: [
        "Flexibilidade cognitiva (alternância de conjunto mental).",
        "Memória episódica autobiográfica de longo prazo.",
        "Reconhecimento passivo de cores em tela estática.",
        "Condicionamento reflexo medular involuntário."
      ],
      correctIndex: 0,
      explanation: "Estudos neurocognitivos em e-Sports (Pedraza-Ramirez et al., 2020; Toth et al., 2020) destacam a flexibilidade cognitiva como uma das funções executivas mais decisivas: ela permite atualizar leituras táticas sob informação incompleta e evitar perseveração em planos que já foram anulados pelo rival."
    },
    {
      id: "esp-teoria-esports-e02",
      difficulty: "facil",
      question: "Na prevenção de fadiga ocular (síndrome da visão de computador) em atletas de e-Sports que permanecem longos períodos diante de monitores de alta taxa de atualização, o que preconiza a regra ergonômica '20-20-20'?",
      options: [
        "Jogar 20 partidas ranqueadas seguidas, dormir 20 minutos e tomar 200 ml de energético.",
        "Reduzir em 20% o brilho do monitor apenas 20 minutos antes do campeonato começar.",
        "A cada 20 minutos de tela, olhar para um ponto a cerca de 6 metros (20 pés) por 20 segundos.",
        "Manter distância máxima de 20 centímetros entre os olhos e o monitor durante 20 horas."
      ],
      correctIndex: 2,
      explanation: "A regra 20-20-20 relaxa periodicamente a musculatura ciliar responsável pela acomodação visual de perto, reduzindo ressecamento ocular, cefaleia tensional e queda de acuidade visomotora ao longo de blocos extensos de treino em e-Sports."
    },
    {
      id: "esp-teoria-esports-e03",
      difficulty: "facil",
      question: "Em momentos críticos de 'clutch' nos e-Sports (quando resta apenas um jogador vivo contra vários adversários, como 1v2 ou 1v3), qual protocolo de comunicação in-game (comms) protege melhor a performance do atleta em ação?",
      options: [
        "Todos os colegas eliminados devem dar ordens simultâneas sobre cada passo que o jogador deve fazer.",
        "Manter silêncio limpo após passar a última informação objetiva, preservando pistas sonoras e foco.",
        "Aproveitar o momento para debater em voz alta os erros cometidos nos rounds anteriores.",
        "Desligar totalmente o áudio do jogo para concentrar-se apenas nas instruções da comissão técnica."
      ],
      correctIndex: 1,
      explanation: "Durante situações de clutch, ruído de voz ('backseat gaming' ou 'clutter') compete com pistas auditivas cruciais do jogo (passos, recargas, habilidades) e sobrecarrega a memória de trabalho. O protocolo profissional determina passar rapidamente a última informação útil e silenciar imediatamente o canal."
    },
    {
      id: "esp-teoria-esports-e04",
      difficulty: "facil",
      question: "Quais lesões osteomusculares ocupacionais (LER/DORT) são mais frequentemente observadas em atletas de e-Sports devido a movimentos finos repetitivos de alta velocidade e postura sentada prolongada?",
      options: [
        "Ruptura de ligamento cruzado anterior e fratura por estresse tibial.",
        "Luxação recorrente de tornozelo e lesão de menisco medial bilateral.",
        "Descolamento de retina traumático por impacto direto e fratura nasal.",
        "Tendinopatias de punho/dedos, síndrome do túnel do carpo, epicondilite e cervicalgia."
      ],
      correctIndex: 3,
      explanation: "A combinação de centenas de ações por minuto (APM) em teclado/mouse/controle com postura estática prolongada expõe pro-players a tendinite de Quervain, síndrome do túnel do carpo, epicondilite lateral ('cotovelo de tenista') e dores cervicais/lombares — tornando ergonomia e pausas ativas indispensáveis."
    },
    {
      id: "esp-teoria-esports-e05",
      difficulty: "facil",
      question: "Na rotina de alta performance digital, por que o consumo elevado de cafeína e bebidas energéticas no fim da tarde e à noite tende a prejudicar o pro-player no médio prazo?",
      options: [
        "Pela meia-vida longa da cafeína, reduzindo sono profundo, elevando tremores finos e ansiedade.",
        "Porque a cafeína bloqueia permanentemente a memória tática logo após a primeira dose matinal.",
        "Porque bebidas energéticas provocam redução imediata da frequência cardíaca para níveis de sono.",
        "Porque o consumo noturno de estimulantes melhora a arquitetura do sono REM em adolescentes."
      ],
      correctIndex: 0,
      explanation: "Com meia-vida média de 5 a 7 horas, a cafeína ingerida no fim do dia atrasa a adenosina, fragmenta o sono de ondas lentas (essencial à consolidação motora e cognitiva) e, em excesso, gera tremores finos que degradam a precisão de mira e elevam a irritabilidade/tilt."
    },
    {
      id: "esp-teoria-esports-e06",
      difficulty: "facil",
      question: "No vocabulário da Psicologia dos e-Sports, o que caracteriza a prática deliberada em 'scrims' em contraste com jogar partidas de treino no 'piloto automático'?",
      options: [
        "Maximizar o número bruto de horas jogadas sem definir metas táticas nem revisar gravações.",
        "Esconder estratégias e jogar apenas para vencer o placar da scrim a qualquer custo.",
        "Definir objetivos específicos de processo por bloco, testar cenários e revisar dados no VOD.",
        "Substituir o trabalho em equipe por partidas casuais sem comunicação no canal de voz."
      ],
      correctIndex: 2,
      explanation: "Baseada nos estudos de K. Anders Ericsson aplicados aos e-Sports, a prática deliberada exige foco intencional em metas específicas de aprimoramento (ex.: entradas em objetivo, comunicação sob desvantagem), feedback imediato e revisão estruturada — gerando muito mais evolução em menos horas do que volume cego."
    },
    {
      id: "esp-teoria-esports-e07",
      difficulty: "facil",
      question: "O que significa o conceito de 'comunicação em malha fechada' (closed-loop communication) aplicado ao shotcalling de equipes profissionais de e-Sports?",
      options: [
        "Bloquear o microfone de quatro jogadores para que apenas o treinador fale durante toda a partida.",
        "Enviar informações vagas e longas sem verificar se os colegas compreenderam o comando.",
        "Utilizar gírias improvisadas diferentes a cada partida para confundir possíveis ouvintes externos.",
        "Emitir uma chamada objetiva, receber confirmação breve do receptor e alinhar a execução coletiva."
      ],
      correctIndex: 3,
      explanation: "Importada da psicologia da aviação e de equipes de alta confiabilidade para os e-Sports, a comunicação em malha fechada garante que uma call crítica do IGL/shotcaller foi ouvida e aceita ('rotacionando B' → 'recebido, cobrindo meio'), evitando desalinhamentos fatais sob alta carga sonora."
    },
    {
      id: "esp-teoria-esports-e08",
      difficulty: "facil",
      question: "Na distinção entre tempo de reação simples e tempo de reação de escolha (Lei de Hick-Hyman) nos e-Sports, por que a tomada de decisão de um jogador experiente parece muito mais rápida que a de um iniciante?",
      options: [
        "Apenas porque a velocidade de condução nervosa periférica dos dedos dobra com o treino.",
        "Porque reconhece padrões situacionais, antecipa cenários e reduz o número de alternativas incertas.",
        "Porque elimina completamente a atenção visual e responde por reflexos aleatórios de teclado.",
        "Porque o tempo de reação de escolha independe do número de estímulos e opções simultâneas."
      ],
      correctIndex: 1,
      explanation: "Pela Lei de Hick-Hyman, o tempo de reação cresce com a incerteza das escolhas. Pro-players de elite reduzem drasticamente o tempo de decisão não por reflexos 'sobre-humanos' isolados, mas por reconhecimento rápido de padrões, antecipação perceptiva e protocolos pré-definidos de equipe (Toth et al., 2020)."
    },
    {
      id: "esp-teoria-esports-e09",
      difficulty: "facil",
      question: "Qual sinal comportamental precoce frequentemente anuncia que um atleta de e-Sports está entrando em 'tilt' antes mesmo de gritar ou reclamar abertamente no microfone?",
      options: [
        "Silêncio súbito nas comms, suspiros repetidos, rigidez nos ombros e jogadas solitárias impulsivas.",
        "Comunicação calma e objetiva acompanhada de respiração diafragmática estável entre rounds.",
        "Aumento da colaboração tática e aceitação tranquila de sugestões do shotcaller da equipe.",
        "Solicitação educada de intervalo ergonômico planejado para hidratação e alongamento."
      ],
      correctIndex: 0,
      explanation: "O tilt raramente surge 'do nada': frequentemente apresenta pródromos sutis — fechamento comunicacional ('tilt silencioso'), linguagem corporal rígida, força excessiva no mouse/teclado e decisões precipitadas para compensar erros. Identificar precocemente esses sinais permite intervenções rápidas de reset."
    },
    {
      id: "esp-teoria-esports-e10",
      difficulty: "facil",
      question: "Qual característica singular dos jogos eletrônicos competitivos — chamada de 'mudança de patch / meta' — gera um estressor psicológico contínuo raro na maioria dos esportes tradicionais?",
      options: [
        "As regras oficiais do jogo permanecem imutáveis por mais de cem anos sem ajustes.",
        "Os campeonatos presenciais ocorrem sempre em silêncio absoluto sem presença de torcedores.",
        "Atualizações frequentes das desenvolvedoras alteram regras, personagens e táticas, exigindo readaptação constante.",
        "Os jogadores têm estabilidade contratual vitalícia garantida pelas editoras dos jogos."
      ],
      correctIndex: 2,
      explanation: "Diferente do futebol ou tênis, cujas regras mudam lentamente, atualizações (patches) podem transformar drasticamente o 'meta' competitivo em poucas semanas — desvalorizando especialidades consolidadas do atleta e exigindo elevada tolerância à incerteza, flexibilidade cognitiva e reaprendizagem contínua (Smith et al., 2019)."
    },
    {
      id: "esp-teoria-esports-e11",
      difficulty: "facil",
      question: "Qual é o objetivo central da atuação do psicólogo dos e-Sports ao acompanhar a transição de uma equipe de jogos online (em casa ou no office) para competições presenciais em palco (LAN)?",
      options: [
        "Substituir o técnico principal na escolha de personagens e mapas durante o draft presencial.",
        "Garantir que os atletas ignorem completamente o sono durante as viagens internacionais.",
        "Restringir o uso de técnicas de respiração apenas para jogadores com histórico psiquiátrico.",
        "Preparar o elenco para novos estressores ambientais (luzes, palco, torcida, ruído, câmeras e viagens)."
      ],
      correctIndex: 3,
      explanation: "Competir em palco presencial (LAN) altera drasticamente o ambiente sensorial e social do atleta habituado ao treino online: iluminação intensa, vibração da arena, câmeras próximas, pausas técnicas e pressão presencial exigem preparação ecológica prévia e rotinas sólidas de adaptação."
    },
    {
      id: "esp-teoria-esports-e12",
      difficulty: "medio",
      question: "Pesquisas de Matthew Smith, Phil Birch e colaboradores (2019) sobre estressores e coping em atletas de e-Sports de alto nível identificaram estressores internos e externos específicos do cenário. Qual combinação descreve fielmente esses achados?",
      options: [
        "Apenas estressores físicos climáticos como chuva forte, altitude extrema e calor no estádio.",
        "Problemas de comunicação/equipe, pressão de palco/redes sociais, erros pessoais e instabilidade contratual.",
        "Ausência total de estressores organizacionais, já que organizações de e-Sports não sofrem cobranças.",
        "Exclusivamente fadiga cardiorrespiratória aguda decorrente de esforços musculares intensos."
      ],
      correctIndex: 1,
      explanation: "O estudo pioneiro de Smith, Birch e Bright (2019) com jogadores profissionais mapeou estressores internos (falhas de comunicação, desempenho individual, conflitos de equipe) e externos (entrevistas, plateia, ataques em redes sociais, incerteza de vaga/contratos), além de estratégias de coping focadas no problema, na emoção e na evitação."
    },
    {
      id: "esp-teoria-esports-e13",
      difficulty: "medio",
      question: "Na análise de decisões durante revisões de VOD nos e-Sports, o que é o 'viés de resultado' (resulting bias) e por que o psicólogo ajuda treinadores e jogadores a combatê-lo?",
      options: [
        "Tendência a valorizar apenas a comunicação limpa mesmo quando a equipe vence o torneio.",
        "Hábito de analisar os dados estatísticos sem considerar o contexto emocional do jogo.",
        "Preferência por assistir apenas aos primeiros minutos das partidas gravadas em treino.",
        "Julgar a qualidade de uma decisão apenas pelo desfecho fortuito, ignorando o raciocínio probabilístico."
      ],
      correctIndex: 3,
      explanation: "Em jogos com informação incompleta, uma decisão taticamente correta pode falhar por um detalhe inesperado, enquanto uma jogada imprudente pode dar certo por sorte ou erro do rival. Combater o viés de resultado na revisão de VOD protege a aprendizagem baseada em processo e evita reforçar hábitos arriscados."
    },
    {
      id: "esp-teoria-esports-e14",
      difficulty: "medio",
      question: "Como se diferenciam conceitualmente o 'tilt emocional' e o 'tilt cognitivo' na avaliação psicológica de um atleta de e-Sports durante uma série competitiva?",
      options: [
        "O emocional envolve raiva/frustração aguda; o cognitivo distorce julgamento (ex.: forçar jogadas para recuperar perdas).",
        "O emocional ocorre apenas em jogos individuais; o cognitivo manifesta-se somente em jogos de equipe.",
        "O cognitivo melhora a tomada de decisão tática sob pressão; o emocional prejudica apenas a ergonomia.",
        "Não há relação entre emoção e cognição no tilt, tratando-se de fenômenos completamente desconectados."
      ],
      correctIndex: 0,
      explanation: "Embora frequentemente coexistam, distinguir o componente afetivo-autonômico (raiva, irritação, sensação de injustiça) do componente cognitivo-decisório (estreitamento de opções, viés de recuperação de perdas, desrespeito ao plano de jogo) permite intervenções mais precisas de regulação emocional e reancoragem tática."
    },
    {
      id: "esp-teoria-esports-e15",
      difficulty: "medio",
      question: "No modelo de fadiga mental (Marcora; Van Cutsem) aplicado a séries longas de e-Sports (como uma final MD5 que dura de 4 a 6 horas), qual efeito psicobiológico é esperado quando não há pausas cognitivas restauradoras entre mapas?",
      options: [
        "Elevação progressiva da acuidade periférica e redução linear da percepção subjetiva de esforço.",
        "Manutenção inalterada da memória de trabalho independentemente da duração da demanda executiva.",
        "Queda da vigilância sustentada, lentidão decisória, maior percepção de esforço e piora do controle inibitório.",
        "Aumento espontâneo da tolerância à frustração e da paciência na comunicação com colegas."
      ],
      correctIndex: 2,
      explanation: "Demandas cognitivas intensas e prolongadas induzem fadiga mental, elevando a percepção de esforço e degradando atenção executiva, controle inibitório e precisão decisória nos mapas finais. Pausas breves longe das telas, hidratação, movimentação leve e resets respiratórios amortecem esse declínio."
    },
    {
      id: "esp-teoria-esports-e16",
      difficulty: "medio",
      question: "Muitos contratos de e-Sports exigem que o atleta realize horas obrigatórias de transmissões ao vivo (streaming) paralelas aos treinos competitivos. Qual conflito psicológico-performático o psicólogo precisa mediar nessa rotina dupla?",
      options: [
        "O streaming substitui completamente a necessidade de realizar scrims táticas com a equipe.",
        "Conflito entre performar entretenimento/interagir com chat versus manter foco de treino deliberado e descanso.",
        "O streaming reduz automaticamente a exposição a ataques virtuais e garante higiene do sono noturno.",
        "Não existe sobreposição de demandas, pois jogar em live não consome energia cognitiva nem emocional."
      ],
      correctIndex: 1,
      explanation: "Fazer live exige carisma, atenção dividida com o chat, gestão de imagem pública e tolerância a provocações — demandas muito distintas do treino deliberado e que frequentemente roubam horas de sono e recuperação. Delimitar horários, fronteiras de conteúdo e carga total protege o pro-player."
    },
    {
      id: "esp-teoria-esports-e17",
      difficulty: "medio",
      question: "Em pesquisas sobre habilidades psicológicas em e-Sports (Himmelstein, Liu & Shapiro, 2017; Poulus et al., 2020), qual relação tem sido encontrada entre resiliência/força mental (mental toughness) e escolha de estratégias de enfrentamento (coping)?",
      options: [
        "Maior mental toughness associa-se a mais coping focado no problema/ação e menos coping evitativo.",
        "Atletas com alta resiliência evitam qualquer preparação prévia e negam erros após derrotas.",
        "Estratégias de coping focado no problema correlacionam-se com maiores índices de tilt em torneios.",
        "A força mental em e-Sports depende exclusivamente da taxa de quadros por segundo do equipamento."
      ],
      correctIndex: 0,
      explanation: "Dylan Poulus e colaboradores (2020) observaram em atletas de e-Sports que níveis maiores de mental toughness associam-se significativamente à seleção de estratégias de coping focadas no problema (planejamento, esforço ativo, busca de solução técnica) e menor uso de evitação e autocrítica paralisante."
    },
    {
      id: "esp-teoria-esports-e18",
      difficulty: "medio",
      question: "Por que o treinamento de atenção dividida e varredura sistemática (ex.: checagem ritmada do minimapa a cada poucos segundos em MOBAs ou RTS) deve ser automatizado durante os treinos?",
      options: [
        "Porque o jogador precisa memorizar o minimapa antes do jogo sem jamais olhá-lo na partida.",
        "Porque checar o minimapa consome menos recursos quando feito apenas após cometer erros graves.",
        "Porque automatizar a varredura reduz custo na memória de trabalho e previne 'visão de túnel' sob pressão.",
        "Porque o uso do minimapa substitui integralmente a comunicação verbal entre companheiros de equipe."
      ],
      correctIndex: 2,
      explanation: "Sob estresse competitivo, comportamentos não automatizados são os primeiros a desaparecer pela restrição atencional. Treinar a varredura periódica do minimapa como hábito automático libera recursos da memória de trabalho para decisões táticas complexas e microexecução simultânea."
    },
    {
      id: "esp-teoria-esports-e19",
      difficulty: "medio",
      question: "Qual problema recorrente no cenário competitivo é conhecido como 'efeito scrimbux' (ou 'campeão de treino') e qual dinâmica psicológica geralmente o sustenta?",
      options: [
        "Desempenho superior em finais presenciais devido ao suporte energético da torcida no palco.",
        "Falta de equipamentos adequados no centro de treinamento em comparação aos palcos oficiais.",
        "Recusa das equipes adversárias em aceitar convites de treino durante a pré-temporada.",
        "Rendimento alto em scrims e queda em oficiais por jogar treinos sem simular pressão ou jogar para vencer scrims."
      ],
      correctIndex: 3,
      explanation: "O 'campeão de treino' ocorre quando a equipe joga solta em scrims (muitas vezes contra rivais testando ideias novas) mas trava no palco oficial por ansiedade de avaliação, hipercontrole, falhas de comunicação sob estresse ou por não ter simulado consequências e pressão durante os blocos de treino."
    },
    {
      id: "esp-teoria-esports-e20",
      difficulty: "medio",
      question: "Ao orientar um pro-player sobre higiene do sono em um calendário com treinos que terminam às 22h, qual sequência de medidas baseadas na cronobiologia do sono é mais realista e eficaz?",
      options: [
        "Exigir que o atleta durma às 20h todos os dias independentemente dos horários oficiais de scrim.",
        "Criar rotina de desaceleração pós-treino, filtrar luz azul, cortar cafeína à tarde e estabilizar horário de acordar.",
        "Substituir o sono noturno por cochilos irregulares de três horas durante a tarde antes dos jogos.",
        "Recomendar jogar solo queue competitiva na cama até adormecer por exaustão cognitiva aguda."
      ],
      correctIndex: 1,
      explanation: "A higiene do sono aplicada aos e-Sports precisa ser ecologicamente viável: manter horário regular de despertar, janela de desligamento ('wind-down') sem jogos competitivos antes de dormir, redução de luz azul/brilho, corte de cafeína 6–8h antes de deitar e exposição à luz natural pela manhã estabilizam o ritmo circadiano."
    },
    {
      id: "esp-teoria-esports-e21",
      difficulty: "medio",
      question: "Em atletas jovens promovidos da equipe de base (Academy) para a liga principal (Tier 1), qual manifestação psicológica é frequente e demanda acolhimento e intervenção estruturada?",
      options: [
        "Síndrome do impostor, medo excessivo de errar diante de veteranos e inibição nas comms.",
        "Desinteresse completo por competições internacionais devido à maturidade profissional precoce.",
        "Imunidade imediata às críticas nas redes sociais por já possuir fama consolidada no cenário.",
        "Excesso de sono reparador diário causado pela redução súbita da cobrança organizacional."
      ],
      correctIndex: 0,
      explanation: "A ascensão abrupta da base para o Tier 1 expõe adolescentes a audiências de dezenas de milhares de pessoas e a colegas consagrados. A síndrome do impostor frequentemente leva o novato a jogar defensivamente, calar informações valiosas no canal de voz por medo de parecer tolo e sofrer ansiedade de avaliação."
    },
    {
      id: "esp-teoria-esports-e22",
      difficulty: "medio",
      question: "Na gestão ergonômica e fisiológica de torneios presenciais de longa duração, qual benefício cognitivo direto decorre da realização de 5 a 10 minutos de movimentação física leve e alongamento entre séries?",
      options: [
        "Redução irreversível do tempo de reação visomotor nas duas horas seguintes ao intervalo.",
        "Esgotamento completo das reservas musculares de membros superiores antes do mapa decisivo.",
        "Melhora da perfusão cerebral, alívio de tensão cervical/punhos e restauração do estado de alerta.",
        "Substituição integral da revisão tática conduzida pelo treinador principal entre os mapas."
      ],
      correctIndex: 2,
      explanation: "Pausas ativas curtas entre partidas/séries combatem a estase circulatória da posição sentada, liberam tensão acumulada em trapézio, antebraços e punhos e favorecem a oxigenação cerebral e regulação autonômica — prevenindo tanto lesões quanto queda de vigilância nos mapas decisivos."
    },
    {
      id: "esp-teoria-esports-e23",
      difficulty: "dificil",
      question: "Em um time profissional de FPS, durante momentos de pressão no segundo tempo das partidas, três jogadores passam a falar ao mesmo tempo sobre detalhes secundários, descrever por que morreram e sugerir planos concorrentes, deixando o IGL paralisado. Qual protocolo psicocomunicacional corrige esse gargalo?",
      options: [
        "Proibir os quatro colegas de falar qualquer informação durante todo o segundo tempo.",
        "Substituir o IGL por um jogador mais extrovertido sem alterar o padrão caótico do canal de voz.",
        "Treinar os jogadores a falar ainda mais rápido para caber todas as justificativas no mesmo segundo.",
        "Definir hierarquia de voz, regra de 'info pós-morte em 2 segundos' e silêncio tático para decisão do IGL."
      ],
      correctIndex: 3,
      explanation: "A sobrecarga auditiva ('comms clutter') satura o circuito fonológico da memória de trabalho do shotcaller. A solução baseada em ciência de equipes inclui taxonomia padronizada de callouts, limite objetivo para informação após eliminação (posição/dano em 2 segundos, sem justificativas) e protocolo claro de prioridade de voz para o IGL."
    },
    {
      id: "esp-teoria-esports-e24",
      difficulty: "dificil",
      question: "Um jogador de MOBA de elite domina todas as mecânicas em casa, mas na estreia em arena presencial com plateia barulhenta relata: 'Sinto a mão gelada, perco o timing das habilidades e fico pensando em não virar meme nas redes sociais'. Qual plano multimodal de preparação integra psicofisiologia, atenção e higiene digital?",
      options: [
        "Orientar o atleta a checar comentários nas redes entre os mapas para enfrentar o medo de frente.",
        "Simular ambiente de palco (ruído/câmera), treinar aquecimento de mãos/respiração, ancora de processo e bloqueio de redes.",
        "Prescrever altas doses de energético antes de subir ao palco para aquecer as extremidades corporais.",
        "Manter o jogador afastado de torneios presenciais por um ano jogando apenas partidas online sem público."
      ],
      correctIndex: 1,
      explanation: "A resposta simpática intensa gera vasoconstrição periférica ('mãos geladas', afetando motricidade fina) e desvio atencional avaliativo ('virar meme'). O plano integrado combina aclimatação simulada de palco, aquecimento físico/térmico + respiração regulatória, metas de processo ancoradas no presente e protocolo de blindagem digital no dia do jogo."
    },
    {
      id: "esp-teoria-esports-e25",
      difficulty: "dificil",
      question: "Uma atualização abrupta ('patch') reduz drasticamente a força dos personagens nos quais o principal astro de uma equipe de e-Sports se especializou durante três anos. Nas semanas seguintes, ele recusa treinar novos personagens, entra em tilt nas scrims e duvida da própria capacidade. Qual leitura psicológica e intervenção são mais eficazes?",
      options: [
        "Diagnosticar déficit intelectual permanente e recomendar aposentadoria imediata do jogador.",
        "Permitir que continue jogando apenas personagens antigos nas oficiais para preservar sua autoconfiança.",
        "Trabalhar ameaça identitária e mindset de crescimento, estruturando metas graduais de domínio no novo meta.",
        "Expor publicamente sua resistência nas redes sociais para pressioná-lo a se adaptar mais depressa."
      ],
      correctIndex: 2,
      explanation: "Mudanças radicais de meta frequentemente ameaçam a autoeficácia e a identidade de competência de atletas especialistas, disparando evitação e defesa de ego (mentalidade fixa). O psicólogo valida a frustração da perda, ativa mentalidade de aprendizagem (Dweck) e constrói com o técnico um plano progressivo de domínio (Bandura) que restaura competência percebida."
    },
    {
      id: "esp-teoria-esports-e26",
      difficulty: "dificil",
      question: "Na revisão de VOD de uma derrota, o treinador pausa o vídeo 14 vezes apontando erros de um jovem suporte, que cruza os braços, olha para o chão e responde monossilabicamente ('tá bom, foi mal'). A equipe reclama que 'ele nunca aprende'. Qual diagnóstico psicopedagógico explica o bloqueio e como reestruturar a sessão?",
      options: [
        "Excesso de crítica unilateral ativou ameaça/defensividade; limitar a 2–3 prioridades com perguntas reflexivas e protagonismo.",
        "O silêncio demonstra desinteresse irreversível do atleta, exigindo punição salarial imediata.",
        "Revisões de VOD devem durar no mínimo três horas contínuas até que o jogador admita todos os erros.",
        "O treinador deve abolir revisões de vídeo e deixar o suporte descobrir os ajustes sozinho em casa."
      ],
      correctIndex: 0,
      explanation: "Sob carga excessiva de correções punitivas, o sistema de ameaça social ativa defensividade e bloqueia a consolidação de aprendizagem. Reestruturar o VOD com segurança psicológica, priorizando 2 a 3 padrões-chave acionáveis e usando questionamento socrático ('o que você viu aqui e qual opção teria agora?') restaura aprendizagem ativa."
    },
    {
      id: "esp-teoria-esports-e27",
      difficulty: "dificil",
      question: "Em uma equipe de jogos de luta/FPS, um jogador experiente sofre duas derrotas por 'detalhes mínimos' e imediatamente começa a engajar em duelos arriscados de baixa probabilidade de sucesso, comentando depois: 'Eu só queria resolver logo e recuperar os pontos perdidos'. Qual mecanismo cognitivo de tilt operou e qual intervenção interrompe o ciclo?",
      options: [
        "Estado de Flow profundo com fusão ação-consciência; manter exatamente a mesma agressividade.",
        "Tilt cognitivo com viés de recuperação de perdas ('chasing'); protocolo de reset breve e retorno a regras de decisão.",
        "Excesso de relaxamento parassimpático; aplicar técnicas energizantes para elevar ainda mais a impulsividade.",
        "Esquecimento motor de comandos básicos; repetir exercícios isolados de mira por seis horas."
      ],
      correctIndex: 1,
      explanation: "Similar ao conceito de 'chasing losses' na tomada de decisão sob risco, o tilt cognitivo distorce o cálculo de risco-recompensa levando o atleta a forçar jogadas de baixa probabilidade para aliviar a aversão à perda. Interromper o ciclo exige reconhecer o gatilho, executar um reset respiratório de 10 segundos e ancorar-se em critérios objetivos de engajamento."
    },
    {
      id: "esp-teoria-esports-e28",
      difficulty: "dificil",
      question: "Uma organização de e-Sports planeja sua rotina semanal de preparação para o campeonato nacional e consulta o psicólogo sobre como otimizar a retenção de novas táticas treinadas nas scrims. Considerando memória, fadiga cognitiva e sono, qual arquitetura semanal é mais fundamentada cientificamente?",
      options: [
        "Concentrar 14 horas de scrims seguidas sem pausas nos dois dias anteriores ao torneio oficial.",
        "Treinar até as 3h da madrugada e revisar VODs imediatamente antes de deitar sob luz forte.",
        "Substituir completamente o exercício físico e dias de folga por filas ranqueadas individuais.",
        "Blocos deliberados com pausas ativas, VOD focado pós-resfriamento, sono consistente e ao menos um dia real de descanso."
      ],
      correctIndex: 3,
      explanation: "A neurociência da aprendizagem motora e cognitiva demonstra que prática espaçada com metas claras, intervalos restauradores, exercício físico regular e sono consolidado (onde ocorre a consolidação de memória dependente do sono) superam amplamente maratonas exaustivas de volume sem recuperação."
    },
    {
      id: "esp-teoria-esports-e29",
      difficulty: "dificil",
      question: "Durante um torneio online classificatório, um atleta de 17 anos descobre que sua conta pessoal foi alvo de 'doxxing' (vazamento malicioso de endereço e telefone) por apostadores em meio à série decisiva, entrando em crise aguda de ansiedade. Qual sequência de ações respeita o dever ético e protetivo do psicólogo?",
      options: [
        "Insistir que ele termine todos os mapas primeiro para não prejudicar a pontuação da equipe.",
        "Minimizar o risco jurídico e aplicar apenas visualização positiva de vitória durante o intervalo.",
        "Priorizar segurança/acolhimento imediato, acionar direção/família/jurídico e avaliar substituição ou pausa.",
        "Divulgar detalhes do ataque no chat oficial da transmissão para gerar apoio imediato do público."
      ],
      correctIndex: 2,
      explanation: "Doxxing envolvendo menor de idade constitui violação grave de segurança pessoal e familiar, não mero 'estresse competitivo'. O psicólogo prioriza a proteção integral e estabilização emocional do jovem, articula prontamente responsáveis legais e setor jurídico/gestão da organização e defende a substituição/afastamento se não houver condição segura."
    },
    {
      id: "esp-teoria-esports-e30",
      difficulty: "dificil",
      question: "Comparando a atuação de um psicólogo em esportes tradicionais e nos e-Sports de alto nível (Cottrell et al., 2019; Leis & Lautenbach, 2020), qual conclusão sintetiza com maior rigor o estado atual da literatura científica?",
      options: [
        "Os princípios científicos centrais (PST, coesão, estresse, saúde mental) transferem-se, mas exigem adaptação ecológica digital.",
        "Nenhuma teoria da Psicologia do Esporte tradicional aplica-se aos e-Sports por falta de esforço cardiovascular.",
        "Psicólogos dos e-Sports dispensam conhecimentos sobre sono, ergonomia ou saúde mental, focando só em reflexos.",
        "A Psicologia dos e-Sports substituiu definitivamente os modelos de Hanin, Carron e Csikszentmihalyi."
      ],
      correctIndex: 0,
      explanation: "Revisões sistemáticas (Pedraza-Ramirez et al., 2020; Leis & Lautenbach, 2020) confirmam que o arcabouço científico da Psicologia do Esporte é altamente transferível aos e-Sports, desde que adaptado à ecologia digital específica: alta carga cognitiva contínua, comms via headset, patches constantes, carreiras muito jovens, streaming e ecossistema online."
    },
    {
      id: "esp-teoria-esports-e31",
      difficulty: "dificil",
      question: "Um time de e-Sports de alto nível contrata um analista de dados que entrega dezenas de métricas individuais (KDA, dano por minuto, precisão) após cada partida. Os jogadores passam a jogar de maneira excessivamente cautelosa para proteger suas estatísticas individuais em detrimento da vitória coletiva ('playing for stats'). Qual intervenção psicológica corrige esse efeito colateral?",
      options: [
        "Eliminar qualquer uso de análise de dados objetivos no treinamento da equipe profissional.",
        "Criar premiações salariais extras baseadas exclusivamente no maior KDA individual do campeonato.",
        "Punir publicamente os jogadores com menores estatísticas individuais ao final de cada semana.",
        "Redefinir métricas alinhadas a papéis de equipe e metas de processo coletivas que premiem jogadas de sacrifício."
      ],
      correctIndex: 3,
      explanation: "Pela Lei de Goodhart aplicada às equipes ('quando uma métrica vira meta rígida, deixa de ser boa métrica'), cobrar estatísticas individuais isoladas incentiva individualismo defensivo. Em parceria com o técnico e o analista, o psicólogo reorienta o feedback para métricas funcionais por papel e metas coletivas interdependentes."
    },
    {
      id: "esp-teoria-esports-e32",
      difficulty: "dificil",
      question: "Um pro-player de 21 anos, após quatro anos vivendo exclusivamente em rotina de campeonatos, relata apatia severa quando não está jogando, dificuldade para conversar com amigos fora do cenário e sensação de 'vazio total' nos períodos de férias entre splits. Qual intervenção preventiva foca a raiz desse fenômeno nos e-Sports?",
      options: [
        "Eliminar os períodos de férias entre splits para mantê-lo constantemente ocupado em torneios.",
        "Trabalhar diversificação identitária, projetos paralelos, habilidades sociais offline e planejamento de pós-carreira.",
        "Aumentar a carga horária de transmissões ao vivo nas férias para preencher o tempo livre online.",
        "Orientar o atleta a evitar contatos familiares para preservar a imersão competitiva durante o ano."
      ],
      correctIndex: 1,
      explanation: "A imersão total precoce no ecossistema digital frequentemente produz estreitamento extremo de identidade e empobrecimento de reforçadores fora do jogo. Desenvolver interesses plurais, vínculos presenciais saudáveis, educação/dupla carreira e transição assistida protege o bem-estar durante e após a curta carreira competitiva."
    }
  ]);

  // =========================================================================
  // 5. PRESSAO COMPETITIVA & CHOKING (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-problema-pressao", [
    {
      id: "esp-problema-pressao-e01",
      difficulty: "facil",
      question: "Na literatura da Psicologia do Esporte (Mesagno & Hill, 2013), como se diferencia tecnicamente o 'choking under pressure' de um 'slump' (má fase esportiva)?",
      options: [
        "O choking dura vários meses seguidos; o slump dura apenas alguns segundos na final.",
        "O choking é uma queda aguda em momento de alta pressão; o slump é queda prolongada ao longo do tempo.",
        "O slump ocorre apenas em modalidades individuais; o choking ocorre apenas em esportes coletivos.",
        "Os dois termos são sinônimos perfeitos usados para qualquer derrota diante de adversários fortes."
      ],
      correctIndex: 1,
      explanation: "Mesagno e Hill (2013) destacam que o choking é uma deterioração aguda e significativa abaixo do nível esperado desencadeada por alta pressão situacional, enquanto o slump corresponde a uma queda prolongada e persistente de desempenho durante semanas ou meses, envolvendo múltiplos fatores físicos, técnicos e psicológicos."
    },
    {
      id: "esp-problema-pressao-e02",
      difficulty: "facil",
      question: "Quem publicou em 1984 os experimentos seminais que consagraram a explicação do choking por aumento da autoconsciência e monitoramento passo a passo de habilidades automáticas?",
      options: [
        "Roy Baumeister.",
        "Albert Carron.",
        "Yuri Hanin.",
        "Coleman Griffith."
      ],
      correctIndex: 0,
      explanation: "Em seu clássico artigo de 1984 ('Choking under pressure: Self-consciousness and paradoxical effects of incentives on skillful performance'), Roy Baumeister demonstrou que incentivos elevados e observação pública elevam a atenção voltada ao próprio corpo, desestruturando a execução fluente de habilidades bem treinadas."
    },
    {
      id: "esp-problema-pressao-e03",
      difficulty: "facil",
      question: "O fenômeno visuomotor chamado 'Quiet Eye' (Olho Quieto), descrito por Joan Vickers e amplamente estudado na prevenção do choking em tarefas de precisão (lance livre, golfe, pênalti), refere-se a:",
      options: [
        "Fechar os olhos durante dois segundos imediatamente antes de iniciar o movimento final.",
        "Acompanhar rapidamente com movimentos oculares amplos toda a plateia antes do arremesso.",
        "Fixação visual final estável sobre um ponto crítico do alvo logo antes de iniciar a ação motora.",
        "Capacidade de enxergar sem óculos em ambientes esportivos com baixa iluminação artificial."
      ],
      correctIndex: 2,
      explanation: "Joan Vickers demonstrou que atletas de elite apresentam um 'Quiet Eye' mais longo e estável (fixação final no alvo imediatamente antes do gesto motor), permitindo programação visuomotora precisa. Sob pressão, atletas que sofrem choking encurtam drasticamente o Quiet Eye devido a sacadas oculares ansiosas."
    },
    {
      id: "esp-problema-pressao-e04",
      difficulty: "facil",
      question: "Na teoria de Gabriele Wulf sobre foco atencional na execução motora, qual exemplo ilustra corretamente um foco atencional EXTERNO (protetor contra o choking) em vez de um foco INTERNO?",
      options: [
        "Concentrar-se em manter o punho perfeitamente reto e os dedos firmes durante o arremesso.",
        "Monitorar a contração exata do quadríceps direito no momento da impulsão do salto.",
        "Prestar atenção no ângulo exato de abertura do ombro esquerdo ao iniciar o movimento.",
        "Concentrar-se na trajetória desejada da bola e no ponto exato do aro onde ela deve cair."
      ],
      correctIndex: 3,
      explanation: "Para Gabriele Wulf (Hipótese da Ação Restrita), o foco interno volta-se aos segmentos corporais e contrações musculares, interferindo na coordenação automática; o foco externo dirige-se ao efeito pretendido do movimento no ambiente (alvo, trajetória, equipamento), preservando eficiência e precisão sob pressão."
    },
    {
      id: "esp-problema-pressao-e05",
      difficulty: "facil",
      question: "Na aprendizagem motora (estágios de Fitts & Posner) aplicada à Teoria do Reinvestimento de Rich Masters (1992), o que acontece quando um atleta experiente sofre choking por monitoramento explícito?",
      options: [
        "Ele avança instantaneamente para um estágio ainda mais automático e inconsciente do gesto.",
        "Ele regride temporariamente do estágio autônomo para o estágio cognitivo inicial, controlando regras passo a passo.",
        "Ele perde de forma definitiva a memória muscular construída durante os anos anteriores de treino.",
        "Ele apresenta incapacidade exclusiva de ouvir instruções sonoras emitidas pelo árbitro da partida."
      ],
      correctIndex: 1,
      explanation: "Na Teoria do Reinvestimento (Masters, 1992), sob ansiedade elevada o atleta experiente 'reinveste' conhecimento explícito acumulado na fase de aprendizagem inicial — regredindo do controle autônomo fluente para o controle cognitivo fragmentado, o que degrada timing e coordenação."
    },
    {
      id: "esp-problema-pressao-e06",
      difficulty: "facil",
      question: "Qual conjunto de fatores explica classicamente a 'vantagem de jogar em casa' (home advantage) observada na maioria das competições esportivas regulares?",
      options: [
        "Apenas diferenças regulamentares oficiais que concedem pontos extras ao clube mandante.",
        "Apenas a superioridade genética dos atletas nascidos na cidade onde o estádio está localizado.",
        "Exclusivamente a proibição de atletas visitantes realizarem rotinas de aquecimento pré-jogo.",
        "Familiaridade com o local, ausência de fadiga de viagem, apoio social da torcida e viés sutil de arbitragem."
      ],
      correctIndex: 3,
      explanation: "Revisões sobre home advantage (Courneya & Carron; Nevill & Holder) apontam quatro mecanismos principais: familiaridade perceptivo-espacial com quadra/gramado, ausência de desgaste de viagem, apoio motivacional da torcida local e pressão acústica sutil sobre decisões arbitrais — embora em finais decisivas esse fator possa inverter-se em 'home choke'."
    },
    {
      id: "esp-problema-pressao-e07",
      difficulty: "facil",
      question: "Na ginástica artística, o bloqueio motor agudo no ar conhecido como 'twisties' (ou síndrome da perda do movimento / lost move syndrome) assemelha-se psicologicamente aos 'yips' porque:",
      options: [
        "Desorganiza abruptamente a orientação e automaticidade de um movimento dominado sob estresse e risco.",
        "Decorre simplesmente de preguiça temporária ou falta de vontade competitiva da atleta.",
        "É causado exclusivamente por má iluminação temporária nos aparelhos de salto e trave.",
        "Desaparece completamente quando o técnico grita instruções biomecânicas detalhadas durante o salto."
      ],
      correctIndex: 0,
      explanation: "Os 'twisties' (lost move syndrome na ginástica e trampolim) e o 'target panic' no tiro com arco compartilham mecanismos com os yips: sob estresse, fadiga ou hipercontrole consciente, ocorre perda súbita da fluidez espacial/motora de um gesto automatizado — exigindo proteção física imediata (risco grave de queda) e reconstrução gradual interdisciplinar."
    },
    {
      id: "esp-problema-pressao-e08",
      difficulty: "facil",
      question: "No treino de recuperação pós-erro durante a partida, o que se busca evitar com a prática simbólica chamada de 'flush' (descarregar/arquivar o erro rapidamente)?",
      options: [
        "Evitar que o atleta reconheça suas falhas durante a revisão técnica na semana seguinte.",
        "Impedir que o competidor sinta qualquer emoção humana durante competições oficiais.",
        "Evitar o 'encadeamento de erros' (efeito dominó) causado pela ruminação do erro anterior na jogada ativa.",
        "Substituir o treinamento físico de resistência por gestos simbólicos de limpeza de mão."
      ],
      correctIndex: 2,
      explanation: "Um erro isolado raramente define um jogo; o que costuma derrubar atletas é o segundo e terceiro erros disparados por ficar preso emocionalmente ao primeiro. O gesto de 'flush' (ex.: limpar o rosto com a toalha ou ajeitar a raquete + expirar) funciona como marcador comportamental para encerrar o passado e focar o próximo lance."
    },
    {
      id: "esp-problema-pressao-e09",
      difficulty: "facil",
      question: "Por que a simulação de estresse competitivo nos treinos ('treino sob pressão' ou pressure training) é considerada uma estratégia preventiva fundamental contra o choking?",
      options: [
        "Porque elimina por completo qualquer resposta fisiológica simpática em finais olímpicas.",
        "Porque permite praticar e estabilizar execução e rotinas sob ansiedade moderada semelhante à real.",
        "Porque demonstra aos atletas que erros em treino devem gerar punições físicas extenuantes.",
        "Porque substitui totalmente a aprendizagem técnica básica desde o primeiro dia da modalidade."
      ],
      correctIndex: 1,
      explanation: "Estudos de Raôul Oudejans e colaboradores (2009; 2010) comprovaram que treinar regularmente com níveis moderados de ansiedade induzida (placar, julgamento, consequências) acostuma o atleta aos sinais psicofisiológicos da pressão e reduz drasticamente a queda de rendimento em jogos decisivos."
    },
    {
      id: "esp-problema-pressao-e10",
      difficulty: "facil",
      question: "Na psicologia da pressão competitiva, como se denomina a estratégia mental de deslocar a avaliação de uma final decisiva de 'ameaça' (risco de perda e humilhação) para 'desafio' (oportunidade de domínio e crescimento)?",
      options: [
        "Distorção catastrófica do placar.",
        "Monitoramento explícito passo a passo.",
        "Evitação experiencial passiva.",
        "Reavaliação cognitiva (modelo biopsicossocial de desafio e ameaça)."
      ],
      correctIndex: 3,
      explanation: "No Modelo Biopsicossocial de Desafio e Ameaça (Blascovich; Jones et al., 2009), quando os recursos percebidos igualam ou superam as demandas situacionais, o atleta entra em estado de desafio (melhor débito cardíaco, menor resistência vascular e maior eficácia atencional), em contraste com o estado de ameaça que favorece o choking."
    },
    {
      id: "esp-problema-pressao-e11",
      difficulty: "facil",
      question: "Qual traço individual, avaliado pela Movement Specific Reinvestment Scale (MSRS) de Rich Masters, predispõe certos atletas a sofrerem choking com maior frequência em tarefas motoras automatizadas?",
      options: [
        "Alta propensão ao reinvestimento (tendência a monitorar e controlar conscientemente movimentos sob pressão).",
        "Alta preferência por foco externo voltado exclusivamente aos efeitos do movimento no alvo.",
        "Baixa preocupação perfeccionista acompanhada de alta orientação para a maestria na tarefa.",
        "Capacidade elevada de manter o Quiet Eye estável nos momentos decisivos da competição."
      ],
      correctIndex: 0,
      explanation: "A propensão ao reinvestimento (Masters et al., 2005) mede a tendência disposicional de pensar conscientemente sobre a mecânica dos próprios movimentos sob pressão. Atletas com escores altos na MSRS são mais vulneráveis ao choking em gestos automatizados e beneficiam-se especialmente de foco externo e aprendizagem implícita."
    },
    {
      id: "esp-problema-pressao-e12",
      difficulty: "medio",
      question: "De acordo com a Teoria do Controle Atencional (Attentional Control Theory — ACT) de Michael Eysenck e colaboradores (2007), aplicada ao desempenho esportivo sob ansiedade, qual é a distinção fundamental entre 'eficácia' (effectiveness) e 'eficiência' (efficiency)?",
      options: [
        "Eficácia refere-se apenas à velocidade de corrida; eficiência refere-se apenas à força muscular.",
        "A ansiedade reduz sempre a eficácia imediata, mas aumenta a eficiência do processamento cognitivo.",
        "A ansiedade prejudica primeiro a eficiência (exige mais esforço compensatório), podendo manter a eficácia até o limite.",
        "Não há distinção teórica entre eficácia e eficiência nos estudos de controle atencional no esporte."
      ],
      correctIndex: 2,
      explanation: "Na ACT (Eysenck et al., 2007), a ansiedade enfraquece o sistema atencional dirigido por metas em favor do sistema dirigido por estímulos ameaçadores. Inicialmente, o atleta compensa recrutando esforço extra — o que reduz a eficiência de processamento mesmo preservando a eficácia do resultado; quando a carga excede a capacidade de compensação, ocorre a queda de desempenho (choking)."
    },
    {
      id: "esp-problema-pressao-e13",
      difficulty: "medio",
      question: "Nos estudos experimentais de Sian Beilock e colaboradores sobre habilidades automatizadas (como o putt no golfe), qual achado contraintuitivo corroborou a Teoria do Monitoramento Explícito em detrimento da distração simples?",
      options: [
        "Atletas experientes melhoraram muito quando solicitados a narrar em voz alta cada músculo usado.",
        "Atletas experientes erraram mais quando monitoraram o movimento, mas mantiveram precisão com tarefa dupla leve ou execução rápida.",
        "Atletas iniciantes apresentaram desempenho idêntico ao de profissionais sob qualquer condição de pressão.",
        "Pedir a atletas experientes que atrasassem o movimento por 20 segundos eliminou completamente o choking."
      ],
      correctIndex: 1,
      explanation: "Beilock e colaboradores (2002; 2004) mostraram que impedir o monitoramento explícito — seja executando rapidamente antes que a análise consciente se instale, seja ocupando parte da atenção com uma tarefa secundária auditiva simples — preservou o desempenho de experts, enquanto forçar atenção sobre a mecânica do taco degradou o gesto."
    },
    {
      id: "esp-problema-pressao-e14",
      difficulty: "medio",
      question: "Na aprendizagem implícita desenvolvida por Rich Masters para proteger atletas contra o choking, como funciona a técnica de 'aprendizagem por analogia' (analogy learning)?",
      options: [
        "Condensa regras biomecânicas complexas em uma única metáfora intuitiva, reduzindo regras explícitas reinvestíveis.",
        "Exige que o atleta memorize uma lista escrita com 25 instruções técnicas antes de tocar na bola.",
        "Proíbe o treinador de demonstrar o gesto motor, permitindo apenas correções verbais analíticas.",
        "Consiste em comparar o desempenho do atleta com o de rivais superiores para elevar a pressão."
      ],
      correctIndex: 0,
      explanation: "Na aprendizagem por analogia (Liao & Masters, 2001), uma única imagem integrada (ex.: 'suba a raquete pela hipotenusa de um triângulo retângulo' no tênis de mesa) substitui dezenas de regras explícitas. Assim, sob pressão futura, o atleta possui menos conhecimento declarativo fragmentado para reinvestir e travar."
    },
    {
      id: "esp-problema-pressao-e15",
      difficulty: "medio",
      question: "Em relação às investigações de Gabriele Wulf sobre a distância do foco atencional externo, o que indicam as evidências quando se compara um foco externo PROXIMAL (muito perto do corpo/equipamento) com um foco externo DISTAL (mais distante, no alvo/trajetória) em atletas habilidosos?",
      options: [
        "O foco interno corporal supera consistentemente tanto o foco externo proximal quanto o distal.",
        "Não existe qualquer diferença entre foco externo proximal e distal em nenhum nível de experiência.",
        "Atletas experientes rendem melhor quando alternam rapidamente para foco interno antes de cada toque.",
        "O foco externo distal tende a produzir controle motor ainda mais fluido e automático em atletas habilidosos."
      ],
      correctIndex: 3,
      explanation: "Pesquisas de Wulf e colaboradores (ex.: Bell & Hardy, 2009) demonstraram que, especialmente em atletas habilidosos, um foco externo distal (focar a trajetória da bola ou o alvo final) separa ainda mais a atenção da mecânica corporal do que um foco externo proximal (focar a face do taco/raquete), maximizando automaticidade."
    },
    {
      id: "esp-problema-pressao-e16",
      difficulty: "medio",
      question: "No modelo biopsicossocial de Desafio e Ameaça (Blascovich; Jones et al., 2009), qual diferença cardiovascular e comportamental distingue um atleta em estado de 'desafio' de outro em estado de 'ameaça' diante de uma cobrança decisiva?",
      options: [
        "No estado de desafio a frequência cardíaca cai para níveis de sono profundo e o atleta fica apático.",
        "Ambos os estados produzem vasoconstrição periférica idêntica e visão de túnel igualmente severa.",
        "No desafio há maior eficiência cardiovascular e foco em metas de aproximação; na ameaça há vasoconstrição e foco evitativo.",
        "O estado de ameaça melhora consistentemente o Quiet Eye e a tomada de decisão criativa."
      ],
      correctIndex: 2,
      explanation: "No estado de desafio (recursos ≥ demandas), o sistema cardiovascular responde com maior débito cardíaco e vasodilatação periférica eficiente, acompanhado de metas de aproximação e melhor controle atencional; na ameaça (demandas > recursos), ocorre vasoconstrição periférica (resistência vascular alta), foco evitativo e maior risco de choking."
    },
    {
      id: "esp-problema-pressao-e17",
      difficulty: "medio",
      question: "Sobre o fenômeno do 'colapso coletivo' sob pressão (collective team collapse — Apitzsch, 2009; Wergin et al., 2018), qual sequência de processos psicossociais caracteriza essa queda abrupta de toda uma equipe em plena partida?",
      options: [
        "Evento crítico negativo → contágio emocional de medo/frustração → queda de comunicação e ações individuais defensivas.",
        "Melhora gradual da coesão de tarefa seguida por excesso de comunicação positiva entre todos os setores.",
        "Substituição planejada de atletas titulares no segundo tempo que eleva a confiança coletiva.",
        "Erro isolado de um jogador rapidamente acolhido pela equipe com reset coletivo imediato."
      ],
      correctIndex: 0,
      explanation: "Estudos de Vanessa Wergin e colaboradores (2018) sobre colapso coletivo mostram que um evento crítico (ex.: gol sofrido no fim, expulsão, erros sequenciais) dispara contágio emocional negativo, queda abrupta de comunicação construtiva, acusações mútuas e jogo passivo/evitativo em cascata — exigindo protocolos de liderança e reset coletivo."
    },
    {
      id: "esp-problema-pressao-e18",
      difficulty: "medio",
      question: "Na classificação clínica e esportiva dos 'yips' proposta por Clarke, Sheffield e Akehurst (2015), o que define os tipos I, II e III desse distúrbio motor tarefa-específico?",
      options: [
        "Tipo I refere-se ao futebol; Tipo II refere-se ao basquete; Tipo III refere-se aos e-Sports.",
        "Tipo I é predominantemente neurológico (distonia focal); Tipo II é psicológico (ansiedade/autofoco); Tipo III é misto.",
        "Tipo I ocorre só em treinos leves; Tipo II ocorre só durante o sono; Tipo III ocorre só após aposentadoria.",
        "Todos os três tipos têm origem exclusivamente psicogênica e dispensam avaliação médica diferencial."
      ],
      correctIndex: 1,
      explanation: "Ampliando o modelo contínuo de Smith et al., Clarke e colaboradores (2015) classificaram os yips em Tipo I (predominantemente distonia focal neurológica tarefa-específica), Tipo II (predominantemente psicológico, ligado a ansiedade de desempenho e reinvestimento) e Tipo III (interação mista de fatores neurológicos e psicológicos)."
    },
    {
      id: "esp-problema-pressao-e19",
      difficulty: "medio",
      question: "Nos estudos sobre vantagem e desvantagem de jogar em casa (Wallace, Baumeister & Vohs, 2005), em qual condição específica a presença de uma torcida local acolhedora tende a PREJUDICAR em vez de ajudar o desempenho do atleta?",
      options: [
        "Em provas de resistência muscular pura e esforço físico bruto sem demanda de precisão fina.",
        "Em partidas amistosas de pré-temporada sem relevância classificatória nem pressão avaliativa.",
        "Quando o atleta mantém orientação para a tarefa e foco externo sem preocupação com imagem.",
        "Em momentos decisivos de alta habilidade fina com alta expectativa de vitória e foco avaliativo do público."
      ],
      correctIndex: 3,
      explanation: "Wallace, Baumeister e Vohs (2005) esclareceram o aparente paradoxo da torcida local: plateias apoiadoras impulsionam esforço bruto e motivação geral, mas em momentos decisivos de tarefas baseadas em habilidade fina sob expectativa de favoritismo, elevam autoconsciência e medo de decepcionar, precipitando o choking."
    },
    {
      id: "esp-problema-pressao-e20",
      difficulty: "medio",
      question: "Na aplicação do treinamento do 'Quiet Eye' (Joan Vickers; Vine & Wilson, 2011) para proteger atletas contra o choking em cobranças de pênaltis ou lances livres, qual é o protocolo central ensinado?",
      options: [
        "Mudar rapidamente o olhar entre o goleiro, a bola e a arquibancada até o momento exato do chute.",
        "Olhar exclusivamente para os próprios pés ou mãos durante toda a execução para checar a postura.",
        "Treinar fixação ocular precoce e prolongada em um alvo preciso antes e durante o início da ação, inclusive sob estresse.",
        "Evitar olhar para o alvo antes da cobrança para não revelar ao adversário a intenção do lançamento."
      ],
      correctIndex: 2,
      explanation: "Ensaios randomizados (Vine, Moore & Wilson, 2011) mostraram que treinar explicitamente um Quiet Eye estável e prolongado no alvo (ex.: canto específico do gol ou parte traseira do aro) bloqueia a captura atencional por distratores ameaçadores (como o goleiro se movendo) e previne quedas de precisão sob alta pressão."
    },
    {
      id: "esp-problema-pressao-e21",
      difficulty: "medio",
      question: "Ao planejar sessões de simulação de estresse competitivo (pressure training) com uma comissão técnica, qual cuidado metodológico apontado por Kegelaers e Oudejans (2020) é crucial para que o treino fortaleça em vez de traumatizar o atleta?",
      options: [
        "Graduar progressivamente a pressão, pactuar sentido pedagógico e oferecer debriefing estruturado com foco em coping.",
        "Aplicar humilhações verbais inesperadas sem explicar o propósito para simular um ambiente hostil real.",
        "Criar simulações impossíveis de vencer para garantir que todos os atletas fracassem repetidamente.",
        "Executar treino sob pressão máxima apenas na véspera imediata de uma final eliminatória."
      ],
      correctIndex: 0,
      explanation: "No framework de treinamento sob pressão planejada (Kegelaers & Oudejans), o estressor deve ser calibrado gradualmente (princípio da sobrecarga ótima), acompanhado de habilidades de enfrentamento previamente ensinadas e seguido de reflexão/debriefing que consolide percepção de domínio, nunca punição humilhante."
    },
    {
      id: "esp-problema-pressao-e22",
      difficulty: "medio",
      question: "Na psicologia da pressão competitiva, por que técnicas de 'ritmo acelerado' ou 'redução do tempo de deliberação pré-execução' (dentro de uma rotina curta consistente) ajudam atletas com alto perfeccionismo e propensão ao reinvestimento?",
      options: [
        "Porque eliminam a necessidade de olhar para o alvo antes de executar o gesto esportivo.",
        "Porque reduzem a janela temporal disponível para ruminação analítica e monitoramento explícito excessivo.",
        "Porque forçam o atleta a ignorar qualquer preparação tática durante os treinos da semana.",
        "Porque elevam a ansiedade cognitiva ao ponto de inibir permanentemente os músculos antagonistas."
      ],
      correctIndex: 1,
      explanation: "Estudos de Mesagno e colaboradores (2009) e Beilock (2004) indicam que demorar demais antes de uma execução fechada abre espaço para dúvidas intrusivas e hipercontrole mecânico. Uma rotina pré-performance consistente e enxuta ancora o foco no presente e inicia o gesto antes que a paralisia por análise se instale."
    },
    {
      id: "esp-problema-pressao-e23",
      difficulty: "dificil",
      question: "Em uma disputa de pênaltis na final da Libertadores, um batedor experiente fixa o olhar repetidamente no goleiro (que faz gestos provocativos), altera o ponto de mira duas vezes na corrida e chuta fraco no meio do gol. Qual integração teórica explica com máxima precisão a falha visual e cognitiva desse lance?",
      options: [
        "Apenas fadiga periférica dos membros inferiores sem relação com controle atencional.",
        "Excesso de aprendizagem implícita impedindo que o atleta soubesse onde ficavam as traves.",
        "Estado de desafio biopsicossocial excessivamente alto provocando relaxamento muscular total.",
        "Captura pelo estímulo ameaçador (ACT de Eysenck), colapso do Quiet Eye (Vickers) e distração sob pressão."
      ],
      correctIndex: 3,
      explanation: "Estudos de Greg Wood e Mark Wilson (2010) sobre pênaltis sob ansiedade comprovam que a ameaça captura o olhar para o goleiro (sistema dirigido por estímulos da ACT de Eysenck), encurta o Quiet Eye no canto escolhido (Vickers) e enviesa o chute exatamente para onde o atleta olha — sendo o treino de Quiet Eye no canto-alvo um antídoto direto."
    },
    {
      id: "esp-problema-pressao-e24",
      difficulty: "dificil",
      question: "Um treinador de tênis observa que sua atleta perde o saque nos tie-breaks e, da cadeira, passa a gritar: 'Dobra mais o joelho, gira o tronco antes e solta o punho alto!'. Imediatamente, a atleta comete três duplas faltas consecutivas. À luz de Wulf, Masters e Baumeister, por que a instrução do técnico agravou o choking e qual orientação substituta deveria ter sido dada?",
      options: [
        "A instrução agravou porque faltou detalhar também o posicionamento exato dos dedos do pé esquerdo.",
        "O técnico não teve influência no erro, pois atletas experientes não escutam comandos externos sob pressão.",
        "Os comandos biomecânicos induziram foco interno e reinvestimento; deve-se usar pista simples externa ou holística.",
        "A atleta sofreu yips neurológicos irreversíveis no momento exato em que o técnico começou a falar."
      ],
      correctIndex: 2,
      explanation: "Dar instruções biomecânicas fragmentadas em momentos de alta pressão empurra deliberadamente o atleta para o foco interno (Wulf) e o reinvestimento explícito (Masters/Baumeister), destruindo a coordenação automática. O técnico deve usar pistas curtas externas ('bola pesada no T') ou uma palavra-chave holística já treinada ('ritmo')."
    },
    {
      id: "esp-problema-pressao-e25",
      difficulty: "dificil",
      question: "Um zagueiro comete um pênalti aos 12 minutos do primeiro tempo de uma semifinal; nos dez minutos seguintes, erra passes curtos simples, discute com dois companheiros e toda a linha defensiva recua em pânico tomando mais dois gols. Qual intervenção de protocolo de equipe (Wergin et al.) deve ser treinada previamente para interromper o 'colapso coletivo'?",
      options: [
        "Estabelecer sinal de reset coletivo em campo, liderança de calma imediata, comunicação prospectiva e retorno ao plano básico.",
        "Substituir imediatamente todo atleta que cometer qualquer erro técnico nos primeiros quinze minutos.",
        "Estimular que o capitão repreenda severamente o colega em campo para restabelecer autoridade instantânea.",
        "Orientar a equipe a parar de se comunicar verbalmente após sofrer um gol para economizar energia cognitiva."
      ],
      correctIndex: 0,
      explanation: "Para neutralizar o contágio emocional do colapso coletivo (Wergin et al., 2018), equipes treinam protocolos explícitos pós-evento crítico: gesto/palavra de reset coletivo, intervenção imediata de lideranças emocionais validando estabilidade, retorno imediato a 1–2 comportamentos táticos simples controláveis e comunicação estritamente voltada à próxima ação."
    },
    {
      id: "esp-problema-pressao-e26",
      difficulty: "dificil",
      question: "Dois atletas de tiro esportivo são avaliados em laboratório sob alta pressão financeira e de público: ambos mantêm a mesma pontuação final (eficácia), mas o Atleta B apresenta elevação acentuada do esforço mental subjetivo, maior ativação frontal e sacadas oculares instáveis até despencar na última série. Como a Teoria do Controle Atencional (Eysenck et al.) interpreta esse padrão?",
      options: [
        "Prova que a ansiedade não produziu qualquer efeito cognitivo relevante sobre o Atleta B nas séries iniciais.",
        "Indica que o Atleta B teve eficiência superior ao Atleta A durante toda a competição simulada.",
        "Demonstra que o modelo da Distração aplica-se apenas a esportes coletivos, nunca ao tiro esportivo.",
        "Evidencia perda prévia de eficiência compensada por esforço extra até esgotar recursos e derrubar a eficácia."
      ],
      correctIndex: 3,
      explanation: "Essa é a previsão central da ACT (Eysenck et al., 2007): sob ansiedade, a eficiência de processamento cai muito antes que a pontuação (eficácia) apareça alterada, pois o atleta recruta esforço compensatório adicional. Em provas longas ou sob fadiga, esse custo extra se esgota e precipita a queda tardia de eficácia."
    },
    {
      id: "esp-problema-pressao-e27",
      difficulty: "dificil",
      question: "Um levantador de vôlei universitário joga solto como visitante, mas no ginásio lotado da universidade — onde familiares, olheiros e colegas esperam vitória fácil — relata travamento nos dedos e decisões lentas. Qual combinação de fatores teóricos (Baumeister; Blascovich) explica o 'home choke' e guia a intervenção?",
      options: [
        "Falta de familiaridade espacial com o próprio ginásio; treinar mais horas sem público no local.",
        "Pressão avaliativa elevada induzindo estado de ameaça e autoconsciência; trabalhar reavaliação de desafio, foco externo e simulação com plateia.",
        "Excesso de sono e relaxamento por dormir em casa; obrigar a equipe a hospedar-se em hotel distante.",
        "Subativação crônica diante de familiares; proibir a entrada de parentes e amigos no ginásio."
      ],
      correctIndex: 1,
      explanation: "Conforme Baumeister & Steinhilber e o modelo biopsicossocial (Blascovich/Jones), atuar como favorito diante de pessoas afetivamente significativas intensifica a avaliação social e transforma o jogo em ameaça identitária (induzindo autofoco). A intervenção combina reavaliação cognitiva (ameaça → desafio), ancoragem em metas de processo/foco externo e simulações progressivas com observadores."
    },
    {
      id: "esp-problema-pressao-e28",
      difficulty: "dificil",
      question: "Um jogador profissional de sinuca apresenta há oito meses um tranco involuntário no punho direito exatamente ao executar tacadas retas curtas, inclusive sozinho em casa sem nenhuma pressão competitiva, mas consegue executar tacadas com a mão esquerda sem espasmo. Na avaliação interdisciplinar dos 'yips' (Clarke et al.), qual suspeita é prioritária?",
      options: [
        "Choking situacional agudo puramente causado por medo da plateia durante transmissões ao vivo.",
        "Simulação consciente para evitar campeonatos regionais de menor premiação financeira.",
        "Forte indício de componente neurológico (yips Tipo I — distonia focal tarefa-específica), requerendo neurologia + psicologia/biomecânica.",
        "Fadiga aeróbica simples solucionada apenas com duas noites de sono reparador sem avaliação médica."
      ],
      correctIndex: 2,
      explanation: "Quando o espasmo/tranco motor surge consistentemente até sem público ou pressão competitiva e permanece restrito a uma tarefa específica da mão dominante, há forte sinal de yips Tipo I (distonia focal tarefa-específica) ou Tipo III misto (Clarke et al., 2015). Exige encaminhamento neurológico integrado à adaptação biomecânica/empunhadura e manejo psicológico da ansiedade secundária."
    },
    {
      id: "esp-problema-pressao-e29",
      difficulty: "dificil",
      question: "Uma técnica de futebol feminino quer ensinar cobranças de falta para atletas sub-17 já visando imunizá-las contra o choking por reinvestimento no futuro profissional. Com base nos estudos de Rich Masters e Gabriele Wulf, qual desenho pedagógico no treino é mais protetor?",
      options: [
        "Exigir memorização verbal de 12 ângulos articulares antes de cada chute em câmera lenta.",
        "Focar todo o feedback técnico na posição dos músculos da coxa e do tornozelo durante a corrida.",
        "Evitar qualquer simulação de pressão competitiva até que as atletas completem 25 anos de idade.",
        "Combinar aprendizagem por analogias, instruções de foco externo distal e simulações graduais sob pressão."
      ],
      correctIndex: 3,
      explanation: "Integrar aprendizagem implícita/por analogia (Masters), instruções de foco externo distal no alvo/curva da bola (Wulf) e aclimatação progressiva sob pressão (Oudejans) constrói programas motores robustos com menos regras declarativas fragmentadas, reduzindo drasticamente a vulnerabilidade futura ao reinvestimento."
    },
    {
      id: "esp-problema-pressao-e30",
      difficulty: "dificil",
      question: "Na preparação de um piloto de automobilismo para voltas classificatórias decisivas (Q3), onde um erro mínimo custa posições no grid, o psicólogo propõe um 'protocolo de pressão em 3 camadas' nos treinos de simulador. Qual estrutura representa corretamente a lógica baseada em evidências do pressure training?",
      options: [
        "1) Aumentar consequências percebidas (aposta/ranking/observação), 2) Inserir estressores (tempo/imprevistos), 3) Executar rotina de reset e debriefing.",
        "1) Aplicar críticas pessoais severas, 2) Retirar qualquer rotina mental prévia, 3) Proibir análise pós-sessão.",
        "1) Treinar sempre sem cronômetro, 2) Evitar simular tráfego ou chuva, 3) Celebrar apenas vitórias perfeitas.",
        "1) Aumentar aleatoriamente o volume de som por 4 horas, 2) Privar o piloto de água, 3) Cancelar o feedback técnico."
      ],
      correctIndex: 0,
      explanation: "Segundo Stoker, Lindsay & Butt (2016) e Kegelaers & Oudejans, o pressure training eficaz combina manipuladores de demanda (restrições de tempo, adversidade, imprevistos) com manipuladores de consequência (julgamento, placar, pontuação pública), sempre ancorado no treino das habilidades de autorregulação e seguido de debriefing construtivo."
    },
    {
      id: "esp-problema-pressao-e31",
      difficulty: "dificil",
      question: "Uma tenista experiente usa nos treinos uma rotina pré-saque que funciona bem, mas em match points contra começa a checar obsessivamente se está fazendo os passos 'corretamente', demora o dobro do tempo e comete dupla falta. À luz de Mesagno e Baumeister, o que aconteceu com a rotina e como ajustá-la?",
      options: [
        "A rotina provou-se inútil no tênis e deve ser abolida para que ela saque sem preparação.",
        "A própria rotina foi capturada pelo monitoramento explícito; deve ser simplificada com ritmo constante e âncora externa.",
        "A atleta precisa dobrar o número de passos mecânicos da rotina para ocupar mais tempo antes do saque.",
        "O problema decorre de falta de força nos ombros, devendo ser tratado apenas com musculação pesada."
      ],
      correctIndex: 1,
      explanation: "Mesagno e Mullane-Grant (2010) alertam que rotinas excessivamente complexas ou monitoradas de forma perfeccionista podem tornar-se um novo vetor de autofoco sob pressão. Simplificar a rotina para poucos marcadores temporais consistentes (respiração + alvo externo + gatilho holístico) mantém seu efeito protetor sem alimentar paralisia por análise."
    },
    {
      id: "esp-problema-pressao-e32",
      difficulty: "dificil",
      question: "Estudos neuropsicológicos sobre hemisfericidade e choking em atletas destros (Beckmann, Gröpel & Ehrlenspiel, 2013) observaram que apertar uma bola macia com a mão ESQUERDA por cerca de 10–15 segundos antes de uma cobrança sob pressão pode reduzir o choking em tarefas automatizadas. Qual hipótese neurocognitiva sustenta esse achado?",
      options: [
        "Aumenta a força física da mão direita por transferência muscular direta instantânea.",
        "Eleva a ruminação verbal analítica no hemisfério esquerdo para calcular melhor o ângulo do chute.",
        "Ativa o hemisfério direito visuoespacial/holístico, atenuando a hiperativação verbal-analítica do hemisfério esquerdo.",
        "Induz fadiga neural generalizada que desliga os circuitos responsáveis pela visão periférica."
      ],
      correctIndex: 2,
      explanation: "Beckmann, Gröpel e Ehrlenspiel (2013) demonstraram que contrações dinâmicas da mão esquerda (contralateral ao hemisfério direito) tendem a ativar circuitos visuoespaciais/holísticos do hemisfério direito e reduzir o domínio verbal-analítico esquerdo associado ao reinvestimento consciente — servindo como técnica complementar simples dentro de rotinas pré-performance."
    }
  ]);

  // =========================================================================
  // 6. LESOES, AFASTAMENTO & APOSENTADORIA (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-problema-lesoes", [
    {
      id: "esp-problema-lesoes-e01",
      difficulty: "facil",
      question: "Qual escala clássica, desenvolvida por Britton Brewer e colaboradores (1993), avalia o grau em que o indivíduo se identifica fortemente e exclusivamente com o papel de atleta?",
      options: [
        "CSAI-2 (Competitive State Anxiety Inventory-2).",
        "SCAT (Sport Competition Anxiety Test).",
        "AIMS (Athletic Identity Measurement Scale).",
        "TAIS (Test of Attentional and Interpersonal Style)."
      ],
      correctIndex: 2,
      explanation: "A Athletic Identity Measurement Scale (AIMS), criada por Brewer, Van Raalte e Linder (1993), mensura a força e a exclusividade da identidade atlética (incluindo dimensões como identidade social, exclusividade e afetividade negativa). Escores muito elevados de exclusividade associam-se a maior vulnerabilidade depressiva diante de lesões graves ou aposentadoria."
    },
    {
      id: "esp-problema-lesoes-e02",
      difficulty: "facil",
      question: "No Modelo Integrado de Resposta Psicológica à Lesão Esportiva de Diane Wiese-Bjornstal e colaboradores (1998), qual elemento ocupa o eixo mediador central que influencia tanto as respostas emocionais quanto as respostas comportamentais do atleta lesionado?",
      options: [
        "Exclusivamente o resultado quantitativo do exame de ressonância magnética.",
        "Apenas o histórico genético de elasticidade ligamentar herdado dos pais.",
        "A quantidade de medalhas conquistadas pelo atleta na categoria infantil.",
        "A avaliação cognitiva (appraisal) que o atleta faz da lesão, de suas causas e recursos."
      ],
      correctIndex: 3,
      explanation: "No modelo dinâmico de Wiese-Bjornstal et al. (1998), fatores pessoais e situacionais moldam a avaliação cognitiva (como o atleta interpreta a gravidade, o senso de controle, o sentido da lesão e a própria identidade), que por sua vez retroalimenta continuamente as respostas emocionais e comportamentais ao longo da reabilitação."
    },
    {
      id: "esp-problema-lesoes-e03",
      difficulty: "facil",
      question: "No acompanhamento da reabilitação esportiva, o que se entende pelo fenômeno da 'superadesão' (overadherence) à fisioterapia e por que ele exige atenção psicológica?",
      options: [
        "Exceder os limites prescritos pelo fisioterapeuta por pressa ou ansiedade, elevando o risco de relesão.",
        "Seguir rigorosamente as cargas e descansos recomendados pela equipe multidisciplinar de saúde.",
        "Recusar comparecer às sessões iniciais de fisioterapia por desinteresse definitivo no esporte.",
        "Manter diálogo frequente com o médico ortopedista para esclarecer dúvidas sobre a cirurgia."
      ],
      correctIndex: 0,
      explanation: "A adesão inadequada à reabilitação apresenta dois extremos igualmente arriscados: a subadesão (faltar e abandonar exercícios por desesperança) e a superadesão (treinar além da carga segura escondido ou ignorando dor por medo de perder espaço e identidade atlética rígida), que frequentemente precipita recidivas."
    },
    {
      id: "esp-problema-lesoes-e04",
      difficulty: "facil",
      question: "Qual instrumento específico, muito utilizado na ortopedia e na Psicologia do Esporte, avalia a prontidão psicológica para o retorno ao esporte após reconstrução ligamentar (como LCA), abrangendo emoções, confiança e avaliação de risco?",
      options: [
        "POMS (Profile of Mood States).",
        "ACL-RSI (Anterior Cruciate Ligament – Return to Sport after Injury).",
        "GEQ (Group Environment Questionnaire).",
        "MIQ-3 (Movement Imagery Questionnaire-3)."
      ],
      correctIndex: 1,
      explanation: "A escala ACL-RSI (Webster, Feller & Lambros, 2008) tornou-se referência internacional na avaliação da prontidão psicológica no return to play, mensurando emoções ligadas ao retorno, confiança no desempenho do joelho e percepção de risco de relesão, complementando os critérios clínicos e funcionais."
    },
    {
      id: "esp-problema-lesoes-e05",
      difficulty: "facil",
      question: "No uso de visualização mental (imagética) durante o período de imobilização ou reabilitação de um atleta lesionado, qual é o objetivo específico da chamada 'imagética de cura' (healing imagery)?",
      options: [
        "Substituir a indicação cirúrgica ou medicamentosa prescrita pela equipe médica ortopédica.",
        "Visualizar repetidamente o instante traumático exato em que o ligamento sofreu ruptura.",
        "Rever mentalmente as derrotas da equipe enquanto o atleta permanece afastado dos jogos.",
        "Imaginar de forma vívida a cicatrização tecidual e o fortalecimento progressivo, elevando autoeficácia e calma."
      ],
      correctIndex: 3,
      explanation: "A imagética na reabilitação cumpre funções distintas: a imagética de cura (healing imagery) visualiza regeneração tecidual e fortalecimento para apoiar regulação emocional e esperança realista; a imagética de manejo da dor auxilia no conforto; e a imagética técnica mantém mapas neuromotores ativos durante a pausa (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-problema-lesoes-e06",
      difficulty: "facil",
      question: "Na teoria das transições de carreira de Natalia Stambulova (2003), como se diferenciam uma 'transição normativa' e uma 'transição não normativa' na trajetória esportiva?",
      options: [
        "Normativa é previsível e esperada (ex.: base para profissional); não normativa é súbita e imprevista (ex.: lesão grave).",
        "Normativa ocorre apenas em modalidades individuais; não normativa ocorre apenas em esportes coletivos.",
        "Normativa exige sempre intervenção psiquiátrica urgente; não normativa dispensa qualquer preparação.",
        "Não normativa refere-se exclusivamente à mudança de clube por vontade própria ao término do contrato."
      ],
      correctIndex: 0,
      explanation: "Natalia Stambulova distingue transições normativas (previsíveis no ciclo atlético, como passar da categoria juvenil para a sênior ou a aposentadoria planejada por idade) de transições não normativas (imprevisíveis, como lesão grave encerrando a carreira, dispensa abrupta ou cancelamento de jogos), que apresentam maior risco de crise por falta de preparação prévia."
    },
    {
      id: "esp-problema-lesoes-e07",
      difficulty: "facil",
      question: "O que significa o conceito de 'competências transferíveis' (transferable skills) no processo de orientação para a aposentadoria e transição pós-carreira de atletas?",
      options: [
        "Direito regulamentar de transferir medalhas conquistadas para outro integrante da família.",
        "Exigência de que todos os ex-atletas se tornem exclusivamente técnicos da mesma modalidade.",
        "Habilidades desenvolvidas no esporte (disciplina, liderança, resiliência, foco) reaplicáveis a novas carreiras.",
        "Transferência automática do contrato salarial de atleta para cargos públicos após o encerramento."
      ],
      correctIndex: 2,
      explanation: "Muitos atletas em aposentadoria acreditam que 'só sabem jogar', agravando a crise de valor pessoal. Identificar e traduzir competências transferíveis — gestão do tempo, trabalho sob pressão, liderança, metas e comunicação em equipe — fortalece a autoeficácia e abre caminhos concretos no mundo profissional pós-esporte (Taylor & Ogilvie, 1994)."
    },
    {
      id: "esp-problema-lesoes-e08",
      difficulty: "facil",
      question: "No contexto da reabilitação esportiva, o que caracteriza a 'catastrofização da dor' (descrita por Michael Sullivan e aplicada ao esporte)?",
      options: [
        "Avaliação objetiva e calma de um sinal doloroso para comunicá-lo prontamente ao fisioterapeuta.",
        "Ruminação persistente, magnificação da ameaça da dor e sentimento de desamparo diante dela.",
        "Redução natural da sensibilidade à dor provocada pela liberação de endorfinas no exercício.",
        "Capacidade de diferenciar dor muscular esperada de treino de dor aguda indicativa de lesão."
      ],
      correctIndex: 1,
      explanation: "A catastrofização da dor reúne três componentes (ruminação, magnificação e desamparo) e está associada a maior percepção subjetiva de dor, cinesiofobia intensa, menor adesão funcional à fisioterapia e pior recuperação pós-cirúrgica — sendo alvo central de intervenção cognitivo-comportamental e mindfulness."
    },
    {
      id: "esp-problema-lesoes-e09",
      difficulty: "facil",
      question: "Na revisão de 1998 do Modelo de Estresse e Lesão de Jean Williams e Mark Andersen, qual papel foi destacado especificamente para as 'intervenções psicológicas preventivas' (como relaxamento, manejo de estresse e apoio social)?",
      options: [
        "Atuar sobre a resposta ao estresse e sobre os recursos de coping para reduzir efetivamente a taxa de lesões.",
        "Confirmar que nenhuma intervenção psicológica consegue alterar a incidência de lesões em atletas.",
        "Substituir por completo o fortalecimento muscular preventivo realizado pelos preparadores físicos.",
        "Atuar exclusivamente após o encerramento da cirurgia, sem utilidade na fase anterior à lesão."
      ],
      correctIndex: 0,
      explanation: "Williams e Andersen (1998) incorporaram explicitamente o papel das intervenções psicológicas (treino de manejo do estresse, relaxamento, atenção e suporte social) como amortecedores da resposta ao estresse — achado confirmado posteriormente em ensaios controlados com atletas em risco elevado (Johnson, Ekengren & Andersen, 2005)."
    },
    {
      id: "esp-problema-lesoes-e10",
      difficulty: "facil",
      question: "Por que a autora brasileira Katia Rubio e outros pesquisadores frequentemente associam a aposentadoria esportiva abrupta ou não elaborada à metáfora de uma 'morte simbólica'?",
      options: [
        "Porque atletas aposentados perdem legalmente o direito de praticar qualquer atividade física recreativa.",
        "Porque o encerramento da carreira extingue imediatamente todas as lembranças positivas vividas no esporte.",
        "Porque o fenômeno ocorre apenas em modalidades radicais de altíssimo risco físico.",
        "Porque o atleta perde de uma vez rotina, corpo competitivo, visibilidade social e o papel central de sua identidade."
      ],
      correctIndex: 3,
      explanation: "Em seus estudos sobre memórias olímpicas e transição de carreira, Katia Rubio destaca que o encerramento da carreira competitiva implica elaborar um luto profundo — uma 'morte simbólica' do eu-atleta, de um corpo de exceção e de um lugar social reconhecido — para que o sujeito possa renascer em novos projetos de vida."
    },
    {
      id: "esp-problema-lesoes-e11",
      difficulty: "facil",
      question: "Qual fonte de autoeficácia descrita por Albert Bandura é estrategicamente mobilizada quando o psicólogo coloca um atleta recém-operado em contato com um colega que já se recuperou plenamente da mesma lesão grave?",
      options: [
        "Persuasão punitiva da diretoria administrativa.",
        "Catastrofização antecipatória de risco cirúrgico.",
        "Experiência vicária (aprendizagem por modelo real semelhante).",
        "Evitação sistemática de qualquer conversa sobre a lesão."
      ],
      correctIndex: 2,
      explanation: "Conectar o atleta lesionado a um par de referência ('injury buddy' / modelo de coping) que superou reabilitação semelhante fornece poderosa aprendizagem vicária (Bandura), reduz o senso de isolamento e fortalece a crença realista de que a recuperação é alcançável (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-problema-lesoes-e12",
      difficulty: "medio",
      question: "No Modelo Holístico de Desenvolvimento Atlético (Holistic Athletic Career Model) proposto por Paul Wylleman e colaboradores, por que a aposentadoria ou uma lesão grave não podem ser compreendidas apenas no plano esportivo?",
      options: [
        "Porque o modelo considera que a carreira esportiva independe de vínculos familiares ou financeiros.",
        "Porque a trajetória articula níveis simultâneos (atlético, psicológico, psicossocial, vocacional e financeiro).",
        "Porque o modelo restringe a análise apenas às mudanças hormonais da adolescência no esporte escolar.",
        "Porque fatores acadêmicos e financeiros só exercem influência após os 40 anos de idade."
      ],
      correctIndex: 1,
      explanation: "O modelo holístico de Paul Wylleman (2004; 2019) mapeia o atleta em múltiplas camadas interdependentes ao longo do ciclo vital: esportiva, psicológica, psicossocial (pais, pares, parceiros, técnico), acadêmico-vocacional e financeira. Uma lesão ou saída do esporte repercute simultaneamente em todas essas esferas."
    },
    {
      id: "esp-problema-lesoes-e13",
      difficulty: "medio",
      question: "Na revisão de 1998 do Modelo de Estresse e Lesão de Williams e Andersen, qual ajuste estrutural relevante foi introduzido entre as três caixas antecedentes (personalidade, histórico de estressores e recursos de enfrentamento)?",
      options: [
        "Passaram a ser representadas com setas bidirecionais, reconhecendo interações mútuas contínuas.",
        "A caixa de recursos de enfrentamento foi removida por falta de evidência empírica no esporte.",
        "O histórico de estressores passou a excluir aborrecimentos diários e lesões anteriores.",
        "O mecanismo fisiológico de tensão muscular foi substituído exclusivamente por fadiga aeróbica."
      ],
      correctIndex: 0,
      explanation: "Em 1998, Williams e Andersen atualizaram seu modelo original (1988) adicionando relações bidirecionais entre personalidade, histórico de estressores e recursos de coping — mostrando, por exemplo, que altos níveis de ansiedade ou estresse crônico podem corroer o suporte social, enquanto bons recursos de coping amortecem estressores cotidianos."
    },
    {
      id: "esp-problema-lesoes-e14",
      difficulty: "medio",
      question: "No Modelo Integrado de Wiese-Bjornstal et al. (1998), dois atletas sofrem exatamente a mesma lesão de tornozelo com 6 semanas de afastamento, mas reagem de modos opostos: um cai em desespero e abandona exercícios; outro encara como chance de fortalecer pontos fracos. Quais fatores situacionais e pessoais do modelo explicam essa divergência?",
      options: [
        "Apenas diferenças na marca do equipamento de fisioterapia utilizado na clínica de cada clube.",
        "Exclusivamente o fato de que um atleta sentiu dor real e o outro inventou os sintomas clínicos.",
        "O modelo prevê que lesões fisicamente idênticas deveriam produzir sempre a mesma emoção exata.",
        "Momento da temporada, segurança contratual, suporte social, identidade atlética e estilo de avaliação cognitiva."
      ],
      correctIndex: 3,
      explanation: "Wiese-Bjornstal et al. (1998) demonstram que a mesma lesão biomédica adquire significados radicalmente diferentes conforme o contexto situacional (ex.: às vésperas da Olimpíada e em fim de contrato vs. meio da pré-temporada com apoio integral do clube) e fatores pessoais (identidade exclusiva, otimismo, histórico de lesões)."
    },
    {
      id: "esp-problema-lesoes-e15",
      difficulty: "medio",
      question: "Estudos neuropsicológicos e de fisioterapia esportiva demonstram que a prática regular de visualização motora (imagética cinestésica de contrações e gestos técnicos) durante períodos de imobilização gessada ou pós-operatória produz qual benefício documentado?",
      options: [
        "Elimina completamente a necessidade de realizar reabilitação fisioterapêutica ativa após retirar o gesso.",
        "Aumenta a rigidez articular por causar microtraumas nos ligamentos ainda em cicatrização.",
        "Atenua a perda de força neuromuscular (inibição cortical) e preserva a prontidão dos mapas motores.",
        "Produz efeito apenas placebo sobre o humor, sem qualquer repercussão em parâmetros neuromusculares."
      ],
      correctIndex: 2,
      explanation: "Pesquisas clássicas (ex.: Clark et al., 2014; Newsom et al., 2003) evidenciaram que a imagética motora durante a imobilização mantém ativa a excitabilidade corticomotora, reduzindo significativamente a perda de força de origem neural e acelerando a retomada da coordenação quando o movimento físico é liberado."
    },
    {
      id: "esp-problema-lesoes-e16",
      difficulty: "medio",
      question: "Como o medo de relesão (cinesiofobia) no retorno ao jogo pode, paradoxalmente, ELEVAR o risco biomecânico de o atleta sofrer uma nova lesão — inclusive no membro contralateral saudável?",
      options: [
        "Porque o medo de relesão faz o atleta relaxar completamente a musculatura durante saltos intensos.",
        "Porque gera hesitação, co-contração defensiva rígida e assimetria de carga sobrecarregando o membro oposto.",
        "Porque a cinesiofobia impede o atleta de comparecer aos aquecimentos antes dos jogos oficiais.",
        "Porque o medo de relesão atua somente sobre pensamentos abstratos sem alterar padrões motores reais."
      ],
      correctIndex: 1,
      explanation: "No modelo de evitação pelo medo aplicado ao return to play (Ardern et al.; Paterno et al.), atletas com alta cinesiofobia evitam descarregar peso naturalmente no membro operado, alteram mecânica de aterrissagem e enrijecem movimentos por proteção consciente — gerando compensações assimétricas que aumentam a taxa de relesão ipsilateral e contralateral."
    },
    {
      id: "esp-problema-lesoes-e17",
      difficulty: "medio",
      question: "No modelo conceitual de adaptação à aposentadoria esportiva de Jim Taylor e Bruce Ogilvie (1994), quais quatro conjuntos de causas principais costumam conduzir um atleta ao encerramento da carreira?",
      options: [
        "Apenas enriquecimento súbito, viagens longas, mudança de uniforme e cansaço de imprensa.",
        "Somente conflitos com árbitros, falta de torcida, mudança climática e queda de patrocínio.",
        "Exclusivamente falta de talento genético, excesso de estudos universitários e casamento precoce.",
        "Idade cronológica, desseleção/corte competitivo, lesão grave incapacitante e livre escolha pessoal."
      ],
      correctIndex: 3,
      explanation: "Taylor e Ogilvie (1994) sistematizaram as quatro causas clássicas da aposentadoria esportiva — idade, desseleção (perda de vaga/contrato), lesão e escolha livre — destacando que as causas involuntárias (desseleção e lesão) reduzem drasticamente o controle percebido e exigem suporte psicológico mais intenso."
    },
    {
      id: "esp-problema-lesoes-e18",
      difficulty: "medio",
      question: "O que significa 'foreclosure identitário' (identidade outorgada ou fechada precocemente, conceito de James Marcia aplicado ao esporte por Brewer e Petitpas) em atletas jovens de alto rendimento?",
      options: [
        "Comprometer-se rigidamente com o papel de atleta desde cedo sem explorar outros interesses, valores ou papéis.",
        "Experimentar múltiplos esportes e cursos acadêmicos antes de definir uma profissão na idade adulta.",
        "Recusar qualquer vínculo emocional com a equipe para manter distanciamento defensivo constante.",
        "Manter alta motivação intrínseca pelo esporte combinada com rede social diversificada fora do clube."
      ],
      correctIndex: 0,
      explanation: "O 'identity foreclosure' ocorre quando jovens dedicam-se integralmente ao esporte de elite desde a infância, assumindo o papel de atleta sem passar pela fase desenvolvimental de exploração identitária. Apesar de inicialmente recompensado pelo meio esportivo, esse fechamento torna lesões graves e aposentadoria crises existenciais severas (Brewer et al., 1993)."
    },
    {
      id: "esp-problema-lesoes-e19",
      difficulty: "medio",
      question: "Na psicologia da reabilitação esportiva, por que o tipo de suporte social oferecido por técnicos, colegas e familiares precisa ser cuidadosamente ajustado às diferentes fases da lesão?",
      options: [
        "Porque atletas lesionados rejeitam qualquer tipo de apoio emocional durante o pós-operatório inicial.",
        "Porque o apoio informativo técnico deve ser dado apenas por torcedores nas redes sociais do atleta.",
        "Porque fases iniciais pedem mais escuta/apoio emocional e clareza médica, enquanto fases finais pedem confiança e desafio realista.",
        "Porque o suporte social excessivamente empático impede biologicamente a cicatrização óssea e muscular."
      ],
      correctIndex: 2,
      explanation: "Estudos sobre suporte social na lesão (Bianco, 2001; Yang et al.) mostram a importância da adequação funcional do apoio: no choque agudo predominam necessidade de escuta emocional, pertencimento e informação clara; no meio da fisioterapia destaca-se apoio à constância/metas; e no retorno ao jogo ganha relevância a validação de confiança e progressão segura."
    },
    {
      id: "esp-problema-lesoes-e20",
      difficulty: "medio",
      question: "Estudos epidemiológicos em psicologia da reabilitação indicam que um subgrupo expressivo de atletas afastados por lesões graves (acima de 3–6 meses) desenvolve sintomas clinicamente significativos de depressão ou ansiedade, frequentemente subdiagnosticados. Qual fator institucional agrava essa subdetecção?",
      options: [
        "A aplicação obrigatória de escalas de saúde mental semanalmente em todas as clínicas esportivas.",
        "A normalização do sofrimento como 'frescura' e o afastamento físico do atleta da rotina visível do clube.",
        "O excesso de psicólogos integrados diretamente às salas de fisioterapia de clubes profissionais.",
        "A facilidade espontânea com que atletas de alto rendimento relatam vulnerabilidade emocional ao técnico."
      ],
      correctIndex: 1,
      explanation: "Quando o atleta passa meses na 'sala médica' isolado do convívio diário e inserido numa cultura que valoriza estoicismo e silêncio diante da dor, sintomas depressivos (anedonia, desesperança, insônia, uso de álcool) passam despercebidos — justificando rastreio psicológico de rotina na reabilitação (Appaneal et al., 2009)."
    },
    {
      id: "esp-problema-lesoes-e21",
      difficulty: "medio",
      question: "O que propõe a técnica de 'fechamento simbólico' (ritos de passagem ou celebração de encerramento) na preparação psicológica para a aposentadoria esportiva?",
      options: [
        "Reconhecer e honrar a trajetória vivida no esporte, facilitando o luto saudável e a abertura para novos projetos.",
        "Apagar fotos, troféus e contatos do período atlético para esquecer totalmente a vida anterior.",
        "Prolongar artificialmente contratos de jogo mesmo quando o atleta já não deseja competir.",
        "Substituir o planejamento financeiro e vocacional por uma única cerimônia pública de despedida."
      ],
      correctIndex: 0,
      explanation: "Rituais conscientes de encerramento (sejam jogos de despedida, cartas de agradecimento, relatos biográficos ou projetos de mentoria) ajudam a dar contorno simbólico ao fim de um ciclo vital, integrando o passado esportivo à história pessoal em vez de deixá-lo como ferida aberta (Rubio; Stambulova)."
    },
    {
      id: "esp-problema-lesoes-e22",
      difficulty: "medio",
      question: "Em um programa preventivo baseado em Williams e Andersen (como o ensaio controlado de Johnson, Ekengren & Andersen, 2005 com jogadores de futebol com alto perfil de risco psicossocial), qual resultado empírico reforçou o papel do psicólogo na prevenção primária de lesões?",
      options: [
        "O grupo que recebeu treinamento mental teve exatamente o dobro de lesões por distração em campo.",
        "Apenas atletas que já tinham histórico de três cirurgias responderam às sessões de relaxamento.",
        "As intervenções psicológicas melhoraram o humor, mas não exerceram nenhum impacto sobre taxas de lesão.",
        "Atletas em risco submetidos a manejo de estresse, relaxamento e foco sofreram significativamente menos lesões."
      ],
      correctIndex: 3,
      explanation: "No estudo randomizado de Johnson, Ekengren e Andersen (2005) e em meta-análises posteriores (Ivarsson et al., 2017), atletas de alto risco psicossocial que receberam intervenções de manejo de estresse, relaxamento somático, atenção e coping apresentaram redução estatisticamente significativa na incidência de lesões ao longo da temporada."
    },
    {
      id: "esp-problema-lesoes-e23",
      difficulty: "dificil",
      question: "Um velocista de 22 anos rompe o tendão de Aquiles dois meses antes das seletivas olímpicas. Na 4ª semana de pós-operatório, o fisioterapeuta descobre que ele está fazendo saltos pliométricos escondido em casa para 'cortar o prazo pela metade', dizendo ao psicólogo: 'Se eu não for olímpico agora, não sou ninguém'. À luz de Brewer e Wiese-Bjornstal, qual diagnóstico e manejo são prioritários?",
      options: [
        "Elogiar a força de vontade excepcional do atleta e acelerar o protocolo de carga na fisioterapia.",
        "Diagnosticar subadesão por desmotivação e aplicar metas ainda mais agressivas de retorno precoce.",
        "Identificar superadesão impulsionada por identidade atlética exclusiva e avaliação catastrófica; pactuar metas seguras e ampliar identidade.",
        "Suspender o atendimento psicológico e encaminhar o caso apenas para advertência disciplinar da federação."
      ],
      correctIndex: 2,
      explanation: "A fala 'se não for olímpico, não sou ninguém' escancara identidade atlética exclusiva (Brewer) e avaliação cognitiva de ameaça existencial (Wiese-Bjornstal), precipitando superadesão perigosa com altíssimo risco de rerruptura. O manejo envolve acolher o luto pela seletiva, psicoeducação sobre biologia da cicatrização com o fisioterapeuta, metas de processo seguras e ampliação do senso de valor pessoal."
    },
    {
      id: "esp-problema-lesoes-e24",
      difficulty: "dificil",
      question: "Uma jogadora de futebol profissional recebe alta ortopédica 8 meses após cirurgia de LCA com simetria muscular acima de 95%, mas pontua muito baixo na escala ACL-RSI e muito alto na Escala Tampa de Cinesiofobia (TSK). Nos coletivos, protege excessivamente o joelho operado e aterrissa sobrecarregando a perna esquerda. Qual plano integrado previne nova lesão?",
      options: [
        "Liberá-la diretamente para 90 minutos em clássico eliminatório, pois a força muscular já atingiu 95%.",
        "Adiar retorno pleno, aplicar exposição graduada a gestos temidos, imagética PETTLEP de confiança, reestruturação de crenças e reavaliar ACL-RSI.",
        "Prescrever repouso absoluto em cama por mais três meses sem contato com bola nem fisioterapia.",
        "Aplicar apenas relaxamento autógeno passivo na maca sem qualquer exposição progressiva em campo."
      ],
      correctIndex: 1,
      explanation: "Mesmo com critérios biomecânicos preenchidos, escore baixo no ACL-RSI e alta cinesiofobia são preditores independentes de falha no retorno ao nível prévio e de nova lesão (Ardern et al., 2014). O protocolo exige equipe integrada: hierarquia de exposição progressiva em campo (do controlado ao contato imprevisto), PETTLEP focado em estabilidade e reestruturação cognitiva da ameaça."
    },
    {
      id: "esp-problema-lesoes-e25",
      difficulty: "dificil",
      question: "Um clube de basquete registra um surto de lesões musculares sem contato em novembro, justo quando salários atrasam há dois meses, o treinador ameaça dispensas diárias e há jogos decisivos a cada 48 horas. Aplicando o Modelo de Estresse e Lesão de Williams e Andersen (1998) na reunião multidisciplinar, qual intervenção sistêmica o psicólogo deve defender?",
      options: [
        "Focar exclusivamente na troca de tênis dos atletas, pois fatores salariais não geram tensão muscular.",
        "Aumentar o volume de cobrança disciplinar nos treinos para elevar a atenção defensiva do elenco.",
        "Aplicar testes de personalidade para dispensar os jogadores que se lesionaram no período crítico.",
        "Sinalizar o impacto dos estressores organizacionais na resposta de estresse/tensão/atenção e articular ajuste de carga, clima e manejo de estresse."
      ],
      correctIndex: 3,
      explanation: "No modelo de Williams e Andersen, estressores crônicos extradesportivos e organizacionais (insegurança salarial, ameaça de corte, clima hostil) somam-se à sobrecarga física, elevando tônus muscular basal, fadiga neural e estreitamento atencional — aumentando drasticamente lesões sem contato. A atuação eficaz exige intervenção tanto no manejo de estresse individual quanto na esfera organizacional/técnica."
    },
    {
      id: "esp-problema-lesoes-e26",
      difficulty: "dificil",
      question: "Um ginasta olímpico de 26 anos decide encerrar a carreira após os Jogos, mas nos seis meses seguintes relata perda completa de rotina, ganho de peso involuntário, angústia ao assistir competições na TV e sensação de que 'ninguém precisa mais de mim'. Segundo os modelos de Taylor & Ogilvie e Natalia Stambulova, por que até uma aposentadoria VOLUNTÁRIA pode evoluir para crise se mal preparada?",
      options: [
        "Porque voluntariedade ajuda, mas sem plano pós-carreira, diversificação identitária e rede de suporte as demandas ainda superam recursos.",
        "Porque aposentadorias voluntárias sempre produzem mais sofrimento psicológico do que cortes forçados por lesão.",
        "Porque o modelo de Stambulova prevê que nenhum atleta consegue se adaptar à vida fora do esporte de elite.",
        "Porque a crise resulta exclusivamente da interrupção brusca de vitaminas usadas durante o ciclo olímpico."
      ],
      correctIndex: 0,
      explanation: "Embora a aposentadoria voluntária ofereça maior controle inicial, Taylor & Ogilvie e Stambulova demonstram que a qualidade da adaptação depende do balanço entre demandas e recursos. Mesmo saindo por escolha própria, a ausência de planejamento vocacional prévio, identidade fechada (foreclosure) e perda abrupta de estrutura social podem precipitar uma transição em crise."
    },
    {
      id: "esp-problema-lesoes-e27",
      difficulty: "dificil",
      question: "Um atleta em reabilitação pós-cirúrgica de ombro apresenta forte catastrofização da dor ('cada pontada significa que rompeu tudo de novo'), entra em pânico durante exercícios fisioterapêuticos seguros e falta a três sessões seguidas. Qual articulação entre fisioterapeuta e psicólogo rompe esse ciclo segundo o modelo de Wiese-Bjornstal?",
      options: [
        "Instruir o atleta a ignorar toda e qualquer dor durante a sessão, mesmo dor aguda articular intensa.",
        "Ocultar do atleta a evolução do exame de imagem para que ele não faça perguntas sobre o ombro.",
        "Psicoeducação conjunta diferenciando 'dor de reconstrução segura' de 'dor de alerta', reestruturação cognitiva, respiração e metas graduais.",
        "Interromper definitivamente a fisioterapia até que não exista nenhuma sensação física no ombro operado."
      ],
      correctIndex: 2,
      explanation: "A catastrofização confunde qualquer desconforto esperado da mobilização tecidual com sinal de catástrofe estrutural, disparando evitação (subadesão). A parceria estreita psicólogo-fisioterapeuta clarifica critérios objetivos de dor segura vs. dor de alerta (modificando a avaliação cognitiva em Wiese-Bjornstal), aplica regulação respiratória e restabelece experiências graduais de domínio."
    },
    {
      id: "esp-problema-lesoes-e28",
      difficulty: "dificil",
      question: "Um corredor de fundo sofre fratura por estresse pela terceira vez em dois anos. Na entrevista psicológica, revela: 'Quando começo a sentir dor na canela, aumento o treino para provar que sou forte; só paro quando não consigo andar'. Qual leitura psicossocial integra a 'cultura da dor no esporte' (Hughes & Coakley) ao trabalho clínico?",
      options: [
        "Reforçar a postura estoica do corredor, pois superar dores crescentes é pré-requisito para recordes.",
        "Problematizar a superconformidade à ética esportiva ('no pain, no gain'), trabalhar crenças de valor e auto-observação protetiva.",
        "Concluir que o atleta sofre apenas de insensibilidade congênita à dor sem relação com cultura esportiva.",
        "Prescrever visualização de resistência à dor para que ele suporte correr ainda mais dias com fratura."
      ],
      correctIndex: 1,
      explanation: "Hughes e Coakley (1991) descreveram a 'desviança positiva' / superconformidade à ética esportiva: atletas internalizam normas de sacrifício extremo, aceitação acrítica da dor e negação de limites corporais para provar pertencimento. O psicólogo ajuda o atleta a desconstruir essas crenças disfuncionais e adotar autorregulação inteligente a favor da longevidade."
    },
    {
      id: "esp-problema-lesoes-e29",
      difficulty: "dificil",
      question: "No planejamento de uma política institucional de 'preparação para a pós-carreira' em uma confederação olímpica brasileira, alinhada ao Modelo Holístico de Paul Wylleman e às recomendações do COI, em qual momento e com qual formato o programa deve iniciar?",
      options: [
        "Desde as categorias de base e início da carreira sênior, integrando dupla carreira, orientação vocacional e educação financeira contínua.",
        "Apenas no mês seguinte à confirmação oficial da aposentadoria, para não distrair o atleta enquanto compete.",
        "Exclusivamente para atletas acima de 35 anos que já manifestaram sintomas depressivos moderados.",
        "Somente por meio de uma palestra informativa única sobre previdência na cerimônia de encerramento."
      ],
      correctIndex: 0,
      explanation: "Programas baseados em evidências (como o IOC Athlete365 Career+ e o framework de Wylleman & Stambulova) adotam prevenção proativa ao longo de toda a carreira: estimular dupla carreira desde cedo, mapear competências transferíveis, construir rede social extraesportiva e planejar transições anos antes do término reduz drasticamente crises pós-carreira."
    },
    {
      id: "esp-problema-lesoes-e30",
      difficulty: "dificil",
      question: "Uma jogadora de vôlei lesionada gravemente relata na sexta semana de fisioterapia: 'Parece que deixei de existir para o técnico; ele não me pergunta nada desde a cirurgia e as meninas já têm outra titular no meu lugar'. Como o psicólogo atua no eixo situacional do Modelo de Wiese-Bjornstal?",
      options: [
        "Orientar a atleta a romper laços com o clube imediatamente porque treinadores não devem falar com lesionadas.",
        "Dizer à jogadora que esse distanciamento é normal e que ela deve lidar com tudo sozinha em silêncio.",
        "Sensibilizar técnico e lideranças sobre manutenção de vínculo e papéis adaptados de pertencimento enquanto acolhe o luto da atleta.",
        "Solicitar ao técnico que prometa verbalmente a vaga de titular absoluta assim que ela tirar as muletas."
      ],
      correctIndex: 2,
      explanation: "No modelo de Wiese-Bjornstal, o suporte do técnico e o sentimento de pertencimento grupal são determinantes situacionais poderosos da resposta emocional e da adesão. Sem promessas irreais sobre titularidade, o psicólogo orienta a comissão a manter contato genuíno e integrar a atleta em papéis significativos (análise de vídeo, mentoria, preleções), combatendo a 'morte social' no vestiário."
    },
    {
      id: "esp-problema-lesoes-e31",
      difficulty: "dificil",
      question: "Durante a reabilitação de 9 meses de um lutador de judô após cirurgia de ombro, o psicólogo estrutura um programa periodizado de imagética. Qual sequência lógica de tipos de visualização acompanha corretamente as fases biológica e psicológica da recuperação?",
      options: [
        "1) Visualizar competição intensa já no dia seguinte à cirurgia, 2) Evitar qualquer visualização na volta aos treinos.",
        "1) Imagética de manejo da dor/cura no pós-operatório, 2) Imagética técnica/cinestésica na fisioterapia, 3) PETTLEP de confiança e combate no retorno.",
        "1) Imagética exclusivamente externa de lutas perdidas, 2) Relaxamento passivo contínuo até o retorno ao tatame.",
        "1) Suspender imagética durante a imobilização por ineficácia, 2) Aplicar cura tecidual apenas após a alta definitiva."
      ],
      correctIndex: 1,
      explanation: "A imagética na reabilitação (Driediger, Hall & Callow, 2006; Weinberg & Gould) deve acompanhar cada fase: inicialmente foco em relaxamento, manejo da dor e cura tecidual (healing imagery); na fase intermediária, manutenção de mapas motores e adesão aos exercícios; e na fase de transição ao retorno, visualização PETTLEP realista de situações de combate e confiança corporal (MG-M)."
    },
    {
      id: "esp-problema-lesoes-e32",
      difficulty: "dificil",
      question: "Um ex-atleta de futebol dispensado aos 23 anos após duas lesões no joelho chega ao consultório clínico relatando insônia, isolamento e vergonha de encontrar antigos colegas ('fracassei no sonho de todo mundo'). Qual síntese clínica orienta uma intervenção sensível às especificidades da aposentadoria precoce forçada?",
      options: [
        "Pressioná-lo logo na primeira sessão a escolher imediatamente uma nova faculdade sem falar do passado esportivo.",
        "Validar a ideia de que sua trajetória inteira foi desperdiçada já que não chegou à seleção principal.",
        "Recomendar apenas que volte a treinar intensamente sem liberação médica para tentar mais um clube.",
        "Acolher o luto e a vergonha da interrupção abrupta, reconstruir narrativa biográfica, mapear competências transferíveis e co-construir novo projeto identitário."
      ],
      correctIndex: 3,
      explanation: "A dispensa precoce forçada por lesão (transição não normativa — Stambulova; Taylor & Ogilvie) combina luto real, vergonha social e crise de identidade fechada. A intervenção respeita o tempo de elaboração emocional sem invalidar o passado esportivo, ajuda o sujeito a ressignificar sua história (Rubio) e traduz recursos internos em novos horizontes vocacionais e relacionais."
    }
  ]);

  // =========================================================================
  // 7. EQUIPES, LIDERANCA & TIMES DE E-SPORTS (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-problema-equipes", [
    {
      id: "esp-problema-equipes-e01",
      difficulty: "facil",
      question: "De acordo com o Modelo de Produtividade de Grupo de Ivan Steiner (1972), amplamente citado na Psicologia do Esporte para explicar por que elencos cheios de estrelas nem sempre vencem, a produtividade real de uma equipe equivale a:",
      options: [
        "Produtividade potencial menos as perdas de processo (perdas de motivação e de coordenação).",
        "Soma simples do talento físico individual multiplicada pelo número total de reservas.",
        "Produtividade potencial acrescida automaticamente pela presença de uma torcida barulhenta.",
        "Nível de amizade fora de quadra dividido pela média de idade cronológica dos titulares."
      ],
      correctIndex: 0,
      explanation: "A equação clássica de Ivan Steiner (Produtividade Real = Produtividade Potencial − Perdas por Processos Defeituosos) esclarece por que times talentosos falham: falhas de coordenação (timing, comunicação, papéis confusos) e perdas motivacionais (vadiagem social) drenam o potencial coletivo (Weinberg & Gould, 2017)."
    },
    {
      id: "esp-problema-equipes-e02",
      difficulty: "facil",
      question: "Na Escala de Liderança para o Esporte (LSS — Leadership Scale for Sports), derivada do Modelo Multidimensional de Packianathan Chelladurai, quais são as cinco dimensões clássicas do comportamento do treinador?",
      options: [
        "Rigidez tática, punição física, distanciamento emocional, carisma midiático e improvisação.",
        "Força física, velocidade verbal, popularidade social, tempo de carreira e salário anual.",
        "Treino-instrução, comportamento democrático, comportamento autocrático, suporte social e feedback positivo.",
        "Coesão de tarefa, coesão social, ansiedade cognitiva, autoconfiança e experiência autotélica."
      ],
      correctIndex: 2,
      explanation: "Chelladurai e Saleh (1980) validaram a LSS avaliando cinco estilos comportamentais do treinador: treino e instrução (foco técnico/tático), decisão democrática, decisão autocrática, suporte social (cuidado interpessoal) e reforço/feedback positivo — permitindo comparar preferências dos atletas com a percepção do comportamento real."
    },
    {
      id: "esp-problema-equipes-e03",
      difficulty: "facil",
      question: "No estudo do clima motivacional em equipes esportivas (Carole Ames; Joan Duda), o que caracteriza um 'clima motivacional orientado para a tarefa' (maestria) criado pelo treinador?",
      options: [
        "Punir erros publicamente e dar atenção quase exclusiva aos atletas mais talentosos da equipe.",
        "Estimular rivalidade hostil interna entre colegas pela comparação constante de resultados.",
        "Avaliar o valor pessoal do jogador exclusivamente pela posição final no placar do torneio.",
        "Valorizar esforço, progresso pessoal, cooperação, papel importante de cada membro e erro como aprendizagem."
      ],
      correctIndex: 3,
      explanation: "No clima voltado à tarefa/maestria (Ames, 1992; Duda, 2013), o treinador reforça aperfeiçoamento individual, dedicação, colaboração e aprendizagem a partir dos erros — promovendo motivação intrínseca, menor ansiedade, maior coesão e menor abandono esportivo."
    },
    {
      id: "esp-problema-equipes-e04",
      difficulty: "facil",
      question: "Na psicologia de grupos aplicada ao esporte (Mark Eys e colaboradores), o que significa 'ambiguidade de papel' (role ambiguity) em uma equipe?",
      options: [
        "Discordar respeitosamente de uma variação tática durante a revisão de vídeo da semana.",
        "Falta de clareza sobre o escopo das responsabilidades, comportamentos esperados e critérios de avaliação.",
        "Ter funções claramente descritas pelo treinador, mas preferir atuar em outra posição.",
        "Alternar entre funções ofensivas e defensivas de acordo com um sistema tático bem combinado."
      ],
      correctIndex: 1,
      explanation: "Mark Eys e colaboradores distinguem ambiguidade de papel (falta de informação clara sobre o que se espera do atleta, como ele será avaliado e quais as consequências de suas ações) de conflito de papel (receber demandas incompatíveis) e aceitação de papel (concordar em cumprir sua função)."
    },
    {
      id: "esp-problema-equipes-e05",
      difficulty: "facil",
      question: "Na gestão de conflitos em equipes esportivas e times de e-Sports (Karen Jehn, 1995), qual diferença fundamental separa o 'conflito de tarefa' do 'conflito relacional'?",
      options: [
        "O de tarefa envolve divergência construtiva sobre ideias/táticas; o relacional envolve atrito pessoal e hostilidade.",
        "O de tarefa destrói sempre o grupo imediatamente; o relacional eleva a confiança mútua no vestiário.",
        "O conflito de tarefa ocorre apenas fora de quadra; o conflito relacional ocorre somente no aquecimento.",
        "Não existe diferença entre ambos, pois toda divergência tática indica falha grave de liderança."
      ],
      correctIndex: 0,
      explanation: "Enquanto o conflito relacional (ataques pessoais, ressentimento, sarcasmo, disputas de ego) degrada consistentemente a coesão e o desempenho, níveis moderados de conflito de tarefa — debatidos com segurança psicológica e foco em soluções — enriquecem decisões estratégicas e inovação tática."
    },
    {
      id: "esp-problema-equipes-e06",
      difficulty: "facil",
      question: "No modelo conceitual de coesão de grupo de Albert Carron (1982), quais são as quatro grandes categorias de fatores antecedentes que influenciam o desenvolvimento da coesão em uma equipe?",
      options: [
        "Fatores genéticos, climáticos, midiáticos e puramente financeiros.",
        "Fatores exclusivamente individuais de personalidade, idade, estatura e peso.",
        "Apenas vitórias recentes, qualidade do uniforme, tamanho da torcida e arbitragem.",
        "Fatores ambientais, fatores pessoais, fatores de liderança e fatores da própria equipe."
      ],
      correctIndex: 3,
      explanation: "Albert Carron (1982) organizou os antecedentes da coesão em quatro pilares interdependentes: fatores ambientais (tamanho do grupo, proximidade, contrato), pessoais (motivação, satisfação), de liderança (estilo do técnico e lideranças internas) e de equipe (normas, estabilidade do elenco, clareza de papéis e experiências compartilhadas)."
    },
    {
      id: "esp-problema-equipes-e07",
      difficulty: "facil",
      question: "Na literatura sobre categorias de base ('triângulo atlético': pais, treinadores e jovens atletas — Smoll, Cumming & Smith), qual momento cotidiano é apontado pelas crianças como uma das maiores fontes de estresse parental no esporte?",
      options: [
        "O apoio silencioso e sorridente dos pais durante a entrada das equipes na quadra.",
        "A preparação prévia do lanche e da garrafa de água antes de sair para o treino.",
        "O trajeto de volta para casa ('the ride home') quando os pais criticam e cobram erros da partida recém-encerrada.",
        "O momento em que os pais conversam cordialmente com o treinador no início da temporada."
      ],
      correctIndex: 2,
      explanation: "Pesquisas com jovens atletas (Knight, Boden & Holt) revelam que o 'trajeto de volta no carro' imediatamente após a competição é frequentemente temido quando os pais transformam a conversa em um interrogatório crítico sobre erros técnicos — quando o jovem mais precisa de acolhimento afetivo e tempo para processar o jogo."
    },
    {
      id: "esp-problema-equipes-e08",
      difficulty: "facil",
      question: "Qual conceito organizacional, formulado por Amy Edmondson (1999) e amplamente adotado na Psicologia do Esporte contemporânea, descreve a crença compartilhada de que o time é seguro para admitir erros, tirar dúvidas e expressar ideias sem medo de humilhação ou retaliação?",
      options: [
        "Vadiagem social coletiva (social loafing).",
        "Segurança psicológica.",
        "Clima motivacional voltado ao ego.",
        "Ambiguidade funcional de papéis."
      ],
      correctIndex: 1,
      explanation: "A segurança psicológica (Edmondson, 1999) não significa ausência de cobrança ou falta de rigor: em equipes esportivas de alta performance, ela permite que atletas reconheçam falhas rapidamente, debatam táticas com franqueza e peçam ajuda sem receio de exposição punitiva."
    },
    {
      id: "esp-problema-equipes-e09",
      difficulty: "facil",
      question: "No desenvolvimento de normas de equipe (padrões compartilhados de comportamento aceitável), o que costuma ocorrer com o desempenho coletivo quando uma equipe altamente coesa adota uma norma informal de BAIXO esforço nos treinos?",
      options: [
        "A alta coesão compensa automaticamente a norma de baixo esforço e eleva a produtividade.",
        "Os atletas recém-chegados ignoram a norma do grupo e aumentam a intensidade sem atritos.",
        "Normas informais de esforço não exercem influência real sobre o rendimento competitivo.",
        "A alta coesão fortalece a conformidade à norma baixa, puxando o desempenho coletivo para baixo."
      ],
      correctIndex: 3,
      explanation: "Coesão amplifica o poder das normas do grupo — para o bem ou para o mal (Carron; Weinberg & Gould). Equipes altamente coesas com normas positivas de excelência e respeito atingem altos patamares; se prevalecem normas negativas (complacência, atraso, desrespeito), a própria coesão pressiona os demais membros a se conformarem ao baixo padrão."
    },
    {
      id: "esp-problema-equipes-e10",
      difficulty: "facil",
      question: "Na pesquisa sobre liderança de pares no esporte (athlete leadership — Loughead, Hardy & Eys, 2006), além do capitão formal nomeado pelo técnico, por que os 'líderes informais' do elenco são estratégicos para o psicólogo do esporte?",
      options: [
        "Porque exercem influência cotidiana legítima sobre normas, clima emocional e coesão dentro do vestiário.",
        "Porque substituem a autoridade tática da comissão técnica durante as substituições oficiais.",
        "Porque lideranças informais surgem apenas em equipes que apresentam conflitos disciplinares graves.",
        "Porque eliminam a necessidade de existir um treinador qualificado comandando o planejamento anual."
      ],
      correctIndex: 0,
      explanation: "Loughead e colaboradores mostraram que a liderança esportiva efetiva é distribuída entre líderes formais e informais que desempenham quatro funções (tarefa, motivacional, social e externa). Mapear e desenvolver lideranças autênticas dentro do elenco multiplica o alcance das intervenções psicológicas."
    },
    {
      id: "esp-problema-equipes-e11",
      difficulty: "facil",
      question: "Qual é o objetivo central de um protocolo de 'regras de convivência pactuadas' no início de um bootcamp intensivo de duas semanas de uma equipe de e-Sports antes de um torneio internacional?",
      options: [
        "Proibir qualquer conversa social entre os jogadores fora do horário de treino nas cabines.",
        "Aumentar a carga de trabalho para 16 horas diárias sem intervalos para alimentação ou sono.",
        "Alinhar previamente horários, silêncio para sono, uso de espaços comuns e canais de resolução de atritos.",
        "Substituir a preparação estratégica do treinador por dinâmicas lúdicas sem vínculo com o campeonato."
      ],
      correctIndex: 2,
      explanation: "Em bootcamps e gaming houses, pequenos desgastes domésticos (barulho de madrugada, desorganização, falta de privacidade, tom de voz cansado) contaminam rapidamente o desempenho in-game. Pactuar normas claras e participativas de convivência previne que atritos cotidianos escalem para conflitos relacionais."
    },
    {
      id: "esp-problema-equipes-e12",
      difficulty: "medio",
      question: "Para operacionalizar um clima motivacional orientado para a tarefa/maestria em equipes esportivas, Carole Ames (1992) propôs o acrônimo estrutural TARGET. O que representam essas seis dimensões pedagógicas?",
      options: [
        "Talento, Agressividade, Ranking, Ganho, Ego e Troféu.",
        "Tarefa, Autoridade, Reconhecimento, Agrupamento (Grouping), Avaliação e Tempo.",
        "Treino, Ansiedade, Reação, Gestão, Emoção e Tática.",
        "Tensão, Alerta, Rotina, Garra, Esforço e Torcida."
      ],
      correctIndex: 1,
      explanation: "A estrutura TARGET (Task, Authority, Recognition, Grouping, Evaluation, Time) orienta treinadores na criação concreta de um clima de maestria: tarefas variadas/desafiadoras, autonomia compartilhada (Autoridade), reconhecimento privado do esforço, agrupamentos cooperativos, avaliação baseada em progresso pessoal e tempo flexível para aprendizagem."
    },
    {
      id: "esp-problema-equipes-e13",
      difficulty: "medio",
      question: "Ao contrastar o Efeito Ringelmann (perda motivacional em grupo) com o 'Efeito Köhler' estudado na psicologia de grupos aplicada ao exercício e esporte, o que caracteriza o Efeito Köhler?",
      options: [
        "Redução imediata do empenho do atleta mais forte quando atua junto a colegas menos experientes.",
        "Queda da comunicação verbal sempre que o treinador aplica feedback corretivo diante do elenco.",
        "Perda de coordenação espacial causada exclusivamente pelo aumento do tamanho da quadra oficial.",
        "Ganho motivacional no qual o membro menos capaz eleva seu esforço ao atuar em tarefa conjunta com pares mais fortes."
      ],
      correctIndex: 3,
      explanation: "O Efeito Köhler (Kerr et al., 2007) demonstra que o trabalho em grupo também pode produzir ganhos motivacionais: em tarefas conjuntivas (em que o resultado do time depende de todos) com parceiros moderadamente mais capazes, o atleta menos forte esforça-se mais por comparação social ascendente e desejo de não ser o 'elo fraco' (indispensabilidade)."
    },
    {
      id: "esp-problema-equipes-e14",
      difficulty: "medio",
      question: "Na distinção proposta por Carron e Spink (1993) sobre programas de construção de equipe (team building) no esporte, o que diferencia a abordagem 'indireta' da abordagem 'direta'?",
      options: [
        "Na indireta, o psicólogo capacita o treinador para conduzir as ações no cotidiano; na direta, o psicólogo intervém diretamente com o elenco.",
        "Na direta, o psicólogo nunca se encontra com os atletas; na indireta, afasta completamente o treinador.",
        "A abordagem indireta funciona apenas em modalidades individuais; a direta restringe-se a e-Sports.",
        "A abordagem direta consiste exclusivamente em viagens recreativas sem metas vinculadas à tarefa."
      ],
      correctIndex: 0,
      explanation: "Carron e Spink (1993) demonstraram que o team building indireto (o psicólogo forma e apoia o técnico para incorporar clareza de papéis, metas coletivas e identidade de grupo na rotina diária de treinos) potencializa a sustentabilidade cultural, complementando intervenções diretas conduzidas pelo psicólogo com os atletas."
    },
    {
      id: "esp-problema-equipes-e15",
      difficulty: "medio",
      question: "Segundo o modelo de Liderança Empoderadora vs. Desempoderadora de Joan Duda (Empowering vs. Disempowering Coaching, 2013), integrando a Teoria das Metas de Realização e a Teoria da Autodeterminação, qual perfil de treinador promove simultaneamente alto rendimento sustentável e saúde mental?",
      options: [
        "Treinador exclusivamente controlador que cria clima de ego e vincula respeito a vitórias imediatas.",
        "Treinador permissivo que evita oferecer estrutura técnica, feedback ou padrões claros de desempenho.",
        "Treinador que combina clima voltado à tarefa, suporte à autonomia e suporte social genuíno (empoderador).",
        "Treinador que isola emocionalmente os atletas para evitar qualquer vínculo afetivo na equipe."
      ],
      correctIndex: 2,
      explanation: "Joan Duda (2013) integrou Nicholls/Ames e Deci & Ryan propondo o clima empoderador (orientado à tarefa + apoio à autonomia + suporte social) versus o desempoderador (orientado ao ego + estilo controlador). O clima empoderador satisfaz autonomia, competência e pertencimento, elevando engajamento e protegendo contra burnout."
    },
    {
      id: "esp-problema-equipes-e16",
      difficulty: "medio",
      question: "No estudo da liderança esportiva contemporânea baseada na Teoria da Identidade Social (Haslam, Reicher & Platow; Fransen et al., 2015), o que torna um atleta-líder (capitão ou IGL) genuinamente influente sobre o grupo?",
      options: [
        "Impor distância hierárquica rígida enfatizando exclusivamente seus títulos individuais anteriores.",
        "Criar e representar um senso compartilhado de 'nós' (prototipicalidade e empreendedorismo identitário).",
        "Priorizar interesses pessoais de visibilidade midiática acima das necessidades coletivas do elenco.",
        "Evitar qualquer posicionamento em momentos de crise para preservar sua popularidade com subgrupos."
      ],
      correctIndex: 1,
      explanation: "Katrien Fransen e colaboradores comprovaram em equipes esportivas que líderes mais eficazes fortalecem a identidade social compartilhada ('nós' acima do 'eu'): são percebidos como representantes autênticos dos valores do time, defendem o interesse coletivo e traduzem a identidade do grupo em ações concretas sob pressão."
    },
    {
      id: "esp-problema-equipes-e17",
      difficulty: "medio",
      question: "Ao comparar modalidades esportivas altamente interativas (ex.: basquete, futebol, vôlei, MOBA) com modalidades predominantemente coativas (ex.: ginástica por equipes, natação, tiro por equipes), como se comporta a relação entre coesão de tarefa e desempenho segundo a meta-análise de Carron et al. (2002)?",
      options: [
        "A relação positiva existe em ambos os tipos de esporte, não sendo exclusiva das modalidades interativas.",
        "Em esportes coativos, a coesão de tarefa correlaciona-se negativamente com o desempenho dos atletas.",
        "A coesão só influencia resultados em esportes coativos, sendo irrelevante em esportes interativos.",
        "Apenas em esportes femininos existe correlação positiva entre coesão de tarefa e sucesso competitivo."
      ],
      correctIndex: 0,
      explanation: "Contrariando o senso comum antigo de que coesão só importava em esportes interativos, a meta-análise clássica de Carron, Colman, Wheeler e Stevens (2002) revelou relação positiva significativa entre coesão e sucesso tanto em esportes interativos quanto em esportes coativos (nos quais treinar junto, apoiar metas e compartilhar padrões eleva o rendimento)."
    },
    {
      id: "esp-problema-equipes-e18",
      difficulty: "medio",
      question: "Qual distinção teórica separa a 'liderança transformacional' da 'liderança transacional' (Bass; aplicada ao esporte por Arthur et al., 2011) na condução de técnicos e capitães?",
      options: [
        "A transformacional baseia-se apenas em multas e bônus financeiros; a transacional dispensa metas.",
        "A transacional inspira propósito coletivo elevado; a transformacional restringe-se a punir erros.",
        "A liderança transformacional rejeita qualquer feedback corretivo ou padrão de responsabilidade.",
        "A transacional foca trocas contingentes (recompensa/correção); a transformacional inspira visão, exemplo e crescimento."
      ],
      correctIndex: 3,
      explanation: "Enquanto a liderança transacional opera por trocas claras (cumprimento de tarefas por recompensas/correções), a liderança transformacional acrescenta inspiração por visão compartilhada, modelo ético, estimulação intelectual e consideração individualizada — elevando coesão de tarefa, esforço extra e resiliência coletiva."
    },
    {
      id: "esp-problema-equipes-e19",
      difficulty: "medio",
      question: "Em um time profissional de e-Sports com elenco multinacional (ex.: três jogadores brasileiros e dois coreanos ou europeus convivendo em bootcamp), qual desafio psicossocial específico além do idioma precisa ser mediado pelo psicólogo?",
      options: [
        "Diferenças na velocidade de conexão elétrica dos equipamentos utilizados por cada nacionalidade.",
        "Incompatibilidade biológica entre reflexos motores de atletas nascidos em hemisférios diferentes.",
        "Estilos culturais distintos de comunicação direta vs. indireta, relação com autoridade e expressão de conflito.",
        "Ausência de qualquer objetivo competitivo em comum entre jogadores oriundos de regiões distintas."
      ],
      correctIndex: 2,
      explanation: "Em elencos interculturais de e-Sports (e esportes tradicionais), conflitos aparentemente 'de personalidade' decorrem frequentemente de códigos culturais diversos (ex.: culturas de comunicação direta/explícita vs. indireta/polida, distância de poder frente ao treinador e formas de expressar frustração). Mediação intercultural explícita previne mal-entendidos crônicos."
    },
    {
      id: "esp-problema-equipes-e20",
      difficulty: "medio",
      question: "Na literatura sobre papéis em equipes esportivas (Beauchamp, Bray, Eys & Carron, 2002), qual das quatro dimensões da clareza de papel costuma apresentar impacto mais direto sobre a autoeficácia de papel e a satisfação do atleta?",
      options: [
        "Compreender claramente o escopo de responsabilidades e os comportamentos concretos necessários para cumpri-lo.",
        "Desconhecer os critérios pelos quais o treinador avaliará seu desempenho na partida.",
        "Receber instruções contraditórias simultâneas do treinador principal e do auxiliar técnico.",
        "Impor informalmente sua própria função sem validar o alinhamento com os colegas de setor."
      ],
      correctIndex: 0,
      explanation: "Pesquisas com o Role Ambiguity Scale (Beauchamp et al., 2002) demonstram que clareza sobre o escopo de responsabilidades e os comportamentos esperados eleva a eficácia de papel (crença de conseguir executar bem a função), reduz ansiedade competitiva e aumenta a satisfação coletiva."
    },
    {
      id: "esp-problema-equipes-e21",
      difficulty: "medio",
      question: "No modelo de estilos parentais no esporte juvenil (baseado em Diana Baumrind e adaptado por Holt et al., 2009), qual estilo parental associa-se ao maior prazer esportivo, autonomia e permanência saudável do adolescente na modalidade?",
      options: [
        "Estilo autoritário (altíssima exigência punitiva e baixa responsividade afetiva).",
        "Estilo autoritativo/democrático (alto apoio afetivo, comunicação aberta e estrutura/limites claros).",
        "Estilo negligente/desengajado (baixa exigência e ausência de interesse emocional pela prática).",
        "Estilo hipercontrolador invasivo que substitui decisões técnicas do treinador durante os jogos."
      ],
      correctIndex: 1,
      explanation: "No esporte formativo, o estilo parental autoritativo (alto acolhimento afetivo + limites saudáveis + incentivo à autonomia, sem invasão técnica) promove motivação autodeterminada, autoestima estável e prazer duradouro — ao contrário dos estilos autoritário controlador ou negligente (Harwood & Knight, 2015)."
    },
    {
      id: "esp-problema-equipes-e22",
      difficulty: "medio",
      question: "Por que a 'eficácia coletiva' (collective efficacy — crença compartilhada pela equipe em sua capacidade conjunta de organizar e executar ações necessárias ao sucesso, segundo Albert Bandura) prediz desempenho sob adversidade melhor do que a simples média da autoconfiança individual?",
      options: [
        "Porque dispensa a competência técnica individual desde que todos os atletas pensem positivo.",
        "Porque elimina automaticamente qualquer conflito interpessoal dentro do vestiário do clube.",
        "Porque impede que a equipe reconheça pontos fortes dos adversários durante a preparação tática.",
        "Porque captura a confiança na coordenação interdependente entre os membros, sustentando persistência conjunta."
      ],
      correctIndex: 3,
      explanation: "Albert Bandura (1997) definiu eficácia coletiva como propriedade emergente do grupo, não mera soma de autoeficácias isoladas: jogadores individualmente confiantes podem desconfiar da cobertura dos colegas. Alta eficácia coletiva impulsiona esforço sustentado, comunicação construtiva e resiliência diante de placares adversos (Feltz & Lirgg)."
    },
    {
      id: "esp-problema-equipes-e23",
      difficulty: "dificil",
      question: "Um técnico de handebol juvenil reclama que metade do elenco 'não se esforça na defesa e briga por protagonismo no ataque'. Ao observar os treinos, o psicólogo nota que o técnico só elogia quem faz gols, faz rankings públicos punitivos dos piores da semana e só permite aos dois mais habilidosos escolherem jogadas. Aplicando Ames (TARGET) e Duda, qual diagnóstico e intervenção atacam a causa estrutural?",
      options: [
        "Os jovens têm caráter egoísta fixo; dispensar metade do elenco e contratar atletas mais obedientes.",
        "Falta aumentar ainda mais as punições físicas para quem falhar na marcação defensiva.",
        "O técnico criou um clima desempoderador voltado ao ego; reestruturar treino via TARGET valorizando esforço defensivo e papéis.",
        "A solução é abolir toda avaliação técnica e transformar o treino em recreação livre sem regras."
      ],
      correctIndex: 2,
      explanation: "O comportamento dos atletas é resposta previsível a um clima motivacional voltado ao ego/desempoderador (Ames; Duda). Intervir sobre o ambiente via dimensões TARGET — reconhecendo entregas defensivas, abolindo rankings humilhantes, diversificando tarefas, compartilhando autonomia e avaliando progresso individual — transforma a motivação coletiva na raiz."
    },
    {
      id: "esp-problema-equipes-e24",
      difficulty: "dificil",
      question: "Em um time profissional de League of Legends morando em gaming house, dois jogadores brigam no café da manhã por louça suja e barulho na madrugada; à tarde, durante as scrims, param de chamar habilidades importantes um para o outro, acumulando derrotas. Qual intervenção sistêmica do psicólogo atua nos dois níveis do problema?",
      options: [
        "Separar conflito doméstico de protocolo profissional em jogo, mediar normas claras de convivência e recomendar migração/fronteiras estilo gaming office.",
        "Incentivar que os jogadores resolvam a briga doméstica trocando provocações durante as scrims até cansarem.",
        "Ignorar o episódio da cozinha porque conflitos residenciais não interferem em decisões táticas no jogo.",
        "Multar igualmente os outros três jogadores que não participaram da discussão para forçar silêncio geral."
      ],
      correctIndex: 0,
      explanation: "Em gaming houses, o transbordamento de conflito relacional doméstico para a coesão de tarefa em jogo é clássico. O psicólogo atua em duas frentes: intervenção restaurativa imediata separando o combinado de convivência do protocolo profissional in-game (comms obrigatórias independentes de afinidade momentânea) e orientação organizacional para fronteiras saudáveis de moradia/trabalho."
    },
    {
      id: "esp-problema-equipes-e25",
      difficulty: "dificil",
      question: "Um volante recém-contratado recebe do técnico principal a ordem de 'ficar fixo protegendo a zaga', mas o auxiliar técnico e o capitão lhe cobram durante os jogos que 'avance sempre até a área adversária para finalizar'. Nos jogos, o atleta hesita, erra passes e apresenta ansiedade elevada. Qual diagnóstico preciso da teoria dos papéis (Eys et al.) explica o quadro e como resolvê-lo?",
      options: [
        "Vadiagem social deliberada; reduzir o salário do volante até que passe a correr mais quilômetros.",
        "Conflito de papel (demandas incompatíveis entre emissores); alinhar comissão/capitão e pactuar descrição clara e única de função.",
        "Excesso de aceitação de papel; substituir o atleta por um jogador sem compreensão tática.",
        "Efeito Köhler negativo; retirar o jogador de todas as reuniões táticas coletivas por um mês."
      ],
      correctIndex: 1,
      explanation: "Quando emissores diferentes (técnico vs. auxiliar/capitão) dirigem expectativas mutuamente excludentes ao mesmo atleta, instala-se conflito de papel interemissor (Beauchamp & Eys), gerando paralisia decisória, estresse e queda de desempenho. A solução é organizacional: alinhar internamente a comissão/lideranças e comunicar uma definição unívoca de papel."
    },
    {
      id: "esp-problema-equipes-e26",
      difficulty: "dificil",
      question: "Uma seleção de basquete feminino reúne 12 estrelas individuais de clubes diferentes duas semanas antes de um torneio continental, mas nos amistosos o rendimento coletivo fica muito abaixo da soma dos talentos, com falhas de timing e jogadoras esperando que a 'outra resolva' na defesa. À luz de Steiner e Carron, qual combinação explica o déficit e orienta o plano de 14 dias?",
      options: [
        "Falta de talento potencial no elenco; substituir imediatamente o treinamento tático por musculação isolada.",
        "Excesso de coesão social prévia; proibir conversas fora de quadra durante toda a concentração.",
        "Incompatibilidade definitiva entre estrelas; adotar estilo de liderança puramente passivo sem metas.",
        "Perdas de coordenação e difusão de responsabilidade (Steiner); acelerar clareza/aceitação de papéis, metas coletivas e identificabilidade."
      ],
      correctIndex: 3,
      explanation: "Em seleções de curto prazo, o potencial individual é alto, mas perdas de coordenação e difusão de responsabilidade drenam a produtividade real (Steiner). Em janelas curtas, o foco prioritário é construir rapidamente coesão de tarefa (Carron): papéis inequívocos (incluindo estrelas aceitando funções complementares), metas coletivas mensuráveis e comunicação tática padronizada."
    },
    {
      id: "esp-problema-equipes-e27",
      difficulty: "dificil",
      question: "No clube de base sub-15, um pai influente financeiramente grita instruções opostas às do treinador durante todo o jogo e ameaça tirar o filho caso não jogue de centroavante. O garoto chora no vestiário dizendo que não quer mais jogar. Qual condução sistêmica protege o atleta e a integridade pedagógica do clube?",
      options: [
        "Atender imediatamente à exigência do pai mudando a posição do garoto para evitar desgaste político.",
        "Discutir agressivamente com o pai na frente dos outros adolescentes e torcedores na arquibancada.",
        "Acolher o adolescente, alinhar direção/técnico em código de conduta parental e conduzir diálogo psicoeducativo firme com o pai.",
        "Afastar o adolescente definitivamente do esporte para poupá-lo da presença do pai nos jogos."
      ],
      correctIndex: 2,
      explanation: "No manejo do triângulo atlético (Smoll, Cumming & Smith; Harwood & Knight), ceder a interferências parentais destrói a autonomia pedagógica e agrava o conflito de lealdade da criança. A ação eficaz articula acolhimento ao jovem, respaldo institucional (código de conduta claro para todas as famílias) e reunião privada respeitosa e firme com o pai sobre o impacto real de suas cobranças no filho."
    },
    {
      id: "esp-problema-equipes-e28",
      difficulty: "dificil",
      question: "Durante a pré-temporada, um treinador pede ao psicólogo para organizar um fim de semana de rafting radical e gincanas em um hotel-fazenda como única ação de team building do ano, esperando que isso resolva falhas táticas e falta de comunicação em quadra. Qual crítica baseada em evidências (Carron & Spink; Paradis & Martin) o psicólogo deve apresentar?",
      options: [
        "Atividades recreativas fora do clube são proibidas pelo Código de Ética da Psicologia do Esporte.",
        "Dinâmicas recreativas isoladas geram breve coesão social, mas sem transferência para papéis, normas e metas de tarefa não mudam o jogo.",
        "O rafting sozinho resolve definitivamente conflitos táticos desde que todos os atletas participem.",
        "O team building só produz efeitos positivos quando realizado exclusivamente na última semana do campeonato."
      ],
      correctIndex: 1,
      explanation: "Meta-análises sobre team building no esporte (Martin, Carron & Burke, 2009) demonstram que eventos lúdicos isolados ('avulsos') têm efeito modesto e efêmero se desconectados da rotina esportiva. O team building verdadeiramente eficaz é longitudinal (duração ≥ 2 semanas/temporada) e focado em metas coletivas, clareza de papéis, normas e comunicação vinculados à tarefa."
    },
    {
      id: "esp-problema-equipes-e29",
      difficulty: "dificil",
      question: "De acordo com o Modelo Multidimensional de Liderança de Chelladurai, por que o MESMO treinador precisa ser capaz de adaptar seu estilo comportamental ao passar de uma equipe escolar iniciante sub-13 para uma seleção olímpica adulta, ou de uma sessão de treino semanal para os últimos 30 segundos de uma final?",
      options: [
        "Porque o modelo determina que treinadores nunca devem manter coerência ética em suas decisões.",
        "Porque atletas olímpicos adultos preferem sempre liderança totalmente autocrática sem voz ativa.",
        "Porque o modelo de Chelladurai afirma que apenas traços fixos de personalidade definem o bom líder.",
        "Porque características dos membros (maturidade/experiência) e demandas situacionais (urgência) alteram o comportamento requerido e preferido."
      ],
      correctIndex: 3,
      explanation: "O núcleo contingencial do modelo de Chelladurai é que não existe um 'estilo único perfeito' para todo cenário: iniciantes frequentemente requerem mais instrução estruturada e suporte afetivo; adultos experientes valorizam participação democrática no planejamento, enquanto emergências de 30 segundos em finais requerem diretividade clara e rápida (comportamento requerido pela situação)."
    },
    {
      id: "esp-problema-equipes-e30",
      difficulty: "dificil",
      question: "Em um time profissional de CS2, o capitão formal foi escolhido pela organização apenas por ser o jogador mais famoso, mas dentro do servidor quem realmente acalma o elenco nos rounds tensos, organiza a disciplina de horários e resolve atritos é o jogador suporte. Como o psicólogo deve utilizar o conceito de 'liderança compartilhada' (Fransen et al.; Loughead et al.) nesse elenco?",
      options: [
        "Mapear e legitimar papéis complementares de liderança (tática, motivacional, social e externa) sem criar disputa de status.",
        "Retirar imediatamente qualquer voz do suporte para concentrar todas as quatro funções no jogador famoso.",
        "Promover uma eleição pública hostil para destituir o jogador famoso na frente da imprensa esportiva.",
        "Eliminar completamente o papel de capitão ou IGL, abolindo qualquer referência de liderança no grupo."
      ],
      correctIndex: 0,
      explanation: "Estudos de Katrien Fransen e colaboradores demonstram que raramente uma única pessoa reúne excelência simultânea como líder de tarefa, motivacional, social e externo. Estruturar um grupo de liderança compartilhada (leadership group) reconhece formalmente as forças complementares de cada atleta e eleva eficácia coletiva e coesão."
    },
    {
      id: "esp-problema-equipes-e31",
      difficulty: "dificil",
      question: "Após uma sequência de quatro derrotas, a comissão técnica decide aumentar a cobrança fechando-se em decisões unilaterais e cortando o espaço de fala dos atletas; em resposta, o elenco para de relatar problemas táticos nas reuniões por medo de perder a vaga. Qual diagnóstico conceitual (Edmondson; Duda) e qual movimento de reversão são mais adequados?",
      options: [
        "A equipe alcançou disciplina ideal; manter o fechamento até encerrar o campeonato nacional.",
        "Houve erosão da segurança psicológica sob clima desempoderador; restaurar escuta estruturada com o técnico e regras claras de feedback sem retaliação.",
        "O silêncio dos atletas indica excesso de coesão de tarefa e ausência de conflitos internos.",
        "Os atletas devem ser orientados a ignorar as reuniões táticas e resolver tudo informalmente entre si."
      ],
      correctIndex: 1,
      explanation: "Sob pressão de resultados, lideranças frequentemente regridem a estilos controladores/desempoderadores (Duda) que destroem a segurança psicológica (Edmondson), silenciando informações táticas vitais justo quando a equipe mais precisa se adaptar. O psicólogo assessora o treinador a modelar abertura, separar erro tático de punição pessoal e restabelecer canais seguros de diálogo."
    },
    {
      id: "esp-problema-equipes-e32",
      difficulty: "dificil",
      question: "Em um projeto de formação de lideranças em um clube de futsal, o psicólogo propõe avaliar semestralmente o alinhamento do grupo combinando GEQ (Carron), LSS (Chelladurai) e PMCSQ-2 (Duda). Qual vantagem estratégica essa triangulação psicométrica oferece à intervenção organizacional?",
      options: [
        "Permite dispensar automaticamente os atletas que obtiverem escores abaixo da mediana sem conversar com eles.",
        "Substitui a observação direta dos treinos e jogos, tornando desnecessária a presença do psicólogo na quadra.",
        "Integra simultaneamente diagnóstico de coesão, congruência de liderança e clima motivacional para orientar intervenções precisas.",
        "Serve apenas para cumprir exigências burocráticas administrativas sem ligação com desempenho coletivo."
      ],
      correctIndex: 2,
      explanation: "Triangular instrumentos validados — GEQ (coesão tarefa/social), LSS (discrepância entre liderança preferida e percebida) e PMCSQ-2 (clima tarefa vs. ego) — junto à observação ecológica permite diagnosticar com precisão onde está o gargalo grupal e monitorar objetivamente o impacto das intervenções ao longo da temporada."
    }
  ]);

  // =========================================================================
  // 8. BURNOUT ESPORTIVO, OVERTRAINING & TILT (32 novas: 11F / 11M / 10D)
  // =========================================================================
  add("esp-problema-burnout-esporte", [
    {
      id: "esp-problema-burnout-esporte-e01",
      difficulty: "facil",
      question: "Ao adaptar o conceito ocupacional de burnout de Christina Maslach para o Athlete Burnout Questionnaire (ABQ), por que Thomas Raedeke e Alan Smith (2001) substituíram a dimensão 'despersonalização' (distanciamento frio de clientes) por 'desvalorização esportiva'?",
      options: [
        "Porque atletas profissionais nunca desenvolvem cansaço físico ou emocional intenso.",
        "Porque a dimensão de exaustão emocional já substitui completamente a relação com o esporte.",
        "Porque o burnout esportivo ocorre apenas em modalidades individuais sem colegas de equipe.",
        "Porque o foco central do vínculo desgastado do atleta não são clientes, mas a própria prática esportiva."
      ],
      correctIndex: 3,
      explanation: "Diferente de profissionais da saúde ou educação (cuja síndrome envolve cinismo frente a pacientes/alunos), no esporte o colapso do vínculo ocorre em relação à própria modalidade: o atleta passa a sentir indiferença, ressentimento e perda de sentido pelo esporte que antes amava — definindo a 'desvalorização esportiva' (Raedeke & Smith, 2001)."
    },
    {
      id: "esp-problema-burnout-esporte-e02",
      difficulty: "facil",
      question: "No clássico Modelo Cognitivo-Afetivo de Estresse no Burnout Atlético, proposto por Ronald Smith (1986), quais são os quatro estágios sequenciais que conduzem ao burnout?",
      options: [
        "Demandas situacionais crônicas → avaliação cognitiva → respostas fisiológicas → respostas comportamentais/abandono.",
        "Apenas herança genética → escolha precoce do uniforme → lesão óssea aguda → aposentadoria imediata.",
        "Falta de habilidade motora → punição verbal do árbitro → euforia → vitória no torneio seguinte.",
        "Relaxamento excessivo → excesso de férias → perda de massa muscular → desinteresse escolar."
      ],
      correctIndex: 0,
      explanation: "Ronald Smith (1986) formulou o modelo mais citado do estresse no burnout esportivo em quatro componentes paralelos: (1) demandas ambientais crônicas que excedem recursos, (2) avaliação cognitiva de sobrecarga/falta de controle, (3) respostas fisiológicas de fadiga/tensão e (4) comportamentos rígidos, queda de performance e retraimento — mediados por personalidade e motivação."
    },
    {
      id: "esp-problema-burnout-esporte-e03",
      difficulty: "facil",
      question: "No espectro de sobrecarga física definido pelo consenso internacional (ECSS/ACSM — Meeusen et al., 2013), qual estágio intermediário situa-se entre o overreaching funcional (planejado) e a Síndrome do Overtraining crônica?",
      options: [
        "Estado de Flow autotélico prolongado.",
        "Recuperação supercompensatória imediata em 24 horas.",
        "Overreaching não funcional (queda de rendimento durando semanas a meses com sinais de fadiga e humor).",
        "Descondicionamento leve causado por duas semanas de férias anuais."
      ],
      correctIndex: 2,
      explanation: "O consenso ECSS/ACSM distingue três pontos no contínuo: overreaching funcional (FOR — fadiga de dias seguida de supercompensação), overreaching não funcional (NFOR — queda de semanas/meses sem melhora e alterações de humor) e Síndrome de Overtraining (OTS — esgotamento severo que pode exigir meses ou anos para recuperação)."
    },
    {
      id: "esp-problema-burnout-esporte-e04",
      difficulty: "facil",
      question: "Na psicometria do monitoramento de carga e estresse esportivo, qual instrumento criado por Michael Kellmann e K. Wolfgang Kallus avalia sistematicamente o equilíbrio entre estressores gerais/esportivos e recursos de recuperação do atleta?",
      options: [
        "SCAT (Sport Competition Anxiety Test).",
        "RESTQ-Sport (Recovery-Stress Questionnaire for Athletes).",
        "AIMS (Athletic Identity Measurement Scale).",
        "MIQ-3 (Movement Imagery Questionnaire-3)."
      ],
      correctIndex: 1,
      explanation: "O RESTQ-Sport (Kellmann & Kallus, 2001) tornou-se ferramenta central na prevenção de overtraining e burnout por mensurar simultaneamente 19 escalas de estresse (geral e específico do esporte) e de recuperação (física, social, sono, autorregulação), permitindo ajustar cargas antes da cronificação do esgotamento."
    },
    {
      id: "esp-problema-burnout-esporte-e05",
      difficulty: "facil",
      question: "Nos estudos clássicos de William Morgan com o Profile of Mood States (POMS) — e sua versão breve validada no Brasil (BRUMS) —, como é denominado o perfil de humor associado a atletas saudáveis e bem recuperados (alto vigor e baixos tensão, depressão, raiva, fadiga e confusão)?",
      options: [
        "Perfil Iceberg.",
        "Curva em U Invertido.",
        "Perfil Catastrófico.",
        "Zonas de Reversão Télica."
      ],
      correctIndex: 0,
      explanation: "William Morgan (1980) denominou 'Perfil Iceberg' o gráfico no qual o fator positivo Vigor desponta claramente acima da linha média enquanto os cinco fatores negativos (Tensão, Depressão, Raiva, Fadiga e Confusão) permanecem abaixo. A 'inversão do iceberg' (queda abrupta de vigor com pico de fadiga/depressão) é sinal precoce clássico de overtraining/burnout."
    },
    {
      id: "esp-problema-burnout-esporte-e06",
      difficulty: "facil",
      question: "No Modelo de Desenvolvimento da Participação Esportiva (DMSP) de Jean Côté, qual é a recomendação central para a fase inicial conhecida como 'Anos de Experimentação' (sampling years, aproximadamente dos 6 aos 12 anos)?",
      options: [
        "Treinar intensivamente uma única modalidade seis dias por semana visando contratos profissionais.",
        "Substituir todas as brincadeiras motoras por simulações rígidas de estresse competitivo adulto.",
        "Selecionar aos 7 anos apenas crianças com estatura elevada e afastar as demais da prática esportiva.",
        "Vivenciar diversas modalidades com foco em 'jogo deliberado' (prazer, ludicidade e variedade motora)."
      ],
      correctIndex: 3,
      explanation: "Jean Côté (1999; 2009) demonstrou que diversificar modalidades e priorizar 'deliberate play' (jogo lúdico, criativo e prazeroso) entre 6 e 12 anos promove habilidades motoras transferíveis, motivação intrínseca duradoura e reduz drasticamente lesões por uso excessivo, burnout e abandono esportivo."
    },
    {
      id: "esp-problema-burnout-esporte-e07",
      difficulty: "facil",
      question: "Segundo a Classificação Internacional de Doenças da OMS (CID-11), qual critério central impede de classificar automaticamente qualquer atleta profissional de e-Sports como portador de 'Transtorno de Jogos' (Gaming Disorder)?",
      options: [
        "Apenas o fato de o jogador utilizar computadores de alto desempenho em vez de celulares.",
        "A presença de controle sobre o comportamento, rotina estruturada e ausência de prejuízo funcional patológico.",
        "A CID-11 afirma que nenhum jogo eletrônico competitivo pode causar dependência em adultos.",
        "O critério exclusivo da CID-11 é jogar mais de 4 horas por dia, independentemente de controle ou prejuízo."
      ],
      correctIndex: 1,
      explanation: "Na CID-11, o Transtorno de Jogos exige padrão persistente (em geral ≥ 12 meses) de perda de controle sobre o jogar, prioridade crescente acima de outras atividades vitais e manutenção apesar de consequências negativas graves com prejuízo funcional clinicamente significativo. Um pro-player saudável possui rotina profissional deliberada, autocontrole e vida preservada."
    },
    {
      id: "esp-problema-burnout-esporte-e08",
      difficulty: "facil",
      question: "O que descreve a síndrome RED-S (Relative Energy Deficiency in Sport — Deficiência Energética Relativa no Esporte), sistematizada pelo Consenso do Comitê Olímpico Internacional (Mountjoy et al.)?",
      options: [
        "Queda momentânea de energia durante um único treino em dia muito quente sem impacto clínico.",
        "Falta de equipamentos modernos de academia em clubes esportivos de pequeno porte.",
        "Baixa disponibilidade energética crônica que compromete sistemas endócrino, ósseo, imunológico e saúde mental.",
        "Condição que acomete exclusivamente atletas do sexo feminino em provas de ginástica rítmica."
      ],
      correctIndex: 2,
      explanation: "O consenso do COI (Mountjoy et al., 2014; 2023) ampliou a antiga 'Tríade da Mulher Atleta' para a síndrome RED-S, que afeta tanto mulheres quanto homens quando a ingestão calórica não cobre o gasto energético do treino e das funções vitais — gerando fraturas por estresse, disfunção hormonal, queda de rendimento e agravamento de transtornos alimentares e humor."
    },
    {
      id: "esp-problema-burnout-esporte-e09",
      difficulty: "facil",
      question: "Na psicologia dos ambientes virtuais (John Suler, 2004), qual fenômeno explica em grande parte por que jogadores e espectadores frequentemente emitem ofensas severas e cyberbullying em jogos online que raramente fariam face a face?",
      options: [
        "Efeito de desinibição online (favorecido por anonimato, invisibilidade e ausência de pistas faciais).",
        "Efeito de facilitação social positiva induzido pela presença física imediata da vítima.",
        "Efeito Köhler motivacional em tarefas cooperativas presenciais de alta coesão.",
        "Efeito de equivalência funcional motora descrito no modelo PETTLEP."
      ],
      correctIndex: 0,
      explanation: "John Suler (2004) descreveu a 'desinibição tóxica online': o anonimato relativo, a invisibilidade física, o distanciamento assíncrono e a redução da empatia visual em servidores e redes sociais derrubam freios sociais cotidianos, intensificando toxicidade, discurso de ódio e assédio direcionados a atletas de e-Sports."
    },
    {
      id: "esp-problema-burnout-esporte-e10",
      difficulty: "facil",
      question: "Qual distinção conceitual proposta por Robert Vallerand no Modelo Dualístico da Paixão ajuda a diferenciar atletas profundamente engajados com alta proteção contra burnout de atletas vulneráveis ao esgotamento e à compulsão?",
      options: [
        "Paixão genética vs. paixão financeira.",
        "Paixão harmoniosa (autônoma e integrada à vida) vs. paixão obsessiva (rígida, controlada e conflituosa).",
        "Paixão coletiva vs. paixão individual exclusiva.",
        "Paixão somática vs. paixão tática competitiva."
      ],
      correctIndex: 1,
      explanation: "Robert Vallerand demonstrou que a paixão harmoniosa nasce da internalização autônoma do esporte em equilíbrio com outras áreas da vida (protegendo contra burnout), enquanto a paixão obsessiva decorre de pressões internas/externas de autoestima contingente, levando a treino compulsivo lesionado, culpa ao descansar e alto risco de burnout."
    },
    {
      id: "esp-problema-burnout-esporte-e11",
      difficulty: "facil",
      question: "Qual conceito caracteriza o transtorno comportamental chamado 'dependência de exercício' (exercise dependence — Hausenblas & Downs), frequentemente confundido com dedicação esportiva exemplar?",
      options: [
        "Manter treinos regulares cinco vezes por semana respeitando dias de descanso e orientações médicas.",
        "Sentir leve cansaço muscular após iniciar uma nova planilha estruturada de corrida de rua.",
        "Experimentar prazer intrínseco e melhora do humor durante sessões recreativas de natação.",
        "Padrão mal-adaptativo com tolerância crescente, sintomas de abstinência, perda de controle e treino apesar de lesão."
      ],
      correctIndex: 3,
      explanation: "Hausenblas e Downs operacionalizaram a dependência de exercício adaptando critérios de dependência comportamental: necessidade de doses cada vez maiores (tolerância), irritabilidade/ansiedade intensa ao não treinar (abstinência), falta de controle, abandono de vínculos sociais e continuidade apesar de contraindicação médica ou lesões."
    },
    {
      id: "esp-problema-burnout-esporte-e12",
      difficulty: "medio",
      question: "Como a perspectiva sociológica de Jay Coakley (1992) sobre o burnout em atletas jovens complementa e critica explicações centradas exclusivamente no estresse individual (como uma leitura redutora de Ronald Smith)?",
      options: [
        "Coakley nega que adolescentes possam desenvolver exaustão emocional em clubes de alto rendimento.",
        "Coakley atribui o burnout juvenil exclusivamente a deficiências genéticas de resistência cardíaca.",
        "Coakley mostra que o burnout nasce da estrutura social do esporte de elite que retira autonomia e impõe identidade unidimensional.",
        "Coakley propõe que aumentar o controle dos treinadores sobre a vida privada dos jovens previne o burnout."
      ],
      correctIndex: 2,
      explanation: "Para Jay Coakley (1992), tratar o burnout apenas como 'falha pessoal em lidar com estresse' oculta suas raízes estruturais: a organização do esporte juvenil de elite concentra o poder nas mãos de adultos, restringe a autonomia do jovem sobre sua rotina e fecha sua identidade precocemente — exigindo mudanças organizacionais, não apenas técnicas individuais de relaxamento."
    },
    {
      id: "esp-problema-burnout-esporte-e13",
      difficulty: "medio",
      question: "No Modelo Integrado de Burnout Atlético de Henrik Gustafsson, Goran Kenttä e Peter Hassmén (2011), quais grupos de fatores são articulados para explicar de forma abrangente o desenvolvimento do burnout?",
      options: [
        "Antecedentes (estresse crônico/sobrecarga), sinais precoces, vulnerabilidades (perfeccionismo/identidade), sintomas centrais e consequências.",
        "Exclusivamente a idade de início na modalidade e o número de horas semanais na musculação.",
        "Apenas o nível de ansiedade somática medido quinze minutos antes de uma final olímpica.",
        "Somente a presença de lesões cirúrgicas prévias, descartando fatores motivacionais e relacionais."
      ],
      correctIndex: 0,
      explanation: "Gustafsson e colaboradores (2011) integraram os modelos de Smith, Coakley e Raedeke em uma estrutura abrangente que conecta antecedentes (excesso de treino, falta de recuperação, pressões ambientais), fatores de vulnerabilidade (perfeccionismo disfuncional, identidade fechada, baixo apoio), sinais precoces, as três dimensões centrais do burnout e suas consequências clínicas e esportivas."
    },
    {
      id: "esp-problema-burnout-esporte-e14",
      difficulty: "medio",
      question: "Na perspectiva da Teoria da Autodeterminação (Deci & Ryan; Lonsdale, Hodge & Rose, 2009), qual padrão motivacional no contínuo de regulação comportamental prediz com maior força o desenvolvimento de burnout esportivo?",
      options: [
        "Alta motivação intrínseca acompanhada de satisfação das necessidades de autonomia, competência e vínculo.",
        "Frustração das necessidades psicológicas básicas, regulação controlada/externa elevada e amotivação.",
        "Regulação identificada elevada, na qual o atleta valoriza pessoalmente os benefícios do treinamento.",
        "Equilíbrio saudável entre motivação intrínseca pelo jogo e metas de processo autônomas."
      ],
      correctIndex: 1,
      explanation: "Estudos longitudinais de Lonsdale, Hodge e colaboradores confirmam que a frustração crônica de autonomia, competência e pertencimento empurra o atleta para regulações controladas ('treino por culpa, pressão ou obrigação') e amotivação, que são preditores robustos das três dimensões do ABQ."
    },
    {
      id: "esp-problema-burnout-esporte-e15",
      difficulty: "medio",
      question: "No modelo de recuperação-estresse de Michael Kellmann (2002; 2010 — 'tesoura do estresse e recuperação'), qual princípio prático orienta treinadores e psicólogos a prevenir a Síndrome do Overtraining sem perder a progressão de carga?",
      options: [
        "Manter a recuperação constante em nível mínimo enquanto a carga física cresce indefinidamente.",
        "Eliminar completamente cargas desafiadoras de treino durante toda a temporada esportiva.",
        "Aplicar recuperação passiva apenas quando o atleta já apresentar lesão ou afastamento médico.",
        "Aumentar a qualidade e o volume de recuperação ativa/passiva proporcionalmente a cada aumento de estresse."
      ],
      correctIndex: 3,
      explanation: "No modelo em 'tesoura' de Kellmann, cargas elevadas só geram adaptação ótima quando acompanhadas de incremento proporcional de recursos de recuperação (sono, nutrição, pausas cognitivas, desconexão social prazerosa, autorregulação). Quando estresse sobe e recuperação cai, a tesoura abre e precipita overtraining e burnout."
    },
    {
      id: "esp-problema-burnout-esporte-e16",
      difficulty: "medio",
      question: "Qual distinção empírica importante diferencia a trajetória de 'especialização precoce' da trajetória de 'especialização tardia com diversificação inicial' (Jean Côté; Jayanthi et al.) em termos de sucesso sênior e saúde mental?",
      options: [
        "A especialização precoce extrema garante sempre maior percentual de medalhistas olímpicos adultos.",
        "Atletas que praticam múltiplos esportes na infância desenvolvem menos coordenação motora geral.",
        "A diversificação inicial reduz lesões e burnout e aparece fortemente presente na trajetória de atletas de elite adultos.",
        "Não há evidência de que treinar um único esporte acima de 20h/semana aos 9 anos aumente lesões."
      ],
      correctIndex: 2,
      explanation: "Revisões e declarações de consenso (Côté; AMSSM; Güllich et al., 2022) mostram que, salvo raras modalidades de pico pré-puberal, a maioria dos campeões mundiais adultos passou por diversificação multidisciplinar na infância e especialização mais tardia — com menor incidência de lesões por sobrecarga, burnout e abandono."
    },
    {
      id: "esp-problema-burnout-esporte-e17",
      difficulty: "medio",
      question: "Em pesquisas sobre saúde mental e gênero nos e-Sports, quais impactos psicológicos específicos decorrem da toxicidade e do assédio sexista direcionados a jogadoras mulheres e minorias em servidores competitivos?",
      options: [
        "Autoexclusão do chat de voz, hipervigilância, sobrecarga emocional, queda de desempenho coletivo e abandono precoce.",
        "Aumento automático da autoconfiança competitiva por exposição frequente a provocações verbais.",
        "Efeito neutro sobre a comunicação da equipe, já que o uso do microfone é opcional em alto nível.",
        "Incidência exclusiva em jogos casuais offline, inexistindo em ligas ranqueadas ou profissionais."
      ],
      correctIndex: 0,
      explanation: "Estudos sobre gênero e toxicidade nos e-Sports (Fox & Tang; Ruvalcaba et al.) documentam que o assédio direcionado leva muitas competidoras a ocultar identidade de gênero ou silenciar o microfone — prejudicando comunicação tática, elevando ansiedade/estresse minoritário e criando barreiras severas à ascensão e permanência no cenário."
    },
    {
      id: "esp-problema-burnout-esporte-e18",
      difficulty: "medio",
      question: "Por que a 'anorexia atlética' (termo clássico da medicina/psicologia esportiva — Sundgot-Borgen) e comportamentos subclínicos de restrição alimentar são frequentemente negligenciados ou até elogiados inicialmente no ambiente esportivo?",
      options: [
        "Porque atletas com restrição alimentar severa jamais apresentam perda de peso corporal visível.",
        "Porque perda de peso rápida pode gerar ganho breve aparente de rendimento e ser confundida com 'disciplina exemplar'.",
        "Porque transtornos alimentares em atletas ocorrem apenas fora da temporada de competições oficiais.",
        "Porque equipes técnicas costumam proibir qualquer tipo de acompanhamento nutricional em clubes."
      ],
      correctIndex: 1,
      explanation: "A cultura esportiva frequentemente reforça a magreza e o sacrifício extremo como sinais de 'profissionalismo'. Uma perda de peso inicial pode até produzir leve melhora transitória na relação peso-potência, mascarando a deterioração metabólica, óssea e psicológica até a instalação de transtorno alimentar grave ou RED-S (Sundgot-Borgen & Torstveit)."
    },
    {
      id: "esp-problema-burnout-esporte-e19",
      difficulty: "medio",
      question: "No diagnóstico diferencial de saúde mental no esporte de alto rendimento (Consenso COI — Reardon et al., 2019), por que o burnout esportivo e o transtorno depressivo maior exigem avaliação cuidadosa mesmo apresentando sintomas sobrepostos?",
      options: [
        "Porque burnout e depressão são exatamente o mesmo diagnóstico psiquiátrico no DSM-5-TR.",
        "Porque o burnout esportivo nunca evolui para quadros depressivos mesmo quando ignorado por anos.",
        "Porque a depressão manifesta-se apenas durante treinos físicos e desaparece totalmente em casa.",
        "Porque o burnout é inicialmente contexto-específico (ligado ao esporte), enquanto a depressão é pervasiva em todas as áreas."
      ],
      correctIndex: 3,
      explanation: "O burnout esportivo inicia-se circunscrito ao contexto atlético (o atleta ainda pode sentir prazer em outras esferas fora do clube), enquanto a depressão maior invade globalmente todas as áreas da vida com anedonia generalizada, desesperança e eventual ideação suicida — embora o burnout crônico não tratado possa precipitar episódios depressivos (Gustafsson et al.; Reardon et al.)."
    },
    {
      id: "esp-problema-burnout-esporte-e20",
      difficulty: "medio",
      question: "No acompanhamento de um atleta de e-Sports de 17 anos que joga 11 horas por dia, qual conjunto de indicadores clínicos permite diferenciar alto comprometimento profissional saudável de um quadro de dependência de telas / Gaming Disorder?",
      options: [
        "Apenas o total bruto de horas semanais diante do monitor, sem avaliar rotina ou funcionalidade.",
        "Somente a opinião dos colegas de servidor sobre a habilidade mecânica apresentada no jogo.",
        "Qualidade da rotina estruturada, capacidade de parar sem crise, sono/saúde/vínculos preservados e ausência de fuga emocional compulsiva.",
        "Exclusivamente o valor salarial recebido mensalmente pela organização que contratou o atleta."
      ],
      correctIndex: 2,
      explanation: "O número isolado de horas não define transtorno. Avalia-se a função e o controle do comportamento: um pro-player saudável cumpre blocos planejados com pausas, consegue desligar-se no tempo livre, cuida do sono/corpo e mantém vínculos; já no quadro problemático há perda de controle, uso compulsivo como única regulação afetiva e deterioração grave da saúde e relações."
    },
    {
      id: "esp-problema-burnout-esporte-e21",
      difficulty: "medio",
      question: "Qual característica do 'perfeccionismo socialmente prescrito' (Hewitt & Flett; Hill et al., 2008) o torna um dos fatores de personalidade mais fortemente associados ao burnout esportivo?",
      options: [
        "A crença rígida de que técnicos, pais ou fãs exigem perfeição e que qualquer erro gera rejeição.",
        "O desejo autônomo de aprimorar habilidades técnicas tolerando erros como parte do aprendizado.",
        "A preferência por estabelecer metas SMART realistas de processo revisadas mensalmente.",
        "A capacidade de celebrar pequenos avanços semanais durante períodos de recuperação física."
      ],
      correctIndex: 0,
      explanation: "Meta-análises (Hill & Curran, 2016) comprovam que preocupações perfeccionistas — sobretudo o perfeccionismo socialmente prescrito (sentir que aceitação e valor dependem de cumprir padrões irreais impostos por outros) — predizem fortemente exaustão, reduzida realização e desvalorização esportiva."
    },
    {
      id: "esp-problema-burnout-esporte-e22",
      difficulty: "medio",
      question: "No manejo de jovens atletas com alto risco de burnout por especialização precoce, qual medida organizacional simples defendida por sociedades de medicina e psicologia do esporte (como a AMSSM) atua diretamente na prevenção?",
      options: [
        "Aumentar o número de campeonatos simultâneos em diferentes categorias etárias ao longo do ano.",
        "Eliminar meses de pausa fora de temporada para impedir qualquer perda temporária de condicionamento.",
        "Proibir que adolescentes pratiquem esportes recreativos diferentes fora do clube principal.",
        "Assegurar dias semanais de folga real, períodos anuais de descanso fora da modalidade e limites de horas por idade."
      ],
      correctIndex: 3,
      explanation: "Diretrizes internacionais recomendam que horas semanais de treino organizado não excedam a idade da criança em anos, garantindo pelo menos 1–2 dias de folga por semana e 2–3 meses anuais sem competição especializada (incentivando diversificação e lazer) para prevenir lesões por uso excessivo e burnout."
    },
    {
      id: "esp-problema-burnout-esporte-e23",
      difficulty: "dificil",
      question: "Ao monitorar quinzenalmente uma equipe de atletismo de fundo com o BRUMS (POMS breve) e o RESTQ-Sport, o psicólogo observa em três atletas, durante quatro semanas seguidas, inversão sustentada do Perfil Iceberg (vigor despencando, fadiga e tensão disparando), queda nos escores de qualidade do sono e queixa de infecções respiratórias recorrentes, embora ainda queiram competir. Qual leitura e conduta interdisciplinar são mais precisas?",
      options: [
        "Trata-se apenas de preguiça coletiva; recomendar ao treinador aumentar em 15% a intensidade dos treinos.",
        "Sinal claro de overreaching não funcional/risco iminente de overtraining; sinalizar imediatamente comissão e médico para ajuste de carga e recuperação.",
        "Diagnóstico fechado de burnout irreversível; orientar os três corredores a encerrar definitivamente a carreira.",
        "Manter os dados arquivados sem dialogar com o fisiologista nem com o técnico até o fim do campeonato."
      ],
      correctIndex: 1,
      explanation: "A inversão persistente do Perfil Iceberg (Morgan) associada a queda de recuperação no RESTQ-Sport (Kellmann) e imunossupressão leve (infecções recorrentes) configura alerta precoce clássico de overreaching não funcional caminhando para Síndrome do Overtraining. Com pactuação ética prévia do monitoramento de carga, o psicólogo aciona médico, fisiologista e técnico para intervenção regenerativa imediata."
    },
    {
      id: "esp-problema-burnout-esporte-e24",
      difficulty: "dificil",
      question: "Um lutador de MMA de 24 anos submete-se a cortes extremos de 10 kg em 5 dias antes de cada luta usando sauna e desidratação severa, desenvolve episódios de compulsão alimentar seguidos de culpa intensa pós-luta, tonturas e humor depressivo. Qual análise clínica e intervenção multidisciplinar respondem adequadamente ao quadro?",
      options: [
        "Normalizar a prática por ser tradicional nas lutas e orientar apenas técnicas de distração durante a sauna.",
        "Restringir a atuação a palestras motivacionais sobre disciplina alimentar sem acionar outros profissionais.",
        "Reconhecer ciclo de comportamento alimentar de risco/RED-S com impacto psíquico; articular médico, nutricionista esportivo, técnico e avaliação de categoria.",
        "Prescrever pessoalmente nova dieta hipercalórica ao atleta mantendo o episódio oculto da equipe médica."
      ],
      correctIndex: 2,
      explanation: "Cortes agudos extremos de peso em esportes de combate associam-se a alto risco de transtornos alimentares (ciclo restrição–compulsão), desidratação neurotóxica, queda cognitiva e RED-S. A atuação ética e baseada em evidências integra escuta clínica, trabalho interdisciplinar (nutrição esportiva e medicina) e diálogo técnico sobre categoria de peso segura."
    },
    {
      id: "esp-problema-burnout-esporte-e25",
      difficulty: "dificil",
      question: "Uma tenista de 14 anos, nº 1 do ranking juvenil estadual, é submetida desde os 7 anos a rotina rígida controlada em todos os detalhes pelo pai-treinador (estudos à distância, zero amigos fora do tênis, agenda de 30 horas semanais). Ela passa a apresentar dores estomacais antes dos jogos, queda de rendimento e relata: 'Não sinto mais nada quando ganho ou perco'. Qual integração teórica explica com máxima profundidade esse quadro?",
      options: [
        "Apenas ansiedade somática transitória comum da puberdade sem relação com a estrutura de treino.",
        "Paixão harmoniosa elevada associada a clima motivacional voltado à tarefa.",
        "Síndrome de overreaching funcional esperado em semanas normais de preparação técnica.",
        "Convergência entre especialização precoce (Côté), controle estrutural/identidade fechada (Coakley), frustração de autonomia (SDT) e burnout (Raedeke & Smith)."
      ],
      correctIndex: 3,
      explanation: "O caso reúne em síntese os principais mecanismos científicos do burnout juvenil: especialização precoce extrema sem diversificação (Côté), sequestro adulto da autonomia e fechamento identitário (Coakley), frustração severa de autonomia e pertencimento (Deci & Ryan) e instalação da tríade de Raedeke & Smith (exaustão, baixa realização e desvalorização/anedonia esportiva)."
    },
    {
      id: "esp-problema-burnout-esporte-e26",
      difficulty: "dificil",
      question: "Um atleta de e-Sports de 19 anos treina 10h por dia com a equipe e, ao voltar para o quarto, continua jogando outros games competitivos até as 4h da manhã para 'não pensar nos problemas pessoais e nas críticas do chat'. Nas últimas semanas, passou a faltar a treinos físicos, está irritável (tilt constante) e apresenta queda acentuada no rendimento. Como o psicólogo deve conduzir o diagnóstico diferencial e a intervenção?",
      options: [
        "Diferenciar treino profissional de uso evitativo/compulsivo de telas para regulação emocional; trabalhar coping adaptativo, higiene do sono e fronteiras digitais.",
        "Elogiar a dedicação extra de madrugada por aumentar o volume total de horas jogadas na semana.",
        "Aplicar diagnóstico imediato e definitivo de Transtorno de Jogos pela CID-11 solicitando demissão do atleta.",
        "Recomendar que troque os jogos da madrugada por leitura de fóruns críticos sobre suas partidas."
      ],
      correctIndex: 0,
      explanation: "Mesmo sendo pro-player, jogar compulsivamente na madrugada como fuga emocional ('coping evitativo') com prejuízo de sono, saúde e trabalho configura uso problemático de telas sobreposto à rotina profissional — alimentando fadiga pré-frontal, tilt e risco de burnout. A intervenção foca a função emocional do comportamento, estratégias saudáveis de regulação, rotina de sono e atividades restauradoras offline."
    },
    {
      id: "esp-problema-burnout-esporte-e27",
      difficulty: "dificil",
      question: "Um corredor amador de maratonas desenvolve fratura por estresse no pé, mas retira a bota imobilizadora escondido para correr 15 km sentindo dor intensa, fica extremamente agressivo com a família nos dias em que não corre e afirma: 'Se eu perder uma semana de treino, todo o meu corpo desmancha e perco o controle da minha vida'. Qual quadro clínico se destaca e qual eixo terapêutico é prioritário?",
      options: [
        "Paixão harmoniosa saudável por corrida de rua; apenas ajustar o tênis para absorver impacto.",
        "Dependência de exercício associada a paixão obsessiva; acolher função regulatória rígida, articular ortopedia e construir flexibilidade comportamental.",
        "Burnout esportivo avançado com desvalorização completa do ato de correr.",
        "Subativação competitiva leve solucionada aumentando o volume semanal para 100 km."
      ],
      correctIndex: 1,
      explanation: "Treinar escondido sob fratura por estresse, apresentar sintomas intensos de abstinência/irritabilidade, rigidez cognitiva e dependência emocional exclusiva do exercício são marcadores centrais de dependência de exercício (Hausenblas & Downs) e paixão obsessiva (Vallerand). Requer acolhimento psicoterapêutico da função ansiosa/controladora do exercício, parceria médica e ampliação de estratégias de regulação emocional."
    },
    {
      id: "esp-problema-burnout-esporte-e28",
      difficulty: "dificil",
      question: "Em uma liga profissional de e-Sports, uma jogadora de alto nível relata no acompanhamento psicológico sofrer ataques sexistas coordenados em redes sociais e ameaças durante partidas ranqueadas, apresentando insônia, taquicardia ao abrir o microfone e desejo de abandonar a carreira apesar de ainda amar competir. Qual resposta integra cuidado clínico e responsabilidade institucional?",
      options: [
        "Dizer que toxicidade faz parte da cultura gamer e orientá-la a desenvolver 'casca grossa' sozinha.",
        "Recomendar que abandone o uso de microfone permanentemente para evitar ser reconhecida no servidor.",
        "Oferecer suporte clínico ao estresse traumático/ansioso, plano de segurança/higiene digital e articular políticas antiassédio com a organização e a liga.",
        "Sugerir que responda agressivamente a cada agressor em transmissão ao vivo para desabafar a raiva."
      ],
      correctIndex: 2,
      explanation: "Assédio sistemático e cyberbullying não são problemas individuais de 'falta de resiliência': configuram violência psicológica e estressor ocupacional grave. O psicólogo oferece acolhimento clínico baseado em evidências (regulação autonômica, suporte emocional, protocolo digital protetivo) e atua institucionalmente para acionar canais de moderação, jurídico e salvaguarda da liga/organização (Consenso COI)."
    },
    {
      id: "esp-problema-burnout-esporte-e29",
      difficulty: "dificil",
      question: "No modelo cognitivo-afetivo de Ronald Smith (1986), dois jogadores da mesma equipe de vôlei enfrentam exatamente a mesma temporada exaustiva de 60 jogos: o Jogador A mantém equilíbrio, enquanto o Jogador B desenvolve burnout completo. Qual variável do estágio 2 do modelo de Smith explica de forma decisiva essa divergência?",
      options: [
        "A avaliação cognitiva de desequilíbrio extremo, baixa percepção de controle, perfeccionismo rígido e atribuição de desamparo no Jogador B.",
        "Apenas o número exato de viagens aéreas realizadas pelo clube durante o campeonato.",
        "O modelo de Ronald Smith descarta diferenças individuais de avaliação cognitiva entre colegas de time.",
        "A altura da rede oficial e o regulamento de pontuação dos sets disputados na temporada."
      ],
      correctIndex: 0,
      explanation: "O coração do modelo de Ronald Smith (1986) é cognitivo-afetivo: a mesma demanda situacional gera trajetórias distintas conforme a avaliação cognitiva (appraisal) de ameaça, sobrecarga, falta de controle/autonomia e sentido atribuído, modulados por traços como perfeccionismo disfuncional e ansiedade-traço."
    },
    {
      id: "esp-problema-burnout-esporte-e30",
      difficulty: "dificil",
      question: "Uma equipe de fisiculturismo natural procura um psicólogo porque vários jovens atletas passaram a recorrer secretamente a esteroides anabolizantes após comparação constante com corpos hipermusculosos editados nas redes sociais, manifestando vergonha corporal severa mesmo com baixíssimo percentual de gordura. Qual leitura clínica articula vigorexia e prevenção?",
      options: [
        "Confirmar que o uso de substâncias ilícitas é inevitável em esportes de força e abster-se de intervir.",
        "Identificar vulnerabilidade à dismorfia muscular (vigorexia) amplificada por mídia social; trabalhar imagem corporal, alfabetização midiática e saúde integral.",
        "Orientar os atletas a passar ainda mais tempo avaliando o próprio corpo no espelho para reduzir a dúvida.",
        "Avaliar o problema apenas como falta de conhecimento sobre técnicas avançadas de levantamento de peso."
      ],
      correctIndex: 1,
      explanation: "A exposição contínua a corpos irrealistas/farmacologicamente alterados nas redes sociais intensifica a discrepância corporal percebida e alimenta a dismorfia muscular (vigorexia — Pope et al.), elevando fortemente o risco de abuso de esteroides anabolizantes e transtornos depressivos. A intervenção integra psicoeducação midiática, trabalho cognitivo sobre autoestima contingente ao corpo e encaminhamento clínico quando há transtorno instalado."
    },
    {
      id: "esp-problema-burnout-esporte-e31",
      difficulty: "dificil",
      question: "Durante a pré-temporada, um clube profissional quer implantar um sistema preventivo contra burnout e transtornos mentais sem cair em vigilância punitiva que gere medo de perder a titularidade. Qual desenho ético-metodológico alinha-se ao Consenso do COI (Reardon et al., 2019)?",
      options: [
        "Entregar todos os escores individuais de depressão e burnout diretamente ao presidente para decidir dispensas.",
        "Abolir qualquer rastreio psicológico e aguardar que atletas em sofrimento grave peçam ajuda espontaneamente.",
        "Realizar triagens confidenciais validadas (ex.: SMHAT-1 do COI) sob sigilo clínico, combinadas a monitoramento de carga e acesso desestigmatizado a cuidado.",
        "Publicar gráficos individuais de humor no vestiário para incentivar competição saudável por bem-estar."
      ],
      correctIndex: 2,
      explanation: "O COI desenvolveu a ferramenta padronizada SMHAT-1 (Sport Mental Health Assessment Tool 1) justamente para rastreio preventivo confidencial conduzido por profissionais de saúde qualificados, garantindo rigoroso sigilo (jamais usado para corte ou punição), fluxos claros de encaminhamento clínico e cultura organizacional que protege quem busca cuidado."
    },
    {
      id: "esp-problema-burnout-esporte-e32",
      difficulty: "dificil",
      question: "Um treinador de alto rendimento pergunta ao psicólogo qual é a forma mais eficaz de recuperar um atleta diagnosticado com burnout esportivo moderado já estabelecido (exaustão, baixa realização e forte desvalorização esportiva). Qual estratégia baseada em evidências (Gustafsson; Raedeke; Kellmann) deve ser priorizada?",
      options: [
        "Manter o volume integral de treinos acrescentando frases motivacionais diárias sobre força de vontade.",
        "Obrigar o atleta a competir em mais torneios seguidos para reconquistar a confiança por exposição forçada.",
        "Focar apenas em suplementação energética sem revisar autonomia, relações ou significado do esporte.",
        "Pausa ou redução substancial planejada, recuperação psicofisiológica real, acolhimento clínico e reconstrução gradual da autonomia e do sentido."
      ],
      correctIndex: 3,
      explanation: "Diferente de um cansaço agudo de fim de semana, o burnout estabelecido exige intervenção multidimensional: redução real/pausa estruturada das fontes de sobrecarga (Kellmann), cuidado clínico de eventuais sintomas depressivos/ansiosos, restauração de autonomia e suporte social (Coakley; SDT) e reavaliação serena do vínculo e dos projetos do atleta antes de retomar demandas máximas."
    }
  ]);
})();
