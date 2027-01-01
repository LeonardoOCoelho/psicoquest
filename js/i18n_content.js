(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.I18N = window.PsicoQuest.I18N || {};

  /* =========================================================================
   * Localized Content Catalog (EN & ES)
   * Covers:
   * - All 35 Achievements (title & desc)
   * - All 19 Areas / Trails (name, fullName, shortDesc)
   * - All 171 Level Titles across the 19 Trails
   * ========================================================================= */

  const ACHIEVEMENTS = {
    "first-step": {
      en: { title: "First Steps", desc: "Complete your first round of questions." },
      es: { title: "Primeros Pasos", desc: "Completa tu primera ronda de preguntas." }
    },
    "daily-hero": {
      en: { title: "Mind on Track", desc: "Complete a Daily Challenge." },
      es: { title: "Mente al Día", desc: "Completa un Desafío Diario." }
    },
    "perfect-run": {
      en: { title: "Surgical Precision", desc: "Score 100% on a round of questions." },
      es: { title: "Precisión Quirúrgica", desc: "Acierta el 100% de las preguntas en una ronda." }
    },
    "tcc-master": {
      en: { title: "Distortion Hunter", desc: "Earn 3 stars on any CBT level." },
      es: { title: "Cazador de Distorsiones", desc: "Consigue 3 estrellas en cualquier nivel de TCC." }
    },
    "psi-master": {
      en: { title: "Dive into the Unconscious", desc: "Earn 3 stars on any Psychoanalysis level." },
      es: { title: "Inmersión en el Inconsciente", desc: "Consigue 3 estrellas en cualquier nivel de Psicoanálisis." }
    },
    "beh-master": {
      en: { title: "Master of Contingencies", desc: "Earn 3 stars on any Behaviorism level." },
      es: { title: "Maestro de las Contingencias", desc: "Consigue 3 estrellas en cualquier nivel de Conductismo." }
    },
    "hum-master": {
      en: { title: "In Search of Meaning", desc: "Earn 3 stars in Humanistic & Existential Psychology." },
      es: { title: "En Busca de Sentido", desc: "Consigue 3 estrellas en Humanismo y Existencial." }
    },
    "jung-master": {
      en: { title: "Shadow Integrator", desc: "Earn 3 stars in Analytical Psychology." },
      es: { title: "Integrador de la Sombra", desc: "Consigue 3 estrellas en Psicología Analítica." }
    },
    "ava-player": {
      en: { title: "Ethical Evaluator", desc: "Complete a Psychological Assessment level." },
      es: { title: "Evaluador Ético", desc: "Completa un nivel de Evaluación Psicológica." }
    },
    "clinical-1": {
      en: { title: "Clinical Eye", desc: "Finish your first Clinical Case in the Simulator." },
      es: { title: "Mirada Clínica", desc: "Finaliza tu primer Caso Clínico en el Simulador." }
    },
    "clinical-3": {
      en: { title: "Seasoned Therapist", desc: "Finish at least 3 different Clinical Cases." },
      es: { title: "Terapeuta Experimentado", desc: "Finaliza al menos 3 Casos Clínicos diferentes." }
    },
    "srs-reviewer": {
      en: { title: "Iron Memory", desc: "Complete a session in the Error Notebook (Spaced Repetition)." },
      es: { title: "Memoria de Acero", desc: "Completa una sesión en el Cuaderno de Errores (Repetición Espaciada)." }
    },
    "minigame-trio": {
      en: { title: "Quick Reflex", desc: "Play all 3 Mini-Challenge formats." },
      es: { title: "Reflejo Rápido", desc: "Juega los 3 formatos de Minidesafíos." }
    },
    "polymath": {
      en: { title: "Psyche Polymath", desc: "Play levels in at least 5 different Psychology areas." },
      es: { title: "Polímata de la Psique", desc: "Juega niveles en al menos 5 áreas diferentes de la Psicología." }
    },
    "streak-3": {
      en: { title: "Consistency (3 days)", desc: "Complete study activities for 3 consecutive days." },
      es: { title: "Constancia (3 días)", desc: "Completa actividades de estudio durante 3 días seguidos." }
    },
    "streak-7": {
      en: { title: "Unstoppable Week (7 days)", desc: "Keep your study streak going for 7 days in a row." },
      es: { title: "Semana Imparable (7 días)", desc: "Mantén tu racha de estudios durante 7 días seguidos." }
    },
    "streak-14": {
      en: { title: "Solid Habit (14 days)", desc: "Study psychology for 14 consecutive days." },
      es: { title: "Hábito Consolidado (14 días)", desc: "Estudia psicología durante 14 días consecutivos." }
    },
    "streak-30": {
      en: { title: "Month of the Mind (30 days)", desc: "Reach the legendary milestone of 30 consecutive days." },
      es: { title: "Mes de la Mente (30 días)", desc: "Alcanza la marca legendaria de 30 días seguidos." }
    },
    "veteran-250": {
      en: { title: "Study Veteran", desc: "Answer 250 total questions across the platform." },
      es: { title: "Veterano de Estudios", desc: "Responde 250 preguntas en total en la plataforma." }
    },
    "tf-master": {
      en: { title: "True or False Master", desc: "Answer 25 True or False questions correctly on the trails." },
      es: { title: "Maestro de V o F", desc: "Acierta 25 preguntas de Verdadero o Falso en las rutas." }
    },
    "match-master": {
      en: { title: "Matching Master", desc: "Complete 15 Match-the-Columns challenges on the trails." },
      es: { title: "Maestro de las Asociaciones", desc: "Completa 15 desafíos de Relacionar Columnas en las rutas." }
    },
    "levels-10": {
      en: { title: "Trail Marathoner", desc: "Complete at least 10 different levels." },
      es: { title: "Maratonista de Rutas", desc: "Completa al menos 10 niveles diferentes." }
    },
    "stars-50": {
      en: { title: "Star Shower", desc: "Earn 50 stars across all levels combined." },
      es: { title: "Lluvia de Estrellas", desc: "Consigue 50 estrellas sumando todos los niveles." }
    },
    "stars-150": {
      en: { title: "Psychological Constellation", desc: "Earn 150 stars across all levels combined." },
      es: { title: "Constelación Psicológica", desc: "Consigue 150 estrellas sumando todos los niveles." }
    },
    "library-reader": {
      en: { title: "Curious Reader", desc: "Explore study guides from 5 different areas in the Library." },
      es: { title: "Lector Curioso", desc: "Explora guías de 5 áreas diferentes en la Biblioteca." }
    },
    "esporte-player": {
      en: { title: "Mental Athlete", desc: "Complete a Sports & e-Sports Psychology level." },
      es: { title: "Atleta Mental", desc: "Completa un nivel de Psicología del Deporte y e-Sports." }
    },
    "escolar-player": {
      en: { title: "Critical School Lens", desc: "Complete a School & Educational Psychology level." },
      es: { title: "Mirada Escolar Crítica", desc: "Completa un nivel de Psicología Escolar y de la Educación." }
    },
    "theory-explorer": {
      en: { title: "Master of Schools", desc: "Play 3 or more Theory levels within the same approach." },
      es: { title: "Maestro de las Corrientes", desc: "Juega 3 o más niveles de Teorías dentro de un mismo enfoque." }
    },
    "exam-finisher": {
      en: { title: "Exam Ready", desc: "Complete your first Custom Mock Exam." },
      es: { title: "Listo para el Examen", desc: "Completa tu primer Simulacro Personalizado." }
    },
    "notebook-organizer": {
      en: { title: "Organized Notebook", desc: "Bookmark at least 1 question and create 1 personal note." },
      es: { title: "Cuaderno Organizado", desc: "Marca al menos 1 pregunta como favorita y crea 1 nota personal." }
    },
    "social-pot": {
      en: { title: "Social & Work Perspective", desc: "Play a Social or Organizational/Work Psychology (I/O) level." },
      es: { title: "Mirada Social y Laboral", desc: "Juega un nivel de Psicología Social u Organizacional y del Trabajo." }
    },
    "science-ethics": {
      en: { title: "Scientist & Ethicist", desc: "Play Research & Evidence or History, Ethics & Public Health." },
      es: { title: "Científico y Ético", desc: "Juega Investigación y Evidencias o Historia, Ética y Salud Pública." }
    },
    "lightning-10": {
      en: { title: "Psychological Bolt", desc: "Get 10 or more correct answers in a single 60s Lightning round." },
      es: { title: "Rayo Psicológico", desc: "Acierta 10 o más preguntas en una sola ronda del Modo Relámpago (60s)." }
    },
    "flashcards-20": {
      en: { title: "Flashcard Master", desc: "Review 20 or more technical-term Flashcards in SRS mode." },
      es: { title: "Maestro de las Tarjetas", desc: "Repasa 20 o más Tarjetas de términos técnicos en modo SRS." }
    },
    "studied-10": {
      en: { title: "Dedicated Reader", desc: "Mark 10 or more guides or topics as studied in the Library." },
      es: { title: "Lector Dedicado", desc: "Marca 10 o más guías o temas como estudiados en la Biblioteca." }
    }
  };

  const AREAS = {
    tcc: {
      en: {
        name: "CBT",
        fullName: "Cognitive Behavioral Therapy",
        shortDesc: "Thoughts, core beliefs, schemas, ACT, DBT, compassion, metacognition, and behavior."
      },
      es: {
        name: "TCC",
        fullName: "Terapia Cognitivo-Conductual",
        shortDesc: "Pensamientos, creencias, esquemas, ACT, DBT, compasión, metacognición y conducta."
      }
    },
    psicanalise: {
      en: {
        name: "Psychoanalysis",
        fullName: "Classical Psychoanalysis & Post-Freudian Schools",
        shortDesc: "Unconscious, language, object relations, transference, and symptom formation."
      },
      es: {
        name: "Psicoanálisis",
        fullName: "Psicoanálisis Clásico y Escuelas Posfreudianas",
        shortDesc: "Inconsciente, lenguaje, relaciones objetales, transferencia y formación de síntomas."
      }
    },
    sistemica: {
      en: {
        name: "Systemic",
        fullName: "Systemic, Family & Couples Psychology",
        shortDesc: "Systems theory, genograms, communication, family schools, and couple dynamics."
      },
      es: {
        name: "Sistémica",
        fullName: "Psicología Sistémica, Familia y Parejas",
        shortDesc: "Sistemas, genograma, comunicación, escuelas familiares y dinámicas conyugales."
      }
    },
    behaviorismo: {
      en: {
        name: "Behaviorism",
        fullName: "Behaviorism & Behavior Analysis",
        shortDesc: "Learning, functional analysis, Bandura, verbal behavior, ABA, and FAP."
      },
      es: {
        name: "Conductismo",
        fullName: "Conductismo y Análisis de la Conducta",
        shortDesc: "Aprendizaje, análisis funcional, Bandura, conducta verbal, ABA y FAP."
      }
    },
    humanismo: {
      en: {
        name: "Humanistic & Existential",
        fullName: "Humanistic, Gestalt & Existential Psychology",
        shortDesc: "PCA (Rogers), Maslow, Gestalt (Perls), Daseinsanalysis, Logotherapy, and meaning."
      },
      es: {
        name: "Humanismo y Existencial",
        fullName: "Psicología Humanista, Gestalt y Existencial",
        shortDesc: "ACP (Rogers), Maslow, Gestalt (Perls), Daseinsanálisis, Logoterapia y sentido."
      }
    },
    jung: {
      en: {
        name: "Analytical Psychology",
        fullName: "Analytical Psychology (Jungian & Post-Jungian)",
        shortDesc: "Archetypes, psychological types, individuation, symbols, Shadow, and post-Jungian schools."
      },
      es: {
        name: "Psicología Analítica",
        fullName: "Psicología Analítica (Junguiana y Posjunguiana)",
        shortDesc: "Arquetipos, tipos psicológicos, individuación, símbolos, Sombra y escuelas posjunguianas."
      }
    },
    ppb: {
      en: {
        name: "Basic Processes",
        fullName: "Basic Psychological Processes",
        shortDesc: "Sensation, perception, attention, memory, learning, thinking, language, motivation, emotion, and sleep."
      },
      es: {
        name: "Procesos Básicos",
        fullName: "Procesos Psicológicos Básicos",
        shortDesc: "Sensación, percepción, atención, memoria, aprendizaje, pensamiento, lenguaje, motivación, emoción y sueño."
      }
    },
    desenvolvimento: {
      en: {
        name: "Development",
        fullName: "Developmental Psychology & Lifespan",
        shortDesc: "Classical theorists, all lifespan stages (Papalia & Martorell), and age-specific challenges."
      },
      es: {
        name: "Desarrollo",
        fullName: "Psicología del Desarrollo y Ciclo Vital",
        shortDesc: "Autores clásicos, todas las etapas del ciclo vital (Papalia y Martorell) y desafíos por edad."
      }
    },
    neuropsicologia: {
      en: {
        name: "Neuropsychology",
        fullName: "Neuropsychology, Neuroscience & Psychopharmacology",
        shortDesc: "Neuroanatomy, cognitive functions, basic psychopharmacology, and dedicated disorder levels."
      },
      es: {
        name: "Neuropsicología",
        fullName: "Neuropsicología, Neurociencias y Psicofarmacología",
        shortDesc: "Bases neuroanatómicas, funciones cognitivas, psicofarmacología básica y un nivel por trastorno."
      }
    },
    psicopatologia: {
      en: {
        name: "Psychopathology",
        fullName: "Psychopathology & DSM-5-TR",
        shortDesc: "Mental status examination, diagnostic manuals, and dedicated levels by mental disorder."
      },
      es: {
        name: "Psicopatología",
        fullName: "Psicopatología y DSM-5-TR",
        shortDesc: "Semiología psíquica, manuales diagnósticos y niveles individuales por trastorno mental."
      }
    },
    escolar: {
      en: {
        name: "School & Education",
        fullName: "School & Educational Psychology",
        shortDesc: "Learning theories, critique of medicalization, public policy, inclusion, and school climate."
      },
      es: {
        name: "Escolar y Educación",
        fullName: "Psicología Escolar y de la Educación",
        shortDesc: "Teorías del aprendizaje, crítica a la medicalización, políticas públicas, inclusión y convivencia."
      }
    },
    avaliacao: {
      en: {
        name: "Psychological Assessment",
        fullName: "Psychological Assessment & Psychometrics",
        shortDesc: "Psychometrics, CTT/IRT, SATEPSI, clinical interview, applied settings, and CFP reports."
      },
      es: {
        name: "Evaluación Psicológica",
        fullName: "Evaluación Psicológica y Psicometría",
        shortDesc: "Psicometría, TCT/TRI, SATEPSI, entrevista clínica, contextos aplicados e informes CFP."
      }
    },
    hospitalar: {
      en: {
        name: "Hospital Psychology",
        fullName: "Hospital Psychology & Healthcare",
        shortDesc: "Patient-family-team triad, ICU, psycho-oncology, SPIKES protocol, pediatrics, and palliative care."
      },
      es: {
        name: "Psicología Hospitalaria",
        fullName: "Psicología Hospitalaria y Cuidados de Salud",
        shortDesc: "Tríada paciente-familia-equipo, UCI, psicooncología, protocolo SPIKES, pediatría y cuidados paliativos."
      }
    },
    esporte: {
      en: {
        name: "Sports & e-Sports",
        fullName: "Sports & e-Sports Psychology",
        shortDesc: "Performance, Flow state, mental skills training, injury recovery, teams, and e-Sports excellence."
      },
      es: {
        name: "Deporte y e-Sports",
        fullName: "Psicología del Deporte y e-Sports",
        shortDesc: "Rendimiento, Estado de Flow, preparación mental, lesiones, equipos y alto rendimiento en e-Sports."
      }
    },
    juridica: {
      en: {
        name: "Forensic & Legal",
        fullName: "Legal & Forensic Psychology",
        shortDesc: "Forensic evaluation, custody, specialized testimony, youth protection, domestic violence, and human rights."
      },
      es: {
        name: "Jurídica y Forense",
        fullName: "Psicología Jurídica y Forense",
        shortDesc: "Peritaje, asistencia técnica, custodia, testimonio especial, ECA/SINASE, violencia doméstica y derechos humanos."
      }
    },
    social: {
      en: {
        name: "Social & Community",
        fullName: "Social, Political & Community Psychology",
        shortDesc: "Social influence, groups, Critical & Political Psychology, intersectionality, human rights, and community care."
      },
      es: {
        name: "Social y Comunitaria",
        fullName: "Psicología Social, Política y Comunitaria",
        shortDesc: "Influencia social, grupos, Psicología Crítica y Política, interseccionalidad, derechos humanos y SUAS."
      }
    },
    pot: {
      en: {
        name: "Institutional & Work",
        fullName: "Institutional, Organizational & Work Psychology",
        shortDesc: "Institutional Analysis (Bleger/Lourau), Work Clinics (Dejours/Clot), culture, groups, and worker health."
      },
      es: {
        name: "Institucional y Trabajo",
        fullName: "Psicología Institucional, Organizacional y del Trabajo",
        shortDesc: "Análisis Institucional (Bleger/Lourau), Clínicas del Trabajo (Dejours/Clot), cultura, grupos y salud laboral."
      }
    },
    pesquisa: {
      en: {
        name: "Research & Evidence",
        fullName: "Research Methodology & Evidence-Based Practice",
        shortDesc: "Scientific method, quant & qual designs, systematic reviews, critical reading, APA projects, and EBP."
      },
      es: {
        name: "Investigación y Evidencias",
        fullName: "Metodología de Investigación y Práctica Basada en Evidencia",
        shortDesc: "Método científico, diseños cuanti y cuali, revisiones sistemáticas, lectura crítica, normas APA y PBE."
      }
    },
    saude_etica: {
      en: {
        name: "History, Ethics & Public Health",
        fullName: "History of Psychology, Professional Ethics & Public Health",
        shortDesc: "Global & Brazilian history, Ethics Code, Bioethics, Primary Care/SUS, CAPS, emergencies, and suicide prevention."
      },
      es: {
        name: "Historia, Ética y Salud Pública",
        fullName: "Historia de la Psicología, Ética Profesional y Salud Pública",
        shortDesc: "Historia global y brasileña, Código de Ética, Bioética, APS/SUS, RAPS/CAPS, emergencias y prevención del suicidio."
      }
    }
  };

  const LEVELS = {
    // 1. TCC (14)
    "tcc-teoria-modelo": { en: "Classical Cognitive Therapy (Aaron Beck)", es: "Terapia Cognitiva Clásica (Aaron Beck)" },
    "tcc-teoria-trec": { en: "REBT — Albert Ellis", es: "TREC — Albert Ellis" },
    "tcc-teoria-esquemas": { en: "Schema Therapy (Jeffrey Young)", es: "Terapia de Esquemas (Jeffrey Young)" },
    "tcc-teoria-act-dbt": { en: "ACT — Acceptance & Commitment (Hayes)", es: "ACT — Aceptación y Compromiso (Hayes)" },
    "tcc-teoria-dbt": { en: "DBT — Dialectical Behavior Therapy (Linehan)", es: "DBT — Terapia Dialéctico-Conductual (Linehan)" },
    "tcc-teoria-cft-mct": { en: "CFT — Compassion-Focused Therapy (Gilbert)", es: "CFT — Terapia Centrada en la Compasión (Gilbert)" },
    "tcc-teoria-mct": { en: "MCT — Metacognitive Therapy (Wells)", es: "MCT — Terapia Metacognitiva (Wells)" },
    "tcc-teoria-distorcoes": { en: "Cognitive Distortions & Mindfulness (MBCT)", es: "Distorsiones Cognitivas y Mindfulness (MBCT)" },
    "tcc-problema-depressao": { en: "Depression in CBT", es: "Depresión en la TCC" },
    "tcc-problema-ansiedade": { en: "Generalized Anxiety Disorder (GAD) in CBT", es: "Ansiedad Generalizada (TAG) en la TCC" },
    "tcc-problema-panico": { en: "Panic Disorder & Agoraphobia", es: "Trastorno de Pánico y Agorafobia" },
    "tcc-problema-toc": { en: "OCD in CBT", es: "TOC en la TCC" },
    "tcc-problema-fobia-social": { en: "Social Anxiety in CBT", es: "Ansiedad Social en la TCC" },
    "tcc-problema-insonia": { en: "Insomnia in CBT (CBT-I)", es: "Insomnio en la TCC (TCC-I)" },

    // 2. Psicanálise (9)
    "psi-teoria-freud": { en: "Freudian Psychoanalysis (1st & 2nd Topography)", es: "Psicoanálisis Freudiano (1ª y 2ª Tópica)" },
    "psi-teoria-lacan": { en: "Lacanian Psychoanalysis (Jacques Lacan)", es: "Psicoanálisis Lacaniano (Jacques Lacan)" },
    "psi-teoria-winnicott-klein": { en: "Donald Winnicott — Environment & Play", es: "Donald Winnicott — Ambiente y Juego" },
    "psi-teoria-klein": { en: "Melanie Klein & Wilfred Bion", es: "Melanie Klein y Wilfred Bion" },
    "psi-teoria-posfreud": { en: "Defense Mechanisms & Transference", es: "Mecanismos de Defensa y Transferencia" },
    "psi-problema-melancolia": { en: "Mourning & Melancholia", es: "Duelo y Melancolía" },
    "psi-problema-histeria": { en: "Hysteria & Somatic Conversion", es: "Histeria y Conversión Somática" },
    "psi-problema-obsessiva": { en: "Obsessional Neurosis", es: "Neurosis Obsesiva" },
    "psi-problema-neuroses": { en: "Anxiety & Phobias in Psychoanalysis", es: "Angustia y Fobias en el Psicoanálisis" },

    // 3. Sistêmica (12)
    "sis-teoria-sistemas": { en: "Systems Theory & Cybernetics", es: "Teoría de Sistemas y Cibernética" },
    "sis-teoria-genograma": { en: "Genogram & Family Mapping", es: "Genograma y Mapeo Familiar" },
    "sis-teoria-estrutural-estrategica": { en: "Structural Family Therapy (Salvador Minuchin)", es: "Terapia Estructural (Salvador Minuchin)" },
    "sis-teoria-estrategica": { en: "Strategic Therapy (Haley & MRI)", es: "Terapia Estratégica (Haley y MRI)" },
    "sis-teoria-milao-bowen": { en: "Milan School & Intergenerational (Bowen)", es: "Escuela de Milán e Intergeneracional (Bowen)" },
    "sis-teoria-narrativa-solucoes": { en: "Narrative Therapy (White & Epston)", es: "Terapia Narrativa (White y Epston)" },
    "sis-teoria-solucoes": { en: "Solution-Focused Brief Therapy (de Shazer)", es: "Terapia Breve Centrada en Soluciones (de Shazer)" },
    "sis-teoria-satir-colaborativa": { en: "Experiential Therapy (Virginia Satir & Whitaker)", es: "Terapia Experiencial (Virginia Satir y Whitaker)" },
    "sis-teoria-eft-colaborativa": { en: "EFT (Sue Johnson) & Collaborative Therapy", es: "EFT (Sue Johnson) y Terapia Colaborativa" },
    "sis-problema-familia": { en: "Family Conflicts & Parenting", es: "Conflictos Familiares e Hijos" },
    "sis-problema-casais": { en: "Couples Therapy & Marital Bond", es: "Terapia de Pareja y Vínculo Conyugal" },
    "sis-problema-divorcio": { en: "Divorce & Blended Families", es: "Divorcio y Familias Ensambladas" },

    // 4. Behaviorismo (8)
    "beh-teoria-condicionamento": { en: "Classical & Operant Conditioning", es: "Condicionamiento Clásico y Operante" },
    "beh-teoria-funcional": { en: "Functional Analysis & Reinforcement Schedules", es: "Análisis Funcional y Programas de Reforzamiento" },
    "beh-teoria-bandura": { en: "Social Learning Theory (Albert Bandura)", es: "Aprendizaje Social (Albert Bandura)" },
    "beh-teoria-verbal": { en: "Verbal Behavior & Rule-Governance (Skinner)", es: "Conducta Verbal y Reglas (Skinner)" },
    "beh-teoria-vertentes": { en: "Clinical Behavior Therapies: FAP, IBCT & ABA", es: "Terapias Clínicas: FAP, IBCT y ABA" },
    "beh-problema-fobias": { en: "Phobias & Avoidance", es: "Fobias y Evitación" },
    "beh-problema-habitos": { en: "Procrastination & Habit Change", es: "Procrastinación y Cambio de Hábitos" },
    "beh-problema-tea-aba": { en: "ABA Intervention in Autism (ASD)", es: "Intervención en el TEA con ABA" },

    // 5. Humanismo (8)
    "hum-teoria-rogers-maslow": { en: "Person-Centered Approach — Carl Rogers", es: "Enfoque Centrado en la Persona — Carl Rogers" },
    "hum-teoria-maslow": { en: "Humanistic Psychology — Abraham Maslow", es: "Psicología Humanista — Abraham Maslow" },
    "hum-teoria-gestalt-fenom": { en: "Gestalt Therapy (Fritz & Laura Perls)", es: "Terapia Gestalt (Fritz y Laura Perls)" },
    "hum-teoria-dasein": { en: "Phenomenology & Daseinsanalysis", es: "Fenomenología y Daseinsanálisis" },
    "hum-teoria-existencial": { en: "Logotherapy (Frankl) & Existential (Yalom)", es: "Logoterapia (Frankl) y Existencial (Yalom)" },
    "hum-problema-sentido": { en: "Existential Vacuum & Purpose", es: "Vacío Existencial y Propósito" },
    "hum-problema-autoestima": { en: "Self-Esteem & Self-Incongruence", es: "Autoestima e Incongruencia del Self" },
    "hum-problema-luto": { en: "Grief, Finitude & Meaning-Making", es: "Duelo, Finitud y Resignificación" },

    // 6. Jung (8)
    "jung-teoria-arquetipos": { en: "Collective Unconscious & Archetypes", es: "Inconsciente Colectivo y Arquetipos" },
    "jung-teoria-tipos": { en: "Psychological Types & Psychic Functions", es: "Tipos Psicológicos y Funciones Psíquicas" },
    "jung-teoria-individuacao": { en: "Self, Anima/Animus & Individuation", es: "Self, Ánima/Ánimus e Individuación" },
    "jung-teoria-simbolos": { en: "Symbols, Synchronicity & Alchemy", es: "Símbolos, Sincronicidad y Alquimia" },
    "jung-teoria-posjung": { en: "Post-Jungian Schools (Classical, Fordham & Hillman)", es: "Escuelas Posjunguianas (Clásica, Fordham y Hillman)" },
    "jung-problema-sombra": { en: "Shadow & Projections in Relationships", es: "Sombra y Proyecciones en las Relaciones" },
    "jung-problema-meiaidade": { en: "Midlife Crisis & Identity", es: "Crisis de la Mediana Edad e Identidad" },
    "jung-problema-sonhos": { en: "Dreams & Nightmares in Jungian Practice", es: "Sueños y Pesadillas en la Clínica Junguiana" },

    // 7. Processos Psicológicos Básicos (8)
    "ppb-teoria-sensopercepcao-atencao": { en: "Sensation & Perception", es: "Sensación y Percepción" },
    "ppb-teoria-atencao": { en: "Attention & Cognitive Control", es: "Atención y Control Cognitivo" },
    "ppb-teoria-memoria-aprendizagem": { en: "Memory Systems & Forgetting", es: "Sistemas de Memoria y Olvido" },
    "ppb-teoria-aprendizagem": { en: "Learning Processes", es: "Procesos de Aprendizaje" },
    "ppb-teoria-pensamento-linguagem": { en: "Thinking, Language & Intelligence", es: "Pensamiento, Lenguaje e Inteligencia" },
    "ppb-teoria-motivacao-emocao": { en: "Motivation & Emotion", es: "Motivación y Emoción" },
    "ppb-problema-vieses-esquecimento": { en: "Cognitive Biases & False Memories", es: "Sesgos Cognitivos y Falsas Memorias" },
    "ppb-problema-sono-consciencia": { en: "Sleep, Circadian Rhythms & Consciousness", es: "Sueño, Ritmos Circadianos y Conciencia" },

    // 8. Desenvolvimento (14)
    "des-teoria-piaget": { en: "Jean Piaget — Genetic Epistemology", es: "Jean Piaget — Epistemología Genética" },
    "des-teoria-vygotsky": { en: "Lev Vygotsky — Sociocultural Theory", es: "Lev Vygotsky — Teoría Sociocultural" },
    "des-teoria-erikson": { en: "Erik Erikson — 8 Psychosocial Stages", es: "Erik Erikson — 8 Etapas Psicosociales" },
    "des-teoria-bowlby": { en: "John Bowlby & Mary Ainsworth — Attachment", es: "John Bowlby y Mary Ainsworth — Apego" },
    "des-teoria-wallon-bronf": { en: "Henri Wallon & Urie Bronfenbrenner", es: "Henri Wallon y Urie Bronfenbrenner" },
    "des-fase-prenatal-primeira": { en: "Prenatal & Infancy/Toddlerhood (0–3 yrs)", es: "Prenatal y Primera Infancia (0–3 años)" },
    "des-fase-segunda-infancia": { en: "Early Childhood (3–6 yrs)", es: "Segunda Infancia (3–6 años)" },
    "des-fase-terceira-infancia": { en: "Middle Childhood / School Age (6–11 yrs)", es: "Tercera Infancia / Edad Escolar (6–11 años)" },
    "des-fase-adolescencia": { en: "Adolescence (11–20 yrs)", es: "Adolescencia (11–20 años)" },
    "des-fase-adultez-jovem": { en: "Young & Emerging Adulthood (20–40)", es: "Adultez Joven y Emergente (20–40)" },
    "des-fase-meia-idade-tardia": { en: "Middle (40–65) & Late Adulthood (65+)", es: "Adultez Media (40–65) y Tardía (65+)" },
    "des-problema-infancia": { en: "Childhood, Play & Early Warning Signs", es: "Infancia, Juego y Señales de Alerta" },
    "des-problema-adolescencia": { en: "Adolescence & Identity", es: "Adolescencia e Identidad" },
    "des-problema-envelhecimento": { en: "Healthy Aging", es: "Envejecimiento Saludable" },

    // 9. Neuropsicologia (10)
    "neu-teoria-funcoes": { en: "Brain Lobes, Luria & Neuroplasticity", es: "Lóbulos Cerebrales, Luria y Neuroplasticidad" },
    "neu-teoria-executivas": { en: "Executive Functions & Prefrontal Cortex", es: "Funciones Ejecutivas y Corteza Prefrontal" },
    "neu-teoria-memoria-emocao": { en: "Neurobiology of Memory, Language & Emotion", es: "Neurobiología de la Memoria, Lenguaje y Emoción" },
    "neu-teoria-psicofarmacologia": { en: "Basic Psychopharmacology: Classes & Synapses", es: "Psicofarmacología Básica: Clases y Sinapsis" },
    "neu-problema-tdah": { en: "ADHD in Neuropsychology", es: "TDAH en la Neuropsicología" },
    "neu-problema-alzheimer": { en: "Alzheimer's Disease & Dementias", es: "Enfermedad de Alzheimer y Demencias" },
    "neu-problema-afasias": { en: "Aphasias & Language Disorders", es: "Afasias y Trastornos del Lenguaje" },
    "neu-problema-tea": { en: "Autism (ASD) in Neuropsychology", es: "TEA (Autismo) en la Neuropsicología" },
    "neu-problema-tce-avc": { en: "Stroke, TBI & Cognitive Rehabilitation", es: "ACV, TCE y Rehabilitación Cognitiva" },
    "neu-problema-psicofarmacos": { en: "Adherence, Side Effects & Psychiatry Interface", es: "Adherencia, Efectos Secundarios e Interfaz Psiquiatría" },

    // 10. Psicopatologia (8)
    "pat-teoria-semiologia": { en: "Psychic Semiology & Mental Status Exam", es: "Semiología Psíquica y Examen del Estado Mental" },
    "pat-teoria-sistemas": { en: "DSM-5-TR, ICD-11, Normality & Phenomenology", es: "DSM-5-TR, CIE-11, Normalidad y Fenomenología" },
    "pat-problema-depressao": { en: "Depressive Disorders", es: "Trastornos Depresivos" },
    "pat-problema-bipolar": { en: "Bipolar Disorder", es: "Trastorno Bipolar" },
    "pat-problema-toc": { en: "Obsessive-Compulsive Disorder (OCD)", es: "Trastorno Obsesivo-Compulsivo (TOC)" },
    "pat-problema-esquizofrenia": { en: "Schizophrenia & Psychosis", es: "Esquizofrenia y Psicosis" },
    "pat-problema-personalidade": { en: "Personality Disorders", es: "Trastornos de la Personalidad" },
    "pat-problema-tept": { en: "PTSD & Trauma-Related Disorders", es: "TEPT y Trastornos Relacionados con el Trauma" },

    // 11. Escolar (8)
    "esc-teoria-fundamentos": { en: "Critical School Psychology (Patto)", es: "Psicología Escolar Crítica (Patto)" },
    "esc-teoria-aprendizagem": { en: "Learning Theories in School", es: "Teorías del Aprendizaje en la Escuela" },
    "esc-teoria-politicas": { en: "Public Policies, School Plan & Law 13.935", es: "Políticas Públicas, Proyecto Educativo y Ley 13.935" },
    "esc-teoria-motivacao-escolar": { en: "Motivation, Self-Regulation & Affect in School", es: "Motivación, Autorregulación y Afecto en la Escuela" },
    "esc-problema-medicalizacao": { en: "School Complaints & Medicalization", es: "Queja Escolar y Medicalización" },
    "esc-problema-inclusao": { en: "Inclusive Education & Special Support", es: "Educación Inclusiva y Apoyo Especializado" },
    "esc-problema-bullying": { en: "Bullying, Violence & Restorative Practices", es: "Acoso Escolar, Violencia y Prácticas Restaurativas" },
    "esc-problema-opc": { en: "Career Guidance, Dropout & Teacher Health", es: "Orientación Vocacional, Deserción y Salud Docente" },

    // 12. Avaliação Psicológica (8)
    "ava-teoria-psicometria": { en: "Psychometrics: Validity, Reliability & Norms", es: "Psicometría: Validez, Fiabilidad y Baremo" },
    "ava-teoria-tri-tct": { en: "CTT vs. IRT & Test Construction", es: "TCT vs. TRI y Construcción de Pruebas" },
    "ava-teoria-satepsi-etica": { en: "SATEPSI, CFP Res. 31/2022 & Ethics", es: "SATEPSI, Res. CFP 31/2022 y Ética" },
    "ava-teoria-tecnicas": { en: "Objective vs. Projective Tests & Observation", es: "Pruebas Objetivas vs. Proyectivas y Observación" },
    "ava-problema-pratica": { en: "Psychodiagnosis & Clinical Interview", es: "Psicodiagnóstico y Entrevista Clínica" },
    "ava-problema-laudos": { en: "Psychological Reports & Documents (CFP 06/2019)", es: "Documentos e Informes Psicológicos (CFP 06/2019)" },
    "ava-problema-contextos": { en: "Settings: Forensic, Traffic, Firearms & HR", es: "Contextos: Forense, Tránsito, Armas y RRHH" },
    "ava-problema-vieses": { en: "Assessment Biases & Therapeutic Assessment", es: "Sesgos Evaluativos y Evaluación Terapéutica" },

    // 13. Hospitalar (8)
    "hos-teoria-fundamentos": { en: "Foundations & Hospital Setting", es: "Fundamentos y Encuadre Hospitalario" },
    "hos-teoria-modelos": { en: "Coping, Psycho-Oncology & Situational Diagnosis", es: "Afrontamiento, Psicooncología y Diagnóstico Situacional" },
    "hos-teoria-comunicacao": { en: "Breaking Bad News & Consultation-Liaison", es: "Comunicación de Malas Noticias e Interconsulta" },
    "hos-teoria-paliativos": { en: "Palliative Care, Bioethics & Total Pain", es: "Cuidados Paliativos, Bioética y Dolor Total" },
    "hos-problema-uti": { en: "ICU, Emergency & Hospital Crises", es: "UCI, Emergencias y Urgencias Hospitalarias" },
    "hos-problema-oncologia": { en: "Psycho-Oncology, Chronic Pain & Severe Illness", es: "Psicooncología, Dolor Crónico y Enfermedades Graves" },
    "hos-problema-pediatria": { en: "Pediatrics, NICU & Obstetrics", es: "Pediatría, UCI Neonatal y Obstetricia" },
    "hos-problema-equipe": { en: "Team Health, Transplants & Bariatric Surgery", es: "Salud del Equipo, Trasplantes y Cirugía Bariátrica" },

    // 14. Esporte (8)
    "esp-teoria-fundamentos": { en: "Foundations of Sports Psychology", es: "Fundamentos de la Psicología del Deporte" },
    "esp-teoria-arousal-flow": { en: "Arousal, Anxiety & Flow State", es: "Activación, Ansiedad y Estado de Flow" },
    "esp-teoria-habilidades": { en: "Psychological Skills Training (PST)", es: "Entrenamiento en Habilidades Psicológicas (PST)" },
    "esp-teoria-esports": { en: "e-Sports Psychology & Digital Performance", es: "Psicología de los e-Sports y Rendimiento Digital" },
    "esp-problema-pressao": { en: "Competitive Pressure & Choking", es: "Presión Competitiva y Bloqueo (Choking)" },
    "esp-problema-lesoes": { en: "Injuries, Time Off & Athletic Retirement", es: "Lesiones, Baja Deportiva y Retiro" },
    "esp-problema-equipes": { en: "Teams, Leadership & e-Sports Rosters", es: "Equipos, Liderazgo y Escuadras de e-Sports" },
    "esp-problema-burnout-esporte": { en: "Athletic Burnout, Overtraining & Tilt", es: "Burnout Deportivo, Sobreentrenamiento y Tilt" },

    // 15. Jurídica (8)
    "jur-teoria-fundamentos": { en: "Foundations, Ethics & Court vs. Technical Expert", es: "Fundamentos, Ética y Peritaje vs. Asistencia" },
    "jur-teoria-pericia": { en: "Forensic Evaluation, Reports & Special Testimony", es: "Evaluación Pericial, Informes y Testimonio Especial" },
    "jur-teoria-familia-direito": { en: "Family Law, Custody & Parental Alienation", es: "Derecho de Familia, Custodia y Alienación Parental" },
    "jur-teoria-criminologia": { en: "Critical Criminology, Prison & Restorative Justice", es: "Criminología Crítica, Cárcel y Justicia Restaurativa" },
    "jur-problema-infancia-eca": { en: "Child Protection (ECA), Foster Care & Adoption", es: "Protección Infantil (ECA), Acogimiento y Adopción" },
    "jur-problema-sinase": { en: "Youth in Conflict with the Law & SINASE", es: "Adolescentes en Conflicto con la Ley y SINASE" },
    "jur-problema-violencia": { en: "Domestic Violence, Maria da Penha Law & Victims", es: "Violencia Doméstica, Ley Maria da Penha y Víctimas" },
    "jur-problema-interdicao": { en: "Guardianship, Civil Capacity (LBI) & Mediation", es: "Curatela, Capacidad Civil (LBI) y Mediación" },

    // 16. Social (8)
    "soc-teoria-cognicao": { en: "Social Cognition, Influence & Groups", es: "Cognición Social, Influencia y Grupos" },
    "soc-teoria-critica": { en: "Critical Social Psychology & Representations", es: "Psicología Social Crítica y Representaciones" },
    "soc-teoria-grupos-identidade": { en: "Group Dynamics, Leadership & Social Identity", es: "Dinámica de Grupos, Liderazgo e Identidad Social" },
    "soc-teoria-politica": { en: "Political Psychology, Ideology & Social Movements", es: "Psicología Política, Ideología y Movimientos Sociales" },
    "soc-problema-preconceito": { en: "Prejudice, Stereotypes & Discrimination", es: "Prejuicios, Estereotipos y Discriminación" },
    "soc-problema-comunitaria": { en: "Community Psychology & Social Assistance (SUAS)", es: "Psicología Comunitaria y SUAS (CRAS/CREAS)" },
    "soc-problema-genero-raca": { en: "Race Relations, Gender & Intersectionality", es: "Relaciones Raciales, Género e Interseccionalidad" },
    "soc-problema-vulnerabilidade": { en: "Homelessness, Migration & Human Rights", es: "Población en Calle, Migración y Derechos Humanos" },

    // 17. POT (8)
    "pot-teoria-institucional": { en: "Institutional Psychology & Institutional Analysis", es: "Psicología Institucional y Análisis Institucional" },
    "pot-teoria-trabalho": { en: "Psychodynamics of Work & Work Clinics", es: "Psicodinámica del Trabajo y Clínicas del Trabajo" },
    "pot-teoria-organizacoes": { en: "Culture, Climate, Leadership & Motivation", es: "Cultura, Clima, Liderazgo y Motivación" },
    "pot-teoria-grupos-dispositivos": { en: "Operative Groups, Ergonomics & Devices", es: "Grupos Operativos, Ergonomía y Dispositivos" },
    "pot-problema-gestao": { en: "Selection, Performance Appraisal & L&D", es: "Selección, Evaluación de Desempeño y Formación" },
    "pot-problema-saude": { en: "Burnout, Workplace Harassment & Psychosocial Risks", es: "Burnout, Acoso Laboral y Riesgos Psicosociales" },
    "pot-problema-precarizacao": { en: "Precarious Work, Unemployment & Digital Labor", es: "Precarización, Desempleo y Trabajo Digital" },
    "pot-problema-conflitos-inst": { en: "Power, Bureaucracy & Inclusion in Institutions", es: "Poder, Burocracia e Inclusión en las Instituciones" },

    // 18. Pesquisa (8)
    "pes-teoria-metodos": { en: "Quantitative & Experimental Designs", es: "Diseños Cuantitativos y Experimentales" },
    "pes-teoria-estatistica-pbep": { en: "Applied Statistics & Evidence-Based Practice", es: "Estadística Aplicada y Práctica Basada en Evidencia" },
    "pes-teoria-qualitativa": { en: "Qualitative Research, Interviews & Thematic Analysis", es: "Investigación Cualitativa, Entrevistas y Análisis Temático" },
    "pes-teoria-revisao": { en: "Systematic Review, Meta-Analysis & PRISMA", es: "Revisión Sistemática, Metanálisis y PRISMA" },
    "pes-teoria-instrumentos": { en: "Scales, Questionnaires & Mixed Methods", es: "Escalas, Cuestionarios y Métodos Mixtos" },
    "pes-problema-etica-replicacao": { en: "Research Ethics (IRB/CEP) & Replication Crisis", es: "Ética en Investigación (CEP) y Crisis de Replicabilidad" },
    "pes-problema-leitura-critica": { en: "Critical Reading of Papers & Pseudoscience", es: "Lectura Crítica de Artículos y Pseudociencias" },
    "pes-problema-projetos": { en: "Research Proposals, Theses & APA Guidelines", es: "Proyectos de Investigación, Tesis y Normas APA" },

    // 19. Saúde & Ética (8)
    "sae-teoria-historia": { en: "History & Epistemology of Psychology", es: "Historia y Epistemología de la Psicología" },
    "sae-teoria-escolas-br": { en: "Psychology in Brazil: History, Law 4.119 & CFP", es: "Psicología en Brasil: Historia, Ley 4.119 y CFP" },
    "sae-teoria-etica": { en: "Code of Ethics (CFP) & Confidentiality", es: "Código de Ética (CFP) y Secreto Profesional" },
    "sae-teoria-bioetica-dh": { en: "Bioethics, Secularity & Online Practice", es: "Bioética, Laicidad y Atención en Línea (TIC)" },
    "sae-problema-hospitalar": { en: "Health Psychology & Primary Care (UBS/ESF)", es: "Psicología de la Salud y Atención Primaria (UBS/ESF)" },
    "sae-problema-sus": { en: "SUS, RAPS, CAPS & Psychiatric Reform", es: "SUS, RAPS, CAPS y Reforma Psiquiátrica" },
    "sae-problema-emergencias": { en: "Emergency, Disaster & Crisis Psychology", es: "Psicología en Emergencias, Desastres y Crisis" },
    "sae-problema-suicidio-prevencao": { en: "Suicide Prevention, Crisis & Postvention", es: "Prevención del Suicidio, Crisis y Posvención" }
  };

  function normalizeLang(lang) {
    return lang === "en" || lang === "es" ? lang : "pt-BR";
  }

  function localizeAchievement(lang, ach) {
    if (!ach) return { title: "", desc: "" };
    const l = normalizeLang(lang);
    const entry = l !== "pt-BR" && ACHIEVEMENTS[ach.id] && ACHIEVEMENTS[ach.id][l];
    return {
      title: entry ? entry.title : ach.title,
      desc: entry ? entry.desc : ach.desc
    };
  }

  function localizeArea(lang, approach) {
    if (!approach) return { name: "", fullName: "", shortDesc: "" };
    const l = normalizeLang(lang);
    const entry = l !== "pt-BR" && AREAS[approach.id] && AREAS[approach.id][l];
    return {
      name: entry ? entry.name : approach.name,
      fullName: entry ? entry.fullName : approach.fullName,
      shortDesc: entry ? entry.shortDesc : approach.shortDesc
    };
  }

  function localizeLevelTitle(lang, level) {
    if (!level) return "";
    const l = normalizeLang(lang);
    const entry = l !== "pt-BR" && LEVELS[level.id] && LEVELS[level.id][l];
    return entry || level.title || "";
  }

  function localizeDisplayName(lang, name) {
    const raw = (name || "").trim();
    if (!raw || raw === "Estudante de Psicologia") {
      const l = normalizeLang(lang);
      if (l === "en") return "Psychology Student";
      if (l === "es") return "Estudiante de Psicología";
      return "Estudante de Psicologia";
    }
    return raw;
  }

  const DAILY_MISSIONS = {
    "easy-answer-10": {
      en: { title: "Mental Warm-Up", desc: "Answer 10 questions in any quiz mode today." },
      es: { title: "Calentamiento Mental", desc: "Responde 10 preguntas en cualquier modo de cuestionario hoy." }
    },
    "easy-correct-8": {
      en: { title: "Sharp Aim", desc: "Get 8 correct answers today in any activity." },
      es: { title: "Buena Puntería", desc: "Acierta 8 preguntas hoy en cualquier actividad." }
    },
    "easy-flashcards-5": {
      en: { title: "Active Recall", desc: "Review 5 technical-term Flashcards today." },
      es: { title: "Memoria Activa", desc: "Repasa 5 Tarjetas de términos técnicos hoy." }
    },
    "easy-create-note": {
      en: { title: "Living Notebook", desc: "Create 1 personal note in the Study Notebook today." },
      es: { title: "Cuaderno Vivo", desc: "Crea 1 nota personal en el Cuaderno de Estudios hoy." }
    },
    "easy-favorite-2": {
      en: { title: "Question Curator", desc: "Bookmark 2 important questions while studying today." },
      es: { title: "Curador de Preguntas", desc: "Marca 2 preguntas importantes como favoritas hoy." }
    },
    "easy-lightning-1": {
      en: { title: "One-Minute Sprint", desc: "Complete 1 round of 60s Lightning Mode today." },
      es: { title: "Sprint de 1 Minuto", desc: "Completa 1 ronda del Modo Relámpago (60s) hoy." }
    },
    "easy-study-topic": {
      en: { title: "Focused Reading", desc: "Mark 1 guide or summary as studied in the Library today." },
      es: { title: "Lectura Enfocada", desc: "Marca 1 guía o resumen como estudiado en la Biblioteca hoy." }
    },
    "easy-minigame-1": {
      en: { title: "Clinical Ear", desc: "Finish 1 round of the 'Which Approach Said That?' minigame today." },
      es: { title: "Oído Clínico", desc: "Completa 1 ronda del minijuego '¿Qué enfoque dijo esto?' hoy." }
    },
    "med-answer-25": {
      en: { title: "Steady Pace", desc: "Answer 25 total questions across any mode today." },
      es: { title: "Ritmo Constante", desc: "Responde 25 preguntas en total hoy en cualquier modo." }
    },
    "med-high-acc": {
      en: { title: "Solid Accuracy", desc: "Finish 1 round (10+ questions) with at least 80% accuracy today." },
      es: { title: "Precisión Sólida", desc: "Completa 1 ronda (10+ preguntas) con al menos 80% de acierto hoy." }
    },
    "med-hard-5": {
      en: { title: "Fearless Learner", desc: "Answer 5 Hard-level questions correctly today." },
      es: { title: "Sin Miedo a lo Difícil", desc: "Acierta 5 preguntas de nivel Difícil hoy." }
    },
    "med-flashcards-15": {
      en: { title: "Card Session", desc: "Review 15 Flashcards in spaced repetition today." },
      es: { title: "Sesión de Tarjetas", desc: "Repasa 15 Tarjetas en el sistema de repetición espaciada hoy." }
    },
    "med-lightning-8": {
      en: { title: "Speed & Focus", desc: "Score 8 or more in a single 60s Lightning round today." },
      es: { title: "Velocidad y Enfoque", desc: "Logra 8 o más aciertos en una sola ronda de Relámpago (60s) hoy." }
    },
    "med-case-1": {
      en: { title: "Clinical Session", desc: "Finish 1 full Clinical Case (5 turns) in the Simulator today." },
      es: { title: "Sesión Clínica", desc: "Finaliza 1 Caso Clínico completo (5 turnos) en el Simulador hoy." }
    },
    "med-exam-1": {
      en: { title: "Exam Practice", desc: "Complete 1 Custom Mock Exam today." },
      es: { title: "Práctica de Examen", desc: "Completa 1 Simulacro Personalizado hoy." }
    },
    "med-variety-3": {
      en: { title: "Versatile Student", desc: "Use 3 different study formats today (Quiz, Flashcards, Library, Lightning, Notebook, or Case)." },
      es: { title: "Estudiante Versátil", desc: "Usa 3 formatos diferentes de estudio hoy (Quiz, Tarjetas, Biblioteca, Relámpago, Cuaderno o Caso)." }
    },
    "hard-answer-50": {
      en: { title: "Daily Marathon", desc: "Answer 50 total questions in a single day." },
      es: { title: "Maratón Diario", desc: "Responde 50 preguntas en total en un solo día." }
    },
    "hard-correct-40": {
      en: { title: "High-Volume Mastery", desc: "Accumulate 40 correct answers over today." },
      es: { title: "Dominio en Volumen", desc: "Acumula 40 aciertos a lo largo del día de hoy." }
    },
    "hard-perfect-run": {
      en: { title: "Flawless Score", desc: "Get 100% accuracy on a complete round today." },
      es: { title: "Puntuación Perfecta", desc: "Acierta el 100% de las preguntas en una ronda completa hoy." }
    },
    "hard-hard-12": {
      en: { title: "Hard-Mode Master", desc: "Answer 12 Hard-level questions correctly today." },
      es: { title: "Maestro del Nivel Difícil", desc: "Acierta 12 preguntas de nivel Difícil hoy." }
    },
    "hard-lightning-12": {
      en: { title: "Lightning Reflex", desc: "Reach 12 or more correct answers in a single 60s Lightning round today." },
      es: { title: "Reflejo Relámpago", desc: "Alcanza 12 o más aciertos en una sola ronda de Relámpago (60s) hoy." }
    },
    "hard-exam-proof": {
      en: { title: "Real Exam Simulation", desc: "Complete 1 Custom Mock Exam in Exam Mode (feedback only at the end) today." },
      es: { title: "Simulación Real", desc: "Completa 1 Simulacro Personalizado en Modo Examen (retroalimentación al final) hoy." }
    },
    "hard-flashcards-30": {
      en: { title: "Unshakable Memory", desc: "Review 30 technical-term Flashcards today." },
      es: { title: "Memoria Inquebrantable", desc: "Repasa 30 Tarjetas de términos técnicos hoy." }
    },
    "hard-variety-5": {
      en: { title: "Full Study Day", desc: "Practice across 5 different study formats in the same day." },
      es: { title: "Día Completo", desc: "Practica en 5 formatos diferentes de estudio en el mismo día." }
    },
    "easy-srs-session": {
      en: { title: "Smart Review", desc: "Complete 1 session in the Error Notebook (SRS) today." },
      es: { title: "Repaso Inteligente", desc: "Completa 1 sesión en el Cuaderno de Errores (SRS) hoy." }
    },
    "med-srs-correct-5": {
      en: { title: "Course Correction", desc: "Answer 5 questions correctly in Error Review (SRS) sessions today." },
      es: { title: "Corrigiendo el Rumbo", desc: "Acierta 5 preguntas en sesiones de Repaso de Errores (SRS) hoy." }
    },
    "hard-srs-master": {
      en: { title: "Mistake Conquered", desc: "Master and auto-clear 1 question from the Error Notebook (SRS) today." },
      es: { title: "Error Superado", desc: "Domina y limpia automáticamente 1 pregunta del Cuaderno de Errores (SRS) hoy." }
    }
  };

  function localizeMission(lang, mission) {
    if (!mission) return { title: "", desc: "" };
    const l = normalizeLang(lang);
    const entry = l !== "pt-BR" && DAILY_MISSIONS[mission.id] && DAILY_MISSIONS[mission.id][l];
    return {
      title: entry ? entry.title : mission.title,
      desc: entry ? entry.desc : mission.desc
    };
  }

  window.PsicoQuest.I18N.CONTENT = {
    ACHIEVEMENTS,
    AREAS,
    LEVELS,
    DAILY_MISSIONS
  };
  window.PsicoQuest.I18N.localizeAchievement = localizeAchievement;
  window.PsicoQuest.I18N.localizeArea = localizeArea;
  window.PsicoQuest.I18N.localizeLevelTitle = localizeLevelTitle;
  window.PsicoQuest.I18N.localizeDisplayName = localizeDisplayName;
  window.PsicoQuest.I18N.localizeMission = localizeMission;
})();
