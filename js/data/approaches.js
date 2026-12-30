(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  window.PsicoQuest.tfByLevel = window.PsicoQuest.tfByLevel || {};
  window.PsicoQuest.matchByLevel = window.PsicoQuest.matchByLevel || {};

  window.PsicoQuest.APPROACHES = [
    /* ===================== ABORDAGENS CLÍNICAS (6) ===================== */
    {
      id: "tcc",
      group: "abordagem",
      name: "TCC",
      fullName: "Terapia Cognitivo-Comportamental",
      shortDesc: "Pensamentos, crenças, esquemas, ACT, DBT, compaixão, metacognição e comportamento.",
      color: "#3B63D4",
      colorSoft: "rgba(59, 99, 212, 0.12)",
      icon: "brain",
      founders: "Aaron Beck, Albert Ellis, Judith Beck, Jeffrey Young, Steven Hayes, Marsha Linehan, Paul Gilbert, Adrian Wells",
      levels: [
        { id: "tcc-teoria-modelo", approachId: "tcc", category: "teoria", title: "Terapia Cognitiva Clássica (Aaron Beck)", subtitle: "Modelo cognitivo, pensamentos automáticos, crenças centrais e RPD.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-trec", approachId: "tcc", category: "teoria", title: "TREC — Albert Ellis", subtitle: "Modelo ABCDE, exigências absolutistas e aceitação incondicional.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-esquemas", approachId: "tcc", category: "teoria", title: "Terapia dos Esquemas (Jeffrey Young)", subtitle: "Esquemas iniciais desadaptativos, domínios, modos e reparentalização.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-act-dbt", approachId: "tcc", category: "teoria", title: "ACT — Aceitação e Compromisso (Hayes)", subtitle: "Hexaflex, flexibilidade psicológica, desfusão cognitiva e valores.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-dbt", approachId: "tcc", category: "teoria", title: "DBT — Comportamental Dialética (Linehan)", subtitle: "Teoria biossocial, mente sábia, regulação emocional, TIPP e DEAR MAN.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-cft-mct", approachId: "tcc", category: "teoria", title: "CFT — Focada na Compaixão (Gilbert)", subtitle: "3 sistemas emocionais, vergonha, autocrítica e mente compassiva.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-mct", approachId: "tcc", category: "teoria", title: "MCT — Terapia Metacognitiva (Wells)", subtitle: "Crenças sobre o pensar, CAS, Atenção Plena Desapegada e ATT.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-teoria-distorcoes", approachId: "tcc", category: "teoria", title: "Distorções Cognitivas & Mindfulness (MBCT)", subtitle: "Catastrofização, leitura mental, filtro mental e prevenção de recaída.", questionsPerRun: 15, poolSize: 50 },

        { id: "tcc-problema-depressao", approachId: "tcc", category: "problema", title: "Depressão na TCC", subtitle: "Tríade negativa, ativação comportamental e reestruturação.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-problema-ansiedade", approachId: "tcc", category: "problema", title: "Ansiedade Generalizada (TAG) na TCC", subtitle: "Intolerância à incerteza, preocupação crônica e manejo cognitivo.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-problema-panico", approachId: "tcc", category: "problema", title: "Transtorno de Pânico & Agorafobia", subtitle: "Ciclo do pânico de Clark, exposição interoceptiva e comportamentos de segurança.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-problema-toc", approachId: "tcc", category: "problema", title: "TOC na TCC", subtitle: "Exposição e Prevenção de Resposta (EPR) e crenças de hiper-responsabilidade.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-problema-fobia-social", approachId: "tcc", category: "problema", title: "Ansiedade Social na TCC", subtitle: "Modelo de Clark & Wells, atenção autofocada e experimentos sociais.", questionsPerRun: 15, poolSize: 50 },
        { id: "tcc-problema-insonia", approachId: "tcc", category: "problema", title: "Insônia na TCC (TCC-I)", subtitle: "Controle de estímulos, restrição do sono e crenças disfuncionais sobre dormir.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "psicanalise",
      group: "abordagem",
      name: "Psicanálise",
      fullName: "Psicanálise Clássica e Escolas Pós-Freudianas",
      shortDesc: "Inconsciente, linguagem, relações objetais, transferência e formação de sintomas.",
      color: "#8E3B63",
      colorSoft: "rgba(142, 59, 99, 0.12)",
      icon: "layers",
      founders: "Sigmund Freud, Jacques Lacan, Donald Winnicott, Melanie Klein, Wilfred Bion",
      levels: [
        { id: "psi-teoria-freud", approachId: "psicanalise", category: "teoria", title: "Psicanálise Freudiana (1ª e 2ª Tópica)", subtitle: "Inconsciente, Id/Ego/Superego, sonhos, atos falhos e pulsões.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-teoria-lacan", approachId: "psicanalise", category: "teoria", title: "Psicanálise Lacaniana (Jacques Lacan)", subtitle: "Real, Simbólico e Imaginário, Estádio do Espelho, Outro e significante.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-teoria-winnicott-klein", approachId: "psicanalise", category: "teoria", title: "Donald Winnicott — Ambiente & Brincar", subtitle: "Mãe suficientemente boa, holding, objeto transicional e verdadeiro/falso self.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-teoria-klein", approachId: "psicanalise", category: "teoria", title: "Melanie Klein & Wilfred Bion", subtitle: "Posições esquizoparanoide e depressiva, identificação projetiva e rêverie.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-teoria-posfreud", approachId: "psicanalise", category: "teoria", title: "Mecanismos de Defesa & Transferência", subtitle: "Recalque, projeção, sublimação, transferência, resistência e elaboração.", questionsPerRun: 15, poolSize: 50 },

        { id: "psi-problema-melancolia", approachId: "psicanalise", category: "problema", title: "Luto & Melancolia", subtitle: "Perda do objeto, ambivalência afetiva e autocrítica contra o Eu.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-problema-histeria", approachId: "psicanalise", category: "problema", title: "Histeria & Conversão Somática", subtitle: "Corpo falante, recalque, desejo insatisfeito e casos clássicos.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-problema-obsessiva", approachId: "psicanalise", category: "problema", title: "Neurose Obsessiva", subtitle: "Pensamentos intrusivos, isolamento do afeto, anulação retroativa e dúvida.", questionsPerRun: 15, poolSize: 50 },
        { id: "psi-problema-neuroses", approachId: "psicanalise", category: "problema", title: "Angústia & Fobias na Psicanálise", subtitle: "Angústia-sinal, deslocamento fóbico (Pequeno Hans) e compulsão à repetição.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "sistemica",
      group: "abordagem",
      name: "Sistêmica",
      fullName: "Psicologia Sistêmica, Família & Casais",
      shortDesc: "Sistemas, genograma, comunicação, escolas familiares e dinâmicas conjugais.",
      color: "#0E7490",
      colorSoft: "rgba(14, 116, 144, 0.12)",
      icon: "users",
      founders: "Gregory Bateson, Salvador Minuchin, Jay Haley, Murray Bowen, Virginia Satir, Michael White, Monica McGoldrick, Sue Johnson",
      levels: [
        { id: "sis-teoria-sistemas", approachId: "sistemica", category: "teoria", title: "Teoria dos Sistemas & Cibernética", subtitle: "Circularidade, homeostase, morfogênese e axiomas da comunicação.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-genograma", approachId: "sistemica", category: "teoria", title: "Genograma & Mapeamento Familiar", subtitle: "Simbologia de McGoldrick, 3 gerações, vínculos, conflitos e cortes emocionais.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-estrutural-estrategica", approachId: "sistemica", category: "teoria", title: "Terapia Estrutural (Salvador Minuchin)", subtitle: "Subsistemas, fronteiras claras/difusas/rígidas, hierarquia e encenação.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-estrategica", approachId: "sistemica", category: "teoria", title: "Terapia Estratégica (Haley & MRI)", subtitle: "Solução tentada como problema, paradoxos e mudança de 1ª e 2ª ordem.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-milao-bowen", approachId: "sistemica", category: "teoria", title: "Escola de Milão & Intergeracional (Bowen)", subtitle: "Hipotetização, neutralidade, diferenciação do self e lealdades invisíveis.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-narrativa-solucoes", approachId: "sistemica", category: "teoria", title: "Terapia Narrativa (White & Epston)", subtitle: "Externalização do problema, re-autoria e histórias alternativas.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-solucoes", approachId: "sistemica", category: "teoria", title: "Terapia Focada na Solução (de Shazer)", subtitle: "Pergunta do milagre, exceções, escalas 0–10 e recursos futuros.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-satir-colaborativa", approachId: "sistemica", category: "teoria", title: "Experiencial (Virginia Satir & Whitaker)", subtitle: "Autoestima, congruência, 4 posturas sob estresse e escultura familiar.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-teoria-eft-colaborativa", approachId: "sistemica", category: "teoria", title: "EFT (Sue Johnson) & Colaborativa", subtitle: "Apego adulto na EFT, emoções primárias e postura do não-saber (Anderson).", questionsPerRun: 15, poolSize: 50 },

        { id: "sis-problema-familia", approachId: "sistemica", category: "problema", title: "Conflitos Familiares & Filhos", subtitle: "Paciente identificado, triangulação, fronteiras e coalizões na família.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-problema-casais", approachId: "sistemica", category: "problema", title: "Terapia de Casal & Vínculo Conjugal", subtitle: "Ciclo perseguidor-distanciador, Gottman, EFT e infidelidade.", questionsPerRun: 15, poolSize: 50 },
        { id: "sis-problema-divorcio", approachId: "sistemica", category: "problema", title: "Divórcio & Famílias Reconstituídas", subtitle: "Coparentalidade, conflitos de lealdade e reorganização de subsistemas.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "behaviorismo",
      group: "abordagem",
      name: "Behaviorismo",
      fullName: "Behaviorismo & Análise do Comportamento",
      shortDesc: "Aprendizagem, análise funcional, Bandura, comportamento verbal, ABA e FAP.",
      color: "#1F8A70",
      colorSoft: "rgba(31, 138, 112, 0.12)",
      icon: "activity",
      founders: "Ivan Pavlov, John Watson, B. F. Skinner, Albert Bandura, Robert Kohlenberg",
      levels: [
        { id: "beh-teoria-condicionamento", approachId: "behaviorismo", category: "teoria", title: "Condicionamento Clássico & Operante", subtitle: "Estímulos, respostas, reforço positivo/negativo e punição.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-teoria-funcional", approachId: "behaviorismo", category: "teoria", title: "Análise Funcional & Esquemas de Reforço", subtitle: "Tríplice contingência (ABC), extinção e modelagem.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-teoria-bandura", approachId: "behaviorismo", category: "teoria", title: "Aprendizagem Social (Albert Bandura)", subtitle: "Modelação, experimento do boneco Bobo, autoeficácia e determinismo recíproco.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-teoria-verbal", approachId: "behaviorismo", category: "teoria", title: "Comportamento Verbal & Regras (Skinner)", subtitle: "Mando, tato, ecoico, intraverbal, comportamento governado por regras e eventos privados.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-teoria-vertentes", approachId: "behaviorismo", category: "teoria", title: "Terapias Clínicas: FAP, IBCT & ABA", subtitle: "CRB1/CRB2 na FAP (Kohlenberg), IBCT e dimensões científicas da ABA.", questionsPerRun: 15, poolSize: 50 },

        { id: "beh-problema-fobias", approachId: "behaviorismo", category: "problema", title: "Fobias & Esquiva", subtitle: "Teoria dos dois fatores, dessensibilização sistemática e exposição.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-problema-habitos", approachId: "behaviorismo", category: "problema", title: "Procrastinação & Mudança de Hábitos", subtitle: "Controle de estímulos, reforçadores imediatos vs. atrasados e autocontrole.", questionsPerRun: 15, poolSize: 50 },
        { id: "beh-problema-tea-aba", approachId: "behaviorismo", category: "problema", title: "Intervenção no TEA com ABA", subtitle: "Ensino estruturado e naturalístico, reforçamento diferencial e comunicação funcional.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "humanismo",
      group: "abordagem",
      name: "Humanismo & Existencial",
      fullName: "Psicologia Humanista, Gestalt & Existencial",
      shortDesc: "ACP (Rogers), Maslow, Gestalt (Perls), Daseinsanalyse, Logoterapia e sentido.",
      color: "#D96B27",
      colorSoft: "rgba(217, 107, 39, 0.12)",
      icon: "sun",
      founders: "Carl Rogers, Abraham Maslow, Fritz Perls, Viktor Frankl, Medard Boss, Irvin Yalom",
      levels: [
        { id: "hum-teoria-rogers-maslow", approachId: "humanismo", category: "teoria", title: "ACP — Carl Rogers", subtitle: "Tendência atualizante, empatia, congruência e aceitação positiva incondicional.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-teoria-maslow", approachId: "humanismo", category: "teoria", title: "Psicologia Humanista — Abraham Maslow", subtitle: "Hierarquia das necessidades, motivações-D vs. B, autorrealização e experiências de pico.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-teoria-gestalt-fenom", approachId: "humanismo", category: "teoria", title: "Gestalt-Terapia (Fritz & Laura Perls)", subtitle: "Aqui-e-agora, awareness, ciclo de contato, mecanismos de bloqueio e Beisser.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-teoria-dasein", approachId: "humanismo", category: "teoria", title: "Fenomenologia & Daseinsanalyse", subtitle: "Husserl (epoché), Heidegger (Dasein), Binswanger, Medard Boss e ser-no-mundo.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-teoria-existencial", approachId: "humanismo", category: "teoria", title: "Logoterapia (Frankl) & Existencial (Yalom)", subtitle: "Vontade de sentido, dilemas existenciais, liberdade e responsabilidade.", questionsPerRun: 15, poolSize: 50 },

        { id: "hum-problema-sentido", approachId: "humanismo", category: "problema", title: "Vazio Existencial & Propósito", subtitle: "Neurose dominical, tédio crônico e reconexão com valores.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-problema-autoestima", approachId: "humanismo", category: "problema", title: "Autoestima & Incongruência do Self", subtitle: "Condições de valor, Self real vs. Self ideal e autenticidade.", questionsPerRun: 15, poolSize: 50 },
        { id: "hum-problema-luto", approachId: "humanismo", category: "problema", title: "Luto, Finitude & Ressignificação", subtitle: "Confronto com a mortalidade, acolhimento existencial e sentidos após perdas.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "jung",
      group: "abordagem",
      name: "Psicologia Analítica",
      fullName: "Psicologia Analítica (Junguiana & Pós-Junguiana)",
      shortDesc: "Arquétipos, tipos psicológicos, individuação, símbolos, Sombra e escolas pós-junguianas.",
      color: "#6D4CBB",
      colorSoft: "rgba(109, 76, 187, 0.12)",
      icon: "compass",
      founders: "Carl Gustav Jung, Marie-Louise von Franz, Michael Fordham, James Hillman",
      levels: [
        { id: "jung-teoria-arquetipos", approachId: "jung", category: "teoria", title: "Inconsciente Coletivo & Arquétipos", subtitle: "Inconsciente pessoal vs. coletivo, Persona, arquétipos e complexos.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-teoria-tipos", approachId: "jung", category: "teoria", title: "Tipos Psicológicos & Funções Psíquicas", subtitle: "Introversão/extroversão, pensamento, sentimento, sensação, intuição e função inferior.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-teoria-individuacao", approachId: "jung", category: "teoria", title: "Self, Anima/Animus & Individuação", subtitle: "Jornada rumo à totalidade, diálogo com o inconsciente e função transcendente.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-teoria-simbolos", approachId: "jung", category: "teoria", title: "Símbolos, Sincronicidade & Alquimia", subtitle: "Signo vs. símbolo, amplificação, nigredo/albedo/rubedo e eventos acausais.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-teoria-posjung", approachId: "jung", category: "teoria", title: "Escolas Pós-Junguianas (Clássica, Fordham & Hillman)", subtitle: "Von Franz, Self primário infantil e psicologia arquetípica.", questionsPerRun: 15, poolSize: 50 },

        { id: "jung-problema-sombra", approachId: "jung", category: "problema", title: "Sombra & Projeções nas Relações", subtitle: "Integração da Sombra, Sombra Dourada e complexos constelados.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-problema-meiaidade", approachId: "jung", category: "problema", title: "Crise da Meia-Idade & Identidade", subtitle: "Esgotamento da Persona, segunda metade da vida e enantiodromia.", questionsPerRun: 15, poolSize: 50 },
        { id: "jung-problema-sonhos", approachId: "jung", category: "problema", title: "Sonhos & Pesadelos na Clínica Junguiana", subtitle: "Função compensatória, amplificação simbólica e imaginação ativa.", questionsPerRun: 15, poolSize: 50 }
      ]
    },

    /* ===================== BASES CIENTÍFICAS & DESENVOLVIMENTO (4) ===================== */
    {
      id: "ppb",
      group: "bases",
      name: "Processos Básicos",
      fullName: "Processos Psicológicos Básicos",
      shortDesc: "Sensação, percepção, atenção, memória, aprendizagem, pensamento, linguagem, motivação, emoção e sono.",
      color: "#4F46E5",
      colorSoft: "rgba(79, 70, 229, 0.12)",
      icon: "eye",
      founders: "Wilhelm Wundt, Hermann Ebbinghaus, William James, Alan Baddeley, Daniel Kahneman, Paul Ekman",
      levels: [
        { id: "ppb-teoria-sensopercepcao-atencao", approachId: "ppb", category: "teoria", title: "Sensação & Percepção", subtitle: "Psicofísica, limiares, leis da Gestalt e constância perceptiva.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-teoria-atencao", approachId: "ppb", category: "teoria", title: "Atenção & Controle Cognitivo", subtitle: "Atenção seletiva, sustentada, dividida, Broadbent, Treisman e Stroop.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-teoria-memoria-aprendizagem", approachId: "ppb", category: "teoria", title: "Sistemas de Memória & Esquecimento", subtitle: "Atkinson-Shiffrin, Baddeley, curva de Ebbinghaus e consolidação.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-teoria-aprendizagem", approachId: "ppb", category: "teoria", title: "Processos de Aprendizagem", subtitle: "Habituação, sensibilização, aprendizagem latente, insight e transferência.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-teoria-pensamento-linguagem", approachId: "ppb", category: "teoria", title: "Pensamento, Linguagem & Inteligência", subtitle: "Heurísticas (Kahneman), solução de problemas, linguagem e inteligência.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-teoria-motivacao-emocao", approachId: "ppb", category: "teoria", title: "Motivação & Emoção", subtitle: "James-Lange, Cannon-Bard, Schachter-Singer, Ekman e autodeterminação.", questionsPerRun: 15, poolSize: 50 },

        { id: "ppb-problema-vieses-esquecimento", approachId: "ppb", category: "problema", title: "Vieses Cognitivos & Falsas Memórias", subtitle: "Efeito de desinformação (Loftus), cegueira por desatenção e ilusões.", questionsPerRun: 15, poolSize: 50 },
        { id: "ppb-problema-sono-consciencia", approachId: "ppb", category: "problema", title: "Sono, Ritmos Circadianos & Consciência", subtitle: "Fases do sono (NREM/REM), privação de sono e consolidação mnemônica.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "desenvolvimento",
      group: "bases",
      name: "Desenvolvimento",
      fullName: "Psicologia do Desenvolvimento & Ciclo Vital",
      shortDesc: "Autores clássicos, todas as fases do ciclo vital (Papalia & Martorell) e desafios por faixa etária.",
      color: "#15803D",
      colorSoft: "rgba(21, 128, 61, 0.12)",
      icon: "sprout",
      founders: "Jean Piaget, Lev Vygotsky, Erik Erikson, John Bowlby, Mary Ainsworth, Henri Wallon, Urie Bronfenbrenner, Diane Papalia & Gabriela Martorell",
      levels: [
        { id: "des-teoria-piaget", approachId: "desenvolvimento", category: "teoria", title: "Jean Piaget — Epistemologia Genética", subtitle: "Assimilação, acomodação, equilibração e os 4 estágios cognitivos.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-teoria-vygotsky", approachId: "desenvolvimento", category: "teoria", title: "Lev Vygotsky — Sociointeracionismo", subtitle: "ZDP, mediação simbólica, fala egocêntrica/interior e cultura.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-teoria-erikson", approachId: "desenvolvimento", category: "teoria", title: "Erik Erikson — 8 Estágios Psicossociais", subtitle: "Crises do ciclo vital, identidade, generatividade e integridade.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-teoria-bowlby", approachId: "desenvolvimento", category: "teoria", title: "John Bowlby & Mary Ainsworth — Apego", subtitle: "Base segura, Situação Estranha e padrões de apego seguro/inseguro.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-teoria-wallon-bronf", approachId: "desenvolvimento", category: "teoria", title: "Henri Wallon & Urie Bronfenbrenner", subtitle: "Afetividade-motricidade (Wallon) e Modelo Bioecológico (Bronfenbrenner).", questionsPerRun: 15, poolSize: 50 },

        { id: "des-fase-prenatal-primeira", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Pré-Natal & Primeira Infância (0–3 anos)", subtitle: "Papalia & Martorell: princípios de Baltes, teratógenos, reflexos, linguagem inicial e apego.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-fase-segunda-infancia", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Segunda Infância (3–6 anos)", subtitle: "Papalia & Martorell: função simbólica, teoria da mente, brincar (Parten) e estilos parentais.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-fase-terceira-infancia", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Terceira Infância / Idade Escolar (6–11 anos)", subtitle: "Papalia & Martorell: operações concretas, funções executivas, escola, autoestima e pares.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-fase-adolescencia", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Adolescência (11–20 anos)", subtitle: "Papalia & Martorell: puberdade, cérebro adolescente, Elkind, Kohlberg e identidade (Marcia).", questionsPerRun: 15, poolSize: 50 },
        { id: "des-fase-adultez-jovem", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Início da Vida Adulta & Adultez Emergente (20–40)", subtitle: "Papalia & Martorell: Arnett, pensamento pós-formal, Schaie, intimidade (Sternberg) e carreira.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-fase-meia-idade-tardia", approachId: "desenvolvimento", category: "teoria", subGroup: "fases", title: "Vida Adulta Intermediária (40–65) & Tardia (65+)", subtitle: "Papalia & Martorell: inteligência fluida/cristalizada, geração sanduíche, modelo SOC e finitude.", questionsPerRun: 15, poolSize: 50 },

        { id: "des-problema-infancia", approachId: "desenvolvimento", category: "problema", title: "Infância, Brincar & Sinais de Alerta", subtitle: "Marcos do desenvolvimento, estilos parentais e intervenção precoce.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-problema-adolescencia", approachId: "desenvolvimento", category: "problema", title: "Adolescência & Identidade", subtitle: "Moratória psicossocial, cérebro adolescente, pares e transições.", questionsPerRun: 15, poolSize: 50 },
        { id: "des-problema-envelhecimento", approachId: "desenvolvimento", category: "problema", title: "Envelhecimento Saudável", subtitle: "Senescência vs. senilidade, seletividade socioemocional e etarismo.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "neuropsicologia",
      group: "bases",
      name: "Neuropsicologia",
      fullName: "Neuropsicologia, Neurociências & Psicofarmacologia",
      shortDesc: "Bases neuroanatômicas, funções cognitivas, psicofarmacologia básica e um nível dedicado para cada transtorno.",
      color: "#2563EB",
      colorSoft: "rgba(37, 99, 235, 0.12)",
      icon: "cpu",
      founders: "Alexander Luria, Brenda Milner, António Damásio, Barbara Wilson, Stephen Stahl",
      levels: [
        { id: "neu-teoria-funcoes", approachId: "neuropsicologia", category: "teoria", title: "Lobos Cerebrais, Luria & Neuroplasticidade", subtitle: "Unidades funcionais de Luria, lateralização hemisférica e reserva cognitiva.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-teoria-executivas", approachId: "neuropsicologia", category: "teoria", title: "Funções Executivas & Córtex Pré-Frontal", subtitle: "Controle inibitório, flexibilidade, memória operacional e circuitos frontais.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-teoria-memoria-emocao", approachId: "neuropsicologia", category: "teoria", title: "Neurobiologia da Memória, Linguagem & Emoção", subtitle: "Hipocampo (caso H.M.), sistema límbico, marcador somático e vias da linguagem.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-teoria-psicofarmacologia", approachId: "neuropsicologia", category: "teoria", title: "Psicofarmacologia Básica: Classes & Sinapses", subtitle: "Neurotransmissores, ISRS/IRSN, estabilizadores, antipsicóticos, benzodiazepínicos e estimulantes.", questionsPerRun: 15, poolSize: 50 },

        { id: "neu-problema-tdah", approachId: "neuropsicologia", category: "problema", title: "TDAH na Neuropsicologia", subtitle: "Redes fronto-estriatais, controle inibitório, avaliação e manejo cognitivo.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-problema-alzheimer", approachId: "neuropsicologia", category: "problema", title: "Doença de Alzheimer & Demências", subtitle: "CCL, Alzheimer, demência frontotemporal, vascular e reserva cognitiva.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-problema-afasias", approachId: "neuropsicologia", category: "problema", title: "Afasias & Transtornos de Linguagem", subtitle: "Afasia de Broca, Wernicke, condução, anômica e reabilitação linguística.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-problema-tea", approachId: "neuropsicologia", category: "problema", title: "TEA (Autismo) na Neuropsicologia", subtitle: "Teoria da mente, coerência central, flexibilidade executiva e perfil sensorial.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-problema-tce-avc", approachId: "neuropsicologia", category: "problema", title: "AVC, TCE & Reabilitação Cognitiva", subtitle: "Heminegligência, síndromes frontais (Phineas Gage), amnésias e compensação.", questionsPerRun: 15, poolSize: 50 },
        { id: "neu-problema-psicofarmacos", approachId: "neuropsicologia", category: "problema", title: "Adesão, Efeitos Colaterais & Interface Psiquiatria", subtitle: "Latência terapêutica, descontinuação, psicoterapia combinada e trabalho interdisciplinar.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    /* ===================== CLÍNICA, SAÚDE & AVALIAÇÃO (4) ===================== */
    {
      id: "psicopatologia",
      group: "clinica_saude",
      name: "Psicopatologia",
      fullName: "Psicopatologia & DSM-5-TR",
      shortDesc: "Semiologia psíquica, manuais diagnósticos e níveis individuais por transtorno mental.",
      color: "#B91C1C",
      colorSoft: "rgba(185, 28, 28, 0.12)",
      icon: "stethoscope",
      founders: "Karl Jaspers, Emil Kraepelin, Georges Canguilhem, Paulo Dalgalarrondo, DSM-5-TR",
      levels: [
        { id: "pat-teoria-semiologia", approachId: "psicopatologia", category: "teoria", title: "Semiologia Psíquica & Exame do Estado Mental", subtitle: "Funções psíquicas, ilusão vs. alucinação, delírio vs. obsessão e afeto.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-teoria-sistemas", approachId: "psicopatologia", category: "teoria", title: "DSM-5-TR, CID-11, Normalidade & Fenomenologia", subtitle: "Diagnóstico categórico vs. dimensional, Canguilhem, Jaspers e antipatologização.", questionsPerRun: 15, poolSize: 50 },

        { id: "pat-problema-depressao", approachId: "psicopatologia", category: "problema", title: "Transtornos Depressivos", subtitle: "TDM, distimia (TDP), anedonia, risco suicida e diagnóstico diferencial do luto.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-problema-bipolar", approachId: "psicopatologia", category: "problema", title: "Transtorno Bipolar", subtitle: "Mania (Tipo I), hipomania (Tipo II), ciclotimia e erros diagnósticos.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-problema-toc", approachId: "psicopatologia", category: "problema", title: "Transtorno Obsessivo-Compulsivo (TOC)", subtitle: "Obsessões, compulsões, níveis de insight e espectro obsessivo.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-problema-esquizofrenia", approachId: "psicopatologia", category: "problema", title: "Esquizofrenia & Psicose", subtitle: "Sintomas positivos, negativos, desorganização e curso longitudinal.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-problema-personalidade", approachId: "psicopatologia", category: "problema", title: "Transtornos da Personalidade", subtitle: "Clusters A, B e C: Borderline, Narcisista, Antissocial, Esquiva e TPOC.", questionsPerRun: 15, poolSize: 50 },
        { id: "pat-problema-tept", approachId: "psicopatologia", category: "problema", title: "TEPT & Transtornos de Trauma", subtitle: "Revivência, esquiva, hipervigilância e diferencial com Estresse Agudo.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    /* ===================== EDUCAÇÃO, INSTITUIÇÕES, SOCIEDADE & ESPORTE (4) ===================== */
    {
      id: "escolar",
      group: "contextos",
      name: "Escolar & Educação",
      fullName: "Psicologia Escolar e da Educação",
      shortDesc: "Teorias da aprendizagem, crítica à medicalização, políticas públicas, inclusão e convivência.",
      color: "#0F766E",
      colorSoft: "rgba(15, 118, 110, 0.12)",
      icon: "graduation",
      founders: "Maria Helena Souza Patto, Marilene Proença, David Ausubel, Paulo Freire, Lev Vygotsky",
      levels: [
        { id: "esc-teoria-fundamentos", approachId: "escolar", category: "teoria", title: "Psicologia Escolar Crítica (Patto)", subtitle: "Virada crítica, produção do fracasso escolar e atuação institucional.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-teoria-aprendizagem", approachId: "escolar", category: "teoria", title: "Teorias da Aprendizagem na Escola", subtitle: "Ausubel (significativa), Piaget, Vygotsky, Wallon e Paulo Freire na sala de aula.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-teoria-politicas", approachId: "escolar", category: "teoria", title: "Políticas Públicas, PPP & Lei 13.935", subtitle: "LDB, BNCC, ECA, Referências do CREPOP/CFP e gestão democrática escolar.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-teoria-motivacao-escolar", approachId: "escolar", category: "teoria", title: "Motivação, Autorregulação & Afeto na Escola", subtitle: "Metas de aprendizagem, autoeficácia acadêmica, clima afetivo e metacognição.", questionsPerRun: 15, poolSize: 50 },

        { id: "esc-problema-medicalizacao", approachId: "escolar", category: "problema", title: "Queixa Escolar & Medicalização", subtitle: "Despatologização do fracasso escolar, dificuldades vs. transtornos e rede.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-problema-inclusao", approachId: "escolar", category: "problema", title: "Educação Inclusiva & AEE", subtitle: "LBI 13.146/2015, PEI, acessibilidade atitudinal e inclusão de alunos com deficiência/TEA.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-problema-bullying", approachId: "escolar", category: "problema", title: "Bullying, Violência & Práticas Restaurativas", subtitle: "Clima escolar, cyberbullying, papel dos espectadores e mediação.", questionsPerRun: 15, poolSize: 50 },
        { id: "esc-problema-opc", approachId: "escolar", category: "problema", title: "Orientação Profissional, Evasão & Saúde Docente", subtitle: "Escolha de carreira, prevenção à evasão e combate ao burnout de professores.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "avaliacao",
      group: "clinica_saude",
      name: "Avaliação Psicológica",
      fullName: "Avaliação Psicológica & Psicometria",
      shortDesc: "Psicometria, TCT/TRI, SATEPSI, entrevista clínica, contextos aplicados e laudos CFP.",
      color: "#B45309",
      colorSoft: "rgba(180, 83, 9, 0.12)",
      icon: "clipboard",
      founders: "Alfred Binet, Luiz Pasquali, Anne Anastasi, Stephen Finn, CFP / SATEPSI",
      levels: [
        { id: "ava-teoria-psicometria", approachId: "avaliacao", category: "teoria", title: "Psicometria: Validade, Precisão & Normas", subtitle: "Evidências de validade, fidedignidade, padronização, percentis, Z e T.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-teoria-tri-tct", approachId: "avaliacao", category: "teoria", title: "TCT vs. TRI & Construção de Testes", subtitle: "Teoria Clássica dos Testes, Teoria de Resposta ao Item, análise fatorial e adaptação.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-teoria-satepsi-etica", approachId: "avaliacao", category: "teoria", title: "SATEPSI, Res. CFP 31/2022 & Ética", subtitle: "Testes favoráveis, prazos, uso privativo (Lei 4.119/62) e justiça avaliativa.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-teoria-tecnicas", approachId: "avaliacao", category: "teoria", title: "Testes Objetivos vs. Projetivos & Observação", subtitle: "Fundamentos psicométricos e projetivos (sem expor itens privativos) e multimétodo.", questionsPerRun: 15, poolSize: 50 },

        { id: "ava-problema-pratica", approachId: "avaliacao", category: "problema", title: "Psicodiagnóstico & Entrevista Clínica", subtitle: "Enquadre, levantamento de hipóteses, entrevista lúdica e integração de dados.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-problema-laudos", approachId: "avaliacao", category: "problema", title: "Documentos & Laudos (CFP 06/2019)", subtitle: "Declaração, Atestado, Relatório, Laudo, Parecer, sigilo e guarda de 5 anos.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-problema-contextos", approachId: "avaliacao", category: "problema", title: "Contextos: Forense, Trânsito, Armas & RH", subtitle: "Especificidades técnicas e éticas na perícia judicial, trânsito e seleção.", questionsPerRun: 15, poolSize: 50 },
        { id: "ava-problema-vieses", approachId: "avaliacao", category: "problema", title: "Vieses Avaliativos & Avaliação Terapêutica", subtitle: "Efeito Halo, Barnum, desejabilidade social e devolutiva colaborativa (Finn).", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "hospitalar",
      group: "clinica_saude",
      name: "Psicologia Hospitalar",
      fullName: "Psicologia Hospitalar & Cuidados em Saúde",
      shortDesc: "Tríade paciente-família-equipe, UTI, psico-oncologia, protocolo SPIKES, pediatria e cuidados paliativos.",
      color: "#E11D48",
      colorSoft: "rgba(225, 29, 72, 0.12)",
      icon: "heartPulse",
      founders: "Mathilde Neder, Bellkiss Romano, Valdemar Angerami-Camon, Alfredo Simonetti, Cicely Saunders, Elisabeth Kübler-Ross",
      levels: [
        { id: "hos-teoria-fundamentos", approachId: "hospitalar", category: "teoria", title: "Fundamentos & Setting Hospitalar", subtitle: "História no Brasil (Neder/Romano), tríade paciente-família-equipe, leito e prontuário.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-teoria-modelos", approachId: "hospitalar", category: "teoria", title: "Coping, Psico-oncologia & Diagnóstico Situacional", subtitle: "Lazarus & Folkman, avaliação psicológica no hospital, adesão e psiconeuroimunologia.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-teoria-comunicacao", approachId: "hospitalar", category: "teoria", title: "Comunicação de Más Notícias & Interconsulta", subtitle: "Protocolo SPIKES, interconsulta psicológica, trabalho em equipe e vínculo breve.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-teoria-paliativos", approachId: "hospitalar", category: "teoria", title: "Cuidados Paliativos, Bioética & Dor Total", subtitle: "Cicely Saunders, Dor Total, ortotanásia vs. distanásia, DAV e luto antecipatório.", questionsPerRun: 15, poolSize: 50 },

        { id: "hos-problema-uti", approachId: "hospitalar", category: "problema", title: "UTI, Emergência & Urgência Hospitalar", subtitle: "Delirium, síndrome pós-UTI, acolhimento familiar, urgência subjetiva e luto agudo.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-problema-oncologia", approachId: "hospitalar", category: "problema", title: "Psico-oncologia, Dor Crônica & Doenças Graves", subtitle: "Impacto do diagnóstico, imagem corporal, manejo da dor crônica e adesão terapêutica.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-problema-pediatria", approachId: "hospitalar", category: "problema", title: "Pediatria, UTI Neonatal & Obstetrícia", subtitle: "Hospitalização infantil, preparo pré-cirúrgico lúdico, Método Canguru e luto perinatal.", questionsPerRun: 15, poolSize: 50 },
        { id: "hos-problema-equipe", approachId: "hospitalar", category: "problema", title: "Saúde da Equipe, Transplantes & Bariátrica", subtitle: "Fadiga por compaixão, grupos Balint, avaliação pré-operatória e doação de órgãos.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "esporte",
      group: "contextos",
      name: "Esporte & e-Sports",
      fullName: "Psicologia do Esporte & e-Sports",
      shortDesc: "Rendimento, Estado de Flow, preparação mental, lesões, equipes e alta performance nos e-Sports.",
      color: "#EA580C",
      colorSoft: "rgba(234, 88, 12, 0.12)",
      icon: "trophy",
      founders: "Coleman Griffith, Mihaly Csikszentmihalyi, Yuri Hanin, Robert Weinberg, Daniel Gould, Katia Rubio",
      levels: [
        { id: "esp-teoria-fundamentos", approachId: "esporte", category: "teoria", title: "Fundamentos da Psicologia do Esporte", subtitle: "História (Griffith/Rubio), esporte de rendimento vs. iniciação e ética esportiva.", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-teoria-arousal-flow", approachId: "esporte", category: "teoria", title: "Ativação, Ansiedade & Estado de Flow", subtitle: "Yerkes-Dodson, IZOF (Hanin), Teoria da Catástrofe e Flow (Csikszentmihalyi).", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-teoria-habilidades", approachId: "esporte", category: "teoria", title: "Habilidades Psicológicas (PST)", subtitle: "Metas SMART, visualização mental (PETTLEP), self-talk e rotinas pré-jogo.", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-teoria-esports", approachId: "esporte", category: "teoria", title: "Psicologia dos e-Sports & Performance Digital", subtitle: "Tempo de reação, controle de tilt, comunicação em scrims, sono e carreira pro-player.", questionsPerRun: 15, poolSize: 50 },

        { id: "esp-problema-pressao", approachId: "esporte", category: "problema", title: "Pressão Competitiva & Choking", subtitle: "Paralisia sob pressão, foco atencional sob estresse e recuperação pós-erro.", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-problema-lesoes", approachId: "esporte", category: "problema", title: "Lesões, Afastamento & Aposentadoria", subtitle: "Luto esportivo, medo de relesão, adesão à fisioterapia e transição de carreira.", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-problema-equipes", approachId: "esporte", category: "problema", title: "Equipes, Liderança & Times de e-Sports", subtitle: "Coesão de tarefa vs. social, comunicação em partidas, comissão técnica e pais.", questionsPerRun: 15, poolSize: 50 },
        { id: "esp-problema-burnout-esporte", approachId: "esporte", category: "problema", title: "Burnout Esportivo, Overtraining & Tilt", subtitle: "Esgotamento físico-mental, toxicidade online, carga de treinos e saúde mental.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "juridica",
      group: "contextos",
      name: "Jurídica & Forense",
      fullName: "Psicologia Jurídica & Forense",
      shortDesc: "Perícia, assistência técnica, guarda, depoimento especial, ECA/SINASE, violência doméstica e direitos humanos.",
      color: "#7C3AED",
      colorSoft: "rgba(124, 58, 237, 0.12)",
      icon: "scale",
      founders: "Mira y López, Leila Maria Torraca de Brito, Sidney Shine, Sônia Rovinski, CFP (Res. 08/2010 & 06/2019)",
      levels: [
        { id: "jur-teoria-fundamentos", approachId: "juridica", category: "teoria", title: "Fundamentos, Ética & Perícia vs. Assistência", subtitle: "Interface Psicologia-Direito, autonomia técnica, CPC, Res. CFP 08/2010 e limites éticos.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-teoria-pericia", approachId: "juridica", category: "teoria", title: "Avaliação Pericial, Laudos & Depoimento Especial", subtitle: "Quesitos judiciais, Lei 13.431/2017 (escuta vs. depoimento especial) e memória testemunhal.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-teoria-familia-direito", approachId: "juridica", category: "teoria", title: "Direito de Família, Guarda & Alienação Parental", subtitle: "Guarda compartilhada, estudo psicossocial, mediação familiar e crítica científica à SAP.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-teoria-criminologia", approachId: "juridica", category: "teoria", title: "Criminologia Crítica, Cárcere & Justiça Restaurativa", subtitle: "Exame criminológico, teoria da rotulação, saúde mental prisional e práticas restaurativas.", questionsPerRun: 15, poolSize: 50 },

        { id: "jur-problema-infancia-eca", approachId: "juridica", category: "problema", title: "ECA, Acolhimento, Adoção & Poder Familiar", subtitle: "Proteção integral, habilitação para adoção, acolhimento institucional e família acolhedora.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-problema-sinase", approachId: "juridica", category: "problema", title: "Adolescente em Conflito com a Lei & SINASE", subtitle: "Medidas socioeducativas (LA, PSC, internação), PIA e defesa de direitos juvenis.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-problema-violencia", approachId: "juridica", category: "problema", title: "Violência Doméstica, Lei Maria da Penha & Vítimas", subtitle: "Ciclo da violência, atendimento não revitimizante, grupos reflexivos e violência sexual.", questionsPerRun: 15, poolSize: 50 },
        { id: "jur-problema-interdicao", approachId: "juridica", category: "problema", title: "Curatela, Capacidade Civil (LBI) & Mediação", subtitle: "Estatuto da Pessoa com Deficiência (LBI), tomada de decisão apoiada e mediação judicial.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "social",
      group: "contextos",
      name: "Social & Comunitária",
      fullName: "Psicologia Social, Política & Comunitária",
      shortDesc: "Influência social, grupos, Psicologia Crítica e Política, interseccionalidade, direitos humanos e SUAS.",
      color: "#BE185D",
      colorSoft: "rgba(190, 24, 93, 0.12)",
      icon: "globe",
      founders: "Kurt Lewin, Solomon Asch, Stanley Milgram, Serge Moscovici, Silvia Lane, Ignacio Martín-Baró, Maritza Montero",
      levels: [
        { id: "soc-teoria-cognicao", approachId: "social", category: "teoria", title: "Cognição Social, Influência & Grupos", subtitle: "Conformidade (Asch), obediência (Milgram), dissonância cognitiva e identidade social.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-teoria-critica", approachId: "social", category: "teoria", title: "Psicologia Social Crítica & Representações", subtitle: "Silvia Lane, Martín-Baró, Representações Sociais (Moscovici) e conscientização.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-teoria-grupos-identidade", approachId: "social", category: "teoria", title: "Dinâmica de Grupos, Liderança & Identidade Social", subtitle: "Kurt Lewin, pensamento grupal (Janis), polarização, coesão e Tajfel/Turner.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-teoria-politica", approachId: "social", category: "teoria", title: "Psicologia Política, Ideologia & Movimentos Sociais", subtitle: "Consciência política, desinformação, democracia, mobilização coletiva e subjetividade.", questionsPerRun: 15, poolSize: 50 },

        { id: "soc-problema-preconceito", approachId: "social", category: "problema", title: "Preconceito, Estereótipos & Discriminação", subtitle: "Racismo estrutural, estigma, viés implícito, efeito espectador e redução de conflitos.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-problema-comunitaria", approachId: "social", category: "problema", title: "Psicologia Comunitária & SUAS (CRAS/CREAS)", subtitle: "Território, fortalecimento comunitário, PAIF/PAEFI e direitos sociais.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-problema-genero-raca", approachId: "social", category: "problema", title: "Relações Raciais, Gênero & Interseccionalidade", subtitle: "Branquitude, racismo institucional, interseccionalidade (Crenshaw) e Resoluções do CFP.", questionsPerRun: 15, poolSize: 50 },
        { id: "soc-problema-vulnerabilidade", approachId: "social", category: "problema", title: "População de Rua, Migração & Direitos Humanos", subtitle: "Pobreza multidimensional, Consultório na Rua, acolhimento de migrantes e intersetorialidade.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "pot",
      group: "contextos",
      name: "Institucional & Trabalho",
      fullName: "Psicologia Institucional, Organizacional e do Trabalho",
      shortDesc: "Análise Institucional (Bleger/Lourau), Clínicas do Trabalho (Dejours/Clot), cultura, grupos e saúde do trabalhador.",
      color: "#0369A1",
      colorSoft: "rgba(3, 105, 161, 0.12)",
      icon: "briefcase",
      founders: "José Bleger, René Lourau, Georges Lapassade, Pichon-Rivière, Christophe Dejours, Yves Clot, Edgar Schein, Marlene Guirado",
      levels: [
        { id: "pot-teoria-institucional", approachId: "pot", category: "teoria", title: "Psicologia Institucional & Análise Institucional", subtitle: "Bleger (psicohigiene), Lourau & Lapassade (instituído/instituinte, analisador, implicação) e Guirado.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-teoria-trabalho", approachId: "pot", category: "teoria", title: "Psicodinâmica do Trabalho & Clínicas do Trabalho", subtitle: "Christophe Dejours (prescrito vs. real, reconhecimento), Yves Clot e Ergologia.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-teoria-organizacoes", approachId: "pot", category: "teoria", title: "Cultura, Clima, Liderança & Motivação", subtitle: "Escola das Relações Humanas, Schein, estilos de liderança e segurança psicológica.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-teoria-grupos-dispositivos", approachId: "pot", category: "teoria", title: "Grupos Operativos, Ergonomia & Dispositivos", subtitle: "Pichon-Rivière (tarefa, porta-voz), Análise Ergonômica (AET) e intervenção institucional.", questionsPerRun: 15, poolSize: 50 },

        { id: "pot-problema-gestao", approachId: "pot", category: "problema", title: "Seleção, Avaliação de Desempenho & T&D", subtitle: "Recrutamento ético, competências, feedback, treinamento e desenvolvimento.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-problema-saude", approachId: "pot", category: "problema", title: "Burnout, Assédio Moral & Riscos Psicossociais", subtitle: "Esgotamento ocupacional (CID-11), assédio moral/organizacional e prevenção.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-problema-precarizacao", approachId: "pot", category: "problema", title: "Precarização, Desemprego & Trabalho Digital", subtitle: "Uberização, gestão algorítmica, teletrabalho, hiperconectividade e sentidos do trabalho.", questionsPerRun: 15, poolSize: 50 },
        { id: "pot-problema-conflitos-inst", approachId: "pot", category: "problema", title: "Poder, Burocracia & Inclusão nas Instituições", subtitle: "Violência institucional, silenciamento, diversidade/inclusão PCD e mediação institucional.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "pesquisa",
      group: "bases",
      name: "Pesquisa & Evidências",
      fullName: "Metodologia de Pesquisa & Prática Baseada em Evidências",
      shortDesc: "Método científico, quanti e quali, revisões sistemáticas, leitura crítica, projetos APA e PBEP.",
      color: "#4338CA",
      colorSoft: "rgba(67, 56, 202, 0.12)",
      icon: "flask",
      founders: "Karl Popper, Donald Campbell, Laurence Bardin, Braun & Clarke, APA Task Force (PBEP), CEP/CONEP",
      levels: [
        { id: "pes-teoria-metodos", approachId: "pesquisa", category: "teoria", title: "Delineamentos Quantitativos & Experimentais", subtitle: "Variáveis, grupo controle, ensaios clínicos, correlação e validade interna/externa.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-teoria-estatistica-pbep", approachId: "pesquisa", category: "teoria", title: "Estatística Aplicada & Evidências (PBEP)", subtitle: "Correlação vs. causalidade, valor-p, tamanho de efeito, poder estatístico e tripé PBEP.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-teoria-qualitativa", approachId: "pesquisa", category: "teoria", title: "Pesquisa Qualitativa, Entrevistas & Análise Temática", subtitle: "Bardin, Braun & Clarke, fenomenologia, Grounded Theory, saturação e reflexividade.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-teoria-revisao", approachId: "pesquisa", category: "teoria", title: "Revisão Sistemática, Metanálise & PRISMA", subtitle: "Estratégia PICO, protocolo PRISMA, avaliação de viés, heterogeneidade e forest plot.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-teoria-instrumentos", approachId: "pesquisa", category: "teoria", title: "Escalas, Questionários & Métodos Mistos", subtitle: "Escalas Likert, validade ecológica, triangulação quanti-quali e pesquisa-ação.", questionsPerRun: 15, poolSize: 50 },

        { id: "pes-problema-etica-replicacao", approachId: "pesquisa", category: "problema", title: "Ética em Pesquisa (CEP) & Crise de Replicação", subtitle: "TCLE, Resolução CNS 466/510, viés de publicação, p-hacking e ciência aberta.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-problema-leitura-critica", approachId: "pesquisa", category: "problema", title: "Leitura Crítica de Artigos & Pseudociências", subtitle: "Identificar falácias, vieses amostrais, conflito de interesses e pseudociência.", questionsPerRun: 15, poolSize: 50 },
        { id: "pes-problema-projetos", approachId: "pesquisa", category: "problema", title: "Projetos de Pesquisa, TCC & Normas APA", subtitle: "Problema de pesquisa, hipóteses, escrita científica (APA 7ª ed.) e Plataforma Brasil.", questionsPerRun: 15, poolSize: 50 }
      ]
    },
    {
      id: "saude_etica",
      group: "clinica_saude",
      name: "História, Ética & SUS",
      fullName: "História da Psicologia, Ética Profissional & Saúde Pública",
      shortDesc: "História global e brasileira, Código de Ética, Bioética, APS/SUS, RAPS/CAPS, emergências e prevenção ao suicídio.",
      color: "#0D9488",
      colorSoft: "rgba(13, 148, 136, 0.12)",
      icon: "shield",
      founders: "Wilhelm Wundt, William James, George Engel, Franco Basaglia, Nise da Silveira, CFP",
      levels: [
        { id: "sae-teoria-historia", approachId: "saude_etica", category: "teoria", title: "História & Epistemologia da Psicologia", subtitle: "Wundt, Estruturalismo, Funcionalismo, Gestalt, Revolução Cognitiva e matrizes científicas.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-teoria-escolas-br", approachId: "saude_etica", category: "teoria", title: "Psicologia no Brasil: História, Lei 4.119 & CFP", subtitle: "Origens brasileiras, regulamentação em 1962, Sistema Conselhos, DCNs e compromisso social.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-teoria-etica", approachId: "saude_etica", category: "teoria", title: "Código de Ética (CFP) & Sigilo Profissional", subtitle: "Sigilo e quebra ética, vedações, publicidade sóbria e responsabilidade profissional.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-teoria-bioetica-dh", approachId: "saude_etica", category: "teoria", title: "Bioética, Laicidade & Atendimento Online (TDICs)", subtitle: "Princípios bioéticos, laicidade, direitos humanos e Resolução CFP 09/2024.", questionsPerRun: 15, poolSize: 50 },

        { id: "sae-problema-hospitalar", approachId: "saude_etica", category: "problema", title: "Psicologia da Saúde & Atenção Primária (UBS/ESF)", subtitle: "Modelo biopsicossocial, promoção de saúde, eMulti, doenças crônicas e adesão na APS.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-problema-sus", approachId: "saude_etica", category: "problema", title: "SUS, RAPS, CAPS & Reforma Psiquiátrica", subtitle: "Lei 10.216/2001, Nise da Silveira, luta antimanicomial, matriciamento e redução de danos.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-problema-emergencias", approachId: "saude_etica", category: "problema", title: "Psicologia em Emergências, Desastres & Crises", subtitle: "Primeiros Cuidados Psicológicos (PCP/OMS), desastres socioambientais e trabalho em rede.", questionsPerRun: 15, poolSize: 50 },
        { id: "sae-problema-suicidio-prevencao", approachId: "saude_etica", category: "problema", title: "Prevenção ao Suicídio, Crise & Posvenção", subtitle: "Fatores de risco e proteção, plano de segurança, manejo ético, rede CAPS e posvenção.", questionsPerRun: 15, poolSize: 50 }
      ]
    }
  ];

  // Reorder areas into progressive curriculum order across the 4 formative axes
  const CURRICULUM_ORDER = [
    // Eixo 1: Fundamentos & Bases Científicas
    "ppb", "desenvolvimento", "neuropsicologia", "pesquisa",
    // Eixo 2: Abordagens Psicoterapêuticas
    "psicanalise", "behaviorismo", "tcc", "humanismo", "jung", "sistemica",
    // Eixo 3: Clínica, Avaliação & Saúde Pública
    "psicopatologia", "avaliacao", "hospitalar", "saude_etica",
    // Eixo 4: Sociedade, Educação, Trabalho & Campos Aplicados
    "social", "escolar", "pot", "juridica", "esporte"
  ];
  window.PsicoQuest.APPROACHES.sort((a, b) => {
    const ia = CURRICULUM_ORDER.indexOf(a.id);
    const ib = CURRICULUM_ORDER.indexOf(b.id);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
})();
