(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.questionsByLevel = window.PsicoQuest.questionsByLevel || {};
  const q = window.PsicoQuest.questionsByLevel;
  function add(levelId, items) {
    q[levelId] = (q[levelId] || []).concat(items);
  }

  // =========================================================================
  // 1. FUNDAMENTOS, ÉTICA & PERÍCIA VS. ASSISTÊNCIA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-teoria-fundamentos", [
    {
      id: "jur-teoria-fundamentos-e01",
      difficulty: "facil",
      question: "No âmbito do Código de Processo Civil (CPC/2015), como o psicólogo nomeado pelo juiz para realizar uma avaliação psicológica em um processo é juridicamente enquadrado?",
      options: [
        "Como auxiliar da justiça submetido aos deveres de imparcialidade e rigor técnico.",
        "Como representante processual da parte autora incumbido de reforçar a petição inicial.",
        "Como testemunha ocular dos fatos litigiosos convocada para confirmar versões das partes.",
        "Como magistrado substituto com poder formal para homologar acordos sem assinatura judicial."
      ],
      correctIndex: 0,
      explanation: "Nos termos dos arts. 149 e 156 do CPC/2015, o perito judicial atua como auxiliar da justiça nomeado pelo magistrado quando a prova do fato depender de conhecimento técnico ou científico especializado. Essa função exige imparcialidade processual, autonomia metodológica e observância estrita ao Código de Ética Profissional do Psicólogo e à Resolução CFP nº 08/2010."
    },
    {
      id: "jur-teoria-fundamentos-e02",
      difficulty: "facil",
      question: "Qual expressão descreve adequadamente a relação epistemológica desejada entre a Psicologia Jurídica e o Direito na literatura crítica brasileira contemporânea?",
      options: [
        "Subordinação metodológica da Psicologia às teses punitivas do processo judicial.",
        "Interlocução interdisciplinar autônoma, preservando objetos, métodos e ética próprios.",
        "Fusão institucional plena na qual psicólogos exercem funções privativas da magistratura.",
        "Isolamento absoluto no qual o psicólogo recusa qualquer diálogo com normas jurídicas."
      ],
      correctIndex: 1,
      explanation: "Autores como Leila Torraca de Brito e Sidney Shine enfatizam que a Psicologia Jurídica não é uma disciplina auxiliar subordinada ao Direito, mas um campo de interlocução interdisciplinar. Essa interface preserva a autonomia teórico-metodológica e os compromissos éticos da Psicologia sem confundir o papel técnico do psicólogo com o papel decisório do juiz."
    },
    {
      id: "jur-teoria-fundamentos-e03",
      difficulty: "facil",
      question: "De acordo com o CPC/2015 (art. 466) e a Resolução CFP nº 08/2010, qual afirmação distingue corretamente o regime de impedimento e suspeição do perito judicial frente ao assistente técnico?",
      options: [
        "Apenas o assistente técnico está sujeito às regras processuais de impedimento judicial.",
        "Nem o perito nem o assistente técnico precisam observar normas éticas do CFP no processo.",
        "O perito sujeita-se a impedimento e suspeição; o assistente é de confiança da parte, sob ética do CFP.",
        "O assistente técnico pode ser simultaneamente o psicoterapeuta atual do sujeito avaliado."
      ],
      correctIndex: 2,
      explanation: "Conforme o art. 466, § 1º do CPC/2015, os assistentes técnicos são de confiança da parte e não estão sujeitos a impedimento ou suspeição processual como o perito do juízo. Contudo, a Resolução CFP nº 08/2010 (art. 10) estende a ambos a vedação ética de atuar quando houver vínculo psicoterapêutico ou relação que comprometa a qualidade técnica e a lisura profissional."
    },
    {
      id: "jur-teoria-fundamentos-e04",
      difficulty: "facil",
      question: "Uma psicóloga que acompanhou um adolescente em psicoterapia clínica por dois anos recebe proposta da mãe para atuar como assistente técnica no processo judicial do jovem. Segundo a Resolução CFP nº 08/2010, qual deve ser sua conduta?",
      options: [
        "Aceitar o convite mediante contrato escrito, pois o assistente técnico é profissional de confiança.",
        "Aceitar apenas se o juiz da vara emitir despacho autorizando acumular clínica e assistência.",
        "Suspender a psicoterapia por quinze dias, emitir o parecer forense e retomar as sessões depois.",
        "Recusar a função de assistente técnica, pois é vedado atuar nesse papel com ex-paciente clínico."
      ],
      correctIndex: 3,
      explanation: "O art. 10 da Resolução CFP nº 08/2010 veda expressamente ao psicólogo atuar como perito ou assistente técnico de pessoa atendida em psicoterapia (ou que mantenha vínculos capazes de afetar o trabalho), evitando confusão de papéis e quebra da confiança terapêutica. Quando estritamente pertinente e dentro do sigilo, o clínico pode apenas emitir documento sobre sua própria intervenção clínica (como declaração ou relatório), nunca assumir o encargo pericial ou de assistente técnico."
    },
    {
      id: "jur-teoria-fundamentos-e05",
      difficulty: "facil",
      question: "Segundo o Código de Ética Profissional do Psicólogo (art. 2º), como o profissional de Psicologia Jurídica deve reagir diante de uma solicitação judicial ou de advogado para induzir confissões ou conduzir procedimentos degradantes?",
      options: [
        "Recusar eticamente a demanda, fundamentando tecnicamente os limites da ciência e da profissão.",
        "Cumprir integralmente a ordem por tratar-se de requerimento formal oriundo de processo judicial.",
        "Executar o pedido de forma reservada, omitindo o procedimento no documento juntado aos autos.",
        "Transferir a execução da prática degradante a um estagiário supervisionado para isentar-se."
      ],
      correctIndex: 0,
      explanation: "O art. 2º do Código de Ética Profissional do Psicólogo proíbe categoricamente praticar ou ser conivente com quaisquer atos que caracterizem negligência, discriminação, exploração, violência, crueldade ou opressão. A autonomia profissional na Psicologia Jurídica implica o dever ético de recusar demandas ilícitas ou antiéticas mediante justificativa técnica fundamentada."
    },
    {
      id: "jur-teoria-fundamentos-e06",
      difficulty: "facil",
      question: "Na distinção conceitual das áreas de atuação no sistema de justiça, qual afirmação melhor caracteriza a amplitude da 'Psicologia Jurídica' em relação à 'Psicologia Forense'?",
      options: [
        "A Psicologia Forense abarca políticas públicas do SUAS e a Jurídica restringe-se a laudos penais.",
        "A Psicologia Jurídica é mais ampla, englobando perícias, mediação, direitos humanos e políticas.",
        "Ambas restringem-se exclusivamente à aplicação de testes de inteligência em delegacias criminais.",
        "A Psicologia Jurídica refere-se apenas ao estudo teórico da filosofia do direito sem prática."
      ],
      correctIndex: 1,
      explanation: "Na tradição latino-americana e nas referências do CFP/CREPOP, a Psicologia Jurídica configura o campo mais abrangente — envolvendo avaliação pericial, mediação, escuta protegida, execução penal, medidas socioeducativas e direitos humanos. Já a expressão Psicologia Forense costuma designar mais especificamente a produção de avaliações e subsídios técnicos diretamente voltados aos tribunais ('fórum')."
    },
    {
      id: "jur-teoria-fundamentos-e07",
      difficulty: "facil",
      question: "Ao atuar em um processo judicial, a qual princípio fundamental do Código de Ética o psicólogo deve subordinar a seleção das informações que constarão no documento enviado ao juízo?",
      options: [
        "Princípio da publicidade irrestrita, expondo toda a história íntima do avaliado nos autos.",
        "Princípio da conveniência das partes, omitindo fatos técnicos desfavoráveis ao contratante.",
        "Princípio do menor prejuízo e pertinência, registrando apenas o necessário à demanda judicial.",
        "Princípio da oralidade informal, evitando deixar registros escritos sobre os métodos utilizados."
      ],
      correctIndex: 2,
      explanation: "O Código de Ética Profissional do Psicólogo (arts. 9º e 10) e a Resolução CFP nº 06/2019 estabelecem que o documento técnico destinado ao Judiciário deve conter exclusivamente informações pertinentes e necessárias para subsidiar a demanda, evitando exposições desnecessárias da intimidade dos envolvidos segundo o princípio do menor prejuízo."
    },
    {
      id: "jur-teoria-fundamentos-e08",
      difficulty: "facil",
      question: "Qual é o objetivo das Referências Técnicas publicadas pelo CREPOP (Centro de Referência Técnica em Psicologia e Políticas Públicas) do Sistema Conselhos de Psicologia para o campo jurídico?",
      options: [
        "Substituir a legislação processual brasileira por protocolos clínicos fechados de atendimento.",
        "Definir tabelas fixas obrigatórias de honorários para psicólogos que atuam em fóruns estaduais.",
        "Classificar escolas teóricas da Psicologia como proibidas em varas cíveis e de família.",
        "Oferecer diretrizes ético-políticas e metodológicas qualificando a prática em interface à justiça."
      ],
      correctIndex: 3,
      explanation: "O CREPOP/CFP produz Referências Técnicas construídas democraticamente com a categoria (como as de Varas de Família, Sistema Prisional, Medidas Socioeducativas e Políticas para Mulheres), oferecendo parâmetros éticos, críticos e metodológicos alinhados aos Direitos Humanos para orientar a atuação profissional."
    },
    {
      id: "jur-teoria-fundamentos-e09",
      difficulty: "facil",
      question: "No início de uma perícia psicológica judicial, o periciando pergunta ao psicólogo se tudo o que disser ficará em segredo absoluto como em uma sessão de psicoterapia. Qual esclarecimento é eticamente obrigatório?",
      options: [
        "Explicar que há sigilo profissional, mas informações pertinentes à demanda constarão no laudo.",
        "Garantir sigilo absoluto sobre qualquer conteúdo para estimular relatos mais espontâneos.",
        "Afirmar que não existe nenhum tipo de sigilo ético no contexto de processos judiciais.",
        "Evitar responder à pergunta para não contaminar a neutralidade técnica da entrevista."
      ],
      correctIndex: 0,
      explanation: "A clareza do enquadre pericial é exigência ética fundamental (Sônia Rovinski; Res. CFP nº 08/2010): o periciando tem o direito de saber quem solicitou a avaliação, qual é sua finalidade e que os achados pertinentes à questão judicial serão compartilhados com o juízo e as partes no processo, preservando-se o sigilo sobre conteúdos íntimos irrelevantes."
    },
    {
      id: "jur-teoria-fundamentos-e10",
      difficulty: "medio",
      question: "Conforme o art. 473 do CPC/2015, qual requisito metodológico o perito psicólogo precisa explicitar no laudo pericial para assegurar transparência científica ao contraditório técnico?",
      options: [
        "Anexar a transcrição literal de todas as gravações de entrevistas e folhas de testes aplicadas.",
        "Indicar o método utilizado, demonstrando ser predominantemente aceito pelos especialistas da área.",
        "Emitir parecer conclusivo jurídico indicando qual artigo de lei o magistrado deve aplicar.",
        "Limitar-se a apresentar o resultado final sem revelar entrevistas ou referenciais teóricos."
      ],
      correctIndex: 1,
      explanation: "O art. 473, inciso III do CPC/2015 exige que o laudo pericial indique o método utilizado, esclarecendo-o e demonstrando ser predominantemente aceito pelos especialistas da área do conhecimento da qual se originou. Na Psicologia, isso dialoga diretamente com a Resolução CFP nº 06/2019 e a fundamentação técnico-científica rigorosa."
    },
    {
      id: "jur-teoria-fundamentos-e11",
      difficulty: "medio",
      question: "Sobre a relação profissional entre o psicólogo perito e o psicólogo assistente técnico, o que prevê o art. 2º e o art. 3º da Resolução CFP nº 08/2010?",
      options: [
        "O assistente técnico deve acompanhar presencialmente todas as testagens aplicadas pelo perito.",
        "O perito fica eticamente proibido de manter qualquer comunicação formal com o assistente técnico.",
        "Não devem estar presentes nos procedimentos do outro, mas podem dialogar sobre procedimentos.",
        "O perito deve submeter a minuta de seu laudo à aprovação prévia dos assistentes técnicos."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 08/2010 estabelece que perito e assistente técnico não devem estar presentes durante os procedimentos metodológicos conduzidos pelo outro (evitando interferência no enquadre), mas assegura a interlocução profissional respeitosa e o acesso do assistente técnico às informações cabíveis conforme o CPC."
    },
    {
      id: "jur-teoria-fundamentos-e12",
      difficulty: "medio",
      question: "Em um processo judicial, o advogado da parte autora propõe ao psicólogo assistente técnico pagar honorários variáveis condicionados à vitória judicial ('cláusula de êxito'). À luz do Código de Ética e da Res. CFP nº 08/2010, essa pactuação é:",
      options: [
        "Recomendada para demonstrar alinhamento estratégico com a defesa jurídica da parte contratante.",
        "Permitida pela Resolução CFP nº 08/2010 apenas em ações patrimoniais de alto valor econômico.",
        "Obrigatória nos contratos privados de assistência técnica registrados perante o tribunal.",
        "Incompatível com a ética profissional por comprometer a autonomia técnica e a isenção científica."
      ],
      correctIndex: 3,
      explanation: "Vincular honorários psicológicos ao desfecho favorável da sentença cria conflito de interesses direto que ameaça a objetividade científica e viola o Código de Ética Profissional do Psicólogo e a Res. CFP nº 08/2010. Os honorários do assistente técnico remuneram a prestação do serviço técnico rigoroso, jamais a promessa de resultado processual."
    },
    {
      id: "jur-teoria-fundamentos-e13",
      difficulty: "medio",
      question: "Um psicólogo é intimado como testemunha em processo criminal envolvendo ex-paciente adulto. Ao invocar o sigilo profissional com base no Código de Ética (art. 9º) e no art. 207 do CPP (e art. 448 do CPC), qual limite jurídico-ético deve ser observado?",
      options: [
        "A escusa do sigilo protege confidências clínicas, mas o profissional deve comparecer ou peticionar.",
        "A simples intimação judicial revoga automaticamente o sigilo profissional em qualquer processo.",
        "O psicólogo pode ignorar a intimação sem dar retorno ao juízo, pois o sigilo dispensa resposta.",
        "O psicólogo só pode invocar sigilo caso o juiz seja formado em Psicologia ou Psiquiatria."
      ],
      correctIndex: 0,
      explanation: "Tanto o art. 207 do CPP quanto o art. 448, II do CPC resguardam pessoas que, em razão de profissão, devem guardar segredo, harmonizando-se com o art. 9º do Código de Ética do Psicólogo. Contudo, a intimação judicial não deve ser ignorada: o profissional comparece ou se manifesta formalmente nos autos apresentando a escusa legal e ética."
    },
    {
      id: "jur-teoria-fundamentos-e14",
      difficulty: "medio",
      question: "Qual diferença estrutural separa a 'lógica do Direito' da 'lógica da Psicologia' na análise de Sidney Shine sobre a interface entre esses dois campos?",
      options: [
        "O Direito privilegia a subjetividade ambivalente; a Psicologia busca sentenças binárias definitivas.",
        "O Direito opera por tipificação e decisão binária; a Psicologia compreende processos subjetivos.",
        "Ambos os saberes compartilham exatamente o mesmo objeto, método empírico e critério de verdade.",
        "A Psicologia opera por normas codificadas fechadas, enquanto o Direito dispensa leis escritas."
      ],
      correctIndex: 1,
      explanation: "Sidney Shine destaca que o Direito opera sob a exigência institucional de decisão binária (procedente/improcedente, culpado/inocente, verdade processual), ao passo que a Psicologia lida com a complexidade, ambivalência e historicidade dos processos subjetivos. Reconhecer essa diferença evita que o psicólogo tente responder às demandas jurídicas abandonando seu próprio estatuto científico."
    },
    {
      id: "jur-teoria-fundamentos-e15",
      difficulty: "medio",
      question: "Um magistrado determina por ofício que um psicólogo realize 'terapia de reorientação sexual' em um adolescente cuja família acionou o Judiciário. Como o psicólogo deve proceder segundo as resoluções do CFP?",
      options: [
        "Cumprir a determinação judicial para evitar sanção administrativa, aplicando técnicas comportamentais.",
        "Realizar o atendimento apenas se o adolescente assinar termo de consentimento junto aos pais.",
        "Recusar a demanda por violar a Res. CFP nº 01/1999 e o Código de Ética, fundamentando nos autos.",
        "Encaminhar o adolescente para exame pericial forense visando confirmar diagnóstico patológico."
      ],
      correctIndex: 2,
      explanation: "A Resolução CFP nº 01/1999 (e a Res. CFP nº 01/2018 sobre identidades trans) veda expressamente qualquer prática de patologização ou 'reversão' de orientação sexual, reiterada pelo Código de Ética (art. 2º). Diante de ordem judicial contrária à ética e à ciência psicológica, o profissional deve apresentar recusa técnica fundamentada e, se necessário, acionar orientação do CRP."
    },
    {
      id: "jur-teoria-fundamentos-e16",
      difficulty: "medio",
      question: "Quando psicólogos atuam como servidores técnicos de apoio do Ministério Público ou da Defensoria Pública, elaborando análises sobre laudos periciais juntados em processos judiciais, qual norma do CFP rege essa atuação?",
      options: [
        "Ficam isentos das resoluções do CFP por estarem vinculados a órgãos públicos de justiça.",
        "Submetem-se apenas às leis orgânicas estaduais, sem obrigação de registro ativo no CRP.",
        "Atuam como peritos oficiais do juízo mesmo quando integram a estrutura do órgão acusador.",
        "Submetem-se integralmente ao Código de Ética e às Resoluções CFP nº 08/2010 e nº 06/2019."
      ],
      correctIndex: 3,
      explanation: "Independentemente do vínculo institucional (setor privado, Judiciário, Ministério Público ou Defensoria Pública), todo psicólogo em exercício profissional submete-se ao Código de Ética, à Resolução CFP nº 08/2010 e à Resolução CFP nº 06/2019. No MP ou na Defensoria, quando o órgão atua como parte ou fiscal da lei, o papel técnico distingue-se do perito nomeado pelo juízo, mantendo igual rigor científico."
    },
    {
      id: "jur-teoria-fundamentos-e17",
      difficulty: "medio",
      question: "No contexto da perícia psicológica judicial, como deve ser tratada a 'entrevista devolutiva' prevista na Resolução CFP nº 06/2019?",
      options: [
        "Respeitar a especificidade forense: entrega-se o laudo ao juízo e a devolutiva observa os autos.",
        "Realizar obrigatoriamente devolutiva informal a apenas um dos advogados antes de protocolar.",
        "É vedado em qualquer hipótese que o periciando tenha acesso ao conteúdo do laudo nos autos.",
        "Substituir o protocolo escrito do laudo no processo por uma devolutiva oral feita ao periciando."
      ],
      correctIndex: 0,
      explanation: "Na avaliação psicológica em contexto judicial, o solicitante formal é o juízo (ou a parte, na assistência técnica), sendo o laudo juntado aos autos onde se garante o contraditório. Conforme a Resolução CFP nº 06/2019 e as orientações do CFP, a devolutiva ao avaliado deve respeitar os trâmites processuais e a autorização/conhecimento judicial cabível, evitando assimetrias ou prejuízos ao processo."
    },
    {
      id: "jur-teoria-fundamentos-e18",
      difficulty: "medio",
      question: "Qual responsabilidade recai sobre o psicólogo perito oficial que, por dolo ou culpa, presta informações inverídicas no laudo judicial, segundo o art. 158 do CPC/2015 e o Código de Ética?",
      options: [
        "Nenhuma, pois a função de auxiliar da justiça garante imunidade civil e ética absoluta.",
        "Responde civilmente pelos prejuízos, pode ser inabilitado judicialmente e responder no CRP.",
        "Sofre apenas advertência verbal reservada do magistrado sem comunicação ao conselho de classe.",
        "Apenas a parte que pagou os honorários periciais responde por eventuais falhas do perito."
      ],
      correctIndex: 1,
      explanation: "O art. 158 do CPC/2015 dispõe que o perito que prestar informações inverídicas por dolo ou culpa responderá pelos prejuízos causados à parte e ficará inabilitado para atuar em outras perícias por 2 a 5 anos, independentemente de outras sanções legais — comunicando-se o fato ao respectivo Conselho Regional de Psicologia para apuração ético-disciplinar."
    },
    {
      id: "jur-teoria-fundamentos-e19",
      difficulty: "dificil",
      question: "A Resolução CFP nº 08/2010 (art. 8º) e a Resolução CFP nº 17/2012 abordam os limites da atuação quando o psicólogo é chamado a responder a quesitos que exigem julgamento moral ou conclusões fora do escopo da Psicologia. Qual postura assegura simultaneamente colaboração processual e autonomia ética?",
      options: [
        "Responder de forma genérica confirmando a tese do juízo para demonstrar presteza institucional.",
        "Abandonar a perícia sem peticionar nos autos sempre que surgir um quesito mal formulado.",
        "Responder explicando tecnicamente o limite da ciência psicológica e oferecendo dados cabíveis.",
        "Reformular unilateralmente os quesitos das partes sem mencionar os originais no laudo final."
      ],
      correctIndex: 2,
      explanation: "A recusa técnica de quesitos que extrapolam a Psicologia (como juízos morais, apuração de culpa penal ou diagnósticos médicos) não significa omissão nem desrespeito ao juízo. O perito consigna formalmente os quesitos originais e explica, com clareza científica, por que determinada indagação ultrapassa o objeto da Psicologia, ofertando os subsídios psicossociais legitimamente pertinentes."
    },
    {
      id: "jur-teoria-fundamentos-e20",
      difficulty: "dificil",
      question: "Na análise crítica de Leila Torraca de Brito e Pedro Paulo Bicalho sobre o fenômeno da 'judicialização da vida', qual efeito problemático incide sobre o trabalho do psicólogo no sistema de justiça?",
      options: [
        "Redução expressiva das demandas periciais pelo fortalecimento prévio das políticas territoriais.",
        "Ampliação automática da autonomia clínica dos psicólogos lotados nas varas cíveis e criminais.",
        "Substituição completa dos processos judiciais por assembleias comunitárias autogestionárias.",
        "Transferência de conflitos sociais/familiares ao Judiciário, pressionando por rótulos individuais."
      ],
      correctIndex: 3,
      explanation: "A judicialização da vida desloca impasses cotidianos, escolares, familiares e socioeconômicos para a arena litigiosa do Judiciário. Nesse cenário, psicólogos frequentemente recebem demandas para individualizar e patologizar conflitos estruturais por meio de laudos rápidos, o que exige postura crítica e articulação com a rede de direitos."
    },
    {
      id: "jur-teoria-fundamentos-e21",
      difficulty: "dificil",
      question: "Um assistente técnico contratado por uma das partes identifica inconsistências metodológicas graves no laudo do perito judicial (como uso de teste desfavorável no SATEPSI e conclusões sem avaliação direta). Qual procedimento é eticamente adequado segundo a Res. CFP nº 08/2010 e o Código de Ética?",
      options: [
        "Emitir parecer técnico objetivo apontando falhas metodológicas, sem ataques pessoais ao colega.",
        "Redigir ofício difamatório questionando a reputação moral do perito perante a imprensa local.",
        "Omitir as falhas técnicas graves em nome do corporativismo profissional entre psicólogos.",
        "Invadir o consultório do perito para recolher os protocolos brutos e anexá-los ao processo."
      ],
      correctIndex: 0,
      explanation: "O Código de Ética (art. 1º e art. 2º) e a Resolução CFP nº 08/2010 distinguem a crítica técnico-científica legítima da desqualificação pessoal antiética. O assistente técnico deve elaborar Parecer Psicológico (Res. CFP nº 06/2019) focado rigorosamente no método, na fundamentação e nas normas do CFP, resguardando urbanidade profissional e encaminhando eventual denúncia ética formal ao CRP apenas pelos canais competentes."
    },
    {
      id: "jur-teoria-fundamentos-e22",
      difficulty: "dificil",
      question: "Um juiz designa um psicólogo clínico da rede pública de saúde (UBS/CAPS) que acompanha regularmente um usuário para atuar como perito judicial no processo desse mesmo paciente. Qual fundamentação normativa sustenta a recusa do profissional?",
      options: [
        "Apenas psicólogos de consultório particular podem ser nomeados peritos pelo Poder Judiciário.",
        "A incompatibilidade ética entre vínculo terapêutico/cuidado e função pericial (Res. CFP 08/2010).",
        "O fato de profissionais do SUS serem proibidos de responder a ofícios oriundos do Judiciário.",
        "A regra de que o psicólogo do SUS só pode elaborar laudos mediante pagamento de custas extras."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 08/2010 (art. 10) e as diretrizes do CREPOP vedam acumular funções de cuidado/psicoterapia e de perícia judicial sobre o mesmo sujeito, pois a aliança terapêutica e o sigilo clínico são estruturalmente incompatíveis com o mandato investigativo-avaliativo da perícia. O profissional do SUS deve oficiar o juízo explicando o impedimento ético e, se cabível, oferecer relatório restrito ao acompanhamento em saúde."
    },
    {
      id: "jur-teoria-fundamentos-e23",
      difficulty: "dificil",
      question: "Na discussão contemporânea sobre vieses cognitivos na perícia psicológica forense (Sônia Rovinski; Daniel Murrie), o que caracteriza o chamado 'efeito de lealdade adversarial' (adversarial allegiance)?",
      options: [
        "A tendência de os advogados litigantes concordarem espontaneamente com todos os laudos oficiais.",
        "A obrigatoriedade legal de o perito judicial adotar o mesmo referencial teórico do assistente.",
        "O viés sutil de peritos ou assistentes tenderem a interpretações favoráveis a quem os contratou.",
        "A recusa deliberada de juízes em admitir qualquer prova psicológica em ações cíveis e penais."
      ],
      correctIndex: 2,
      explanation: "Estudos experimentais em Psicologia Forense (Murrie et al., discutidos na literatura especializada) demonstram o 'adversarial allegiance': mesmo profissionais bem-intencionados podem sofrer viés inconsciente em direção aos interesses da parte que os contratou. Mitigar esse viés exige rigor metodológico, exame de hipóteses rivais, triangulação de dados e transparência documental."
    },
    {
      id: "jur-teoria-fundamentos-e24",
      difficulty: "dificil",
      question: "Segundo o CPC/2015 (art. 477, §§ 2º e 3º), após a entrega do laudo pericial, as partes e seus assistentes técnicos podem apresentar manifestações e solicitar esclarecimentos em audiência. Qual conduta do perito psicólogo preserva o rigor ético-científico nessa fase?",
      options: [
        "Recusar comparecer à audiência alegando que o laudo escrito encerra definitivamente seu dever.",
        "Responder de improviso a perguntas novas sobre pessoas que nunca avaliou para encerrar o ato.",
        "Retificar suas conclusões científicas sob pressão retórica dos advogados sem novos dados técnicos.",
        "Prestar esclarecimentos fundamentados nos dados coletados, recusando especulações fora do método."
      ],
      correctIndex: 3,
      explanation: "O art. 477 do CPC/2015 prevê a possibilidade de esclarecimentos escritos ou em audiência (mediante quesitos prévios) para dirimir divergências técnicas. O perito psicólogo colabora com clareza didática e firmeza científica, sustentando suas respostas exclusivamente nos dados empiricamente coletados e nos limites do método aplicado, sem ceder a pressões retóricas ou extrapolar sua avaliação."
    },
    {
      id: "jur-teoria-fundamentos-e25",
      difficulty: "dificil",
      question: "Em equipes técnicas concursadas dos Tribunais de Justiça, qual tensão institucional ocorre frequentemente quando o psicólogo é solicitado a emitir 'laudo urgente' em prazo exíguo incompatível com uma avaliação rigorosa?",
      options: [
        "Deve informar formalmente a insuficiência de prazo/dados e evitar conclusões sem lastro técnico.",
        "Deve entregar conclusões definitivas baseadas apenas na petição inicial para respeitar a meta.",
        "Deve delegar as entrevistas psicológicas a escreventes do cartório para otimizar o expediente.",
        "Deve reutilizar trechos de laudos de outras famílias semelhantes alterando nomes e datas."
      ],
      correctIndex: 0,
      explanation: "Tanto o Código de Ética (art. 1º, alínea c, e art. 2º) quanto a Resolução CFP nº 06/2019 e a Res. CFP nº 17/2012 exigem que toda conclusão psicológica seja sustentada por procedimentos técnicos adequados. Diante de prazos exíguos ou impedimentos objetivos, o psicólogo deve comunicar formalmente nos autos os limites do que pôde ser avaliado, solicitando dilação de prazo quando necessário."
    },
    {
      id: "jur-teoria-fundamentos-e26",
      difficulty: "dificil",
      question: "Sobre a guarda e o acesso aos protocolos de testes e registros técnicos utilizados na perícia (Res. CFP nº 08/2010 e Res. CFP nº 01/2009), como proceder caso o psicólogo assistente técnico de uma das partes solicite examinar o material técnico bruto produzido pelo perito?",
      options: [
        "Anexar todas as folhas de respostas e crivos de correção diretamente nos autos públicos do processo.",
        "Preservar o sigilo dos testes frente a leigos, podendo franquear vista técnica restrita ao psicólogo.",
        "Entregar cópias autenticadas dos protocolos originais ao advogado da parte para estudo domiciliar.",
        "Eliminar imediatamente os registros após o protocolo do laudo para evitar contestações futuras."
      ],
      correctIndex: 1,
      explanation: "Os protocolos brutos de testes psicológicos são de uso privativo do psicólogo e não devem ser juntados aos autos (o que violaria o sigilo e a segurança dos instrumentos). Quando solicitado regularmente para fins de conferência metodológica, o acesso técnico pode ocorrer de psicólogo para psicólogo (assistente técnico regularmente inscrito no CRP), mantendo a guarda sigilosa pelo prazo mínimo legal de cinco anos."
    }
  ]);

  // =========================================================================
  // 2. AVALIAÇÃO PERICIAL, LAUDOS & DEPOIMENTO ESPECIAL (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-teoria-pericia", [
    {
      id: "jur-teoria-pericia-e01",
      difficulty: "facil",
      question: "No Protocolo NICHD de entrevista investigativa forense com crianças e adolescentes, qual tipo de pergunta deve ser priorizado na fase substantiva para maximizar a acurácia do relato?",
      options: [
        "Perguntas fechadas de resposta sim/não para confirmar rapidamente a hipótese da denúncia.",
        "Perguntas de múltipla escolha oferecendo alternativas concretas sugeridas pelo entrevistador.",
        "Convites abertos que estimulam o relato livre com as próprias palavras da criança.",
        "Perguntas repetitivas idênticas até a criança alterar sua primeira versão dos acontecimentos."
      ],
      correctIndex: 2,
      explanation: "Desenvolvido por Michael Lamb e colaboradores no National Institute of Child Health and Human Development (NICHD), o protocolo é referência internacional justamente por estruturar convites abertos ('Conte-me tudo o que aconteceu do começo ao fim') e seguimentos baseados nas falas da própria criança, reduzindo contaminação sugestiva."
    },
    {
      id: "jur-teoria-pericia-e02",
      difficulty: "facil",
      question: "De acordo com a Lei nº 13.431/2017 e o Decreto nº 9.603/2018, como é chamada a situação em que uma criança relata espontaneamente uma violência sofrida a uma professora ou profissional da UBS, fora de um procedimento formal agendado?",
      options: [
        "Depoimento Especial antecipado.",
        "Perícia psicológica judicial sumária.",
        "Inquirição investigativa preliminar.",
        "Revelação espontânea de violência."
      ],
      correctIndex: 3,
      explanation: "O Decreto nº 9.603/2018 (que regulamenta a Lei nº 13.431/2017) distingue a revelação espontânea da Escuta Especializada e do Depoimento Especial. Diante da revelação espontânea, o profissional deve acolher sem interrogar nem exigir detalhes minuciosos, registrando o essencial e acionando imediatamente a rede de proteção."
    },
    {
      id: "jur-teoria-pericia-e03",
      difficulty: "facil",
      question: "Na Resolução CFP nº 06/2019, qual documento psicológico se destina apenas a registrar informações objetivas como comparecimento, acompanhamento psicológico ou horário de atendimento, sem conter análise clínica nem conclusão diagnóstica?",
      options: [
        "Declaração Psicológica.",
        "Laudo Psicológico.",
        "Parecer Psicológico.",
        "Relatório Multiprofissional."
      ],
      correctIndex: 0,
      explanation: "Na classificação da Resolução CFP nº 06/2019, a Declaração Psicológica registra objetivamente fatos relativos à prestação de serviço (comparecimento, dias/horários ou acompanhamento em curso), sendo vedado incluir registro de sintomas, situações psicológicas ou diagnósticos."
    },
    {
      id: "jur-teoria-pericia-e04",
      difficulty: "facil",
      question: "Qual é a finalidade das 'regras básicas' (ground rules) apresentadas à criança no início do Protocolo NICHD antes de abordar qualquer tema sensível?",
      options: [
        "Alertar a criança de que responder 'não sei' implicará invalidação imediata de seu depoimento.",
        "Autorizar a criança a dizer 'não sei', 'não entendi' e corrigir o entrevistador quando ele errar.",
        "Instruir a criança a memorizar previamente o resumo do boletim de ocorrência policial.",
        "Exigir juramento formal de natureza jurídica equivalente ao prestado por testemunhas adultas."
      ],
      correctIndex: 1,
      explanation: "As regras básicas do Protocolo NICHD diminuem a aquiescência infantil diante da autoridade adulta: treinam a criança explicitamente para dizer 'não sei', 'não lembro' ou 'não entendi', corrigir afirmações incorretas do entrevistador e relatar apenas o que realmente vivenciou, sem adivinhar."
    },
    {
      id: "jur-teoria-pericia-e05",
      difficulty: "facil",
      question: "Segundo a Lei nº 13.431/2017 (art. 12), como deve ser organizado o espaço físico no qual ocorre o Depoimento Especial de crianças e adolescentes perante o sistema de justiça?",
      options: [
        "Na sala tradicional de audiências, posicionando a criança de frente para o réu e seu advogado.",
        "Em corredor movimentado do fórum com presença aberta de familiares de ambas as partes.",
        "Em local apropriado e acolhedor, com privacidade e transmissão em tempo real à sala de audiência.",
        "No interior de uma delegacia comum sem gravação audiovisual para manter o sigilo processual."
      ],
      correctIndex: 2,
      explanation: "O art. 12 da Lei nº 13.431/2017 determina que o Depoimento Especial ocorra em sala apropriada e acolhedora que garanta privacidade e proteção contra contato com o suposto agressor, com registro em áudio e vídeo e transmissão em tempo real para a sala de audiência onde permanecem juiz, MP e defensores."
    },
    {
      id: "jur-teoria-pericia-e06",
      difficulty: "facil",
      question: "De acordo com a Resolução CFP nº 06/2019, qual documento psicológico pode ser emitido por psicólogo em conjunto com profissional de outra área (como assistente social), mantendo claramente delimitadas as análises de cada categoria?",
      options: [
        "Atestado Psicológico Conjunto.",
        "Parecer Jurídico-Social Integrado.",
        "Laudo Clínico Unificado.",
        "Relatório Multiprofissional."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 06/2019 normatizou o Relatório Multiprofissional como documento resultante da atuação do psicólogo em contexto multiprofissional. Embora possa haver trechos integrados, a análise psicológica deve constar de forma identificada e delimitada às competências privativas e técnicas do psicólogo, com respectiva assinatura e número de CRP."
    },
    {
      id: "jur-teoria-pericia-e07",
      difficulty: "facil",
      question: "Na Psicologia do Testemunho, qual característica fundamental define o funcionamento da memória humana de testemunhas oculares, segundo Elizabeth Loftus e Lilian Stein?",
      options: [
        "É reconstrutiva e maleável, sujeita a falhas de codificação, esquecimento e sugestões pós-evento.",
        "Funciona como uma câmera filmadora literal capaz de reproduzir cenas com exatidão absoluta.",
        "Permanece imune a influências externas quando a testemunha presenciou um evento traumático.",
        "Apresenta distorções apenas em crianças pequenas, sendo infalível em testemunhas adultas."
      ],
      correctIndex: 0,
      explanation: "A ciência cognitiva e a Psicologia do Testemunho (Loftus; Stein) consolidaram que a memória humana não opera como gravação literal em vídeo, mas como processo reconstrutivo. Fatores perceptivos no momento do evento e informações recebidas posteriormente podem modificar a lembrança sem que a testemunha tenha intenção de mentir."
    },
    {
      id: "jur-teoria-pericia-e08",
      difficulty: "facil",
      question: "Conforme a Resolução CFP nº 06/2019, qual padrão de linguagem deve ser empregado na redação de um Laudo Psicológico encaminhado ao Poder Judiciário?",
      options: [
        "Linguagem carregada de jargões técnicos herméticos compreensíveis apenas por especialistas.",
        "Linguagem clara, objetiva, técnica e acessível aos destinatários, isenta de juízos morais.",
        "Linguagem coloquial e opinativa baseada nas impressões pessoais do perito sobre o caso.",
        "Linguagem estritamente jurídica copiando artigos de lei para orientar a decisão do juiz."
      ],
      correctIndex: 1,
      explanation: "A Resolução CFP nº 06/2019 estabelece que os documentos psicológicos devem adotar redação precisa, clara, concisa e tecnicamente fundamentada, evitando tanto jargões fechados que inviabilizem a compreensão por magistrados e partes quanto expressões de senso comum, adjetivações estigmatizantes ou juízos morais."
    },
    {
      id: "jur-teoria-pericia-e09",
      difficulty: "facil",
      question: "Na Lei nº 13.431/2017 (art. 11), para qual grupo de vítimas o Depoimento Especial deverá seguir, sempre que possível, o rito de 'produção antecipada de prova' visando evitar o esquecimento e a revitimização prolongada?",
      options: [
        "Apenas para testemunhas adultas maiores de sessenta anos com doenças crônicas graves.",
        "Exclusivamente para adolescentes acima de dezesseis anos envolvidos em litígios patrimoniais.",
        "Para crianças com menos de 7 anos e em casos de violência sexual, reduzindo danos e demora.",
        "Para qualquer conflito cível envolvendo divórcio consensual ou cobrança de pensão alimentícia."
      ],
      correctIndex: 2,
      explanation: "O art. 11, § 1º da Lei nº 13.431/2017 prevê que o Depoimento Especial observará o rito cautelar de antecipação de prova quando a vítima ou testemunha tiver menos de 7 anos ou em casos de violência sexual. Essa medida protege a memória episódica da passagem do tempo e poupa a criança de aguardar anos pelo julgamento penal."
    },
    {
      id: "jur-teoria-pericia-e10",
      difficulty: "medio",
      question: "No Protocolo NICHD, qual é a função específica da fase de 'treino de memória episódica' (pedindo à criança que conte detalhadamente um evento neutro recente, como seu último aniversário)?",
      options: [
        "Avaliar o quociente de inteligência verbal da criança para decidir se ela pode depor em juízo.",
        "Distrair a criança para fazê-la esquecer os fatos denunciados antes das perguntas principais.",
        "Verificar se os pais treinaram respostas ensaiadas para o processo antes de iniciar a audiência.",
        "Praticar o estilo de relato livre detalhado e calibrar o nível linguístico antes do tema central."
      ],
      correctIndex: 3,
      explanation: "Estudos de validação do Protocolo NICHD (Lamb et al.) mostram que praticar o relato livre com um evento neutro prazeroso ensina à criança o nível de detalhamento esperado em respostas a convites abertos e ajuda o entrevistador a ajustar sua linguagem ao desenvolvimento cognitivo infantil, aumentando significativamente a riqueza de informações acuradas na fase substantiva."
    },
    {
      id: "jur-teoria-pericia-e11",
      difficulty: "medio",
      question: "Na Psicologia do Testemunho (Gary Wells; Lilian Stein), qual é a diferença entre 'variáveis de estimação' (estimator variables) e 'variáveis de sistema' (system variables)?",
      options: [
        "De estimação não são controláveis pela Justiça (luz, estresse); de sistema são controláveis (entrevista).",
        "De estimação referem-se às normas do CPC; de sistema referem-se apenas à idade da testemunha.",
        "De sistema independem da polícia e dos fóruns; de estimação são manipuladas pelo entrevistador.",
        "Ambas representam exclusivamente fatores biológicos hereditários que afetam a visão noturna."
      ],
      correctIndex: 0,
      explanation: "Gary Wells propôs essa distinção clássica: variáveis de estimação ocorrem no momento do crime e não podem ser controladas pelo sistema de justiça (iluminação, distância, estresse, foco na arma, efeito da outra raça), apenas estimadas; já variáveis de sistema estão sob controle direto de policiais e tribunais (como o protocolo de entrevista e as regras do reconhecimento pessoal)."
    },
    {
      id: "jur-teoria-pericia-e12",
      difficulty: "medio",
      question: "Na condução do Depoimento Especial previsto na Lei nº 13.431/2017 (art. 12), quando o juiz, o promotor ou o advogado formulam perguntas complementares a partir da sala de audiência, qual é o papel técnico do entrevistador na sala reservada?",
      options: [
        "Ler literalmente todas as perguntas enviadas sem nenhuma adaptação, mesmo que sejam intimidadoras.",
        "Adaptar a linguagem ao desenvolvimento da criança, filtrando perguntas sugestivas ou vexatórias.",
        "Recusar qualquer pergunta das partes encerrando o procedimento assim que termina o relato livre.",
        "Convidar os advogados a ingressarem na sala reservada para inquirirem diretamente o depoente."
      ],
      correctIndex: 1,
      explanation: "Conforme o art. 12 da Lei nº 13.431/2017 e o Decreto nº 9.603/2018, as perguntas complementares são avaliadas quanto à pertinência e transmitidas ao profissional especializado, que as adapta à linguagem compreensível e ao estágio de desenvolvimento da criança, garantindo proteção contra indução, constrangimento ou revitimização."
    },
    {
      id: "jur-teoria-pericia-e13",
      difficulty: "medio",
      question: "Pesquisas clássicas sobre sugestionabilidade infantil (Stephen Ceci e Maggie Bruck) explicam por que repetir a mesma pergunta fechada várias vezes durante uma entrevista com crianças pequenas aumenta drasticamente o risco de respostas distorcidas. Qual mecanismo explica esse fenômeno?",
      options: [
        "A repetição ativa memórias reprimidas profundas que só emergem após insistência direta.",
        "Crianças pequenas gostam de inventar histórias fantásticas independentemente do entrevistador.",
        "A criança tende a interpretar a repetição como sinal de que a resposta anterior foi 'errada'.",
        "A repetição melhora a retenção neural de longo prazo, eliminando a necessidade de relato livre."
      ],
      correctIndex: 2,
      explanation: "Ceci e Bruck demonstraram que crianças em idade pré-escolar e escolar inicial internalizam a convenção escolar de que, quando um adulto repete a mesma pergunta, é porque a resposta inicial estava incorreta. Assim, elas tendem a mudar sua resposta para agradar a autoridade adulta, comprometendo seriamente a fidedignidade do relato."
    },
    {
      id: "jur-teoria-pericia-e14",
      difficulty: "medio",
      question: "De acordo com a Resolução CFP nº 06/2019, quais são os quatro itens obrigatórios que compõem a estrutura formal do Parecer Psicológico?",
      options: [
        "Capa, Anamnese Clínica, Escores de Testes Psicométricos e Sentença Recomendada.",
        "Identificação, Procedimento de Testagem, Relato dos Pais e Encaminhamento Clínico.",
        "Introdução Histórica, Transcrição de Entrevistas, Diagnóstico CID-11 e Referências.",
        "Identificação, Descrição da Demanda, Análise, Conclusão e Referências (itens essenciais)."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 06/2019 (art. 14) estabelece que o Parecer Psicológico é estruturado por Identificação, Descrição da Demanda, Análise, Conclusão e Referências — diferindo do Laudo Psicológico por não possuir o item 'Procedimento' de coleta de dados avaliativos diretos, pois o Parecer não decorre de processo de avaliação psicológica."
    },
    {
      id: "jur-teoria-pericia-e15",
      difficulty: "medio",
      question: "Na Psicologia do Testemunho, o que designa o fenômeno conhecido como 'efeito foco na arma' (weapon focus effect) em relatos de vítimas ou testemunhas de assaltos?",
      options: [
        "O estreitamento atencional para a arma reduz a codificação de traços faciais do agressor.",
        "A presença de uma arma eleva a adrenalina e garante memorização fotográfica do rosto do autor.",
        "Testemunhas armadas tendem a reconhecer suspeitos com maior acurácia em álbuns fotográficos.",
        "O medo provocado pela arma impede a testemunha de recordar se houve ou não ameaça verbal."
      ],
      correctIndex: 0,
      explanation: "Meta-análises em Psicologia do Testemunho (Fawcett et al.; Loftus) demonstram que a presença de uma arma captura desproporcionalmente a atenção visual da testemunha (weapon focus effect), diminuindo os recursos cognitivos disponíveis para codificar características faciais e corporais do perpetrador e reduzindo a precisão de reconhecimentos posteriores."
    },
    {
      id: "jur-teoria-pericia-e16",
      difficulty: "medio",
      question: "No âmbito da avaliação psicológica pericial, por que Sônia Rovinski adverte contra o uso acrítico de testes psicológicos desenvolvidos apenas para fins clínicos sem considerar o contexto forense?",
      options: [
        "Porque a Resolução CFP nº 31/2022 proíbe o uso de qualquer teste psicológico no Judiciário.",
        "Porque demandas forenses envolvem ganhos secundários e estresse situacional que alteram normas.",
        "Porque testes clínicos têm validade apenas para crianças e nunca podem ser aplicados em adultos.",
        "Porque a entrevista livre substitui integralmente a necessidade de qualquer avaliação estruturada."
      ],
      correctIndex: 1,
      explanation: "Sônia Rovinski destaca que normas clínicas frequentemente não captam peculiaridades do contexto judicial, no qual o periciando vivencia alto estresse litigioso e possíveis motivações de simulação ou defensividade (dissimulação). Por isso, instrumentos favoráveis no SATEPSI devem ser interpretados de modo integrado com entrevistas, observações e dados colaterais."
    },
    {
      id: "jur-teoria-pericia-e17",
      difficulty: "medio",
      question: "Na técnica da Entrevista Cognitiva Aprimorada (Fisher & Geiselman), qual papel desempenha a estratégia da 'transferência de controle' durante a entrevista com uma testemunha?",
      options: [
        "Entregar à testemunha o roteiro policial para que ela selecione as perguntas que deseja responder.",
        "Impor ritmo acelerado de perguntas fechadas para manter o entrevistador no domínio da fala.",
        "Deixar claro que a testemunha detém as informações, reduzindo interrupções e estimulando narrativa.",
        "Permitir que a testemunha interrompa a gravação sempre que ficar em dúvida sobre um detalhe."
      ],
      correctIndex: 2,
      explanation: "Na Entrevista Cognitiva Aprimorada, a transferência de controle rompe o padrão policial tradicional de interrogatório passivo: o entrevistador explicita que a testemunha é quem presenciou os fatos e detém o conhecimento, adotando escuta ativa sem interrupções para favorecer buscas mnêmicas mais completas e menos contaminadas."
    },
    {
      id: "jur-teoria-pericia-e18",
      difficulty: "medio",
      question: "Em um Laudo Psicológico pericial, qual prática viola frontalmente a Resolução CFP nº 06/2019 quanto à fundamentação das conclusões apresentadas ao juiz?",
      options: [
        "Relacionar explicitamente os dados obtidos nos procedimentos à análise teórica e à conclusão.",
        "Indicar referenciais teóricos atualizados na seção final de Referências do documento escrito.",
        "Responder aos quesitos de modo objetivo, remetendo às análises construídas no corpo do laudo.",
        "Apresentar afirmações categóricas na conclusão sem respaldo nos procedimentos e análises descritos."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 06/2019 exige coerência lógica e metodológica entre Demanda, Procedimento, Análise e Conclusão. Apresentar juízos conclusivos que não decorrem dos dados coletados nem da fundamentação científica compromete a validade técnica do laudo e configura infração normativa passível de questionamento ético e processual."
    },
    {
      id: "jur-teoria-pericia-e19",
      difficulty: "dificil",
      question: "Na Psicologia do Testemunho, qual erro de memória conhecido como 'confusão de monitoramento da fonte' (source monitoring error) explica como uma testemunha pode reconhecer erroneamente um inocente cuja foto viu antes em redes sociais ou na delegacia?",
      options: [
        "A testemunha confunde a familiaridade da foto vista depois com a lembrança da cena do crime.",
        "A testemunha decide mentir deliberadamente para encerrar o reconhecimento com maior rapidez.",
        "A testemunha sofre amnésia retrógrada completa para eventos ocorridos nos últimos cinco anos.",
        "A testemunha confunde o rosto do suspeito apenas quando o crime ocorreu em ambiente iluminado."
      ],
      correctIndex: 0,
      explanation: "O erro de monitoramento da fonte (Johnson; Loftus; Stein) ocorre quando o sujeito retém a sensação de familiaridade diante de um rosto, mas atribui equivocadamente a origem dessa familiaridade à cena do crime — em vez de perceber que o rosto lhe parece familiar porque foi exposto anteriormente em um álbum informal, mídia ou rede social (transferência inconsciente)."
    },
    {
      id: "jur-teoria-pericia-e20",
      difficulty: "dificil",
      question: "Sobre o uso da técnica de Análise da Validade da Declaração (SVA/CBCA — Criteria-Based Content Analysis) em avaliações forenses de depoimentos infantis, qual posicionamento científico predomina na literatura internacional contemporânea (Rovinski; Lamb; Vrij)?",
      options: [
        "É um detector infalível de veracidade que dispensa outras provas e comprova autoria criminal.",
        "Possui limitações empíricas de taxa de erro e não serve isoladamente como prova de verdade.",
        "É o único instrumento psicológico autorizado no Brasil pelo SATEPSI para varas criminais.",
        "Permite distinguir com 100% de precisão memórias verdadeiras de falsas memórias implantadas."
      ],
      correctIndex: 1,
      explanation: "Embora o CBCA/SVA tenha sido desenvolvido para analisar características qualitativas de relatos, revisões científicas rigorosas (Vrij; Lamb) demonstram taxas relevantes de falsos positivos e falsos negativos — inclusive incapacidade de diferenciar seguramente memórias verdadeiras de falsas memórias genuinamente incorporadas. Logo, jamais pode operar como 'detector de mentiras' ou prova cabal isolada."
    },
    {
      id: "jur-teoria-pericia-e21",
      difficulty: "dificil",
      question: "Na implementação prática da Lei nº 13.431/2017, qual risco ético-técnico o CFP e o Comitê Nacional de Enfrentamento à Violência Sexual apontam quando órgãos da rede de proteção (CREAS, saúde ou Conselho Tutelar) passam a gravar entrevistas detalhadas sobre o fato abusivo para 'adiantar a prova'?",
      options: [
        "Reduzem a sobrecarga das varas criminais cumprindo integralmente a finalidade da Escuta Especializada.",
        "Eliminam a necessidade de o Ministério Público oferecer denúncia formal em juízo.",
        "Desvirtuam a Escuta Especializada em inquirição policial, gerando revitimização e contaminação.",
        "Fortalecem o sigilo terapêutico das equipes do SUS e do SUAS perante o juízo criminal."
      ],
      correctIndex: 2,
      explanation: "Pela Lei nº 13.431/2017 e Decreto nº 9.603/2018, a Escuta Especializada limita-se estritamente ao necessário para proteção e cuidado na rede, sendo vedada sua conversão em interrogatório investigativo. Transformar atendimentos do CREAS ou da saúde em coleta probatória paralela viola o mandato protetivo, multiplica relatos traumáticos e pode contaminar a memória da criança antes do Depoimento Especial."
    },
    {
      id: "jur-teoria-pericia-e22",
      difficulty: "dificil",
      question: "De acordo com as recomendações empíricas da Psicologia do Testemunho (Gary Wells et al., 2020; STJ na interpretação do art. 226 do CPP), qual conjunto de salvaguardas reduz significativamente falsos reconhecimentos em alinhamentos (lineups)?",
      options: [
        "Apresentar apenas a foto do principal suspeito sem aviso prévio e elogiar a escolha feita.",
        "Utilizar comparsas (fillers) fisicamente muito distintos do suspeito para facilitar a identificação.",
        "Informar à testemunha que o autor certamente está entre as fotos e permitir consulta a outros.",
        "Condução duplo-cega, aviso de possível ausência, fillers compatíveis e registro imediato de confiança."
      ],
      correctIndex: 3,
      explanation: "As diretrizes baseadas em evidências (Wells et al., APA; Projeto de Pesquisa em Psicologia do Testemunho no Brasil/CNJ) estabelecem quatro pilares essenciais: (1) administrador duplo-cego que não sabe quem é o suspeito; (2) instrução explícita de que o autor pode ou não estar presente; (3) preenchimento justo (fillers) compatível com a descrição inicial; e (4) registro imediato do grau de confiança antes de qualquer feedback."
    },
    {
      id: "jur-teoria-pericia-e23",
      difficulty: "dificil",
      question: "Na avaliação pericial psicológica em ações cíveis de reparação por dano moral ou psíquico (dano psicológico), qual exigência metodológica distingue uma perícia rigorosa de uma inferência especulativa?",
      options: [
        "Avaliar estado prévio, sintomatologia, impacto funcional e nexo técnico sem confundir com dano moral.",
        "Atribuir valor monetário exato de indenização proporcional à intensidade do choro na entrevista.",
        "Presumir nexo causal automático baseando-se unicamente na narrativa do autor da ação judicial.",
        "Restringir a avaliação à aplicação de um único inventário de depressão sem investigar histórico."
      ],
      correctIndex: 0,
      explanation: "Na Psicologia Forense cível (Rovinski; Shine), 'dano moral' é categoria jurídica de competência exclusiva do juiz, ao passo que a avaliação psicológica investiga eventual dano psíquico/emocional, analisando funcionamento pré-evento, sintomas atuais, prejuízos funcionais, concausas e consistência do nexo técnico por meio de fontes múltiplas."
    },
    {
      id: "jur-teoria-pericia-e24",
      difficulty: "dificil",
      question: "Um psicólogo perito precisa responder a quesitos suplementares de um advogado que solicita a transcrição integral dos itens de um teste projetivo e das respostas brutas do periciando no corpo do laudo. Qual fundamento técnico-normativo justifica negar essa inclusão nos autos?",
      options: [
        "A regra do CPC que proíbe advogados de formularem quesitos suplementares após o laudo inicial.",
        "A proteção da validade e sigilo dos instrumentos privativos (Res. CFP 31/2022 e 06/2019).",
        "O argumento de que testes projetivos não precisam ser registrados ou arquivados pelo perito.",
        "A proibição de o psicólogo explicar no laudo quais constructos foram avaliados pelos testes."
      ],
      correctIndex: 1,
      explanation: "Expor estímulos, crivos e protocolos brutos de testes psicológicos nos autos compromete a segurança, a padronização e a validade psicométrica dos instrumentos (Res. CFP nº 31/2022 e Código de Ética). O perito deve apresentar no laudo a síntese interpretativa integrada e fundamentada dos constructos avaliados (Res. CFP nº 06/2019), mantendo os protocolos sob guarda sigilosa."
    },
    {
      id: "jur-teoria-pericia-e25",
      difficulty: "dificil",
      question: "No âmbito da Psicologia do Testemunho, qual fator explica o chamado 'efeito da outra raça' (cross-race effect ou own-race bias) observado em reconhecimentos testemunhais?",
      options: [
        "Diferenças inatas na acuidade visual periférica entre distintos grupos populacionais humanos.",
        "Maior capacidade de memória fotográfica exclusivamente em crimes ocorridos durante o dia.",
        "Menor acurácia e mais falsos alarmes ao reconhecer faces de grupos raciais menos familiares.",
        "Ausência total de impacto desse efeito em processos criminais julgados no sistema brasileiro."
      ],
      correctIndex: 2,
      explanation: "Meta-análises internacionais (Meissner & Brigham) comprovam consistentemente o efeito da outra raça: testemunhas apresentam menor precisão discriminativa e maior taxa de falsos reconhecimentos ao identificar faces de grupos raciais com os quais têm menor contato social cotidiano — fator crítico que interage com vieses estruturais no sistema penal."
    },
    {
      id: "jur-teoria-pericia-e26",
      difficulty: "dificil",
      question: "Ao revisar um Laudo Psicológico pericial elaborado por outro profissional, um psicólogo assistente técnico verifica que o documento reproduziu literalmente o texto de um laudo de outro processo de dois anos atrás sem entrevistar novamente os sujeitos. Qual princípio central da Resolução CFP nº 06/2019 foi violado?",
      options: [
        "O princípio de que documentos psicológicos são válidos indefinidamente após sua emissão inicial.",
        "A regra de que o perito judicial pode dispensar avaliação direta sempre que já houver laudo antigo.",
        "A norma de que a revisão de laudos antigos compete exclusivamente ao escrevente da vara.",
        "O caráter situacional, dinâmico e histórico da avaliação, exigindo procedimentos atuais ao caso."
      ],
      correctIndex: 3,
      explanation: "A Resolução CFP nº 06/2019 determina que toda avaliação psicológica retrata um recorte temporal, contextual e dinâmico do sujeito, não sendo estática nem permanente. Replicar conclusões antigas sem nova avaliação direta fere o rigor metodológico, o Código de Ética e a própria finalidade da perícia atual."
    }
  ]);

  // =========================================================================
  // 3. DIREITO DE FAMÍLIA, GUARDA & ALIENAÇÃO PARENTAL (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-teoria-familia-direito", [
    {
      id: "jur-teoria-familia-direito-e01",
      difficulty: "facil",
      question: "De acordo com o art. 1.583, § 2º do Código Civil (com redação dada pela Lei nº 13.058/2014), como deve ser dividido o tempo de convívio com os filhos na guarda compartilhada?",
      options: [
        "De forma equilibrada entre os genitores, considerando as condições fáticas e os interesses dos filhos.",
        "Obrigatoriamente em divisão matemática idêntica de 50% das horas semanais sem exceções.",
        "Exclusivamente em finais de semana alternados, vedando-se convivência durante dias úteis.",
        "Por sorteio anual realizado em cartório sempre que os pais residirem em bairros diferentes."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 13.058/2014 estabelece que, na guarda compartilhada, o tempo de convívio deve ser dividido de forma equilibrada — não necessariamente simétrica em horas — sempre ajustado às rotinas concretas, à faixa etária e ao melhor interesse da criança e do adolescente."
    },
    {
      id: "jur-teoria-familia-direito-e02",
      difficulty: "facil",
      question: "No âmbito da Constituição Federal de 1988 e das Referências Técnicas do CREPOP/CFP para atuação em Varas de Família, qual concepção de família deve orientar o estudo psicossocial?",
      options: [
        "Exclusivamente a família nuclear tradicional formada pelo casamento civil entre homem e mulher.",
        "A pluralidade de arranjos familiares baseados em afeto e cuidado (monoparentais, homoafetivos, reconstituídos).",
        "Apenas famílias comprovadamente unidas por vínculo biológico atestado em registro cartorial.",
        "Somente núcleos familiares com renda estável suficiente para dispensar apoio da família extensa."
      ],
      correctIndex: 1,
      explanation: "O paradigma constitucional contemporâneo (CF/88, STF e CREPOP/CFP) superou o modelo patriarcal-nuclear único, reconhecendo a pluralidade familiar — famílias monoparentais, homoafetivas, reconstituídas, socioafetivas e extensas — centradas na afetividade, na dignidade e na proteção integral."
    },
    {
      id: "jur-teoria-familia-direito-e03",
      difficulty: "facil",
      question: "Segundo a Lei nº 12.398/2011, que alterou o Código Civil, a qual grupo familiar foi expressamente estendido o direito de visitação e convivência em prol do desenvolvimento da criança?",
      options: [
        "Exclusivamente aos vizinhos que residem na mesma rua da residência de referência infantil.",
        "Apenas a padrinhos religiosos indicados na certidão de batismo da criança envolvida.",
        "Aos avós, observados os interesses da criança ou do adolescente na preservação desses vínculos.",
        "Unicamente a familiares que contribuam mensalmente com pensão alimentícia registrada em juízo."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 12.398/2011 incluiu o parágrafo único no art. 1.589 do Código Civil estendendo expressamente aos avós o direito de convivência, sempre condicionado ao superior interesse da criança. Na avaliação psicossocial, a família extensa costuma constituir importante rede de pertencimento e proteção afetiva."
    },
    {
      id: "jur-teoria-familia-direito-e04",
      difficulty: "facil",
      question: "Quando a guarda unilateral é excepcionalmente fixada pelo juiz em favor de um dos genitores, o que o art. 1.583, § 5º do Código Civil assegura ao genitor que NÃO detém a guarda?",
      options: [
        "Extinção imediata de todos os deveres parentais e proibição de obter informações escolares.",
        "Perda automática do poder familiar e impedimento definitivo de manter contato com os filhos.",
        "Autorização para decidir unilateralmente mudanças de cidade sem comunicar o guardião.",
        "O direito e o dever de supervisionar os interesses dos filhos, podendo solicitar informações e contas."
      ],
      correctIndex: 3,
      explanation: "Mesmo na guarda unilateral, o genitor não guardião preserva o poder familiar (salvo suspensão ou destituição judicial específica) e detém o direito-dever de supervisionar a saúde, a educação e o bem-estar dos filhos, mantendo legitimidade para solicitar informações a escolas, serviços de saúde e ao outro genitor."
    },
    {
      id: "jur-teoria-familia-direito-e05",
      difficulty: "facil",
      question: "No trabalho preventivo e interdisciplinar incentivado pelo Conselho Nacional de Justiça (CNJ) junto às Varas de Família, qual é o objetivo das 'Oficinas de Parentalidade'?",
      options: [
        "Oferecer espaço psicoeducativo que auxilie pais e filhos a lidar com a reestruturação pós-divórcio.",
        "Aplicar testes psicológicos classificatórios para definir qual genitor perderá a guarda definitiva.",
        "Conduzir psicoterapia individual obrigatória de longa duração substituindo a rede pública de saúde.",
        "Investigar sigilosamente indícios criminais de fraude patrimonial durante a partilha de bens."
      ],
      correctIndex: 0,
      explanation: "Recomendadas pelo CNJ (Recomendação nº 50/2014), as Oficinas de Parentalidade são ações psicoeducativas e preventivas que informam pais e filhos sobre os efeitos do conflito litigioso, fortalecem a comunicação respeitosa e auxiliam na preservação dos vínculos parentais após a separação."
    },
    {
      id: "jur-teoria-familia-direito-e06",
      difficulty: "facil",
      question: "Na teoria sistêmica aplicada às Varas de Família (Salvador Minuchin), o que caracteriza o fenômeno da 'parentificação' observado em alguns processos de divórcio litigioso?",
      options: [
        "O exercício cooperativo da parentalidade compartilhada entre ex-cônjuges após a separação.",
        "A inversão de papéis em que o filho assume responsabilidades emocionais ou de cuidado de um genitor.",
        "A participação ativa de avós maternos e paternos no apoio à rotina escolar das crianças.",
        "O reconhecimento jurídico simultâneo de filiação biológica e socioafetiva no registro civil."
      ],
      correctIndex: 1,
      explanation: "A parentificação (Minuchin; Boszormenyi-Nagy) ocorre quando há inversão das fronteiras geracionais e a criança passa a ocupar o papel de confidente, conselheira ou cuidadora emocional de um adulto fragilizado pelo rompimento conjugal, sobrecarregando seu desenvolvimento psíquico."
    },
    {
      id: "jur-teoria-familia-direito-e07",
      difficulty: "facil",
      question: "De acordo com a legislação brasileira vigente (art. 1.583, § 3º do Código Civil), como deve ser definida a cidade considerada 'base de moradia dos filhos' na guarda compartilhada quando os pais vivem em municípios diferentes?",
      options: [
        "Será sempre o município onde reside o genitor que apresentar a maior renda mensal comprovada.",
        "Será alternada obrigatoriamente a cada semestre letivo, transferindo a criança entre duas escolas.",
        "Será aquela que melhor atender aos interesses dos filhos, preservando estabilidade e vínculos.",
        "Será definida exclusivamente pela ordem cronológica de quem ajuizou primeiro a ação judicial."
      ],
      correctIndex: 2,
      explanation: "O art. 1.583, § 3º do Código Civil fixa o princípio do melhor interesse da criança como critério soberano para definir a cidade-base de moradia na guarda compartilhada, considerando rotina escolar, vínculos afetivos, rede de apoio e condições concretas de cuidado — jamais critérios patrimoniais ou meramente punitivos."
    },
    {
      id: "jur-teoria-familia-direito-e08",
      difficulty: "facil",
      question: "Sobre a 'Síndrome de Alienação Parental' (SAP) proposta por Richard Gardner, qual é um dos motivos científicos centrais que levaram o CFP, a APA e a OMS a não validá-la como diagnóstico?",
      options: [
        "O conceito foi validado por décadas de ensaios clínicos randomizados, mas caiu em desuso terminológico.",
        "A síndrome só poderia ser diagnosticada por exames de neuroimagem funcional de alto custo.",
        "A OMS reservou o diagnóstico exclusivamente para conflitos envolvendo adolescentes maiores de 16 anos.",
        "Ausência de metodologia empírica rigorosa, revisão por pares consistente e critérios nosológicos válidos."
      ],
      correctIndex: 3,
      explanation: "A proposta de Richard Gardner surgiu de observações clínicas pessoais não controladas e autopublicadas, sem validade psicométrica, epidemiológica ou revisão científica independente. Por isso, tanto o DSM-5-TR quanto a CID-11 rejeitam a 'SAP', e o CFP contraindica o uso desse rótulo em documentos psicológicos."
    },
    {
      id: "jur-teoria-familia-direito-e09",
      difficulty: "facil",
      question: "Na mediação familiar conduzida no âmbito das Varas de Família, qual princípio garante que nenhum ex-cônjuge seja obrigado a celebrar acordo contra sua vontade?",
      options: [
        "Princípio da autonomia da vontade e da voluntariedade das partes.",
        "Princípio da indisponibilidade compulsória dos litígios familiares.",
        "Princípio da obrigatoriedade absoluta da reconciliação conjugal.",
        "Princípio da hierarquia decisória do mediador sobre os advogados."
      ],
      correctIndex: 0,
      explanation: "A mediação familiar (Lei nº 13.140/2015 e art. 166 do CPC/2015) fundamenta-se na autonomia da vontade e na voluntariedade: as partes permanecem livres para permanecer ou encerrar o procedimento e construir — ou não — um acordo consciente e informado, sem coerção institucional."
    },
    {
      id: "jur-teoria-familia-direito-e10",
      difficulty: "medio",
      question: "Em 2022, a Lei nº 14.340/2022 alterou pontos relevantes da Lei nº 12.318/2010 (Lei da Alienação Parental) após intensos debates críticos com a Psicologia e entidades de direitos humanos. Qual mudança importante essa lei introduziu?",
      options: [
        "Tornou obrigatório o diagnóstico de 'Síndrome de Alienação Parental' em toda disputa de guarda.",
        "Suprimiu a suspensão da autoridade parental como sanção e garantiu visitação assistida segura.",
        "Proibiu psicólogos de atuarem em estudos psicossociais nas Varas de Família em todo o país.",
        "Determinou prisão preventiva automática diante de qualquer atraso no horário de entrega dos filhos."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 14.340/2022 revogou o inciso VII do art. 6º da Lei nº 12.318/2010 (que previa suspensão da autoridade parental), reforçou a garantia de convivência assistida no fórum ou entidade conveniada (salvo risco iminente de prejuízo físico ou psicológico) e vinculou a escuta de crianças em casos de violência ao rito protetivo da Lei nº 13.431/2017."
    },
    {
      id: "jur-teoria-familia-direito-e11",
      difficulty: "medio",
      question: "Durante um estudo psicossocial em uma Vara de Família por disputa de guarda, surge no relato da criança de 8 anos uma revelação de possível abuso sexual intrafamiliar. Qual procedimento técnico-ético deve ser adotado pela equipe psicossocial?",
      options: [
        "Conduzir interrogatório detalhado repetindo perguntas sobre o abuso na própria entrevista de guarda.",
        "Desconsiderar imediatamente o relato presumindo tratar-se de implantação de falsas memórias no litígio.",
        "Acolher sem revitimizar, comunicar ao juízo/rede protetiva e preservar o rito da Lei 13.431/2017.",
        "Confrontar a criança na mesma sala com o suposto autor para verificar reações emocionais diretas."
      ],
      correctIndex: 2,
      explanation: "Conforme a Lei nº 13.431/2017, a Lei nº 14.340/2022 e orientações do CFP, quando há indício de violência contra criança em litígio de família, a equipe deve acolher com cuidado sem transformar a entrevista de família em interrogatório repetitivo, notificando o juízo e a rede de proteção para medidas cautelares de segurança e eventual Depoimento Especial adequado."
    },
    {
      id: "jur-teoria-familia-direito-e12",
      difficulty: "medio",
      question: "Em contextos de divórcio de altíssima conflituosidade (high-conflict divorce) sem violência doméstica, quando a comunicação direta frequente entre os ex-cônjuges gera escaladas constantes que atingem os filhos, qual estratégia de organização parental é frequentemente discutida na Psicologia Jurídica?",
      options: [
        "Impor terapia conjugal conjunta obrigatória até que ambos restabeleçam amizade íntima.",
        "Destituir o poder familiar de ambos os genitores encaminhando as crianças ao acolhimento institucional.",
        "Utilizar os próprios filhos como mensageiros oficiais para transmitir recados financeiros e horários.",
        "Estruturar um plano detalhado de 'parentalidade paralela' com comunicação objetiva por escrito."
      ],
      correctIndex: 3,
      explanation: "Na literatura internacional e brasileira sobre divórcios de alta conflituosidade, quando a coparentalidade cooperativa ainda não é viável, a 'parentalidade paralela' (com horários, transições e responsabilidades claramente delimitados e comunicação objetiva/estruturada sobre os filhos) protege a criança da exposição crônica a brigas adultas."
    },
    {
      id: "jur-teoria-familia-direito-e13",
      difficulty: "medio",
      question: "Na atuação do psicólogo nas Varas de Família, Sidney Shine critica a lógica de 'julgamento do bom pai versus mau pai' nos estudos psicossociais. O que o autor propõe em substituição a essa dicotomia moralizante?",
      options: [
        "Analisar recursos, limites e vulnerabilidades de cada vínculo frente às necessidades reais do filho.",
        "Recusar emitir conclusões sobre convivência familiar alegando que toda família funciona igualmente.",
        "Indicar sistematicamente a guarda unilateral materna independentemente da história de cuidados.",
        "Aplicar testes de personalidade para hierarquizar moralmente qual adulto possui caráter superior."
      ],
      correctIndex: 0,
      explanation: "Sidney Shine adverte contra transformar o estudo psicossocial em um tribunal moral que elege um genitor 'vencedor' e desqualifica o outro. A perspectiva ética e técnica examina como cada adulto se vincula, cuida e responde às necessidades desenvolvimentais da criança, mapeando potencialidades e apoios necessários."
    },
    {
      id: "jur-teoria-familia-direito-e14",
      difficulty: "medio",
      question: "Em uma ação de modificação de guarda, um genitor pede autorização judicial para mudar-se com o filho de 9 anos para outro estado em razão de oportunidade profissional, enquanto o outro genitor se opõe. Qual abordagem técnica é esperada do estudo psicossocial?",
      options: [
        "Indeferir automaticamente a mudança afirmando que qualquer deslocamento geográfico é alienação.",
        "Ponderar qualidade dos vínculos, rotina escolar, rede de apoio e viabilidade concreta de convívio.",
        "Autorizar de pronto a mudança sem escutar a criança nem avaliar o vínculo com o genitor que fica.",
        "Basear a recomendação exclusivamente na diferença salarial ofertada no novo emprego do requerente."
      ],
      correctIndex: 1,
      explanation: "Casos de realocação geográfica exigem avaliação psicossocial multifatorial focada no superior interesse da criança: analisam-se o histórico de cuidados, a estabilidade afetiva e escolar, o impacto da distância no vínculo com o outro genitor, a rede de suporte em ambos os locais e planos realistas de convivência presencial e virtual."
    },
    {
      id: "jur-teoria-familia-direito-e15",
      difficulty: "medio",
      question: "Na prática das equipes multiprofissionais das Varas de Família (psicólogos e assistentes sociais), qual cuidado ético é central ao realizar visitas domiciliares durante um estudo psicossocial?",
      options: [
        "Concluir pela incapacidade parental sempre que a moradia apresentar simplicidade material.",
        "Realizar a visita de surpresa com escolta policial para flagrar eventuais desorganizações.",
        "Contextualizar o ambiente concreto de cuidado sem preconceito de classe nem moralismo estético.",
        "Substituir integralmente as entrevistas individuais por uma inspeção rápida dos cômodos da casa."
      ],
      correctIndex: 2,
      explanation: "As Referências Técnicas do CREPOP/CFP alertam contra o viés classista nas visitas domiciliares: moradia humilde jamais equivale a negligência ou falta de afeto. A visita, quando tecnicamente indicada, observa a inserção comunitária, as interações cotidianas e condições reais de proteção e segurança, sempre sem julgamentos morais ou estigmatizantes."
    },
    {
      id: "jur-teoria-familia-direito-e16",
      difficulty: "medio",
      question: "Um genitor recorre à Justiça pedindo a guarda unilateral alegando que a ex-companheira assumiu relacionamento homoafetivo, o que supostamente 'prejudicaria o desenvolvimento psicológico da criança'. Qual deve ser o posicionamento técnico-científico do psicólogo no estudo psicossocial?",
      options: [
        "Recomendar reversão preventiva da guarda enquanto a criança realiza terapia de adaptação moral.",
        "Restringir a convivência da criança com a nova companheira materna até a adolescência tardia.",
        "Solicitar avaliação psiquiátrica da mãe para verificar impacto de sua orientação na parentalidade.",
        "Reafirmar, com base em evidências e Res. CFP 01/1999, que orientação sexual não reduz aptidão parental."
      ],
      correctIndex: 3,
      explanation: "Consenso científico internacional (APA, OMS) e a Resolução CFP nº 01/1999 estabelecem de modo inequívoco que a orientação sexual dos pais não compromete o desenvolvimento emocional, cognitivo ou social dos filhos; o que importa é a qualidade do afeto, do cuidado, da segurança e da proteção oferecidos à criança."
    },
    {
      id: "jur-teoria-familia-direito-e17",
      difficulty: "medio",
      question: "Na mediação familiar, o que distingue a 'mediação transformativa' (Bush & Folger) e a 'mediação circular-narrativa' (Sara Cobb) de uma abordagem puramente voltada ao acordo célere?",
      options: [
        "Priorizam empoderamento, reconhecimento mútuo e ressignificação das narrativas além do acordo.",
        "Focam apenas na assinatura rápida da ata de audiência para cumprir metas numéricas do fórum.",
        "Excluem a comunicação emocional das sessões tratando somente de planilhas de pensão alimentícia.",
        "Permitem ao mediador impor cláusulas obrigatórias de guarda quando o diálogo fica tenso."
      ],
      correctIndex: 0,
      explanation: "Enquanto modelos meramente satisfativos miram primordialmente fechar um acordo rápido, a mediação transformativa (empoderamento e reconhecimento mútuo) e a circular-narrativa (desconstrução de histórias rígidas de culpabilização) atuam sobre a qualidade relacional da família, gerando acordos mais sustentáveis no médio e longo prazo."
    },
    {
      id: "jur-teoria-familia-direito-e18",
      difficulty: "medio",
      question: "Durante um estudo psicossocial de guarda, um dos genitores solicita gravar secretamente ou com celular a entrevista psicológica realizada pelo perito do juízo para usar contra o ex-cônjuge. Qual conduta ética deve nortear o psicólogo?",
      options: [
        "Permitir gravações informais irrestritas pelos litigantes para incentivar a transparência nas redes.",
        "Vedar gravações unilaterais que comprometam o sigilo e o enquadre, esclarecendo os limites do método.",
        "Interromper permanentemente o processo judicial requerendo prisão por desacato do requerente.",
        "Gravar a entrevista no celular pessoal do psicólogo e enviar o áudio diretamente aos dois advogados."
      ],
      correctIndex: 1,
      explanation: "Gravações unilaterais feitas por litigantes ameaçam o sigilo profissional, expõem intimidade de crianças e terceiros e distorcem o setting técnico da avaliação psicológica (Res. CFP nº 08/2010 e Código de Ética). O psicólogo deve esclarecer o enquadre desde o início e registrar formalmente nos autos qualquer intercorrência relevante."
    },
    {
      id: "jur-teoria-familia-direito-e19",
      difficulty: "dificil",
      question: "No relatório de 2023 da Relatoria Especial da ONU sobre Violência contra Mulheres e Meninas (Reem Alsalem) acerca de custódia e 'alienação parental', qual alerta central converge com as Notas Técnicas do Conselho Federal de Psicologia (CFP) no Brasil?",
      options: [
        "A recomendação de criminalizar mães que solicitem revisão de visitas diante de medo dos filhos.",
        "O reconhecimento da 'SAP' como categoria diagnóstica provisória para casos de guarda compartilhada.",
        "A denúncia de que o rótulo pseudocientífico silencia abusos e transfere guarda a agressores.",
        "A proposta de substituir psicólogos judiciais por sistemas automatizados de cálculo de convivência."
      ],
      correctIndex: 2,
      explanation: "O relatório da Relatoria Especial da ONU (A/HRC/53/36, 2023) e as Notas Técnicas do CFP (2022/2023) convergem ao denunciar o uso do constructo pseudocientífico de 'alienação parental' como mecanismo de desqualificação de denúncias de violência doméstica e abuso sexual infantil, produzindo decisões judiciais que expõem crianças e mães a grave risco."
    },
    {
      id: "jur-teoria-familia-direito-e20",
      difficulty: "dificil",
      question: "Um psicólogo de Vara de Família analisa um caso em que uma adolescente de 13 anos se recusa a visitar o pai após anos de ausência paterna seguida de uma ação judicial súbita pedindo 'reversão de guarda por alienação parental'. Qual leitura clínica-jurídica demonstra maior rigor técnico?",
      options: [
        "Confirmar alienação parental automaticamente porque a mãe não obrigou a jovem a entrar no carro.",
        "Propor 'terapia de reconexão forçada' isolando a adolescente da mãe por noventa dias consecutivos.",
        "Concluir que a adolescente perdeu definitivamente qualquer possibilidade futura de vínculo paterno.",
        "Compreender a recusa pela história de distanciamento real, propondo aproximação gradual respeitosa."
      ],
      correctIndex: 3,
      explanation: "Na literatura forense contemporânea (Johnston; Kelly; Brito), a resistência infantil ou adolescente ao convívio parental possui etiologia multifatorial — incluindo afastamento prévio do próprio genitor, rigidez parental ou medo legítimo ('rejeição justificada'). Impor reversões bruscas ou terapias coercitivas viola o superior interesse e agrava traumas; o caminho técnico é avaliar a história real e eventual aproximação gradual com suporte."
    },
    {
      id: "jur-teoria-familia-direito-e21",
      difficulty: "dificil",
      question: "Por que a doutrina crítica em Psicologia Jurídica (Leila Torraca de Brito; Fernanda Otoni) questiona propostas de 'terapias de desalienação' ou 'reversão terapêutica compulsória' (inspiradas na antiga 'terapia da ameaça' de Richard Gardner) determinadas judicialmente?",
      options: [
        "Porque carecem de evidência, violam autonomia e éticas clínicas e causam trauma por ruptura forçada.",
        "Porque terapias familiares compulsórias são regulamentadas apenas para municípios litorâneos.",
        "Porque o Código de Ética permite impor psicoterapia forçada apenas quando há contrato particular.",
        "Porque tais intervenções exigem tempo excessivamente longo nos atendimentos ambulatoriais do SUS."
      ],
      correctIndex: 0,
      explanation: "Intervenções coercitivas de 'reversão' ou corte abrupto do vínculo com o cuidador primário (como a 'threat therapy' proposta por Gardner) não possuem validação científica, contrariam a ética da psicoterapia (que requer vínculo voluntário e respeito ao sujeito) e podem configurar violência institucional e trauma grave para crianças e adolescentes."
    },
    {
      id: "jur-teoria-familia-direito-e22",
      difficulty: "dificil",
      question: "Em uma ação de guarda de criança de 4 anos envolvendo alegações recíprocas de negligência e forte hostilidade entre os ex-cônjuges, qual critério metodológico deve orientar a decisão do psicólogo sobre realizar ou não uma entrevista conjunta dos genitores?",
      options: [
        "Realizar entrevista conjunta obrigatoriamente em 100% dos casos para observar o conflito ao vivo.",
        "Avaliar antes segurança, ausência de violência/coerção e utilidade técnica, priorizando escuta separada.",
        "Jamais entrevistar qualquer genitor individualmente para evitar acusações de parcialidade técnica.",
        "Convidar a criança de 4 anos para permanecer na sala durante a discussão adulta sobre a separação."
      ],
      correctIndex: 1,
      explanation: "A escolha dos procedimentos é prerrogativa técnica do psicólogo (Res. CFP nº 17/2012). Em litígios familiares, entrevistas individuais iniciais são essenciais para rastrear violência doméstica, assimetrias de poder e intimidação; encontros conjuntos só ocorrem se houver segurança física/emocional e clara utilidade avaliativa — jamais expondo a criança a confrontos adultos."
    },
    {
      id: "jur-teoria-familia-direito-e23",
      difficulty: "dificil",
      question: "Na interface entre a Lei nº 14.713/2023 (que veda guarda compartilhada diante de probabilidade de risco de violência doméstica) e o trabalho do psicólogo nas Varas de Família, qual responsabilidade técnica ganha destaque no estudo psicossocial?",
      options: [
        "Desconsiderar relatos de violência doméstica alegando que pertencem somente às varas criminais.",
        "Aguardar o trânsito em julgado de sentença penal condenatória antes de mencionar riscos no laudo.",
        "Rastrear indicadores relacionais de violência e coerção, articulando proteção sem exigir condenação.",
        "Indicar guarda compartilhada como forma pedagógica de pacificar o agressor doméstico no processo."
      ],
      correctIndex: 2,
      explanation: "A Lei nº 14.713/2023 dispensa condenação penal definitiva, bastando elementos que evidenciem probabilidade de risco de violência doméstica ou familiar para afastar a guarda compartilhada. Isso exige do psicólogo nas Varas de Família competência técnica para identificar dinâmicas de controle coercitivo e violência de gênero, evitando decisões que perpetuem o risco sob o manto da 'coparentalidade'."
    },
    {
      id: "jur-teoria-familia-direito-e24",
      difficulty: "dificil",
      question: "Na avaliação psicológica em ações de reconhecimento de 'filiação socioafetiva' ou 'multiparentalidade' (Tema 622 do STF), qual elemento subjetivo-relacional constitui o eixo central da investigação psicossocial?",
      options: [
        "A demonstração de compatibilidade genética superior a 99% entre o adulto requerente e o jovem.",
        "A comprovação de renda superior do pai ou mãe socioafetivo frente aos genitores biológicos.",
        "A formalização prévia de casamento civil entre os adultos envolvidos por mais de dez anos.",
        "A existência consolidada de posse do estado de filho, afeto recíproco e cuidado cotidiano contínuo."
      ],
      correctIndex: 3,
      explanation: "O reconhecimento da parentalidade socioafetiva e da multiparentalidade baseia-se na 'posse do estado de filho' — vínculo afetivo duradouro, público, recíproco e estruturado no cuidado cotidiano (nome, trato e fama). O estudo psicossocial investiga a autenticidade e a solidez desse vínculo no melhor interesse da criança ou adolescente."
    },
    {
      id: "jur-teoria-familia-direito-e25",
      difficulty: "dificil",
      question: "Em um processo de família, o juiz solicita ao psicólogo que faça 'acompanhamento psicológico quinzenal da família durante um ano' simultaneamente ao envio de relatórios mensais opinando sobre quem deve ficar com a guarda. Qual dilema ético-profissional surge nessa determinação?",
      options: [
        "Confusão entre intervenção psicoterapêutica e avaliação pericial, exigindo delimitar papéis.",
        "Inexistência de conflito ético, pois psicoterapia e perícia compartilham exatamente o mesmo sigilo.",
        "Impedimento apenas financeiro, solucionável mediante acréscimo de honorários periciais no processo.",
        "Obrigatoriedade legal de o psicólogo do tribunal substituir os serviços da RAPS no município."
      ],
      correctIndex: 0,
      explanation: "Misturar acompanhamento psicoterapêutico contínuo com a função pericial avaliativa para decisão de guarda viola a Resolução CFP nº 08/2010 (art. 10) e destrói o enquadre de confiança terapêutica. Cabe ao psicólogo esclarecer formalmente ao juízo essa incompatibilidade ética, sugerindo encaminhamento terapêutico à rede externa enquanto o trabalho judicial mantém foco delimitado."
    },
    {
      id: "jur-teoria-familia-direito-e26",
      difficulty: "dificil",
      question: "De acordo com as Referências Técnicas do CREPOP/CFP para atuação nas Varas de Família, qual postura crítica o psicólogo deve sustentar frente à 'cultura do litígio' nos processos de guarda e convivência?",
      options: [
        "Reforçar teses acusatórias das partes para acelerar a produção de provas contra o genitor adversário.",
        "Promover intervenções reflexivas que favoreçam diálogo, rede de proteção e foco na infância.",
        "Recusar a elaboração de estudos psicossociais propondo que todos os casos voltem ao casamento.",
        "Omitir eventuais fatores de risco grave nos relatórios para estimular acordos rápidos a todo custo."
      ],
      correctIndex: 1,
      explanation: "As Referências Técnicas do CREPOP/CFP propõem que o psicólogo não alimente a espiral adversarial de culpabilização mútua; sem negligenciar riscos reais de violência, sua escuta qualificada busca desconstruir binarismos, valorizar competências parentais, articular a rede territorial e reposicionar o superior interesse de crianças e adolescentes no centro do cuidado."
    }
  ]);

  // =========================================================================
  // 4. CRIMINOLOGIA CRÍTICA, CÁRCERE & JUSTIÇA RESTAURATIVA (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-teoria-criminologia", [
    {
      id: "jur-teoria-criminologia-e01",
      difficulty: "facil",
      question: "Na história da Criminologia, qual autor italiano do século XIX formulou a teoria positivista do 'criminoso nato', buscando explicar o crime por supostos traços biológicos e atávicos?",
      options: [
        "Alessandro Baratta.",
        "Howard Zehr.",
        "Cesare Lombroso.",
        "Erving Goffman."
      ],
      correctIndex: 2,
      explanation: "Cesare Lombroso ('O Homem Delinquente', 1876) fundou a Antropologia Criminal Positivista associando a criminalidade a supostos estigmas anatômicos e regressões atávicas — paradigma cientificamente refutado e fortemente criticado pela Criminologia Crítica por legitimar racismo científico e controle social."
    },
    {
      id: "jur-teoria-criminologia-e02",
      difficulty: "facil",
      question: "Na obra clássica 'Criminologia Crítica e Crítica do Direito Penal', qual jurista e sociólogo italiano sistematizou a crítica radical à ideologia da defesa social e às funções reprodutoras de desigualdade do sistema penal?",
      options: [
        "Raffaele Garofalo.",
        "Cesare Beccaria.",
        "Hans Eysenck.",
        "Alessandro Baratta."
      ],
      correctIndex: 3,
      explanation: "Alessandro Baratta (1933–2002) é um dos maiores expoentes da Criminologia Crítica, demonstrando que o sistema penal não protege igualmente todos os bens jurídicos, mas atua de modo seletivo reproduzindo desigualdades de classe e estigmatizando populações marginalizadas."
    },
    {
      id: "jur-teoria-criminologia-e03",
      difficulty: "facil",
      question: "Em 'Vigiar e Punir', Michel Foucault utiliza o projeto arquitetônico do 'Panóptico' (de Jeremy Bentham) como metáfora central de qual mecanismo característico da prisão moderna?",
      options: [
        "A vigilância permanente e assimétrica que induz a autodisciplina e a docilização dos corpos.",
        "O modelo comunitário aberto voltado à livre circulação e à mediação restaurativa de conflitos.",
        "A arquitetura hospitalar humanizada criada pela Reforma Psiquiátrica no final do século XX.",
        "O sistema jurídico democrático baseado na extinção de qualquer controle estatal disciplinar."
      ],
      correctIndex: 0,
      explanation: "No Panóptico analisado por Foucault, o sujeito sente-se potencialmente observado a todo instante sem saber quando está sendo vigiado, internalizando a vigilância e tornando-se princípio de sua própria sujeição — matriz do poder disciplinar que atravessa prisões, escolas, fábricas e hospitais."
    },
    {
      id: "jur-teoria-criminologia-e04",
      difficulty: "facil",
      question: "Na Teoria do Etiquetamento (Labeling Approach), qual distinção conceitual foi introduzida por Edwin Lemert para explicar os efeitos subjetivos da rotulação penal?",
      options: [
        "Crime hediondo versus contravenção administrativa leve.",
        "Desvio primário (ato inicial) versus desvio secundário (identidade reorganizada pelo rótulo).",
        "Pena pecuniária direta versus medida protetiva cível.",
        "Inimputabilidade absoluta versus semi-imputabilidade clínica."
      ],
      correctIndex: 1,
      explanation: "Edwin Lemert distinguiu o desvio primário (conduta transgressora episódica, muitas vezes sem grande repercussão identitária) do desvio secundário, que surge quando a reação social e o rótulo punitivo ('criminoso', 'ex-presidiário') levam o sujeito a reorganizar sua identidade e trajetória sob o estigma."
    },
    {
      id: "jur-teoria-criminologia-e05",
      difficulty: "facil",
      question: "Qual resolução do Conselho Nacional de Justiça (CNJ) instituiu a Política Nacional de Justiça Restaurativa no âmbito do Poder Judiciário brasileiro?",
      options: [
        "Resolução CNJ nº 125/2010.",
        "Resolução CNJ nº 487/2023.",
        "Resolução CNJ nº 225/2016.",
        "Resolução CNJ nº 213/2015."
      ],
      correctIndex: 2,
      explanation: "A Resolução CNJ nº 225/2016 estabeleceu a Política Nacional de Justiça Restaurativa no Judiciário brasileiro, definindo seus princípios (corresponsabilidade, reparação dos danos, atendimento às necessidades de todos os envolvidos, voluntariedade e confidencialidade) e fomentando núcleos especializados nos tribunais."
    },
    {
      id: "jur-teoria-criminologia-e06",
      difficulty: "facil",
      question: "De acordo com Howard Zehr, quais são os três pilares fundamentais que estruturam as práticas da Justiça Restaurativa?",
      options: [
        "Isolamento disciplinar, retribuição proporcional e vigilância eletrônica contínua.",
        "Exame criminológico, classificação biométrica e agravamento automático das penas.",
        "Confissão policial, audiência sumária fechada e exclusão completa da comunidade.",
        "Foco nos danos e necessidades, obrigações de responsabilização e engajamento das partes."
      ],
      correctIndex: 3,
      explanation: "Howard Zehr sintetiza a Justiça Restaurativa em três pilares interdependentes: (1) reconhecer os danos causados e as necessidades de vítimas, ofensores e comunidade; (2) compreender as obrigações que derivam desses danos para responsabilizar ativamente quem causou o mal; e (3) engajar democraticamente as partes interessadas na construção de soluções."
    },
    {
      id: "jur-teoria-criminologia-e07",
      difficulty: "facil",
      question: "Qual resolução do Conselho Federal de Psicologia (CFP) marcou historicamente o debate ético brasileiro sobre a atuação do psicólogo no sistema prisional e a crítica ao caráter preditivo-punitivo do exame criminológico?",
      options: [
        "Resolução CFP nº 12/2011.",
        "Resolução CFP nº 01/1999.",
        "Resolução CFP nº 11/2018.",
        "Resolução CFP nº 31/2022."
      ],
      correctIndex: 0,
      explanation: "A Resolução CFP nº 12/2011 regulamentou a atuação da(o) psicóloga(o) no âmbito do sistema prisional sob a ótica dos Direitos Humanos e gerou amplo debate jurídico-ético ao vedar a elaboração de prognósticos criminológicos de reincidência e a aferição de periculosidade (mesmo após disputas judiciais sobre seu art. 4º, seus princípios éticos seguem referência central no CREPOP/CFP)."
    },
    {
      id: "jur-teoria-criminologia-e08",
      difficulty: "facil",
      question: "No âmbito das normativas internacionais da ONU que orientam a atuação ética em prisões, o que estabelecem as chamadas 'Regras de Mandela' (2015) sobre o isolamento solitário prolongado (superior a 15 dias consecutivos)?",
      options: [
        "Recomendam-no como intervenção psicológica eficaz para tratar depressão em pessoas presas.",
        "Proíbem-no expressamente, equiparando o isolamento solitário prolongado à tortura ou maus-tratos.",
        "Autorizam sua aplicação indefinida mediante simples assinatura de um psicólogo prisional.",
        "Restringem sua proibição apenas a presos de países europeus, sem aplicabilidade no Brasil."
      ],
      correctIndex: 1,
      explanation: "As Regras Mínimas das Nações Unidas para o Tratamento de Presos (Regras de Mandela, revisadas em 2015 — Regra 43 e 44) proíbem categoricamente o isolamento solitário indefinido ou prolongado (acima de 15 dias consecutivos), reconhecendo seus efeitos psíquicos devastadores e vedando a participação de profissionais de saúde na validação de punições disciplinares."
    },
    {
      id: "jur-teoria-criminologia-e09",
      difficulty: "facil",
      question: "Na prática da Justiça Restaurativa (como nos Círculos de Construção de Paz sistematizados por Kay Pranis), qual é o papel do facilitador (frequentemente psicólogo ou profissional capacitado)?",
      options: [
        "Atuar como juiz informal decidindo qual punição patrimonial o ofensor deverá pagar à vítima.",
        "Realizar diagnóstico psicopatológico público de cada participante durante a abertura do círculo.",
        "Sustentar um espaço seguro, horizontal e ético de diálogo, sem impor soluções às partes.",
        "Pressionar a vítima a declarar perdão imediato para encerrar o procedimento na primeira sessão."
      ],
      correctIndex: 2,
      explanation: "Nos Círculos de Construção de Paz (Kay Pranis; Res. CNJ nº 225/2016), o facilitador não julga, não prescreve terapia nem impõe soluções: sua função é cuidar do preparo (pré-círculos), da segurança emocional, da escuta igualitária e da voluntariedade para que os participantes construam sentidos e pactos restaurativos possíveis."
    },
    {
      id: "jur-teoria-criminologia-e10",
      difficulty: "medio",
      question: "Em seu curso 'Os Anormais' (1974–1975), Michel Foucault analisa a formação histórica do exame psiquiátrico-psicológico penal. Qual crítica central o filósofo formula sobre os laudos que buscam a 'periculosidade' do sujeito?",
      options: [
        "Afirma que tais exames são neutros e puramente descritivos, sem qualquer efeito sobre a pena.",
        "Sustenta que a perícia penal eliminou completamente os juízos morais dos tribunais europeus.",
        "Defende ampliar o diagnóstico de 'periculosidade' para prevenir delitos antes mesmo de ocorrerem.",
        "Mostra que fabricam um 'duplo' psicológico-moral do crime, punindo o que o sujeito 'é', não o ato."
      ],
      correctIndex: 3,
      explanation: "Em 'Os Anormais', Foucault demonstra que a perícia de periculosidade opera uma 'duplicação do delito': transfere o foco do ato tipificado em lei para uma série de traços biográficos e morais ('preguiçoso', 'desajustado', 'perigoso'), permitindo punir o indivíduo por sua suposta natureza e fundindo poder judiciário e saber normalizador."
    },
    {
      id: "jur-teoria-criminologia-e11",
      difficulty: "medio",
      question: "Na perspectiva de Donald Clemmer sobre a 'prisionalização', quais fatores costumam intensificar a assimilação da cultura carcerária e agravar as dificuldades de retorno à vida em liberdade?",
      options: [
        "Penas longas, isolamento dos vínculos familiares externos e alta precariedade institucional.",
        "Acesso contínuo à educação formal, manutenção de visitas afetivas e atenção na RAPS/SUS.",
        "Participação em oficinas culturais e acompanhamento por equipes de saúde da PNAISP.",
        "Cumprimento de alternativas penais em meio aberto junto à comunidade e à família de origem."
      ],
      correctIndex: 0,
      explanation: "Donald Clemmer identificou que o grau de prisionalização é tanto maior quanto mais longa a pena, mais intenso o rompimento com relações externas (família, trabalho, comunidade) e mais rígido ou violento o ambiente carcerário — reforçando a urgência de preservação de vínculos e políticas de desencarceramento."
    },
    {
      id: "jur-teoria-criminologia-e12",
      difficulty: "medio",
      question: "O que estabelece a Política Nacional de Atenção Integral à Saúde das Pessoas Privadas de Liberdade no Sistema Prisional (PNAISP — Portaria Interministerial MS/MJ nº 1/2014) quanto ao modelo de assistência à saúde mental dentro das prisões?",
      options: [
        "Subordina os psicólogos e médicos diretamente à disciplina penitenciária, revogando o sigilo.",
        "Insere equipes de Atenção Primária Prisional (eAPP) no SUS articuladas ao matriciamento da RAPS.",
        "Restringe o atendimento em saúde mental exclusivamente à medicalização contínua de emergência.",
        "Determina que apenas pessoas já condenadas em definitivo podem receber cuidados psicológicos."
      ],
      correctIndex: 1,
      explanation: "A PNAISP inclui toda a população privada de liberdade (presos provisórios e condenados) no SUS por meio das equipes de Atenção Primária Prisional (eAPP), integradas à RAPS e guiadas pela Reforma Psiquiátrica, pelo sigilo clínico e pela redução de danos."
    },
    {
      id: "jur-teoria-criminologia-e13",
      difficulty: "medio",
      question: "No âmbito das Audiências de Custódia (Resolução CNJ nº 213/2015), qual é o papel dos psicólogos que integram o Serviço de Atendimento à Pessoa Custodiada (APEC)?",
      options: [
        "Realizar interrogatório prévio para obter confissão antes da entrada na sala do magistrado.",
        "Emitir laudo preditivo de periculosidade recomendando a conversão da prisão em preventiva.",
        "Acolher demandas psicossociais, detectar vulnerabilidades/tortura e articular proteção na rede.",
        "Substituir a Defensoria Pública na formulação de pedidos jurídicos de relaxamento da prisão."
      ],
      correctIndex: 2,
      explanation: "O serviço APEC nas Audiências de Custódia atua na lógica de proteção social e prevenção à tortura: realiza escuta qualificada e voluntária (sem invadir o mérito penal nem produzir prova contra o custodiado), identifica situações de vulnerabilidade (saúde mental, uso de drogas, situação de rua, gestação/maternidade) e articula encaminhamentos à rede SUS/SUAS."
    },
    {
      id: "jur-teoria-criminologia-e14",
      difficulty: "medio",
      question: "Em 'Outsiders' (1963), Howard Becker analisa os 'empreendedores morais' no contexto da Teoria do Etiquetamento (Labeling Approach). Quem são esses agentes e qual sua relação com a criminalização?",
      options: [
        "Psicólogos prisionais que atuam exclusivamente na mediação de conflitos entre familiares.",
        "Pessoas presas que organizam cooperativas de trabalho artesanal no interior de penitenciárias.",
        "Pesquisadores universitários que rejeitam a existência de normas penais em qualquer sociedade.",
        "Grupos de poder que promovem cruzadas morais criando regras e definindo quem será rotulado."
      ],
      correctIndex: 3,
      explanation: "Para Howard Becker, o desvio não é qualidade intrínseca de um ato, mas consequência da aplicação de regras por outros. Os 'empreendedores morais' (criadores e aplicadores de normas) mobilizam pânicos morais e interesses políticos para estabelecer leis que criminalizam seletivamente certos grupos sociais."
    },
    {
      id: "jur-teoria-criminologia-e15",
      difficulty: "medio",
      question: "As chamadas 'Regras de Bangkok' da ONU (2010), frequentemente citadas pela Psicologia Jurídica e pela Criminologia Feminista, tratam especificamente de qual público no sistema de justiça criminal?",
      options: [
        "Mulheres presas e medidas não privativas de liberdade para mulheres infratoras.",
        "Exclusivamente homens idosos cumprindo penas em penitenciárias federais de segurança máxima.",
        "Peritos criminais laboratoriais encarregados de exames de balística e toxicologia forense.",
        "Empresas privadas contratadas para construir e administrar cadeias públicas municipais."
      ],
      correctIndex: 0,
      explanation: "As Regras de Bangkok da ONU estabelecem parâmetros específicos de direitos humanos para mulheres em conflito com a lei, priorizando medidas alternativas ao cárcere (sobretudo para gestantes e mães de crianças), atenção integral à saúde física e mental, enfrentamento à violência de gênero e proibição de práticas degradantes como revistas vexatórias e uso de algemas no parto."
    },
    {
      id: "jur-teoria-criminologia-e16",
      difficulty: "medio",
      question: "Na crítica de Alessandro Baratta à 'ideologia da defesa social', qual mito sustentado pelo sistema penal tradicional é desmontado pela Criminologia Crítica?",
      options: [
        "A noção de que o cárcere gera sofrimento psíquico e estigmatização social após a soltura.",
        "A ideia de que a lei penal protege igualmente a todos e que o crime é simples erro individual.",
        "A constatação de que a desigualdade racial influencia as taxas de prisão provisória no país.",
        "O entendimento de que políticas públicas sociais previnem violências melhor do que o cárcere."
      ],
      correctIndex: 1,
      explanation: "Baratta desmonta os princípios da ideologia da defesa social (legitimidade, bem e mal, culpabilidade, igualdade e interesse social), evidenciando que o Direito Penal aplica-se de forma profundamente desigual, criminalizando condutas típicas de grupos subalternos enquanto imuniza ou atenua danos sociais graves praticados por grupos poderosos."
    },
    {
      id: "jur-teoria-criminologia-e17",
      difficulty: "medio",
      question: "Na metodologia dos Círculos Restaurativos (Res. CNJ nº 225/2016; Howard Zehr), qual é a importância ética da etapa de 'pré-círculo' (encontros individuais preparatórios antes do encontro conjunto)?",
      options: [
        "Convencer coercitivamente a vítima a desistir de qualquer medida protetiva judicial em curso.",
        "Aplicar testes projetivos nos participantes para excluir pessoas com baixa escolaridade formal.",
        "Acolher individualmente, verificar voluntariedade/segurança e avaliar se o encontro é indicado.",
        "Redigir antecipadamente o acordo final para que as partes apenas assinem no dia do círculo."
      ],
      correctIndex: 2,
      explanation: "O pré-círculo é etapa técnica indispensável na Justiça Restaurativa: permite escuta acolhedora individual, esclarece princípios (confidencialidade e voluntariedade), identifica riscos de revitimização ou coerção e verifica se há condições reais — inclusive responsabilização mínima do ofensor — para realizar o círculo conjunto com segurança."
    },
    {
      id: "jur-teoria-criminologia-e18",
      difficulty: "medio",
      question: "Na atuação do psicólogo no sistema prisional segundo as Referências Técnicas do CREPOP/CFP (2021), qual fenômeno atinge também os familiares — sobretudo mães, esposas e filhas — das pessoas privadas de liberdade?",
      options: [
        "Acesso prioritário imediato a programas habitacionais e isenção integral de transporte público.",
        "Imunidade institucional absoluta contra qualquer forma de estigma comunitário ou laboral.",
        "Participação decisória formal nas comissões disciplinares internas das unidades prisionais.",
        "A chamada 'pena secundária' (estigma, sobrecarga financeira, desgaste psíquico e revistas abusivas)."
      ],
      correctIndex: 3,
      explanation: "A pena de prisão transborda os muros carcerários (princípio constitucional da intranscendência violado na prática), impondo aos familiares — majoritariamente mulheres negras — empobrecimento, longas filas, estigma social e revistas vexatórias. A Psicologia Prisional crítica acolhe essas redes e defende a dignidade das visitas."
    },
    {
      id: "jur-teoria-criminologia-e19",
      difficulty: "dificil",
      question: "Na análise histórica brasileira da Criminologia Crítica (Juliana Borges; Vera Malaguti Batista), como a 'guerra às drogas' se articula ao conceito de seletividade penal e encarceramento em massa?",
      options: [
        "Opera via critérios policiais subjetivos entre 'usuário' e 'traficante', encarcerando negros e pobres.",
        "Aplica penas estatisticamente idênticas em todas as faixas de renda e bairros das capitais.",
        "Reduziu drasticamente a população carcerária brasileira nas últimas duas décadas de vigência.",
        "Substituiu integralmente a lógica punitiva por cuidado territorial na RAPS e redução de danos."
      ],
      correctIndex: 0,
      explanation: "Estudos criminológicos brasileiros demonstram que a ausência de critérios objetivos historicamente permitiu que a distinção entre porte para uso e tráfico (Lei nº 11.343/2006) fosse filtrada por marcadores raciais e territoriais, convertendo a 'guerra às drogas' no principal vetor do encarceramento em massa de jovens e mulheres negras e periféricas."
    },
    {
      id: "jur-teoria-criminologia-e20",
      difficulty: "dificil",
      question: "Diante da Lei nº 14.843/2024 (que ampliou a exigência legal de exame criminológico para progressão de regime na execução penal), qual conduta de um psicólogo prisional equilibra o cumprimento do dever funcional com o rigor ético da Res. CFP nº 06/2019 e do Código de Ética?",
      options: [
        "Atestar 'alto risco de reincidência' por precaução administrativa sempre que o crime for grave.",
        "Elaborar análise situada do percurso atual, rede e saúde, recusando prognósticos de periculosidade.",
        "Emitir parecer favorável ou contrário baseando-se apenas na leitura da folha de antecedentes criminais.",
        "Copiar automaticamente pareceres padrão idênticos para todos os presos da mesma galeria."
      ],
      correctIndex: 1,
      explanation: "Mesmo sob exigência judicial do exame criminológico, o Código de Ética e a ciência psicológica (CREPOP/CFP) vedam rotulações deterministas de 'periculosidade' e previsões infundadas de delitos futuros. O documento técnico deve situar-se no presente — examinando condições institucionais, saúde mental, vínculos familiares, projetos de vida e necessidades de suporte na reintegração — explicitando os limites científicos da Psicologia."
    },
    {
      id: "jur-teoria-criminologia-e21",
      difficulty: "dificil",
      question: "Em 'Estigma: notas sobre a manipulação da identidade deteriorada', Erving Goffman analisa os efeitos da marca institucional sobre pessoas egressas da prisão ou de manicômios. Como essa categoria sociopsicológica ilumina os desafios pós-cárcere?",
      options: [
        "Demonstra que o cumprimento da pena apaga instantaneamente o descrédito social ao deixar o presídio.",
        "Afirma que o estigma é um traço biológico hereditário imune às relações sociais e de trabalho.",
        "Mostra que a marca de 'ex-detento' reduz o sujeito ao delito, gerando exclusão laboral e reincidência.",
        "Sustenta que o estigma só afeta pessoas que nunca tiveram passagem por instituições totais."
      ],
      correctIndex: 2,
      explanation: "Para Goffman, o estigma converte um atributo desacreditado em identidade mestra que eclipsa todas as demais qualidades do sujeito. No pós-cárcere, a marca de 'egresso' fecha portas de emprego, moradia e sociabilidade, realimentando vulnerabilidades e confirmando os alertas do Labeling Approach sobre a função criminógena da prisão."
    },
    {
      id: "jur-teoria-criminologia-e22",
      difficulty: "dificil",
      question: "A Resolução CNJ nº 487/2023 (Política Antimanicomial do Poder Judiciário) estabeleceu o fechamento progressivo dos Hospitais de Custódia e Tratamento Psiquiátrico (HCTPs) no Brasil. Qual papel estratégico cabe às Equipes de Avaliação e Acompanhamento de Medidas Terapêuticas Aplicáveis à Pessoa com Transtorno Mental em Conflito com a Lei (EAP) do SUS nesse processo?",
      options: [
        "Manter internações perpétuas em novos hospitais psiquiátricos fechados sob gestão policial.",
        "Diagnosticar periculosidade incurável para impedir o retorno do usuário ao convívio comunitário.",
        "Substituir os magistrados criminais na decretação de sentenças absolutórias impróprias.",
        "Conectar Justiça e RAPS, construindo Projetos Terapêuticos Singulares e desinstitucionalização segura."
      ],
      correctIndex: 3,
      explanation: "Instituídas pelo Ministério da Saúde (Portaria nº 94/2014) e centrais na Res. CNJ nº 487/2023, as equipes EAP atuam como dispositivo conector entre o Judiciário e a RAPS/SUS, subsidiando medidas de cuidado em liberdade, acompanhando Projetos Terapêuticos Singulares (PTS) e viabilizando a desinstitucionalização responsável de pessoas com sofrimento psíquico."
    },
    {
      id: "jur-teoria-criminologia-e23",
      difficulty: "dificil",
      question: "Na atuação do psicólogo em Centrais Integradas de Alternativas Penais (CIAP — modelo fomentado pelo CNJ/MJSP), qual mudança paradigmática diferencia o acompanhamento das alternativas penais da simples fiscalização punitiva?",
      options: [
        "Alia responsabilização com escuta psicossocial, grupos reflexivos e acesso a direitos na rede.",
        "Limita o papel do psicólogo a carimbar mensalmente folhas de frequência sem escuta qualificada.",
        "Substitui todas as políticas do SUAS por sanções financeiras revertidas ao orçamento prisional.",
        "Condiciona a liberdade do cumpridor à realização obrigatória de psicoterapia psicanalítica."
      ],
      correctIndex: 0,
      explanation: "Na Política Nacional de Alternativas Penais, as equipes multidisciplinares das CIAPs atuam para além do controle cartorial: realizam acolhimento singular, identificam demandas sociais e de saúde, conduzem grupos reflexivos (como em casos de violência ou trânsito) e promovem responsabilização cidadã em liberdade com menor dano social."
    },
    {
      id: "jur-teoria-criminologia-e24",
      difficulty: "dificil",
      question: "Sobre a questão do suicídio e da autoagressão no sistema prisional brasileiro, qual análise psicossocial é sustentada pela Psicologia Jurídica e pela Saúde Coletiva?",
      options: [
        "Trata-se exclusivamente de simulação manipulativa voltada a obter transferência de unidade penal.",
        "Resulta da interação entre vulnerabilidades prévias e fatores carcerários (isolamento, violência, abandono).",
        "A prevenção mais eficaz consiste em transferir imediatamente a pessoa para cela solitária sem visitas.",
        "O fenômeno restringe-se estatisticamente a presos com mais de dez anos de cumprimento de pena."
      ],
      correctIndex: 1,
      explanation: "A OMS e a literatura em saúde prisional apontam risco acentuado de suicídio sobretudo nos primeiros dias/semanas de cárcere, no isolamento solitário e após rupturas afetivas. A prevenção ética rejeita o isolamento punitivo e exige escuta qualificada pela equipe de saúde (PNAISP/RAPS), manejo de crise humanizado e fortalecimento de vínculos."
    },
    {
      id: "jur-teoria-criminologia-e25",
      difficulty: "dificil",
      question: "Um psicólogo lotado em unidade prisional é pressionado pela direção a fornecer informações sigilosas relatadas por um detento em atendimento clínico de saúde mental (PNAISP) para instruir um procedimento disciplinar interno (falta grave). Como o profissional deve agir segundo o Código de Ética e as Regras de Mandela?",
      options: [
        "Entregar o prontuário clínico integralmente à direção em obediência à hierarquia administrativa.",
        "Relatar apenas metade das confidências clínicas como solução intermediária de colaboração.",
        "Resguardar o sigilo clínico e recusar uso punitivo do cuidado, mantendo separação entre saúde e disciplina.",
        "Encerrar definitivamente o serviço de saúde mental na prisão para evitar novos conflitos éticos."
      ],
      correctIndex: 2,
      explanation: "Tanto o Código de Ética Profissional do Psicólogo (art. 9º) quanto as Regras de Mandela (Regras 25, 32 e 46) exigem absoluta independência clínica e sigilo médico-psicológico no cuidado em saúde intramuros. O profissional de saúde não pode atuar como agente disciplinar nem utilizar confidências terapêuticas para fundamentar sanções punitivas."
    },
    {
      id: "jur-teoria-criminologia-e26",
      difficulty: "dificil",
      question: "No campo da saúde do trabalhador no sistema prisional, qual análise a Psicologia Jurídica e do Trabalho realiza acerca do adoecimento mental dos policiais penais e das equipes técnicas?",
      options: [
        "O sofrimento desses trabalhadores decorre apenas de fragilidade individual prévia ao concurso.",
        "A arquitetura carcerária afeta psicologicamente apenas os detentos, preservando os servidores.",
        "A solução consiste em ampliar o endurecimento disciplinar para reduzir a ansiedade laboral.",
        "O ambiente prisional gera 'prisionização secundária', hipervigilância e burnout, pedindo cuidado institucional."
      ],
      correctIndex: 3,
      explanation: "Estudos brasileiros em Psicologia Prisional (como os analisados pelo CREPOP/CFP) evidenciam que o cárcere também adoece quem nele trabalha: exposição crônica à violência, superlotação, estigma social e hipervigilância produzem estresse ocupacional, sofrimento ético e burnout — exigindo políticas de valorização, espaços de escuta e cuidado em saúde mental dos trabalhadores."
    }
  ]);

  // =========================================================================
  // 5. ECA, ACOLHIMENTO, ADOÇÃO & PODER FAMILIAR (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-problema-infancia-eca", [
    {
      id: "jur-problema-infancia-eca-e01",
      difficulty: "facil",
      question: "De acordo com o art. 4º, parágrafo único do Estatuto da Criança e do Adolescente (ECA - Lei nº 8.069/1990), o que compreende a garantia constitucional da 'prioridade absoluta'?",
      options: [
        "Primazia de proteção/socorro, precedência em serviços públicos e preferência orçamentária.",
        "Preferência exclusiva para crianças matriculadas em escolas privadas conveniadas ao Judiciário.",
        "Obrigatoriedade de acolher institucionalmente toda criança pertencente a família de baixa renda.",
        "Atendimento prioritário apenas após esgotadas todas as demais demandas administrativas locais."
      ],
      correctIndex: 0,
      explanation: "O art. 4º do ECA (em consonância com o art. 227 da CF/88) concretiza a prioridade absoluta em quatro dimensões: primazia de receber proteção e socorro em quaisquer circunstâncias; precedência de atendimento nos serviços públicos; preferência na formulação e execução das políticas sociais; e destinação privilegiada de recursos públicos."
    },
    {
      id: "jur-problema-infancia-eca-e02",
      difficulty: "facil",
      question: "Segundo o art. 101, § 2º do ECA (cláusula de reserva de jurisdição), a qual autoridade compete decidir pelo afastamento da criança ou adolescente do convívio familiar e seu encaminhamento ao acolhimento?",
      options: [
        "Ao diretor da escola municipal mediante ata assinada pela coordenação pedagógica.",
        "Exclusivamente à autoridade judiciária, salvo urgência extrema comunicada em até 24 horas.",
        "Ao psicólogo da unidade básica de saúde sem necessidade de controle ou ciência judicial.",
        "Ao delegado de polícia local em caráter definitivo pelo prazo mínimo de dezoito meses."
      ],
      correctIndex: 1,
      explanation: "O art. 101, § 2º do ECA estabelece que o afastamento do convívio familiar é competência exclusiva da autoridade judiciária (cláusula de reserva de jurisdição), assegurando o devido processo legal. Somente em caráter excepcional e urgente o Conselho Tutelar pode efetuar o encaminhamento imediato, devendo comunicar o juiz em até 24 horas."
    },
    {
      id: "jur-problema-infancia-eca-e03",
      difficulty: "facil",
      question: "De acordo com as Orientações Técnicas para os Serviços de Acolhimento (CONANDA/CNAS, 2009), qual é a diferença básica entre as modalidades de acolhimento institucional 'Abrigo Institucional' e 'Casa-Lar'?",
      options: [
        "A Casa-Lar acolhe até 100 crianças sem cuidadores fixos; o Abrigo acolhe apenas recém-nascidos.",
        "O Abrigo Institucional destina-se apenas a adolescentes infratores e a Casa-Lar apenas a idosos.",
        "O Abrigo acolhe até 20 crianças por turnos; a Casa-Lar acolhe até 10 com educador residente.",
        "Ambas exigem construção em modelo de internato isolado longe da área residencial da cidade."
      ],
      correctIndex: 2,
      explanation: "As Orientações Técnicas do CONANDA/CNAS rompem com os antigos mega-orfanatos: o Abrigo Institucional atende pequenos grupos (máximo de 20 acolhidos) em imóveis inseridos na comunidade com educadores em turnos, enquanto a Casa-Lar atende no máximo 10 crianças/adolescentes com ao menos um educador/cuidador residente para favorecer referências afetivas mais contínuas."
    },
    {
      id: "jur-problema-infancia-eca-e04",
      difficulty: "facil",
      question: "Qual instituto previsto no ECA (art. 19-B, incluído pela Lei nº 13.509/2017) permite a pessoas da comunidade estabelecerem vínculos externos de apoio afetivo, cultural ou educacional com crianças e adolescentes acolhidos com remota chance de retorno familiar ou adoção?",
      options: [
        "Guarda alternada compulsória.",
        "Curatela patrimonial extraordinária.",
        "Remissão processual protetiva.",
        "Programa de Apadrinhamento."
      ],
      correctIndex: 3,
      explanation: "O art. 19-B do ECA regulamentou o Programa de Apadrinhamento (afetivo, provedor ou prestador de serviços), voltado prioritariamente a crianças e adolescentes em acolhimento com remota possibilidade de reinserção familiar ou colocação em família adotiva, ampliando referências afetivas comunitárias sem configurar burla ao cadastro de adoção."
    },
    {
      id: "jur-problema-infancia-eca-e05",
      difficulty: "facil",
      question: "No ECA, qual é a diferença central entre os três institutos de colocação em família substituta: Guarda, Tutela e Adoção?",
      options: [
        "Guarda regulariza posse de fato; tutela exige ausência/perda parental; adoção é irrevogável.",
        "Guarda extingue definitivamente o vínculo biológico; adoção é temporária e facilmente revogável.",
        "Tutela dispensa processo judicial e pode ser firmada em cartório por qualquer parente distante.",
        "Os três institutos produzem exatamente os mesmos efeitos sucessórios e são todos revogáveis."
      ],
      correctIndex: 0,
      explanation: "No ECA (arts. 28 a 52), a Guarda destina-se a regularizar a posse de fato e obriga à prestação de assistência (sem extinguir necessariamente o poder familiar); a Tutela aplica-se a menores de 18 anos mediante prévia decretação de perda/suspensão do poder familiar ou falecimento dos pais; e a Adoção é medida excepcional e irrevogável que constitui filiação plena."
    },
    {
      id: "jur-problema-infancia-eca-e06",
      difficulty: "facil",
      question: "O que é o Sistema Nacional de Adoção e Acolhimento (SNA), administrado pelo Conselho Nacional de Justiça (CNJ)?",
      options: [
        "Um banco de dados policial reservado para registrar antecedentes infracionais de adolescentes.",
        "A plataforma nacional que integra dados de crianças acolhidas, adotáveis e pretendentes habilitados.",
        "Uma rede privada de intermediação de adoções diretas sem participação das Varas da Infância.",
        "Um cadastro assistencial destinado exclusivamente à concessão de benefícios previdenciários."
      ],
      correctIndex: 1,
      explanation: "Instituído pelo CNJ (Resolução nº 289/2019), o SNA unificou os antigos cadastros de adoção e acolhimento, permitindo monitorar prazos legais de permanência em abrigos, dar transparência à fila de habilitados e viabilizar buscas ativas seguras em todo o território nacional."
    },
    {
      id: "jur-problema-infancia-eca-e07",
      difficulty: "facil",
      question: "De acordo com o art. 46 do ECA (com a redação da Lei nº 13.509/2017), qual é o prazo máximo ordinário do 'estágio de convivência' na adoção nacional, acompanhado pela equipe interprofissional?",
      options: [
        "Máximo de 10 dias corridos, sendo proibida qualquer prorrogação pela autoridade judiciária.",
        "Mínimo obrigatório de 2 anos completos antes da emissão de parecer pela equipe psicossocial.",
        "Máximo de 90 dias, prorrogável por até igual período mediante decisão judicial fundamentada.",
        "Prazo indefinido a critério exclusivo dos pretendentes, sem supervisão do psicólogo do juízo."
      ],
      correctIndex: 2,
      explanation: "Pelo art. 46 do ECA, a adoção será precedida de estágio de convivência pelo prazo máximo de 90 dias (prorrogável por até igual período mediante decisão fundamentada), acompanhado pela equipe interprofissional da Justiça da Infância — podendo ser dispensado apenas se o adotando já estiver sob tutela ou guarda legal do adotante por tempo suficiente para avaliar a convivência."
    },
    {
      id: "jur-problema-infancia-eca-e08",
      difficulty: "facil",
      question: "Segundo o art. 25, parágrafo único do ECA, como é definida legalmente a 'família extensa ou ampliada'?",
      options: [
        "Qualquer grupo de voluntários cadastrados em programas municipais de apadrinhamento afetivo.",
        "A equipe técnica composta por psicólogos, educadores sociais e assistentes sociais do abrigo.",
        "Unicamente casais já habilitados na fila do Sistema Nacional de Adoção há mais de três anos.",
        "Aquela formada por parentes próximos com os quais a criança mantém vínculos de afinidade e afeto."
      ],
      correctIndex: 3,
      explanation: "O art. 25, parágrafo único do ECA define família extensa ou ampliada como aquela que se estende para além da unidade pais e filhos, formada por parentes próximos (avós, tios, irmãos maiores) com os quais a criança ou adolescente convive e mantém vínculos de afinidade e afetividade — devendo ser avaliada prioritariamente antes da colocação em família substituta."
    },
    {
      id: "jur-problema-infancia-eca-e09",
      difficulty: "facil",
      question: "Qual princípio do art. 100, parágrafo único do ECA orienta a equipe técnica e o juiz a restringirem a atuação estatal ao estritamente indispensável para promover direitos, evitando institucionalizações desnecessárias?",
      options: [
        "Princípio da intervenção mínima.",
        "Princípio da punição exemplar.",
        "Princípio da segregação preventiva.",
        "Princípio da tutela irrestrita estatal."
      ],
      correctIndex: 0,
      explanation: "O art. 100, parágrafo único, inciso VII do ECA consagra o princípio da intervenção mínima: a intervenção das autoridades deve ser exercida exclusivamente pelos órgãos cuja ação seja indispensável à efetiva promoção dos direitos e à proteção da criança e do adolescente, sempre priorizando o fortalecimento da família."
    },
    {
      id: "jur-problema-infancia-eca-e10",
      difficulty: "medio",
      question: "De acordo com o art. 23, § 2º do ECA (alterado pela Lei nº 12.962/2014), qual é o efeito jurídico da condenação criminal e do encarceramento do pai ou da mãe sobre o poder familiar e a convivência com os filhos?",
      options: [
        "Gera destituição automática do poder familiar no dia da prisão, encaminhando a criança à adoção.",
        "Não implica perda automática do poder familiar, garantindo-se convivência salvo crime grave contra o filho.",
        "Proíbe visitas da criança ao estabelecimento prisional em qualquer hipótese até a maioridade.",
        "Transfere automaticamente o poder familiar para a direção administrativa da unidade prisional."
      ],
      correctIndex: 1,
      explanation: "O art. 23, § 2º do ECA dispõe que a condenação criminal do pai ou da mãe não implicará a destituição do poder familiar — exceto na hipótese de condenação por crime doloso sujeito à pena de reclusão contra outrem igualmente titular do mesmo poder familiar ou contra filho/descendente — assegurando o direito à convivência familiar assistida quando protetiva."
    },
    {
      id: "jur-problema-infancia-eca-e11",
      difficulty: "medio",
      question: "No procedimento da Entrega Voluntária para adoção regulamentado pelo art. 19-A do ECA e pela Resolução CNJ nº 485/2023, qual direito é assegurado à mãe após a audiência em que declara sua vontade de entregar o recém-nascido?",
      options: [
        "Direito de vender o bebê diretamente a família conhecida sem passar pela Vara da Infância.",
        "Impossibilidade absoluta de arrependimento a partir do momento em que anuncia a intenção na UBS.",
        "Direito ao sigilo sobre o nascimento e prazo legal de arrependimento de 10 dias após a sentença.",
        "Obrigação legal de comunicar a gravidez à família extensa mesmo quando manifesta medo ou recusa."
      ],
      correctIndex: 2,
      explanation: "O art. 19-A e o art. 166, § 5º do ECA, reforçados pela Resolução CNJ nº 485/2023, asseguram à gestante ou parturiente atendimento psicossocial acolhedor sem constrangimento, respeito ao pedido de sigilo (inclusive frente à família extensa quando não desejar busca familiar) e prazo de retratação/arrependimento de 10 dias contados da prolação da sentença de extinção do poder familiar."
    },
    {
      id: "jur-problema-infancia-eca-e12",
      difficulty: "medio",
      question: "Na gestão dos processos de acolhimento institucional e familiar, qual é o objetivo das chamadas 'Audiências Concentradas' promovidas pelo Judiciário (Provimento/Resolução CNJ) com participação obrigatória das equipes psicossociais?",
      options: [
        "Julgar em bloco todos os pedidos de habilitação de pretendentes à adoção internacional do estado.",
        "Aplicar medidas disciplinares coletivas a adolescentes acolhidos com dificuldades escolares.",
        "Prorrogar automaticamente o acolhimento de todas as crianças por mais dois anos sem ouvi-las.",
        "Reavaliar periodicamente cada acolhido com rede, MP e Defensoria, evitando abrigamento crônico."
      ],
      correctIndex: 3,
      explanation: "As Audiências Concentradas (realizadas semestralmente ou trimestralmente, preferencialmente nos próprios serviços de acolhimento) reúnem juiz, Ministério Público, Defensoria Pública, equipes técnicas do abrigo e rede SUAS/SUS para revisar o PIA de cada criança e destravar entraves à reintegração familiar ou à colocação em família substituta."
    },
    {
      id: "jur-problema-infancia-eca-e13",
      difficulty: "medio",
      question: "De acordo com o art. 28, § 6º do ECA, quais salvaguardas específicas devem ser rigorosamente observadas no estudo psicossocial e nas decisões de acolhimento ou adoção envolvendo crianças ou adolescentes indígenas ou quilombolas?",
      options: [
        "Respeitar identidade cultural, colocar prioritariamente na própria etnia e ouvir órgão indigenista/antropólogos.",
        "Encaminhar prioritariamente para famílias urbanas de outra etnia para acelerar adaptação escolar.",
        "Dispensar a oitiva de lideranças comunitárias e da FUNAI em razão da celeridade processual.",
        "Aplicar exatamente os mesmos testes padronizados urbanos sem adaptação linguística ou cultural."
      ],
      correctIndex: 0,
      explanation: "O art. 28, § 6º do ECA protege o pertencimento étnico-cultural: em casos envolvendo crianças indígenas ou quilombolas, é obrigatório considerar e respeitar sua identidade social e cultural, priorizar a colocação no seio de sua comunidade ou etnia e garantir a intervenção de representantes do órgão federal responsável pela política indigenista e de antropólogos."
    },
    {
      id: "jur-problema-infancia-eca-e14",
      difficulty: "medio",
      question: "No trabalho cotidiano do psicólogo em serviços de acolhimento institucional, qual função psicológica cumpre a construção do 'Álbum de Vida' (ou 'Caixa de Memórias') junto à criança acolhida?",
      options: [
        "Substituir o prontuário técnico oficial e o Plano Individual de Atendimento exigidos pelo juízo.",
        "Preservar a continuidade biográfica, vínculos e identidade, amortecendo rupturas institucionais.",
        "Servir como catálogo fotográfico publicitário para divulgar crianças em redes sociais abertas.",
        "Registrar exclusivamente ocorrências disciplinares negativas para informar futuros adotantes."
      ],
      correctIndex: 1,
      explanation: "A Psicologia do Acolhimento destaca que crianças acolhidas frequentemente sofrem apagamento de sua própria história entre trocas de abrigos e cuidadores. Construir com a criança registros afetivos de sua trajetória (fotos, desenhos, marcos escolares e lembranças respeitosas de sua origem) protege o senso de continuidade identitária e apoia futuras transições."
    },
    {
      id: "jur-problema-infancia-eca-e15",
      difficulty: "medio",
      question: "Na preparação psicossocial de pretendentes brancos que desejam habilitar-se para adoção inter-racial (de crianças negras ou indígenas), qual dimensão ética e técnica deve ser trabalhada pela equipe da Vara da Infância?",
      options: [
        "Orientar os pais a adotarem postura 'daltônica' evitando mencionar cor ou racismo em casa.",
        "Desencorajar adoções inter-raciais alegando que apenas famílias da mesma raça criam vínculos.",
        "Promover letramento racial, enfrentamento ao racismo e valorização de referências negras/indígenas.",
        "Recomendar que a criança mude hábitos culturais e estéticos para se assemelhar à família adotiva."
      ],
      correctIndex: 2,
      explanation: "Estudos brasileiros em Psicologia da Adoção e Relações Raciais (como os referenciados pelo CFP) mostram que o mito da 'neutralidade racial' deixa crianças negras adotadas desamparadas diante do racismo estrutural. A preparação psicossocial deve trabalhar letramento racial, pertencimento, autoestima estética/identitária e postura ativa antirracista dos adotantes."
    },
    {
      id: "jur-problema-infancia-eca-e16",
      difficulty: "medio",
      question: "Segundo a Lei nº 13.509/2017 (que alterou o art. 163 do ECA), qual é o prazo máximo fixado em lei para conclusão do procedimento judicial de destituição do poder familiar?",
      options: [
        "Prazo máximo de 30 dias corridos, dispensando citação ou defesa técnica dos genitores.",
        "Prazo máximo de 5 anos completos, prorrogável indefinidamente enquanto a criança estiver no abrigo.",
        "Prazo mínimo obrigatório de 2 anos para testar a adaptação institucional antes de julgar o mérito.",
        "Prazo máximo de 120 dias, respeitando o contraditório e a ampla defesa dos envolvidos."
      ],
      correctIndex: 3,
      explanation: "O art. 163 do ECA fixou o prazo máximo de 120 dias para a conclusão do processo de destituição do poder familiar (com tramitação prioritária), conciliando o direito fundamental da criança a não ficar anos em limbo institucional com as garantias processuais de contraditório, ampla defesa e atuação da Defensoria Pública."
    },
    {
      id: "jur-problema-infancia-eca-e17",
      difficulty: "medio",
      question: "De acordo com a Resolução nº 113/2006 do CONANDA, o Sistema de Garantia de Direitos da Criança e do Adolescente (SGD) estrutura-se em três eixos estratégicos articulados. Quais são eles?",
      options: [
        "Promoção de direitos, Defesa de direitos e Controle Social da efetivação dos direitos.",
        "Vigilância policial, Internação preventiva e Assistência filantrópica privada.",
        "Perícia psicológica, Sentença penal juvenil e Monitoramento escolar punitivo.",
        "Acolhimento prolongado, Cadastro de adoção internacional e Tutela patrimonial."
      ],
      correctIndex: 0,
      explanation: "A Resolução CONANDA nº 113/2006 organiza o SGD em três eixos interdependentes: Promoção (políticas sociais básicas de saúde, educação, assistência), Defesa (Justiça, MP, Defensoria, Conselhos Tutelares) e Controle Social (Conselhos de Direitos como CONANDA/CMDCA e sociedade civil), situando o trabalho do psicólogo jurídico dentro dessa rede."
    },
    {
      id: "jur-problema-infancia-eca-e18",
      difficulty: "medio",
      question: "Sobre a habilitação à adoção por casais homoafetivos ou pessoas solteiras (famílias monoparentais) no Brasil, qual diretriz jurídica e técnica rege a avaliação psicossocial?",
      options: [
        "Pessoas solteiras só podem adotar adolescentes acima de dezesseis anos mediante fiança judicial.",
        "Independe de estado civil ou orientação sexual, avaliando-se apenas aptidão afetiva e protetiva.",
        "Casais homoafetivos precisam comprovar dez anos de convivência e parecer psiquiátrico especial.",
        "A equipe técnica deve priorizar casais heterossexuais casados no civil na ordem da fila do SNA."
      ],
      correctIndex: 1,
      explanation: "O art. 42 do ECA autoriza a adoção a maiores de 18 anos independentemente do estado civil, e o STF reconheceu plena igualdade para casais homoafetivos (sem restrição de idade ou sexo do adotando). A Resolução CFP nº 01/1999 veda qualquer discriminação por orientação sexual, cabendo ao estudo psicossocial avaliar disponibilidade afetiva, preparo e condições de cuidado."
    },
    {
      id: "jur-problema-infancia-eca-e19",
      difficulty: "dificil",
      question: "Na prática da 'Busca Ativa' no Sistema Nacional de Adoção (SNA) voltada a crianças maiores, adolescentes, grupos de irmãos ou crianças com deficiência, qual postura ética o psicólogo jurídico precisa sustentar ao acompanhar projetos de divulgação controlada?",
      options: [
        "Publicar fichas clínicas, diagnósticos e traumas detalhados em redes sociais abertas para comover.",
        "Promover 'desfiles de crianças' em espaços comerciais para agilizar escolhas pelos candidatos.",
        "Preservar dignidade e privacidade (art. 17 ECA), preparando a criança e focando em perfil habilitado.",
        "Forçar adolescentes de 15 anos a gravarem vídeos de busca ativa mesmo diante de recusa expressa."
      ],
      correctIndex: 2,
      explanation: "Projetos legítimos de Busca Ativa (regulamentados por tribunais e CNJ) visam garantir o direito à convivência familiar de crianças de perfil preterido, mas exigem estrito respeito aos arts. 17 e 18 do ECA: acesso restrito a pretendentes habilitados, consentimento e preparo emocional da criança/adolescente e repúdio absoluto a exposições vexatórias ou mercantilização da infância."
    },
    {
      id: "jur-problema-infancia-eca-e20",
      difficulty: "dificil",
      question: "Uma mãe com diagnóstico de esquizofrenia acompanhada regularmente no CAPS e com rede de apoio familiar é acionada em ação de destituição do poder familiar sob a alegação genérica de que 'pessoa com transtorno mental não pode criar filho'. À luz do ECA e da LBI (Lei nº 13.146/2015), como o psicólogo jurídico deve orientar sua avaliação?",
      options: [
        "Atestar incapacidade parental automática com base exclusivamente no código diagnóstico da CID-11.",
        "Recomendar afastamento definitivo imediato para evitar qualquer risco futuro hipotético à criança.",
        "Omitir do juízo a existência do acompanhamento em saúde mental para proteger a mãe no processo.",
        "Avaliar concretamente parentalidade, adesão ao cuidado e rede de suporte, rejeitando estigma."
      ],
      correctIndex: 3,
      explanation: "A LBI (art. 6º) assegura o direito de exercer a maternidade/paternidade em igualdade de condições, e o ECA proíbe destituições preconceituosas. Um diagnóstico psiquiátrico jamais define por si só inaptidão parental: o estudo psicossocial avalia a funcionalidade real do cuidado, os vínculos, o acompanhamento na RAPS/SUS e os apoios da família extensa e do SUAS."
    },
    {
      id: "jur-problema-infancia-eca-e21",
      difficulty: "dificil",
      question: "Durante o acompanhamento do estágio de convivência de uma adoção tardia de dois irmãos (8 e 11 anos), os pretendentes relatam à psicóloga da Vara da Infância que as crianças começaram a desobedecer e testar regras, gerando frustração no casal. Qual interpretação psicológica e manejo técnico são mais adequados?",
      options: [
        "Compreender o teste de limites como busca por segurança afetiva e ofertar escuta e mediação clínica.",
        "Encerrar imediatamente o estágio de convivência recomendando o retorno definitivo ao abrigo.",
        "Concluir que as crianças são 'inadotáveis' devido a histórico prévio de institucionalização.",
        "Aconselhar os pretendentes a aplicarem punições severas para consolidar autoridade rapidamente."
      ],
      correctIndex: 0,
      explanation: "Na Psicologia da Adoção (Gina Levinzon; Lidia Weber; Maria Antonieta Motta), após a fase inicial de encantamento ('lua de mel adotiva'), é esperado que crianças marcadas por abandonos testem limites para verificar se serão rejeitadas novamente. O suporte psicossocial contínuo ajuda os pais a decifrarem essa angústia sem devolver a criança e a construírem vinculação segura."
    },
    {
      id: "jur-problema-infancia-eca-e22",
      difficulty: "dificil",
      question: "Um hospital maternidade aciona a polícia militar porque uma mulher em vulnerabilidade manifestou o desejo de entregar seu recém-nascido para adoção (Entrega Voluntária), submetendo-a a interrogatório constrangedor na enfermaria. Qual violação normativa ocorreu e qual o papel do psicólogo nessa interface?",
      options: [
        "A maternidade agiu corretamente, pois a entrega voluntária configura crime de abandono de incapaz.",
        "Violou o art. 19-A do ECA e Res. CNJ 485/2023; o psicólogo deve garantir acolhimento ético e sigiloso.",
        "A equipe hospitalar deveria ter entregue o bebê diretamente a uma enfermeira interessada no parto.",
        "A gestante perdeu o direito ao atendimento psicológico gratuito ao optar pela entrega voluntária."
      ],
      correctIndex: 1,
      explanation: "A Entrega Voluntária é direito legal previsto no art. 19-A do ECA e regulamentado pela Res. CNJ nº 485/2023 — jamais configurando crime! Constranger a mulher ou acionar a polícia viola direitos humanos e empurra gestantes ao abandono inseguro. Cabe aos psicólogos da saúde e do Judiciário assegurar acolhimento humanizado, sigilo e fluxo direto à Vara da Infância."
    },
    {
      id: "jur-problema-infancia-eca-e23",
      difficulty: "dificil",
      question: "Em casos de acolhimento institucional de bebês e crianças pequenas em que a família de origem está em acompanhamento pelo CREAS/PAEFI para superação das vulnerabilidades, qual critério técnico deve nortear a avaliação psicossocial para a 'reintegração familiar'?",
      options: [
        "Exigir transformação econômica completa e moradia própria de padrão médio antes de qualquer retorno.",
        "Devolver a criança abruptamente sem visitas progressivas assim que a mãe demonstrar arrependimento.",
        "Avaliar mitigação real dos riscos, vínculo, rede territorial ativa e planejar reintegração gradual.",
        "Manter o bebê no abrigo por dois anos para assegurar adaptação definitiva à rotina institucional."
      ],
      correctIndex: 2,
      explanation: "A reintegração familiar segura (Orientações Técnicas CONANDA/CNAS) não exige perfeição socioeconômica da família, mas tampouco ocorre de forma brusca ou sem suporte: avalia-se a superação concreta dos riscos protetivos, realizam-se visitas e pernoites graduais e garante-se acompanhamento continuado pós-reintegração pela rede SUAS/SUS."
    },
    {
      id: "jur-problema-infancia-eca-e24",
      difficulty: "dificil",
      question: "Na análise crítica do 'tempo da criança versus tempo da Justiça' nos processos da Infância e Juventude (Leila Torraca de Brito; CREPOP/CFP), qual dilema exige maior sensibilidade ética das equipes psicossociais?",
      options: [
        "Acelerar destituições sumárias em poucos dias sem tentar qualquer fortalecimento da família extensa.",
        "Prolongar indefinidamente estudos psicossociais por anos para ter certeza absoluta sobre a família.",
        "Substituir a escuta da criança pela leitura exclusiva das certidões cartoriais para ganhar tempo.",
        "Conciliar rigor no trabalho com a família de origem e celeridade para não cronificar o abrigamento."
      ],
      correctIndex: 3,
      explanation: "Para um bebê ou criança pequena, dois anos de morosidade processual representam parcela imensa de seu desenvolvimento afetivo; por outro lado, destituições precipitadas sem oferta real de políticas públicas violam o direito à convivência familiar. O trabalho psicossocial ético exige atuação articulada em rede, prazos monitorados e foco contínuo no tempo subjetivo infantil."
    },
    {
      id: "jur-problema-infancia-eca-e25",
      difficulty: "dificil",
      question: "No âmbito da adoção internacional prevista no ECA (arts. 51 e 52, em conformidade com a Convenção de Haia de 1993), qual princípio jurídico-psicológico orienta sua aplicabilidade no Brasil?",
      options: [
        "Princípio da subsidiariedade: só ocorre após esgotadas todas as possibilidades de adoção nacional.",
        "Princípio da prioridade externa: candidatos estrangeiros têm preferência sobre famílias brasileiras.",
        "Dispensa integral do estágio de convivência em território brasileiro para agilizar a viagem.",
        "Possibilidade de negociação direta privada sem intermediação de Autoridade Central e juízo."
      ],
      correctIndex: 0,
      explanation: "Tanto a Convenção de Haia quanto o art. 51 do ECA consagram a adoção internacional como medida estritamente subsidiária (somente após esgotadas as buscas por família biológica, extensa e pretendentes habilitados no Brasil via SNA), com estágio de convivência obrigatório de 30 a 45 dias cumprido integralmente em território nacional sob acompanhamento técnico."
    },
    {
      id: "jur-problema-infancia-eca-e26",
      difficulty: "dificil",
      question: "Uma equipe técnica de abrigo institucional observa que a educadora de referência estabeleceu apego excessivo com um bebê acolhido e passou a dificultar as visitas da família de origem e a aproximação de pretendentes do SNA. Qual compreensão institucional e intervenção psicológica são pertinentes?",
      options: [
        "Apoiar a educadora para que adote o bebê imediatamente fora da ordem do cadastro nacional.",
        "Sustentar espaços de supervisão clínica/institucional distinguindo cuidado profissional de posse.",
        "Proibir qualquer demonstração de afeto ou colo aos bebês no abrigo para evitar vínculos humanos.",
        "Transferir abruptamente o bebê para outro abrigo sem explicação como medida corretiva rápida."
      ],
      correctIndex: 1,
      explanation: "O trabalho com bebês em acolhimento exige cuidado afetivo caloroso e, paradoxalmente, preparo emocional dos cuidadores para o caráter transitório do abrigo. A supervisão técnico-institucional conduzida pelo psicólogo ajuda educadores a elaborarem perdas e a sustentar vínculos seguros que facilitem — e nunca bloqueiem — a reintegração ou a adoção legítima."
    }
  ]);

  // =========================================================================
  // 6. ADOLESCENTE EM CONFLITO COM A LEI & SINASE (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-problema-sinase", [
    {
      id: "jur-problema-sinase-e01",
      difficulty: "facil",
      question: "De acordo com o art. 228 da Constituição Federal e o art. 104 do ECA, qual critério temporal define se uma pessoa é penalmente inimputável e sujeita às medidas socioeducativas do ECA?",
      options: [
        "A idade do jovem na data em que é proferida a sentença judicial definitiva em segunda instância.",
        "A avaliação psicológica subjetiva do grau de maturidade emocional demonstrado na delegacia.",
        "A idade do adolescente na data da prática do ato infracional (menor de 18 anos completos).",
        "A faixa etária escolar em que o adolescente se encontra matriculado no momento da apreensão."
      ],
      correctIndex: 2,
      explanation: "O art. 104, parágrafo único do ECA estabelece critério objetivo: considera-se a idade do adolescente à data do fato. Mesmo que complete 18 anos durante o processo ou execução, responde pelo ECA/SINASE (com liberação compulsória aos 21 anos), reforçando que inimputabilidade penal não equivale a impunidade."
    },
    {
      id: "jur-problema-sinase-e02",
      difficulty: "facil",
      question: "Na divisão de responsabilidades federativas instituída pelo ECA (art. 88) e pela Lei do SINASE (Lei nº 12.594/2012), a qual ente federativo compete prioritariamente executar as medidas socioeducativas em meio aberto (LA e PSC) e as medidas privativas/restritivas de liberdade (semiliberdade e internação)?",
      options: [
        "A União executa o meio aberto diretamente nos bairros e os municípios gerem presídios juvenis.",
        "O Poder Judiciário executa diretamente tanto os programas de meio aberto quanto as unidades fechadas.",
        "Empresas privadas de segurança executam todas as medidas sem coordenação do SUAS ou dos estados.",
        "Municípios executam o meio aberto (LA/PSC via CREAS); estados e DF executam semiliberdade/internação."
      ],
      correctIndex: 3,
      explanation: "Pela Lei nº 12.594/2012 (arts. 4º e 5º), os municípios respondem pela criação e manutenção dos programas de atendimento em meio aberto (Liberdade Assistida e PSC, vinculados ao CREAS/SUAS), enquanto os estados e o Distrito Federal respondem pelos programas de semiliberdade e internação, sob coordenação normativa e cofinanciamento da União."
    },
    {
      id: "jur-problema-sinase-e03",
      difficulty: "facil",
      question: "Qual é o prazo máximo improrrogável da 'internação provisória' (antes da sentença judicial) de um adolescente acusado de ato infracional, conforme o art. 108 do ECA?",
      options: [
        "Prazo máximo de 45 dias, fundamentado em indícios suficientes e necessidade imperiosa.",
        "Prazo máximo de 180 dias renováveis automaticamente durante toda a investigação policial.",
        "Prazo mínimo obrigatório de 6 meses para possibilitar avaliação psicológica prolongada.",
        "Prazo indeterminado até o adolescente completar dezoito anos de idade no estabelecimento."
      ],
      correctIndex: 0,
      explanation: "O art. 108 do ECA limita rigorosamente a internação provisória ao prazo máximo de 45 dias, condicionada a decisão fundamentada em indícios suficientes de autoria e materialidade e na demonstração da necessidade imperiosa da medida — concretizando o princípio constitucional da brevidade."
    },
    {
      id: "jur-problema-sinase-e04",
      difficulty: "facil",
      question: "No ECA (arts. 126 a 128), o que é o instituto da 'remissão' aplicado a adolescentes em conflito com a lei?",
      options: [
        "Agravamento automático da medida socioeducativa para internação fechada em caso de silêncio.",
        "Forma de exclusão, suspensão ou extinção do processo evitando estigmatização precoce.",
        "Obrigação de pagamento de fiança financeira elevada pelos pais para evitar processo penal.",
        "Transferência definitiva do adolescente para comarca distante de sua família de origem."
      ],
      correctIndex: 1,
      explanation: "A remissão (concedida pelo Ministério Público antes de iniciado o procedimento, ou pela autoridade judiciária a qualquer tempo) permite excluir, suspender ou extinguir o processo — podendo incluir medida protetiva ou socioeducativa em meio aberto (nunca semiliberdade ou internação) — funcionando como instrumento desjudicializador e restaurativo."
    },
    {
      id: "jur-problema-sinase-e05",
      difficulty: "facil",
      question: "Qual medida socioeducativa prevista no art. 115 do ECA consiste em admoestação verbal, reduzida a termo e assinada, aplicada diante de prova da materialidade e indícios suficientes de autoria em atos infracionais leves?",
      options: [
        "Semiliberdade monitorada.",
        "Liberdade Assistida especial.",
        "Advertência judicial.",
        "Internação-sanção breve."
      ],
      correctIndex: 2,
      explanation: "A Advertência (art. 115 do ECA) é a medida socioeducativa mais branda em meio aberto, consistindo em admoestação verbal proferida pela autoridade judiciária, reduzida a termo e assinada, adequada a atos infracionais de menor gravidade segundo o princípio da proporcionalidade."
    },
    {
      id: "jur-problema-sinase-e06",
      difficulty: "facil",
      question: "De acordo com o art. 116 do ECA, como deve proceder o juiz quando aplica a medida de 'obrigação de reparar o dano' em ato infracional com reflexos patrimoniais, mas verifica que o adolescente e sua família não possuem condições econômicas de arcar com o ressarcimento?",
      options: [
        "Converter automaticamente a dívida não paga em medida de internação fechada por três anos.",
        "Penhorar os móveis essenciais da residência da família para garantir o pagamento integral.",
        "Manter o adolescente em trabalho noturno forçado até quitar o valor total do prejuízo.",
        "Substituir a obrigação de reparar o dano por outra medida adequada (como PSC ou LA)."
      ],
      correctIndex: 3,
      explanation: "O parágrafo único do art. 116 do ECA prevê expressamente que, havendo manifesta impossibilidade de reparar o dano, a medida poderá ser substituída por outra adequada — evitando criminalizar a pobreza ou transformar a vulnerabilidade socioeconômica em motivo de agravamento sancionatório."
    },
    {
      id: "jur-problema-sinase-e07",
      difficulty: "facil",
      question: "Segundo o art. 143 do ECA, qual garantia protege a imagem e a identidade do adolescente a quem se atribua autoria de ato infracional frente à mídia e à divulgação pública?",
      options: [
        "Vedação à divulgação de nome, foto, apelido ou dados que permitam identificar o adolescente.",
        "Autorização para divulgar o rosto do adolescente sempre que o ato gerar comoção televisiva.",
        "Obrigação de publicar o nome completo dos pais e da escola para controle comunitário local.",
        "Sigilo garantido apenas a adolescentes com menos de catorze anos de idade completos."
      ],
      correctIndex: 0,
      explanation: "O art. 143 do ECA proíbe expressamente a divulgação de atos judiciais, policiais e administrativos que digam respeito a crianças e adolescentes a que se atribua autoria de ato infracional, impedindo exposição de fotografia, nome, apelido ou filiação — salvaguarda vital contra a rotulação e o linchamento midiático."
    },
    {
      id: "jur-problema-sinase-e08",
      difficulty: "facil",
      question: "Conforme o art. 123 do ECA e os parâmetros do SINASE, quais critérios devem orientar a separação física dos adolescentes no interior das unidades de internação socioeducativa?",
      options: [
        "Separação baseada exclusivamente na renda familiar e no bairro de origem do adolescente.",
        "Separação rigorosa por idade, compleição física e gravidade da infração, garantindo proteção.",
        "Alojamento conjunto indiferenciado com adultos jovens entre 18 e 25 anos do sistema prisional.",
        "Distribuição aleatória semanal entre quartos para impedir a formação de vínculos de amizade."
      ],
      correctIndex: 1,
      explanation: "O art. 123 do ECA determina que a internação deve ser cumprida em entidade exclusiva para adolescentes, em local distinto daquele destinado ao abrigo, obedecida rigorosa separação por critérios de idade, compleição física e gravidade da infração — medida essencial contra violências entre pares."
    },
    {
      id: "jur-problema-sinase-e09",
      difficulty: "facil",
      question: "Qual é o princípio do SINASE (art. 35, inciso I da Lei nº 12.594/2012) que proíbe submeter o adolescente em conflito com a lei a tratamento mais gravoso do que o conferido ao adulto pelo sistema penal?",
      options: [
        "Princípio da seletividade etária preventiva.",
        "Princípio da tutela menorista discricionária.",
        "Princípio da legalidade na execução socioeducativa.",
        "Princípio da internação educativa irrestrita."
      ],
      correctIndex: 2,
      explanation: "O art. 35, inciso I da Lei nº 12.594/2012 consagra o princípio da legalidade, assegurando expressamente que o adolescente não pode receber tratamento mais gravoso do que o conferido ao adulto — coibindo abusos históricos em que jovens eram internados por atos que, para adultos, não implicariam privação de liberdade."
    },
    {
      id: "jur-problema-sinase-e10",
      difficulty: "medio",
      question: "Qual entendimento pacificado na Súmula nº 492 do Superior Tribunal de Justiça (STJ) reforça o caráter taxativo do art. 122 do ECA e impacta diretamente a atuação das equipes do SINASE?",
      options: [
        "Todo ato infracional ligado a entorpecentes exige internação fechada mínima de dois anos.",
        "A internação é obrigatória na primeira apreensão por furto simples em estabelecimento comercial.",
        "Adolescentes apreendidos por tráfico perdem automaticamente o direito à elaboração do PIA.",
        "O ato infracional análogo ao tráfico de drogas, por si só, não impõe obrigatoriamente internação."
      ],
      correctIndex: 3,
      explanation: "A Súmula 492 do STJ afirma que o ato infracional análogo ao tráfico de drogas, por si só, não conduz obrigatoriamente à imposição de medida socioeducativa de internação (pois não envolve, em si, violência ou grave ameaça à pessoa), reafirmando a prioridade às medidas em meio aberto e à excepcionalidade da privação de liberdade."
    },
    {
      id: "jur-problema-sinase-e11",
      difficulty: "medio",
      question: "Na execução das medidas socioeducativas em meio aberto (LA e PSC) no CREAS, qual postura profissional do psicólogo diferencia o acompanhamento socioeducativo ético de uma prática policialesca de vigilância?",
      options: [
        "Acolhimento, escuta do projeto de vida e articulação intersetorial em vez de mero controle punitivo.",
        "Exigir boletins policiais semanais de vizinhos e ameaçar o jovem com internação a cada atraso.",
        "Substituir as oficinas e atendimentos individuais por revistas pessoais na entrada do equipamento.",
        "Comunicar imediatamente à imprensa local quando o adolescente falta a um atendimento agendado."
      ],
      correctIndex: 0,
      explanation: "Conforme o Caderno de Orientações Técnicas do SUAS para Medidas em Meio Aberto e as Referências Técnicas do CREPOP/CFP, o técnico do CREAS não é um fiscal penal: atua construindo vínculo de confiança, corresponsabilizando o jovem no PIA e articulando escola, saúde (SUS), cultura, esporte e qualificação profissional."
    },
    {
      id: "jur-problema-sinase-e12",
      difficulty: "medio",
      question: "De acordo com o art. 45 da Lei do SINASE (Lei nº 12.594/2012), como funciona a 'unificação de medidas socioeducativas' quando um adolescente em cumprimento de internação recebe nova medida por outro ato infracional?",
      options: [
        "As novas internações somam-se aritmeticamente podendo alcançar até quinze anos consecutivos.",
        "As medidas são unificadas respeitando o limite máximo de 3 anos e a liberação compulsória aos 21.",
        "O adolescente é transferido de imediato para penitenciária adulta assim que surge segunda medida.",
        "A unificação extingue a obrigatoriedade de reavaliação semestral do Plano Individual de Atendimento."
      ],
      correctIndex: 1,
      explanation: "O art. 45 da Lei do SINASE prevê a unificação de medidas socioeducativas justamente para impedir a prorrogação indefinida da privação de liberdade: mesmo havendo pluralidade de atos infracionais, observa-se o teto legal de 3 anos de internação e o limite etário absoluto de 21 anos."
    },
    {
      id: "jur-problema-sinase-e13",
      difficulty: "medio",
      question: "O que assegura o art. 68 da Lei do SINASE (Lei nº 12.594/2012) em relação aos direitos sexuais e afetivos de adolescentes cumprindo medida socioeducativa de internação?",
      options: [
        "Proíbe integralmente visitas de namorados(as), companheiros(as) ou cônjuges durante a internação.",
        "Condiciona o direito de visita à autorização religiosa prévia da direção da unidade fechada.",
        "Garante o direito à visita íntima ao adolescente casado ou em união estável, com orientação em saúde.",
        "Estende a visita íntima apenas a adolescentes do sexo masculino em unidades da região Sudeste."
      ],
      correctIndex: 2,
      explanation: "O art. 68 da Lei nº 12.594/2012 assegura ao adolescente casado ou que viva comprovadamente em união estável o direito à visita íntima em ambiente adequado e sigiloso (sem discriminação por orientação sexual ou gênero), articulado a ações de educação em saúde sexual e reprodutiva."
    },
    {
      id: "jur-problema-sinase-e14",
      difficulty: "medio",
      question: "Nos parâmetros arquitetônicos e pedagógicos do SINASE (Resolução CONANDA nº 119/2006), qual diretriz orienta a estruturação física e a localização das unidades de internação socioeducativa?",
      options: [
        "Construir megaunidades afastadas das cidades com capacidade superior a 500 adolescentes internos.",
        "Adaptar antigos pavilhões prisionais de adultos para reduzir custos de construção estadual.",
        "Impedir qualquer espaço de esporte, arte ou convivência familiar para reforçar o foco disciplinar.",
        "Unidades de pequeno porte (máx. 40 jovens), regionalizadas perto das famílias e sem estética prisional."
      ],
      correctIndex: 3,
      explanation: "A Resolução CONANDA nº 119/2006 (parâmetros do SINASE) estabelece unidades de pequeno porte (máximo de 40 adolescentes, em módulos de até 15), regionalizadas próximas à residência familiar para preservar vínculos e projetadas com arquitetura socioeducativa aberta à escolarização, cultura e dignidade — rompendo com o modelo de megapresídios juvenis."
    },
    {
      id: "jur-problema-sinase-e15",
      difficulty: "medio",
      question: "Em relação às especificidades de gênero no SINASE, qual vulnerabilidade estrutural é frequentemente denunciada por pesquisas da Psicologia Jurídica e pelo CNJ acerca das adolescentes meninas em cumprimento de medida de internação?",
      options: [
        "Baixa regionalização (poucas unidades longe das famílias), invisibilidade da maternidade e estigma moral.",
        "Excesso de unidades femininas ociosas em todos os municípios brasileiros com ampla oferta laboral.",
        "Isenção legal de cumprimento de medidas socioeducativas para adolescentes do sexo feminino.",
        "Proibição normativa de convivência entre adolescentes mães e seus bebês recém-nascidos no Brasil."
      ],
      correctIndex: 0,
      explanation: "Por representarem minoria numérica no sistema socioeducativo, adolescentes meninas frequentemente enfrentam concentração em pouquíssimas unidades nas capitais (distantes de suas famílias), menor oferta de cursos profissionalizantes, forte julgamento moral patriarcal e barreiras à efetivação do direito à convivência com seus filhos (art. 63, § 2º do SINASE)."
    },
    {
      id: "jur-problema-sinase-e16",
      difficulty: "medio",
      question: "O que estabelece a Súmula nº 342 do STJ sobre o procedimento de apuração de ato infracional e por que essa garantia processual interessa diretamente à atuação ética do psicólogo?",
      options: [
        "Dispensa provas diante da confissão informal colhida pelo psicólogo durante o acolhimento inicial.",
        "Mesmo havendo confissão do adolescente, é nulo desistir de outras provas; psicólogo não interroga.",
        "Autoriza o psicólogo do CREAS a conduzir a audiência de apresentação no lugar do magistrado.",
        "Determina que o silêncio do adolescente na entrevista psicológica vale como prova de culpa."
      ],
      correctIndex: 1,
      explanation: "A Súmula 342 do STJ estabelece que, no procedimento para aplicação de medida socioeducativa, é nula a desistência de outras provas em face da confissão do adolescente. Isso reforça que o atendimento psicológico socioeducativo jamais deve funcionar como espaço de extração de confissões ou substituição do devido processo legal."
    },
    {
      id: "jur-problema-sinase-e17",
      difficulty: "medio",
      question: "Na gestão do Plano Individual de Atendimento (PIA) em uma unidade de internação, qual é o papel legal do adolescente e de seus pais ou responsáveis segundo os arts. 52 e 53 da Lei do SINASE?",
      options: [
        "Apenas assinar passivamente ao final do documento redigido unilateralmente pela direção da unidade.",
        "Ficar impedidos de conhecer as metas do PIA para evitar que simulem adesão diante do juiz.",
        "Participar ativamente da elaboração, pactuação e reavaliação das metas, podendo impugná-lo via defesa.",
        "Definir sozinhos a data de desligamento da medida sem comunicação à equipe ou ao juiz."
      ],
      correctIndex: 2,
      explanation: "Os arts. 52, 53 e 41 da Lei do SINASE asseguram expressamente a participação efetiva do adolescente e de seus responsáveis na elaboração do PIA, além do acesso pleno do defensor ao plano — podendo a defesa requerer revisão judicial de metas abusivas ou desconectadas das necessidades singulares do jovem."
    },
    {
      id: "jur-problema-sinase-e18",
      difficulty: "medio",
      question: "Em uma unidade socioeducativa, a equipe recebe um adolescente em cumprimento de medida que sofre perseguição e ameaças de morte em seu bairro de origem. Qual medida protetiva intersetorial articulada ao SINASE deve ser acionada pela equipe psicossocial?",
      options: [
        "Prorrogar a internação por tempo indeterminado além dos 3 anos como forma de 'proteção' fechada.",
        "Ignorar o relato por considerar que a segurança fora dos muros não diz respeito à socioeducação.",
        "Expor o caso na imprensa local para intimidar os autores das ameaças no território do adolescente.",
        "Articular o Programa de Proteção a Crianças e Adolescentes Ameaçados de Morte (PPCAAM) e rede."
      ],
      correctIndex: 3,
      explanation: "Jamais se pode usar a privação de liberdade punitiva como substituto de proteção social! Diante de ameaça letal concreta no território, a equipe técnica do SINASE deve acionar o PPCAAM (Programa de Proteção a Crianças e Adolescentes Ameaçados de Morte) e a rede de garantias para viabilizar mudança segura e continuidade do projeto de vida em liberdade."
    },
    {
      id: "jur-problema-sinase-e19",
      difficulty: "dificil",
      question: "Em decisão histórica no Habeas Corpus Coletivo nº 143.988/ES (STF) e na Resolução CNJ nº 367/2021, qual mecanismo foi consolidado no Brasil para enfrentar a superlotação crônica nas unidades socioeducativas de internação?",
      options: [
        "Teto de 100% da capacidade e instituição de Centrais de Vagas, priorizando meio aberto se lotado.",
        "Autorização para alojar até três adolescentes por cama mediante justificativa orçamentária anual.",
        "Transferência automática de adolescentes excedentes para celas provisórias em presídios adultos.",
        "Suspensão definitiva das reavaliações semestrais enquanto houver déficit de vagas estaduais."
      ],
      correctIndex: 0,
      explanation: "O STF (HC coletivo 143.988) fixou que nenhuma unidade socioeducativa pode operar acima de 100% de sua capacidade de ocupação, e a Res. CNJ nº 367/2021 regulamentou as Centrais de Vagas: na ausência de vaga regular, aplicam-se critérios objetivos de priorização, revisão de medidas em curso e encaminhamento ao meio aberto, combatendo condições degradantes."
    },
    {
      id: "jur-problema-sinase-e20",
      difficulty: "dificil",
      question: "Na avaliação técnica para progressão ou extinção da medida socioeducativa de internação, qual crítica as Referências Técnicas do CREPOP/CFP formulam ao critério institucional do 'bom comportamento passivo'?",
      options: [
        "Consideram a obediência silenciosa às ordens disciplinares o único indicador válido de ressocialização.",
        "Alertam que submissão dócil pode mascarar sofrimento e aprisionamento, devendo-se avaliar autonomia.",
        "Defendem que adolescentes questionadores devem permanecer internados até atingirem os 21 anos.",
        "Sugerem substituir toda a avaliação psicossocial por uma tabela numérica de faltas disciplinares."
      ],
      correctIndex: 1,
      explanation: "As Referências Técnicas do CREPOP/CFP destacam que confundir 'sucesso socioeducativo' com submissão passiva às normas disciplinares reproduz a lógica carcerária de docilização (Foucault). A avaliação do PIA deve enfocar responsabilização crítica, acesso a direitos (escola, saúde, documentação), fortalecimento familiar e condições concretas para a vida em liberdade."
    },
    {
      id: "jur-problema-sinase-e21",
      difficulty: "dificil",
      question: "Na atuação do psicólogo junto a adolescentes LGBTQIAPN+ (incluindo travestis e jovens trans) em unidades socioeducativas, qual diretriz de Direitos Humanos (Res. Conjunta CNPCP/CNCD e Res. CFP nº 01/2018) orienta o cuidado institucional?",
      options: [
        "Impor corte compulsório de cabelo e uso exclusivo do nome de registro civil por padrão disciplinar.",
        "Manter o adolescente em isolamento solitário permanente como única estratégia de segurança.",
        "Garantir respeito ao nome social/identidade de gênero, escuta sobre alojamento seguro e proteção.",
        "Realizar acompanhamento psicológico voltado a corrigir a identidade de gênero durante a internação."
      ],
      correctIndex: 2,
      explanation: "As normativas de direitos humanos (Resolução CNJ nº 348/2020 aplicada em diálogo com o SINASE e Res. CFP nº 01/2018) garantem a adolescentes trans e travestis respeito ao nome social e à identidade de gênero, direito de escolha consciente quanto ao alojamento seguro (jamais confundido com isolamento punitivo), acesso à saúde integral e combate rigoroso à LGBTfobia institucional."
    },
    {
      id: "jur-problema-sinase-e22",
      difficulty: "dificil",
      question: "Na interface entre o psicólogo que realiza atendimentos individuais dentro de uma unidade de internação do SINASE e o juiz que exige relatórios de reavaliação semestral, qual limite ético precisa ser mantido quanto ao sigilo profissional (Res. CFP nº 06/2019 e Código de Ética)?",
      options: [
        "O adolescente socioeducando não detém direito ao sigilo, devendo-se transcrever toda fala clínica.",
        "O psicólogo deve omitir completamente qualquer relatório técnico recusando-se a avaliar o PIA.",
        "O psicólogo deve relatar ao juiz confissões sobre outros delitos relatados em sessão terapêutica.",
        "Esclarecer o enquadre, separar clínica de controle e registrar no relatório só o pertinente ao PIA."
      ],
      correctIndex: 3,
      explanation: "O adolescente em cumprimento de medida socioeducativa é sujeito pleno do direito ao sigilo profissional. O psicólogo esclarece desde o início os limites institucionais, evita misturar atendimento psicoterapêutico (preferencialmente articulado à RAPS/CAPSi, pelo princípio da incompletude institucional) com relatórios judiciais, e restringe o relatório do PIA ao estritamente pertinente às metas socioeducativas."
    },
    {
      id: "jur-problema-sinase-e23",
      difficulty: "dificil",
      question: "Uma adolescente de 16 anos em cumprimento de Liberdade Assistida no CREAS apresenta uso problemático de crack, episódios de autoagressão e histórico de exploração sexual. O promotor oficia solicitando 'internação socioeducativa fechada para tratamento compulsório de drogadição'. Como a psicóloga do CREAS deve fundamentar sua manifestação técnica?",
      options: [
        "Esclarecer que privação de liberdade não é tratamento de saúde; acionar CAPSi/CAPS AD e rede.",
        "Apoiar a regressão imediata para internação fechada por três anos para afastar a jovem das ruas.",
        "Encaminhar a adolescente para internação vitalícia em comunidade terapêutica fechada sem ouvi-la.",
        "Suspender o acompanhamento no CREAS até que a adolescente comprove abstinência total prévia."
      ],
      correctIndex: 0,
      explanation: "Tanto a Lei do SINASE (art. 64) quanto a PNAISARI e a Reforma Psiquiátrica (Lei nº 10.216/2001) vedam utilizar a medida socioeducativa de internação como instrumento de 'tratamento compulsório' ou higienização social. Demandas de saúde mental e uso problemático de drogas devem ser cuidadas na RAPS/SUS (CAPSi, CAPS AD) em Projeto Terapêutico Singular articulado à proteção social contra exploração."
    },
    {
      id: "jur-problema-sinase-e24",
      difficulty: "dificil",
      question: "Na leitura crítica das trajetórias de adolescentes inseridos no SINASE (pesquisas do IPEA, CNJ e CREPOP/CFP), qual constatação sociodemográfica evidencia o peso das desigualdades estruturais no sistema socioeducativo brasileiro?",
      options: [
        "A maioria dos adolescentes internados pertence às classes médias e altas das capitais brasileiras.",
        "Predominam jovens negros, de baixa renda e com histórico prévio de evasão escolar e violação de direitos.",
        "O perfil dos adolescentes internados espelha proporcionalmente a distribuição racial e de renda do país.",
        "Quase a totalidade das internações decorre de crimes contra a vida com baixa taxa de vulnerabilidade."
      ],
      correctIndex: 1,
      explanation: "Levantamentos nacionais do SINASE e do CNJ comprovam que adolescentes privados de liberdade são majoritariamente meninos negros, periféricos e previamente atravessados por rupturas escolares, racismo estrutural e ausência de políticas básicas — exigindo do psicólogo uma prática contextualizada que jamais naturalize a desigualdade como defeito individual."
    },
    {
      id: "jur-problema-sinase-e25",
      difficulty: "dificil",
      question: "Sobre a 'internação-sanção' prevista no art. 122, inciso III do ECA (por descumprimento reiterado e injustificável de medida anteriormente imposta), qual é o seu prazo legal máximo e qual análise técnica compete ao psicólogo do CREAS antes de sugerir qualquer regressão?",
      options: [
        "Prazo máximo de 3 anos; o psicólogo deve requerer regressão automática após a primeira falta.",
        "Prazo mínimo de 1 ano; o psicólogo deve desconsiderar dificuldades de transporte ou ameaças no bairro.",
        "Prazo máximo de 3 meses; cabe investigar barreiras reais (ameaça, trabalho, saúde) antes de punir.",
        "Prazo indeterminado até o jovem assinar termo de obediência; dispensa audiência judicial prévia."
      ],
      correctIndex: 2,
      explanation: "Pelo art. 122, § 1º do ECA (e Súmula 265 do STJ, que exige oitiva prévia do adolescente), a internação-sanção nunca pode exceder 3 meses e só cabe diante de descumprimento reiterado e INJUSTIFICÁVEL. Antes de qualificar faltas como resistência, a equipe técnica do CREAS investiga barreiras concretas — como falta de vale-transporte, ameaça territorial, trabalho informal de subsistência ou sofrimento psíquico."
    },
    {
      id: "jur-problema-sinase-e26",
      difficulty: "dificil",
      question: "Como o princípio da 'incompletude institucional' do SINASE orienta concretamente a relação entre a equipe técnica de uma unidade de internação e os serviços públicos do território (escola, UBS, CAPS, cultura)?",
      options: [
        "Recomenda construir hospital, tribunal e escola fechados dentro dos muros para eliminar saídas.",
        "Determina que apenas psicólogos terceirizados de fora do estado podem atender os adolescentes.",
        "Proíbe a presença de familiares ou organizações culturais comunitárias no interior da unidade.",
        "Exige que a unidade não se baste como instituição total, articulando políticas públicas externas."
      ],
      correctIndex: 3,
      explanation: "A incompletude institucional — princípio estruturante do SINASE — contrapõe-se frontalmente ao modelo de 'instituição total' (Goffman). Ela exige que a unidade socioeducativa integre-se permanentemente às redes públicas territoriais de educação, SUS/RAPS, assistência social, cultura e esporte, preservando o pertencimento cidadão do adolescente."
    }
  ]);

  // =========================================================================
  // 7. VIOLÊNCIA DOMÉSTICA, LEI MARIA DA PENHA & VÍTIMAS (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-problema-violencia", [
    {
      id: "jur-problema-violencia-e01",
      difficulty: "facil",
      question: "De acordo com o art. 5º da Lei Maria da Penha (Lei nº 11.340/2006), em quais três âmbitos relacionais pode configurar-se a violência doméstica e familiar contra a mulher?",
      options: [
        "No âmbito da unidade doméstica, da família ou em qualquer relação íntima de afeto (com ou sem coabitação).",
        "Exclusivamente no interior da residência conjugal onde o casal reside formalmente há mais de dois anos.",
        "Somente entre cônjuges unidos por casamento civil registrado em cartório com filhos menores em comum.",
        "Apenas em vias públicas urbanas quando a agressão é presenciada por testemunhas policiais diretas."
      ],
      correctIndex: 0,
      explanation: "O art. 5º da Lei nº 11.340/2006 abrange três contextos: (1) unidade doméstica (convívio permanente com ou sem vínculo familiar, inclusive pessoas esporadicamente agregadas); (2) família (laços naturais, afinidade ou vontade expressa); e (3) qualquer relação íntima de afeto (namoro, ex-parceiros), independentemente de coabitação."
    },
    {
      id: "jur-problema-violencia-e02",
      difficulty: "facil",
      question: "Segundo o art. 7º, inciso III da Lei Maria da Penha, qual situação também caracteriza expressamente 'violência sexual' além do constrangimento físico à relação sexual não desejada?",
      options: [
        "Qualquer desacordo financeiro sobre o pagamento das despesas escolares mensais da casa.",
        "Impedir a mulher de usar método contraceptivo ou forçá-la ao matrimônio, à gravidez ou ao aborto.",
        "Recusar-se a compartilhar senhas pessoais de contas bancárias individuais com o cônjuge.",
        "Criticar as escolhas profissionais da mulher diante de colegas em reuniões corporativas."
      ],
      correctIndex: 1,
      explanation: "O art. 7º, III da Lei nº 11.340/2006 adota conceito amplo de violência sexual alinhado aos direitos humanos: além de forçar a presenciar ou participar de ato sexual indesejado, inclui impedir o uso de contraceptivos, forçar gravidez, aborto, matrimônio ou prostituição, ou limitar o exercício dos direitos sexuais e reprodutivos."
    },
    {
      id: "jur-problema-violencia-e03",
      difficulty: "facil",
      question: "Na rede especializada de enfrentamento à violência contra a mulher no Brasil, qual é a diferença operacional essencial entre o CRAM (Centro de Referência de Atendimento à Mulher) e a Casa-Abrigo?",
      options: [
        "O CRAM é uma delegacia de polícia armada; a Casa-Abrigo é um cartório de registro civil.",
        "Ambos possuem endereço divulgado amplamente em mapas públicos para facilitar visitas de familiares.",
        "O CRAM oferece acolhimento psicossocial aberto; a Casa-Abrigo é sigilosa para risco iminente de morte.",
        "A Casa-Abrigo atende exclusivamente homens autores de violência em grupos reflexivos semanais."
      ],
      correctIndex: 2,
      explanation: "Enquanto o CRAM e a Casa da Mulher Brasileira são serviços públicos de acesso aberto voltados ao acolhimento psicossocial, jurídico e encaminhamento à rede, a Casa-Abrigo é serviço de acolhimento provisório de endereço estritamente sigiloso destinado a mulheres (e seus filhos) sob ameaça iminente de morte."
    },
    {
      id: "jur-problema-violencia-e04",
      difficulty: "facil",
      question: "No modelo do Ciclo da Violência proposto por Lenore Walker, qual comportamento costuma caracterizar a mulher durante a 'Fase 1' (Aumento da Tensão)?",
      options: [
        "Sentimento de completa tranquilidade por acreditar que os episódios violentos nunca ocorreram.",
        "Decisão imediata e linear de romper a relação sem experimentar medo ou ambivalência afetiva.",
        "Desinteresse absoluto pela segurança dos filhos ou pela estabilidade emocional do ambiente doméstico.",
        "Hipervigilância e esforço constante de 'pisar em ovos' para acalmar o agressor e evitar a explosão."
      ],
      correctIndex: 3,
      explanation: "Na Fase 1 descrita por Lenore Walker, acumulam-se incidentes menores de irritabilidade, controle, insultos e ameaças veladas. A mulher frequentemente tenta gerenciar o humor do agressor ('pisar em ovos') para evitar a eclosão da violência aguda, muitas vezes assumindo indevidamente a culpa pela tensão criada pelo agressor."
    },
    {
      id: "jur-problema-violencia-e05",
      difficulty: "facil",
      question: "De acordo com o art. 24-A da Lei Maria da Penha (incluído pela Lei nº 13.641/2018), qual é a consequência jurídica quando o agressor descumpre uma Medida Protetiva de Urgência fixada pelo juiz?",
      options: [
        "Configura crime específico punível com pena privativa de liberdade, cabendo prisão em flagrante.",
        "Gera apenas advertência administrativa leve enviada por carta simples ao endereço do agressor.",
        "Resulta no arquivamento imediato das medidas protetivas por perda automática de eficácia legal.",
        "Converte-se obrigatoriamente em pagamento de duas cestas básicas a entidade filantrópica local."
      ],
      correctIndex: 0,
      explanation: "O art. 24-A da Lei nº 11.340/2006 tipificou o descumprimento de decisão judicial que defere medidas protetivas de urgência como crime próprio (com pena agravada posteriormente pela Lei nº 14.994/2024), reforçando a efetividade protetiva e impedindo que o delegado arbitre fiança na prisão em flagrante."
    },
    {
      id: "jur-problema-violencia-e06",
      difficulty: "facil",
      question: "Qual serviço público telefônico nacional, gratuito e de funcionamento contínuo (24 horas) integra a rede de enfrentamento à violência contra a mulher para oferecer orientação sobre direitos, serviços especializados e encaminhamento de denúncias?",
      options: [
        "Disque 192 (SAMU).",
        "Central de Atendimento à Mulher — Ligue 180.",
        "Disque 193 (Corpo de Bombeiros).",
        "Central 135 (Previdência Social)."
      ],
      correctIndex: 1,
      explanation: "O Ligue 180 (Central de Atendimento à Mulher) é canal público nacional e gratuito que informa sobre a Lei Maria da Penha, orienta sobre a localização de DEAMs, CRAMs e Casas da Mulher Brasileira e registra denúncias de violência contra mulheres, inclusive via WhatsApp."
    },
    {
      id: "jur-problema-violencia-e07",
      difficulty: "facil",
      question: "Qual garantia trabalhista está expressamente prevista no art. 9º, § 2º, inciso II da Lei Maria da Penha para assegurar proteção e autonomia financeira à mulher em situação de violência doméstica?",
      options: [
        "Demissão imediata por justa causa para evitar deslocamentos até o ambiente de trabalho.",
        "Substituição obrigatória do salário mensal por benefício assistencial pago pelo próprio agressor.",
        "Manutenção do vínculo trabalhista, quando necessário o afastamento do trabalho, por até seis meses.",
        "Proibição de a mulher exercer atividade remunerada enquanto durar a medida protetiva de urgência."
      ],
      correctIndex: 2,
      explanation: "O art. 9º, § 2º da Lei nº 11.340/2006 prevê mecanismos concretos de proteção à integridade física e psicológica da mulher, incluindo o acesso prioritário à remoção (se servidora pública) e a manutenção do vínculo trabalhista por até seis meses quando o afastamento do local de trabalho for necessário à sua segurança."
    },
    {
      id: "jur-problema-violencia-e08",
      difficulty: "facil",
      question: "Qual lei brasileira incluiu o crime específico de 'violência psicológica contra a mulher' no Código Penal (art. 147-B), tipificando condutas que causem dano emocional e prejudiquem seu pleno desenvolvimento ou visem controlar suas ações?",
      options: [
        "Lei nº 8.069/1990 (ECA).",
        "Lei nº 10.216/2001 (Reforma Psiquiátrica).",
        "Lei nº 12.318/2010 (Alienação Parental).",
        "Lei nº 14.188/2021 (Programa Sinal Vermelho)."
      ],
      correctIndex: 3,
      explanation: "A Lei nº 14.188/2021 instituiu o Programa Sinal Vermelho e incluiu o art. 147-B no Código Penal, criminalizando autonomamente a violência psicológica contra a mulher — fortalecendo o reconhecimento jurídico de danos emocionais produzidos por ameaças, constrangimentos, humilhações, manipulação, isolamento e chantagem."
    },
    {
      id: "jur-problema-violencia-e09",
      difficulty: "facil",
      question: "Nos Juizados de Violência Doméstica e Familiar contra a Mulher (arts. 29 e 30 da Lei Maria da Penha), qual é a atribuição legal da equipe de atendimento multidisciplinar composta por psicólogos, assistentes sociais e áreas afins?",
      options: [
        "Fornecer subsídios técnicos ao juiz, MP e Defensoria e desenvolver orientação e encaminhamentos.",
        "Conduzir investigações policiais sigilosas substituindo o trabalho das delegacias especializadas.",
        "Impor sessões de reconciliação conjugal obrigatórias antes de deferir medidas protetivas.",
        "Julgar recursos criminais de segunda instância dispensando a participação dos desembargadores."
      ],
      correctIndex: 0,
      explanation: "Os arts. 29 e 30 da Lei nº 11.340/2006 estabelecem que a equipe multidisciplinar fornece subsídios por escrito (laudos/relatórios) ou verbalmente em audiência ao juiz, MP e Defensoria Pública, além de desenvolver trabalhos de orientação, encaminhamento e prevenção voltados à ofendida, aos familiares e ao agressor."
    },
    {
      id: "jur-problema-violencia-e10",
      difficulty: "medio",
      question: "No acolhimento psicológico de uma mulher em situação de violência doméstica no CRAM ou no SUS que decide ainda não registrar boletim de ocorrência por medo de retaliação, qual estratégia técnica concreta o psicólogo deve construir junto a ela?",
      options: [
        "Encerrar o atendimento no serviço afirmando que sem boletim de ocorrência não há cuidado possível.",
        "Elaborar um Plano de Segurança individualizado com rede de apoio, rotas de saída e sinais de alerta.",
        "Telefonar imediatamente para o agressor convidando-o para uma entrevista de mediação no serviço.",
        "Convencer a mulher de que seu medo é exagerado caso ainda não tenha sofrido lesão corporal grave."
      ],
      correctIndex: 1,
      explanation: "A elaboração participativa do Plano de Segurança (Safety Planning) respeita a autonomia da mulher enquanto reduz o risco letal: pactuam-se códigos de alerta com vizinhos/familiares de confiança, separação segura de documentos/dinheiro, mapeamento de rotas de saída e contatos de emergência (190, 180, CRAM, Defensoria) caso a escalada se agrave."
    },
    {
      id: "jur-problema-violencia-e11",
      difficulty: "medio",
      question: "Na evolução temporal do Ciclo da Violência (Lenore Walker), qual dinâmica costuma ocorrer à medida que os episódios violentos se repetem ao longo dos anos sem intervenção protetiva?",
      options: [
        "A fase da 'lua de mel' torna-se cada vez mais longa até extinguir espontaneamente a violência.",
        "A violência permanece sempre na mesma intensidade inicial sem risco de evolução para feminicídio.",
        "A fase da 'lua de mel' tende a encurtar ou desaparecer, enquanto a frequência e gravidade escalam.",
        "A fase de aumento da tensão desaparece deixando apenas discussões verbais leves e ocasionais."
      ],
      correctIndex: 2,
      explanation: "Lenore Walker e estudos sobre feminicídio demonstram a natureza em espiral crescente da violência doméstica: com o tempo, os intervalos de arrependimento ('lua de mel') encurtam-se ou somem, as agressões tornam-se mais frequentes e letais, e a tentativa de separação configura o período de maior vulnerabilidade para o feminicídio."
    },
    {
      id: "jur-problema-violencia-e12",
      difficulty: "medio",
      question: "Na Lei Maria da Penha (art. 16) e na Súmula nº 542 do STJ, como funciona a questão da 'renúncia/retratação' da representação criminal pela mulher ofendida, e qual compreensão psicológica evita julgá-la moralmente quando manifesta ambivalência?",
      options: [
        "Qualquer crime da Lei Maria da Penha pode ser arquivado por simples telefonema da mulher à delegacia.",
        "A mulher que hesita em processar o agressor perde definitivamente o direito a futuras medidas protetivas.",
        "Em lesão corporal, a mulher tem prazo de 24 horas para perdoar o agressor na própria delegacia.",
        "Lesão corporal é ação pública incondicionada; quando cabe retratação, só perante juiz — sem culpar a mulher."
      ],
      correctIndex: 3,
      explanation: "Pela Súmula 542 do STJ (e ADI 4424 do STF), a ação penal relativa ao crime de lesão corporal em violência doméstica é pública incondicionada; nos crimes condicionados à representação (como ameaça), eventual retratação só pode ocorrer em audiência especial perante o juiz antes do recebimento da denúncia (art. 16). A Psicologia compreende a ambivalência à luz do medo, do ciclo afetivo e da dependência, jamais punindo ou culpando a mulher."
    },
    {
      id: "jur-problema-violencia-e13",
      difficulty: "medio",
      question: "Na assistência psicológica a mulheres vítimas de violência doméstica e sexual, qual dilema ético-profissional envolveu a alteração da Lei nº 10.778/2003 pela Lei nº 13.931/2019 acerca da comunicação compulsória à polícia em até 24 horas?",
      options: [
        "Tensão entre notificação policial automática e o sigilo/autonomia/segurança da mulher adulta (CFP).",
        "Conflito meramente burocrático sobre qual cor de formulário utilizar nos prontuários do SUS.",
        "Proibição expressa de psicólogos preencherem a ficha epidemiológica sigilosa do SINAN.",
        "Isenção de profissionais de saúde de notificar suspeitas de violência contra crianças e adolescentes."
      ],
      correctIndex: 0,
      explanation: "Enquanto a notificação ao Conselho Tutelar para crianças/adolescentes (ECA) e a notificação epidemiológica sigilosa no SINAN são consolidadas, a exigência da Lei nº 13.931/2019 de comunicar à polícia casos de mulheres adultas gerou forte debate ético (Notas Técnicas do CFP e pareceres do Ministério da Saúde/PGR), pois acionar a polícia sem consentimento nem plano de segurança pode quebrar o vínculo com a saúde e precipitar retaliações letais."
    },
    {
      id: "jur-problema-violencia-e14",
      difficulty: "medio",
      question: "A Lei nº 13.718/2018 (art. 218-C do Código Penal) e a Lei nº 13.772/2018 (que incluiu a violação da intimidade na Lei Maria da Penha) passaram a enfrentar a violência digital de gênero, como a divulgação não consensual de imagens íntimas ('pornografia de vingança'). Qual repercussão psicológica e diretriz de acolhimento são centrais nesses casos?",
      options: [
        "Considerar a exposição digital menos grave por não deixar hematomas corporais mensuráveis.",
        "Reconhecer trauma contínuo/vergonha induzida, validar a vítima sem culpar e orientar rede jurídica.",
        "Advertir a mulher no atendimento de que não deveria ter enviado fotos em relacionamentos prévios.",
        "Recomendar que a vítima procure o ex-parceiro para negociar pessoalmente a remoção das imagens."
      ],
      correctIndex: 1,
      explanation: "A violência digital de gênero produz dano psíquico contínuo pela replicação viral e exposição pública (gerando ansiedade grave, isolamento social e risco de suicídio). O acolhimento psicológico ético desconstrói a culpabilização moral ('quem mandou tirar foto'), oferece cuidado em saúde mental e articula orientação jurídica célere para remoção de conteúdo e responsabilização do autor."
    },
    {
      id: "jur-problema-violencia-e15",
      difficulty: "medio",
      question: "Qual contribuição psicossocial específica os 'grupos de mulheres' realizados nos CRAMs e CREAS oferecem no processo de superação de situações de violência doméstica?",
      options: [
        "Substituem integralmente as medidas protetivas judiciais e o acompanhamento da DEAM.",
        "Exigem exposição obrigatória de todos os detalhes traumáticos logo na primeira reunião grupal.",
        "Rompem o isolamento, desnaturalizam a culpa individual e constroem suporte coletivo e autonomia.",
        "Selecionam quais mulheres apresentam perfil emocional adequado para retomar o casamento."
      ],
      correctIndex: 2,
      explanation: "O isolamento social é uma das táticas centrais do agressor doméstico. Ao compartilhar experiências em espaço grupal seguro mediado por profissionais (CREPOP/CFP), as mulheres percebem que a violência não é 'culpa privada' ou destino individual, mas fenômeno estrutural de gênero — fortalecendo autoestima, laços solidários e projetos autônomos."
    },
    {
      id: "jur-problema-violencia-e16",
      difficulty: "medio",
      question: "Na clínica do trauma aplicada a mulheres submetidas a violência doméstica prolongada (Judith Herman), como sintomas como hipervigilância, dissociação, confusão decisória e baixa autoestima devem ser interpretados pelo psicólogo jurídico?",
      options: [
        "Como evidência de simulação processual deliberada para obter vantagem na partilha de bens.",
        "Como traços inatos de personalidade dependente que explicariam por que a mulher 'escolheu' o agressor.",
        "Como critério suficiente para interditar civilmente a mulher e retirar-lhe a guarda dos filhos.",
        "Como respostas previsíveis ao trauma complexo e controle coercitivo crônico, e não 'desequilíbrio'."
      ],
      correctIndex: 3,
      explanation: "Judith Herman ('Trauma e Recuperação') descreveu o trauma complexo resultante de cativeiro relacional prolongado. Compreender esses sintomas como respostas adaptativas à violência crônica impede que o Judiciário patologize a vítima — equívoco comum quando o agressor se apresenta calmo em audiência e acusa a mulher abalada de 'instável'."
    },
    {
      id: "jur-problema-violencia-e17",
      difficulty: "medio",
      question: "A Lei nº 14.321/2022 incluiu na Lei de Abuso de Autoridade o tipo penal específico de 'violência institucional'. Qual conduta praticada por agentes públicos contra vítimas ou testemunhas de violência é coibida por essa norma?",
      options: [
        "Submeter a vítima a procedimentos desnecessários, repetitivos ou invasivos que a façam reviver o trauma.",
        "Encaminhar a mulher em situação de violência ao atendimento psicossocial especializado do CRAM.",
        "Aplicar o Formulário Nacional de Avaliação de Risco (FRIDA) durante o acolhimento na rede.",
        "Conceder medida protetiva de urgência de afastamento do agressor com base no relato da ofendida."
      ],
      correctIndex: 0,
      explanation: "A Lei nº 14.321/2022 tipificou a violência institucional (art. 15-A da Lei nº 13.869/2019), punindo agentes públicos que submetam vítimas ou testemunhas de crimes violentos a procedimentos desnecessários, repetitivos ou invasivos que as levem a reviver, sem estrita necessidade, a situação de violência ou sofrimento."
    },
    {
      id: "jur-problema-violencia-e18",
      difficulty: "medio",
      question: "A Lei nº 14.132/2021 tipificou o crime de perseguição (stalking — art. 147-A do Código Penal), frequentemente presente após o término de relacionamentos abusivos. Qual é o impacto psicológico típico dessa conduta e sua relevância na avaliação de risco?",
      options: [
        "Trata-se apenas de demonstração romântica intensa sem associação estatística com violência grave.",
        "Produz terror contínuo, restrição da liberdade cotidiana e é indicador crítico de risco de feminicídio.",
        "Ocorre somente quando o agressor utiliza violência física direta na porta do trabalho da vítima.",
        "Cessa automaticamente após o bloqueio do número de telefone, dispensando medidas protetivas."
      ],
      correctIndex: 1,
      explanation: "O stalking (presencial ou virtual/ciberstalking) invade a privacidade, destrói o senso básico de segurança e configura um dos fatores de alerta presentes no Formulário Nacional de Avaliação de Risco (FRIDA) fortemente associados à escalada para o feminicídio pós-separação."
    },
    {
      id: "jur-problema-violencia-e19",
      difficulty: "dificil",
      question: "A Lei nº 14.994/2024 ('Pacote Antifeminicídio') transformou o feminicídio em crime autônomo no Código Penal (art. 121-A) com pena mais severa. No campo da Psicologia Jurídica e das políticas públicas, qual demanda crítica frequentemente negligenciada emerge após a consumação de um feminicídio?",
      options: [
        "A necessidade de manter as crianças órfãs em contato obrigatório semanal com o autor do crime.",
        "O encerramento automático do acompanhamento psicossocial familiar logo após a prisão do agressor.",
        "A proteção integral, luto traumático e acolhimento psicossocial contínuo aos órfãos do feminicídio.",
        "A substituição dos serviços da RAPS por grupos reflexivos exclusivos para testemunhas distantes."
      ],
      correctIndex: 2,
      explanation: "Além da prevenção ao feminicídio, a Psicologia Jurídica e a Lei nº 14.717/2023 (pensão especial aos filhos órfãos de feminicídio) destacam a extrema vulnerabilidade de crianças e adolescentes sobreviventes — frequentemente testemunhas do crime praticado pelo próprio pai ou padrasto — exigindo cuidado intensivo ao luto traumático, guarda protetiva segura e suporte da rede SUS/SUAS."
    },
    {
      id: "jur-problema-violencia-e20",
      difficulty: "dificil",
      question: "No acolhimento psicossocial a mulheres com deficiência (física, intelectual, sensorial ou psicossocial) em situação de violência doméstica, qual barreira específica precisa ser mapeada e enfrentada pelas equipes jurídicas e da rede de proteção?",
      options: [
        "A inexistência de proteção da Lei Maria da Penha para mulheres com deficiência no ordenamento atual.",
        "O fato estatístico de que mulheres com deficiência nunca sofrem violência patrimonial ou sexual.",
        "A dispensa legal de acessibilidade comunicacional em delegacias e audiências de medidas protetivas.",
        "Dependência cotidiana de cuidadores agressores, descrédito capacitista dos relatos e falta de acessibilidade."
      ],
      correctIndex: 3,
      explanation: "Na interseção entre Lei Maria da Penha e LBI (Lei nº 13.146/2015), mulheres com deficiência enfrentam vulnerabilidade agravada: o agressor muitas vezes é o próprio cuidador ou controlador de benefícios/medicamentos, delegacias e abrigos carecem de acessibilidade física e comunicacional (Libras, CAA), e preconceitos capacitistas tendem a descredibilizar seus relatos."
    },
    {
      id: "jur-problema-violencia-e21",
      difficulty: "dificil",
      question: "Na literatura brasileira sobre grupos reflexivos com homens autores de violência doméstica (Adriano Beiras; Fernando Acosta; Lei nº 13.984/2020), qual critério metodológico diferencia um grupo reflexivo qualificado de uma intervenção ineficaz ou antiética?",
      options: [
        "Articulação à rede de proteção à mulher, enfoque de gênero, responsabilização e monitoramento de risco.",
        "Garantia de sigilo absoluto mesmo diante de ameaça iminente de feminicídio anunciada no grupo.",
        "Adoção de palestras punitivas humilhantes focadas em rotular os homens como monstros irrecuperáveis.",
        "Inclusão simultânea das esposas ou ex-companheiras nas mesmas sessões para confrontar versões."
      ],
      correctIndex: 0,
      explanation: "Diretrizes técnicas nacionais (CNJ; Beiras et al.; CREPOP/CFP) estabelecem que grupos reflexivos devem operar sob perspectiva feminista/de gênero e direitos humanos, priorizando a segurança da mulher (com quebra ética de sigilo diante de risco letal iminente, segundo o menor prejuízo), responsabilizando o homem sem humilhação moralista nem conivência com justificativas machistas."
    },
    {
      id: "jur-problema-violencia-e22",
      difficulty: "dificil",
      question: "O conceito de 'controle coercitivo' (coercive control), sistematizado pelo sociólogo Evan Stark e incorporado em protocolos forenses contemporâneos, amplia a compreensão da violência doméstica porque:",
      options: [
        "Reduz a análise jurídica exclusivamente à gravidade de lesões físicas isoladas registradas no IML.",
        "Evidencia um padrão contínuo de dominação (vigilância, isolamento, medo) que aprisiona a liberdade.",
        "Sustenta que a violência doméstica decorre de explosões pontuais de raiva sem assimetria de gênero.",
        "Recomenda substituir medidas protetivas por mediação conjugal quando não há hematomas visíveis."
      ],
      correctIndex: 1,
      explanation: "Evan Stark demonstrou que reduzir a violência doméstica a 'incidentes físicos isolados' invisibiliza a real natureza do abuso: um regime cotidiano e cumulativo de micro-regulações, vigilância, controle financeiro, humilhação e isolamento que subtrai a liberdade e a autonomia da mulher, sendo forte preditor de letalidade."
    },
    {
      id: "jur-problema-violencia-e23",
      difficulty: "dificil",
      question: "No atendimento a mulheres vítimas de violência sexual que buscam o serviço de abortamento previsto em lei (art. 128, II do Código Penal), qual postura ética é exigida do psicólogo hospitalar ou jurídico conforme a Norma Técnica do Ministério da Saúde e o Código de Ética?",
      options: [
        "Exigir boletim de ocorrência policial e autorização judicial prévia antes de acolher a mulher.",
        "Aplicar testes para verificar se a mulher está mentindo sobre o estupro antes de liberar o cuidado.",
        "Oferecer escuta sigilosa e não julgadora sem exigir BO ou alvará judicial, respeitando a decisão.",
        "Tentar persuadir moralmente a mulher a prosseguir com a gestação apresentando convicções pessoais."
      ],
      correctIndex: 2,
      explanation: "A legislação brasileira e a Norma Técnica do Ministério da Saúde não exigem boletim de ocorrência nem autorização judicial para o aborto legal decorrente de estupro, bastando o relato da mulher e a avaliação clínica multidisciplinar. O Código de Ética veda induzir convicções morais ou religiosas e exige acolhimento ético, sigiloso e não revitimizante."
    },
    {
      id: "jur-problema-violencia-e24",
      difficulty: "dificil",
      question: "Em Juizados de Violência Doméstica, observa-se por vezes o fenômeno do 'deslocamento do litígio' (ou 'violência processual'), no qual o agressor ajuíza múltiplas ações cíveis, criminais infundadas ou acusações de alienação parental contra a mulher após a separação. Qual análise técnica o psicólogo jurídico precisa sustentar diante desse cenário?",
      options: [
        "Interpretar o volume elevado de processos como prova de conflito simétrico igualmente alimentado por ambos.",
        "Desconsiderar o histórico de violência doméstica prévio para manter neutralidade aparente nas ações cíveis.",
        "Recomendar suspensão imediata das medidas protetivas para testar a boa-fé comunicacional do agressor.",
        "Identificar o uso instrumental do Judiciário como extensão do controle coercitivo e da violência psicológica."
      ],
      correctIndex: 3,
      explanation: "Pesquisas feministas e relatórios jurídicos internacionais (como o Protocolo para Julgamento com Perspectiva de Gênero do CNJ — Res. CNJ nº 492/2023) alertam para a 'violência processual' (litigância abusiva): agressores utilizam o sistema de justiça para desgastar emocional e financeiramente a mulher e perpetuar o controle pós-separação."
    },
    {
      id: "jur-problema-violencia-e25",
      difficulty: "dificil",
      question: "Qual determinação normativa da Resolução CNJ nº 492/2023 tornou obrigatória no Poder Judiciário brasileiro a adoção do 'Protocolo para Julgamento com Perspectiva de Gênero', dialogando diretamente com a atuação crítica da Psicologia Jurídica?",
      options: [
        "Combater estereótipos machistas e vieses estruturais na produção de provas, escutas e decisões.",
        "Substituir integralmente as equipes psicossociais dos fóruns por algoritmos de risco de gênero.",
        "Restringir a aplicação da perspectiva de gênero exclusivamente às varas criminais de feminicídio.",
        "Autorizar questionamentos sobre vida sexual pregressa da vítima para avaliar sua credibilidade."
      ],
      correctIndex: 0,
      explanation: "A Resolução CNJ nº 492/2023 tornou obrigatória em todo o Judiciário a observância do Protocolo para Julgamento com Perspectiva de Gênero (cível, família, trabalho e penal). Para psicólogos jurídicos, esse marco reforça o dever ético de desconstruir estereótipos de gênero (como 'mãe ideal' ou 'vítima perfeita') nos estudos psicossociais e laudos."
    },
    {
      id: "jur-problema-violencia-e26",
      difficulty: "dificil",
      question: "Ao atender em serviço especializado (CRAM) uma mulher indígena ou residente em área rural isolada em situação de violência doméstica, qual conduta do psicólogo evidencia competência cultural e articulação protetiva de rede?",
      options: [
        "Aplicar um roteiro padronizado urbano idêntico sem considerar distância, território ou pertencimento.",
        "Pactuar proteção respeitando singularidade cultural, território, barreiras de acesso e lideranças seguras.",
        "Impor o desligamento definitivo da mulher de sua comunidade rural como condição para atendimento.",
        "Abster-se de oferecer proteção estatal alegando que violência contra a mulher é questão cultural privada."
      ],
      correctIndex: 1,
      explanation: "As Referências Técnicas do CREPOP/CFP destacam que a competência intercultural jamais relativiza violações de direitos humanos, mas também recusa soluções etnocêntricas descoladas da realidade territorial. É essencial mapear barreiras geográficas, econômicas e linguísticas e construir redes protetivas situadas em diálogo respeitoso com a mulher e sua realidade."
    }
  ]);

  // =========================================================================
  // 8. CURATELA, CAPACIDADE CIVIL LBI & MEDIAÇÃO (26 novas: 9F / 9M / 8D)
  // =========================================================================
  add("jur-problema-interdicao", [
    {
      id: "jur-problema-interdicao-e01",
      difficulty: "facil",
      question: "Qual tratado internacional foi incorporado ao ordenamento brasileiro com status equivalente ao de Emenda Constitucional (Decreto nº 6.949/2009), servindo de fundamento direto para a mudança paradigmática da Lei Brasileira de Inclusão (LBI)?",
      options: [
        "Convenção de Viena sobre Relações Diplomáticas de 1961.",
        "Acordo Comercial Multilateral sobre Propriedade Intelectual.",
        "Convenção da ONU sobre os Direitos das Pessoas com Deficiência.",
        "Tratado Internacional de Cooperação Penal Aduaneira."
      ],
      correctIndex: 2,
      explanation: "A Convenção da ONU sobre os Direitos das Pessoas com Deficiência (e seu Protocolo Facultativo) foi o primeiro tratado de direitos humanos aprovado no Brasil com quórum de emenda constitucional (art. 5º, § 3º da CF/88). Seu art. 12 consagrou a igualdade de capacidade legal, inspirando diretamente a LBI (Lei nº 13.146/2015)."
    },
    {
      id: "jur-problema-interdicao-e02",
      difficulty: "facil",
      question: "Após as reformas promovidas pela Lei Brasileira de Inclusão (LBI - Lei nº 13.146/2015) no art. 3º do Código Civil brasileiro, qual é o ÚNICO grupo que permanece juridicamente classificado como 'absolutamente incapaz' de exercer pessoalmente os atos da vida civil?",
      options: [
        "Pessoas com diagnóstico de esquizofrenia ou transtorno bipolar grave.",
        "Pessoas idosas com idade superior a oitenta anos residentes em instituições.",
        "Pessoas com deficiência intelectual ou deficiência auditiva severa.",
        "Os menores de 16 (dezesseis) anos de idade."
      ],
      correctIndex: 3,
      explanation: "A LBI revolucionou o Código Civil brasileiro ao revogar os incisos do art. 3º ligados à enfermidade ou deficiência mental: atualmente, apenas os menores de 16 anos são absolutamente incapazes. Pessoas adultas que, por causa transitória ou permanente, não puderem exprimir sua vontade enquadram-se como relativamente incapazes (art. 4º, III do CC), sujeitas a curatela restrita e proporcional."
    },
    {
      id: "jur-problema-interdicao-e03",
      difficulty: "facil",
      question: "De acordo com o art. 1.783-A do Código Civil (incluído pela LBI), quem detém legitimidade EXCLUSIVA para requerer judicialmente a instauração da Tomada de Decisão Apoiada (TDA)?",
      options: [
        "A própria pessoa com deficiência, exercendo diretamente sua autonomia civil.",
        "Qualquer instituição bancária credora interessada em garantir contratos financeiros.",
        "O médico psiquiatra assistente sem necessidade de consentimento da pessoa interessada.",
        "Exclusivamente o Ministério Público estadual mediante pedido de ofício compulsório."
      ],
      correctIndex: 0,
      explanation: "Diferentemente da curatela (que pode ser requerida por familiares ou pelo MP em casos extremos), a Tomada de Decisão Apoiada (art. 1.783-A do CC) só pode ser proposta pela própria pessoa com deficiência, reforçando seu protagonismo e o caráter voluntário e emancipatório do instituto."
    },
    {
      id: "jur-problema-interdicao-e04",
      difficulty: "facil",
      question: "Segundo o art. 85, § 1º da Lei Brasileira de Inclusão (LBI), o que ocorre com o direito ao voto e aos direitos políticos de uma pessoa com deficiência que passa a estar sob medida excepcional de curatela?",
      options: [
        "O título eleitoral é cancelado automaticamente assim que a sentença de curatela é assinada.",
        "O direito ao voto permanece plenamente preservado, pois a curatela limita-se a atos patrimoniais.",
        "O curador passa a exercer o voto na urna eletrônica em substituição à pessoa curatelada.",
        "A pessoa curatelada só pode votar mediante aprovação prévia em exame cognitivo eleitoral."
      ],
      correctIndex: 1,
      explanation: "O art. 85, § 1º da LBI estabelece de forma cristalina que a definição da curatela não alcança o direito ao próprio corpo, à sexualidade, ao matrimônio, à privacidade, à educação, à saúde, ao trabalho e ao VOTO — reafirmando o pleno exercício da cidadania política."
    },
    {
      id: "jur-problema-interdicao-e05",
      difficulty: "facil",
      question: "Qual resolução do Conselho Nacional de Justiça (CNJ) instituiu a Política Judiciária Nacional de Tratamento Adequado dos Conflitos de Interesses, impulsionando a criação dos CEJUSCs e a mediação judicial no Brasil?",
      options: [
        "Resolução CNJ nº 213/2015.",
        "Resolução CNJ nº 487/2023.",
        "Resolução CNJ nº 125/2010.",
        "Resolução CNJ nº 367/2021."
      ],
      correctIndex: 2,
      explanation: "A Resolução CNJ nº 125/2010 inaugurou a Política Judiciária Nacional de Tratamento Adequado dos Conflitos, criando os NUPEMECs (Núcleos Permanentes) e os CEJUSCs (Centros Judiciários de Solução de Conflitos e Cidadania) e consolidando a mediação e a conciliação como instrumentos centrais de acesso à justiça."
    },
    {
      id: "jur-problema-interdicao-e06",
      difficulty: "facil",
      question: "O que são os CEJUSCs (Centros Judiciários de Solução de Conflitos e Cidadania) estruturados a partir da Resolução CNJ nº 125/2010 e do CPC/2015?",
      options: [
        "Unidades prisionais especiais destinadas ao cumprimento de medidas de segurança fechadas.",
        "Cartórios criminais responsáveis pela expedição de mandados de busca e apreensão policiais.",
        "Hospitais psiquiátricos vinculados aos tribunais para exames de sanidade mental de réus.",
        "Unidades do Judiciário voltadas a sessões de mediação, conciliação e orientação cidadã."
      ],
      correctIndex: 3,
      explanation: "Previstos na Resolução CNJ nº 125/2010 e no art. 165 do CPC/2015, os CEJUSCs concentram a realização de sessões e audiências de conciliação e mediação (pré-processuais e processuais), além de serviços de atendimento e orientação ao cidadão, contando frequentemente com psicólogos capacitados como mediadores."
    },
    {
      id: "jur-problema-interdicao-e07",
      difficulty: "facil",
      question: "Conforme o art. 753, § 1º do Código de Processo Civil (CPC/2015), como deve ser realizada preferencialmente a perícia em ações judiciais de curatela?",
      options: [
        "Por equipe composta por expertos com formação multidisciplinar (como psicologia, medicina e serviço social).",
        "Exclusivamente por um único profissional administrativo do cartório mediante análise de documentos.",
        "Apenas por entrevista telefônica rápida com os familiares que ajuizaram a ação de curatela.",
        "Por votação secreta dos vizinhos do bairro onde reside a pessoa cuja curatela foi requerida."
      ],
      correctIndex: 0,
      explanation: "O art. 753, § 1º do CPC/2015 prevê expressamente que a perícia na ação de curatela pode ser realizada por equipe com formação multidisciplinar, superando o antigo modelo exclusivamente psiquiátrico e alinhando-se à perspectiva biopsicossocial da Lei Brasileira de Inclusão (LBI)."
    },
    {
      id: "jur-problema-interdicao-e08",
      difficulty: "facil",
      question: "Qual lei federal brasileira dispõe especificamente sobre a mediação entre particulares como meio de solução de controvérsias e sobre a autocomposição de conflitos no âmbito da administração pública?",
      options: [
        "Lei nº 12.594/2012.",
        "Lei nº 13.140/2015.",
        "Lei nº 11.340/2006.",
        "Lei nº 13.431/2017."
      ],
      correctIndex: 1,
      explanation: "A Lei nº 13.140/2015 (Lei de Mediação), em harmonia com o CPC/2015 e a Res. CNJ nº 125/2010, regulamenta a mediação judicial e extrajudicial no Brasil, fixando princípios como imparcialidade, isonomia, oralidade, informalidade, autonomia da vontade, busca do consenso, confidencialidade e boa-fé."
    },
    {
      id: "jur-problema-interdicao-e09",
      difficulty: "facil",
      question: "Na linguagem técnica de laudos e estudos psicossociais alinhados à LBI (Lei nº 13.146/2015) e às recomendações do CFP, qual expressão deve ser utilizada ao referir-se ao sujeito, evitando termos capacitistas e ultrapassados?",
      options: [
        "Pessoa portadora de necessidades especiais irreversíveis.",
        "Sujeito inválido ou excepcional incapaz de vida autônoma.",
        "Pessoa com deficiência (enfatizando primeiro a pessoa, não a condição).",
        "Paciente deficiente mental absoluto sob tutela permanente."
      ],
      correctIndex: 2,
      explanation: "A Convenção da ONU e a LBI consagraram a expressão 'pessoa com deficiência', eliminando expressões obsoletas e capacitistas ('portador', 'inválido', 'excepcional', 'débil mental'). Essa escolha linguística reflete o modelo social que afirma a dignidade humana em primeiro lugar e localiza a deficiência na interação com barreiras sociais."
    },
    {
      id: "jur-problema-interdicao-e10",
      difficulty: "medio",
      question: "Segundo o art. 755 do CPC/2015 e a LBI, o que o juiz deve fixar obrigatoriamente na sentença que decreta excepcionalmente a curatela — ponto para o qual a avaliação psicológica forense fornece subsídio fundamental?",
      options: [
        "A proibição absoluta de o curatelado casar-se, trabalhar ou escolher seu tratamento médico.",
        "O modelo genérico padronizado retirando todos os direitos civis do sujeito por prazo vitalício.",
        "A transferência definitiva da propriedade dos imóveis do curatelado para o nome do curador.",
        "Os limites exatos da curatela segundo estado e potencialidades, preservando máxima autonomia."
      ],
      correctIndex: 3,
      explanation: "O art. 755 do CPC/2015 exige sentença individualizada ('sob medida') que fixe os limites exatos da curatela considerando o estado, o desenvolvimento mental e as características pessoais do sujeito — observando suas preferências, vontades e potencialidades funcionais identificadas na avaliação multidisciplinar."
    },
    {
      id: "jur-problema-interdicao-e11",
      difficulty: "medio",
      question: "No âmbito da Tomada de Decisão Apoiada (art. 1.783-A do Código Civil), como se resolve juridicamente uma divergência entre a pessoa apoiada e um de seus apoiadores diante de um negócio jurídico que possa trazer risco ou prejuízo relevante?",
      options: [
        "O juiz, ouvido o Ministério Público, decidirá sobre a questão como salvaguarda protetiva.",
        "A opinião do apoiador prevalece automaticamente anulando a capacidade civil da pessoa apoiada.",
        "A Tomada de Decisão Apoiada converte-se automaticamente em internação psiquiátrica fechada.",
        "O banco onde ocorre a operação financeira decide soberanamente quem possui razão na divergência."
      ],
      correctIndex: 0,
      explanation: "O art. 1.783-A, § 6º do Código Civil prevê essa salvaguarda específica sem retirar a capacidade legal da pessoa: havendo negócio jurídico que possa acarretar risco ou prejuízo relevante e divergência entre a pessoa apoiada e um dos apoiadores, submete-se o impasse ao juiz, que decidirá após ouvir o Ministério Público."
    },
    {
      id: "jur-problema-interdicao-e12",
      difficulty: "medio",
      question: "Na prática da mediação judicial (Lei nº 13.140/2015 e Res. CNJ nº 125/2010), para que servem as 'sessões privadas individuais' (conhecidas tecnicamente como 'caucus') realizadas pelo mediador com cada parte separadamente?",
      options: [
        "Para combinar secretamente estratégias jurídicas favorecendo a parte que apresentou melhores provas.",
        "Para acolher emoções intensas, testar realidade e explorar interesses com sigilo, mantendo equidade.",
        "Para conduzir sessões de psicoterapia individual aprofundada dispensando o encaminhamento clínico.",
        "Para coletar confissões sigilosas e repassá-las diretamente ao juiz da causa após o encerramento."
      ],
      correctIndex: 1,
      explanation: "Na mediação, as reuniões privadas (caucus) — ofertadas com equidade a ambas as partes — criam espaço seguro para desescalar tensões, trabalhar obstáculos emocionais e explorar interesses reais sem constrangimento diante da outra parte. O que for dito em sessão privada permanece confidencial, salvo autorização expressa da parte para compartilhamento."
    },
    {
      id: "jur-problema-interdicao-e13",
      difficulty: "medio",
      question: "O que significa a técnica da 'recontextualização' (reframing) amplamente utilizada por psicólogos e mediadores na condução de sessões de mediação judicial?",
      options: [
        "Censurar as partes proibindo que expressem qualquer desconforto ou emoção durante a sessão.",
        "Repetir textualmente insultos e acusações mútuas em volume alto para forçar um pedido de desculpas.",
        "Reformular falas acusatórias removendo carga hostil para evidenciar interesses e necessidades reais.",
        "Alterar os fatos jurídicos da petição inicial sem conhecimento das partes ou de seus advogados."
      ],
      correctIndex: 2,
      explanation: "A recontextualização (reframing) traduz ataques posicionais e hostis (ex.: 'Ele é irresponsável e nunca liga para nada!') em interesses e valores subjacentes ('Você valoriza previsibilidade e compromisso nos horários combinados'), reduzindo a defensividade e abrindo espaço para a escuta recíproca."
    },
    {
      id: "jur-problema-interdicao-e14",
      difficulty: "medio",
      question: "De acordo com o art. 30 da Lei de Mediação (Lei nº 13.140/2015), qual é o alcance do dever de confidencialidade das informações produzidas no curso de uma mediação judicial ou extrajudicial?",
      options: [
        "Aplica-se apenas ao mediador, podendo advogados e partes usar as falas como prova no processo.",
        "Não existe confidencialidade em mediações conduzidas em CEJUSCs ligados ao Poder Judiciário.",
        "Permite que o mediador seja arrolado como testemunha principal em audiência se não houver acordo.",
        "Abrange mediador, partes, advogados e equipe, vedando uso probatório salvo exceções legais expressas."
      ],
      correctIndex: 3,
      explanation: "O art. 30 da Lei nº 13.140/2015 estende a confidencialidade a todos os participantes da sessão (mediador, partes, prepostos, advogados e assessores técnicos), impedindo que declarações e propostas formuladas na mediação sejam utilizadas como prova em processo judicial ou arbitral posterior (ressalvados consentimento expresso de todos ou dever legal diante de crime de ação pública/proteção legal)."
    },
    {
      id: "jur-problema-interdicao-e15",
      difficulty: "medio",
      question: "Qual instituto preventivo, previsto no art. 747, inciso IV do CPC/2015 e discutido pela doutrina civilista e pela Psicologia Jurídica, permite a uma pessoa plenamente capaz planejar antecipadamente quem deseja como curador ou diretrizes de apoio caso venha a perder a capacidade de exprimir vontade (como em quadros neurodegenerativos progressivos)?",
      options: [
        "Autocuratela (e legitimidade do próprio interessado para requerer a curatela ou diretivas prévias).",
        "Interdição sumária de ofício imposta preventivamente pela equipe hospitalar na aposentadoria.",
        "Transferência irrevogável do patrimônio para o Estado antes dos sessenta anos de idade.",
        "Renúncia antecipada e definitiva ao direito à saúde e ao consentimento informado futuro."
      ],
      correctIndex: 0,
      explanation: "A autocuratela (alinhada ao art. 747, IV do CPC/2015, à LBI e aos Enunciados das Jornadas de Direito Civil) concretiza a autonomia prospectiva: permite que a pessoa ainda plenamente lúcida registre sua preferência quanto a quem deve auxiliá-la e quais valores existenciais/patrimoniais devem ser preservados caso venha a enfrentar declínio cognitivo severo."
    },
    {
      id: "jur-problema-interdicao-e16",
      difficulty: "medio",
      question: "Segundo o art. 1.783-A, §§ 9º e 10 do Código Civil, como pode ocorrer o encerramento da Tomada de Decisão Apoiada (TDA) caso a pessoa apoiada não deseje mais manter o acordo de apoio?",
      options: [
        "A TDA é vitalícia e irrevogável, exigindo comprovação de cura clínica para ser encerrada.",
        "A pessoa apoiada pode solicitar a qualquer tempo o término do acordo de apoio perante o juízo.",
        "Apenas os dois apoiadores em conjunto podem pedir o encerramento, vedada iniciativa do apoiado.",
        "O encerramento ocorre somente mediante substituição compulsória por curatela patrimonial ampla."
      ],
      correctIndex: 1,
      explanation: "O art. 1.783-A, § 9º do Código Civil assegura expressamente que a pessoa apoiada pode, a qualquer tempo, solicitar o término do acordo firmado em processo de Tomada de Decisão Apoiada, reforçando que o instituto existe a serviço de sua autodeterminação e jamais como amarra tutelar."
    },
    {
      id: "jur-problema-interdicao-e17",
      difficulty: "medio",
      question: "Na avaliação psicológica e neuropsicológica forense voltada a pedidos de curatela (especialmente em pessoas idosas), por que basear a conclusão pericial unicamente em um teste breve de rastreio cognitivo (como o Mini-Exame do Estado Mental — MEEM) configura erro metodológico grave?",
      options: [
        "Porque o MEEM é proibido de ser utilizado por qualquer profissional de saúde no território nacional.",
        "Porque a capacidade civil independe completamente de aspectos cognitivos ou comunicacionais.",
        "Porque rastreios breves sofrem efeito de escolaridade e não medem funcionalidade decisória real.",
        "Porque apenas a tomografia computadorizada cerebral determina legalmente se há necessidade de curatela."
      ],
      correctIndex: 2,
      explanation: "Testes de rastreio como o MEEM são fortemente influenciados por escolaridade, ansiedade situacional e contexto cultural, e não avaliam diretamente capacidades funcionais cotidianas (gerir dinheiro, compreender riscos contratuais, resistir a persuasão indevida). A avaliação forense rigorosa articula entrevista aprofundada, instrumentos válidos, análise ecológica e contexto social."
    },
    {
      id: "jur-problema-interdicao-e18",
      difficulty: "medio",
      question: "Na teoria de negociação baseada em princípios (Escola de Harvard — Fisher, Ury & Patton), amplamente adotada nos cursos de formação de mediadores judiciais do CNJ, qual conjunto resume seus quatro pilares metodológicos?",
      options: [
        "Pressionar a parte mais fraca, ocultar interesses, impor prazo curto e ameaçar com sentença severa.",
        "Unir pessoas e problema, defender posições rígidas, escolher a primeira ideia e ignorar critérios.",
        "Substituir o diálogo direto por petições escritas técnicas e decisões impostas pelo conciliador.",
        "Separar pessoas do problema, focar interesses (não posições), gerar opções e usar critérios objetivos."
      ],
      correctIndex: 3,
      explanation: "O método de Harvard orienta mediadores e conciliadores a: (1) separar as pessoas do problema (cuidar da relação sem personalizar ataques); (2) concentrar-se em interesses e necessidades reais, não em posições rígidas; (3) gerar múltiplas opções de ganho mútuo (brainstorming); e (4) apoiar decisões em critérios objetivos e justos."
    },
    {
      id: "jur-problema-interdicao-e19",
      difficulty: "dificil",
      question: "Na Psicologia Forense internacional, o modelo funcional de avaliação da capacidade decisória proposto por Paul Appelbaum e Thomas Grisso (amplamente adotado em diálogo com a LBI) examina quatro habilidades específicas frente a uma decisão concreta. Quais são elas?",
      options: [
        "Compreensão da informação, apreciação das consequências para si, raciocínio lógico e expressão de escolha.",
        "Escolaridade formal completa, ausência de diagnóstico na CID-11, renda própria e memória fotográfica.",
        "Concordância com a opinião familiar, obediência médica, calma emocional e fluência escrita formal.",
        "Quociente de inteligência acima da média, independência motora total, idade inferior a 70 anos e emprego."
      ],
      correctIndex: 0,
      explanation: "O modelo funcional de Appelbaum & Grisso (task-specific capacity) supera a lógica binária 'capaz/incapaz' ao avaliar, para cada classe específica de decisões: (1) compreender informações relevantes; (2) apreciar o significado e as consequências para a própria situação; (3) raciocinar comparando alternativas; e (4) comunicar uma escolha de modo consistente (com os apoios comunicacionais necessários)."
    },
    {
      id: "jur-problema-interdicao-e20",
      difficulty: "dificil",
      question: "Em um pedido de curatela ajuizado por um sobrinho contra uma idosa de 78 anos com lapsos leves de memória, a psicóloga perita identifica durante a entrevista que a idosa administra conscientemente sua rotina doméstica, mas relata pressões do sobrinho para assinar procuração de venda de seu apartamento. Qual conduta técnica e ética é exigida da perita?",
      options: [
        "Acolher o pedido de curatela do sobrinho alegando que a divergência prova confusão mental da idosa.",
        "Evidenciar autonomia preservada, alertar o juízo/MP sobre risco de abuso patrimonial e sugerir proteção.",
        "Omitir no laudo as pressões relatadas pela idosa para evitar conflito familiar com o requerente.",
        "Recomendar o acolhimento imediato da idosa em instituição de longa permanência contra sua vontade."
      ],
      correctIndex: 1,
      explanation: "Em consonância com o Estatuto da Pessoa Idosa (Lei nº 10.741/2003), a LBI e o Código de Ética, pedidos de curatela podem ocultar violência financeira/patrimonial contra idosos. Cabe ao psicólogo perito documentar com rigor as capacidades preservadas, sinalizar ao juízo e ao Ministério Público os indícios de vulnerabilidade frente a terceiros e proteger a autodeterminação da idosa."
    },
    {
      id: "jur-problema-interdicao-e21",
      difficulty: "dificil",
      question: "Um tribunal estadual implementa mutirões de mediação judicial cobrando metas numéricas rígidas de 'acordos fechados em até 20 minutos por sessão'. Qual crítica ética e técnica a Psicologia Jurídica dirige a essa distorção produtivista da Resolução CNJ nº 125/2010?",
      options: [
        "A meta numérica é plenamente adequada, pois o sucesso da mediação mede-se apenas pela taxa de acordos.",
        "Sessões de 20 minutos eliminam definitivamente todos os conflitos emocionais subjacentes das partes.",
        "Subverte a mediação em pressão por acordos precários para esvaziar processos, violando autonomia.",
        "A Resolução CNJ nº 125/2010 proíbe que uma mediação dure mais do que uma única sessão breve."
      ],
      correctIndex: 2,
      explanation: "Autores críticos da Psicologia Jurídica (como Leila Torraca de Brito e Fernanda Otoni) alertam que reduzir a mediação a política gerencial de 'desafogamento de estatísticas' corrompe os princípios do art. 166 do CPC e da Res. CNJ nº 125/2010: pressionar partes por acordos rápidos produz renúncias injustas de direitos e alta reincidência litigiosa."
    },
    {
      id: "jur-problema-interdicao-e22",
      difficulty: "dificil",
      question: "Centenas de pessoas com deficiência intelectual ou sofrimento psíquico que viveram décadas institucionalizadas em hospitais psiquiátricos possuem antigas sentenças judiciais de 'interdição total' anteriores à LBI de 2015. À luz da LBI e da Reforma Psiquiátrica (Lei nº 10.216/2001), qual atuação interdisciplinar é necessária nesses casos?",
      options: [
        "Manter inalteradas as interdições antigas por configurarem coisa julgada perpétua insuscetível de revisão.",
        "Revogar a curatela subitamente sem garantir moradia, Serviço Residencial Terapêutico ou rede de apoio.",
        "Transferir automaticamente a curatela vitalícia para os diretores das clínicas psiquiátricas fechadas.",
        "Promover revisão judicial das antigas interdições com avaliação biopsicossocial e apoios comunitários."
      ],
      correctIndex: 3,
      explanation: "A sentença de curatela rege-se pela cláusula 'rebus sic stantibus' (modificável sempre que mudam as circunstâncias ou o paradigma legal). Revisar antigas interdições totais de pessoas em desinstitucionalização (articulando Defensoria Pública, MP, RAPS e equipes multidisciplinares) restitui direitos existenciais, amplia autonomia e substitui tutelas massificadas por apoios singulares."
    },
    {
      id: "jur-problema-interdicao-e23",
      difficulty: "dificil",
      question: "Em uma avaliação pericial de curatela envolvendo uma pessoa adulta com Transtorno Bipolar que atravessou recentemente um episódio maníaco agudo com gastos impulsivos elevados, mas agora encontra-se estabilizada em acompanhamento no CAPS, qual compreensão técnica melhor aplica a proporcionalidade da LBI?",
      options: [
        "Diferenciar crises episódicas reversíveis de incapacidade permanente, evitando curatela vitalícia desproporcional.",
        "Recomendar curatela ampla e permanente porque qualquer recaída futura é estatisticamente inevitável.",
        "Concluir que pessoas com transtornos de humor não podem assinar contratos ou trabalhar em nenhum momento.",
        "Sugerir suspensão definitiva da guarda de seus filhos e restrição ao direito de casamento civil."
      ],
      correctIndex: 0,
      explanation: "A LBI (art. 84, § 3º) determina que a curatela é medida extraordinária, proporcional e que durará o menor tempo possível. Em condições episódicas e tratáveis, o psicólogo forense distingue momentos pontuais de crise da capacidade preservada na eutimia, priorizando o cuidado em saúde mental na RAPS, redes de apoio ou instrumentos menos restritivos (como TDA ou curatela estritamente delimitada e revisável)."
    },
    {
      id: "jur-problema-interdicao-e24",
      difficulty: "dificil",
      question: "No manejo de conflitos em sessões de mediação judicial ou extrajudicial, qual é o papel específico das 'perguntas circulares' (originárias da Terapia Sistêmica de Milão e adaptadas à mediação)?",
      options: [
        "Induzir respostas fechadas de sim/não para provar qual participante está contradizendo os fatos.",
        "Convidar cada parte a perceber relações, contextos e a perspectiva do outro, flexibilizando rigidezes.",
        "Interrogar repetidamente os participantes sobre o mesmo detalhe até obter confissão de culpa moral.",
        "Avaliar clinicamente o grau de déficit cognitivo dos mediandos para fins de perícia judicial."
      ],
      correctIndex: 1,
      explanation: "Adaptadas da abordagem sistêmica para a mediação circular-narrativa, as perguntas circulares (ex.: 'Como você imagina que o seu irmão percebe essa proposta de divisão de cuidados com a mãe de vocês?') deslocam as partes de narrativas lineares de culpa única para a percepção de interdependências e possibilidades cooperativas."
    },
    {
      id: "jur-problema-interdicao-e25",
      difficulty: "dificil",
      question: "Em uma ação de curatela, o perito psicólogo verifica que o curatelando (um homem de 52 anos com sequela de AVC e afasia expressiva severa) compreende bem perguntas simples e manifesta claramente preferências por gestos e prancha de Comunicação Aumentativa e Alternativa (CAA), mas o advogado requerente insiste que 'quem não fala não pode exprimir vontade'. Como o perito deve fundamentar seu laudo?",
      options: [
        "Concordar com o advogado, pois a expressão válida da vontade civil exige obrigatoriamente fala oral.",
        "Suspender a avaliação alegando impossibilidade técnica absoluta de avaliar pessoas com afasia.",
        "Demonstrar a preservação da compreensão/vontade via CAA e recusar a confusão capacitista entre fala e discernimento.",
        "Aplicar um teste verbal cronometrado padrão para comprovar escore rebaixado no domínio linguístico."
      ],
      correctIndex: 2,
      explanation: "A LBI (arts. 3º, 9º e 80) reconhece expressamente a Comunicação Aumentativa e Alternativa (CAA) e outras tecnologias assistivas como meios legítimos de expressão da vontade. Confundir impedimento motor da fala (afasia expressiva) com perda de discernimento cognitivo ou incapacidade decisória constitui grave erro técnico e violência capacitista."
    },
    {
      id: "jur-problema-interdicao-e26",
      difficulty: "dificil",
      question: "Na atuação do psicólogo como mediador judicial nos CEJUSCs (Res. CNJ nº 125/2010), qual limite ético deve ser respeitado caso identifique durante uma sessão que uma das partes sofre grave sofrimento psíquico agudo ou violência doméstica oculta não informada na petição inicial?",
      options: [
        "Prosseguir normalmente com a mediação e forçar a assinatura do acordo para não frustrar a pauta.",
        "Iniciar imediatamente psicoterapia semanal gratuita com a parte no próprio CEJUSC.",
        "Elaborar um laudo diagnóstico psicológico completo e anexá-lo ao processo contraditório.",
        "Encerrar ou suspender a mediação por inadequação/assimetria, preservando sigilo e orientando rede."
      ],
      correctIndex: 3,
      explanation: "A mediação exige segurança, isonomia e discernimento preservado (CPC art. 166; Lei nº 13.140/2015). Ao identificar violência doméstica ativa, coação ou crise psíquica aguda que inviabilize decisão livre e informada, o mediador deve suspender ou encerrar a mediação sem expor confidências em juízo nem assumir papel clínico ou pericial, orientando o acesso seguro à rede de proteção e saúde."
    }
  ]);
})();
