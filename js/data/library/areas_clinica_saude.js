(function () {
  if (typeof window === "undefined") return;
  window.PsicoQuest = window.PsicoQuest || {};
  var API = window.PsicoQuest.LibraryAPI;
  if (!API) return;

  API.registerArea({
    id: "psicopatologia",
    tagline: "Compreender o sofrimento psíquico com rigor semiológico exige descrever com precisão sem jamais reduzir a pessoa a um rótulo.",
    summary: "A Psicopatologia é a disciplina científica dedicada ao estudo descritivo, fenomenológico e clínico das alterações das funções psíquicas e dos transtornos mentais. Articulando o Exame do Estado Mental (semiologia), os sistemas diagnósticos contemporâneos (DSM-5-TR e CID-11) e a tradição fenomenológica crítica (Jaspers, Canguilhem e Dalgalarrondo), fornece a base para o diagnóstico diferencial e para o cuidado ético em saúde mental.",
    epistemology: {
      origin: "A psicopatologia moderna tomou forma sistemática entre o final do século XIX e o início do século XX na psiquiatria europeia. Emil Kraepelin propôs classificar os quadros mentais pelo seu curso longitudinal e prognóstico, diferenciando a demência precoce da psicose maníaco-depressiva. Pouco depois, em 1913, Karl Jaspers publicou sua Psicopatologia Geral, introduzindo o rigor fenomenológico e distinguindo o ato de explicar causalmente um sintoma orgânico do ato de compreender empaticamente a vivência subjetiva do paciente.",
      historicalContext: "Ao longo da segunda metade do século XX, diante da baixa concordância diagnóstica entre clínicos de diferentes países, a Associação Americana de Psiquiatria reformulou profundamente seus manuais a partir do DSM-III (1980), adotando critérios operacionais descritivos. Em paralelo, no Brasil e na Europa, autores como Georges Canguilhem e Paulo Dalgalarrondo reforçaram que a classificação nosológica jamais substitui o exame clínico cuidadoso, a leitura cultural e o debate sobre os limites entre normalidade e sofrimento.",
      objectAndPurpose: "Seu objeto central são os fenômenos psíquicos alterados — tanto em sua forma objetiva observável quanto na experiência vivida pelo sujeito. O propósito da psicopatologia na formação em Psicologia não é carimbar pessoas, mas construir hipóteses clínicas confiáveis, diferenciar quadros que demandam manejos distintos (como depressão unipolar e transtorno bipolar, ou luto e episódio depressivo) e dialogar de maneira técnica com equipes multiprofissionais."
    },
    authors: [
      {
        name: "Emil Kraepelin",
        period: "1856–1926",
        landmarkWorks: "Compêndio de Psiquiatria (1883–1915)",
        contribution: "Estabeleceu a nosologia clínica longitudinal ao observar evolução, sintomas predominantes e desfecho de centenas de pacientes. Sua distinção entre quadros afetivos cíclicos e quadros psicóticos crônicos moldou toda a arquitetura diagnóstica do século XX."
      },
      {
        name: "Karl Jaspers",
        period: "1883–1969",
        landmarkWorks: "Psicopatologia Geral (1913)",
        contribution: "Fundou a psicopatologia fenomenológica ao exigir que o clínico descreva com precisão o que o paciente realmente vivencia, evitando pressupostos apressados. Introduziu a distinção metodológica clássica entre explicação causal e compreensão psicológica."
      },
      {
        name: "Georges Canguilhem",
        period: "1904–1995",
        landmarkWorks: "O Normal e o Patológico (1943/1966)",
        contribution: "Questionou a ideia simplista de que patologia seria apenas um desvio estatístico da média. Propôs o conceito de normatividade vital: saúde significa a margem de tolerância e a capacidade criativa do organismo para instituir novas normas frente às mudanças da vida."
      },
      {
        name: "Paulo Dalgalarrondo",
        period: "1957–presente",
        landmarkWorks: "Psicopatologia e Semiologia dos Transtornos Mentais (2000–2019)",
        contribution: "Principal referência brasileira na sistematização da semiologia psíquica e do Exame do Estado Mental. Organizou didaticamente os múltiplos critérios de normalidade (estatístico, funcional, subjetivo, cultural e dinâmico) aplicados à clínica brasileira."
      },
      {
        name: "Roman Kotov & Consórcio HiTOP",
        period: "Século XXI",
        landmarkWorks: "The Hierarchical Taxonomy of Psychopathology (2017)",
        contribution: "Propuseram um modelo empírico dimensional e hierárquico para superar limites do modelo puramente categórico (como alta comorbidade artificial e fronteiras arbitrárias entre sintomas), organizando espectros internalizantes, externalizantes e de desorganização do pensamento."
      }
    ],
    deepConcepts: [
      {
        term: "Semiologia Psíquica e Exame do Estado Mental (EEM)",
        shortPlain: "Avaliação sistemática das grandes funções mentais (consciência, atenção, memória, sensopercepção, pensamento, linguagem, humor e psicomotricidade) durante o encontro clínico.",
        deepAnalysis: "A semiologia psíquica é o estudo detalhado dos sinais observados pelo clínico e dos sintomas relatados pelo sujeito. O Exame do Estado Mental organiza essa observação em domínios específicos: nível de consciência, orientação autopsíquica e alopsíquica, atenção (tenacidade e vigilância), memória, sensopercepção, curso, forma e conteúdo do pensamento, linguagem, humor, afeto, volição e juízo crítico. Em vez de buscar apenas um nome de transtorno, o EEM oferece uma fotografia funcional refinada do estado atual do paciente. Como destaca Dalgalarrondo, o mesmo sintoma superficial pode assumir significados clínicos completamente diferentes dependendo do conjunto das demais funções psíquicas e da história de vida.",
        clinicalOrPracticalIllustration: "Ao entrevistar um paciente agitado que fala rapidamente e troca de assunto a cada frase, o EEM permite distinguir fuga de ideias com humor expansivo (típica de mania) de desorganização cognitiva por confusão mental aguda (delirium)."
      },
      {
        term: "Sensopercepção: Ilusão versus Alucinação",
        shortPlain: "Ilusão é a distorção perceptiva de um objeto real presente; alucinação é uma percepção nítida sem estímulo externo correspondente.",
        deepAnalysis: "Na semiologia clássica, diferenciar alterações quantitativas e qualitativas da sensopercepção evita erros diagnósticos graves. Na ilusão existe um estímulo sensorial real no ambiente que é interpretado de modo deformado (por exemplo, ver um vulto humano em um casaco pendurado no escuro sob forte medo). Na alucinação verdadeira, o sujeito experimenta uma percepção sensorial vívida, corpórea e situada no espaço objetivo externo — mais comumente auditiva-verbal — na completa ausência de objeto físico correspondente. Já nas pseudoalucinações ou alucinoses, o grau de vivacidade sensorial e a preservação do juízo crítico variam, ajudando a diferenciar psicoses primárias de quadros neurológicos, privação extrema de sono ou intoxicações.",
        clinicalOrPracticalIllustration: "Um paciente em luto recente que se assusta achando ouvir o nome no meio do barulho do vento vive uma ilusão afetiva, distinta de vozes comentadoras contínuas sem estímulo sonoro externo em um episódio psicótico."
      },
      {
        term: "Alterações do Pensamento: Delírio, Ideia Sobrevalorada e Obsessão",
        shortPlain: "Delírio é convicção fixa e irredutível fora do contexto cultural; obsessão é pensamento intrusivo reconhecido pelo próprio sujeito como indesejado.",
        deepAnalysis: "Karl Jaspers definiu três marcadores clássicos do juízo delirante: certeza subjetiva extraordinária, irredutibilidade frente à contra-argumentação lógica e impossibilidade ou implausibilidade do conteúdo, sempre avaliada à luz da cultura do indivíduo. É fundamental não confundir delírio com crenças religiosas compartilhadas pela comunidade nem com ideias sobrevaloradas (convicções emocionalmente intensas, porém compreensíveis dentro da biografia). No extremo oposto da clínica está a obsessão (característica do TOC): nela, o conteúdo é intrusivo, repetitivo e habitualmente egodistônico — o próprio paciente sofre por reconhecê-lo como excessivo ou alheio aos seus valores, tentando neutralizá-lo por meio de compulsões.",
        clinicalOrPracticalIllustration: "Enquanto um paciente com TOC teme ter ferido alguém e se angustia sabendo que o pensamento não faz sentido, um paciente em delírio persecutório estruturado mantém convicção plena de estar sendo espionado por dispositivos implantados."
      },
      {
        term: "Normalidade e Normatividade Vital (Canguilhem & Dalgalarrondo)",
        shortPlain: "Não existe um critério único de normalidade; saúde envolve flexibilidade e capacidade de se adaptar e criar normas diante das crises da vida.",
        deepAnalysis: "Um dos debates epistemológicos mais importantes da psicopatologia diz respeito à fronteira entre sofrimento humano legítimo e transtorno mental. O critério puramente estatístico falha porque traços raros podem ser saudáveis (como alta criatividade) e condições muito frequentes podem ser adoecedoras. Georges Canguilhem superou esse impasse ao propor a normatividade vital: o ser vivo saudável não é aquele que obedece rigidamente a uma média fixa, mas o que conserva plasticidade para tolerar infidelidades do meio e criar novos modos de viver. Na prática contemporânea, combina-se a avaliação de sofrimento clinicamente significativo, prejuízo funcional, contexto sociocultural e história singular.",
        clinicalOrPracticalIllustration: "Chorar intensamente e perder o apetite nas semanas seguintes à morte de um ente querido expressa dor normativa do luto, e não automaticamente um transtorno depressivo que deva ser patologizado."
      },
      {
        term: "Sistemas Diagnósticos Categóricos vs. Modelos Dimensionais",
        shortPlain: "Manuais como DSM-5-TR e CID-11 usam categorias diagnósticas para comunicação clínica; modelos dimensionais (HiTOP) avaliam sintomas em contínuos de gravidade.",
        deepAnalysis: "Os sistemas classificatórios internacionais — o DSM-5-TR (APA) e a CID-11 (OMS) — foram concebidos para oferecer linguagem comum entre profissionais, orientar pesquisas epidemiológicas e estruturar políticas públicas de saúde. Contudo, a pesquisa empírica demonstrou limitações do modelo estritamente categórico: muitos pacientes preenchem critérios para vários transtornos simultaneamente (comorbidade elevada), enquanto outros apresentam sofrimento intenso sem atingir o número exato de itens de uma lista. Por isso, a CID-11 incorporou traços dimensionais (especialmente nos transtornos da personalidade) e consórcios científicos como o HiTOP investigam espectros contínuos que integram sintomatologia, gravidade e funcionamento cotidiano.",
        clinicalOrPracticalIllustration: "Em vez de enquadrar rigidamente um paciente com instabilidade afetiva em três rótulos separados, a avaliação dimensional mapeia o grau de afetividade negativa, impulsividade e prejuízo interpessoal para planejar intervenções sob medida."
      },
      {
        term: "Diagnóstico Diferencial Longitudinal e Formulação Cultural",
        shortPlain: "Um diagnóstico responsável exige olhar o tempo de evolução, causas orgânicas, substâncias e o contexto cultural — nunca apenas um recorte isolado.",
        deepAnalysis: "O raciocínio diagnóstico em psicopatologia opera por exclusão progressiva e observação longitudinal. Antes de concluir por um transtorno psiquiátrico primário, o clínico precisa considerar condições médicas gerais (como hipotireoidismo simulando depressão), efeitos de substâncias ou medicamentos e eventos estressores recentes. Além disso, diferenciar depressão unipolar de transtorno bipolar tipo II exige investigar retrospectivamente episódios prévios de hipomania, pois uma prescrição inadequada pode desencadear virada maníaca. A entrevista de formulação cultural garante que expressões idiomáticas de sofrimento e práticas comunitárias sejam compreendidas em seu próprio significado.",
        clinicalOrPracticalIllustration: "Um adulto que busca ajuda em episódio depressivo grave só recebe um plano seguro depois que o clínico investiga detalhadamente períodos passados de redução da necessidade de sono e aceleração do pensamento."
      }
    ],
    methodology: {
      settingAndStance: "A avaliação psicopatológica ocorre em entrevistas clínicas acolhedoras, combinando escuta aberta da narrativa biográfica com perguntas dirigidas para investigar duração, intensidade, desencadeantes, risco e impacto funcional. O profissional equilibra rigor descritivo com postura respeitosa e não estigmatizante.",
      coreTechniques: [
        { name: "Exame do Estado Mental (EEM)", howItWorks: "Observação estruturada de aparência, consciência, orientação, atenção, memória, sensopercepção, pensamento, linguagem, humor, afeto e juízo crítico." },
        { name: "Entrevista Diagnóstica Estruturada / Semiestruturada", howItWorks: "Roteiros validados (como SCID e MINI) que aumentam a confiabilidade da coleta de sintomas sem substituir o julgamento clínico." },
        { name: "Linha do Tempo Longitudinal", howItWorks: "Mapeamento cronológico do início, oscilações, remissões, eventos vitais e respostas a tratamentos anteriores." },
        { name: "Avaliação de Risco e Proteção", howItWorks: "Investigação direta, empática e protocolada de ideação suicida, autoagressão, vulnerabilidades sociais e rede de suporte." }
      ],
      ethicalBoundaries: "Na Psicologia brasileira, o diagnóstico deve servir ao cuidado e à autonomia do usuário — jamais à estigmatização, exclusão ou medicalização apressada da vida cotidiana. O psicólogo deve respeitar o sigilo (Resolução CFP nº 10/2005), redigir documentos técnicos conforme a Resolução CFP nº 06/2019 e trabalhar de modo interdisciplinar com médicos quando houver indicação de avaliação orgânica ou farmacológica."
    },
    branches: [
      { name: "Semiologia Psíquica & EEM", desc: "Funções psíquicas elementares e integradas, ilusão vs. alucinação, delírio vs. obsessão e afetividade.", levelId: "pat-teoria-semiologia" },
      { name: "DSM-5-TR, CID-11 & Fenomenologia", desc: "Sistemas classificatórios, normalidade em Canguilhem, psicopatologia fenomenológica de Jaspers e modelo HiTOP.", levelId: "pat-teoria-sistemas" }
    ],
    everydayExample: {
      title: "Na prática: separando luto intenso, depressão e ansiedade",
      scenario: "Dois meses após perder o emprego e encerrar um relacionamento longo, Camila relata tristeza profunda, insônia e pensamentos recorrentes de fracasso.",
      breakdown: [
        "Exame Semiológico: avalia-se humor deprimido, anedonia, alterações de sono/apetite, curso do pensamento e eventual ideação de morte.",
        "Critério Temporal e Contextual: distingue-se reação adaptativa a estressores de um episódio depressivo maior consolidado.",
        "Diagnóstico Diferencial: investiga-se histórico de episódios de euforia/hipomania e eventuais causas orgânicas antes de fechar hipóteses.",
        "Cuidado Singular: independentemente da hipótese nosológica, o plano terapêutico acolhe a história e os recursos concretos de Camila."
      ]
    },
    clinicalView: {
      title: "Eixos Centrais do Diagnóstico Diferencial",
      items: [
        { label: "Transtornos do Humor (Unipolar vs. Bipolar)", text: "Diferenciar TDM, distimia e Transtorno Bipolar Tipo I e II evita condutas clínicas equivocadas e orienta o trabalho integrado com psiquiatria." },
        { label: "Espectro Psicótico e Esquizofrenia", text: "Articula sintomas positivos (delírios, alucinações), negativos (abulia, embotamento) e desorganização, avaliando sempre duração e exclusão de causas orgânicas ou substâncias." },
        { label: "Personalidade, TOC e Trauma (TEPT)", text: "Exige distinguir padrões duradouros e inflexíveis de funcionamento (clusters A, B e C), sintomas obsessivo-compulsivos egodistônicos e revivências pós-traumáticas." }
      ]
    },
    myths: [
      { myth: "Dar um diagnóstico psicológico significa sentenciar a pessoa para o resto da vida.", reality: "Um diagnóstico bem conduzido é uma hipótese provisória e revisável que orienta intervenções eficazes e políticas de apoio — não define a identidade inteira de ninguém." },
      { myth: "Quem tem alucinação sempre tem esquizofrenia.", reality: "Alucinações podem ocorrer em delirium hospitalar, epilepsia, abstinência ou intoxicação por substâncias, depressão psicótica, mania grave e privação extrema de sono." },
      { myth: "Transtorno Bipolar é apenas mudar de humor várias vezes no mesmo dia.", reality: "O Transtorno Bipolar caracteriza-se por episódios sustentados de mania (7+ dias) ou hipomania (4+ dias) alternados com episódios depressivos ou eutimia, com impacto claro no sono, energia e julgamento." }
    ],
    critiquesAndDebates: "A psicopatologia contemporânea vive uma tensão fecunda entre a busca por confiabilidade biomédica/estatística e a crítica à inflação diagnóstica — isto é, o risco de transformar sofrimentos sociais, lutos comuns ou dificuldades escolares em transtornos individuais medicáveis. Autores críticos e clínicos fenomenológicos alertam que listas de sintomas desconectadas da biografia empobrecem a escuta, enquanto defensores de taxonomias dimensionais (como HiTOP e RDoC) buscam modelos empiricamente mais fiéis à complexidade humana.",
    studyQuestions: [
      "Como a distinção de Karl Jaspers entre 'explicar' e 'compreender' transforma a postura do psicólogo durante uma entrevista clínica?",
      "Quais critérios permitem diferenciar com rigor um delírio, uma ideia sobrevalorada e uma obsessão do TOC?",
      "Por que Georges Canguilhem afirma que saúde não é simples adaptação à média estatística, mas 'normatividade vital'?"
    ],
    references: {
      books: [
        "American Psychiatric Association. (2022). Diagnostic and statistical manual of mental disorders (5th ed., text rev.; DSM-5-TR). American Psychiatric Publishing.",
        "Canguilhem, G. (2009). O normal e o patológico (6ª ed., M. T. R. C. Barrocas, Trad.). Forense Universitária. (Obra original publicada em 1966)",
        "Dalgalarrondo, P. (2019). Psicopatologia e semiologia dos transtornos mentais (3ª ed.). Artmed.",
        "Jaspers, K. (1979). Psicopatologia geral (S. Reis, Trad.). Atheneu. (Obra original publicada em 1913)",
        "Organização Mundial da Saúde. (2022). Classificação Estatística Internacional de Doenças e Problemas Relacionados à Saúde (CID-11). OMS."
      ],
      articles: [
        "Kotov, R., Krueger, R. F., Watson, D., Achenbach, T. M., Althoff, R. R., Bagby, R. M., ... & Zimmerman, M. (2017). The Hierarchical Taxonomy of Psychopathology (HiTOP): A dimensional alternative to traditional nosologies. Journal of Abnormal Psychology, 126(4), 454–477.",
        "Insel, T., Cuthbert, B., Garvey, M., Heinssen, R., Pine, D. S., Quinn, K., Sanislow, C., & Wang, P. (2010). Research Domain Criteria (RDoC): Toward a new classification framework for research on mental disorders. American Journal of Psychiatry, 167(7), 748–751.",
        "Banzato, C. E. M., & Zorzanelli, R. (2020). Superando a dicotomia entre biologia e cultura na psicopatologia contemporânea. Revista Latinoamericana de Psicopatologia Fundamental, 23(2), 235–254."
      ]
    }
  });

  API.registerArea({
    id: "avaliacao",
    tagline: "Avaliar psicologicamente é construir uma leitura científica, ética e integrada — jamais reduzir um ser humano a um escore isolado.",
    summary: "A Avaliação Psicológica é um processo técnico-científico estruturado de coleta, análise e integração de informações sobre fenômenos psicológicos por meio de múltiplos métodos (entrevistas, observações, instrumentos psicométricos e projetivos). Fundamentada na Psicometria (TCT e TRI) e regulamentada no Brasil pela Lei nº 4.119/1962 e pelas resoluções do CFP/SATEPSI, responde a demandas clínicas, educacionais, organizacionais, jurídicas e de saúde.",
    epistemology: {
      origin: "As raízes da avaliação psicológica moderna encontram-se no final do século XIX e início do século XX, quando a psicologia diferencial (Francis Galton e James McKeen Cattell) passou a investigar diferenças individuais mensuráveis. O marco prático decisivo ocorreu em 1905 na França, quando Alfred Binet e Théodore Simon desenvolveram a primeira escala de inteligência com a finalidade pedagógica de identificar crianças que precisavam de apoio escolar — propósito originalmente inclusivo que mais tarde seria distorcido por usos classificatórios rígidos.",
      historicalContext: "Ao longo do século XX, o campo evoluiu da testagem psicométrica rudimentar (marcada por análises fatoriais de Spearman e Thurstone e pelo florescimento das técnicas projetivas) para uma ciência robusta apoiada na Teoria de Resposta ao Item (TRI) e nos padrões internacionais da AERA/APA/NCME. No Brasil, após décadas de críticas ao uso de testes desatualizados e sem normas locais, a criação do SATEPSI pelo Conselho Federal de Psicologia em 2003 (hoje regido pela Resolução CFP nº 31/2022) revolucionou a qualidade técnica e ética da área.",
      objectAndPurpose: "Seu objetivo é gerar conhecimento fundamentado sobre o funcionamento cognitivo, afetivo, comportamental ou relacional de indivíduos, grupos ou instituições para subsidiar decisões responsáveis. Diferencia-se radicalmente da simples aplicação mecânica de um teste ('testagem'), exigindo formulação de hipóteses, triangulação de fontes, leitura contextualizada e devolução ética dos resultados."
    },
    authors: [
      {
        name: "Alfred Binet",
        period: "1857–1911",
        landmarkWorks: "Escala Métrica de Inteligência (com Théodore Simon, 1905)",
        contribution: "Criou a primeira escala prática para avaliar funções cognitivas superiores em crianças, defendendo explicitamente que a inteligência é educável e que o instrumento deveria orientar intervenções pedagógicas, não rotular capacidades como imutáveis."
      },
      {
        name: "Anne Anastasi",
        period: "1908–2001",
        landmarkWorks: "Testagem Psicológica (1954–1997, com Susana Urbina)",
        contribution: "Sistematizou mundialmente os fundamentos conceituais da avaliação psicológica, consolidando critérios rigorosos de padronização, normas, fidedignidade, validade e uso ético dos instrumentos em diferentes culturas."
      },
      {
        name: "Luiz Pasquali",
        period: "1933–presente",
        landmarkWorks: "Psicometria: Teoria dos Testes na Psicologia e na Educação (2003/2017)",
        contribution: "Maior referência histórica da Psicometria brasileira. Estruturou o modelo dos três polos de construção de instrumentos (teórico, empírico e analítico) e difundiu o estudo da Teoria de Resposta ao Item (TRI) no Brasil."
      },
      {
        name: "Stephen E. Finn",
        period: "1956–presente",
        landmarkWorks: "Pela Porta dos Fundos: Avaliação Terapêutica (2007/2017)",
        contribution: "Desenvolveu o modelo de Avaliação Terapêutica, integrando o rigor dos instrumentos padronizados a uma postura colaborativa e empática na qual o próprio processo avaliativo produz insights e mudanças clínicas duradouras."
      },
      {
        name: "Ricardo Primi & Claudio Hutz",
        period: "Contemporâneos",
        landmarkWorks: "Psicodiagnóstico (2016) e artigos sobre SATEPSI e Psicometria",
        contribution: "Lideraram a modernização científica da avaliação psicológica no Brasil, fortalecendo critérios psicométricos no SATEPSI, a integração multimétodo e o diálogo entre psicometria e clínica."
      }
    ],
    deepConcepts: [
      {
        term: "Evidências de Validade (Visão Unitária Contemporânea)",
        shortPlain: "Grau em que teoria e dados empíricos sustentam as interpretações feitas a partir dos escores de um teste para um uso específico.",
        deepAnalysis: "Nos padrões internacionais modernos (Standards da AERA, APA e NCME), a validade não é uma propriedade fixa do teste em si, mas uma qualidade das interpretações e decisões baseadas em seus escores em determinado contexto. Em vez de tipos estanques, avaliam-se cinco fontes integradas de evidências: baseada no conteúdo (representatividade dos itens frente ao construto), no processo de resposta, na estrutura interna (análise fatorial confirmando as dimensões teóricas), na relação com variáveis externas (convergente, discriminante e de critério) e nas consequências da testagem. Um instrumento excelente para triagem clínica pode carecer de evidências para seleção profissional ou contexto forense.",
        clinicalOrPracticalIllustration: "Antes de escolher uma escala de atenção para avaliar um idoso, o psicólogo verifica se existem evidências de validade e tabelas normativas específicas para aquela faixa etária e escolaridade no Brasil."
      },
      {
        term: "Fidedignidade (Precisão), Erro de Medida e Normatização",
        shortPlain: "Fidedignidade mede a consistência e estabilidade dos escores; normas permitem interpretar um resultado bruto comparando-o a um grupo de referência adequado.",
        deepAnalysis: "Nenhum instrumento psicológico mede um construto com perfeição absoluta: todo escore observado combina o escore verdadeiro e alguma margem de erro aleatório. A fidedignidade (precisão) estima o quanto os resultados são consistentes entre itens (consistência interna — alfa de Cronbach ou ômega de McDonald), ao longo do tempo (teste-reteste) ou entre avaliadores independentes. Para dar sentido psicológico ao escore bruto, recorre-se à normatização: transformar a pontuação em percentis, escores Z ou escores T calculados sobre uma amostra representativa da população-alvo, controlada por variáveis relevantes como idade, escolaridade e região.",
        clinicalOrPracticalIllustration: "Obter 18 pontos brutos em um teste de memória não significa nada isoladamente; ao consultar a tabela normativa brasileira para a idade e escolaridade do avaliando, descobre-se se corresponde ao percentil 50 (média esperada) ou ao percentil 5 (déficit relevante)."
      },
      {
        term: "Teoria Clássica dos Testes (TCT) versus Teoria de Resposta ao Item (TRI)",
        shortPlain: "A TCT analisa o escore total do teste como unidade; a TRI modela matematicamente a probabilidade de acerto em cada item individual segundo o nível do traço latente.",
        deepAnalysis: "A Teoria Clássica dos Testes baseia-se na equação simples de que o escore observado equivale ao escore verdadeiro mais o erro (X = V + E), sendo útil e intuitiva, porém dependente da amostra utilizada para calibrar dificuldade e discriminação. A Teoria de Resposta ao Item (TRI) representou um salto qualitativo ao modelar cada item individualmente em relação ao traço latente (theta) do avaliando, considerando parâmetros como discriminação (a), dificuldade (b) e acerto ao acaso (c). Graças à TRI, tornou-se possível criar testes adaptativos computadorizados (CAT), bancos de itens equivalentes e medidas precisas com menor número de questões.",
        clinicalOrPracticalIllustration: "Em um teste adaptativo baseado na TRI, se o examinando acerta itens de dificuldade média, o sistema seleciona automaticamente itens mais desafiadores, estimando seu nível de habilidade com rapidez e alta precisão."
      },
      {
        term: "Avaliação Multimétodo e Instrumentos Objetivos vs. Projetivos",
        shortPlain: "Combinar entrevista, observação e diferentes classes de instrumentos reduz vieses e oferece uma compreensão muito mais fiel do sujeito.",
        deepAnalysis: "A boa prática avaliativa rejeita o reducionismo de basear conclusões em um único instrumento. A abordagem multimétodo integra fontes complementares: entrevistas clínicas e anamnese, observação comportamental, testes objetivos/psicométricos (de desempenho máximo ou autorrelato padronizado) e métodos projetivos/expressivos (que utilizam estímulos menos estruturados para investigar dinâmicas afetivas e estilos de percepção, sempre fundamentados em sistemas de codificação com evidências empíricas). Convergências e divergências entre métodos são clinicamente valiosas: por exemplo, um avaliando pode negar estresse em questionário de autorrelato enquanto demonstra elevada angústia em entrevista e desempenho.",
        clinicalOrPracticalIllustration: "No psicodiagnóstico de um adolescente com queixa escolar, integrar entrevista com família e escola, observação clínica e testes cognitivos padronizados evita confundir ansiedade intensa com deficiência intelectual."
      },
      {
        term: "SATEPSI, Lei nº 4.119/1962 e Ética da Justiça Avaliativa",
        shortPlain: "No Brasil, testes psicológicos são de uso privativo de psicólogos e exigem parecer favorável atualizado no SATEPSI (Resolução CFP nº 31/2022).",
        deepAnalysis: "A Lei nº 4.119/1962 define como função privativa do psicólogo a utilização de métodos e técnicas psicológicas com objetivos de diagnóstico, orientação e seleção. Para garantir rigor científico e proteção à sociedade, o CFP mantém o SATEPSI, que avalia periodicamente os fundamentos teóricos, as evidências de validade, a precisão e as normas brasileiras dos testes (com prazos de atualização normativa e de estudos de validade). Além disso, a Resolução CFP nº 31/2022 reforça o princípio da justiça avaliativa: proteger o sigilo dos materiais de teste (jamais divulgando itens, pranchas ou crivos ao público), considerar acessibilidade para pessoas com deficiência e evitar qualquer viés discriminatório.",
        clinicalOrPracticalIllustration: "Antes de iniciar uma avaliação para porte de arma ou cirurgia bariátrica, o psicólogo consulta o portal do SATEPSI para confirmar que todos os instrumentos escolhidos constam na lista de testes favoráveis vigentes."
      },
      {
        term: "Documentos Psicológicos e Devolutiva Ética (Resolução CFP nº 06/2019)",
        shortPlain: "Cada documento tem finalidade e estrutura próprias (Declaração, Atestado, Relatório, Laudo e Parecer), e toda avaliação exige entrevista devolutiva.",
        deepAnalysis: "A comunicação escrita dos resultados é parte indissociável da responsabilidade ética do psicólogo. A Resolução CFP nº 06/2019 define cinco modalidades documentais distintas: Declaração (informa comparecimento ou acompanhamento sem diagnóstico), Atestado (certifica condição psicológica para fins específicos como afastamento), Relatório Psicológico ou Multiprofissional (descreve atuação/intervenção), Laudo Psicológico (resultado específico de processo de Avaliação Psicológica, composto por identificação, descrição da demanda, procedimento, análise e conclusão) e Parecer Psicológico (resposta técnica a questão-problema específica). Todo processo avaliativo inclui entrevista devolutiva compreensível e guarda sigilosa dos registros por no mínimo cinco anos.",
        clinicalOrPracticalIllustration: "Ao encerrar um psicodiagnóstico infantil, o psicólogo realiza devolutiva acolhedora aos pais e em linguagem lúdica à criança, entregando um Laudo objetivo restrito ao que responde à demanda solicitada."
      }
    ],
    methodology: {
      settingAndStance: "O processo de Avaliação Psicológica segue um percurso lógico: definição clara da demanda, planejamento da bateria multimétodo, coleta padronizada e contextualizada, integração crítico-teórica dos achados, entrevista devolutiva e emissão do documento pertinente.",
      coreTechniques: [
        { name: "Entrevista Clínica e Anamnese", howItWorks: "Coleta a história de vida, contexto sociocultural, hipóteses iniciais e expectativas, funcionando como eixo integrador de toda a avaliação." },
        { name: "Testes Psicométricos Favoráveis (SATEPSI)", howItWorks: "Instrumentos padronizados de desempenho cognitivo, atenção, memória, personalidade ou sintomas com normas brasileiras válidas." },
        { name: "Observação Comportamental e Entrevista Lúdica", howItWorks: "Registra estratégias de enfrentamento, linguagem não verbal, postura diante do erro e vinculação, indispensável na avaliação infantil." },
        { name: "Avaliação Terapêutica (Stephen Finn)", howItWorks: "Envolve o cliente na formulação de perguntas pessoais sobre si mesmo e discute os resultados de modo colaborativo e empático." }
      ],
      ethicalBoundaries: "É estritamente vedado ensinar, comercializar ou expor itens, estímulos, pranchas ou chaves de correção de testes psicológicos restritos a leigos ou na internet. O profissional também deve neutralizar vieses cognitivos próprios (Efeito Halo, Efeito Barnum, viés de confirmação) e nunca utilizar testes desfavoráveis do SATEPSI como fonte fundamental."
    },
    branches: [
      { name: "Psicometria: Validade, Precisão & Normas", desc: "Evidências de validade, fidedignidade, erro de medida, percentis e escores Z e T.", levelId: "ava-teoria-psicometria" },
      { name: "TCT vs. TRI & Construção de Testes", desc: "Polos de Pasquali, Teoria Clássica dos Testes, Teoria de Resposta ao Item e análise fatorial.", levelId: "ava-teoria-tri-tct" },
      { name: "SATEPSI, Res. CFP 31/2022 & Ética", desc: "Uso privativo (Lei 4.119/62), critérios do SATEPSI, justiça avaliativa e sigilo dos testes.", levelId: "ava-teoria-satepsi-etica" },
      { name: "Testes Objetivos, Projetivos & Multimétodo", desc: "Integração de entrevistas, observação e diferentes classes de instrumentos sem reducionismo.", levelId: "ava-teoria-tecnicas" }
    ],
    everydayExample: {
      title: "Na prática: por que um teste sozinho nunca basta",
      scenario: "Um estudante universitário pontua abaixo da média em um teste cronometrado de atenção durante uma avaliação neuropsicológica.",
      breakdown: [
        "Risco do reducionismo: concluir automaticamente que ele tem TDAH apenas pelo escore numérico.",
        "Leitura multimétodo: a anamnese revela que o estudante dormiu apenas 3 horas na noite anterior e enfrenta crise aguda de ansiedade.",
        "Análise integrada: confrontam-se escalas de humor, histórico escolar na infância e outros subtestes sem pressão de tempo.",
        "Devolutiva ética: explica-se ao avaliando o peso da privação de sono e ansiedade, planejando reavaliação ou encaminhamento adequado."
      ]
    },
    clinicalView: {
      title: "Contextos Aplicados da Avaliação Psicológica",
      items: [
        { label: "Psicodiagnóstico Clínico e Neuropsicológico", text: "Subsidia planejamento psicoterápico, diagnóstico diferencial, reabilitação cognitiva e comunicação com escolas ou equipes médicas." },
        { label: "Contextos Compulsórios e Regulamentados", text: "Abrange trânsito (CNH), registro e porte de armas, concursos públicos, seleção profissional e perícias judiciais — contextos em que o manejo de desejabilidade social e rigor normativo é crucial." },
        { label: "Avaliação Terapêutica e Colaborativa", text: "Transforma a devolução de dados psicométricos em experiência de autoconhecimento e fortalecimento do vínculo clínico." }
      ]
    },
    myths: [
      { myth: "Avaliação Psicológica é sinônimo de aplicar testes psicológicos.", reality: "Testes são apenas um dos recursos possíveis; uma avaliação completa inclui entrevistas, observação, análise documental e integração teórica do contexto." },
      { myth: "Testes de personalidade da internet têm a mesma validade que instrumentos psicológicos.", reality: "Questionários populares online raramente possuem estudos de validade, precisão ou normas populacionais — muitos exploram o Efeito Barnum (frases vagas que parecem servir para qualquer pessoa)." },
      { myth: "O psicólogo pode usar qualquer teste encontrado em livros antigos ou traduzido por conta própria.", reality: "No Brasil, testes utilizados como fonte fundamental precisam de adaptação transcultural rigorosa, normas brasileiras e parecer favorável no SATEPSI." }
    ],
    critiquesAndDebates: "Os debates atuais na área concentram-se na equidade cultural e acessibilidade (garantir que normas e itens não penalizem pessoas de minorias culturais, baixa escolaridade ou com deficiência), no impacto da inteligência artificial e testagem remota sobre a segurança dos instrumentos e na superação definitiva de usos excludentes ou meramente burocráticos da avaliação em favor de práticas comprometidas com os direitos humanos.",
    studyQuestions: [
      "Qual a diferença fundamental entre 'testagem psicológica' e 'avaliação psicológica'?",
      "Por que os padrões psicométricos atuais tratam a validade como um conceito unitário apoiado em cinco fontes de evidências, em vez de 'tipos separados'?",
      "Em que situações o psicólogo deve emitir uma Declaração, um Atestado, um Relatório ou um Laudo segundo a Resolução CFP nº 06/2019?"
    ],
    references: {
      books: [
        "American Educational Research Association, American Psychological Association, & National Council on Measurement in Education. (2014). Standards for educational and psychological testing. AERA.",
        "Anastasi, A., & Urbina, S. (2000). Testagem psicológica (7ª ed., M. A. V. Veronese, Trad.). Artmed.",
        "Finn, S. E. (2017). Pela porta dos fundos: Avaliação terapêutica (M. R. Hofmeister, Trad.). Artesã. (Obra original publicada em 2007)",
        "Hutz, C. S., Bandeira, D. R., Trentini, C. M., & Krug, J. S. (Orgs.). (2016). Psicodiagnóstico. Artmed.",
        "Pasquali, L. (2017). Psicometria: Teoria dos testes na psicologia e na educação (5ª ed.). Vozes."
      ],
      articles: [
        "Primi, R. (2010). Avaliação psicológica no Brasil: Fundamentos, situação atual e direções para o futuro. Psicologia: Teoria e Pesquisa, 26(spe), 25–35.",
        "Conselho Federal de Psicologia. (2019). Resolução CFP nº 06/2019: Institui regras para a elaboração de documentos escritos produzidos pela(o) psicóloga(o) no exercício profissional. CFP.",
        "Conselho Federal de Psicologia. (2022). Resolução CFP nº 31/2022: Estabelece diretrizes para a realização de Avaliação Psicológica no exercício profissional e regulamenta o SATEPSI. CFP."
      ]
    }
  });

  API.registerArea({
    id: "hospitalar",
    tagline: "No hospital, o psicólogo cuida do sujeito que adoece — e não apenas da doença que habita o leito.",
    summary: "A Psicologia Hospitalar é a especialidade dedicada à compreensão e ao manejo dos aspectos psicológicos envolvidos no adoecimento, na hospitalização e nos procedimentos médicos de média e alta complexidade. Atuando na tríade paciente–família–equipe em enfermarias, UTIs, pronto-socorro, oncologia, pediatria e cuidados paliativos, busca minimizar o sofrimento psíquico, promover enfrentamento adaptativo e preservar a dignidade subjetiva no ambiente hospitalar.",
    epistemology: {
      origin: "Embora dialogue internacionalmente com a Psicologia da Saúde (consolidada a partir do modelo biopsicossocial de George Engel nos anos 1970), a Psicologia Hospitalar desenvolveu uma identidade pioneira e singular no Brasil já na década de 1950. O marco fundacional ocorreu em 1954 no Hospital das Clínicas da Faculdade de Medicina da USP, quando Mathilde Neder iniciou o acompanhamento psicológico de pacientes submetidos a cirurgias de coluna e de suas famílias, inaugurando um campo próprio que se expandiu nacionalmente nas décadas de 1970 e 1980.",
      historicalContext: "Com o trabalho decisivo de autoras e autores brasileiros como Bellkiss Wilma Romano (no InCor-USP), Valdemar Augusto Angerami-Camon e Alfredo Simonetti, a Psicologia Hospitalar deixou de tentar transpor mecanicamente o consultório particular para dentro do hospital e construiu teoria, setting e dispositivos próprios — reconhecidos pelo Conselho Federal de Psicologia como especialidade profissional (Resolução CFP nº 14/2000 e atualizações).",
      objectAndPurpose: "Seu objeto não é a patologia orgânica isolada, mas os aspectos emocionais, relacionais e simbólicos mobilizados pela ruptura que a doença e a internação impõem à biografia do sujeito. Seu propósito é oferecer escuta qualificada no leito ou ambulatório, mediar a comunicação entre equipe e familiares, fortalecer estratégias de enfrentamento (coping), prevenir iatrogenias comunicacionais e assegurar cuidado integral da prevenção à finitude."
    },
    authors: [
      {
        name: "Mathilde Neder",
        period: "1923–2019",
        landmarkWorks: "Pioneirismo no HC-FMUSP (1954) e formação de gerações na Psicologia Hospitalar brasileira",
        contribution: "Considerada a pioneira da Psicologia Hospitalar no Brasil, demonstrou a importância clínica do preparo pré-cirúrgico, do acompanhamento à beira-leito e do trabalho integrado com a equipe médica e de enfermagem."
      },
      {
        name: "Bellkiss Wilma Romano",
        period: "Contemporânea",
        landmarkWorks: "Princípios para a Prática da Psicologia Clínica em Hospitais (1999)",
        contribution: "Estruturou metodologicamente o serviço de psicologia em hospitais de alta complexidade (especialmente cardiologia e UTI), consolidando parâmetros de inserção institucional, gestão de serviço e formação especializada."
      },
      {
        name: "Alfredo Simonetti",
        period: "Contemporâneo",
        landmarkWorks: "Manual de Psicologia Hospitalar: O Mapa da Doença (2004/2018)",
        contribution: "Sistematizou o diagnóstico situacional hospitalar em quatro eixos integrados (reacional, médico, situacional e transferencial), oferecendo um guia claro para raciocínio clínico breve à beira-leito."
      },
      {
        name: "Cicely Saunders",
        period: "1918–2005",
        landmarkWorks: "Fundação do St. Christopher's Hospice (1967) e estudos sobre Cuidados Paliativos",
        contribution: "Inaugurou o movimento moderno dos Cuidados Paliativos e formulou o conceito de Dor Total, demonstrando que o sofrimento humano na doença grave integra inseparavelmente dimensões física, psicológica, social e espiritual."
      },
      {
        name: "Elisabeth Kübler-Ross & Maria Julia Kovács",
        period: "1926–2004 / Contemporânea",
        landmarkWorks: "Sobre a Morte e o Morrer (1969); Morte e Desenvolvimento Humano (1992)",
        contribution: "Quebraram o tabu do silêncio diante da morte nos hospitais. Kübler-Ross descreveu reações emocionais comuns frente à terminalidade (hoje compreendidas como não lineares), enquanto Kovács consolidou a Tanatologia e o estudo do luto no Brasil."
      }
    ],
    deepConcepts: [
      {
        term: "Tríade Hospitalar (Paciente–Família–Equipe) e Setting Adaptado",
        shortPlain: "O psicólogo hospitalar não atua apenas com o paciente isolado, mas na rede de relações entre paciente, familiares e equipe de saúde, adaptando o enquadre ao leito.",
        deepAnalysis: "Diferente da clínica ambulatorial — onde o paciente busca voluntariamente o consultório em horário fixo e sala silenciosa —, o setting hospitalar é fluido, imprevisível e frequentemente interrompido por exames, medicações e visitas. O psicólogo constrói um 'enquadre interno' estável (postura ética, escuta atenta e preservação possível da privacidade) mesmo em enfermarias coletivas ou UTIs. Sua atuação incide simultaneamente sobre a tríade hospitalar: o paciente (que vivencia perda súbita de autonomia e controle corporal), a família (sobrecarregada pelo medo da perda e por decisões difíceis) e a equipe multiprofissional (exposta a estresse crônico e impasses comunicacionais).",
        clinicalOrPracticalIllustration: "Ao ser chamado por uma enfermeira que diz que um paciente está 'rebelde e recusando o exame', o psicólogo escuta o paciente à beira-leito, descobre seu pavor de receber um diagnóstico grave e media o diálogo com a equipe e a esposa."
      },
      {
        term: "Enfrentamento (Coping) e Diagnóstico Situacional (Lazarus & Simonetti)",
        shortPlain: "Coping é o conjunto de esforços cognitivos e comportamentais para lidar com estressores da doença; o diagnóstico situacional mapeia como o paciente reage à hospitalização.",
        deepAnalysis: "Richard Lazarus e Susan Folkman definiram coping como esforços dinâmicos para manejar demandas internas ou externas avaliadas como excedentes aos recursos habituais da pessoa, diferenciando estratégias focadas no problema (buscar informações confiáveis, organizar adesão) e focadas na emoção (reavaliação, regulação afetiva, suporte social). Complementarmente, Alfredo Simonetti propôs o Diagnóstico Situacional Hospitalar, que examina quatro dimensões: o eixo reacional (como o sujeito reage à doença — negação, revolta, depressão ou enfrentamento realista), o eixo médico (prognóstico e tratamento), o eixo situacional (vida familiar, trabalho e rede de apoio) e o eixo transferencial (como se vincula à equipe).",
        clinicalOrPracticalIllustration: "Em um paciente recém-diagnosticado com insuficiência renal em hemodiálise, identificar uso rígido de negação permite trabalhar gradualmente o impacto da rotina de máquinas e fortalecer o coping focado em suporte e adaptação."
      },
      {
        term: "Comunicação de Más Notícias e Protocolo SPIKES (Buckman & Baile)",
        shortPlain: "Ferramenta estruturada em seis passos para comunicar diagnósticos graves ou prognósticos difíceis com clareza, empatia e respeito ao ritmo do paciente.",
        deepAnalysis: "Comunicar uma má notícia — qualquer informação que altere drasticamente e de forma negativa a perspectiva de futuro de uma pessoa — exige técnica e sensibilidade para evitar trauma comunicacional. O protocolo SPIKES (Baile et al., 2000) organiza esse encontro em seis etapas: S (Setting: preparar ambiente reservado e acolhedor), P (Perception: investigar o que o paciente já sabe ou suspeita), I (Invitation: checar o quanto e como ele deseja saber detalhes), K (Knowledge: transmitir a informação em linguagem acessível, sem jargões frios e em doses assimiláveis), E (Emotions: acolher e validar reações emocionais em silêncio respeitoso) e S (Strategy/Summary: pactuar próximos passos concretos garantindo não abandono).",
        clinicalOrPracticalIllustration: "Quando a família pede à equipe para 'esconder o câncer do avô' (conspiração do silêncio), o psicólogo acolhe o medo dos familiares, esclarece o direito à autonomia do paciente e facilita uma conversa gradual seguindo os princípios do SPIKES."
      },
      {
        term: "Cuidados Paliativos, Dor Total e Bioética da Finitude",
        shortPlain: "Cuidados paliativos promovem qualidade de vida desde o diagnóstico de doenças graves, cuidando da Dor Total e distinguindo ortotanásia de distanásia.",
        deepAnalysis: "Segundo a OMS e o legado de Cicely Saunders, Cuidados Paliativos não significam 'não há mais nada a fazer' nem se restringem aos últimos dias de vida: constituem uma abordagem ativa e multiprofissional voltada ao alívio do sofrimento e à qualidade de vida de pacientes e famílias diante de doenças ameaçadoras da continuidade da vida. O conceito de Dor Total lembra que a dor física se amplifica pela angústia psíquica, pelo isolamento social e por questões existenciais/espirituais. Na bioética hospitalar, opõe-se a ortotanásia (morte digna em seu tempo natural, com pleno controle de sintomas e conforto) à distanásia (obstinação terapêutica fútil que prolonga apenas o processo de morrer com sofrimento) e à mistanásia (morte miserável por abandono assistencial).",
        clinicalOrPracticalIllustration: "Em uma enfermaria paliativa, além da analgesia médica, o psicólogo facilita a elaboração de pendências afetivas, o reconhecimento das Diretivas Antecipadas de Vontade (DAV) e o acompanhamento do luto antecipatório da família."
      },
      {
        term: "Interconsulta Psicológica e Prontuário Multiprofissional (Res. CFP 01/2009)",
        shortPlain: "Na interconsulta, o psicólogo analisa tanto o pedido explícito quanto o latente da equipe, registrando no prontuário apenas informações estritamente pertinentes ao cuidado.",
        deepAnalysis: "A interconsulta psicológica é o dispositivo pelo qual outro profissional solicita avaliação ou intervenção psicológica para um paciente internado. Um aspecto técnico central é decodificar a diferença entre o pedido manifesto (por exemplo, 'paciente chorando muito') e o pedido latente (angústia da própria equipe diante de um caso grave ou conflito de comunicação). Quanto ao registro em prontuário compartilhado, a Resolução CFP nº 01/2009 determina rigor ético: anota-se no prontuário multiprofissional apenas o estritamente necessário para a continuidade do cuidado pela equipe (estado emocional geral, adesão, condutas de manejo), preservando conteúdos íntimos e sigilosos em registro documental reservado do serviço de psicologia.",
        clinicalOrPracticalIllustration: "No prontuário do paciente internado, registra-se 'paciente consciente, apresentando ansiedade pré-operatória, orientado quanto ao procedimento e beneficiando-se de acolhimento familiar', omitindo segredos conjugais confidenciados à beira-leito."
      },
      {
        term: "Hospitalização Infantil, UTI Neonatal e Delirium na UTI Adulto",
        shortPlain: "Cada setor hospitalar tem desafios específicos: o brincar terapêutico na pediatria, o vínculo precoce/Método Canguru na UTI Neo e o manejo do delirium na UTI adulto.",
        deepAnalysis: "A psicologia hospitalar adapta profundamente sua técnica ao ciclo vital e ao setor de internação. Na UTI adulto, o ambiente hiperestimulado (ruídos, luz contínua, perda do ritmo dia-noite e procedimentos invasivos) favorece o delirium (estado confusional agudo flutuante, distinto de demência ou depressão) e a Síndrome Pós-UTI (PICS), exigindo reorientação temporal, comunicação alternativa para pacientes intubados e acolhimento familiar. Na Pediatria, a hospitalização interrompe rotinas e evoca fantasias punitivas; o preparo pré-cirúrgico com brinquedo terapêutico e a garantia de acompanhante (ECA) reduzem drasticamente o trauma. Já na UTI Neonatal, o foco recai no luto pelo bebê imaginário, no estímulo ao contato pele a pele (Método Canguru) e no suporte frente ao luto perinatal.",
        clinicalOrPracticalIllustration: "Antes de uma cirurgia pediátrica, permitir que uma criança de 5 anos manipule uma máscara anestésica de brinquedo em um boneco transforma o desconhecido assustador em experiência compreensível e segura."
      }
    ],
    methodology: {
      settingAndStance: "A atuação combina busca ativa (rondas em enfermarias e UTIs) e atendimento por interconsulta, em sessões breves e focais ajustadas às condições clínicas do paciente. O psicólogo integra reuniões multidisciplinares, visitas à beira-leito e conferências familiares.",
      coreTechniques: [
        { name: "Atendimento Psicológico Focal à Beira-Leito", howItWorks: "Escuta breve voltada à elaboração do impacto do adoecimento, fortalecimento de recursos de coping e manejo de ansiedade aguda." },
        { name: "Conferência Familiar e Mediação (SPIKES)", howItWorks: "Encontro planejado entre equipe e familiares para alinhar informações clínicas, acolher luto antecipatório e apoiar decisões compartilhadas." },
        { name: "Brinquedo Terapêutico e Preparo Pré-Cirúrgico", howItWorks: "Uso de materiais lúdicos e explicações adaptadas à idade para reduzir medo, dor percebida e estresse pós-operatório." },
        { name: "Grupos de Apoio e Grupos Balint para Equipes", howItWorks: "Espaços coletivos para pacientes/cuidadores ou para profissionais de saúde elaborarem fadiga por compaixão e burnout hospitalar." }
      ],
      ethicalBoundaries: "O psicólogo hospitalar resguarda o sigilo no prontuário compartilhado (Resolução CFP nº 01/2009), jamais assume o papel de 'convencer' o paciente a aceitar procedimentos contra sua autonomia esclarecida e evita atuar como juiz punitivo em avaliações pré-operatórias (bariátrica ou transplantes), trabalhando sempre em prol da saúde integral."
    },
    branches: [
      { name: "Fundamentos & Setting Hospitalar", desc: "História no Brasil (Neder/Romano), tríade paciente-família-equipe, enquadre à beira-leito e prontuário.", levelId: "hos-teoria-fundamentos" },
      { name: "Coping, Psico-oncologia & Diagnóstico Situacional", desc: "Lazarus & Folkman, 4 eixos de Simonetti, adesão terapêutica e psiconeuroimunologia.", levelId: "hos-teoria-modelos" },
      { name: "Comunicação de Más Notícias & Interconsulta", desc: "Protocolo SPIKES, pedido manifesto vs. latente na interconsulta e vínculo breve.", levelId: "hos-teoria-comunicacao" },
      { name: "Cuidados Paliativos, Bioética & Dor Total", desc: "Cicely Saunders, Dor Total, ortotanásia vs. distanásia, DAV e luto antecipatório.", levelId: "hos-teoria-paliativos" }
    ],
    everydayExample: {
      title: "Na prática: acolhimento na sala de espera da UTI",
      scenario: "Após um acidente grave, um paciente é intubado na UTI. Seus familiares estão em pânico na sala de espera, sem entender os tubos e monitores, e discutem rispidamente com a equipe.",
      breakdown: [
        "Leitura da Tríade: a hostilidade familiar expressa impotência e medo agudo de perda, não 'má vontade' contra a equipe.",
        "Intervenção com a Família: o psicólogo acolhe o impacto emocional, traduz o ambiente da UTI antes da visita e prepara o encontro à beira-leito.",
        "Intervenção com o Paciente: mesmo sedado ou acordando da intubação, orienta-se a equipe e família a falar em tom calmo, situando tempo e presença afetiva.",
        "Mediação com a Equipe: reduz-se o desgaste relacional, favorecendo comunicação clara e humanizada."
      ]
    },
    clinicalView: {
      title: "Frentes Clínicas no Cotidiano Hospitalar",
      items: [
        { label: "Psico-oncologia e Dor Crônica", text: "Acompanha o choque diagnóstico, alterações de imagem corporal na quimioterapia/cirurgias, medo de recidiva e manejo biopsicossocial da dor crônica." },
        { label: "Urgência, Emergência e Suicídio no Pronto-Socorro", text: "Oferece acolhimento imediato em tentativas de suicídio, traumas agudos e comunicação de óbito súbito, articulando continuidade do cuidado na RAPS/CAPS." },
        { label: "Saúde da Equipe, Transplantes e Bariátrica", text: "Previne fadiga por compaixão nos profissionais e conduz avaliações psicológicas educativas e de suporte em cirurgias complexas e doação de órgãos." }
      ]
    },
    myths: [
      { myth: "Psicologia Hospitalar é simplesmente fazer psicoterapia tradicional dentro de um quarto de hospital.", reality: "O tempo de internação, a condição clínica e a tríade institucional exigem foco situacional, intervenções breves, mediação com equipe/família e manejo específico de crises." },
      { myth: "Encaminhar um paciente para Cuidados Paliativos significa desistir dele.", reality: "Pelo contrário: Cuidados Paliativos intensificam o cuidado ativo, controlando dor e sintomas emocionais/espirituais para garantir máxima dignidade e qualidade de vida." },
      { myth: "Tudo o que o paciente conta ao psicólogo precisa ser escrito integralmente no prontuário médico.", reality: "A Resolução CFP nº 01/2009 determina registrar no prontuário multiprofissional apenas informações estritamente necessárias ao cuidado conjunto, protegendo a intimidade do usuário." }
    ],
    critiquesAndDebates: "Os debates contemporâneos na Psicologia Hospitalar destacam a tensão entre o modelo biomédico hegemônico (focado em alta rápida, protocolos técnicos e produtividade) e a necessidade de tempo para a escuta subjetiva; discutem também a precarização das equipes hospitalares pós-pandemia, o subdimensionamento de psicólogos em UTIs e o fortalecimento das diretivas antecipadas de vontade na cultura médica brasileira.",
    studyQuestions: [
      "Quais são as principais diferenças entre o enquadre clínico de consultório e o setting da Psicologia Hospitalar?",
      "Como os seis passos do protocolo SPIKES previnem a iatrogenia comunicacional diante de um diagnóstico grave?",
      "De que maneira o conceito de Dor Total (Cicely Saunders) amplia a atuação da equipe nos Cuidados Paliativos?"
    ],
    references: {
      books: [
        "Angerami-Camon, V. A. (Org.). (2010). Psicologia hospitalar: Teoria e prática (2ª ed.). Cengage Learning.",
        "Kovács, M. J. (1992). Morte e desenvolvimento humano. Casa do Psicólogo.",
        "Kübler-Ross, E. (2017). Sobre a morte e o morrer (10ª ed., P. Menezes, Trad.). Martins Fontes. (Obra original publicada em 1969)",
        "Romano, B. W. (1999). Princípios para a prática da psicologia clínica em hospitais. Casa do Psicólogo.",
        "Simonetti, A. (2018). Manual de psicologia hospitalar: O mapa da doença (8ª ed.). Casa do Psicólogo."
      ],
      articles: [
        "Baile, W. F., Buckman, R., Lenzi, R., Glober, G., Beale, E. A., & Kudelka, A. P. (2000). SPIKES — A six-step protocol for delivering bad news: Application to the patient with cancer. The Oncologist, 5(4), 302–311.",
        "Folkman, S., & Lazarus, R. S. (1985). If it changes it must be a process: Study of emotion and coping during three stages of a college examination. Journal of Personality and Social Psychology, 48(1), 150–170.",
        "Conselho Federal de Psicologia. (2009). Resolução CFP nº 01/2009: Dispõe sobre a obrigatoriedade do registro documental decorrente da prestação de serviços psicológicos. CFP.",
        "Conselho Federal de Psicologia. (2019). Referências técnicas para atuação de psicólogas(os) nos serviços hospitalares do SUS (CREPOP). CFP."
      ]
    }
  });

  API.registerArea({
    id: "saude_etica",
    tagline: "Conhecer a história da Psicologia, sustentar a ética profissional e defender o cuidado público em liberdade formam a espinha dorsal da profissão.",
    summary: "Esta área integra quatro pilares obrigatórios da formação em Psicologia no Brasil e no Ocidente: a História e Epistemologia da Psicologia (de Wundt à regulamentação brasileira pela Lei nº 4.119/1962), o Código de Ética Profissional e a Bioética (sigilo, laicidade, direitos humanos e TDICs), a Psicologia da Saúde na Atenção Primária (UBS/ESF e modelo biopsicossocial) e a Saúde Mental Pública no SUS (Reforma Psiquiátrica, RAPS, CAPS, emergências e prevenção ao suicídio).",
    epistemology: {
      origin: "A emancipação da Psicologia como ciência autônoma é tradicionalmente situada em 1879, quando Wilhelm Wundt fundou o primeiro laboratório de Psicologia Experimental em Leipzig, na Alemanha, seguido pelo Funcionalismo de William James nos Estados Unidos e pela multiplicação das grandes matrizes do século XX (Psicanálise, Gestalt, Behaviorismo, Humanismo e Revolução Cognitiva). No Brasil, após décadas de presença em escolas normais, faculdades de medicina e no ISOP de Mira y López, a profissão foi oficialmente regulamentada em 27 de agosto de 1962 pela Lei nº 4.119.",
      historicalContext: "A partir das décadas de 1970 e 1980 — impulsionada pela redemocratização, pela criação do SUS na Constituição de 1988 e pela Reforma Psiquiátrica inspirada em Franco Basaglia e no trabalho pioneiro de Nise da Silveira —, a Psicologia brasileira passou por uma virada histórica em direção ao compromisso social. O Código de Ética de 2005 (Resolução CFP nº 10/2005) consolidou os direitos humanos, a laicidade e a responsabilidade social como eixos normativos permanentes.",
      objectAndPurpose: "Seu propósito é formar profissionais conscientes das raízes históricas e epistemológicas de seus saberes, capazes de deliberar diante de dilemas éticos reais e preparados para atuar nas políticas públicas de saúde (Atenção Primária, RAPS/CAPS, emergências e prevenção ao suicídio) superando tanto o reducionismo biomédico quanto práticas asilares excludentes."
    },
    authors: [
      {
        name: "Wilhelm Wundt & William James",
        period: "1832–1920 / 1842–1910",
        landmarkWorks: "Princípios de Psicologia Fisiológica (1874); Princípios de Psicologia (1890)",
        contribution: "Lançaram as bases institucionais e teóricas da Psicologia científica moderna: Wundt estabeleceu o método experimental em laboratório e a psicologia cultural (Völkerpsychologie), enquanto James fundou a tradição funcionalista voltada à utilidade adaptativa da consciência."
      },
      {
        name: "George L. Engel",
        period: "1913–1999",
        landmarkWorks: "The Need for a New Medical Model: A Challenge for Biomedicine (Science, 1977)",
        contribution: "Formulou o Modelo Biopsicossocial, demonstrando cientificamente que saúde e adoecimento resultam da interação dinâmica entre processos biológicos, psicológicos e determinantes socioculturais — marco fundador da Psicologia da Saúde."
      },
      {
        name: "Nise da Silveira",
        period: "1905–1999",
        landmarkWorks: "Imagens do Inconsciente (1981); O Mundo das Imagens (1992)",
        contribution: "Revolucionou o cuidado em saúde mental no Brasil ao recusar métodos violentos (como lobotomia e eletrochoque indiscriminado) no Engenho de Dentro, criando ateliês de expressão artística, a Casa das Palmeiras e o afeto catalisador com animais."
      },
      {
        name: "Franco Basaglia & Paulo Amarante",
        period: "1924–1980 / Contemporâneo",
        landmarkWorks: "A Instituição Negada (1968); Saúde Mental e Atenção Psicossocial (2007)",
        contribution: "Basaglia liderou a desinstitucionalização psiquiátrica italiana que inspirou a Luta Antimanicomial; Amarante sistematizou teoricamente a Reforma Psiquiátrica Brasileira, a clínica ampliada e a construção de cidadania em liberdade."
      },
      {
        name: "Barbara Starfield & Volnei Garrafa",
        period: "1932–2011 / Contemporâneo",
        landmarkWorks: "Atenção Primária (2002); Bioética de Intervenção",
        contribution: "Starfield definiu os atributos essenciais da Atenção Primária à Saúde (acesso de primeiro contato, longitudinalidade, integralidade e coordenação do cuidado), enquanto Garrafa desenvolveu a Bioética de Intervenção voltada às desigualdades latino-americanas."
      }
    ],
    deepConcepts: [
      {
        term: "Modelo Biopsicossocial e Atenção Primária à Saúde (UBS/ESF)",
        shortPlain: "Integra fatores biológicos, psíquicos e sociais no território vivo da UBS/ESF, priorizando vínculo longitudinal, promoção de saúde e prevenção.",
        deepAnalysis: "Ao publicar seu clássico artigo na revista Science (1977), George Engel demonstrou que o modelo biomédico tradicional — dualista e reducionista — falhava em explicar por que pessoas com lesões biológicas idênticas apresentam trajetórias clínicas tão diferentes. Na Atenção Primária à Saúde (APS) do SUS, estruturada pela Estratégia Saúde da Família (ESF) e equipes multiprofissionais (eMulti), o psicólogo atua no território antes do agravamento dos quadros: conduz grupos educativos e terapêuticos, apoia a adesão em doenças crônicas (hipertensão, diabetes), realiza matriciamento com médicos e enfermeiros e constrói Projetos Terapêuticos Singulares (PTS) sem reproduzir filas infindáveis de consultório isolado.",
        clinicalOrPracticalIllustration: "Em uma UBS, o psicólogo organiza um grupo operativo com pessoas com diabetes e hipertensão que abandonavam o tratamento, trabalhando barreiras emocionais, rotina familiar e autonomia em conjunto com a equipe da ESF."
      },
      {
        term: "Código de Ética (CFP nº 10/2005): Sigilo, Laicidade e TDICs",
        shortPlain: "Estabelece direitos humanos, sigilo profissional (com quebra excepcional pelo menor prejuízo), laicidade científica e responsabilidade no atendimento online.",
        deepAnalysis: "O Código de Ética Profissional do Psicólogo (CEPP) é pautado na Declaração Universal dos Direitos Humanos e orienta toda a conduta técnica. O sigilo profissional (Arts. 9º e 10º) protege a confiança indispensável à relação psicológica; sua quebra nunca é automática nem arbitrária, sendo facultada somente em situações extremas de conflito com princípios fundamentais (como risco iminente à vida ou violação grave contra criança/incapaz), guiada pelo critério do menor prejuízo e restrita ao estritamente necessário. A laicidade proíbe induzir convicções religiosas ou misturar práticas esotéricas à psicologia, enquanto a Resolução CFP nº 09/2024 regulamenta o atendimento online mediado por TDICs com exigências rigorosas de sigilo digital, avaliação de crises e ética publicitária.",
        clinicalOrPracticalIllustration: "Diante de um paciente adulto com plano suicida iminente e acesso a meios letais, o psicólogo dialoga com ele sobre a necessidade de acionar um familiar de referência ou serviço de urgência, aplicando eticamente o princípio do menor prejuízo."
      },
      {
        term: "Reforma Psiquiátrica, Lei nº 10.216/2001 e RAPS/CAPS",
        shortPlain: "Substitui o isolamento manicomial pelo cuidado territorial em liberdade na Rede de Atenção Psicossocial, articulando CAPS, UBS, leitos gerais e Redução de Danos.",
        deepAnalysis: "A Lei nº 10.216/2001 consolidou juridicamente a Reforma Psiquiátrica Brasileira, assegurando direitos às pessoas com transtornos mentais e redirecionando o modelo assistencial para serviços comunitários abertos. A Rede de Atenção Psicossocial (RAPS) organiza esse cuidado de forma articulada entre Atenção Básica (UBS/Consultório na Rua), Atenção Psicossocial Especializada (CAPS I, II, III, CAPSi e CAPSad), urgência/emergência (SAMU/UPA), atenção hospitalar em leitos de hospital geral e estratégias de desinstitucionalização (Serviços Residenciais Terapêuticos). No cuidado a pessoas em uso problemático de álcool e outras drogas, a política de Redução de Danos acolhe o usuário sem exigir abstinência prévia como barreira de acesso.",
        clinicalOrPracticalIllustration: "Durante uma crise psicótica aguda, em vez de internação prolongada em hospital asilar distante, o paciente recebe acolhimento diário e noturno em um CAPS III com oficinas, suporte familiar e retorno gradual à vida comunitária."
      },
      {
        term: "Matriciamento e Projeto Terapêutico Singular (PTS)",
        shortPlain: "Matriciamento é a corresponsabilização pedagógica e assistencial entre equipes; PTS é o plano de cuidado construído junto com o usuário e sua rede.",
        deepAnalysis: "Para superar a lógica burocrática do 'encaminhamento que desresponsabiliza' (empurrar casos complexos de um serviço para outro sem diálogo), a saúde coletiva brasileira desenvolveu o Apoio Matricial (matriciamento), formulado por Gastão Wagner de Sousa Campos. Nele, equipes especializadas (como CAPS ou eMulti) oferecem retaguarda assistencial e suporte técnico-pedagógico às equipes da Atenção Básica por meio de discussões conjuntas de casos e atendimentos compartilhados. Esse trabalho materializa-se no Projeto Terapêutico Singular (PTS), construído em quatro momentos — diagnóstico ampliado, definição de metas, divisão de responsabilidades e reavaliação — sempre com a participação ativa do próprio sujeito.",
        clinicalOrPracticalIllustration: "Psicólogo do CAPS e médico da ESF realizam uma consulta conjunta com um usuário com depressão grave e isolamento social, pactuando com ele metas viáveis de acompanhamento no bairro."
      },
      {
        term: "Psicologia em Emergências, Desastres e Primeiros Cuidados Psicológicos (PCP)",
        shortPlain: "Atua em todas as fases da gestão de desastres (prevenção à reconstrução) usando PCP (Olhar, Escutar, Conectar) em vez de intervenções invasivas.",
        deepAnalysis: "A Psicologia das Emergências e Desastres rompe com a ideia de que o psicólogo só atua após a tragédia: ela participa da prevenção, preparação comunitária, resposta imediata e reconstrução psicossocial frente a enchentes, rompimentos de barragens, incêndios e crises coletivas. Na fase aguda, a Organização Mundial da Saúde recomenda os Primeiros Cuidados Psicológicos (PCP), estruturados em três ações — Olhar (avaliar segurança e necessidades básicas urgentes), Escutar (acolher sem pressionar a pessoa a relatar detalhes traumáticos) e Conectar (restaurar contato com familiares, direitos e serviços). Evidências científicas contraindicam o antigo 'debriefing psicológico' obrigatório logo após o evento, pois forçar a revivência emocional precoce pode agravar sintomas de TEPT.",
        clinicalOrPracticalIllustration: "Em um abrigo após enchente, o psicólogo garante primeiro acesso a água, abrigo seguro e localização de familiares, oferecendo escuta calma e espaços lúdicos para crianças sem forçar relatos dolorosos."
      },
      {
        term: "Prevenção ao Suicídio, Plano de Segurança e Posvenção",
        shortPlain: "Perguntar diretamente com empatia não induz ao suicídio; o manejo combina avaliação de risco, Plano de Segurança, articulação em rede e cuidado aos enlutados (posvenção).",
        deepAnalysis: "O comportamento suicida é um fenômeno complexo e multifatorial de saúde pública — nunca reduzível a uma causa única. Evidências clínicas demonstram de forma consistente que perguntar de modo aberto, direto e sem julgamento sobre pensamentos de morte não 'coloca a ideia na cabeça' da pessoa; pelo contrário, reduz a solidão e abre espaço para proteção. O manejo baseado em evidências inclui a avaliação de fatores de risco e proteção, a restrição colaborativa de meios letais e a construção do Plano de Segurança de Stanley & Brown (identificar sinais de alerta, estratégias internas, contatos de apoio, profissionais/CAPS/SAMU 192/CVV 188 e ambiente seguro). A Posvenção refere-se ao cuidado ético e especializado destinado a familiares, amigos e comunidades enlutados após um suicídio.",
        clinicalOrPracticalIllustration: "Quando um adolescente expressa desesperança e desejo de sumir, o psicólogo acolhe sem moralismo, avalia gravidade e intenção, constrói com ele um Plano de Segurança por escrito e aciona a rede familiar e de saúde de maneira transparente."
      }
    ],
    methodology: {
      settingAndStance: "Combina rigor histórico-epistemológico, deliberação bioética constante e atuação territorial intersetorial. No SUS e nas emergências, a clínica ampliada desloca o foco exclusivo da doença para o sujeito inserido em sua comunidade, cultura e determinantes sociais.",
      coreTechniques: [
        { name: "Projeto Terapêutico Singular (PTS) e Matriciamento", howItWorks: "Planejamento corresponsável entre usuário, família e rede SUS/SUAS para integralidade do cuidado." },
        { name: "Primeiros Cuidados Psicológicos (PCP / OMS)", howItWorks: "Protocolo de suporte humano imediato em crises e desastres baseado em Olhar, Escutar e Conectar." },
        { name: "Plano de Segurança (Stanley & Brown)", howItWorks: "Ferramenta colaborativa escrita com etapas graduais de proteção para momentos de crise suicida aguda." },
        { name: "Deliberação Ética Profissional", howItWorks: "Análise fundamentada no CEPP (CFP 10/2005), resoluções vigentes e consulta às Comissões de Orientação e Ética dos CRPs." }
      ],
      ethicalBoundaries: "A prática psicológica no Brasil é laica, gratuita de discriminação (Resoluções CFP nº 01/1999, 18/2002, 01/2018 e 08/2022), comprometida com métodos cientificamente fundamentados e proibida de realizar publicidade sensacionalista ou promessas de cura garantida."
    },
    branches: [
      { name: "História & Epistemologia da Psicologia", desc: "De Wundt e James às grandes matrizes científicas contemporâneas.", levelId: "sae-teoria-historia" },
      { name: "Psicologia no Brasil: Lei 4.119 & CFP", desc: "Origens brasileiras, regulamentação em 1962, Sistema Conselhos e DCNs.", levelId: "sae-teoria-escolas-br" },
      { name: "Código de Ética (CFP) & Sigilo", desc: "Princípios fundamentais, vedações, sigilo e critério ético do menor prejuízo.", levelId: "sae-teoria-etica" },
      { name: "Bioética, Laicidade & TDICs (CFP 09/2024)", desc: "Principialismo, bioética latino-americana, laicidade e atendimento online.", levelId: "sae-teoria-bioetica-dh" }
    ],
    everydayExample: {
      title: "Na prática: rede viva no SUS versus isolamento",
      scenario: "Um homem em sofrimento psíquico grave e uso prejudicial de álcool interrompe o acompanhamento porque ouviu que só poderia ser atendido se parasse de beber imediatamente.",
      breakdown: [
        "Princípio da Redução de Danos: o acolhimento no CAPSad não exige abstinência prévia como condição para receber cuidado.",
        "Clínica Ampliada e PTS: a equipe escuta sua história, saúde física, moradia e vínculos afetivos para construir metas realistas com ele.",
        "Matriciamento com a UBS: o acompanhamento clínico geral na Atenção Primária caminha junto com o suporte psicossocial.",
        "Ética e Direitos Humanos: preserva-se a autonomia e a cidadania no território, evitando exclusão manicomial."
      ]
    },
    clinicalView: {
      title: "Frentes Públicas e Éticas da Profissão",
      items: [
        { label: "Atenção Primária (UBS/ESF/eMulti)", text: "Promoção de saúde, grupos territoriais, manejo de doenças crônicas e coordenação do cuidado perto de onde as pessoas vivem." },
        { label: "RAPS, CAPS e Luta Antimanicomial", text: "Cuidado em liberdade, oficinas de geração de renda e arte, atendimento à crise e fortalecimento de vínculos familiares." },
        { label: "Emergências, Desastres e Prevenção ao Suicídio", text: "Gestão de riscos comunitários, Primeiros Cuidados Psicológicos, manejo ético de crises suicidas e posvenção." }
      ]
    },
    myths: [
      { myth: "Perguntar diretamente se alguém pensa em suicídio incentiva a pessoa a cometer o ato.", reality: "Pesquisas internacionais provam o oposto: a pergunta direta, empática e sem julgamento alivia a angústia e permite ativar proteção e cuidado." },
      { myth: "O sigilo psicológico é absoluto e nunca pode ser rompido em nenhuma hipótese.", reality: "O Artigo 10º do Código de Ética permite a quebra excepcional baseada no princípio do menor prejuízo (como risco iminente à vida), restringindo a informação ao mínimo indispensável." },
      { myth: "A Reforma Psiquiátrica fechou todos os atendimentos para crises graves deixando pessoas sem assistência.", reality: "A Lei nº 10.216/2001 substitui o manicômio isolado por uma rede articulada (CAPS III 24h, leitos psiquiátricos em hospitais gerais, SAMU e UBS) que trata a crise preservando direitos e vínculos." }
    ],
    critiquesAndDebates: "Os debates atuais giram em torno do subfinanciamento histórico da RAPS, do avanço de comunidades terapêuticas de caráter asilar ou religioso em desacordo com a laicidade e a Lei nº 10.216/2001, da proliferação de pseudociências e promessas fáceis em redes sociais e da necessidade de preparação contínua dos psicólogos frente às emergências climáticas e crises sociais contemporâneas.",
    studyQuestions: [
      "Como o Modelo Biopsicossocial (Engel, 1977) transforma o trabalho do psicólogo na Atenção Primária do SUS?",
      "Em quais condições éticas e sob qual critério o Código de Ética (CFP nº 10/2005) admite a quebra do sigilo profissional?",
      "Por que os Primeiros Cuidados Psicológicos (OMS) substituíram o antigo debriefing psicológico obrigatório em situações de desastre?"
    ],
    references: {
      books: [
        "Amarante, P. (2007). Saúde mental e atenção psicossocial. Editora Fiocruz.",
        "Campos, G. W. S. (2003). Saúde paidéia. Hucitec.",
        "Schultz, D. P., & Schultz, S. E. (2019). História da psicologia moderna (11ª ed.). Cengage Learning.",
        "Silveira, N. (1981). Imagens do inconsciente. Alhambra.",
        "Starfield, B. (2002). Atenção primária: Equilíbrio entre necessidades de saúde, serviços e tecnologia. UNESCO / Ministério da Saúde."
      ],
      articles: [
        "Engel, G. L. (1977). The need for a new medical model: A challenge for biomedicine. Science, 196(4286), 129–136.",
        "Stanley, B., & Brown, G. K. (2012). Safety planning intervention: A brief intervention to mitigate suicide risk. Cognitive and Behavioral Practice, 19(2), 256–264.",
        "Conselho Federal de Psicologia. (2005). Resolução CFP nº 10/2005: Aprova o Código de Ética Profissional do Psicólogo. CFP.",
        "Conselho Federal de Psicologia. (2024). Resolução CFP nº 09/2024: Regulamenta o exercício profissional da Psicologia mediado por Tecnologias Digitais da Informação e da Comunicação (TDICs). CFP."
      ]
    }
  });
})();
