(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. DEPRESSÃO NA TCC (+20: 7 facil, 7 medio, 6 dificil)
  // =========================================================================
  add("tcc-problema-depressao", [
    {
      id: "tcc-problema-depressao-e01",
      difficulty: "facil",
      question: "Durante a sessão, Marcelo afirma: 'Eu sou um peso para todos, não tenho nenhuma qualidade e estrago tudo em que toco'. Na tríade cognitiva negativa da depressão de Aaron Beck (1979), qual vértice essa fala expressa diretamente?",
      options: [
        "Visão negativa do mundo, interpretando o ambiente como hostil e impossível de enfrentar.",
        "Visão negativa do futuro, projetando a continuidade indefinida do sofrimento sem alívio.",
        "Visão negativa de si mesmo, marcada por autodepreciação global, defeito e inadequação.",
        "Crença intermediária condicional, estabelecendo regras rígidas de desempenho no trabalho."
      ],
      correctIndex: 2,
      explanation: "Na tríade cognitiva de Beck et al. (1979), a visão negativa de si envolve atribuir reveses a defeitos internos globais, vendo-se como incapaz, indesejável ou um fardo. Difere dos vértices do mundo (ambiente opressor) e do futuro (desesperança) e das regras condicionais do tipo 'se..., então...'."
    },
    {
      id: "tcc-problema-depressao-e02",
      difficulty: "facil",
      question: "Na Ativação Comportamental para depressão, qual distinção entre anedonia antecipatória e anedonia consumatória explica por que pacientes desistem de atividades antes de experimentá-las?",
      options: [
        "A antecipatória reduz o prazer previsto antes da ação, embora o prazer consumatório possa surgir ao fazer.",
        "A consumatória impede prever prazer futuro, enquanto a antecipatória bloqueia a satisfação durante a tarefa.",
        "Ambas indicam perda permanente da capacidade hedônica, tornando ineficaz o agendamento de atividades.",
        "A antecipatória ocorre apenas em episódios melancólicos graves e responde somente a psicofármacos."
      ],
      correctIndex: 0,
      explanation: "Pesquisas sobre anedonia na depressão (Gard et al.; Martell et al., 2010) mostram que o déficit mais forte costuma estar na previsão de prazer (antecipatória), levando à esquiva prévia; quando o paciente age apesar da baixa previsão, frequentemente relata prazer ou domínio consumatório maior que o esperado."
    },
    {
      id: "tcc-problema-depressao-e03",
      difficulty: "facil",
      question: "Na prática clínica baseada em evidências da TCC para depressão, qual é a principal utilidade da aplicação regular do Inventário de Depressão de Beck (BDI-II) antes das sessões?",
      options: [
        "Substituir a entrevista clínica e a formulação de caso por um escore numérico único de diagnóstico.",
        "Monitorar objetivamente a evolução dos sintomas, ajustar intervenções e rastrear risco de suicídio.",
        "Classificar o paciente em subtipos de personalidade para definir se a terapia deve ser breve ou longa.",
        "Comprovar ao paciente que seus pensamentos negativos são ilógicos mediante pontuações estatísticas."
      ],
      correctIndex: 1,
      explanation: "O BDI-II (Beck, Steer & Brown, 1996; Judith Beck, 2021) fornece medida padronizada da gravidade depressiva semana a semana, orienta a agenda e inclui itens críticos sobre desesperança e ideação suicida. Jamais substitui a avaliação clínica qualitativa nem a aliança terapêutica."
    },
    {
      id: "tcc-problema-depressao-e04",
      difficulty: "facil",
      question: "Na formulação da Ativação Comportamental sistematizada por Christopher Martell, Sona Dimidjian e Ruth Herman-Dunn (2010), o que significa trabalhar 'de fora para dentro' na depressão?",
      options: [
        "Atribuir a causa do episódio depressivo apenas a terceiros, isentando o paciente de escolhas cotidianas.",
        "Priorizar a modificação de crenças centrais da infância antes de propor qualquer mudança na rotina diária.",
        "Aplicar incentivos financeiros externos para condicionar o paciente a cumprir metas profissionais elevadas.",
        "Alterar comportamentos e o contato com reforçadores ambientais para produzir mudanças subsequentes no humor."
      ],
      correctIndex: 3,
      explanation: "Trabalhar 'de fora para dentro' (Martell et al., 2010) significa estruturar ações concretas alinhadas a metas e valores sem esperar melhora interna prévia do humor ou da motivação. Mudanças no comportamento restabelecem reforço positivo natural e modificam gradualmente o estado interno."
    },
    {
      id: "tcc-problema-depressao-e05",
      difficulty: "facil",
      question: "Qual é a função clínica dos 'cartões de enfrentamento' (coping cards) construídos colaborativamente na TCC da depressão segundo Judith Beck?",
      options: [
        "Oferecer acesso rápido a respostas equilibradas e lembretes de ativação quando o humor cai no cotidiano.",
        "Substituir o Registro de Pensamentos Disfuncionais por frases motivacionais genéricas prontas de autoajuda.",
        "Listar todas as distorções cognitivas cometidas pelo paciente na semana para corrigi-las em voz alta.",
        "Servir como registro burocrático das faltas e do cumprimento rigoroso das metas semanais da terapia."
      ],
      correctIndex: 0,
      explanation: "Cartões de enfrentamento (Judith Beck, 2021) condensam sínteses realistas construídas em sessão (respostas a pensamentos automáticos recorrentes, passos de ativação ou lembretes contra a ruminação) para uso imediato quando a sobrecarga emocional dificulta raciocinar no dia a dia."
    },
    {
      id: "tcc-problema-depressao-e06",
      difficulty: "facil",
      question: "Após receber nove avaliações positivas e uma sugestão de ajuste em seu relatório, Carla passa a noite chorando e pensa: 'Meu trabalho está horrível'. Qual distorção cognitiva depressiva está sendo trabalhada no RPD?",
      options: [
        "Personalização excessiva, ao assumir culpa total por falhas administrativas de outros colegas de equipe.",
        "Raciocínio emocional, ao inferir um defeito técnico objetivo unicamente a partir da sensação de tristeza.",
        "Filtro mental (abstração seletiva), ao focar em um único detalhe negativo e ignorar o conjunto favorável.",
        "Leitura mental, ao presumir que todos os gestores desejam demiti-la sem nenhum indício verbal concreto."
      ],
      correctIndex: 2,
      explanation: "Na abstração seletiva ou filtro mental (Beck et al., 1979), o indivíduo seleciona um único aspecto negativo fora de contexto e o utiliza para definir toda a experiência, descartando o panorama amplo. No RPD, examinar a totalidade das evidências corrige esse recorte enviesado."
    },
    {
      id: "tcc-problema-depressao-e07",
      difficulty: "facil",
      question: "Na Terapia Breve de Ativação Comportamental para Depressão (BATD) de Carl Lejuez e colaboradores, por que o planejamento de atividades parte de um levantamento de valores pessoais?",
      options: [
        "Porque atividades escolhidas apenas pelo terapeuta geram habituação mais rápida da fadiga física.",
        "Porque atividades conectadas a valores produzem reforço positivo duradouro e sentido, sustentando a adesão.",
        "Porque listar valores pessoais dispensa o monitoramento diário de humor e o registro de tarefas cumpridas.",
        "Porque valores morais rígidos aumentam a autodisciplina e eliminam a necessidade de metas graduadas."
      ],
      correctIndex: 1,
      explanation: "No protocolo BATD (Lejuez et al., 2011), mapear áreas de vida e valores (relacionamentos, trabalho, lazer, saúde) garante que as atividades agendadas tenham significado genuíno para o paciente, aumentando a probabilidade de contato com reforçadores positivos naturais e sustentáveis."
    },
    {
      id: "tcc-problema-depressao-e08",
      difficulty: "medio",
      question: "Na Ativação Comportamental de Martell e colaboradores (2010), os acrônimos TRAP e TRAC auxiliam o paciente deprimido a modificar padrões evitativos. O que representa essa passagem?",
      options: [
        "Substituir técnicas de relaxamento corporal por reestruturação de crenças nucleares em sete colunas.",
        "Migrar da observação de pensamentos automáticos para o debate lógico de exigências absolutistas.",
        "Aumentar gradualmente o tempo de descanso até eliminar os gatilhos estressores da rotina semanal.",
        "Identificar Gatilho-Resposta-Padrão de Esquiva (TRAP) e trocá-lo por Enfrentamento Alternativo (TRAC)."
      ],
      correctIndex: 3,
      explanation: "Em Martell et al. (2010), TRAP (Trigger, Response, Avoidance Pattern) mapeia como um gatilho e o afeto depressivo levam à esquiva que mantém o problema; TRAC (Trigger, Response, Alternative Coping) substitui a esquiva por uma ação concreta de aproximação e resolução."
    },
    {
      id: "tcc-problema-depressao-e09",
      difficulty: "medio",
      question: "Beatriz, em episódio depressivo após um término, conclui: 'Ninguém nunca vai me amar de verdade porque sou indesejável e chata'. Na classificação de Judith Beck, essa crença central pertence ao domínio de:",
      options: [
        "Desamor, centrado na percepção global de ser indesejável, rejeitável ou indigno de vínculo afetivo.",
        "Desamparo, centrado na avaliação de impotência, vulnerabilidade física e incompetência prática.",
        "Desvalor, centrado exclusivamente na sensação de maldade moral e culpa por prejudicar terceiros.",
        "Padrões inflexíveis, centrado na exigência perfeccionista de alcançar resultados profissionais impecáveis."
      ],
      correctIndex: 0,
      explanation: "Judith Beck (2021) classifica as crenças centrais negativas sobre o self em desamparo (incompetência/fraqueza), desamor (indesejabilidade/rejeição afetiva) e desvalor (defeito moral/indignidade). O núcleo da fala de Beatriz gira em torno de não ser amável ou desejável nos vínculos."
    },
    {
      id: "tcc-problema-depressao-e10",
      difficulty: "medio",
      question: "Um paciente deprimido consegue concluir uma apresentação difícil elogiada pela equipe, mas comenta na sessão: 'Eles só elogiaram por pena de mim; não conta'. Qual distorção e manejo são coerentes com a TCC?",
      options: [
        "Catastrofização; aplicar exposição imaginal ao pior cenário de rejeição profissional futura.",
        "Desqualificação do positivo; usar questionamento socrático e registro de dados para validar a evidência real.",
        "Imperativos ('deveria'); aplicar disputa filosófica rigorosa contra exigências sobre colegas.",
        "Memória supergeneralizada; orientar o paciente a não registrar elogios até sentir orgulho espontâneo."
      ],
      correctIndex: 1,
      explanation: "Na desqualificação do positivo (Beck et al., 1979), o paciente transforma ativamente experiências neutras ou positivas em neutras/negativas ('foi sorte', 'foi pena'), protegendo o esquema depressivo. O terapeuta examina evidências concretas e inclui o fato no Registro de Dados Positivos."
    },
    {
      id: "tcc-problema-depressao-e11",
      difficulty: "medio",
      question: "Quando a depressão coexiste com problemas reais acumulativos (dívidas, sobrecarga familiar, conflito laboral), qual papel cumpre a Terapia de Resolução de Problemas (Nezu, Nezu & D'Zurilla) integrada à TCC?",
      options: [
        "Substituir a avaliação de crenças por conselhos diretivos prontos oferecidos pelo terapeuta em sessão.",
        "Adiar o enfrentamento de pendências práticas até que a reestruturação cognitiva elimine toda tristeza.",
        "Definir o problema concretamente, gerar alternativas, ponderar prós e contras, executar e avaliar.",
        "Treinar o paciente a aceitar passivamente as adversidades financeiras para reduzir a ativação emocional."
      ],
      correctIndex: 2,
      explanation: "A resolução estruturada de problemas (Nezu, Nezu & D'Zurilla) combate o desamparo aprendido e a passividade depressiva: transforma problemas vagos e esmagadores em etapas operacionais — definição clara, tempestade de ideias, escolha de plano viável, execução e revisão de resultados."
    },
    {
      id: "tcc-problema-depressao-e12",
      difficulty: "medio",
      question: "Na TCC para pacientes deprimidos com ideação suicida, por que o 'Plano de Segurança' (Stanley & Brown, 2012) substituiu os antigos 'contratos de não suicídio'?",
      options: [
        "Porque o plano de segurança exige internação compulsória imediata sempre que surge qualquer ideação passiva.",
        "Porque contratos verbais têm maior eficácia clínica, mas geram burocracia excessiva nos prontuários.",
        "Porque o plano de segurança foca apenas em medicação de emergência, dispensando estratégias cognitivas.",
        "Porque contratos não previnem suicídio; o plano lista sinais de alerta, estratégias, rede e contatos de crise."
      ],
      correctIndex: 3,
      explanation: "Contratos de não suicídio carecem de respaldo empírico e podem gerar falsa segurança ao clínico. O Plano de Segurança (Stanley & Brown, 2012) é uma intervenção colaborativa escalonada (sinais de alerta, enfrentamento interno, pessoas/locais de distração, rede de apoio, profissionais e restrição de meios letais)."
    },
    {
      id: "tcc-problema-depressao-e13",
      difficulty: "medio",
      question: "Diante do pensamento automático 'Esqueci de responder à mensagem do meu irmão', o terapeuta pergunta repetidamente 'Se isso for verdade, o que diz sobre você?' até chegar a 'Sou egoísta e indigno de afeto'. Essa técnica é:",
      options: [
        "Seta descendente (flecha descendente), rastreando o significado subjacente até a crença central.",
        "Contínuo cognitivo, posicionando falhas comunicacionais em uma escala gradual de zero a cem por cento.",
        "Gráfico de pizza, repartindo proporcionalmente as causas do atraso na resposta entre os envolvidos.",
        "Experimento comportamental, testando ao vivo como o irmão reagirá após um atraso planejado de resposta."
      ],
      correctIndex: 0,
      explanation: "A técnica da seta descendente (Burns; Beck; Judith Beck) parte de um pensamento automático cotidiano e aprofunda seus pressupostos implícitos ('o que haveria de pior nisso?', 'o que isso significa sobre você?') até revelar a crença central depressiva que sustenta a dor emocional."
    },
    {
      id: "tcc-problema-depressao-e14",
      difficulty: "medio",
      question: "Um paciente deprimido retorna à terceira sessão sem ter realizado o plano de ação combinado (caminhar 10 minutos três vezes na semana). Qual condução é mais fiel à TCC de Judith Beck?",
      options: [
        "Aumentar a meta para 30 minutos diários na semana seguinte para compensar o tempo perdido no protocolo.",
        "Desistir definitivamente de planos de ação entre sessões, pois o paciente demonstrou resistência estrutural.",
        "Explorar colaborativamente barreiras práticas e pensamentos sabotadores, recalibrando a tarefa com empatia.",
        "Interpretar a falha como sabotagem inconsciente ao vínculo e suspender o agendamento de atividades."
      ],
      correctIndex: 2,
      explanation: "Na TCC (Judith Beck, 2021), a não realização de um plano de ação é tratada como dado clínico valioso — jamais como falha moral do paciente. Investigam-se obstáculos concretos, metas superdimensionadas ou pensamentos automáticos ('não vai adiantar nada') para ajustar a graduação da tarefa."
    },
    {
      id: "tcc-problema-depressao-e15",
      difficulty: "dificil",
      question: "Na pesquisa de John Teasdale, Zindel Segal e Mark Williams que embasa a MBCT para depressão recorrente, o que define o conceito de 'reatividade cognitiva'?",
      options: [
        "A incapacidade neurológica permanente de aprender técnicas de reestruturação após múltiplos episódios.",
        "A facilidade com que pequenas quedas de humor reativam rapidamente padrões inteiros de pensamento depressivo.",
        "A resposta de irritabilidade defensiva diante de perguntas socráticas formuladas pelo terapeuta nas sessões.",
        "O aumento da velocidade de processamento executivo durante episódios de tristeza reativa cotidiana."
      ],
      correctIndex: 1,
      explanation: "Segundo a hipótese da ativação diferencial (Teasdale; Segal, Williams & Teasdale, 2002), a cada episódio depressivo fortalece-se a associação entre tristeza leve e redes de pensamentos negativos/ruminação. Assim, na remissão, um dia triste trivial pode reativar em cascata o padrão depressivo (reatividade cognitiva)."
    },
    {
      id: "tcc-problema-depressao-e16",
      difficulty: "dificil",
      question: "Na Terapia Cognitiva Baseada em Mindfulness (MBCT — Segal, Williams & Teasdale, 2002) para prevenção de recaída depressiva, por que o 'modo fazer' (doing mode) voltado às emoções agrava a depressão?",
      options: [
        "Porque o modo fazer impede o paciente de executar atividades práticas simples de autocuidado no cotidiano.",
        "Porque o modo fazer promove aceitação excessiva da tristeza, reduzindo a motivação para buscar ajuda.",
        "Porque o modo fazer desativa completamente a atenção ao corpo, eliminando sinais de fadiga física.",
        "Porque trata a tristeza como um problema a consertar por análise discrepante, disparando ruminação incessante."
      ],
      correctIndex: 3,
      explanation: "O 'modo fazer' funciona bem para problemas externos concretos, mas ao ser aplicado ao próprio estado emocional (comparando o humor atual com o ideal desejado), gera monitoramento de discrepância e ruminação depressiva. A MBCT treina alternar para o 'modo ser', acolhendo a experiência direta sem lutar."
    },
    {
      id: "tcc-problema-depressao-e17",
      difficulty: "dificil",
      question: "Tanto na TCC clássica (Beck) quanto na MBCT (Segal et al.), o 'descentramento' (decentering) tem sido apontado como mecanismo-chave contra recaídas depressivas. O que o caracteriza?",
      options: [
        "Perceber pensamentos e sentimentos depressivos como eventos mentais transitórios, não como fatos literais sobre o eu.",
        "Afastar-se afetivamente das relações interpessoais íntimas para evitar frustrações que disparem tristeza.",
        "Substituir automaticamente todo pensamento negativo por afirmações otimistas antes que alcance a consciência.",
        "Deslocar a responsabilidade pelos sintomas depressivos exclusivamente para desequilíbrios neuroquímicos."
      ],
      correctIndex: 0,
      explanation: "Descentramento (Teasdale et al.; Fresco et al.) é a capacidade metacognitiva de dar um passo atrás e enxergar 'estou tendo o pensamento de que sou um fracasso' como produto transitório da mente, e não como realidade imutável — reduzindo fusão emocional e risco de recaída."
    },
    {
      id: "tcc-problema-depressao-e18",
      difficulty: "dificil",
      question: "Qual achado marcante emergiu do clássico estudo de decomposição de componentes de Neil Jacobson et al. (1996) e do ensaio subsequente de Sona Dimidjian et al. (2006) no tratamento da depressão?",
      options: [
        "A Ativação Comportamental mostrou-se inferior à reestruturação isolada em todos os níveis de gravidade.",
        "Apenas a TCC completa com foco em crenças centrais produziu redução clinicamente significativa do BDI-II.",
        "A Ativação Comportamental alcançou eficácia equivalente à TCC completa e excelente desempenho na depressão grave.",
        "Nenhuma intervenção psicossocial apresentou benefício comparável à farmacoterapia em quadros moderados ou graves."
      ],
      correctIndex: 2,
      explanation: "Jacobson et al. (1996) surpreenderam o campo ao mostrar que a Ativação Comportamental isolada igualou a TCC completa na melhora aguda e prevenção de recaída; Dimidjian et al. (2006) replicaram e mostraram desempenho particularmente robusto da AC na depressão mais grave, impulsionando a AC contemporânea."
    },
    {
      id: "tcc-problema-depressao-e19",
      difficulty: "dificil",
      question: "Na 'Planilha de Crença Central' (Core Belief Worksheet) de Judith Beck aplicada à depressão, qual é a finalidade técnica da coluna 'Evidências que parecem sustentar a crença antiga, MAS com explicação alternativa'?",
      options: [
        "Apagar registros de erros passados para que o paciente foque exclusivamente em conquistas recentes.",
        "Desmontar interpretações distorcidas de eventos reais negativos, mostrando que não provam a crença global.",
        "Reunir provas de que a crença central antiga é estatisticamente verdadeira para treinar aceitação passiva.",
        "Listar críticas feitas por familiares na infância para confrontá-los diretamente em sessões conjuntas."
      ],
      correctIndex: 1,
      explanation: "Na Planilha de Crença Central (Judith Beck, 2021), não basta coletar dados a favor da nova crença; o paciente também revisa fatos que seu viés depressivo usa como 'prova' da crença antiga ('tirei nota baixa, logo sou incapaz') e formula explicações realistas ('estava doente e sem dormir, não prova incapacidade global')."
    },
    {
      id: "tcc-problema-depressao-e20",
      difficulty: "dificil",
      question: "Na Ativação Comportamental contemporânea (Martell et al., 2010), como a análise funcional explica a manutenção de comportamentos depressivos como dormir durante a tarde ou cancelar compromissos?",
      options: [
        "Como expressão de déficit motivacional puramente endógeno, insensível às contingências ambientais imediatas.",
        "Como resultado de reforçamento positivo contínuo oferecido pelo trabalho e pelas redes sociais do paciente.",
        "Como estratégia cognitiva deliberada destinada a economizar energia para realizar o RPD ao final da semana.",
        "Como esquiva mantida por reforço negativo imediato (alívio breve), às custas de perda de reforço positivo futuro."
      ],
      correctIndex: 3,
      explanation: "Para Martell, Dimidjian e Herman-Dunn (2010), cancelar um encontro ou permanecer na cama alivia imediatamente a pressão, a fadiga ou o medo de falhar (reforço negativo), consolidando a esquiva secundária — porém priva o paciente de reforçadores positivos a médio prazo, aprofundando a depressão."
    }
  ]);

  // =========================================================================
  // 2. ANSIEDADE GENERALIZADA (TAG) NA TCC (+20: 7 facil, 7 medio, 6 dificil)
  // =========================================================================
  add("tcc-problema-ansiedade", [
    {
      id: "tcc-problema-ansiedade-e01",
      difficulty: "facil",
      question: "Na formulação clássica de Thomas Borkovec sobre o Transtorno de Ansiedade Generalizada (TAG), qual característica estrutural define a preocupação patológica (worry)?",
      options: [
        "Cadeia predominantemente verbal-linguística voltada ao futuro sobre ameaças incertas e difíceis de controlar.",
        "Sequência de imagens visuais vívidas de memórias traumáticas passadas acompanhadas de flashbacks sensoriais.",
        "Avaliação súbita e catastrófica de palpitações cardíacas interpretadas como sinal imediato de infarto agudo.",
        "Ruminação estritamente retrospectiva sobre perdas irreversíveis associada à redução global da atividade motora."
      ],
      correctIndex: 0,
      explanation: "Borkovec et al. (1998, 2004) caracterizaram a preocupação no TAG como atividade predominantemente verbal ('e se...'), prospectiva e marcada por incontrolabilidade percebida. Difere das imagens traumáticas intrusivas do TEPT, da catastrofização somática do pânico e da ruminação retrospectiva depressiva."
    },
    {
      id: "tcc-problema-ansiedade-e02",
      difficulty: "facil",
      question: "No protocolo cognitivo-comportamental de Michel Dugas e Melisa Robichaud (2007) para o TAG, quais quatro fatores articulam-se na manutenção do transtorno?",
      options: [
        "Atenção autofocada, imagem de observador, processamento antecipatório e autópsia pós-evento.",
        "Intolerância à incerteza, crenças positivas sobre preocupar-se, orientação negativa a problemas e esquiva cognitiva.",
        "Hiper-responsabilidade moral, fusão pensamento-ação, perfeccionismo rígido e rituais motores de checagem.",
        "Sensibilidade à ansiedade, hipervigilância cardíaca, esquiva agorafóbica e busca de sinais físicos de escape."
      ],
      correctIndex: 1,
      explanation: "O modelo de Dugas e Robichaud (2007) situa a Intolerância à Incerteza (IU) no centro do TAG, interagindo com crenças positivas sobre a utilidade da preocupação, orientação negativa para problemas e esquiva cognitiva. Os distratores descrevem os modelos do TAS, TOC e Transtorno de Pânico."
    },
    {
      id: "tcc-problema-ansiedade-e03",
      difficulty: "facil",
      question: "Para psicoeducar pacientes com TAG sobre a Intolerância à Incerteza, Michel Dugas propõe a metáfora da 'alergia psicológica à incerteza'. O que essa metáfora ilustra?",
      options: [
        "Que a incerteza decorre de uma sensibilidade imunológica hereditária que exige medicação antialérgica adjuvante.",
        "Que o paciente com TAG consegue tolerar riscos graves, mas reage somente a problemas financeiros de alto impacto.",
        "Que mesmo uma dose minúscula de dúvida ou risco residual dispara uma reação ansiosa intensa e desproporcional.",
        "Que a única forma segura de tratar o TAG é construir rotinas totalmente previsíveis e livres de imprevistos."
      ],
      correctIndex: 2,
      explanation: "Na metáfora de Dugas e Robichaud (2007), assim como alguém alérgico reage de forma violenta a traços mínimos de pólen, o paciente com TAG reage com alarme máximo à menor margem de dúvida. Por isso, a TCC treina aumentar a tolerância à incerteza, e não tentar eliminá-la."
    },
    {
      id: "tcc-problema-ansiedade-e04",
      difficulty: "facil",
      question: "Henrique preocupa-se com a renovação do contrato de trabalho e, logo em seguida, entra em desespero pensando: 'Essa preocupação incessante vai me enlouquecer e destruir minha saúde'. No modelo de Wells para o TAG, essa segunda camada é:",
      options: [
        "Preocupação produtiva orientada à solução imediata de uma ameaça trabalhista concreta.",
        "Orientação positiva para problemas voltada a antecipar alternativas de recolocação profissional.",
        "Esquiva comportamental manifesta destinada a interromper o contato com colegas do setor.",
        "Preocupação Tipo 2 (metapreocupação), disparada por crenças metacognitivas negativas sobre preocupar-se."
      ],
      correctIndex: 3,
      explanation: "No modelo metacognitivo do TAG (Wells, 2009), preocupar-se com o contrato é Preocupação Tipo 1, enquanto preocupar-se com os supostos danos ou incontrolabilidade do próprio ato de preocupar-se ('vou enlouquecer') constitui a Preocupação Tipo 2 (metapreocupação), principal motor da escalada de angústia no TAG."
    },
    {
      id: "tcc-problema-ansiedade-e05",
      difficulty: "facil",
      question: "Quais instrumentos psicométricos breves são amplamente empregados na TCC do TAG para avaliar gravidade geral dos sintomas e intensidade da preocupação patológica ao longo do tratamento?",
      options: [
        "A escala GAD-7 (rastreio e gravidade do TAG) e o Penn State Worry Questionnaire (PSWQ, foco na preocupação).",
        "A escala Y-BOCS (rituais compulsivos) e o Diário do Sono padronizado para eficiência noturna.",
        "O Inventário de Agorafobia (MI) e o Questionário de Crenças Disfuncionais sobre o Sono (DBAS-16).",
        "A Escala de Ansiedade Social de Liebowitz (LSAS) e a Escala de Desesperança de Beck isoladamente."
      ],
      correctIndex: 0,
      explanation: "A GAD-7 (Spitzer et al., 2006) monitora sintomas nucleares do TAG nas últimas duas semanas, enquanto o PSWQ (Meyer et al., 1990) mensura a frequência, generalidade e incontrolabilidade da preocupação — formando o par clássico de monitoramento clínico baseado em evidências no TAG."
    },
    {
      id: "tcc-problema-ansiedade-e06",
      difficulty: "facil",
      question: "Na psicoeducação inicial da TCC para o TAG, qual diferenciação ajuda o paciente a compreender por que sua preocupação crônica não equivale a um planejamento produtivo?",
      options: [
        "O planejamento gera tensão muscular intensa, enquanto a preocupação crônica ocorre em estado de relaxamento.",
        "O planejamento conduz a decisões concretas e encerra-se; a preocupação gira em 'e se...' sem conclusão prática.",
        "O planejamento evita pensar em riscos reais, enquanto a preocupação analisa probabilidades com rigor objetivo.",
        "A preocupação crônica garante proteção real contra tragédias futuras, enquanto o planejamento apenas reduz culpa."
      ],
      correctIndex: 1,
      explanation: "Pacientes com TAG frequentemente confundem preocupar-se com planejar (Leahy, 2005; Dugas & Robichaud, 2007). Enquanto o planejamento define critérios, escolhe uma ação concreta e para, a preocupação patológica recicla cenários hipotéticos ('e se der errado?') sem encerramento nem ação eficaz."
    },
    {
      id: "tcc-problema-ansiedade-e07",
      difficulty: "facil",
      question: "No modelo do TAG de Dugas e Robichaud (2007), o que caracteriza especificamente a 'orientação negativa para problemas' (negative problem orientation)?",
      options: [
        "A ausência de inteligência prática ou de conhecimento técnico sobre como listar soluções para problemas.",
        "A tendência otimista de ignorar problemas cotidianos reais até que se transformem em crises urgentes.",
        "O conjunto de crenças de que problemas são ameaças terríveis, de que se é incapaz de resolvê-los e de pessimismo.",
        "A decisão consciente de delegar todas as tarefas domésticas a terceiros por desinteresse pela rotina."
      ],
      correctIndex: 2,
      explanation: "Pesquisas de Dugas e colaboradores demonstraram que pacientes com TAG geralmente possuem boas habilidades de resolução de problemas, mas falham na orientação ao problema: enxergam contratempos como ameaças, duvidam de sua autoeficácia e antecipam fracasso, o que dispara frustração e procrastinação."
    },
    {
      id: "tcc-problema-ansiedade-e08",
      difficulty: "medio",
      question: "No protocolo de Dugas e Robichaud (2007) para o TAG, após mapear comportamentos de busca de certeza, o terapeuta propõe que Fernanda envie um e-mail rotineiro lendo apenas uma vez e escolha um filme sem consultar avaliações. Qual é o objetivo clínico dessa intervenção?",
      options: [
        "Treinar velocidade executiva no trabalho para aumentar a produtividade semanal de Fernanda.",
        "Provar matematicamente a Fernanda que nunca ocorrem erros de digitação em e-mails profissionais.",
        "Reduzir o tempo de exposição às telas eletrônicas para melhorar exclusivamente a latência do sono.",
        "Realizar experimentos comportamentais de tolerância à incerteza, testando crenças sobre abrir mão de garantias."
      ],
      correctIndex: 3,
      explanation: "Na TCC do TAG baseada na Intolerância à Incerteza (Dugas & Robichaud, 2007), experimentos comportamentais 'agindo como se tolerasse a incerteza' expõem gradualmente o paciente a pequenas dúvidas cotidianas sem checagens excessivas, demonstrando que o desconforto diminui e a catástrofe prevista não ocorre."
    },
    {
      id: "tcc-problema-ansiedade-e09",
      difficulty: "medio",
      question: "Um paciente com TAG reluta em reduzir a preocupação porque acredita: 'Se eu não me preocupar com minha família, significa que sou negligente e egoísta'. Qual intervenção é indicada no protocolo de Dugas para essas crenças positivas?",
      options: [
        "Examinar evidências e o papel do 'advogado da preocupação', testando se cuidado exige sofrimento ansioso.",
        "Concordar integralmente com a crença para preservar o vínculo e manter as preocupações sobre a família.",
        "Aplicar supressão imediata de pensamento sempre que o paciente lembrar dos filhos durante o expediente.",
        "Iniciar exposição interoceptiva com hiperventilação para dessensibilizar a culpa ligada aos cuidados parentais."
      ],
      correctIndex: 0,
      explanation: "No protocolo de Dugas e Robichaud (2007), crenças positivas sobre a preocupação ('ser preocupado = ser amoroso/responsável') são avaliadas por questionamento socrático, balanço de custos/benefícios e o exercício do 'advogado', diferenciando cuidado ativo e afetuoso de preocupação ansiosa estéril."
    },
    {
      id: "tcc-problema-ansiedade-e10",
      difficulty: "medio",
      question: "Ao aplicar o treino de resolução de problemas no TAG (Dugas & Robichaud), por que o clínico intervém primeiro na 'orientação para o problema' antes de treinar etapas mecânicas de geração de soluções?",
      options: [
        "Porque o paciente com TAG deve primeiro eliminar todas as preocupações hipotéticas antes de resolver problemas reais.",
        "Porque o bloqueio central não é falta de habilidade técnica, mas ver problemas como ameaças e duvidar de si.",
        "Porque a etapa de geração de soluções é contraindicada no TAG por estimular cadeias intermináveis de 'e se...'.",
        "Porque somente após alterar crenças centrais da infância o paciente consegue listar prós e contras de uma decisão."
      ],
      correctIndex: 1,
      explanation: "Diferente do que se supunha, estudos de Dugas mostraram que adultos com TAG dominam bem as etapas racionais de resolução de problemas; porém, sua orientação negativa (baixa tolerância à frustração, visão de ameaça e autoeficácia rebaixada) trava a execução. Trabalhar essa postura destrava a ação."
    },
    {
      id: "tcc-problema-ansiedade-e11",
      difficulty: "medio",
      question: "Ao elaborar um roteiro de exposição imaginal para uma preocupação nuclear hipotética no TAG (ex.: falência futura da empresa), qual regra técnica assegura eficácia no protocolo de Dugas e Robichaud?",
      options: [
        "Redigir na terceira pessoa e concluir o texto com um desfecho tranquilizador para encerrar a sessão em calma.",
        "Mudar rapidamente de tema caso o desconforto emocional ultrapasse 50/100 para evitar ativação excessiva.",
        "Escrever em primeira pessoa no tempo presente, com detalhes vívidos, sem incluir estratégias de neutralização.",
        "Substituir as imagens mentais por argumentos lógicos probabilísticos enquanto lê o texto em voz baixa."
      ],
      correctIndex: 2,
      explanation: "Na exposição imaginal para o TAG (Dugas & Robichaud, 2007; Craske & Barlow), o roteiro deve ser escrito em 1ª pessoa, no presente e com detalhes sensoriais/emocionais vívidos — evitando neutralizações ou finais tranquilizadores ('mas no fim tudo deu certo'), que funcionariam como esquiva cognitiva."
    },
    {
      id: "tcc-problema-ansiedade-e12",
      difficulty: "medio",
      question: "No TAG, por que estratégias de 'esquiva cognitiva' — como tentar banir pensamentos ruins, distrair-se freneticamente ou manter tudo em nível abstrato — perpetuam a ansiedade crônica?",
      options: [
        "Porque aumentam o tônus vagal parassimpático e eliminam a motivação para buscar auxílio psicoterápico.",
        "Porque destroem a memória de trabalho executiva, impedindo que o paciente compreenda psicoeducação simples.",
        "Porque produzem habituação excessivamente rápida ao perigo, mascarando a necessidade de exposição in vivo.",
        "Porque geram efeito rebote das intrusões e impedem o processamento emocional completo do cenário temido."
      ],
      correctIndex: 3,
      explanation: "Tanto no modelo de Borkovec quanto no de Dugas e Robichaud (2007), a esquiva cognitiva (supressão de pensamento, distração ansiosa, substituição de imagens por abstrações verbais) provoca retorno paradoxal dos pensamentos temidos e bloqueia a extinção/aprendizagem corretiva sobre a ameaça."
    },
    {
      id: "tcc-problema-ansiedade-e13",
      difficulty: "medio",
      question: "No manejo do TAG, pacientes com alta Intolerância à Incerteza exibem frequentemente dois polos comportamentais opostos diante de decisões cotidianas. Qual alternativa descreve corretamente esses dois polos?",
      options: [
        "Comportamentos de abordagem excessiva (hiperchecagem, pesquisa exaustiva) e de esquiva (procrastinação, indecisão).",
        "Comportamentos de compulsão de simetria motora e comportamentos de isolamento agorafóbico em transportes.",
        "Comportamentos de restrição voluntária do sono e comportamentos de ensaio mental de discursos em público.",
        "Comportamentos de ativação comportamental elevada e comportamentos de desapego atencional contemplativo."
      ],
      correctIndex: 0,
      explanation: "Dugas e Robichaud (2007) destacam que a intolerância à incerteza se expressa tanto por excesso de busca de controle/certeza (pesquisar exaustivamente, reler, perguntar a vários amigos, microgerenciar) quanto por evitação ativa (procrastinar tarefas, adiar decisões, evitar compromissos novos)."
    },
    {
      id: "tcc-problema-ansiedade-e14",
      difficulty: "medio",
      question: "Qual é o objetivo central do Relaxamento Aplicado (Applied Relaxation), sistematizado por Lars-Göran Öst e validado como componente eficaz na TCC do TAG?",
      options: [
        "Praticar sessenta minutos de relaxamento deitado todas as noites como única intervenção do tratamento.",
        "Detectar sinais precoces de tensão e preocupação e aplicar relaxamento rápido sob pista no cotidiano.",
        "Induzir relaxamento profundo antes de cada preocupação para impedir definitivamente que pensamentos surjam.",
        "Substituir a exposição imaginal e a tolerância à incerteza sempre que houver insônia inicial comórbida."
      ],
      correctIndex: 1,
      explanation: "O Relaxamento Aplicado de Öst (1987) progride do relaxamento muscular progressivo completo até o relaxamento rápido (20–30 segundos) acionado por uma palavra-pista assim que o paciente detecta sinais precoces de tensão muscular ou disparo da cadeia de preocupação no dia a dia."
    },
    {
      id: "tcc-problema-ansiedade-e15",
      difficulty: "dificil",
      question: "Segundo a Teoria da Evitação Cognitiva da Preocupação formulada por Thomas Borkovec e colaboradores (1994, 2004), qual função paradoxal a preocupação verbal desempenha no TAG?",
      options: [
        "Ela amplifica voluntariamente imagens catastróficas vívidas para acelerar a extinção emocional na amígdala.",
        "Ela aumenta drasticamente a variabilidade da frequência cardíaca, protegendo o organismo contra estresse agudo.",
        "Ela substitui imagens aversivas por pensamento verbal abstrato, amortecendo picos somáticos mas travando a extinção.",
        "Ela atua exclusivamente como resposta secundária à insônia crônica, desaparecendo quando o sono é regularizado."
      ],
      correctIndex: 2,
      explanation: "Borkovec et al. (2004) demonstraram que imagens mentais provocam ativação autonômica muito maior que o pensamento verbal abstrato. Ao preocupar-se verbalmente, o indivíduo com TAG esquiva-se de imagens emocionais intensas (reforço negativo sutil), mas bloqueia o processamento emocional completo da ameaça (Foa & Kozak)."
    },
    {
      id: "tcc-problema-ansiedade-e16",
      difficulty: "dificil",
      question: "O Modelo de Contraste Emocional (Contrast Avoidance Model), proposto por Michelle Newman e Sandra Llera (2011) para o TAG, revisou a hipótese clássica de Borkovec ao demonstrar que a preocupação crônica:",
      options: [
        "Elimina completamente emoções negativas durante o dia, explicando por que pacientes com TAG sentem-se calmos.",
        "Reduz a reatividade emocional apenas quando combinada ao uso contínuo de relaxamento muscular progressivo.",
        "Decorre de incapacidade biológica de sentir emoções positivas mesmo em contextos seguros e agradáveis.",
        "Mantém afeto negativo basal para evitar o choque brusco (contraste) de passar de um estado calmo a uma emoção ruim."
      ],
      correctIndex: 3,
      explanation: "Newman e Llera (2011) mostraram que a preocupação na verdade gera e sustenta emoção negativa — não a evita. Sua função reforçadora é impedir um 'contraste emocional negativo' abrupto (ser pego de surpresa relaxado por uma má notícia), o que explica por que pacientes com TAG temem relaxar ou desfrutar de momentos bons."
    },
    {
      id: "tcc-problema-ansiedade-e17",
      difficulty: "dificil",
      question: "Durante um treino de relaxamento na TCC para o TAG, um paciente refere súbito aumento de aflição e pensa: 'Se eu baixar a guarda e relaxar agora, algo ruim vai me pegar desprevenido'. Esse fenômeno conhecido na literatura do TAG é:",
      options: [
        "Ansiedade induzida pelo relaxamento (RIA), ligada ao medo de perder vigilância e ao contraste emocional negativo.",
        "Prova de contraindicação absoluta de toda intervenção cognitivo-comportamental para o quadro de TAG.",
        "Sinal inequívoco de transtorno de pânico noturno encoberto exigindo interrupção imediata da terapia.",
        "Efeito colateral esperado da técnica de resolução estruturada de problemas quando aplicada a finanças."
      ],
      correctIndex: 0,
      explanation: "A Ansiedade Induzida pelo Relaxamento (Heide & Borkovec, 1983; Newman & Llera, 2011) é frequente no TAG: relaxar gera sensação de vulnerabilidade ('baixar a guarda') e eleva o temor de um contraste negativo súbito. Na TCC, esse receio é psicoeducado e tratado como alvo de exposição gradual a estados calmos/positivos."
    },
    {
      id: "tcc-problema-ansiedade-e18",
      difficulty: "dificil",
      question: "Na Terapia Metacognitiva (MCT) de Adrian Wells (2009) aplicada especificamente ao TAG, qual ordem estratégica de intervenção sobre as crenças metacognitivas maximiza a eficácia clínica?",
      options: [
        "Desafiar primeiro o conteúdo das preocupações Tipo 1, depois crenças positivas e por último o adiamento.",
        "Desafiar primeiro metacrenças negativas de incontrolabilidade, depois as de perigo e, então, as positivas.",
        "Desafiar primeiro metacrenças positivas de utilidade, deixando a incontrolabilidade para a prevenção de recaída.",
        "Aplicar somente exposição imaginal ao pior cenário antes de abordar qualquer crença sobre o próprio pensar."
      ],
      correctIndex: 1,
      explanation: "No protocolo de MCT para o TAG (Wells, 2009), desmontar primeiro a metacrença negativa de incontrolabilidade (via Detached Mindfulness e adiamento da preocupação) devolve senso de agência e alivia a metapreocupação; só depois abordam-se as metacrenças de perigo e, em seguida, as metacrenças positivas sobre preocupar-se."
    },
    {
      id: "tcc-problema-ansiedade-e19",
      difficulty: "dificil",
      question: "No protocolo metacognitivo de Wells (2009) para o TAG, uma paciente acredita firmemente: 'Se eu não interromper minhas preocupações, vou perder o controle e enlouquecer na hora'. Qual experimento comportamental em sessão desafia diretamente essa crença?",
      options: [
        "Conduzir um relaxamento profundo imediato para provar que a paciente consegue manter a mente vazia por dez minutos.",
        "Listar estatísticas epidemiológicas de esquizofrenia para convencer verbalmente a paciente de que não enlouquecerá.",
        "Propor um experimento de 'tentar enlouquecer' preocupando-se ao máximo por alguns minutos em sessão e checar o efeito.",
        "Orientar a paciente a suprimir todo pensamento sobre trabalho durante 48 horas e anotar quantas vezes falhou."
      ],
      correctIndex: 2,
      explanation: "Wells (2009) utiliza o experimento paradoxal de perda de controle no TAG: convidar a paciente a intensificar voluntariamente a preocupação em sessão para tentar 'enlouquecer' ou 'perder o controle'. Constatar que o colapso previsto não acontece invalida empiricamente a metacrença negativa de perigo."
    },
    {
      id: "tcc-problema-ansiedade-e20",
      difficulty: "dificil",
      question: "Na avaliação refinada da Intolerância à Incerteza no TAG (escala IUS-12 de Carleton et al.), qual distinção orienta a personalização dos experimentos comportamentais no protocolo de Dugas?",
      options: [
        "IU primária (genética imutável) versus IU secundária (aprendida exclusivamente no ambiente escolar).",
        "IU somática (medo de taquicardia) versus IU interpessoal (medo de ruborizar diante de plateias).",
        "IU consciente (relatada em sessão) versus IU inconsciente (acessível apenas por associação livre).",
        "IU prospectiva (ânsia por previsibilidade e hiperchecagem) versus IU inibitória (paralisia e esquiva diante da dúvida)."
      ],
      correctIndex: 3,
      explanation: "A escala IUS-12 (Carleton et al., 2007) decompõe a Intolerância à Incerteza em dois fatores: IU prospectiva (desejo intenso de previsibilidade que motiva planejamento excessivo e busca de certeza) e IU inibitória (paralisia comportamental e evitação frente à incerteza), orientando alvos comportamentais precisos no TAG."
    }
  ]);

  // =========================================================================
  // 3. TRANSTORNO DE PÂNICO & AGORAFOBIA NA TCC (+26: 9 facil, 9 medio, 8 dificil)
  // =========================================================================
  add("tcc-problema-panico", [
    {
      id: "tcc-problema-panico-e01",
      difficulty: "facil",
      question: "Muitos pacientes relatam que seus ataques de pânico surgem 'completamente do nada'. Como o modelo cognitivo de David M. Clark (1986) explica esses ataques aparentemente inesperados?",
      options: [
        "Variações internas sutis (calor, fadiga, palpitação leve ou pensamento fugaz) são rapidamente catastrofizadas.",
        "Eles provam ausência total de gatilhos internos, decorrendo apenas de falhas elétricas cardíacas silenciosas.",
        "Eles ocorrem somente quando o paciente está em locais agorafóbicos lotados com estímulos visuais intensos.",
        "Eles resultam exclusivamente de traumas infantis reprimidos sem relação com percepções corporais atuais."
      ],
      correctIndex: 0,
      explanation: "Clark (1986) esclareceu que ataques percebidos como 'do nada' geralmente partem de gatilhos internos discretos — como uma extrassístole benigna, mudança postural, digestão, cafeína ou um pensamento veloz — detectados pela hipervigilância e imediatamente interpretados como ameaça mortal."
    },
    {
      id: "tcc-problema-panico-e02",
      difficulty: "facil",
      question: "O que caracteriza a 'ansiedade antecipatória' no Transtorno de Pânico e qual é o seu papel na manutenção do quadro entre um ataque e outro?",
      options: [
        "É o medo específico de receber avaliações negativas ao falar em público perante pessoas desconhecidas.",
        "É o estado crônico de apreensão diante da chance de sofrer novos ataques, elevando a vigilância corporal.",
        "É a tristeza persistente sentida após noites mal dormidas que reduz o interesse por lazeres sociais.",
        "É o alívio fisiológico imediato obtido logo após abandonar um ambiente agorafóbico lotado."
      ],
      correctIndex: 1,
      explanation: "No Transtorno de Pânico (Barlow & Craske, 2007; Clark & Beck, 2012), o medo persistente de ter um novo ataque mantém o organismo em alerta basal elevado e hipervigilância somática, facilitando a detecção de sensações normais que reiniciam o ciclo do pânico e ampliam a esquiva agorafóbica."
    },
    {
      id: "tcc-problema-panico-e03",
      difficulty: "facil",
      question: "No protocolo Controle do Pânico (PCT) de David Barlow e Michelle Craske (2007), qual é a utilidade clínica do automonitoramento estruturado em um 'Registro de Ataques de Pânico'?",
      options: [
        "Substituir o acompanhamento cardiológico inicial para descartar doenças clínicas orgânicas.",
        "Treinar o paciente a prever exatamente o minuto em que o próximo ataque ocorrerá para poder fugir antes.",
        "Desenvolver observação objetiva de gatilhos, sintomas, pensamentos e duração real, reduzindo a catastrofização.",
        "Comprovar que todos os ataques duram horas ininterruptas caso o paciente não tome medicação de resgate."
      ],
      correctIndex: 2,
      explanation: "O automonitoramento (Barlow & Craske, 2007) substitui memórias globais catastróficas ('fiquei à beira da morte a tarde toda') por registros objetivos de início, pico, sintomas, cognições e término, promovendo distanciamento observacional e fornecendo dados concretos para a reestruturação e exposições."
    },
    {
      id: "tcc-problema-panico-e04",
      difficulty: "facil",
      question: "Qual exercício clássico de exposição interoceptiva (Barlow & Craske, 2007) é especialmente indicado para pacientes com pânico que temem sensações de desrealização ou despersonalização?",
      options: [
        "Correr rapidamente no lugar por dois minutos para elevar a frequência cardíaca e a sudorese.",
        "Respirar por um canudo estreito por um minuto para simular sensação de aperto torácico e dispneia.",
        "Usar casaco grosso em ambiente aquecido para reproduzir ondas de calor e desconforto térmico.",
        "Fixar o olhar sem piscar em um ponto na parede ou no próprio reflexo no espelho por um a dois minutos."
      ],
      correctIndex: 3,
      explanation: "No protocolo PCT (Barlow & Craske, 2007), fixar o olhar em um ponto fixo, luz fluorescente ou no próprio reflexo no espelho induz de modo seguro leve desrealização/estranhamento perceptivo, permitindo testar e desconfirmar a previsão catastrófica 'estou enlouquecendo ou perdendo contato com a realidade'."
    },
    {
      id: "tcc-problema-panico-e05",
      difficulty: "facil",
      question: "Um paciente com Transtorno de Pânico teme principalmente tontura e sensação de cabeça leve por acreditar que vai desmaiar. Após triagem médica, qual exercício interoceptivo reproduz diretamente esse sintoma em sessão?",
      options: [
        "Girar em uma cadeira giratória ou balançar a cabeça de um lado para o outro por trinta a sessenta segundos.",
        "Manter os olhos fechados em silêncio absoluto praticando relaxamento muscular progressivo por vinte minutos.",
        "Evitar levantar-se rapidamente da cama e caminhar sempre segurando nas paredes durante a semana.",
        "Anotar pensamentos preocupantes sobre saúde financeira para analisá-los em uma janela fixa à tarde."
      ],
      correctIndex: 0,
      explanation: "Girar na cadeira giratória ou balançar a cabeça lateralmente (Barlow & Craske, 2007) estimula o sistema vestibular de maneira segura, eliciando tontura semelhante à do pânico para que o paciente comprove empiricamente que a sensação é desagradável, porém inofensiva e não leva a desmaio."
    },
    {
      id: "tcc-problema-panico-e06",
      difficulty: "facil",
      question: "Para uma paciente com pânico que interpreta coração acelerado e calor súbito como indício imediato de colapso cardíaco, qual tarefa interoceptiva (após liberação médica) testa essa crença de forma direta?",
      options: [
        "Permanecer em repouso absoluto monitorando continuamente o pulso em um relógio inteligente.",
        "Correr no lugar ou subir escadas por um minuto para provocar taquicardia e calor sem recorrer a proteções.",
        "Respirar lentamente contando até dez antes de qualquer esforço físico para impedir elevação do pulso.",
        "Evitar ambientes quentes e atividades físicas moderadas até que a ansiedade desapareça espontaneamente."
      ],
      correctIndex: 1,
      explanation: "Correr no lugar, subir degraus ou vestir agasalho em sala aquecida (Barlow & Craske, 2007) elicia taquicardia e calor de forma deliberada. Ao atravessar a sensação sem fugir nem checar o pulso, a paciente viola a expectativa de que coração acelerado equivale a infarto iminente."
    },
    {
      id: "tcc-problema-panico-e07",
      difficulty: "facil",
      question: "Na agorafobia associada ao Transtorno de Pânico, por que sair de casa apenas acompanhado de uma 'pessoa segura' (como o cônjuge ou a mãe) atua como fator mantenedor do quadro?",
      options: [
        "Porque o acompanhante aumenta objetivamente a ativação fisiológica simpática durante deslocamentos urbanos.",
        "Porque pessoas próximas costumam induzir intencionalmente ataques de pânico para controlar o paciente.",
        "Porque o acompanhante funciona como sinal de segurança, impedindo o paciente de testar que sobrevive sozinho.",
        "Porque a presença de familiares é incompatível com o modelo cognitivo de interpretação de sensações físicas."
      ],
      correctIndex: 2,
      explanation: "A 'pessoa segura' (Clark & Beck, 2012; Barlow & Craske, 2007) opera como comportamento/sinal de segurança clássico na agorafobia: o paciente atribui a ausência de tragédia à proteção do acompanhante ('só não morri porque ela estava ali para chamar socorro'), mantendo intacta a crença de vulnerabilidade."
    },
    {
      id: "tcc-problema-panico-e08",
      difficulty: "facil",
      question: "Beatriz parou de tomar café, abandonou a academia, evita filmes de suspense e toma banhos apenas mornos para que seu coração não acelere. Na TCC do Transtorno de Pânico, esse padrão chama-se:",
      options: [
        "Higiene autonômica preventiva recomendada para estabilizar a variabilidade cardíaca basal.",
        "Esquiva cognitiva voltada à supressão de pensamentos intrusivos ego-distônicos de caráter moral.",
        "Acomodação familiar secundária mantida por reforçamento positivo de familiares protetores.",
        "Esquiva interoceptiva naturalista, evitando atividades cotidianas que geram sensações físicas benignas."
      ],
      correctIndex: 3,
      explanation: "A esquiva interoceptiva naturalista (Barlow & Craske, 2007) abrange evitar exercícios, cafeína, calor, emoções fortes ou relações sexuais por produzirem sensações corporais semelhantes às do pânico. Reintroduzir gradualmente essas atividades é parte fundamental da generalização na TCC."
    },
    {
      id: "tcc-problema-panico-e09",
      difficulty: "facil",
      question: "Quais instrumentos padronizados são amplamente usados na TCC para avaliar gravidade do Transtorno de Pânico e amplitude da esquiva agorafóbica ao longo do tratamento?",
      options: [
        "A Escala de Gravidade do Transtorno de Pânico (PDSS) e o Inventário de Mobilidade para Agorafobia (MI).",
        "O Inventário de Obsessões de Yale-Brown (Y-BOCS) e a Escala de Crenças sobre o Sono (DBAS-16).",
        "O Penn State Worry Questionnaire (PSWQ) e a Escala de Intolerância à Incerteza (IUS-12) isoladamente.",
        "A Escala de Ansiedade Social de Liebowitz (LSAS) e o Índice de Gravidade da Insônia (ISI)."
      ],
      correctIndex: 0,
      explanation: "A PDSS (Shear et al., 1997) avalia frequência, angústia, ansiedade antecipatória e prejuízo dos ataques de pânico, enquanto o Mobility Inventory for Agoraphobia (MI — Chambless et al., 1985) mapeia a esquiva de locais sozinho e acompanhado, orientando diretamente a hierarquia de exposição."
    },
    {
      id: "tcc-problema-panico-e10",
      difficulty: "medio",
      question: "No modelo etiológico de David Barlow (2002) para o Transtorno de Pânico, qual sequência explica a transição de um primeiro ataque isolado para o transtorno instalado?",
      options: [
        "Trauma social infantil -> atenção autofocada -> imagem de observador -> processamento pós-evento.",
        "Alarme falso inicial sob estresse -> condicionamento interoceptivo (alarmes aprendidos) -> apreensão ansiosa.",
        "Intolerância à incerteza -> preocupação verbal abstrata -> esquiva de imagens -> contraste emocional negativo.",
        "Privação de sono aguda -> ampliação do tempo na cama -> perda de pressão homeostática -> insônia crônica."
      ],
      correctIndex: 1,
      explanation: "Barlow (2002) descreve a interação entre vulnerabilidades biológica e psicológica levando a um primeiro 'alarme falso' (ataque inicial sob estresse); a partir dele, sensações somáticas tornam-se 'alarmes aprendidos' via condicionamento interoceptivo, alimentando apreensão ansiosa e esquiva."
    },
    {
      id: "tcc-problema-panico-e11",
      difficulty: "medio",
      question: "Na psicoeducação fisiológica do Transtorno de Pânico, como a TCC explica a ocorrência de tontura, visão turva e formigamento nas mãos durante um ataque com respiração rápida e superficial?",
      options: [
        "Como indício de obstrução coronariana aguda transitória que exige uso imediato de vasodilatador sublingual.",
        "Como queda drástica dos níveis de oxigênio sanguíneo (hipóxia severa) que ameaça causar asfixia iminente.",
        "Como efeito benigno da hiperventilação (queda de CO2 / hipocapnia) alterando brevemente o pH e o fluxo cerebral.",
        "Como consequência direta de lesão neurológica reversível nos nervos periféricos das extremidades superiores."
      ],
      correctIndex: 2,
      explanation: "Ao contrário do medo de sufocar por 'falta de oxigênio', hiperventilar elimina CO2 em excesso (hipocapnia), elevando levemente o pH sanguíneo e causando leve vasoconstrição cerebral e menor liberação tecidual de O2 — o que produz tontura, parestesia e irrealidade benignas e reversíveis (Clark, 1986; Barlow & Craske, 2007)."
    },
    {
      id: "tcc-problema-panico-e12",
      difficulty: "medio",
      question: "Rafael teme que suas pernas 'falhem e ele desabe no chão' no shopping; por isso, caminha contraindo rigidamente as coxas e apoiando-se em vitrines. Qual experimento comportamental de Clark testa diretamente essa proteção?",
      options: [
        "Evitar o shopping por um mês enquanto fortalece a musculatura das pernas na fisioterapia.",
        "Permanecer sentado em um banco do shopping medindo a pressão arterial a cada cinco minutos.",
        "Caminhar no shopping usando muletas discretas para verificar se o medo antecipatório diminui.",
        "Comparar caminhar tenso apoiado em vitrines com caminhar solto, sem apoio, até fletindo levemente os joelhos."
      ],
      correctIndex: 3,
      explanation: "No protocolo cognitivo de Clark (1996) e Salkovskis, experimentos comportamentais contrastantes comparam manter versus abandonar o comportamento de segurança (ou até testar o oposto, como relaxar/dobrar joelhos), provando na prática que as pernas sustentam o corpo e que tensioná-las só aumentava a sensação de fraqueza."
    },
    {
      id: "tcc-problema-panico-e13",
      difficulty: "medio",
      question: "Muitos pacientes com pânico acreditam que, se não fugirem no início de um ataque, a ansiedade crescerá indefinidamente até fazê-los morrer ou enlouquecer. Qual dado fisiológico trabalhado na TCC corrige essa previsão?",
      options: [
        "A resposta de pânico é autolimitada: atinge um pico em minutos e declina naturalmente pela regulação autonômica.",
        "A ansiedade só diminui se o paciente aplicar distração auditiva ou deixar fisicamente o local em cinco minutos.",
        "O sistema simpático pode sustentar adrenalina máxima por horas contínuas, exigindo contenção farmacológica.",
        "O ataque termina apenas quando a pressão arterial cai abaixo dos níveis basais produzindo desmaio protetor."
      ],
      correctIndex: 0,
      explanation: "Na psicoeducação da TCC (Barlow & Craske, 2007; Clark & Beck, 2012), o organismo não consegue sustentar ativação simpática máxima indefinidamente: um ataque de pânico atinge pico em cerca de 10 minutos e desacelera por mecanismos homeostáticos parassimpáticos, mesmo sem fuga ou medicação."
    },
    {
      id: "tcc-problema-panico-e14",
      difficulty: "medio",
      question: "Após três avaliações cardiológicas completas com resultados normais, Fábio ainda corre ao pronto-socorro sempre que sente palpitações. Como a TCC aborda essa ida recorrente à emergência?",
      options: [
        "Incentiva novas baterias semanais de eletrocardiograma até Fábio alcançar 100% de certeza emocional.",
        "Mapeia a busca de pronto-socorro como comportamento de segurança/reasseguramento e planeja testes sem ir.",
        "Proíbe Fábio de realizar qualquer exame médico de rotina pelo resto da vida para extinguir o hábito.",
        "Interpreta as idas à emergência como resistência transferencial que deve ser analisada sem tarefas práticas."
      ],
      correctIndex: 1,
      explanation: "Uma vez concluída a triagem médica adequada, correr repetidamente à emergência atua como busca compulsiva de reasseguramento (reforço negativo) que confirma a hipótese de risco mortal iminente ('só não morri porque fui examinado'). A TCC pactua critérios objetivos de saúde e testa atravessar palpitações sem correr ao hospital."
    },
    {
      id: "tcc-problema-panico-e15",
      difficulty: "medio",
      question: "Uma paciente com agorafobia só consegue ir ao supermercado acompanhada do marido. Qual estratégia de exposição in vivo é mais coerente com a TCC para desconstruir essa dependência?",
      options: [
        "Manter o marido ao lado da paciente em todas as compras até que a ansiedade chegue a zero absoluto.",
        "Exigir sem aviso prévio que o marido a deixe sozinha em outra cidade já na segunda semana de terapia.",
        "Planejar um desmame gradual e transparente: marido fica no corredor vizinho, depois no carro, depois em casa.",
        "Substituir o marido por ligações de vídeo ininterruptas com a mãe durante todo o trajeto nas lojas."
      ],
      correctIndex: 2,
      explanation: "O desmame gradual de sinais de segurança (Barlow & Craske, 2007) retira progressivamente o acompanhante — passando de distância física crescente até deslocamentos totalmente autônomos e sem ligações protetoras — para que a paciente atribua o sucesso a si mesma e desconfirme a incapacidade de lidar sozinha."
    },
    {
      id: "tcc-problema-panico-e16",
      difficulty: "medio",
      question: "Na reestruturação cognitiva do pânico (Barlow & Craske, 2007), o terapeuta pede ao paciente que calcule quantas vezes já sentiu dor no peito e coração acelerado (cerca de 150 vezes) e quantas resultaram no infarto previsto (zero). Essa estratégia visa corrigir:",
      options: [
        "A fusão pensamento-ação moral que equipara medo de doença a falha ética pessoal.",
        "A memória autobiográfica supergeneralizada característica de episódios depressivos graves.",
        "A ilusão de transparência social sobre a visibilidade de sinais autonômicos perante terceiros.",
        "A superestimação de probabilidade catastrófica, contrastando a previsão ansiosa com o histórico empírico real."
      ],
      correctIndex: 3,
      explanation: "No PCT (Barlow & Craske, 2007), a reestruturação cognitiva foca dois erros primários: superestimação de probabilidade ('com certeza é um infarto') e catastrofização ('não suportarei'). Confrontar o número real de episódios vividos com zero desfechos fatais reduz a credibilidade da hipótese catastrófica antes e após exposições."
    },
    {
      id: "tcc-problema-panico-e17",
      difficulty: "medio",
      question: "Qual alternativa exemplifica comportamentos de segurança 'encobertos' (sutis ou cognitivos) frequentemente omitidos pelos pacientes no Transtorno de Pânico e Agorafobia?",
      options: [
        "Mapear mentalmente hospitais na rota, recitar a tabuada para testar sanidade e deixar o celular no discador 192.",
        "Permanecer em fila de banco sem celular, observando a taquicardia passar sem tentar controlá-la.",
        "Praticar corrida leve três vezes por semana após liberação médica para expor-se ao aumento do pulso.",
        "Anotar após uma exposição in vivo qual previsão catastrófica específica foi violada naquela experiência."
      ],
      correctIndex: 0,
      explanation: "Comportamentos de segurança no pânico nem sempre são óbvios como carregar água ou fugir: incluem estratégias mentais e discretas como mapear hospitais, testar a própria memória para checar se não está 'enlouquecendo' ou manter o telefone engatilhado na emergência (Clark & Beck, 2012). Identificá-los e removê-los é vital."
    },
    {
      id: "tcc-problema-panico-e18",
      difficulty: "medio",
      question: "Após avaliação médica liberatória, por que protocolos de TCC para Transtorno de Pânico frequentemente integram atividade física aeróbica gradual como tarefa entre sessões?",
      options: [
        "Porque o exercício físico elimina permanentemente a produção de adrenalina durante situações estressantes.",
        "Porque atua como exposição interoceptiva naturalista, reassociando taquicardia, sudorese e dispneia à saúde.",
        "Porque substitui integralmente a necessidade de exposições in vivo em túneis, pontes e transporte coletivo.",
        "Porque o cansaço muscular severo impede o paciente de lembrar pensamentos automáticos catastróficos."
      ],
      correctIndex: 1,
      explanation: "A atividade física aeróbica funciona como exposição interoceptiva ecológica (Barlow & Craske, 2007; Smits et al.): elicia repetidamente batimentos acelerados, respiração ofegante e calor em contexto cotidiano, enfraquecendo o medo das sensações físicas e gerando novas associações de vitalidade e segurança."
    },
    {
      id: "tcc-problema-panico-e19",
      difficulty: "dificil",
      question: "No modelo moderno de aprendizagem do pânico proposto por Mark Bouton, Susan Mineka e David Barlow (2001), como o 'condicionamento interoceptivo' explica a velocidade de disparo dos ataques?",
      options: [
        "Sensações corporais só geram medo quando o paciente elabora um raciocínio dedutivo longo sobre doenças.",
        "O condicionamento ocorre apenas em relação a locais geográficos externos, jamais a sinais internos do corpo.",
        "Pequenas variações somáticas precoces (estímulo condicionado) passam a prever ataques intensos, disparando alarme rápido.",
        "A associação interoceptiva é permanentemente apagada após uma única sessão bem-sucedida de psicoeducação."
      ],
      correctIndex: 2,
      explanation: "Bouton, Mineka e Barlow (2001) mostraram que sinais somáticos sutis que antecedem o ataque tornam-se estímulos condicionados (CS) que preveem o pico de pânico (US). Esse condicionamento interoceptivo opera até abaixo do limiar consciente, exigindo exposição interoceptiva repetida para formar novas aprendizagens inibitórias."
    },
    {
      id: "tcc-problema-panico-e20",
      difficulty: "dificil",
      question: "No modelo de Aprendizagem Inibitória aplicado à exposição no pânico (Craske et al., 2014), qual é o papel técnico da 'rotulagem afetiva' (affect labeling) durante o enfrentamento de sensações temidas?",
      options: [
        "Reprimir verbalmente o medo repetindo 'não estou ansioso' até que os batimentos voltem ao repouso.",
        "Debater extensamente estatísticas médicas durante o pico do pânico para convencer-se de que não há perigo.",
        "Descrever em voz alta cenários futuros agradáveis para distrair o cérebro da tontura e da taquicardia.",
        "Nomear de modo simples e descritivo a emoção e a sensação sentidas, modulando a amígdala sem virar fuga."
      ],
      correctIndex: 3,
      explanation: "Baseada em neurociência afetiva (Lieberman et al.) e incorporada por Craske et al. (2014), a rotulagem afetiva ('estou sentindo coração rápido e medo agora') ativa o córtex pré-frontal ventrolateral e regula a amígdala sem operar como reasseguramento ou supressão, potencializando a extinção."
    },
    {
      id: "tcc-problema-panico-e21",
      difficulty: "dificil",
      question: "Segundo a ciência da extinção aplicada ao pânico (Bouton; Craske et al., 2014), o que é a 'renovação contextual' (renewal) e qual estratégia na TCC do pânico reduz esse risco de retorno do medo?",
      options: [
        "É o retorno do medo ao mudar de contexto; previne-se variando locais, horários, humores e contextos de exposição.",
        "É o surgimento espontâneo de um novo transtorno após a alta; previne-se evitando qualquer estresse futuro.",
        "É a extinção acelerada obtida ao fazer todas as exposições sempre na mesma sala e acompanhado do terapeuta.",
        "É o aumento da ansiedade causado exclusivamente pela retirada rápida de antidepressivos inibidores de serotonina."
      ],
      correctIndex: 0,
      explanation: "Como a aprendizagem inibitória é sensível ao contexto (Bouton), extinguir o medo em um único ambiente (ex.: apenas no consultório ou sempre no mesmo trajeto) favorece renovação do pânico em locais novos. Variar contextos, estados internos e horários (Craske et al., 2014) desvincula a segurança de um único cenário."
    },
    {
      id: "tcc-problema-panico-e22",
      difficulty: "dificil",
      question: "Comparando dois protocolos padrão-ouro baseados em evidências para Transtorno de Pânico — Terapia Cognitiva de Oxford (David M. Clark) e Protocolo PCT (Barlow & Craske) — qual nuance técnica os diferencia?",
      options: [
        "Clark rejeita qualquer teste comportamental, enquanto Barlow e Craske rejeitam qualquer intervenção cognitiva.",
        "Clark foca testes comportamentais breves visando crenças idiossincráticas; PCT sistematiza interoceptiva e exposição.",
        "O protocolo de Clark exige uso obrigatório de benzodiazepínicos, enquanto o PCT proíbe qualquer medicação.",
        "Apenas o PCT trabalha comportamentos de segurança na agorafobia, enquanto Clark trata somente pânico sem esquiva."
      ],
      correctIndex: 1,
      explanation: "Ambos têm altíssima eficácia empírica e compartilham o núcleo cognitivo-comportamental, mas Clark (Oxford) enfatiza formulação idiossincrática, abandono precoce de comportamentos de segurança e experimentos comportamentais direcionados às crenças específicas, enquanto Barlow e Craske (PCT) estruturam treinamento interoceptivo sistemático e hierarquias situacionais."
    },
    {
      id: "tcc-problema-panico-e23",
      difficulty: "dificil",
      question: "Mesmo sem ataques completos há semanas, um paciente relata tontura leve intermitente e pensa: 'Meus ataques antigos danificaram permanentemente meu cérebro'. Qual manejo é indicado na TCC do pânico?",
      options: [
        "Ignorar o relato por não preencher o critério numérico de quatro sintomas de um ataque de pânico completo.",
        "Confirmar que sintomas residuais exigem repouso prolongado para permitir a regeneração do sistema nervoso.",
        "Investigar hipervigilância/tensão residual e planejar experimentos comportamentais que testem a crença de dano.",
        "Substituir a abordagem cognitiva por sessões exclusivas de higiene do sono até a tontura desaparecer."
      ],
      correctIndex: 2,
      explanation: "Sintomas intercríticos e ataques com sintomas limitados são comuns na recuperação e frequentemente alimentados por tensão muscular cervical, hiperventilação crônica leve e autofoco corporal. Na TCC (Clark & Beck, 2012), a crença de 'dano permanente' é testada diretamente por experimentos de atenção externa e interoceptiva."
    },
    {
      id: "tcc-problema-panico-e24",
      difficulty: "dificil",
      question: "Na Aprendizagem Inibitória aplicada ao pânico (Craske et al., 2014), qual distinção técnica separa um 'sinal de segurança' prejudicial de uma 'pista de recuperação' (retrieval cue) usada com critério?",
      options: [
        "Sinais de segurança são sempre mentais, enquanto pistas de recuperação são obrigatoriamente medicamentos de resgate.",
        "Não existe distinção funcional entre eles; ambos devem ser mantidos permanentemente após a alta clínica.",
        "Pistas de recuperação têm a função de impedir a catástrofe física, enquanto sinais de segurança aumentam o medo.",
        "Sinais de segurança visam impedir o perigo (bloqueando aprendizagem); pistas lembram a extinção já aprendida."
      ],
      correctIndex: 3,
      explanation: "Craske et al. (2014) diferenciam cuidadosamente os dois: sinais de segurança (calmante, acompanhante) protegem contra a catástrofe e bloqueiam a violação de expectativa; já uma pista de recuperação (ex.: cartão lembrando o que foi comprovado nas exposições, usada só em novos contextos e depois esvanecida) ajuda a recuperar a memória inibitória."
    },
    {
      id: "tcc-problema-panico-e25",
      difficulty: "dificil",
      question: "Durante episódios de pânico, Luana esquece palavras simples, sente irrealidade e conclui: 'Estou perdendo a sanidade e vou surtar em público'. Qual experimento comportamental de Clark testa diretamente essa catastrofização cognitiva?",
      options: [
        "Induzir sensação leve de desrealização em sessão e testar tarefas reais de leitura/diálogo, checando lucidez.",
        "Pedir que Luana evite falar em reuniões sempre que sentir irrealidade para não confirmar perda de controle.",
        "Treinar Luana a repetir mentalmente seu endereço completo a cada minuto para assegurar que segue lúcida.",
        "Aplicar testes neuropsicológicos semanais para reassegurar continuamente que não há quadro psicótico."
      ],
      correctIndex: 0,
      explanation: "Sob alta ansiedade, o estreitamento atencional causa lapsos normais de fluência que são catastrofizados como 'loucura iminente' (Clark, 1986). Induzir desrealização em sessão e executar tarefas reais de fala/raciocínio sem checagens mentais demonstra empiricamente que a lucidez permanece intacta mesmo com alto desconforto."
    },
    {
      id: "tcc-problema-panico-e26",
      difficulty: "dificil",
      question: "Na formulação diferencial cognitivo-comportamental (Clark; Salkovskis & Warwick), qual critério distingue com precisão o Transtorno de Pânico da Ansiedade à Saúde (Transtorno de Ansiedade de Doença)?",
      options: [
        "No pânico existem apenas sintomas cognitivos sem queixas físicas; na ansiedade à saúde há apenas palpitações.",
        "No pânico a catástrofe somática é temida como aguda e iminente; na ansiedade à saúde, como doença progressiva.",
        "A ansiedade à saúde não envolve hipervigilância corporal nem busca de reasseguramento em serviços médicos.",
        "O modelo cognitivo de interpretação catastrófica aplica-se exclusivamente ao pânico, não à ansiedade à saúde."
      ],
      correctIndex: 1,
      explanation: "Segundo Salkovskis e Warwick (e Clark & Beck, 2012), ambos compartilham interpretações catastróficas de sinais corporais e comportamentos de segurança, mas diferem na linha do tempo da ameaça: no pânico o desastre é previsto para segundos/minutos ('infarto agora'), enquanto na ansiedade à saúde teme-se doença grave insidiosa ('câncer, esclerose') evoluindo em semanas ou meses."
    }
  ]);

  // =========================================================================
  // 4. TOC NA TCC (+26: 9 facil, 9 medio, 8 dificil)
  // =========================================================================
  add("tcc-problema-toc", [
    {
      id: "tcc-problema-toc-e01",
      difficulty: "facil",
      question: "Na Exposição e Prevenção de Resposta (EPR) para o TOC, qual é o papel específico de cada um dos dois componentes do protocolo estruturado por Victor Meyer e Edna Foa?",
      options: [
        "A exposição debate logicamente o conteúdo obsessivo, e a prevenção de resposta ensina relaxamento muscular.",
        "A exposição promove contato gradual com gatilhos obsessivos, e a prevenção bloqueia rituais e neutralizações.",
        "A exposição afasta o paciente de estímulos sujos, e a prevenção evita a ocorrência de pensamentos intrusivos.",
        "A exposição aplica punição leve a cada ritual motor, e a prevenção reforça pedidos familiares de reasseguramento."
      ],
      correctIndex: 1,
      explanation: "Na EPR (Foa et al., 2012; Cordioli, 2014), expor-se sem bloquear rituais falha porque a compulsão restaura o reforço negativo; ambos os componentes juntos permitem enfrentar o gatilho, sustentar o desconforto e comprovar que a catástrofe prevista não acontece sem o ritual."
    },
    {
      id: "tcc-problema-toc-e02",
      difficulty: "facil",
      question: "Na formulação cognitivo-comportamental do TOC, qual distinção funcional separa obsessões de compulsões no ciclo mantenedor do transtorno?",
      options: [
        "Obsessões são sempre comportamentos motores visíveis, enquanto compulsões são apenas ideias filosóficas.",
        "Obsessões trazem alívio imediato ao paciente, enquanto compulsões geram medo súbito de contaminação.",
        "Obsessões são intrusões que geram angústia; compulsões são atos motores ou mentais para aliviar essa dor.",
        "Obsessões ocorrem apenas durante a vigília diurna, enquanto compulsões restringem-se ao período noturno."
      ],
      correctIndex: 2,
      explanation: "No modelo do TOC (Salkovskis, 1985; Foa et al., 2012), obsessões são pensamentos, imagens ou impulsos indesejados e recorrentes que disparam ansiedade ou nojo; compulsões (observáveis ou mentais) têm a função específica de neutralizar a obsessão ou prevenir um dano temido, reforçando o ciclo."
    },
    {
      id: "tcc-problema-toc-e03",
      difficulty: "facil",
      question: "Qual instrumento clínico padronizado é considerado referência internacional na TCC do TOC para mensurar a gravidade de obsessões e compulsões e monitorar a resposta à EPR?",
      options: [
        "A Escala de Ansiedade Generalizada de sete itens (GAD-7) somada ao Diário do Sono semanal.",
        "O Inventário de Mobilidade para Agorafobia (MI) somado à Escala de Gravidade do Pânico (PDSS).",
        "A Escala de Ansiedade Social de Liebowitz (LSAS) focada em medo e esquiva de avaliação social.",
        "A Escala Obsessivo-Compulsiva de Yale-Brown (Y-BOCS), avaliando tempo, interferência, angústia e controle."
      ],
      correctIndex: 3,
      explanation: "A Y-BOCS (Goodman et al., 1989) inclui lista de verificação de sintomas (checklist) e escala de gravidade de 0 a 40 pontos (separando obsessões e compulsões em tempo, prejuízo, sofrimento, resistência e controle), sendo o padrão-ouro em pesquisa e clínica da TCC para o TOC."
    },
    {
      id: "tcc-problema-toc-e04",
      difficulty: "facil",
      question: "Camila tem TOC de contaminação e diz ao terapeuta que quase não lava mais as mãos, pois simplesmente parou de usar banheiros fora de casa, tocar corrimãos e cumprimentar pessoas. Como a EPR avalia esse quadro?",
      options: [
        "Trata-se de esquiva passiva extensa, que mantém o TOC e precisa ser diretamente incluída na hierarquia de EPR.",
        "Trata-se de remissão parcial bem-sucedida, dispensando novas exposições enquanto os rituais estiverem baixos.",
        "Trata-se de estratégia adaptativa de controle de estímulos recomendada nos primeiros meses do tratamento.",
        "Trata-se de cura comportamental do TOC, restando apenas fobia social residual sem vínculo obsessivo."
      ],
      correctIndex: 0,
      explanation: "Na clínica do TOC (Foa et al., 2012; Cordioli, 2014), reduzir compulsões às custas de ampliar a esquiva passiva não representa melhora real: evitar gatilhos impede qualquer aprendizagem corretiva e empobrece a vida. A EPR precisa expor sistematicamente aos locais e contatos evitados."
    },
    {
      id: "tcc-problema-toc-e05",
      difficulty: "facil",
      question: "Stanley Rachman (2004) descreveu o fenômeno da 'contaminação mental' no TOC. Qual situação clínica ilustra corretamente esse conceito em contraste com a contaminação por contato físico?",
      options: [
        "Lavar as mãos após tocar o chão de um banheiro público com medo de contrair infecção bacteriana real.",
        "Sentir-se internamente 'sujo' e compelido a tomar banhos longos após lembrar de uma humilhação ou ideia tabu.",
        "Usar álcool em gel após cumprimentar alguém gripado por temer transmitir vírus respiratórios aos idosos.",
        "Organizar frascos de sabonete por ordem de altura no banheiro para aliviar uma sensação visual de assimetria."
      ],
      correctIndex: 1,
      explanation: "Na contaminação mental (Rachman, 2004), a sensação de impureza nasce internamente — disparada por memórias de traição, abuso, humilhação ou pensamentos repugnantes — sem contato físico com sujeira real, e raramente cede com lavagens, exigindo foco cognitivo e exposição específica."
    },
    {
      id: "tcc-problema-toc-e06",
      difficulty: "facil",
      question: "Durante uma sessão de EPR para TOC de contaminação, o terapeuta toca primeiro a sola do sapato e depois encosta a mão no próprio rosto sem lavar, convidando o paciente a repetir o gesto. Qual técnica está sendo aplicada?",
      options: [
        "Inundação forçada unilateral, destinada a provocar pânico máximo sem pactuação prévia com o paciente.",
        "Acomodação terapêutica, na qual o terapeuta assume o risco pelo paciente para neutralizar sua ansiedade.",
        "Modelagem participante (terapeuta como modelo), oferecendo referência real de comportamento não ritualizado.",
        "Reasseguramento verbal indireto, destinado a provar cientificamente que não existem germes na sola."
      ],
      correctIndex: 2,
      explanation: "A modelagem participante (Foa et al., 2012; Cordioli, 2014) é ferramenta clássica da EPR: o terapeuta demonstra disposição para realizar junto a tarefa combinada (sem jamais obrigar o paciente nem prometer risco zero), calibrando a percepção de risco normal e fortalecendo a aliança na exposição."
    },
    {
      id: "tcc-problema-toc-e07",
      difficulty: "facil",
      question: "Ao iniciar as exposições práticas da hierarquia na EPR para o TOC (Foa et al., 2012; Cordioli, 2014), por que geralmente se recomenda começar por itens de desconforto moderado (SUDS em torno de 40 a 50)?",
      options: [
        "Porque itens moderados garantem que o paciente nunca sinta desconforto ou medo durante o tratamento.",
        "Porque o protocolo proíbe enfrentar itens de SUDS acima de 60 para evitar desgaste da relação terapêutica.",
        "Porque iniciar pelos itens mais fáceis (SUDS 5) elimina todas as obsessões antes de chegar aos itens difíceis.",
        "Porque itens moderados ativam ansiedade suficiente para gerar aprendizagem corretiva sem provocar abandono."
      ],
      correctIndex: 3,
      explanation: "Começar por itens de SUDS moderado (Foa et al., 2012) equilibra desafio e viabilidade: itens triviais (SUDS 10) pouco violam expectativas, enquanto começar direto pelo topo (SUDS 100) eleva o risco de evasão. O sucesso nos degraus intermediários constrói confiança para enfrentar o topo da hierarquia."
    },
    {
      id: "tcc-problema-toc-e08",
      difficulty: "facil",
      question: "Um paciente passa horas repetindo preces 'do jeito certo' e confessando diariamente pequenos pensamentos blasfemos involuntários por temer condenação moral. Na TCC do TOC, essa apresentação corresponde a:",
      options: [
        "TOC de escrupulosidade (obsessões religiosas/morais), tratado com EPR respeitando os valores saudáveis de fé.",
        "Fervor religioso saudável que não deve receber qualquer avaliação clínica ou psicoeducação sobre rituais.",
        "Delírio místico esquizofrênico que contraindica de forma absoluta intervenções cognitivo-comportamentais.",
        "Transtorno de Ansiedade Generalizada puro sem compulsões, tratado apenas com treino de relaxamento."
      ],
      correctIndex: 0,
      explanation: "A escrupulosidade no TOC envolve medo patológico de pecado ou imoralidade diante de intrusões ego-distônicas, acompanhado de rituais repetitivos (preces exatas, confissões, reasseguramento). A TCC aplica EPR e trabalha FPA moral preservando o respeito genuíno à fé saudável do paciente (Abramowitz; Clark, 2004)."
    },
    {
      id: "tcc-problema-toc-e09",
      difficulty: "facil",
      question: "No protocolo de EPR de Edna Foa e colaboradores (2012), qual é a finalidade clínica do 'automonitoramento basal' de obsessões, gatilhos e rituais realizado antes do início das exposições?",
      options: [
        "Punir o paciente fazendo-o perceber o quanto desperdiça tempo com comportamentos irracionais no cotidiano.",
        "Mapear frequência, gatilhos, compulsões abertas/mentais e evitações para montar uma hierarquia precisa.",
        "Substituir a prevenção de resposta pela simples anotação escrita de pensamentos durante vinte semanas.",
        "Comprovar ao paciente que ele consegue eliminar todos os rituais apenas observando-os sem exposição."
      ],
      correctIndex: 1,
      explanation: "O registro basal na semana de avaliação (Foa et al., 2012; Cordioli, 2014) revela rituais sutis, horários críticos, gatilhos reais e evitações passivas que muitas vezes passam despercebidos na entrevista inicial, fornecendo matéria-prima exata para construir a hierarquia de EPR."
    },
    {
      id: "tcc-problema-toc-e10",
      difficulty: "medio",
      question: "Estudos experimentais de Adam Radomsky e Stanley Rachman sobre o TOC de verificação demonstraram um efeito paradoxal das checagens repetidas (como conferir o fogão ou a tranca 15 vezes). Qual é esse efeito?",
      options: [
        "Repetir verificações aumenta progressivamente a nitidez da memória episódica e traz certeza estável.",
        "Verificar várias vezes reduz a memória de curto prazo apenas quando o paciente está privado de sono.",
        "Repetir verificações degrada a vividez e os detalhes da memória, aumentando a dúvida e a desconfiança mnêmica.",
        "A verificação repetida elimina a ansiedade antecipatória, mas gera compulsões de simetria secundárias."
      ],
      correctIndex: 2,
      explanation: "Radomsky e colaboradores comprovaram experimentalmente que checar repetidamente promove perda de familiaridade e nitidez mnêmica ('memory distrust'): os episódios de checagem se fundem na memória, deixando o paciente com MENOS certeza após a 15ª checagem do que após a primeira — alimentando o ciclo compulsivo."
    },
    {
      id: "tcc-problema-toc-e11",
      difficulty: "medio",
      question: "Quando um paciente com TOC grave ainda não consegue eliminar de imediato um ritual arraigado, como técnicas intermediárias como 'adiar o ritual por 15 minutos' ou 'alterar sua sequência' (Cordioli, 2014) devem ser empregadas?",
      options: [
        "Como solução definitiva para que o paciente mantenha o ritual em formato reduzido pelo resto da vida.",
        "Como substituto permanente da exposição in vivo, evitando qualquer contato com gatilhos de SUDS elevado.",
        "Como estratégia para provar que o ritual é indispensável, desde que executado com atraso planejado.",
        "Como degraus transitórios de flexibilização para enfraquecer o automatismo até atingir prevenção total."
      ],
      correctIndex: 3,
      explanation: "Na prática clínica (Cordioli, 2014), adiar o ritual, reduzir sua duração ou quebrar sua rigidez ('ritualizar diferente') ajuda pacientes muito temerosos a quebrar o automatismo imediato e descobrir que toleram a urgência; contudo, são passos provisórios rumo à Prevenção de Resposta completa."
    },
    {
      id: "tcc-problema-toc-e12",
      difficulty: "medio",
      question: "Após um exercício de EPR de contaminação em casa, um paciente cede à angústia e lava as mãos compulsivamente. Qual instrução técnica dos protocolos de EPR (Foa et al., 2012) ajuda a desfazer o reforço negativo desse lapso?",
      options: [
        "Orientar a 'reexposição imediata' (tocar novamente o gatilho sem lavar), anulando o alívio obtido pelo ritual.",
        "Suspender as tarefas de EPR por duas semanas para que o paciente descanse emocionalmente do erro.",
        "Dobrar a dose de reasseguramento familiar para impedir que o paciente sinta culpa pelo escorregão.",
        "Recomendar que o paciente realize uma segunda lavagem consciente para encerrar o ciclo com sensação de calma."
      ],
      correctIndex: 0,
      explanation: "Na técnica de 'estragar o ritual' (spoil the ritual / reexposição imediata — Foa et al., 2012; Grayson), se o paciente cede e lava ou checa, ele logo se reexpõe ao gatilho (ex.: toca de novo o objeto contaminado ou destranca e tranca uma única vez) sem novo ritual, bloqueando a consolidação do reforço negativo."
    },
    {
      id: "tcc-problema-toc-e13",
      difficulty: "medio",
      question: "André chega atrasado todos os dias ao trabalho porque confere o gás e a tranca da porta dez vezes antes de sair. Qual tarefa de EPR está tecnicamente bem desenhada para esse quadro?",
      options: [
        "Conferir o gás e a tranca apenas uma vez e tirar uma foto no celular para olhar no caminho se tiver dúvida.",
        "Trancar a porta uma única vez de forma habitual e sair direto sem voltar, fotografar ou pedir confirmação.",
        "Pedir à esposa que confira o gás e a porta por ele todos os dias para eliminar o atraso profissional.",
        "Repetir em voz alta 'desliguei o gás, está tudo seguro' durante todo o trajeto de ônibus até a empresa."
      ],
      correctIndex: 1,
      explanation: "Na EPR para TOC de verificação (Foa et al., 2012), o objetivo é agir segundo o padrão cotidiano normal (uma verificação habitual) e tolerar a dúvida subsequente sem voltar, sem terceirizar à esposa (acomodação), sem fotografar (compulsão substitutiva) e sem auto-reasseguramento verbal repetitivo."
    },
    {
      id: "tcc-problema-toc-e14",
      difficulty: "medio",
      question: "Para evitar voltar cinco vezes para conferir o ferro de passar, uma paciente passa a fotografar a tomada desligada no celular e olha a foto ao longo do dia. Como a TCC analisa essa estratégia?",
      options: [
        "Como solução criativa de resolução de problemas que resolve definitivamente a dúvida obsessiva.",
        "Como método válido de registro de evidências cognitivas equivalente ao RPD de sete colunas.",
        "Como compulsão substitutiva e comportamento de segurança que mantém intacta a intolerância à incerteza.",
        "Como forma eficaz de prevenção de resposta, pois reduziu o tempo físico gasto dentro de casa."
      ],
      correctIndex: 2,
      explanation: "Fotografar tomadas, fechaduras ou fogão substitui um ritual motor por um ritual digital de checagem/reasseguramento (Clark, 2004; Foa et al., 2012). Embora poupe minutos no início, reforça a crença de que 'não posso sair com dúvida' e frequentemente escala para conferir a foto dezenas de vezes."
    },
    {
      id: "tcc-problema-toc-e15",
      difficulty: "medio",
      question: "Renato tem TOC de perfeccionismo e exatidão: relê e reescreve cada e-mail de trabalho por quarenta minutos até sentir 'perfeição absoluta'. Qual exercício de EPR ataca diretamente o mecanismo mantenedor?",
      options: [
        "Utilizar softwares avançados de revisão gramatical dupla para atingir a perfeição em menor tempo.",
        "Evitar enviar e-mails profissionais importantes, delegando toda comunicação escrita a um assistente.",
        "Anotar os erros de colegas de trabalho para convencer-se logicamente de que ninguém escreve bem.",
        "Escrever e enviar e-mails cotidianos após leitura única — ou com leve imperfeição proposital — sem revisar."
      ],
      correctIndex: 3,
      explanation: "No TOC de perfeccionismo/exatidão (OCCWG; Clark, 2004), usar corretores múltiplos ou evitar escrever reforça o padrão. A EPR envolve limitar revisões a um padrão funcional (ou introduzir deliberadamente pequenas imperfeições benignas em e-mails de baixo risco) e tolerar o desconforto de incompletude."
    },
    {
      id: "tcc-problema-toc-e16",
      difficulty: "medio",
      question: "Um jovem sofre com obsessões intrusivas sobre 'e se eu mudar de orientação sexual sem querer?' e passa horas testando suas reações corporais diante de fotos e buscando garantias em fóruns online. Qual intervenção da TCC é indicada?",
      options: [
        "Psicoeducar sobre intrusões ego-distônicas e aplicar EPR: cortar checagens corporais/fóruns e enfrentar gatilhos.",
        "Analisar detalhadamente o histórico afetivo do jovem por meses até garantir 100% de certeza sobre sua identidade.",
        "Incentivar que continue testando reações diante de imagens até que o desconforto físico caia para zero.",
        "Prescrever supressão rigorosa de qualquer pensamento sobre relacionamentos sempre que surgir dúvida."
      ],
      correctIndex: 0,
      explanation: "No TOC com tema de orientação sexual (SO-OCD; Williams; Abramowitz), testar reações fisiológicas ('groinal response' ou checagem emocional) e pesquisar em fóruns são compulsões que alimentam a dúvida patológica. A TCC não debate nem garante certeza identitária: aplica EPR cortando checagens e treinando tolerar a incerteza."
    },
    {
      id: "tcc-problema-toc-e17",
      difficulty: "medio",
      question: "Como os protocolos contemporâneos de TCC para o TOC articulam a Terapia Cognitiva focada nas crenças do OCCWG (Wilhelm & Steketee; Clark, 2004) com a Exposição e Prevenção de Resposta (Foa et al., 2012)?",
      options: [
        "Consideram ambas incompatíveis, exigindo que o clínico escolha uma e proíba técnicas da outra.",
        "Integram ambas usando experimentos cognitivos para flexibilizar crenças e potencializar o engajamento na EPR.",
        "Substituem totalmente a EPR pela reestruturação verbal, já que a exposição não altera crenças nucleares.",
        "Restringem intervenções cognitivas à prevenção de recaída, proibindo qualquer psicoeducação sobre FPA no início."
      ],
      correctIndex: 1,
      explanation: "A clínica baseada em evidências atual (Clark, 2004; Abramowitz et al.; Cordioli, 2014) integra intervenções cognitivas (sobre hiper-responsabilidade, FPA e intolerância à incerteza) à EPR, transformando exposições em experimentos comportamentais poderosos e reduzindo recusas e desistências."
    },
    {
      id: "tcc-problema-toc-e18",
      difficulty: "medio",
      question: "No protocolo de EPR de Edna Foa e colaboradores (2012) para TOC de contaminação, qual orientação sobre lavagem de mãos é estabelecida durante a fase ativa de Prevenção de Resposta?",
      options: [
        "Proibir qualquer contato com água e sabão durante toda a duração do tratamento de dezesseis semanas.",
        "Permitir lavagens repetidas de cinco minutos sempre que a ansiedade ultrapassar SUDS 70 para evitar pânico.",
        "Delimitar critérios objetivos de higiene normal (ex.: uma lavagem breve após banheiro/antes de comer) sem ritualizar.",
        "Substituir a lavagem com água e sabão pelo uso irrestrito de lenços umedecidos e álcool em gel portátil."
      ],
      correctIndex: 2,
      explanation: "Na EPR para contaminação (Foa et al., 2012), o objetivo não é abandonar a higiene saudável, mas eliminar rituais excessivos e lavagens motivadas por obsessão. Definem-se parâmetros objetivos e breves de higiene cotidiana normal (sem repetir etapas ou estender o tempo), proibindo lavagens após exposições planejadas."
    },
    {
      id: "tcc-problema-toc-e19",
      difficulty: "dificil",
      question: "Na Terapia Cognitivo-Comportamental Baseada em Inferências (I-CBT), desenvolvida por Kieron O'Connor e Frederick Aardema para o TOC, qual mecanismo cognitivo específico origina a dúvida obsessiva?",
      options: [
        "Déficit primário de memória de trabalho espacial que impede reconhecer objetos trancados ou limpos.",
        "Superestimação exclusiva das consequências catastróficas sem qualquer alteração no processo de raciocínio prévio.",
        "Bloqueio do sistema de acalmar afiliativo provocado por memórias traumáticas de vergonha na infância.",
        "Confusão inferencial: dar mais peso a uma possibilidade imaginária ('e se...') do que aos sentidos no aqui-e-agora."
      ],
      correctIndex: 3,
      explanation: "Na I-CBT (O'Connor & Aardema), a obsessão nasce da 'confusão inferencial' (inferential confusion): o sujeito cruza a fronteira da realidade sensorial presente para uma narrativa imaginária plausível ('talvez um resíduo invisível tenha contaminado minha mão'), desconfiando dos próprios sentidos e do bom senso."
    },
    {
      id: "tcc-problema-toc-e20",
      difficulty: "dificil",
      question: "Na EPR assistida para TOC de verificação ou dano, o paciente consegue não conferir o interruptor na clínica, mas confessa: 'Só fiquei tranquilo porque, se pegar fogo, a responsabilidade é sua que mandou'. O que esse fenômeno ilustra?",
      options: [
        "Transferência de responsabilidade para o terapeuta, que atua como sinal de segurança e impede aprendizagem autônoma.",
        "Aliança terapêutica ideal, demonstrando confiança plena do paciente na autoridade técnica do psicólogo.",
        "Remissão completa da hiper-responsabilidade do OCCWG, comprovando que a crença nuclear foi extinta.",
        "Efeito esperado da modelagem participante que não exige nenhum ajuste nas exposições futuras do paciente."
      ],
      correctIndex: 0,
      explanation: "Salkovskis (1985) e Foa et al. (2012) alertam para a 'transferência de responsabilidade': se o paciente sente que o terapeuta assume a culpa por eventual desastre, a exposição não viola a crença de hiper-responsabilidade. É indispensável esclarecer a autonomia da escolha e transferir rapidamente exposições para a prática sozinho."
    },
    {
      id: "tcc-problema-toc-e21",
      difficulty: "dificil",
      question: "No manejo de obsessões sem compulsões motoras evidentes (ex.: medo intrusivo de blasfemar ou de perder o controle moral), qual formato de exposição imaginal (Foa; Abramowitz) costuma romper a neutralização mental encoberta?",
      options: [
        "Substituir o pensamento tabu por uma lista escrita de provas racionais lidas em voz alta dez vezes ao dia.",
        "Gravar um áudio curto em loop (1–3 min) com o cenário obsessivo e ouvi-lo repetidamente sem neutralizar.",
        "Aplicar relaxamento muscular profundo imediatamente antes de cada pensamento para impedir que cause angústia.",
        "Evitar escrever ou pronunciar palavras associadas à obsessão para não intensificar a fusão pensamento-ação."
      ],
      correctIndex: 1,
      explanation: "Os 'loop tapes' (áudios curtos gravados na própria voz do paciente repetindo a intrusão ou o cenário temido — Foa et al., 2012; Abramowitz) forçam exposição sustentada à incerteza enquanto o paciente abstém-se de neutralizações mentais, desmontando a crença de que pensar ou ouvir o tema é insuportável ou perigoso."
    },
    {
      id: "tcc-problema-toc-e22",
      difficulty: "dificil",
      question: "Na avaliação clínica diferencial em TCC, qual critério distingue fundamentalmente o Transtorno Obsessivo-Compulsivo (TOC) do Transtorno da Personalidade Obsessivo-Compulsiva (TPOC)?",
      options: [
        "O TOC envolve preocupação com ordem e regras perfeccionistas ego-sintônicas, enquanto o TPOC traz obsessões tabu.",
        "Ambos respondem igualmente à mesma hierarquia de EPR porque compartilham exatamente a mesma função ego-distônica.",
        "O TOC apresenta obsessões/compulsões ego-distônicas contra a angústia; o TPOC envolve perfeccionismo e rigidez ego-sintônicos.",
        "O TPOC caracteriza-se por episódios agudos de poucos meses, enquanto o TOC é um estilo interpessoal sem ansiedade."
      ],
      correctIndex: 2,
      explanation: "Apesar dos nomes semelhantes, no TOC as obsessões são intrusivas e ego-distônicas e os rituais buscam aliviar sofrimento ansioso; no TPOC há um padrão estável e ego-sintônico de rigidez, controle interpessoal, perfeccionismo e apego a regras que o sujeito julga 'corretos' (exigindo foco em flexibilidade e crenças nucleares, não EPR clássica isolada)."
    },
    {
      id: "tcc-problema-toc-e23",
      difficulty: "dificil",
      question: "Um paciente com TOC apresenta forte Fusão Pensamento-Ação de probabilidade ('se eu pensar que o carro do meu chefe vai quebrar, posso causar o defeito'). Qual experimento comportamental (Rachman; Clark, 2004) desconfirma diretamente essa crença?",
      options: [
        "Pedir ao paciente que reze dez vezes sempre que surgir o pensamento para cancelar seu possível efeito físico.",
        "Orientar o paciente a evitar olhar para carros estacionados durante um mês para impedir o gatilho mental.",
        "Explicar verbalmente leis da física mecânica durante três sessões sem realizar nenhum teste comportamental.",
        "Propor desejar deliberadamente um evento inofensivo e verificável (ex.: que um eletrodoméstico quebre) e observar."
      ],
      correctIndex: 3,
      explanation: "No experimento comportamental clássico para FPA de probabilidade (Rachman; Clark, 2004), terapeuta e paciente testam o suposto 'poder causal do pensamento' escolhendo um alvo seguro e verificável (como pensar intensamente que uma caneta quebre ou que um aparelho pare de funcionar — ou ganhar na loteria!), comprovando empiricamente que pensamentos não alteram eventos físicos."
    },
    {
      id: "tcc-problema-toc-e24",
      difficulty: "dificil",
      question: "Segundo pesquisas cognitivo-comportamentais sobre os 'critérios de parada' (stop rules — Wahl, Salkovskis & Cotter; Szechtman & Woody) no TOC, por que pacientes não conseguem encerrar lavagens ou verificações?",
      options: [
        "Porque usam critérios internos subjetivos ('até sentir calma/certeza') em vez de critérios objetivos externos.",
        "Porque sofrem de cegueira atencional que os impede de enxergar visualmente se a torneira está fechada.",
        "Porque o prazer sensorial proporcionado pela lavagem gera reforçamento positivo crescente a cada repetição.",
        "Porque não conhecem as etapas básicas de como trancar uma porta ou lavar as mãos de modo higiênico."
      ],
      correctIndex: 0,
      explanation: "Wahl, Salkovskis e Cotter (2008) mostraram que pessoas com TOC adotam regras de parada baseadas em sensações internas elevadas ('só paro quando sentir certeza plena ou alívio completo'), que paradoxalmente desaparecem sob pressão ansiosa. A EPR substitui critérios internos por regras objetivas simples e aceitação da incerteza."
    },
    {
      id: "tcc-problema-toc-e25",
      difficulty: "dificil",
      question: "Estudos clínicos de Michael Twohig e colaboradores (2010, 2018) investigaram a integração de princípios de ACT à EPR no TOC. Qual benefício funcional essa combinação promove durante a exposição?",
      options: [
        "Elimina a necessidade de realizar exposições comportamentais ao vivo, substituindo-as por metáforas verbais.",
        "Enquadra a EPR a serviço de valores e disposição psicológica (willingness), elevando adesão sem buscar queda imediata do medo.",
        "Permite que o paciente execute rituais curtos desde que observe seus pensamentos de maneira desfusionada.",
        "Garante que a ansiedade desapareça em menos de dois minutos durante cada tarefa da hierarquia."
      ],
      correctIndex: 1,
      explanation: "Twohig et al. (2010, 2018) demonstraram que acoplar ACT à EPR (desfusão cognitiva das obsessões, disposição para sustentar angústia/incerteza e conexão da exposição com valores pessoais) alinha-se ao modelo de Aprendizagem Inibitória e melhora o engajamento de pacientes temerosos da exposição."
    },
    {
      id: "tcc-problema-toc-e26",
      difficulty: "dificil",
      question: "Na TCC contemporânea (Randy Frost & Gail Steketee), por que o Transtorno de Acumulação (Hoarding) — antes agrupado como subtipo do TOC — requer protocolo distinto da EPR clássica?",
      options: [
        "Porque na acumulação os objetos geram horror ego-distônico imediato e respondem integralmente à prevenção de lavagem.",
        "Porque a acumulação decorre exclusivamente de carência financeira aguda sem componente cognitivo ou emocional.",
        "Porque há apego afetivo ego-sintônico aos bens, déficit de decisão/categorização e baixa resposta à EPR isolada.",
        "Porque o protocolo de Frost e Steketee baseia-se em limpeza forçada realizada pela família sem participação do paciente."
      ],
      correctIndex: 2,
      explanation: "Frost e Steketee (2014) mostraram que, diferente do TOC típico, o Transtorno de Acumulação envolve crenças de apego emocional, utilidade e identidade ligadas aos itens, além de déficits de categorização e tomada de decisão. Seu protocolo combina entrevista motivacional, treino de organização/decisão e exposição gradual ao descarte e à não-aquisição."
    }
  ]);

  // =========================================================================
  // 5. ANSIEDADE SOCIAL (FOBIA SOCIAL) NA TCC (+26: 9 facil, 9 medio, 8 dificil)
  // =========================================================================
  add("tcc-problema-fobia-social", [
    {
      id: "tcc-problema-fobia-social-e01",
      difficulty: "facil",
      question: "Na avaliação clínica em TCC, qual critério diferencia com maior precisão a timidez cotidiana do Transtorno de Ansiedade Social (TAS)?",
      options: [
        "Na timidez jamais ocorrem rubor ou nervosismo em apresentações, enquanto no TAS sempre há pânico.",
        "A timidez surge apenas na idade adulta, enquanto o TAS desaparece espontaneamente após a adolescência.",
        "O TAS envolve medo persistente de avaliação negativa, esquiva marcante e prejuízo funcional significativo.",
        "A timidez indica desinteresse absoluto por pessoas, enquanto o TAS caracteriza-se por hostilidade interpessoal."
      ],
      correctIndex: 2,
      explanation: "Timidez é um traço comum de reserva inicial que tende a ceder à medida que a pessoa se ambienta, sem comprometer carreira ou vínculos. No TAS (Clark & Wells, 1995; Heimberg), o temor de julgamento negativo gera angústia intensa, esquiva ampla ou comportamentos de segurança com prejuízo clínico duradouro."
    },
    {
      id: "tcc-problema-fobia-social-e02",
      difficulty: "facil",
      question: "Na formulação clínica do Transtorno de Ansiedade Social, o que caracteriza o especificador 'somente desempenho' e como ele orienta o plano de TCC?",
      options: [
        "Medo restrito a conversas informais em festas, sem qualquer desconforto ao falar ou apresentar em público.",
        "Medo de ser avaliado negativamente em absolutamente todas as interações cotidianas desde a infância precoce.",
        "Recusa em desempenhar tarefas profissionais por perfeccionismo ego-sintônico sem medo de humilhação.",
        "Medo restrito a falar ou atuar em público, direcionando os experimentos e feedback em vídeo a esse contexto."
      ],
      correctIndex: 3,
      explanation: "No subtipo 'somente desempenho' (DSM-5-TR; Hofmann & Otto, 2017), o paciente interage bem socialmente fora do palco, mas teme intensamente apresentações, aulas ou performances públicas. O plano de TCC concentra experimentos comportamentais, foco externo e vídeo nesses cenários específicos."
    },
    {
      id: "tcc-problema-fobia-social-e03",
      difficulty: "facil",
      question: "Quais escalas padronizadas são frequentemente utilizadas na TCC do Transtorno de Ansiedade Social para avaliar medo, esquiva e resposta semanal ao tratamento?",
      options: [
        "A Escala de Ansiedade Social de Liebowitz (LSAS) e o Inventário de Fobia Social (SPIN).",
        "A Escala Obsessivo-Compulsiva de Yale-Brown (Y-BOCS) e o Diário do Sono padronizado.",
        "O Inventário de Mobilidade para Agorafobia (MI) e o Penn State Worry Questionnaire (PSWQ).",
        "A Escala de Crenças Disfuncionais sobre o Sono (DBAS-16) e a Escala de Gravidade do Pânico (PDSS)."
      ],
      correctIndex: 0,
      explanation: "A LSAS (Liebowitz, 1987) avalia separadamente medo e esquiva em 24 situações sociais e de desempenho, enquanto o SPIN (Connor et al., 2000) mede medo, evitação e sintomas fisiológicos do TAS (como rubor e tremor), sendo amplamente usados na TCC baseada em evidências."
    },
    {
      id: "tcc-problema-fobia-social-e04",
      difficulty: "facil",
      question: "Nas primeiras sessões do protocolo de Terapia Cognitiva para TAS de David M. Clark e Adrian Wells (1995), por que o terapeuta constrói colaborativamente um diagrama individualizado do modelo?",
      options: [
        "Para provar que o transtorno tem origem estritamente genética e independe de processos atencionais.",
        "Para mapear como autofoco, imagem distorcida, sintomas e proteções retroalimentam o medo no paciente.",
        "Para substituir todas as saídas a campo e experimentos comportamentais por diagramas escritos em consultório.",
        "Para ensinar ao paciente quais frases exatas memorizar antes de entrar em qualquer conversa futura."
      ],
      correctIndex: 1,
      explanation: "A formulação idiossincrática (Clark & Wells, 1995) traduz o modelo teórico para um episódio recente real do paciente — conectando ativação de crenças, percepção de perigo social, atenção autofocada, imagem mental negativa, sintomas físicos e comportamentos de segurança — e serve de mapa para cada experimento."
    },
    {
      id: "tcc-problema-fobia-social-e05",
      difficulty: "facil",
      question: "No tratamento cognitivo da Ansiedade Social (Clark & Wells), por que se busca substituir a 'perspectiva de observador' pela 'perspectiva de campo' durante interações?",
      options: [
        "Porque a perspectiva de campo permite observar o próprio rosto de fora com mais rigor crítico.",
        "Porque a perspectiva de observador reduz a ansiedade, mas dificulta lembrar o nome das pessoas.",
        "Porque a perspectiva de campo ancora o sujeito em seus próprios olhos, captando pistas reais do ambiente.",
        "Porque a perspectiva de campo elimina completamente quaisquer sinais autonômicos como calor ou suor."
      ],
      correctIndex: 2,
      explanation: "Na perspectiva de observador, o paciente imagina-se de fora sob uma lente crítica distorcida pelas sensações internas. Restaurar a perspectiva de campo (olhar pelos próprios olhos para o interlocutor e o cenário real) rompe a caricatura mental e abre espaço para evidências externas corretivas."
    },
    {
      id: "tcc-problema-fobia-social-e06",
      difficulty: "facil",
      question: "Letícia acredita: 'Se houver três segundos de silêncio numa conversa, vão achar que sou esquisita'. Para impedir pausas, ela fala sem parar e dispara perguntas em sequência. Na TCC do TAS, essa estratégia funciona como:",
      options: [
        "Habilidade social avançada de liderança conversacional que reduz o risco de avaliação negativa.",
        "Experimento comportamental espontâneo de tolerância a silêncios e descatastrofização social.",
        "Processamento pós-evento destinado a reinterpretar memórias de encontros sociais anteriores.",
        "Comportamento de segurança que sobrecarrega a mente e impede testar que pausas breves são naturais."
      ],
      correctIndex: 3,
      explanation: "Falar freneticamente ou fazer perguntas em rajada para evitar silêncios é um comportamento de segurança típico no TAS (Clark & Wells, 1995): gera exaustão cognitiva, torna a conversa artificial e impede Letícia de descobrir que pausas naturais são comuns e bem aceitas pelos interlocutores."
    },
    {
      id: "tcc-problema-fobia-social-e07",
      difficulty: "facil",
      question: "Muitos pacientes com Transtorno de Ansiedade Social ingerem bebidas alcoólicas antes de festas ou encontros para 'conseguir conversar'. Como a TCC compreende o papel do álcool nesse contexto?",
      options: [
        "Como comportamento de segurança mantenedor que bloqueia a autoconfiança e eleva risco de abuso secundário.",
        "Como coadjuvante terapêutico útil nas primeiras semanas de exposição social até a ansiedade diminuir.",
        "Como estratégia eficaz de atenção externa, pois amplia a capacidade de ler pistas sociais com precisão.",
        "Como prática neutra sem impacto na manutenção das crenças condicionais de inadequação social."
      ],
      correctIndex: 0,
      explanation: "O álcool opera como comportamento de segurança farmacológico clássico no TAS (Clark & Wells; Hofmann & Otto, 2017): o paciente atribui qualquer interação bem-sucedida à bebida ('só consegui falar porque bebi'), mantém a crença de incapacidade sóbrio e fica vulnerável à comorbidade por uso de álcool."
    },
    {
      id: "tcc-problema-fobia-social-e08",
      difficulty: "facil",
      question: "Por que o medo intenso de ruborizar, suar ou tremer diante de outras pessoas costuma intensificar exatamente esses sintomas autonômicos na Ansiedade Social?",
      options: [
        "Porque o desejo consciente de não ruborizar bloqueia o sistema simpático e reduz a circulação facial.",
        "Porque vigiar o sintoma e temer sua visibilidade eleva a ameaça percebida, disparando ainda mais adrenalina.",
        "Porque pacientes com TAS possuem vasodilatação facial permanente independente do estado emocional.",
        "Porque apenas a exposição solar ou o calor ambiental explicam o rubor durante conversas cotidianas."
      ],
      correctIndex: 1,
      explanation: "No ciclo de Clark e Wells (1995), avaliar sinais normais de ativação como catástrofe social ('vão ver que estou vermelho e me julgar fraco') amplia o alarme de ameaça e a descarga simpática, intensificando rubor, sudorese e tremor em um circuito fechado de retroalimentação."
    },
    {
      id: "tcc-problema-fobia-social-e09",
      difficulty: "facil",
      question: "Além do feedback por vídeo, quando o 'feedback por áudio' é especialmente útil no protocolo cognitivo de Clark e Wells para o Transtorno de Ansiedade Social?",
      options: [
        "Exclusivamente quando o paciente se recusa a falar em voz alta durante as sessões de psicoterapia.",
        "Para treinar técnicas de locução profissional e eliminar completamente qualquer sotaque regional.",
        "Quando o medo central envolve soar ridículo, gaguejar ou ter voz muito trêmula, comparando previsão e gravação.",
        "Para substituir o treino de foco externo em conversas presenciais por escuta passiva de gravações."
      ],
      correctIndex: 2,
      explanation: "Pacientes com TAS frequentemente ouvem a própria voz de modo distorcido por autofoco e tensão interna ('minha voz estava tremendo absurdamente'). Especificar previsões antes e ouvir a gravação como a de um desconhecido (Clark & Wells) gera forte correção perceptiva, especialmente em chamadas telefônicas e palestras."
    },
    {
      id: "tcc-problema-fobia-social-e10",
      difficulty: "medio",
      question: "Mariana sofre de intenso medo de ruborizar (eritrofobia) e usa maquiagem pesada e gola alta para esconder o rosto. Qual experimento comportamental segue rigorosamente o protocolo de Clark e Wells?",
      options: [
        "Testar diferentes bases cosméticas de alta cobertura até garantir que nenhum rubor fique visível em público.",
        "Evitar ambientes aquecidos e conversas sob luz forte enquanto pratica relaxamento facial diante do espelho.",
        "Solicitar a amigos que a avisem discretamente por mensagem sempre que seu rosto começar a ficar avermelhado.",
        "Aplicar blush visível nas bochechas (ou aquecer o rosto) e interagir com atendentes sem se esconder, checando reações."
      ],
      correctIndex: 3,
      explanation: "Na terapia cognitiva de Clark e Wells, esconder o rosto mantém a crença de que ruborizar seria socialmente catastrófico. Tornar o rubor deliberadamente visível (ex.: com blush ou calor), abandonando proteções e mantendo foco externo, testa diretamente o custo social real e comprova reações neutras ou benignas."
    },
    {
      id: "tcc-problema-fobia-social-e11",
      difficulty: "medio",
      question: "Diego teme que percebam manchas de suor em sua camisa no trabalho; por isso, usa dois casacos mesmo no calor e mantém os braços colados ao corpo. Qual experimento comportamental desestrutura essa crença?",
      options: [
        "Umedecer de propósito uma pequena marca na camisa sem casaco e interagir em público observando reações reais.",
        "Adotar roupas pretas grossas permanentemente para neutralizar o gatilho visual do suor no expediente.",
        "Fazer pausas de dez em dez minutos no banheiro para secar as axilas e conferir no espelho antes de voltar.",
        "Manter os braços cruzados e falar mais baixo até concluir doze semanas de reestruturação cognitiva escrita."
      ],
      correctIndex: 0,
      explanation: "Usar casacos extras paradoxalmente aumenta o calor e o suor, além de impedir a desconfirmação (Clark & Wells). Criar uma pequena marca úmida controlada com água e interagir com atenção externa testa tanto a visibilidade real (efeito holofote) quanto a reação benigna das pessoas caso percebam."
    },
    {
      id: "tcc-problema-fobia-social-e12",
      difficulty: "medio",
      question: "Um professor universitário com TAS teme 'dar branco' durante aulas e memoriza palavra por palavra cada slide. Qual experimento comportamental (Clark & Wells; Hofmann & Otto, 2017) testa esse temor nuclear?",
      options: [
        "Ampliar o tempo de memorização prévia para garantir que nenhum esquecimento aconteça durante o semestre.",
        "Falar usando apenas tópicos breves e fazer uma pausa deliberada de alguns segundos, checando a reação real.",
        "Ler o texto inteiro de cabeça baixa para evitar contato visual com a turma e impedir lapsos de memória.",
        "Pedir dispensa das aulas presenciais até que a ansiedade antecipatória caia espontaneamente para zero."
      ],
      correctIndex: 1,
      explanation: "Memorizar roteiros inteiros é um comportamento de segurança dispendioso que ironicamente favorece o 'branco' quando algo foge do script. Falar por tópicos e inserir pausas propositais ('só um segundo, perdi o fio') com foco externo desconfirma a crença de que hesitar leva à ridicularização."
    },
    {
      id: "tcc-problema-fobia-social-e13",
      difficulty: "medio",
      question: "Durante uma palestra para trinta colegas, vinte e oito prestam atenção interessada, um boceja e outro olha o celular. O paciente com TAS fixa-se nesses dois ouvintes e conclui: 'A palestra foi um desastre'. Qual processo do modelo de Rapee e Heimberg (1997) está em ação?",
      options: [
        "Perspectiva de campo equilibrada aliada à avaliação objetiva de evidências favoráveis da plateia.",
        "Fusão pensamento-ação de probabilidade causando o tédio dos ouvintes pelo simples fato de temê-lo.",
        "Viés atencional para pistas ambíguas de ameaça somado à interpretação negativa descontextualizada.",
        "Medo da avaliação positiva disparado pelos vinte e oito colegas que demonstraram aprovação explícita."
      ],
      correctIndex: 2,
      explanation: "No modelo de Rapee e Heimberg (1997), recursos atencionais são divididos entre a autoimagem negativa e a varredura seletiva por indicadores de reprovação na plateia. Sinais ambíguos (um bocejo por cansaço ou checar uma mensagem) são capturados e interpretados como rejeição global ao desempenho."
    },
    {
      id: "tcc-problema-fobia-social-e14",
      difficulty: "medio",
      question: "Na avaliação clínica do Transtorno de Ansiedade Social, qual opção exemplifica corretamente comportamentos de segurança 'encobertos' (mentais) que frequentemente escapam à observação externa?",
      options: [
        "Usar óculos escuros em ambientes fechados, sentar no canto da sala e segurar o copo com as duas mãos.",
        "Fazer perguntas abertas interessadas sobre o tema da conversa mantendo olhar natural no interlocutor.",
        "Aceitar convite para almoço coletivo e registrar depois três evidências reais observadas na mesa.",
        "Ensaiar frases mentalmente antes de falar, censurar opiniões e monitorar cada palavra em busca de erros."
      ],
      correctIndex: 3,
      explanation: "Clark e Wells (1995) enfatizam que muitos comportamentos de segurança no TAS são puramente internos — ensaiar mentalmente falas, checar se parece inteligente, comparar-se aos demais ou censurar comentários espontâneos —, consumindo memória de trabalho e travando a fluência tanto quanto proteções visíveis."
    },
    {
      id: "tcc-problema-fobia-social-e15",
      difficulty: "medio",
      question: "No treino de 'atenção externa' (deslocamento atencional) do protocolo de Clark e Wells para o TAS, qual prática cotidiana ajuda o paciente a flexibilizar o hábito do autofoco?",
      options: [
        "Em cafés ou trajetos, observar ativamente detalhes visuais, sons e falas alheias sem monitorar-se ou julgar.",
        "Analisar mentalmente a própria respiração e a temperatura das bochechas durante cada conversa com amigos.",
        "Observar expressões faciais de desconhecidos procurando minuciosamente sinais sutis de zombaria ou crítica.",
        "Usar fones de ouvido com música alta em todos os locais públicos para bloquear o foco nos outros."
      ],
      correctIndex: 0,
      explanation: "Treinar atenção externa não-avaliativa (Clark & Wells) exercita o 'músculo atencional' para fora do self — percebendo o ambiente, cores, tom e conteúdo da fala do interlocutor — sem cair nem em autofoco corporal nem em hipervigilância de críticas alheias nem em isolamento com fones."
    },
    {
      id: "tcc-problema-fobia-social-e16",
      difficulty: "medio",
      question: "No protocolo de Stefan Hofmann e Michael Otto (2017) para Ansiedade Social, por que os experimentos enfatizam sobretudo desconfirmar o 'custo social percebido' (social cost) além da probabilidade?",
      options: [
        "Porque provar que erros sociais jamais acontecem é suficiente para extinguir a vergonha definitivamente.",
        "Porque descobrir que pequenos deslizes ou sinais de nervosismo têm consequências leves reduz o pavor de errar.",
        "Porque pacientes com TAS geralmente subestimam a gravidade de rejeições e precisam calcular custos maiores.",
        "Porque o custo social depende exclusivamente de fatores financeiros externos ligados à carreira do paciente."
      ],
      correctIndex: 1,
      explanation: "Hofmann e Otto (2017) destacam que o viés de custo social ('se eu errar ou parecer nervoso, será humilhante e irreparável') é um dos mais fortes mediadores da mudança no TAS. Experimentos de 'imperfeição deliberada' mostram que, mesmo quando algo sai imperfeito, o custo real é mínimo e passageiro."
    },
    {
      id: "tcc-problema-fobia-social-e17",
      difficulty: "medio",
      question: "Em encontros sociais, Gustavo evita qualquer autorrevelação: apenas faz perguntas aos colegas para desviar o foco de si, temendo ser julgado desinteressante. Qual experimento comportamental é indicado na TCC do TAS?",
      options: [
        "Preparar uma lista fixa de vinte perguntas seguras antes de cada encontro para manter a conversa ativa.",
        "Permanecer em silêncio absoluto durante o almoço da equipe para observar se os colegas iniciam diálogo.",
        "Compartilhar uma opinião ou fato cotidiano próprio sem ensaiar antes, mantendo foco externo na reação real.",
        "Mudar de assunto sempre que alguém perguntar sobre sua vida pessoal até concluir a reestruturação verbal."
      ],
      correctIndex: 2,
      explanation: "Esconder-se atrás de perguntas constantes é uma estratégia sutil de segurança/evitação de autorrevelação no TAS (Clark & Wells). Testar compartilhar opiniões ou experiências próprias sem roteiro prévio, observando externamente o interlocutor, desconfirma a crença de rejeição e favorece vínculos autênticos."
    },
    {
      id: "tcc-problema-fobia-social-e18",
      difficulty: "medio",
      question: "Logo após realizar um experimento comportamental em campo no tratamento do TAS, qual procedimento de fechamento (debriefing) maximiza a consolidação cognitiva e previne o processamento pós-evento distorcido?",
      options: [
        "Revisar rapidamente todas as falhas sutis cometidas pelo paciente para aperfeiçoar o desempenho na próxima vez.",
        "Garantir verbalmente ao paciente que ele foi perfeito e que ninguém na sala percebeu qualquer tensão.",
        "Evitar discutir o que aconteceu no experimento para impedir que a ansiedade volte à memória do paciente.",
        "Confrontar a previsão inicial com evidências externas reais, checar proteções residuais e registrar o aprendizado."
      ],
      correctIndex: 3,
      explanation: "O debriefing estruturado (Clark & Wells; Bennett-Levy et al.) transforma a ação em mudança de crença: revisa-se a hipótese inicial ('vão rir de mim'), contrasta-se com dados externos observáveis (não com o que se sentiu por dentro), verifica-se se houve comportamento de segurança residual e atualiza-se a crença."
    },
    {
      id: "tcc-problema-fobia-social-e19",
      difficulty: "dificil",
      question: "No modelo cognitivo-comportamental do Transtorno de Ansiedade Social formulado por Stefan Hofmann (2007), qual variável mediadora ocupa papel central ao lado da superestimação de custo social?",
      options: [
        "A percepção de baixo controle emocional sobre as próprias reações ansiosas diante de situações sociais.",
        "A presença obrigatória de crenças metacognitivas positivas sobre a utilidade estratégica da preocupação.",
        "A sensibilidade interoceptiva exclusiva a arritmias cardíacas interpretadas como infarto agudo iminente.",
        "A confusão inferencial entre memórias de verificação motora e sinais objetivos no ambiente imediato."
      ],
      correctIndex: 0,
      explanation: "Hofmann (2007) propôs um modelo parcimonioso e empiricamente sustentado do TAS no qual padrões sociais elevados, atenção autofocada, superestimação de custo social e percepção de baixo controle emocional (sentir-se incapaz de conter a ansiedade) interagem mantendo esquiva e processamento pós-evento."
    },
    {
      id: "tcc-problema-fobia-social-e20",
      difficulty: "dificil",
      question: "Ao aplicar a técnica de 'discriminação de estímulos Então vs. Agora' integrada à reescrita imaginativa de memórias (Jennifer Wild & David M. Clark) no TAS, qual objetivo clínico é buscado?",
      options: [
        "Apagar completamente a lembrança factual do bullying escolar por meio de supressão cognitiva dirigida.",
        "Separar uma humilhação precoce ('então') do contexto adulto atual ('agora'), atualizando a imagem negativa.",
        "Provar que as críticas recebidas na infância eram objetivamente justas para gerar aceitação resignada.",
        "Substituir os experimentos comportamentais presenciais por sessões exclusivamente voltadas à narrativa infantil."
      ],
      correctIndex: 1,
      explanation: "Wild, Hackmann e Clark demonstraram que muitas imagens de observador no TAS são 'ecos congelados' de experiências precoces de humilhação ou bullying. A reescrita imaginativa somada à discriminação Então vs. Agora atualiza o significado da memória com a perspectiva adulta e desvincula o presente do passado."
    },
    {
      id: "tcc-problema-fobia-social-e21",
      difficulty: "dificil",
      question: "Por que o protocolo de Terapia Cognitiva para TAS de Clark e Wells (diferente de protocolos mais antigos de manejo de ansiedade) evita prescrever técnicas de relaxamento para conter rubor ou tremor em eventos sociais?",
      options: [
        "Porque técnicas de relaxamento provocam sempre rubor facial imediato por vasodilatação periférica aguda.",
        "Porque a terapia cognitiva do TAS rejeita a existência de sintomas fisiológicos autonômicos na fobia social.",
        "Porque esforçar-se para suprimir sintomas vira comportamento de segurança e reforça que parecer ansioso é inadmissível.",
        "Porque o relaxamento muscular progressivo só apresenta validade científica no tratamento da insônia crônica."
      ],
      correctIndex: 2,
      explanation: "Clark e Wells apontam uma sutileza crucial: usar respiração controlada ou relaxamento no meio de um evento social para 'impedir que percebam meu nervosismo' mantém o autofoco e valida a regra disfuncional ('mostrar ansiedade é vergonhoso'). A meta é tolerar e descatastrofizar os sinais, não escondê-los."
    },
    {
      id: "tcc-problema-fobia-social-e22",
      difficulty: "dificil",
      question: "Pesquisas de Lusia Stopa, David Clark e Nader Amir documentaram um 'viés interpretativo negativo' diante de situações sociais ambíguas no TAS (como um colega que passa sério sem sorrir). Como a TCC reverte esse viés?",
      options: [
        "Ensinando o paciente a assumir automaticamente que todas as pessoas gostam dele sem checar o contexto.",
        "Treinando o paciente a evitar colegas com expressão neutra até ter certeza prévia de receptividade amigável.",
        "Solicitando que pergunte repetidamente ao colega se ele está chateado para obter reasseguramento imediato.",
        "Gerando explicações alternativas realistas e testando interações com foco externo em vez de ler mentes."
      ],
      correctIndex: 3,
      explanation: "No TAS, estímulos sociais neutros ou ambíguos são sistematicamente interpretados sob viés de ameaça/rejeição (Stopa & Clark, 2000). A TCC combina descentramento, geração de hipóteses benignas ('pode estar cansado ou distraído') e experimentos com foco externo (ex.: cumprimentar e observar a resposta real)."
    },
    {
      id: "tcc-problema-fobia-social-e23",
      difficulty: "dificil",
      question: "Na fase intermediária/final do protocolo de Clark e Wells para TAS, após reduzir autofoco e proteções, como são trabalhadas as crenças nucleares de inadequação ('sou inferior/estranho')?",
      options: [
        "Com experimentos de autenticidade sem máscaras, registro contínuo de dados positivos e revisão de regras.",
        "Retornando à fase inicial de psicoeducação sem propor novas interações fora do consultório clínico.",
        "Substituindo o diálogo socrático por repetições mecânicas de afirmações de autoestima diante do espelho.",
        "Encerrando o tratamento imediatamente, pois crenças nucleares não podem ser flexibilizadas na TCC do TAS."
      ],
      correctIndex: 0,
      explanation: "Quando o paciente abandona comportamentos de segurança e o autofoco, torna-se possível testar diretamente crenças nucleares ('se eu for eu mesmo, serei rejeitado') por meio de experimentos de autenticidade, registro sistemático de contraevidências reais (positive data log) e atualização das regras condicionais."
    },
    {
      id: "tcc-problema-fobia-social-e24",
      difficulty: "dificil",
      question: "Na perspectiva do continuum de gravidade na TCC (Heimberg; Hofmann; Beck), qual nuance clínica diferencia a condução do Transtorno de Ansiedade Social generalizado do Transtorno da Personalidade Esquiva (TPE)?",
      options: [
        "O TPE não envolve medo de crítica ou rejeição, tratando-se apenas de isolamento por desinteresse afetivo.",
        "O TPE apresenta crenças nucleares mais precoces e pervasivas de inferioridade, exigindo ritmo mais gradual e foco em esquemas.",
        "O TPE contraindica de modo absoluto experimentos comportamentais ou feedback por vídeo na prática clínica.",
        "No TAS há sempre prejuízo mais severo e cronicidade maior do que no Transtorno da Personalidade Esquiva."
      ],
      correctIndex: 1,
      explanation: "Estudos empíricos apoiam a hipótese do continuum entre TAS generalizado e TPE: no TPE, os esquemas de defectividade/inferioridade e a sensibilidade à vergonha são mais antigos, rígidos e globais, demandando maior investimento em aliança, trabalho em crenças nucleares/esquemas e experimentos mais graduados."
    },
    {
      id: "tcc-problema-fobia-social-e25",
      difficulty: "dificil",
      question: "Ao aplicar feedback por vídeo no TAS (Clark & Wells), constata-se que o paciente realmente ficou visivelmente corado e com voz levemente trêmula na gravação. Qual manejo clínico é mais técnico e terapêutico?",
      options: [
        "Desligar rapidamente o vídeo e afirmar que o rubor quase não apareceu para não desmotivar o paciente.",
        "Admitir que a gravação confirmou o fracasso social e iniciar meses de treino rígido de controle vocal.",
        "Validar o dado objetivo e explorar seu significado real ('mesmo visível, pareceu humano ou ridículo?'), testando em surveys.",
        "Descartar a técnica de vídeo definitivamente por ter produzido confirmação parcial da previsão inicial."
      ],
      correctIndex: 2,
      explanation: "Clark e Wells orientam que o feedback por vídeo não serve para provar 'zero ansiedade visível', mas para calibrar a distorção e desmontar o custo social! Se o rubor ou tremor aparece levemente, o clínico usa essa realidade para trabalhar aceitação e testar via mini-pesquisas (surveys) se os outros julgam isso como defeito ou traço humano normal."
    },
    {
      id: "tcc-problema-fobia-social-e26",
      difficulty: "dificil",
      question: "Ao concluir o protocolo de Clark e Wells para o Transtorno de Ansiedade Social, qual é o propósito central do 'Plano de Terapia' (Therapy Blueprint) construído colaborativamente para prevenção de recaída?",
      options: [
        "Estabelecer regras rígidas de evitação de situações novas para proteger a remissão obtida durante a terapia.",
        "Arquivar o modelo antigo e prometer que o paciente jamais voltará a sentir ansiedade em apresentações.",
        "Prescrever a retomada de comportamentos de segurança sutis sempre que surgir uma avaliação profissional difícil.",
        "Sintetizar o ciclo pessoal, os experimentos mais reveladores, sinais precoces de recaída e metas de expansão social."
      ],
      correctIndex: 3,
      explanation: "O Therapy Blueprint (Clark & Wells) consolida em documento próprio do paciente sua formulação individual, as descobertas-chave dos experimentos comportamentais, os gatilhos que costumam reativar autofoco/autópsia social e um plano contínuo de desafios sociais pós-alta para solidificar os ganhos."
    }
  ]);

  // =========================================================================
  // 6. INSÔNIA NA TCC (TCC-I / CBT-I) (+26: 9 facil, 9 medio, 8 dificil)
  // =========================================================================
  add("tcc-problema-insonia", [
    {
      id: "tcc-problema-insonia-e01",
      difficulty: "facil",
      question: "Na avaliação clínica inicial da TCC para Insônia (TCC-I), quais três fenótipos noturnos distintos são mapeados para caracterizar a queixa do paciente?",
      options: [
        "Sonambulismo recorrente, terror noturno infantil e paralisia isolada do sono ao amanhecer.",
        "Hiperssonia idiopática, cataplexia emocional diurna e movimentos periódicos de membros inferiores.",
        "Insônia aguda transitória, insônia psicótica primária e narcolepsia associada à apneia central.",
        "Insônia inicial (demora para adormecer), de manutenção (despertares noturnos) e despertar precoce."
      ],
      correctIndex: 3,
      explanation: "Na TCC-I (Morin & Espie, 2003; Perlis et al., 2005), a insônia pode manifestar-se na latência inicial (SOL elevada), na manutenção do sono (WASO elevado durante a madrugada), no despertar precoce indesejado (EMA) ou na combinação desses padrões, sempre acompanhada de queixa de prejuízo diurno."
    },
    {
      id: "tcc-problema-insonia-e02",
      difficulty: "facil",
      question: "Qual questionário breve desenvolvido por Charles Morin é amplamente utilizado na TCC-I para quantificar a gravidade clínica da insônia e monitorar resposta ao tratamento?",
      options: [
        "O Índice de Gravidade da Insônia (ISI), com sete itens sobre sintomas noturnos e impacto diurno.",
        "A Escala de Gravidade do Pânico (PDSS), focada na frequência e angústia de ataques autonômicos.",
        "O Inventário de Obsessões de Yale-Brown (Y-BOCS), dedicado a rituais de checagem e neutralização.",
        "A Escala de Ansiedade Social de Liebowitz (LSAS), voltada ao medo de avaliação em situações públicas."
      ],
      correctIndex: 0,
      explanation: "O Insomnia Severity Index (ISI — Bastien, Vallières & Morin, 2001) avalia em sete itens a dificuldade para iniciar e manter o sono, despertar precoce, satisfação com o sono e interferência diurna (escore 0–28), sendo o padrão de desfecho clínico em ensaios e consultórios de TCC-I."
    },
    {
      id: "tcc-problema-insonia-e03",
      difficulty: "facil",
      question: "Pelas regras clássicas do Controle de Estímulos (Richard Bootzin, 1972), por que o paciente com insônia deve deixar de responder e-mails, assistir séries e discutir problemas na cama?",
      options: [
        "Porque o colchão provoca desconforto postural que reduz o rendimento cognitivo durante tarefas de trabalho.",
        "Porque realizar atividades de vigília alerta na cama condiciona o cérebro a associar o quarto à ativação.",
        "Porque essas tarefas consomem excessivamente o estágio REM, eliminando os sonhos na segunda metade da noite.",
        "Porque a regra visa apenas aumentar o gasto calórico diário fazendo o paciente caminhar até a sala."
      ],
      correctIndex: 1,
      explanation: "No Controle de Estímulos (Bootzin, 1972; Perlis et al., 2005), reservar a cama exclusivamente para sono e intimidade elimina o pareamento condicionado entre quarto e estímulos de alerta, resolução de problemas ou entretenimento, restabelecendo a cama como pista discriminativa potente para o sono."
    },
    {
      id: "tcc-problema-insonia-e04",
      difficulty: "facil",
      question: "Por que protocolos de TCC-I orientam suspender cochilos diurnos — especialmente longos ou no fim da tarde — durante o tratamento da insônia crônica?",
      options: [
        "Porque cochilos diurnos elevam bruscamente a pressão arterial e causam despertares por apneia central.",
        "Porque cochilar impede que o paciente consiga preencher os horários matinais no Diário do Sono.",
        "Porque cochilos descarregam antecipadamente a pressão homeostática (Processo S), fragilizando o sono noturno.",
        "Porque qualquer sono diurno bloqueia irreversivelmente a produção de melatonina pela glândula pineal."
      ],
      correctIndex: 2,
      explanation: "Durante a vigília diurna acumula-se adenosina e pressão homeostática para dormir (Processo S de Borbély). Cochilos diurnos 'aliviam' parcialmente essa pressão, diminuindo a propensão fisiológica para iniciar e manter sono contínuo na noite seguinte e perpetuando a insônia (Morin & Espie, 2003)."
    },
    {
      id: "tcc-problema-insonia-e05",
      difficulty: "facil",
      question: "Na psicoeducação de higiene do sono dentro da TCC-I, qual mecanismo fisiológico explica por que consumir café ou energéticos no meio ou fim da tarde prejudica a qualidade do sono noturno?",
      options: [
        "A cafeína acelera a degradação da serotonina matinal, provocando pesadelos intensos logo ao deitar.",
        "A cafeína interfere apenas quando consumida menos de trinta minutos antes do horário de dormir.",
        "A cafeína gera efeito sedativo imediato seguido de hipoglicemia noturna que acorda o paciente às 4h.",
        "Com meia-vida longa (5–7h), a cafeína bloqueia receptores de adenosina e reduz a profundidade do sono."
      ],
      correctIndex: 3,
      explanation: "A cafeína é antagonista dos receptores de adenosina (base neuroquímica do Processo S) e permanece circulando por muitas horas (meia-vida média de 5 a 7 horas). Mesmo quando alguém consegue adormecer após café tardio, a cafeína residual tende a fragmentar o sono e reduzir o sono de ondas lentas."
    },
    {
      id: "tcc-problema-insonia-e06",
      difficulty: "facil",
      question: "Na TCC-I, qual é a finalidade clínica de estabelecer uma 'zona-tampão' ou período de desaceleração (wind-down) de 30 a 60 minutos antes do horário planejado para ir para a cama?",
      options: [
        "Criar transição gradual do ritmo produtivo e telas brilhantes para atividades calmas, facilitando o desligamento.",
        "Realizar tarefas de trabalho pendentes sob luz forte para esgotar rapidamente a energia mental acumulada.",
        "Aumentar o tempo total passado deitado na cama de olhos fechados para ampliar a janela de sono.",
        "Garantir que o paciente atinja relaxamento total e zero pensamentos antes de permitir-se deitar."
      ],
      correctIndex: 0,
      explanation: "O período de desaceleração (Perlis et al., 2005; Carney & Manber, 2009) ajuda o sistema nervoso a migrar do estado de alerta diurno para a desativação fisiológica e cognitiva, reduzindo exposição à luz azul estimulante e encerrando pendências antes de entrar no quarto com sonolência real."
    },
    {
      id: "tcc-problema-insonia-e07",
      difficulty: "facil",
      question: "Por que protocolos de TCC-I costumam combinar o horário fixo de acordar com a exposição à luz natural brilhante logo nas primeiras horas da manhã?",
      options: [
        "Porque a luz solar matinal aumenta imediatamente a liberação diurna de melatonina para acalmar a ansiedade.",
        "Porque a luz matinal sinaliza o início do dia ao relógio circadiano (Processo C), sincronizando a noite seguinte.",
        "Porque a luz solar substitui integralmente o Controle de Estímulos e a Terapia de Restrição do Sono.",
        "Porque olhar para a luz matinal esgota a adenosina cerebral acumulada durante a madrugada anterior."
      ],
      correctIndex: 1,
      explanation: "A luz intensa captada pela retina pela manhã é o principal sincronizador (zeitgeber) do núcleo supraquiasmático (Processo C): interrompe a secreção matinal de melatonina, aumenta o alerta diurno e programa o relógio biológico para liberar melatonina cerca de 14–16 horas depois."
    },
    {
      id: "tcc-problema-insonia-e08",
      difficulty: "facil",
      question: "No preenchimento e análise do Diário do Sono da TCC-I (Consensus Sleep Diary), o que representam respectivamente as siglas técnicas SOL e WASO?",
      options: [
        "SOL = Sono Profundo em minutos; WASO = Eficiência Percentual semanal do sono.",
        "SOL = Tempo Total na Cama; WASO = Número de horas de trabalho produtivo no dia seguinte.",
        "SOL = Latência de Início do Sono; WASO = Tempo Acordado Após o Início do Sono na madrugada.",
        "SOL = Sonolência Diurna Residual; WASO = Dose média de hipnótico utilizada antes de dormir."
      ],
      correctIndex: 2,
      explanation: "Na terminologia padronizada da medicina do sono e TCC-I (Carney et al., 2012; Perlis et al., 2005), SOL (Sleep Onset Latency) indica quantos minutos leva para adormecer após apagar as luzes, e WASO (Wake After Sleep Onset) soma os minutos passados acordado nos despertares intermediários da noite."
    },
    {
      id: "tcc-problema-insonia-e09",
      difficulty: "facil",
      question: "Qual instrução prática acompanha a entrega do Diário do Sono na TCC-I para evitar que o próprio registro piore a insônia durante a noite?",
      options: [
        "Cronometrar exatamente cada minuto acordado no celular durante a madrugada para garantir precisão absoluta.",
        "Preencher o diário apenas uma vez por mês com base na impressão geral de como foram as últimas semanas.",
        "Usar obrigatoriamente um smartwatch para copiar gráficos de estágios N3 e REM no lugar do relato pessoal.",
        "Preencher na manhã seguinte em poucos minutos usando estimativas aproximadas, sem vigiar o relógio à noite."
      ],
      correctIndex: 3,
      explanation: "Perlis et al. (2005) enfatizam que o Diário do Sono deve ser preenchido pela manhã com estimativas aproximadas: checar horas ou anotar dados durante a madrugada gera hipervigilância, clock-watching e ativação cognitiva que alimentam a própria insônia."
    },
    {
      id: "tcc-problema-insonia-e10",
      difficulty: "medio",
      question: "Na Terapia de Restrição do Sono de Arthur Spielman (sistematizada por Perlis et al., 2005), qual regra clássica orienta a titulação semanal da janela de Tempo na Cama (TIB) segundo a Eficiência do Sono (SE)?",
      options: [
        "SE >= 85%: expandir 15–30 min; SE entre 80% e 84%: manter a janela; SE < 80%: reduzir 15–30 min (acima do piso).",
        "SE >= 85%: reduzir 30 min; SE entre 80% e 84%: expandir 60 min; SE < 80%: liberar horário livre de deitar.",
        "SE >= 95%: encerrar o tratamento imediatamente; SE < 95%: restringir a janela para 3 horas noturnas fixas.",
        "SE >= 70%: dobrar o tempo na cama na semana seguinte para recuperar rapidamente o déficit acumulado."
      ],
      correctIndex: 0,
      explanation: "As regras de titulação de Spielman / Perlis et al. (2005) ajustam gradualmente o TIB com base na eficiência média semanal do Diário do Sono: expande-se 15–30 min quando o sono está consolidado (SE >= 85% ou >= 90% em alguns manuais), mantém-se na faixa intermediária (80–84%) e ajusta-se para baixo se SE < 80%, respeitando piso seguro (~5h)."
    },
    {
      id: "tcc-problema-insonia-e11",
      difficulty: "medio",
      question: "Um paciente em TCC-I segue janela de 6 horas (deitar 00h30, acordar 06h30). Na revisão semanal, seu Diário do Sono mostra Eficiência média de 91% e ele refere leve sonolência no fim da tarde. Qual ajuste técnico é indicado?",
      options: [
        "Atrasar ainda mais a hora de deitar para 01h30 visando elevar a Eficiência do Sono para exatos 100%.",
        "Antecipar a hora de deitar em 15–30 minutos (ex.: 00h15 ou 00h00), mantendo o horário fixo de acordar às 06h30.",
        "Liberar o paciente para deitar às 21h30 e dormir até 09h00 nos fins de semana para eliminar a sonolência.",
        "Suspender o Diário do Sono e indicar cochilos de uma hora todas as tardes para compensar a janela."
      ],
      correctIndex: 1,
      explanation: "Com Eficiência do Sono consolidada acima de 85–90% e presença de sonolência residual indicando necessidade de mais sono (Perlis et al., 2005), expande-se a janela de forma controlada (15–30 min mais cedo para deitar), mantendo o despertar matinal ancorado às 06h30 para preservar o ritmo circadiano."
    },
    {
      id: "tcc-problema-insonia-e12",
      difficulty: "medio",
      question: "Em que consiste a 'Terapia de Compressão do Sono' (Sleep Compression), proposta por Kenneth Lichstein, e quando costuma ser escolhida como alternativa à Restrição do Sono estrita?",
      options: [
        "Consiste em manter o paciente acordado por 36 horas seguidas, indicada para casos refratários de insônia aguda.",
        "Consiste em fragmentar o sono em quatro períodos de duas horas, indicada exclusivamente para trabalhadores noturnos.",
        "Consiste em reduzir o Tempo na Cama de modo gradual (15–30 min por semana), útil em idosos ou quadros sensíveis.",
        "Consiste em substituir totalmente regras comportamentais pela escala DBAS em pacientes sem ansiedade diurna."
      ],
      correctIndex: 2,
      explanation: "Enquanto a Restrição do Sono de Spielman reduz abruptamente o TIB até o TST médio já na primeira semana, a Compressão do Sono (Lichstein et al., 2001) aproxima o TIB do TST gradualmente ao longo de semanas, oferecendo alternativa mais tolerável e segura para idosos, pacientes muito apreensivos ou com vulnerabilidades clínicas."
    },
    {
      id: "tcc-problema-insonia-e13",
      difficulty: "medio",
      question: "Lucas usa um anel rastreador de sono todas as noites, confere gráficos de sono profundo às 6h e entra em desespero ansioso sempre que o aplicativo exibe nota abaixo de 85 pontos. Como a TCC-I aborda esse padrão ('ortossonia')?",
      options: [
        "Adota a nota do aplicativo no lugar do Diário do Sono por ser mais fidedigna que a experiência subjetiva.",
        "Prescreve adquirir um segundo dispositivo vestível para cruzar os dados e aumentar a precisão da monitoração.",
        "Recomenda verificar o aplicativo também nos despertares noturnos para identificar em qual estágio acordou.",
        "Enquadra o monitoramento compulsivo como fator perpetuante de hiperexcitação e propõe experimento sem o rastreador."
      ],
      correctIndex: 3,
      explanation: "Baron et al. (2017) descreveram a 'ortossonia' — busca perfeccionista por métricas perfeitas em rastreadores comerciais (que têm precisão limitada para estágios de sono). Na TCC-I, vigiar escores do aplicativo amplifica a ansiedade de desempenho e a catastrofização diurna, sendo indicado testar suspender o rastreamento."
    },
    {
      id: "tcc-problema-insonia-e14",
      difficulty: "medio",
      question: "Na escala DBAS de Charles Morin (1993), um paciente endossa fortemente: 'Meu cérebro perdeu para sempre a capacidade biológica de dormir sem remédio'. Qual manejo cognitivo-comportamental da TCC-I desafia essa crença?",
      options: [
        "Psicoeducação sobre o Processo S (que segue intacto), questionamento socrático e experimentos de consolidação.",
        "Interrupção abrupta da medicação na mesma noite sem consultar o médico para provar que ele dorme sozinho.",
        "Validação da crença de que o sistema biológico quebrou, limitando a terapia a aceitação passiva do hipnótico.",
        "Substituição do foco em crenças por sessões exclusivas sobre temperatura do colchão e chás relaxantes."
      ],
      correctIndex: 0,
      explanation: "A crença de 'sistema de sono quebrado/impotência' (domínio clássico da DBAS — Morin, 1993) alimenta desesperança e dependência psicológica de indutores. A TCC-I mostra que o impulso homeostático continua funcional (mas mascarado por hiperexcitação e hábitos perpetuantes) e testa na prática a recuperação da autoeficácia de sono."
    },
    {
      id: "tcc-problema-insonia-e15",
      difficulty: "medio",
      question: "Como a psicoeducação baseada em evidências da TCC-I orienta o paciente com insônia a respeito da prática de exercícios físicos ao longo do dia?",
      options: [
        "Proibir qualquer atividade física durante a TCC-I porque o gasto energético aumenta a insônia de manutenção.",
        "Incentivar exercício regular mais cedo no dia, evitando treinos muito intensos perto do horário de dormir se gerarem alerta.",
        "Prescrever corrida de alta intensidade trinta minutos antes de deitar para induzir exaustão muscular imediata.",
        "Considerar a atividade física irrelevante para o sono humano, sem impacto no Processo S ou no estresse."
      ],
      correctIndex: 1,
      explanation: "Atividade física regular melhora a consolidação do sono, o humor e a pressão homeostática; contudo, em pessoas sensíveis à hiperexcitação, treinos muito vigorosos imediatamente antes de deitar podem elevar temperatura corporal central e ativação simpática, atrasando o início do sono (Morin & Espie, 2003)."
    },
    {
      id: "tcc-problema-insonia-e16",
      difficulty: "medio",
      question: "Sônia frequentemente adormece no sofá assistindo televisão às 21h30, acorda às 22h40 para ir à cama e então passa horas totalmente desperta no quarto. Como a TCC-I explica e maneja essa cena clínica clássica?",
      options: [
        "Trata-se de prova de que Sônia deve passar a dormir definitivamente no sofá e abandonar o quarto.",
        "O episódio indica que o sofá induz melatonina endógena, bastando levar a televisão para dentro do quarto.",
        "O cochilo no sofá alivia o Processo S e o quarto dispara alerta condicionado; orienta-se ir à cama só com sono real.",
        "O padrão demonstra hiperssonia diurna primária, contraindicando o uso do Controle de Estímulos de Bootzin."
      ],
      correctIndex: 2,
      explanation: "Essa cena sintetiza os dois mecanismos centrais da TCC-I (Bootzin, 1972; Perlis et al., 2005): cochilar 1 hora no sofá 'queima' a pressão homeostática acumulada e, ao transferir-se para a cama, o quarto condicionado à vigília dispara alerta imediato. Maneja-se evitando cochilos no sofá e indo para a cama somente na janela planejada com sonolência."
    },
    {
      id: "tcc-problema-insonia-e17",
      difficulty: "medio",
      question: "Qual é o papel apropriado das técnicas de relaxamento (como relaxamento muscular progressivo ou respiração lenta) dentro de um protocolo multicomponente de TCC-I?",
      options: [
        "Substituir integralmente a Terapia de Restrição do Sono quando o paciente considera difícil atrasar o horário de deitar.",
        "Servir como técnica de esforço intenso usada na cama por horas até obrigar o organismo a desligar.",
        "Garantir sedação imediata equivalente a benzodiazepínicos de ação rápida já na primeira aplicação noturna.",
        "Reduzir a hiperexcitação somática e cognitiva pré-sono como apoio, sem transformar o relaxamento em luta para dormir."
      ],
      correctIndex: 3,
      explanation: "Na TCC-I (Morin & Espie, 2003; Perlis et al., 2005), técnicas de relaxamento são úteis como adjuvantes para baixar tensão física e alerta cognitivo no período de desaceleração, mas precisam ser apresentadas sem meta coercitiva de 'forçar o sono', sob pena de virar esforço paradoxal (modelo A-I-E)."
    },
    {
      id: "tcc-problema-insonia-e18",
      difficulty: "medio",
      question: "Um paciente desperta brevemente por volta das 3h da manhã, pensa 'Lá vem outra noite arruinada, não vou mais dormir!' e fica acordado até o amanhecer. Qual elemento de psicoeducação da TCC-I previne essa escalada?",
      options: [
        "Esclarecer que breves despertares entre ciclos de sono são fisiológicos e normais, evitando catastrofizá-los.",
        "Informar que adultos saudáveis jamais despertam durante a madrugada, confirmando a gravidade biológica do caso.",
        "Orientar o paciente a olhar imediatamente o relógio às 3h para calcular quantas horas ainda precisa recuperar.",
        "Recomendar permanecer deitado debatendo mentalmente as tarefas do dia seguinte até cansar o cérebro."
      ],
      correctIndex: 0,
      explanation: "A arquitetura normal do sono humano inclui microdespertares ao fim de ciclos (~90 min). Bons dormidores viram de lado e retomam o sono sem alarme; na insônia, catastrofizar um despertar normal dispara adrenalina e alerta cognitivo, convertendo 2 minutos de vigília fisiológica em horas de insônia (Morin & Espie, 2003)."
    },
    {
      id: "tcc-problema-insonia-e19",
      difficulty: "dificil",
      question: "Na clínica da insônia, o que caracteriza a chamada 'insônia paradoxal' (percepção errônea do estado de sono — Allison Harvey & Nicole Tang, 2012) e qual postura clínica é recomendada na TCC-I?",
      options: [
        "Simulação consciente para obter atestados médicos, exigindo confrontação firme e encerramento imediato da TCC-I.",
        "Relato sincero de quase nenhum sono apesar de sono objetivo maior, ligado a hiperatividade cortical; valida-se e aplica-se TCC-I.",
        "Ausência total de qualquer atividade cerebral de sono na polissonografia por mais de trinta dias consecutivos.",
        "Tipo de insônia que responde apenas a altas doses de hipnóticos, sendo formalmente refratário a intervenções psicológicas."
      ],
      correctIndex: 1,
      explanation: "Harvey e Tang (2012) explicam que a discrepância subjetivo-objetiva não é fingimento: alta atividade cortical/cognitiva durante estágios leves (N1/N2) e viés temporal fazem o paciente vivenciar o sono como vigília contínua. A TCC-I acolhe o sofrimento real sem invalidar e reduz a hiperexcitação e a vigilância noturna."
    },
    {
      id: "tcc-problema-insonia-e20",
      difficulty: "dificil",
      question: "No Modelo Neurocognitivo da Insônia formulado por Michael Perlis e colaboradores (1997) e na teoria da hiperexcitação (Riemann et al.), qual mecanismo neurofisiológico condicionado sustenta a insônia crônica?",
      options: [
        "Redução crônica da temperatura corporal central acompanhada de excesso patológico de ondas delta no início da noite.",
        "Degeneração progressiva dos neurônios produtores de orexina no hipotálamo lateral, idêntica à narcolepsia.",
        "Hiperexcitação cortical condicionada (aumento de ondas rápidas beta/gama no início do sono) ligada ao ambiente do quarto.",
        "Inibição completa do sistema nervoso simpático durante a vigília diurna causando fadiga extrema irreversível."
      ],
      correctIndex: 2,
      explanation: "O Modelo Neurocognitivo (Perlis et al., 1997) ampliou os 3 Ps de Spielman ao demonstrar hiperexcitação cortical condicionada (atividade EEG de alta frequência — beta/gama — no período peri-sono), aumentando o processamento sensorial e de memória ao deitar e explicando por que o paciente sente-se 'ligado' exatamente ao encostar a cabeça no travesseiro."
    },
    {
      id: "tcc-problema-insonia-e21",
      difficulty: "dificil",
      question: "Na Terapia Baseada em Mindfulness para Insônia (MBT-I), desenvolvida por Jason Ong (2014), qual componente específico distingue a abordagem ao complementar Controle de Estímulos e Restrição do Sono?",
      options: [
        "Substituir a Restrição do Sono por duas horas noturnas de meditação sentada obrigatória dentro da cama.",
        "Usar a meditação com o objetivo direto de apagar a consciência em cinco minutos e zerar despertares noturnos.",
        "Eliminar o Diário do Sono e todas as recomendações comportamentais em favor de práticas contemplativas puras.",
        "Reduzir a 'excitação secundária' (luta emocional e apego rígido ao sono) cultivando aceitação e meta-consciência da vigília."
      ],
      correctIndex: 3,
      explanation: "Jason Ong (2014, 2017) integrou mindfulness às técnicas comportamentais da TCC-I (MBT-I) diferenciando excitação primária (alerta cognitivo/fisiológico) de excitação secundária (o sofrimento, julgamento e luta contra estar acordado). Cultivar postura não-reativa e flexível reduz o esforço paradoxal e amplia a adesão às regras comportamentais."
    },
    {
      id: "tcc-problema-insonia-e22",
      difficulty: "dificil",
      question: "Um jovem de 22 anos procura TCC-I queixando-se de nunca conseguir dormir antes das 3h da manhã quando precisa trabalhar às 8h; porém, nas férias, dorme facilmente das 3h às 11h com ótimo descanso. Qual hipótese diferencial orienta a conduta?",
      options: [
        "Transtorno do Atraso da Fase de Sono-Vigília (circadiano), exigindo luz matinal e realinhamento de fase além da rotina.",
        "Insônia psicofisiológica clássica pura, cuja única indicação é manter a janela restrita das 22h às 03h.",
        "Insônia paradoxal grave com percepção errônea do sono, exigindo polissonografia imediata de sete noites.",
        "Apneia obstrutiva do sono severa, caracterizada especificamente pela facilidade de dormir após as 3h da manhã."
      ],
      correctIndex: 0,
      explanation: "No Transtorno do Atraso da Fase de Sono-Vigília (DSWPD — comum em adolescentes e adultos jovens), o sono tem arquitetura e duração normais quando alinhado ao relógio interno atrasado! Confundi-lo com insônia primária leva a erro técnico; o manejo combina luz brilhante matinal estratégica, redução de luz à noite, avanço gradual de fase e avaliação médica para melatonina cronobiótica."
    },
    {
      id: "tcc-problema-insonia-e23",
      difficulty: "dificil",
      question: "Segundo estudos clínicos de Charles Morin e colaboradores (2004) sobre retirada de hipnóticos (benzodiazepínicos/drogas Z) associada à TCC-I, qual protocolo multidisciplinar apresenta melhores taxas de sucesso duradouro?",
      options: [
        "Suspensão abrupta do hipnótico na primeira consulta de psicologia sem comunicação prévia com o médico prescritor.",
        "Integrar TCC-I a um esquema médico lento e programado de desmame, preparando o paciente para insônia rebote transitória.",
        "Manter o uso 'se necessário' (PRN) nas noites difíceis durante a retirada para reforçar a autonomia psicológica.",
        "Adiar o início da TCC-I até que o paciente fique seis meses totalmente livre de medicação por conta própria."
      ],
      correctIndex: 1,
      explanation: "Morin et al. (2004) demonstraram que combinar TCC-I com um plano médico gradual e estruturado de redução (nunca suspensão abrupta nem uso PRN, que reforça dependência psicológica) alcança altas taxas de abstinência duradoura, sobretudo quando o paciente é psicoeducado sobre eventual insônia rebote temporária."
    },
    {
      id: "tcc-problema-insonia-e24",
      difficulty: "dificil",
      question: "Em contextos de atenção primária e geriatria, Daniel Buysse e colaboradores (2011) validaram a Terapia Comportamental Breve para Insônia (BBTI). Quais são seus quatro pilares operacionais centrais?",
      options: [
        "Reescrita imaginativa de pesadelos, treino auditivo atencional, higiene alimentar estrita e polissonografia mensal.",
        "Intenção paradoxal exclusiva, escala DBAS-16 diária, cochilos terapêuticos de 45 min e uso de luz azul noturna.",
        "Reduzir o tempo na cama, levantar no mesmo horário, ir deitar só sonolento e sair da cama se não dormir.",
        "Oito sessões semanais de reestruturação de crenças infantis combinadas à suspensão imediata de cafeína e exercício."
      ],
      correctIndex: 2,
      explanation: "A BBTI (Buysse et al., 2011) condensa os ingredientes comportamentais mais potentes da TCC-I em 2 sessões presenciais e 2 breves contatos telefônicos ao longo de 4 semanas, apoiada nas quatro regras simples baseadas nos Processos S e C: reduzir TIB, despertar fixo, deitar só com sono e não ficar acordado na cama."
    },
    {
      id: "tcc-problema-insonia-e25",
      difficulty: "dificil",
      question: "Um paciente resiste à regra de sair da cama no Controle de Estímulos argumentando: 'Na noite em que saí, fiquei 40 minutos na sala e perdi sono; a técnica não funcionou para me fazer dormir rápido'. Qual esclarecimento técnico da TCC-I corrige esse equívoco?",
      options: [
        "Concordar que a regra falhou e orientar que volte a ficar deitado acordado para descansar pelo menos o corpo.",
        "Aumentar a iluminação da sala e sugerir usar o celular para tornar a espera mais agradável e menos tediosa.",
        "Explicar que a regra só funciona se o paciente adormecer em menos de cinco minutos ao retornar ao quarto.",
        "Esclarecer que sair da cama não visa induzir sono imediato naquela noite, mas descondicionar cama = vigília a médio prazo."
      ],
      correctIndex: 3,
      explanation: "Um mal-entendido frequente no Controle de Estímulos (Bootzin; Perlis et al., 2005) é tratá-lo como 'pílula imediata' para adormecer em minutos. Seu objetivo é reeducação por condicionamento ao longo de semanas: impedir que a cama fique pareada à frustração e vigília — e ainda construir pressão homeostática adicional."
    },
    {
      id: "tcc-problema-insonia-e26",
      difficulty: "dificil",
      question: "Na sessão de encerramento e prevenção de recaída da TCC-I (Morin & Espie, 2003; Perlis et al., 2005), qual diretriz protege melhor o paciente quando ocorrer uma noite isolada mal dormida sob estresse meses após a alta?",
      options: [
        "Encarar como oscilação normal e manter despertar fixo e janela habitual, sem compensar cochilando ou deitando cedo.",
        "Recuperar imediatamente o sono perdido deitando duas horas mais cedo na noite seguinte e tirando cochilo à tarde.",
        "Reiniciar no dia seguinte o uso preventivo de hipnóticos por uma semana para impedir qualquer risco de cronificação.",
        "Retornar ao monitoramento minuto a minuto no relógio e em aplicativos para vigiar se a eficiência caiu abaixo de 85%."
      ],
      correctIndex: 0,
      explanation: "Na prevenção de recaída da TCC-I (Morin & Espie, 2003), noites ruins eventuais diante de estresse são esperadas em qualquer adulto saudável. O que reativa a insônia crônica não é a noite ruim em si, mas reacionar os fatores perpetuantes de Spielman (compensar deitando cedo, dormir até tarde, cochilar ou catastrofizar)."
    }
  ]);
})();
