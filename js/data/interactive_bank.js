(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  // Curated True/False items per approach (and specific levelIds where relevant).
  // Each level run randomly draws up to 4 True/False + up to 4 Match-Column + MCQ up to 15!
  window.PsicoQuest.TF_BANK = [
    /* ===== TCC ===== */
    { id: "tf-tcc-01", approachId: "tcc", levelIds: ["tcc-teoria-modelo", "tcc-teoria-distorcoes"], difficulty: "facil", statement: "Na Terapia Cognitiva de Aaron Beck, os pensamentos automáticos são interpretações rápidas que costumam ser aceitas como verdades absolutas até serem investigadas.", isTrue: true, explanation: "Pensamentos automáticos surgem espontaneamente diante das situações e, na TCC, são tratados como hipóteses testáveis e não fatos definitivos." },
    { id: "tf-tcc-02", approachId: "tcc", levelIds: ["tcc-teoria-modelo", "tcc-problema-depressao"], difficulty: "facil", statement: "O objetivo central da TCC é ensinar o paciente a pensar positivamente e ignorar problemas reais da vida.", isTrue: false, explanation: "A TCC busca pensamentos realistas, flexíveis e funcionais — nunca otimismo artificial ou negação de problemas reais." },
    { id: "tf-tcc-03", approachId: "tcc", levelIds: ["tcc-teoria-trec"], difficulty: "medio", statement: "Na TREC de Albert Ellis, crenças irracionais são caracterizadas por exigências rígidas e absolutistas ('tenho que', 'deveria'), diferindo de preferências flexíveis.", isTrue: true, explanation: "Ellis demonstrou que transformar desejos legítimos em exigências absolutistas gera sofrimento emocional disfuncional." },
    { id: "tf-tcc-04", approachId: "tcc", levelIds: ["tcc-teoria-trec"], difficulty: "medio", statement: "A TREC defende que toda emoção negativa, como tristeza ou arrependimento, é patológica e deve ser eliminada.", isTrue: false, explanation: "A TREC distingue emoções negativas saudáveis (tristeza, frustração, remorso) de emoções negativas não saudáveis (depressão, raiva destrutiva, culpa paralisante)." },
    { id: "tf-tcc-05", approachId: "tcc", levelIds: ["tcc-teoria-esquemas"], difficulty: "medio", statement: "Na Terapia dos Esquemas de Jeffrey Young, os três estilos de enfrentamento desadaptativos são resignação (rendição), evitação e hipercompensação.", isTrue: true, explanation: "Young descreveu como as pessoas reagem aos Esquemas Iniciais Desadaptativos rendendo-se a eles, evitando gatilhos ou agindo no extremo oposto (hipercompensação)." },
    { id: "tf-tcc-06", approachId: "tcc", levelIds: ["tcc-teoria-act-dbt"], difficulty: "facil", statement: "Na ACT (Terapia de Aceitação e Compromisso), a desfusão cognitiva ajuda a perceber pensamentos como eventos mentais passageiros, e não como ordens literais.", isTrue: true, explanation: "Desfusionar significa ganhar distância psicológica dos pensamentos para escolher ações guiadas por valores." },
    { id: "tf-tcc-07", approachId: "tcc", levelIds: ["tcc-teoria-dbt"], difficulty: "medio", statement: "A DBT (Marsha Linehan) rejeita completamente a validação emocional porque ela impediria o paciente de mudar comportamentos problemáticos.", isTrue: false, explanation: "A dialética central da DBT equilibra justamente validação/aceitação radical com estratégias estruturadas de mudança comportamental." },
    { id: "tf-tcc-08", approachId: "tcc", levelIds: ["tcc-teoria-cft-mct"], difficulty: "medio", statement: "Na Terapia Focada na Compaixão (CFT) de Paul Gilbert, o sistema de Acalmar/Afiliação ajuda a regular a hiperativação do sistema de Ameaça.", isTrue: true, explanation: "Gilbert descreveu 3 sistemas emocionais: Ameaça, Impulso e Acalmar/Afiliação — cultivar compaixão ativa o sistema calmante." },
    { id: "tf-tcc-09", approachId: "tcc", levelIds: ["tcc-teoria-mct"], difficulty: "dificil", statement: "A Terapia Metacognitiva (Adrian Wells) foca principalmente em debater se o conteúdo de cada pensamento preocupante é verdadeiro ou falso.", isTrue: false, explanation: "Diferente da TCC clássica, a MCT foca nas crenças SOBRE o pensar (metacognições) e na interrupção da Síndrome Cognitivo-Atencional (CAS)." },
    { id: "tf-tcc-10", approachId: "tcc", levelIds: ["tcc-problema-depressao"], difficulty: "facil", statement: "Na Ativação Comportamental para depressão, o paciente deve esperar a motivação voltar completamente antes de retomar pequenas atividades.", isTrue: false, explanation: "A Ativação Comportamental segue o princípio 'ação precede a motivação': pequenas ações graduais ajudam a recuperar prazer e energia." },
    { id: "tf-tcc-11", approachId: "tcc", levelIds: ["tcc-problema-toc", "tcc-problema-panico", "tcc-problema-ansiedade"], difficulty: "medio", statement: "Comportamentos de segurança e rituais trazem alívio momentâneo, mas reforçam a manutenção dos transtornos de ansiedade e do TOC no longo prazo.", isTrue: true, explanation: "Eles impedem que o cérebro aprenda que a catástrofe temida não aconteceria e fortalecem o ciclo via reforçamento negativo." },
    { id: "tf-tcc-12", approachId: "tcc", levelIds: ["tcc-problema-insonia"], difficulty: "medio", statement: "Na TCC para Insônia (TCC-I), ficar horas rolando acordado na cama tentando forçar o sono ajuda o cérebro a voltar a dormir mais rápido.", isTrue: false, explanation: "O Controle de Estímulos orienta sair da cama se não dormir em cerca de 20 minutos, evitando associar a cama à vigília e frustração." },

    /* ===== PSICANÁLISE ===== */
    { id: "tf-psi-01", approachId: "psicanalise", levelIds: ["psi-teoria-freud"], difficulty: "facil", statement: "Na segunda tópica de Freud, o Id opera exclusivamente no inconsciente sob o princípio do prazer.", isTrue: true, explanation: "O Id é o polo pulsional totalmente inconsciente que busca descarga imediata; o Ego e o Superego possuem porções conscientes e inconscientes." },
    { id: "tf-psi-02", approachId: "psicanalise", levelIds: ["psi-teoria-freud"], difficulty: "facil", statement: "A associação livre exige que o paciente organize sua fala de maneira lógica, cronológica e sem mencionar pensamentos constrangedores.", isTrue: false, explanation: "Pelo contrário: a regra fundamental convida o analisando a dizer tudo o que vier à mente sem censura lógica ou moral." },
    { id: "tf-psi-03", approachId: "psicanalise", levelIds: ["psi-teoria-lacan"], difficulty: "medio", statement: "Para Jacques Lacan, o inconsciente é estruturado como uma linguagem e opera por meio de significantes (metáfora e metonímia).", isTrue: true, explanation: "Apoiado na linguística estrutural, Lacan relacionou a condensação freudiana à metáfora e o deslocamento à metonímia." },
    { id: "tf-psi-04", approachId: "psicanalise", levelIds: ["psi-teoria-lacan"], difficulty: "dificil", statement: "Em Lacan, o registro do Real equivale à realidade cotidiana compartilhada e facilmente descrita por palavras.", isTrue: false, explanation: "O Real lacaniano é justamente aquilo que escapa e resiste à simbolização completa pela linguagem." },
    { id: "tf-psi-05", approachId: "psicanalise", levelIds: ["psi-teoria-winnicott-klein"], difficulty: "facil", statement: "Para Donald Winnicott, a 'mãe suficientemente boa' é aquela que nunca frustra o bebê em nenhum momento da infância.", isTrue: false, explanation: "A mãe suficientemente boa adapta-se quase totalmente no início e depois introduz falhas graduais e suportáveis que permitem ao bebê lidar com a realidade." },
    { id: "tf-psi-06", approachId: "psicanalise", levelIds: ["psi-teoria-klein"], difficulty: "medio", statement: "Na teoria de Melanie Klein, as posições esquizoparanoide e depressiva são dinâmicas que podem oscilar ao longo de toda a vida, e não apenas fases fixas superadas na infância.", isTrue: true, explanation: "Por isso Klein usou o termo 'posição' em vez de 'fase': elas representam modos de relação objetal e angústia reativáveis na vida adulta." },
    { id: "tf-psi-07", approachId: "psicanalise", levelIds: ["psi-teoria-posfreud"], difficulty: "facil", statement: "Na psicanálise, a sublimação é um mecanismo de defesa que redireciona impulsos pulsionais para atividades socialmente valorizadas, como arte, ciência ou trabalho.", isTrue: true, explanation: "Freud descreveu a sublimação como uma das defesas mais maduras e produtivas do ponto de vista cultural e subjetivo." },
    { id: "tf-psi-08", approachId: "psicanalise", levelIds: ["psi-problema-melancolia"], difficulty: "medio", statement: "No texto 'Luto e Melancolia', Freud afirma que a queda severa da autoestima e as autoacusações cruéis são características típicas do luto normal.", isTrue: false, explanation: "No luto normal o mundo fica empobrecido, mas a autoestima se preserva; o ataque ao próprio Ego é marca característica da melancolia." },
    { id: "tf-psi-09", approachId: "psicanalise", levelIds: ["psi-problema-histeria"], difficulty: "facil", statement: "Na psicanálise, sintomas de conversão histérica são fingimentos conscientes criados para enganar médicos e familiares.", isTrue: false, explanation: "O sofrimento na conversão histérica é real e inconsciente, diferente da simulação proposital." },
    { id: "tf-psi-10", approachId: "psicanalise", levelIds: ["psi-problema-obsessiva", "psi-problema-neuroses"], difficulty: "medio", statement: "Na neurose obsessiva, o mecanismo de isolamento do afeto permite relatar um pensamento perturbador com aparente frieza emocional.", isTrue: true, explanation: "O sujeito separa a representação mental do afeto angustiante associado a ela, mantendo a emoção desligada." },

    /* ===== SISTÊMICA ===== */
    { id: "tf-sis-01", approachId: "sistemica", levelIds: ["sis-teoria-sistemas"], difficulty: "facil", statement: "Segundo o primeiro axioma da comunicação humana (Watzlawick), é impossível não comunicar: até o silêncio transmite uma mensagem relacional.", isTrue: true, explanation: "Todo comportamento em situação interacional tem valor de mensagem — recusar-se a falar também comunica algo." },
    { id: "tf-sis-02", approachId: "sistemica", levelIds: ["sis-teoria-genograma"], difficulty: "facil", statement: "Na simbologia padronizada do Genograma (McGoldrick & Gerson), o quadrado representa o sexo masculino e o círculo representa o sexo feminino.", isTrue: true, explanation: "Essa convenção gráfica universal permite mapear rapidamente estrutura familiar e relações através de pelo menos três gerações." },
    { id: "tf-sis-03", approachId: "sistemica", levelIds: ["sis-teoria-genograma"], difficulty: "medio", statement: "O Genograma serve apenas como uma árvore genealógica burocrática de nomes e datas, sem utilidade terapêutica durante a entrevista.", isTrue: false, explanation: "Construir o genograma colaborativamente é uma poderosa intervenção clínica que revela padrões transgeracionais, vínculos, conflitos e recursos familiares." },
    { id: "tf-sis-04", approachId: "sistemica", levelIds: ["sis-teoria-genograma"], difficulty: "medio", statement: "No Genograma, uma linha em zigue-zague entre dois membros indica um relacionamento conflituoso, enquanto uma linha cortada indica corte emocional.", isTrue: true, explanation: "Os códigos relacionais do genograma diferenciam visualmente proximidade, emaranhamento, conflito e rompimento/corte emocional." },
    { id: "tf-sis-05", approachId: "sistemica", levelIds: ["sis-teoria-estrutural-estrategica"], difficulty: "facil", statement: "Para Salvador Minuchin, famílias com fronteiras difusas (emaranhadas) apresentam excesso de proximidade e pouca autonomia individual.", isTrue: true, explanation: "No emaranhamento, qualquer estresse em um membro reverbera imediatamente em todos, dificultando diferenciação e privacidade." },
    { id: "tf-sis-06", approachId: "sistemica", levelIds: ["sis-teoria-estrategica"], difficulty: "medio", statement: "Na perspectiva do MRI (Palo Alto), a mudança de segunda ordem consiste em fazer mais esforço usando exatamente a mesma regra de solução anterior.", isTrue: false, explanation: "Insistir na mesma lógica é 'mais do mesmo' (mudança de 1ª ordem); a mudança de 2ª ordem transforma as regras e a estrutura do padrão." },
    { id: "tf-sis-07", approachId: "sistemica", levelIds: ["sis-teoria-narrativa-solucoes"], difficulty: "facil", statement: "Na Terapia Narrativa (White & Epston), a externalização separa a identidade da pessoa do problema ('o problema é o problema, não a pessoa').", isTrue: true, explanation: "Externalizar reduz a culpa paralisante e abre espaço para a pessoa se posicionar ativamente diante do problema." },
    { id: "tf-sis-08", approachId: "sistemica", levelIds: ["sis-teoria-solucoes"], difficulty: "facil", statement: "A Pergunta do Milagre, clássica da Terapia Focada na Solução (de Shazer), investiga detalhadamente traumas da primeira infância.", isTrue: false, explanation: "A Pergunta do Milagre volta o olhar para o futuro desejado e sinais concretos de progresso no cotidiano." },
    { id: "tf-sis-09", approachId: "sistemica", levelIds: ["sis-teoria-eft-colaborativa", "sis-problema-casais"], difficulty: "medio", statement: "A Terapia de Casal conjunta é indicada como tratamento principal mesmo quando há violência doméstica física ativa e não controlada.", isTrue: false, explanation: "Em situações de violência doméstica ativa, a terapia de casal conjunta é contraindicada pelo risco à segurança da vítima." },
    { id: "tf-sis-10", approachId: "sistemica", levelIds: ["sis-problema-familia", "sis-problema-divorcio"], difficulty: "facil", statement: "Após o divórcio, o subsistema conjugal se encerra, mas o subsistema parental continua existindo e exige proteção dos filhos contra conflitos de lealdade.", isTrue: true, explanation: "Separar as mágoas do ex-casal das responsabilidades de coparentalidade protege emocionalmente os filhos." },

    /* ===== BEHAVIORISMO ===== */
    { id: "tf-beh-01", approachId: "behaviorismo", levelIds: ["beh-teoria-condicionamento"], difficulty: "facil", statement: "No condicionamento operante de Skinner, o reforçamento negativo diminui a frequência de um comportamento, funcionando como um castigo.", isTrue: false, explanation: "Reforçamento SEMPRE aumenta a frequência do comportamento; 'negativo' significa retirar um estímulo aversivo (como tomar remédio e a dor sumir)." },
    { id: "tf-beh-02", approachId: "behaviorismo", levelIds: ["beh-teoria-condicionamento", "beh-teoria-vertentes"], difficulty: "medio", statement: "Diferente do Behaviorismo Metodológico de Watson, o Behaviorismo Radical de Skinner reconhece pensamentos e sentimentos como eventos privados reais.", isTrue: true, explanation: "Skinner não nega eventos internos: ele os analisa como comportamentos encobertos sujeitos às mesmas leis funcionais." },
    { id: "tf-beh-03", approachId: "behaviorismo", levelIds: ["beh-teoria-funcional"], difficulty: "medio", statement: "O esquema de reforçamento de razão variável (como máquinas caça-níqueis) gera uma das maiores resistências à extinção.", isTrue: true, explanation: "Como a recompensa ocorre após um número imprevisível de respostas, o comportamento persiste mesmo em longos períodos sem reforço." },
    { id: "tf-beh-04", approachId: "behaviorismo", levelIds: ["beh-teoria-bandura"], difficulty: "facil", statement: "Segundo Albert Bandura, o ser humano só aprende novos comportamentos quando é reforçado diretamente após executá-los.", isTrue: false, explanation: "Bandura demonstrou a aprendizagem observacional (vicária): aprendemos muito observando modelos e as consequências que eles recebem." },
    { id: "tf-beh-05", approachId: "behaviorismo", levelIds: ["beh-teoria-verbal"], difficulty: "medio", statement: "Em 'Verbal Behavior' de Skinner, o operante verbal 'Mando' está sob controle de uma operação motivadora (como sede ou privação) e especifica seu reforçador.", isTrue: true, explanation: "Pedir 'água, por favor' com sede é um exemplo clássico de mando; nomear um objeto presente ('isto é um copo') é um tato." },
    { id: "tf-beh-06", approachId: "behaviorismo", levelIds: ["beh-problema-fobias", "beh-problema-habitos"], difficulty: "facil", statement: "A procrastinação e a esquiva fóbica costumam ser mantidas no curto prazo por reforçamento negativo (alívio imediato do desconforto).", isTrue: true, explanation: "Adiar uma tarefa aversiva ou fugir de um lugar temido remove o mal-estar na hora, fortalecendo o hábito de evitar." },
    { id: "tf-beh-07", approachId: "behaviorismo", levelIds: ["beh-problema-tea-aba"], difficulty: "medio", statement: "Na ABA contemporânea e ética para o TEA, o foco central é suprimir qualquer estereotipia inofensiva usando punição.", isTrue: false, explanation: "A ABA ética prioriza comunicação funcional, autonomia e qualidade de vida, respeitando estereotipias autorregulatórias que não trazem risco." },

    /* ===== HUMANISMO & EXISTENCIAL ===== */
    { id: "tf-hum-01", approachId: "humanismo", levelIds: ["hum-teoria-rogers-maslow"], difficulty: "facil", statement: "Para Carl Rogers, as três atitudes facilitadoras essenciais do terapeuta são empatia, congruência (autenticidade) e aceitação positiva incondicional.", isTrue: true, explanation: "Rogers propôs que esse clima relacional ativa a tendência atualizante natural do cliente rumo ao crescimento." },
    { id: "tf-hum-02", approachId: "humanismo", levelIds: ["hum-teoria-maslow"], difficulty: "medio", statement: "Abraham Maslow afirmou que é impossível uma pessoa buscar autorrealização se não tiver 100% de todas as necessidades inferiores satisfeitas.", isTrue: false, explanation: "O próprio Maslow ressaltou que a hierarquia é flexível e admite exceções culturais e individuais." },
    { id: "tf-hum-03", approachId: "humanismo", levelIds: ["hum-teoria-gestalt-fenom"], difficulty: "medio", statement: "Segundo a Teoria Paradoxal da Mudança (Arnold Beisser, Gestalt-terapia), a mudança genuína acontece quando a pessoa se torna quem é, não quando tenta se forçar a ser quem não é.", isTrue: true, explanation: "Aceitar com plena awareness a experiência presente é o solo a partir do qual a transformação orgânica acontece." },
    { id: "tf-hum-04", approachId: "humanismo", levelIds: ["hum-teoria-dasein"], difficulty: "dificil", statement: "Na Daseinsanalyse inspirada em Heidegger, o ser humano é concebido como uma mente isolada dentro do crânio separada do mundo externo.", isTrue: false, explanation: "O conceito de Dasein (ser-aí / ser-no-mundo) supera justamente o dualismo cartesiano sujeito-objeto." },
    { id: "tf-hum-05", approachId: "humanismo", levelIds: ["hum-teoria-existencial", "hum-problema-sentido"], difficulty: "facil", statement: "Na Logoterapia de Viktor Frankl, a força motivadora primária do ser humano é a Vontade de Sentido.", isTrue: true, explanation: "Diferente da vontade de prazer (Freud) ou poder (Adler), Frankl destacou a busca por significado como motor existencial central." },
    { id: "tf-hum-06", approachId: "humanismo", levelIds: ["hum-problema-autoestima", "hum-problema-luto"], difficulty: "medio", statement: "Para a psicologia existencial (Yalom), encarar a consciência da finitude pode despertar autenticidade e revisão de prioridades na vida.", isTrue: true, explanation: "Embora a morte gere angústia, reconhecê-la convida a viver de forma mais presente e alinhada aos próprios valores." },

    /* ===== JUNG ===== */
    { id: "tf-jung-01", approachId: "jung", levelIds: ["jung-teoria-arquetipos"], difficulty: "facil", statement: "Carl Jung definiu a libido estritamente como energia sexual reprimida, mantendo integralmente a teoria freudiana.", isTrue: false, explanation: "Um dos principais pontos de ruptura com Freud foi Jung ampliar a libido para energia psíquica vital geral." },
    { id: "tf-jung-02", approachId: "jung", levelIds: ["jung-teoria-tipos"], difficulty: "facil", statement: "Na teoria dos Tipos Psicológicos de Jung, introversão significa direcionar a energia psíquica prioritariamente para o mundo interno, e não equivale a timidez ou fobia social.", isTrue: true, explanation: "Introversão é uma atitude saudável de orientação da energia psíquica para a subjetividade, distinta de ansiedade social." },
    { id: "tf-jung-03", approachId: "jung", levelIds: ["jung-teoria-individuacao"], difficulty: "medio", statement: "O processo de individuação junguiano busca eliminar completamente a Persona e a Sombra para que a pessoa fique 'perfeita'.", isTrue: false, explanation: "A Persona é útil para a vida social e a Sombra não é eliminada, mas reconhecida e integrada com consciência rumo à totalidade (Self)." },
    { id: "tf-jung-04", approachId: "jung", levelIds: ["jung-teoria-simbolos"], difficulty: "medio", statement: "Para Jung, um símbolo difere de um signo porque expressa de modo vivo algo ainda desconhecido ou inconsciente, sem uma tradução única fixa.", isTrue: true, explanation: "Signos apontam para algo conhecido (ex: placa de trânsito); símbolos condensam múltiplos sentidos conscientes e inconscientes." },
    { id: "tf-jung-05", approachId: "jung", levelIds: ["jung-teoria-posjung"], difficulty: "dificil", statement: "Entre as escolas pós-junguianas descritas por Andrew Samuels, Michael Fordham destacou-se na Escola Desenvolvimentista ao estudar o Self primário na infância.", isTrue: true, explanation: "Fordham (Escola de Londres) integrou conceitos junguianos ao desenvolvimento infantil (deintegração e reintegração) e à transferência." },
    { id: "tf-jung-06", approachId: "jung", levelIds: ["jung-problema-sombra", "jung-problema-sonhos", "jung-problema-meiaidade"], difficulty: "facil", statement: "Na clínica junguiana, sonhos têm função compensatória e devem ser interpretados junto às associações do sonhador, e não com 'dicionários prontos de sonhos'.", isTrue: true, explanation: "Cada imagem onírica ganha sentido na história singular do sonhador combinada à amplificação simbólica." },

    /* ===== PPB ===== */
    { id: "tf-ppb-01", approachId: "ppb", levelIds: ["ppb-teoria-sensopercepcao-atencao"], difficulty: "facil", statement: "Sensação refere-se à captação de estímulos físicos pelos receptores sensoriais, enquanto percepção é a organização e interpretação cerebral desses sinais.", isTrue: true, explanation: "Por isso dois observadores podem receber o mesmo estímulo físico e construir percepções distintas conforme expectativas (top-down)." },
    { id: "tf-ppb-02", approachId: "ppb", levelIds: ["ppb-teoria-atencao"], difficulty: "facil", statement: "O Efeito Coquetel exemplifica a atenção seletiva: conseguimos focar uma conversa em meio ao barulho e notar quando alguém pronuncia nosso nome ao lado.", isTrue: true, explanation: "Colin Cherry descreveu o efeito coquetel mostrando como filtramos estímulos competitivos sem desligar totalmente o monitoramento de sinais relevantes." },
    { id: "tf-ppb-03", approachId: "ppb", levelIds: ["ppb-teoria-memoria-aprendizagem", "ppb-problema-vieses-esquecimento"], difficulty: "facil", statement: "A memória humana funciona como uma gravação de vídeo fiel que não pode ser alterada por sugestões após o evento.", isTrue: false, explanation: "Pesquisas de Elizabeth Loftus mostraram que a memória é reconstrutiva e vulnerável ao efeito de desinformação e falsas memórias." },
    { id: "tf-ppb-04", approachId: "ppb", levelIds: ["ppb-teoria-aprendizagem"], difficulty: "medio", statement: "Nos experimentos de aprendizagem latente de Edward Tolman, ratos aprenderam o mapa do labirinto mesmo antes de receberem recompensa alimentar.", isTrue: true, explanation: "Tolman diferenciou aprendizagem de desempenho, propondo o conceito de mapas cognitivos." },
    { id: "tf-ppb-05", approachId: "ppb", levelIds: ["ppb-teoria-pensamento-linguagem"], difficulty: "medio", statement: "Na teoria de Daniel Kahneman, o Sistema 2 é rápido, automático e funciona sem esforço consciente.", isTrue: false, explanation: "O Sistema 1 é rápido e intuitivo; o Sistema 2 é deliberado, analítico, mais lento e consome esforço atencional." },
    { id: "tf-ppb-06", approachId: "ppb", levelIds: ["ppb-teoria-motivacao-emocao"], difficulty: "medio", statement: "Segundo a Teoria da Autodeterminação (Deci & Ryan), autonomia, competência e pertencimento são necessidades psicológicas básicas que sustentam motivação intrínseca.", isTrue: true, explanation: "Quando essas três necessidades são apoiadas, o engajamento e o bem-estar crescem de forma duradoura." },
    { id: "tf-ppb-07", approachId: "ppb", levelIds: ["ppb-problema-sono-consciencia"], difficulty: "facil", statement: "O sono desempenha papel ativo essencial na consolidação da memória e na regulação emocional.", isTrue: true, explanation: "Durante fases NREM e REM o cérebro reativa e estabiliza memórias recém-adquiridas, prejudicadas pela privação de sono." },

    /* ===== DESENVOLVIMENTO ===== */
    { id: "tf-des-01", approachId: "desenvolvimento", levelIds: ["des-teoria-piaget"], difficulty: "facil", statement: "Para Jean Piaget, a permanência do objeto — saber que algo continua existindo fora do campo de visão — desenvolve-se durante o estágio sensório-motor.", isTrue: true, explanation: "A permanência do objeto é uma das grandes conquistas cognitivas dos dois primeiros anos de vida." },
    { id: "tf-des-02", approachId: "desenvolvimento", levelIds: ["des-teoria-vygotsky"], difficulty: "facil", statement: "Na visão de Lev Vygotsky, a fala egocêntrica da criança pequena é um sinal de imaturidade que desaparece sem deixar função no pensamento adulto.", isTrue: false, explanation: "Essa era a visão inicial de Piaget; para Vygotsky, a fala privada se internaliza e se torna a fala interior que organiza o pensamento!" },
    { id: "tf-des-03", approachId: "desenvolvimento", levelIds: ["des-teoria-erikson"], difficulty: "medio", statement: "Na teoria psicossocial de Erik Erikson, a crise central da adolescência é 'Identidade versus Confusão de Papéis'.", isTrue: true, explanation: "A resolução saudável dessa 5ª etapa constrói a virtude básica da Fidelidade." },
    { id: "tf-des-04", approachId: "desenvolvimento", levelIds: ["des-teoria-bowlby"], difficulty: "facil", statement: "Os experimentos de Harry Harlow com macacos apoiaram a Teoria do Apego de Bowlby ao mostrar que o conforto de contato é mais determinante para o vínculo do que apenas a alimentação.", isTrue: true, explanation: "Os filhotes passavam quase todo o tempo agarrados à mãe substituta de pano macio, indo à de arame apenas para mamar." },
    { id: "tf-des-05", approachId: "desenvolvimento", levelIds: ["des-teoria-wallon-bronf"], difficulty: "medio", statement: "No Modelo Bioecológico de Bronfenbrenner, o Exossistema inclui ambientes em que a criança não participa diretamente, mas que a afetam (como o local de trabalho dos pais).", isTrue: true, explanation: "O Microssistema é o convívio direto; o Mesossistema liga microssistemas; o Exossistema influencia indiretamente." },
    { id: "tf-des-06", approachId: "desenvolvimento", levelIds: ["des-problema-infancia", "des-problema-adolescencia", "des-problema-envelhecimento"], difficulty: "facil", statement: "Senescência refere-se ao envelhecimento natural e saudável, enquanto senilidade designa processos patológicos que não são obrigatórios na velhice.", isTrue: true, explanation: "Distinguir senescência de senilidade combate o etarismo e orienta intervenções clínicas adequadas." },

    /* ===== NEUROPSICOLOGIA ===== */
    { id: "tf-neu-01", approachId: "neuropsicologia", levelIds: ["neu-teoria-funcoes", "neu-teoria-executivas"], difficulty: "facil", statement: "As funções executivas — controle inibitório, memória de trabalho e flexibilidade cognitiva — estão fortemente associadas ao córtex pré-frontal.", isTrue: true, explanation: "O córtex pré-frontal orquestra redes fronto-subcorticais responsáveis pelo planejamento e regulação do comportamento." },
    { id: "tf-neu-02", approachId: "neuropsicologia", levelIds: ["neu-teoria-memoria-emocao"], difficulty: "facil", statement: "O famoso caso do paciente H.M. demonstrou que lesões bilaterais no hipocampo eliminam completamente a memória procedural (como aprender habilidades motoras).", isTrue: false, explanation: "H.M. perdeu a capacidade de consolidar novas memórias episódicas (amnésia anterógrada), mas manteve a memória procedural preservada!" },
    { id: "tf-neu-03", approachId: "neuropsicologia", levelIds: ["neu-problema-tdah"], difficulty: "medio", statement: "Se um estudante consegue jogar videogame por horas (hiperfoco), isso descarta automaticamente o diagnóstico de TDAH.", isTrue: false, explanation: "O TDAH envolve desregulação atencional ligada a recompensa/estímulo imediato — o hiperfoco em tarefas altamente estimulantes é perfeitamente compatível com TDAH." },
    { id: "tf-neu-04", approachId: "neuropsicologia", levelIds: ["neu-problema-afasias"], difficulty: "facil", statement: "Na Afasia de Broca, a fala costuma ser não fluente e esforçada, mas a compreensão de frases simples geralmente está relativamente preservada.", isTrue: true, explanation: "Na Afasia de Wernicke ocorre o padrão inverso: fala fluente porém vazia/parafásica com grave prejuízo de compreensão." },
    { id: "tf-neu-05", approachId: "neuropsicologia", levelIds: ["neu-problema-alzheimer"], difficulty: "medio", statement: "A Demência com Corpos de Lewy caracteriza-se frequentemente por flutuação cognitiva, alucinações visuais vívidas precoces e sinais parkinsonianos.", isTrue: true, explanation: "Reconhecer esse perfil é vital inclusive porque pacientes com Corpos de Lewy apresentam grave hipersensibilidade a antipsicóticos típicos." },
    { id: "tf-neu-06", approachId: "neuropsicologia", levelIds: ["neu-problema-tea", "neu-problema-tce-avc"], difficulty: "medio", statement: "Na heminegligência espacial unilateral, o paciente deixa de atender ao lado esquerdo do espaço por causa de cegueira ocular periférica.", isTrue: false, explanation: "A heminegligência é um déficit atencional/espacial central (geralmente por lesão parietal direita), com as vias visuais primárias podendo estar intactas." },

    /* ===== PSICOPATOLOGIA ===== */
    { id: "tf-pat-01", approachId: "psicopatologia", levelIds: ["pat-teoria-semiologia"], difficulty: "facil", statement: "A diferença central entre ilusão e alucinação é que na ilusão existe um objeto real percebido de forma distorcida, enquanto na alucinação não há estímulo externo correspondente.", isTrue: true, explanation: "Essa distinção clássica da semiologia psíquica evita confundir distorções sensoriais comuns com fenômenos alucinatórios." },
    { id: "tf-pat-02", approachId: "psicopatologia", levelIds: ["pat-teoria-sistemas"], difficulty: "medio", statement: "Para Georges Canguilhem, saúde mental equivale simplesmente a permanecer na média estatística da população, sem variações.", isTrue: false, explanation: "Canguilhem definiu saúde pela normatividade vital — a capacidade criativa de instituir novas normas diante das exigências da vida." },
    { id: "tf-pat-03", approachId: "psicopatologia", levelIds: ["pat-problema-bipolar", "pat-problema-depressao"], difficulty: "medio", statement: "O Transtorno Bipolar Tipo II exige pelo menos um episódio de hipomania e pelo menos um episódio depressivo maior, sem histórico de mania plena.", isTrue: true, explanation: "Se houver episódio de mania plena (≥7 dias, prejuízo grave, hospitalização ou psicose), o diagnóstico passa a ser Bipolar Tipo I." },
    { id: "tf-pat-04", approachId: "psicopatologia", levelIds: ["pat-problema-toc", "pat-problema-personalidade"], difficulty: "facil", statement: "No TOC as obsessões costumam ser egodistônicas (causam angústia e chocam-se com os valores da pessoa), ao passo que no TPOC a rigidez tende a ser egossintônica.", isTrue: true, explanation: "Essa é uma das diferenciações clínicas mais cobradas em provas de psicopatologia." },
    { id: "tf-pat-05", approachId: "psicopatologia", levelIds: ["pat-problema-esquizofrenia"], difficulty: "facil", statement: "A Esquizofrenia caracteriza-se pela presença de 'múltiplas personalidades' alternadas em uma mesma pessoa.", isTrue: false, explanation: "Esse é um mito popular! A alteração de identidades refere-se ao Transtorno Dissociativo de Identidade (TDI), não à esquizofrenia." },
    { id: "tf-pat-06", approachId: "psicopatologia", levelIds: ["pat-problema-tept"], difficulty: "medio", statement: "Segundo o DSM-5-TR, sintomas pós-traumáticos que duram entre 3 dias e menos de 1 mês correspondem ao Transtorno de Estresse Agudo, e não ainda ao TEPT.", isTrue: true, explanation: "O diagnóstico de TEPT exige duração superior a 1 mês após o evento traumático." },

    /* ===== ESCOLAR & EDUCAÇÃO ===== */
    { id: "tf-esc-01", approachId: "escolar", levelIds: ["esc-teoria-fundamentos", "esc-problema-medicalizacao"], difficulty: "facil", statement: "Na perspectiva crítica da Psicologia Escolar (Maria Helena Souza Patto), o fracasso escolar deve ser analisado dentro das relações institucionais, pedagógicas e sociais, e não reduzido a um defeito do aluno.", isTrue: true, explanation: "A obra 'A Produção do Fracasso Escolar' superou a culpabilização individualizante de crianças e famílias." },
    { id: "tf-esc-02", approachId: "escolar", levelIds: ["esc-teoria-aprendizagem"], difficulty: "facil", statement: "Para David Ausubel, a aprendizagem significativa ocorre quando um conteúdo novo se ancora de forma não arbitrária em conhecimentos prévios (subsunçores) do estudante.", isTrue: true, explanation: "Ela contrasta com a aprendizagem mecânica (decorar informações isoladas sem conexão com a estrutura cognitiva)." },
    { id: "tf-esc-03", approachId: "escolar", levelIds: ["esc-problema-inclusao", "esc-problema-medicalizacao"], difficulty: "medio", statement: "Segundo a Nota Técnica nº 04/2014 do MEC/SECADI, a escola só pode oferecer Atendimento Educacional Especializado (AEE) se a família apresentar um laudo médico formal.", isTrue: false, explanation: "O AEE é um direito pedagógico e NÃO pode ser condicionado à apresentação obrigatória de laudo médico." },
    { id: "tf-esc-04", approachId: "escolar", levelIds: ["esc-teoria-politicas"], difficulty: "facil", statement: "A Lei Federal nº 13.935/2019 prevê a atuação de psicólogos e assistentes sociais nas redes públicas de educação básica em equipes multiprofissionais.", isTrue: true, explanation: "A lei fortalece a atuação institucional na melhoria do processo de ensino-aprendizagem e das relações escolares." },
    { id: "tf-esc-05", approachId: "escolar", levelIds: ["esc-problema-bullying"], difficulty: "facil", statement: "Qualquer briga isolada e pontual entre dois colegas com igual poder é tecnicamente classificada como bullying.", isTrue: false, explanation: "Bullying exige intencionalidade, repetição sistemática e assimetria de poder entre os envolvidos." },
    { id: "tf-esc-06", approachId: "escolar", levelIds: ["esc-teoria-motivacao-escolar", "esc-problema-opc"], difficulty: "medio", statement: "Na Orientação Profissional crítica (Bohoslavsky / Silvio Bock), o papel do psicólogo é aplicar um teste vocacional que entregue ao jovem a única profissão certa para ele.", isTrue: false, explanation: "A OPC crítica compreende a escolha profissional como construção histórica e identitária mediada por reflexão, não por rótulo testológico." },

    /* ===== AVALIAÇÃO PSICOLÓGICA ===== */
    { id: "tf-ava-01", approachId: "avaliacao", levelIds: ["ava-teoria-psicometria"], difficulty: "facil", statement: "Fidedignidade (precisão) indica consistência e estabilidade dos escores de um teste, enquanto validade indica se as evidências sustentam que ele mede o construto proposto.", isTrue: true, explanation: "Um teste pode ser fidedigno (marcar sempre o mesmo valor) e ainda assim não ser válido para o construto desejado." },
    { id: "tf-ava-02", approachId: "avaliacao", levelIds: ["ava-teoria-tri-tct"], difficulty: "medio", statement: "Na Teoria de Resposta ao Item (TRI), o foco recai nas propriedades de cada item (dificuldade, discriminação e acaso) e não apenas no escore bruto total como na TCT.", isTrue: true, explanation: "Isso permite maior invariância dos parâmetros e aplicações como a Testagem Adaptativa Computadorizada." },
    { id: "tf-ava-03", approachId: "avaliacao", levelIds: ["ava-teoria-satepsi-etica"], difficulty: "facil", statement: "No Brasil, psicólogos podem utilizar em laudos oficiais qualquer teste psicológico famoso encontrado na internet, mesmo com parecer desfavorável no SATEPSI.", isTrue: false, explanation: "A Resolução CFP nº 31/2022 proíbe o uso profissional de testes psicológicos desfavoráveis ou sem avaliação favorável no SATEPSI." },
    { id: "tf-ava-04", approachId: "avaliacao", levelIds: ["ava-problema-laudos"], difficulty: "facil", statement: "De acordo com a Resolução CFP nº 06/2019, a Declaração Psicológica não deve conter registro de sintomas, situações psicológicas ou diagnósticos.", isTrue: true, explanation: "A Declaração informa apenas fatos objetivos como comparecimento, dias e horários de atendimento." },
    { id: "tf-ava-05", approachId: "avaliacao", levelIds: ["ava-teoria-tecnicas", "ava-problema-pratica"], difficulty: "facil", statement: "A Avaliação Psicológica é sinônimo exato de aplicação de testes psicológicos.", isTrue: false, explanation: "Testagem é apenas uma ferramenta opcional; a Avaliação Psicológica é um processo amplo que integra entrevista, observação, contexto e múltiplas fontes." },
    { id: "tf-ava-06", approachId: "avaliacao", levelIds: ["ava-problema-contextos", "ava-problema-vieses"], difficulty: "medio", statement: "O Efeito Barnum ocorre quando alguém acredita que uma descrição vaga e genérica de personalidade foi feita sob medida para ela.", isTrue: true, explanation: "Vigilância contra o Efeito Barnum é essencial para redigir laudos específicos e cientificamente fundamentados." },

    /* ===== ESPORTE & E-SPORTS ===== */
    { id: "tf-esp-01", approachId: "esporte", levelIds: ["esp-teoria-fundamentos"], difficulty: "facil", statement: "A Psicologia do Esporte atua apenas com atletas olímpicos profissionais, não tendo espaço em categorias de base, escolas ou projetos sociais.", isTrue: false, explanation: "A especialidade abrange alto rendimento, iniciação esportiva, esporte escolar, projetos sociais, reabilitação e prática recreativa." },
    { id: "tf-esp-02", approachId: "esporte", levelIds: ["esp-teoria-arousal-flow"], difficulty: "facil", statement: "Na teoria IZOF de Yuri Hanin, cada atleta possui sua própria zona individual de ativação emocional ótima — não existe um nível único ideal para todos.", isTrue: true, explanation: "Enquanto alguns atletas rendem melhor muito relaxados, outros precisam de ativação emocional mais elevada para atingir seu melhor desempenho." },
    { id: "tf-esp-03", approachId: "esporte", levelIds: ["esp-teoria-habilidades"], difficulty: "medio", statement: "No estabelecimento de metas esportivas, priorizar exclusivamente metas de resultado ('ganhar o campeonato') garante maior controle do atleta do que metas de processo.", isTrue: false, explanation: "O resultado depende também de adversários e arbitragem; metas de processo e desempenho ficam sob controle direto do atleta e reduzem ansiedade." },
    { id: "tf-esp-04", approachId: "esporte", levelIds: ["esp-teoria-esports", "esp-problema-burnout-esporte"], difficulty: "facil", statement: "Nos e-Sports, o fenômeno do 'tilt' descreve uma escalada emocional de frustração/raiva que compromete a leitura tática, o tempo de reação e a comunicação da equipe.", isTrue: true, explanation: "Reconhecer gatilhos precoces e aplicar rotinas rápidas de regulação emocional é um dos pilares da psicologia nos e-Sports." },
    { id: "tf-esp-05", approachId: "esporte", levelIds: ["esp-problema-pressao"], difficulty: "medio", statement: "Segundo a Teoria do Monitoramento Explícito do 'choking', tentar controlar passo a passo um gesto esportivo já automatizado pode travar sua execução sob pressão.", isTrue: true, explanation: "É a chamada 'paralisia por análise': voltar o foco para detalhes internos de uma habilidade automática prejudica a fluidez." },
    { id: "tf-esp-06", approachId: "esporte", levelIds: ["esp-problema-lesoes", "esp-problema-equipes"], difficulty: "medio", statement: "Nos e-Sports, a aposentadoria competitiva costuma ocorrer muito mais tarde do que em esportes tradicionais, raramente exigindo planejamento precoce de carreira.", isTrue: false, explanation: "Pelo contrário: a carreira de pro-player tende a ser muito curta (frequentemente encerrando-se por volta dos 22–28 anos), exigindo planejamento identitário e educacional precoce." },

    /* ===== SOCIAL & COMUNITÁRIA ===== */
    { id: "tf-soc-01", approachId: "social", levelIds: ["soc-teoria-cognicao"], difficulty: "facil", statement: "No experimento das linhas de Solomon Asch, participantes concordaram com respostas visivelmente erradas devido à pressão de conformidade do grupo.", isTrue: true, explanation: "Asch demonstrou o poder da influência normativa mesmo diante de estímulos perceptivos inequívocos." },
    { id: "tf-soc-02", approachId: "social", levelIds: ["soc-teoria-critica"], difficulty: "medio", statement: "Para Serge Moscovici, as Representações Sociais transformam o não familiar em familiar por meio de dois processos: ancoragem e objetivação.", isTrue: true, explanation: "Ancoragem classifica o novo em categorias já conhecidas; objetivação torna concreto o que era abstrato." },
    { id: "tf-soc-03", approachId: "social", levelIds: ["soc-problema-preconceito"], difficulty: "facil", statement: "Estereótipo (cognição), preconceito (atitude/afeto) e discriminação (comportamento) são termos distintos, embora interligados na Psicologia Social.", isTrue: true, explanation: "Diferenciar os três níveis permite planejar intervenções educacionais e institucionais mais precisas." },
    { id: "tf-soc-04", approachId: "social", levelIds: ["soc-problema-comunitaria"], difficulty: "facil", statement: "A função principal do psicólogo no CRAS (Proteção Social Básica do SUAS) é oferecer psicoterapia clínica individual semanal no modelo de consultório privado.", isTrue: false, explanation: "No CRAS/PAIF, a atuação é socioassistencial, territorial e preventiva, focada no fortalecimento de vínculos familiares e comunitários." },

    /* ===== POT ===== */
    { id: "tf-pot-01", approachId: "pot", levelIds: ["pot-teoria-organizacoes"], difficulty: "facil", statement: "No modelo de Edgar Schein, os pressupostos básicos subjacentes representam o nível mais profundo e invisível da Cultura Organizacional.", isTrue: true, explanation: "Acima deles estão os valores declarados e, na superfície, os artefatos visíveis." },
    { id: "tf-pot-02", approachId: "pot", levelIds: ["pot-teoria-trabalho"], difficulty: "medio", statement: "Na Psicodinâmica do Trabalho de Christophe Dejours, o trabalho real sempre coincide perfeitamente com o trabalho prescrito nos manuais da empresa.", isTrue: false, explanation: "Sempre existe uma lacuna entre o prescrito e o real; é justamente para lidar com imprevistos do real que o trabalhador mobiliza sua inteligência prática." },
    { id: "tf-pot-03", approachId: "pot", levelIds: ["pot-problema-gestao"], difficulty: "facil", statement: "Entrevistas estruturadas baseadas em competências apresentam maior validade preditiva e menor vulnerabilidade a vieses do que entrevistas livres informais.", isTrue: true, explanation: "Critérios padronizados reduzem efeito halo, viés de semelhança e discriminações subjetivas." },
    { id: "tf-pot-04", approachId: "pot", levelIds: ["pot-problema-saude"], difficulty: "facil", statement: "A CID-11 classifica a Síndrome de Burnout como um fenômeno ocupacional ligado ao estresse crônico no trabalho não gerenciado com sucesso.", isTrue: true, explanation: "Envolve exaustão, distanciamento mental/cinismo e redução da eficácia profissional ligados especificamente ao contexto laboral." },

    /* ===== PESQUISA & EVIDÊNCIAS ===== */
    { id: "tf-pes-01", approachId: "pesquisa", levelIds: ["pes-teoria-metodos", "pes-teoria-estatistica-pbep"], difficulty: "facil", statement: "Uma correlação estatística alta entre duas variáveis é suficiente para provar que uma causa diretamente a outra.", isTrue: false, explanation: "Correlação não implica causalidade: pode haver causalidade reversa ou uma terceira variável confundidora." },
    { id: "tf-pes-02", approachId: "pesquisa", levelIds: ["pes-teoria-estatistica-pbep"], difficulty: "medio", statement: "O tripé da Prática Baseada em Evidências em Psicologia (APA) integra melhor evidência de pesquisa, expertise clínica e características/cultura/preferências do paciente.", isTrue: true, explanation: "A PBEP não ignora a singularidade clínica: ela equilibra os três pilares na tomada de decisão." },
    { id: "tf-pes-03", approachId: "pesquisa", levelIds: ["pes-problema-etica-replicacao"], difficulty: "facil", statement: "O Termo de Consentimento Livre e Esclarecido (TCLE) garante ao participante de pesquisa o direito de desistir a qualquer momento sem sofrer prejuízo.", isTrue: true, explanation: "A autonomia e voluntariedade são princípios éticos inegociáveis nas Resoluções CNS 466/2012 e 510/2016." },
    { id: "tf-pes-04", approachId: "pesquisa", levelIds: ["pes-problema-etica-replicacao"], difficulty: "medio", statement: "O pré-registro de hipóteses e métodos antes da coleta de dados é uma prática da Ciência Aberta que ajuda a combater p-hacking e HARKing.", isTrue: true, explanation: "Registrar o plano previamente aumenta a transparência e separa análises confirmatórias de exploratórias." },

    /* ===== HISTÓRIA, ÉTICA & SUS ===== */
    { id: "tf-sae-01", approachId: "saude_etica", levelIds: ["sae-teoria-historia"], difficulty: "facil", statement: "A fundação do laboratório de Wilhelm Wundt em Leipzig (1879) é considerada o marco histórico da Psicologia como ciência experimental autônoma.", isTrue: true, explanation: "No Brasil, a profissão foi posteriormente regulamentada pela Lei nº 4.119 em 27 de agosto de 1962." },
    { id: "tf-sae-02", approachId: "saude_etica", levelIds: ["sae-teoria-etica"], difficulty: "facil", statement: "O Código de Ética Profissional do Psicólogo permite que o profissional induza convicções religiosas ou políticas durante o atendimento se achar que isso ajuda o paciente.", isTrue: false, explanation: "É expressamente vedado induzir convicções políticas, filosóficas, morais, ideológicas ou religiosas no exercício profissional." },
    { id: "tf-sae-03", approachId: "saude_etica", levelIds: ["sae-problema-hospitalar"], difficulty: "facil", statement: "O Modelo Biopsicossocial proposto por George Engel (1977) integra dimensões biológicas, psicológicas e sociais na compreensão da saúde e da doença.", isTrue: true, explanation: "Ele supera o modelo biomédico puramente reducionista e fundamenta a Psicologia da Saúde e Hospitalar." },
    { id: "tf-sae-04", approachId: "saude_etica", levelIds: ["sae-problema-sus"], difficulty: "medio", statement: "A estratégia de Redução de Danos na RAPS/SUS exige abstinência total prévia para que o usuário de substâncias possa ser acolhido no CAPS ad.", isTrue: false, explanation: "A Redução de Danos acolhe a pessoa sem impor abstinência como porta de entrada, construindo cuidado gradual e singular." }
  ];

  // Curated Column-Matching questions (3 pairs each!) for every approach & key sub-theories.
  window.PsicoQuest.MATCH_BANK = [
    /* TCC */
    {
      id: "mt-tcc-01", approachId: "tcc", levelIds: ["tcc-teoria-modelo", "tcc-teoria-distorcoes"], difficulty: "facil",
      prompt: "Ligue cada nível ou distorção cognitiva da TCC à sua descrição:",
      pairs: [
        { left: "Pensamento Automático", right: "Frase rápida e espontânea que surge diante de um evento" },
        { left: "Crença Central", right: "Ideia profunda e rígida sobre si, os outros ou o mundo" },
        { left: "Catastrofização", right: "Prever sempre o pior cenário possível como certeza" }
      ],
      explanation: "Na TCC de Beck, crenças centrais moldam pensamentos automáticos, que frequentemente carregam distorções como a catastrofização."
    },
    {
      id: "mt-tcc-02", approachId: "tcc", levelIds: ["tcc-teoria-trec", "tcc-teoria-esquemas"], difficulty: "medio",
      prompt: "Associe cada vertente da TCC ao seu fundador e conceito central:",
      pairs: [
        { left: "TREC (Albert Ellis)", right: "Modelo ABCDE e debate de exigências absolutistas" },
        { left: "Terapia dos Esquemas (Young)", right: "Modos esquemáticos e reparentalização limitada" },
        { left: "Terapia Cognitiva (Beck)", right: "Tríade cognitiva negativa e empirismo colaborativo" }
      ],
      explanation: "Cada vertente cognitiva compartilha a mediação cognitiva, mas possui modelos clínicos próprios."
    },
    {
      id: "mt-tcc-03", approachId: "tcc", levelIds: ["tcc-teoria-act-dbt", "tcc-teoria-dbt", "tcc-teoria-cft-mct", "tcc-teoria-mct"], difficulty: "medio",
      prompt: "Ligue cada abordagem da 3ª Onda ao seu conceito característico:",
      pairs: [
        { left: "ACT (Steven Hayes)", right: "Hexaflex, desfusão cognitiva e ação guiada por valores" },
        { left: "DBT (Marsha Linehan)", right: "Mente sábia, teoria biossocial e habilidades TIPP / DEAR MAN" },
        { left: "CFT (Paul Gilbert)", right: "Sistemas de Ameaça, Impulso e Acalmar/Afiliação" }
      ],
      explanation: "A 3ª Onda expandiu a TCC integrando aceitação, compaixão, dialética e foco no processo cognitivo."
    },
    {
      id: "mt-tcc-04", approachId: "tcc", levelIds: ["tcc-problema-depressao", "tcc-problema-panico", "tcc-problema-toc", "tcc-problema-insonia"], difficulty: "medio",
      prompt: "Ligue cada transtorno à intervenção padrão-ouro da TCC:",
      pairs: [
        { left: "Depressão", right: "Ativação Comportamental (atividades com prazer e domínio)" },
        { left: "TOC", right: "Exposição e Prevenção de Resposta (EPR)" },
        { left: "Insônia Crônica (TCC-I)", right: "Controle de estímulos e restrição da janela de sono" }
      ],
      explanation: "Protocolos da TCC adaptam técnicas comportamentais e cognitivas específicas aos mantenedores de cada quadro."
    },

    /* PSICANÁLISE */
    {
      id: "mt-psi-01", approachId: "psicanalise", levelIds: ["psi-teoria-freud"], difficulty: "facil",
      prompt: "Ligue as instâncias da 2ª tópica de Freud às suas funções:",
      pairs: [
        { left: "Id", right: "Polo pulsional inconsciente regido pelo princípio do prazer" },
        { left: "Ego", right: "Mediador entre pulsões, moralidade e princípio da realidade" },
        { left: "Superego", right: "Instância crítica, consciência moral e ideais internalizados" }
      ],
      explanation: "A segunda tópica (1923) descreve o conflito dinâmico constante entre Id, Ego e Superego."
    },
    {
      id: "mt-psi-02", approachId: "psicanalise", levelIds: ["psi-teoria-lacan", "psi-teoria-winnicott-klein", "psi-teoria-klein"], difficulty: "medio",
      prompt: "Associe cada grande teórico pós-freudiano aos seus conceitos:",
      pairs: [
        { left: "Jacques Lacan", right: "Real, Simbólico e Imaginário; Estádio do Espelho" },
        { left: "Donald Winnicott", right: "Mãe suficientemente boa, holding e objeto transicional" },
        { left: "Melanie Klein", right: "Posição esquizoparanoide, posição depressiva e reparação" }
      ],
      explanation: "Cada escola pós-freudiana ampliou a escuta analítica a partir de diferentes ênfases (linguagem, ambiente e relações objetais precoces)."
    },
    {
      id: "mt-psi-03", approachId: "psicanalise", levelIds: ["psi-teoria-posfreud", "psi-problema-obsessiva", "psi-problema-histeria"], difficulty: "medio",
      prompt: "Ligue cada mecanismo de defesa ou sintoma ao seu significado:",
      pairs: [
        { left: "Projeção", right: "Atribuir ao outro impulsos ou sentimentos não aceitos em si" },
        { left: "Conversão Somática", right: "Expressão corporal de um conflito psíquico recalcado na histeria" },
        { left: "Anulação Retroativa", right: "Ritual obsessivo que tenta 'apagar' magicamente um pensamento" }
      ],
      explanation: "Os mecanismos de defesa protegem o Ego da angústia e moldam diferentes apresentações clínicas."
    },

    /* SISTÊMICA */
    {
      id: "mt-sis-01", approachId: "sistemica", levelIds: ["sis-teoria-genograma"], difficulty: "facil",
      prompt: "Ligue cada símbolo do Genograma (McGoldrick) ao que ele representa:",
      pairs: [
        { left: "Quadrado / Círculo", right: "Membro do sexo masculino / membro do sexo feminino" },
        { left: "Linha em zigue-zague", right: "Relacionamento marcado por conflito intenso" },
        { left: "Linha interrompida (corte)", right: "Corte emocional ou rompimento relacional" }
      ],
      explanation: "A padronização gráfica do genograma permite visualizar rapidamente estrutura e qualidade emocional dos vínculos."
    },
    {
      id: "mt-sis-02", approachId: "sistemica", levelIds: ["sis-teoria-estrutural-estrategica", "sis-teoria-estrategica", "sis-teoria-milao-bowen"], difficulty: "medio",
      prompt: "Associe cada escola sistêmica ao seu conceito-chave:",
      pairs: [
        { left: "Estrutural (Minuchin)", right: "Fronteiras claras, difusas ou rígidas e hierarquia" },
        { left: "Estratégica / MRI", right: "A solução tentada mantém o problema; mudança de 2ª ordem" },
        { left: "Intergeracional (Bowen)", right: "Diferenciação do self, triângulos e transmissão multigeracional" }
      ],
      explanation: "A Psicologia Sistêmica reúne diversas escolas complementares de leitura e intervenção familiar."
    },
    {
      id: "mt-sis-03", approachId: "sistemica", levelIds: ["sis-teoria-narrativa-solucoes", "sis-teoria-solucoes", "sis-teoria-satir-colaborativa", "sis-teoria-eft-colaborativa", "sis-problema-casais"], difficulty: "medio",
      prompt: "Ligue cada abordagem contemporânea à sua técnica ou foco:",
      pairs: [
        { left: "Terapia Narrativa (White)", right: "Externalização do problema e histórias alternativas" },
        { left: "Focada na Solução (de Shazer)", right: "Pergunta do Milagre e busca de exceções" },
        { left: "EFT (Sue Johnson)", right: "Apego adulto e emoções primárias na terapia de casal" }
      ],
      explanation: "As vertentes pós-modernas e focadas no apego valorizam recursos, linguagem e segurança emocional."
    },

    /* BEHAVIORISMO */
    {
      id: "mt-beh-01", approachId: "behaviorismo", levelIds: ["beh-teoria-condicionamento", "beh-teoria-funcional"], difficulty: "facil",
      prompt: "Ligue cada conceito comportamental ao exemplo correto:",
      pairs: [
        { left: "Reforço Positivo", right: "Ganhar um elogio e repetir a ação com mais frequência" },
        { left: "Reforço Negativo", right: "Colocar o cinto para desligar o apito irritante do carro" },
        { left: "Extinção Operante", right: "Parar de reforçar um comportamento até sua frequência cair" }
      ],
      explanation: "Lembre-se: reforço sempre fortalece a resposta (adicionando algo bom ou retirando algo aversivo)."
    },
    {
      id: "mt-beh-02", approachId: "behaviorismo", levelIds: ["beh-teoria-bandura", "beh-teoria-verbal", "beh-teoria-vertentes"], difficulty: "medio",
      prompt: "Associe cada autor ou vertente comportamental ao seu conceito:",
      pairs: [
        { left: "Albert Bandura", right: "Aprendizagem observacional (modelação) e autoeficácia" },
        { left: "Comportamento Verbal (Skinner)", right: "Operantes verbais como Mando, Tato e Intraverbal" },
        { left: "FAP (Kohlenberg & Tsai)", right: "Reforçamento natural de CRB2 na relação terapêutica" }
      ],
      explanation: "A tradição comportamental vai da aprendizagem social à análise clínica refinada da linguagem e da relação."
    },
    {
      id: "mt-beh-03", approachId: "behaviorismo", levelIds: ["beh-problema-fobias", "beh-problema-habitos", "beh-problema-tea-aba"], difficulty: "medio",
      prompt: "Ligue cada intervenção comportamental ao seu objetivo:",
      pairs: [
        { left: "Dessensibilização Sistemática", right: "Contracondicionamento gradual de fobias com relaxamento" },
        { left: "Controle de Estímulos", right: "Alterar o ambiente para facilitar novos hábitos e autocontrole" },
        { left: "FCT (ABA no TEA)", right: "Ensinar comunicação funcional substituindo crises" }
      ],
      explanation: "Intervenções comportamentais atuam tanto nos antecedentes (estímulos) quanto nas consequências."
    },

    /* HUMANISMO */
    {
      id: "mt-hum-01", approachId: "humanismo", levelIds: ["hum-teoria-rogers-maslow", "hum-teoria-maslow", "hum-problema-autoestima"], difficulty: "facil",
      prompt: "Ligue cada teórico humanista ao seu conceito central:",
      pairs: [
        { left: "Carl Rogers (ACP)", right: "Tendência atualizante e aceitação positiva incondicional" },
        { left: "Abraham Maslow", right: "Hierarquia das necessidades e experiências de pico" },
        { left: "Incongruência do Self", right: "Distância dolorosa entre o Self Real e o Self Ideal imposto" }
      ],
      explanation: "Rogers e Maslow fundaram a Psicologia Humanista valorizando o potencial de crescimento e a autenticidade."
    },
    {
      id: "mt-hum-02", approachId: "humanismo", levelIds: ["hum-teoria-gestalt-fenom", "hum-teoria-dasein", "hum-teoria-existencial", "hum-problema-sentido", "hum-problema-luto"], difficulty: "medio",
      prompt: "Associe cada vertente fenomenológico-existencial ao seu foco:",
      pairs: [
        { left: "Gestalt-Terapia (Perls)", right: "Aqui-e-agora, awareness e fronteira de contato" },
        { left: "Daseinsanalyse (Boss/Heidegger)", right: "Ser-no-mundo (Dasein), temporalidade e abertura de sentidos" },
        { left: "Logoterapia (Viktor Frankl)", right: "Vontade de sentido, autotranscendência e intenção paradoxal" }
      ],
      explanation: "Todas compartilham o olhar fenomenológico não reducionista, com caminhos clínicos próprios."
    },

    /* JUNG */
    {
      id: "mt-jung-01", approachId: "jung", levelIds: ["jung-teoria-arquetipos", "jung-teoria-individuacao", "jung-problema-sombra"], difficulty: "facil",
      prompt: "Ligue cada arquétipo ou estrutura junguiana à sua definição:",
      pairs: [
        { left: "Persona", right: "Máscara social adaptativa usada na convivência coletiva" },
        { left: "Sombra", right: "Aspectos rejeitados ou potenciais inconscientes ocultos" },
        { left: "Self (Si-mesmo)", right: "Centro ordenador e totalidade consciente + inconsciente" }
      ],
      explanation: "A individuação articula Ego, Persona e Sombra em direção à totalidade simbolizada pelo Self."
    },
    {
      id: "mt-jung-02", approachId: "jung", levelIds: ["jung-teoria-tipos", "jung-teoria-simbolos", "jung-teoria-posjung", "jung-problema-sonhos", "jung-problema-meiaidade"], difficulty: "medio",
      prompt: "Associe cada conceito ou escola junguiana à sua característica:",
      pairs: [
        { left: "Sincronicidade", right: "Coincidência significativa acausal entre psique e mundo" },
        { left: "Escola Desenvolvimentista (Fordham)", right: "Self primário infantil e ciclos de deintegração/reintegração" },
        { left: "Psicologia Arquetípica (Hillman)", right: "Foco em 'ater-se à imagem' e trabalho de alma (soul-making)" }
      ],
      explanation: "A Psicologia Analítica desdobrou-se em conceitos simbólicos profundos e três escolas pós-junguianas."
    },

    /* PPB */
    {
      id: "mt-ppb-01", approachId: "ppb", levelIds: ["ppb-teoria-sensopercepcao-atencao", "ppb-teoria-atencao", "ppb-problema-vieses-esquecimento"], difficulty: "facil",
      prompt: "Ligue cada fenômeno perceptivo ou atencional ao exemplo:",
      pairs: [
        { left: "Efeito Coquetel", right: "Ouvir seu nome em uma festa barulhenta (atenção seletiva)" },
        { left: "Efeito Stroop", right: "Interferência ao nomear a cor da tinta de uma palavra conflitante" },
        { left: "Cegueira por Desatenção", right: "Não notar um gorila atravessando a cena enquanto conta passes" }
      ],
      explanation: "Esses experimentos clássicos demonstram os limites e filtros da atenção humana."
    },
    {
      id: "mt-ppb-02", approachId: "ppb", levelIds: ["ppb-teoria-memoria-aprendizagem", "ppb-teoria-aprendizagem", "ppb-problema-sono-consciencia"], difficulty: "medio",
      prompt: "Ligue cada tipo de memória ou processo à sua definição:",
      pairs: [
        { left: "Memória de Trabalho (Baddeley)", right: "Mantém e manipula dados ativamente por poucos segundos" },
        { left: "Memória Procedural", right: "Habilidades motoras implícitas (ex: andar de bicicleta)" },
        { left: "Curva de Ebbinghaus", right: "Queda rápida do esquecimento combatida por revisão espaçada" }
      ],
      explanation: "Sistemas de memória distintos operam com bases neurais e regras de consolidação próprias."
    },
    {
      id: "mt-ppb-03", approachId: "ppb", levelIds: ["ppb-teoria-pensamento-linguagem", "ppb-teoria-motivacao-emocao"], difficulty: "medio",
      prompt: "Associe cada teoria de emoção ou decisão ao seu princípio:",
      pairs: [
        { left: "Heurística da Disponibilidade", right: "Julgar algo mais frequente por vir mais fácil à mente" },
        { left: "Schachter-Singer (2 Fatores)", right: "Ativação fisiológica + rótulo cognitivo geram a emoção" },
        { left: "Autodeterminação (Deci & Ryan)", right: "Autonomia, competência e pertencimento nutrem motivação" }
      ],
      explanation: "Pensamento, emoção e motivação interagem continuamente nas escolhas humanas."
    },

    /* DESENVOLVIMENTO */
    {
      id: "mt-des-01", approachId: "desenvolvimento", levelIds: ["des-teoria-piaget", "des-teoria-vygotsky", "des-teoria-erikson"], difficulty: "facil",
      prompt: "Ligue cada grande autor do desenvolvimento ao seu conceito:",
      pairs: [
        { left: "Jean Piaget", right: "Assimilação, acomodação e 4 estágios cognitivos" },
        { left: "Lev Vygotsky", right: "Zona de Desenvolvimento Proximal (ZDP) e mediação" },
        { left: "Erik Erikson", right: "8 crises psicossociais do nascimento à velhice" }
      ],
      explanation: "Cada teórico ilumina uma dimensão essencial do desenvolvimento: cognição, cultura e identidade psicossocial."
    },
    {
      id: "mt-des-02", approachId: "desenvolvimento", levelIds: ["des-teoria-bowlby", "des-teoria-wallon-bronf", "des-problema-infancia", "des-problema-adolescencia", "des-problema-envelhecimento"], difficulty: "medio",
      prompt: "Associe cada autor ou conceito à etapa/modelo correspondente:",
      pairs: [
        { left: "Bowlby & Ainsworth", right: "Base segura e estilos de apego na Situação Estranha" },
        { left: "Urie Bronfenbrenner", right: "Micro, Meso, Exo, Macro e Cronossistema (Bioecológico)" },
        { left: "Paul Baltes (Velhice)", right: "Modelo SOC: Seleção, Otimização e Compensação" }
      ],
      explanation: "O desenvolvimento humano é compreendido hoje como um processo contextual ao longo de todo o ciclo vital."
    },

    /* NEUROPSICOLOGIA */
    {
      id: "mt-neu-01", approachId: "neuropsicologia", levelIds: ["neu-teoria-funcoes", "neu-teoria-executivas", "neu-teoria-memoria-emocao"], difficulty: "facil",
      prompt: "Ligue cada estrutura cerebral à sua função neuropsicológica central:",
      pairs: [
        { left: "Córtex Pré-Frontal", right: "Funções executivas, planejamento e controle inibitório" },
        { left: "Hipocampo", right: "Consolidação de novas memórias episódicas" },
        { left: "Amígdala", right: "Processamento rápido de ameaça e modulação emocional" }
      ],
      explanation: "Embora o cérebro trabalhe em redes integradas, essas estruturas são núcleos clássicos da neuropsicologia."
    },
    {
      id: "mt-neu-02", approachId: "neuropsicologia", levelIds: ["neu-problema-tdah", "neu-problema-alzheimer", "neu-problema-afasias", "neu-problema-tea", "neu-problema-tce-avc"], difficulty: "medio",
      prompt: "Ligue cada quadro neuropsicológico ao seu perfil típico:",
      pairs: [
        { left: "Afasia de Broca", right: "Fala não fluente/telegráfica com compreensão mais preservada" },
        { left: "Doença de Alzheimer (inicial)", right: "Amnésia episódica anterógrada sem ganho com pistas" },
        { left: "Heminegligência Espacial", right: "Ignorar o hemiespaço esquerdo após lesão parietal direita" }
      ],
      explanation: "Diferenciar perfis cognitivos orienta tanto o diagnóstico diferencial quanto a reabilitação neuropsicológica."
    },

    /* PSICOPATOLOGIA */
    {
      id: "mt-pat-01", approachId: "psicopatologia", levelIds: ["pat-teoria-semiologia", "pat-teoria-sistemas"], difficulty: "facil",
      prompt: "Ligue cada termo da Semiologia Psíquica à sua definição:",
      pairs: [
        { left: "Alucinação", right: "Percepção sensorial vívida sem objeto externo real" },
        { left: "Delírio", right: "Crença falsa irredutível fora do consenso cultural" },
        { left: "Anedonia", right: "Perda ou redução acentuada da capacidade de sentir prazer" }
      ],
      explanation: "Precisão semiológica é a base de um Exame do Estado Mental rigoroso."
    },
    {
      id: "mt-pat-02", approachId: "psicopatologia", levelIds: ["pat-problema-depressao", "pat-problema-bipolar", "pat-problema-toc", "pat-problema-esquizofrenia", "pat-problema-personalidade", "pat-problema-tept"], difficulty: "medio",
      prompt: "Associe cada transtorno ao critério diagnóstico distintivo (DSM-5-TR):",
      pairs: [
        { left: "Bipolar Tipo I", right: "Presença obrigatória de pelo menos um episódio de Mania" },
        { left: "Esquizofrenia", right: "Sinais contínuos ≥ 6 meses com sintomas positivos/negativos" },
        { left: "TEPT", right: "Intrusão, esquiva e hipervigilância por mais de 1 mês pós-trauma" }
      ],
      explanation: "Critérios temporais e sintomatológicos diferenciam quadros semelhantes no diagnóstico diferencial."
    },

    /* ESCOLAR */
    {
      id: "mt-esc-01", approachId: "escolar", levelIds: ["esc-teoria-fundamentos", "esc-teoria-aprendizagem", "esc-teoria-politicas", "esc-teoria-motivacao-escolar"], difficulty: "facil",
      prompt: "Ligue cada referência da Psicologia Escolar e Educação à sua contribuição:",
      pairs: [
        { left: "Maria Helena Souza Patto", right: "Crítica à produção institucional e social do fracasso escolar" },
        { left: "David Ausubel", right: "Aprendizagem significativa ancorada em subsunçores" },
        { left: "Lei nº 13.935/2019", right: "Psicologia e Serviço Social na rede pública de educação básica" }
      ],
      explanation: "A Psicologia Escolar brasileira articula teorias da aprendizagem, crítica social e políticas públicas."
    },
    {
      id: "mt-esc-02", approachId: "escolar", levelIds: ["esc-problema-medicalizacao", "esc-problema-inclusao", "esc-problema-bullying", "esc-problema-opc"], difficulty: "medio",
      prompt: "Associe cada frente de atuação escolar ao seu conceito ético:",
      pairs: [
        { left: "Educação Inclusiva (LBI)", right: "AEE no contraturno, PEI e eliminação de barreiras atitudinais" },
        { left: "Justiça Restaurativa", right: "Círculos de escuta e reparação diante de bullying e conflitos" },
        { left: "Crítica à Medicalização", right: "Não transformar problemas pedagógicos em rótulos médicos" }
      ],
      explanation: "O psicólogo escolar promove inclusão, convivência democrática e cuidado coletivo."
    },

    /* AVALIAÇÃO PSICOLÓGICA */
    {
      id: "mt-ava-01", approachId: "avaliacao", levelIds: ["ava-teoria-psicometria", "ava-teoria-tri-tct", "ava-teoria-satepsi-etica", "ava-teoria-tecnicas"], difficulty: "facil",
      prompt: "Ligue cada conceito psicométrico ou normativo à sua função:",
      pairs: [
        { left: "SATEPSI (CFP)", right: "Avalia e lista testes psicológicos favoráveis no Brasil" },
        { left: "Validade", right: "Evidências de que o teste mede o construto que pretende medir" },
        { left: "TRI", right: "Modela dificuldade e discriminação de cada item individualmente" }
      ],
      explanation: "Psicometria rigorosa e conformidade com o SATEPSI garantem qualidade científica à avaliação."
    },
    {
      id: "mt-ava-02", approachId: "avaliacao", levelIds: ["ava-problema-pratica", "ava-problema-laudos", "ava-problema-contextos", "ava-problema-vieses"], difficulty: "medio",
      prompt: "Associe cada documento da Resolução CFP nº 06/2019 à sua finalidade:",
      pairs: [
        { left: "Declaração Psicológica", right: "Informa comparecimento e horários (vedado diagnóstico)" },
        { left: "Laudo Psicológico", right: "Documento formal resultante de uma Avaliação Psicológica" },
        { left: "Atestado Psicológico", right: "Certifica aptidão ou necessidade de afastamento/condição" }
      ],
      explanation: "Escolher a modalidade documental correta é dever técnico e ético do psicólogo."
    },

    /* ESPORTE & E-SPORTS */
    {
      id: "mt-esp-01", approachId: "esporte", levelIds: ["esp-teoria-fundamentos", "esp-teoria-arousal-flow", "esp-teoria-habilidades"], difficulty: "facil",
      prompt: "Ligue cada conceito da Psicologia do Esporte à sua definição:",
      pairs: [
        { left: "Estado de Flow", right: "Imersão total quando desafio e habilidade se equilibram" },
        { left: "IZOF (Yuri Hanin)", right: "Zona individual ótima de ativação para cada atleta" },
        { left: "Modelo PETTLEP", right: "Estrutura científica para visualização / imaginação mental" }
      ],
      explanation: "O treino mental sistemático apoia a entrada em estados ótimos de foco e desempenho."
    },
    {
      id: "mt-esp-02", approachId: "esporte", levelIds: ["esp-teoria-esports", "esp-problema-pressao", "esp-problema-lesoes", "esp-problema-equipes", "esp-problema-burnout-esporte"], difficulty: "medio",
      prompt: "Associe cada desafio do Esporte e e-Sports ao conceito correspondente:",
      pairs: [
        { left: "Choking", right: "Queda abrupta de rendimento sob pressão em gesto dominado" },
        { left: "Tilt (e-Sports)", right: "Espiral de frustração que degrada decisões e callouts" },
        { left: "Coesão de Tarefa (Carron)", right: "União da equipe em torno de metas táticas comuns" }
      ],
      explanation: "Esportes tradicionais e e-Sports compartilham princípios de regulação emocional, foco e dinâmica de equipe."
    },

    /* SOCIAL, POT, PESQUISA, SAÚDE & ÉTICA */
    {
      id: "mt-soc-01", approachId: "social", levelIds: ["soc-teoria-cognicao", "soc-teoria-critica", "soc-problema-preconceito", "soc-problema-comunitaria"], difficulty: "facil",
      prompt: "Ligue cada referência da Psicologia Social & Comunitária ao seu conceito:",
      pairs: [
        { left: "Leon Festinger", right: "Dissonância cognitiva entre crença e comportamento" },
        { left: "Silvia Lane", right: "Psicologia Social Sócio-Histórica crítica no Brasil" },
        { left: "CRAS (PAIF)", right: "Proteção Social Básica: prevenção e vínculos no território" }
      ],
      explanation: "A Psicologia Social articula estudos clássicos de grupos à atuação territorial e crítica no SUAS."
    },
    {
      id: "mt-pot-01", approachId: "pot", levelIds: ["pot-teoria-organizacoes", "pot-teoria-trabalho", "pot-problema-gestao", "pot-problema-saude"], difficulty: "facil",
      prompt: "Ligue cada conceito de POT ao seu autor ou definição:",
      pairs: [
        { left: "Edgar Schein", right: "Cultura organizacional em 3 níveis (artefatos, valores, pressupostos)" },
        { left: "Christophe Dejours", right: "Psicodinâmica do Trabalho: trabalho prescrito vs. real" },
        { left: "Amy Edmondson", right: "Segurança psicológica para aprender e errar em equipe" }
      ],
      explanation: "A POT moderna integra cultura, gestão justa e saúde psíquica no trabalho."
    },
    {
      id: "mt-pes-01", approachId: "pesquisa", levelIds: ["pes-teoria-metodos", "pes-teoria-estatistica-pbep", "pes-problema-etica-replicacao"], difficulty: "medio",
      prompt: "Ligue cada conceito de Pesquisa & Evidências à sua definição:",
      pairs: [
        { left: "Ensaio Clínico Randomizado", right: "Distribuição aleatória em grupos para testar causalidade" },
        { left: "Tamanho de Efeito (d de Cohen)", right: "Mede a magnitude prática da diferença, além do valor-p" },
        { left: "HARKing", right: "Formular hipóteses só depois de conhecer os resultados" }
      ],
      explanation: "Dominar metodologia e ciência aberta garante leitura crítica de evidências psicológicas."
    },
    {
      id: "mt-sae-01", approachId: "saude_etica", levelIds: ["sae-teoria-historia", "sae-teoria-etica", "sae-problema-hospitalar", "sae-problema-sus"], difficulty: "facil",
      prompt: "Ligue cada marco de História, Ética & SUS à sua definição:",
      pairs: [
        { left: "Lei nº 4.119/1962", right: "Regulamentou a profissão de psicólogo no Brasil" },
        { left: "Protocolo SPIKES", right: "Comunicação empática de más notícias em saúde/hospital" },
        { left: "Lei nº 10.216/2001", right: "Marco legal da Reforma Psiquiátrica e cuidado em liberdade" }
      ],
      explanation: "História, ética profissional e políticas públicas do SUS fundamentam o compromisso social da Psicologia."
    }
  ];
})();
