(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.CLINICAL_CASES = window.PsicoQuest.CLINICAL_CASES || [];
  const cases = window.PsicoQuest.CLINICAL_CASES;

  cases.push(
    {
      id: "case-sae-crise-caps",
      title: "Plantão no CAPS: Crise, Rede e Sigilo Ético",
      patientName: "Mateus, 34 anos",
      patientEmoji: "🛡️",
      approachId: "saude_etica",
      approachName: "História, Ética & SUS",
      difficulty: "dificil",
      summary: "Mateus comparece em demanda espontânea ao plantão de acolhimento de um CAPS II em intenso sofrimento psíquico após perder o emprego e encerrar um relacionamento de sete anos. Ele expressa desesperança e ideação suicida estruturada, demandando manejo clínico acolhedor, estratificação do risco, Plano de Segurança, deliberação ética sobre quebra de sigilo e articulação na RAPS.",
      objective: "Praticar acolhimento em crise suicida no CAPS II/RAPS, avaliação direta e acolhedora do risco (Neury Botega), construção colaborativa do Plano de Segurança (Stanley & Brown), manejo ético da quebra de sigilo pelo Art. 10 do Código de Ética do CFP com menor prejuízo e pactuação do PTS na RAPS evitando internação manicomial desnecessária.",
      turns: [
        {
          speaker: "Mateus",
          context: "Acolhimento no plantão do CAPS II — sinais verbais de desesperança e avaliação inicial de risco",
          dialogue: "Eu não sei nem por que vim até aqui hoje... Perdi meu emprego no mês passado, a Marina foi embora de casa na terça e eu olho para a minha vida e só vejo um beco sem saída. Sendo sincero, eu só queria dormir hoje à noite e não acordar mais, para parar de dar trabalho para todo mundo.",
          prompt: "Como conduzir o acolhimento e a avaliação inicial do risco suicida segundo Neury Botega?",
          options: [
            {
              text: "Não diga uma coisa dessas, Mateus! Você é novo, tem saúde e vai arrumar outro emprego logo. Tente afastar esse pensamento triste porque suicídio nunca é solução.",
              quality: "poor",
              points: 0,
              feedback: "Minimizar o sofrimento, dar sermões ou moralizar a dor fecha o canal de comunicação e aumenta a sensação de isolamento e incompreensão — justamente os fatores que agravam o risco suicida."
            },
            {
              text: "Obrigado por ter vindo até aqui hoje, Mateus; dá para sentir que essa dor está muito pesada agora. Quando você diz que queria dormir e não acordar mais, tem pensado em tirar a própria vida? Se sim, chegou a pensar em como faria ou já organizou alguma coisa?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Como destaca Neury Botega, perguntar de forma direta, empática e sem julgamento sobre ideação, plano e intenção suicida não induz o ato; pelo contrário, alivia a solidão da angústia e permite avaliar o nível de risco com precisão."
            },
            {
              text: "Eu percebo que você está passando por um momento muito difícil e estou aqui para te ouvir. Vamos conversar primeiro sobre como era o seu trabalho anterior para aliviar um pouco esse assunto pesado.",
              quality: "ok",
              points: 1,
              feedback: "Acolher com gentileza é importante, mas desviar de uma fala explícita de desejo de morte por receio de 'piorar a crise' deixa de investigar plano, meios letais e risco iminente."
            }
          ]
        },
        {
          speaker: "Mateus",
          context: "Estratificação do risco — plano estruturado, acesso a meio letal e ambivalência preservada",
          dialogue: "Já que você perguntou direto... ontem eu comprei duas caixas extras do remédio que minha mãe deixava na farmacinha e deixei na gaveta do meu quarto. Pensei em tomar tudo hoje de madrugada quando ficasse sozinho. Mas eu passei na frente do CAPS e entrei porque, no fundo, uma parte de mim ainda queria pedir ajuda.",
          prompt: "Como avaliar esse cenário clínico e manejar a ambivalência e os meios letais?",
          options: [
            {
              text: "Agradeço muito a sua honestidade, Mateus. Ter um plano e os comprimidos em casa mostra que o risco hoje é alto e merece cuidado imediato, mas o fato de você ter entrado aqui mostra que há uma parte sua que quer alívio da dor, não necessariamente morrer. Vamos trabalhar juntos agora para afastar esses medicamentos do seu alcance e garantir que você não passe esta noite sozinho?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você reconheceu os marcadores de alto risco (plano definido, acesso a meio letal e solidão iminente), validou a ambivalência como aliada terapêutica (Botega) e priorizou a restrição de meios letais de modo colaborativo."
            },
            {
              text: "Vou preencher aqui na ficha a escala de risco e registrar a medicação que você citou. Depois me diga se na sua família há histórico de depressão para completarmos a anamnese.",
              quality: "ok",
              points: 1,
              feedback: "Documentar a avaliação é necessário, mas priorizar um interrogatório burocrático sem se conectar à ambivalência nem agir sobre o risco imediato de acesso aos comprimidos enfraquece a proteção clínica."
            },
            {
              text: "Fico aliviado que você veio espontaneamente — quem realmente quer se matar não avisa nem procura o CAPS. Vou te encaixar numa consulta ambulatorial daqui a três semanas para acompanhar.",
              quality: "poor",
              points: 0,
              feedback: "A ideia de que 'quem fala ou pede ajuda não comete suicídio' é um mito perigoso amplamente refutado por Neury Botega; liberar um usuário em risco agudo com plano e meio letal disponível é grave negligência."
            }
          ]
        },
        {
          speaker: "Mateus",
          context: "Manejo da crise — construindo o Plano de Segurança de Stanley & Brown",
          dialogue: "Eu aceito ajuda, só fico com medo do que fazer se aquele aperto insuportável voltar hoje de madrugada e minha cabeça começar a girar de novo.",
          prompt: "Qual estratégia aplica corretamente o Plano de Segurança de Stanley & Brown?",
          options: [
            {
              text: "Quero que você assine aqui um 'contrato de não-suicídio' se comprometendo a não se machucar até o nosso retorno na segunda-feira, e leve este folheto com o número do SAMU.",
              quality: "ok",
              points: 1,
              feedback: "Entregar contatos de urgência ajuda, porém contratos de não-suicídio não têm evidência de eficácia na redução do risco e podem gerar falsa segurança, sendo substituídos nas diretrizes atuais pelo Plano de Segurança colaborativo."
            },
            {
              text: "Se o aperto voltar de madrugada, tente simplesmente fechar os olhos, não pensar em problemas e esperar o dia amanhecer, porque de manhã tudo costuma parecer mais leve.",
              quality: "poor",
              points: 0,
              feedback: "Sugestões vagas de autogerenciamento deixam o usuário desamparado justamente no pico de angústia noturna, sem passos concretos nem ativação de suporte."
            },
            {
              text: "Vamos escrever juntos, passo a passo, o seu Plano de Segurança para ficar no seu bolso e no celular: seus sinais de alerta quando a crise começa, estratégias que te ajudam a atravessar os minutos mais críticos, pessoas de confiança como sua irmã para estar perto, os telefones de retaguarda — CAPS, UPA, SAMU 192 e CVV 188 — e o combinado para deixar o ambiente seguro sem os medicamentos extras.",
              quality: "best",
              points: 2,
              feedback: "Excelente! O Plano de Segurança de Stanley & Brown é uma intervenção breve, estruturada e colaborativa baseada em seis passos graduais — de estratégias internas até suporte social, serviços de urgência e restrição de meios."
            }
          ]
        },
        {
          speaker: "Mateus",
          context: "Dilema ético — quebra de sigilo e princípio do menor prejuízo (Art. 10 do CEPP/CFP)",
          dialogue: "Espera aí... você falou em chamar minha irmã Carla para ficar comigo e guardar os remédios. Eu não quero que ela saiba de tudo que eu estou passando! Se você ligar para ela, vai quebrar o sigilo profissional e eu nunca mais vou confiar em psicólogo nenhum.",
          prompt: "Como conduzir essa situação à luz do Art. 10 do Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005)?",
          options: [
            {
              text: "Você tem toda razão, o sigilo profissional é absoluto e inviolável no nosso Código de Ética. Não vou avisar ninguém da sua família e vou respeitar sua decisão de voltar sozinho para casa hoje.",
              quality: "poor",
              points: 0,
              feedback: "O sigilo não é absoluto quando há risco grave e iminente à vida: o Art. 10 do Código de Ética autoriza a quebra fundamentada do sigilo buscando o menor prejuízo, e omitir proteção diante de risco agudo viola o dever ético de cuidado."
            },
            {
              text: "Entendo sua preocupação, mas preciso proteger sua vida. Vou à sala ao lado ligar para a Carla sem você ouvir e contar toda a história do término com a Marina, do desemprego e da crise para ela entender a gravidade.",
              quality: "ok",
              points: 1,
              feedback: "Proteger a vida é prioritário, mas agir escondido e expor detalhes íntimos desnecessários desrespeita o princípio do menor prejuízo (Art. 10) e rompe desnecessariamente a transparência do vínculo."
            },
            {
              text: "Eu levo o seu sigilo muito a sério, Mateus. No nosso Código de Ética, a quebra de sigilo é uma exceção estrita usada apenas quando há risco concreto à vida, sempre buscando o menor prejuízo. Quero fazer isso de forma transparente com você aqui: podemos ligar juntos para a Carla compartilhando somente o necessário para garantir sua segurança esta noite e guardar os medicamentos, preservando tudo o mais que você me confiou?",
              quality: "best",
              points: 2,
              feedback: "Exemplar! Pelo Art. 10 do CEPP (Resolução CFP nº 10/2005), diante de risco iminente à vida, o psicólogo pode decidir pela quebra de sigilo buscando o menor prejuízo — informando apenas o estritamente necessário, com transparência e máxima participação do usuário."
            }
          ]
        },
        {
          speaker: "Carla (irmã de Mateus)",
          context: "Articulação do PTS na RAPS — cuidado em liberdade vs. lógica manicomial (Lei 10.216/2001)",
          dialogue: "Eu vim correndo e claro que o Mateus pode ficar na minha casa esta semana, já vou recolher aquelas caixas de remédio com ele. Mas eu estou apavorada: não é melhor internar ele num hospital psiquiátrico fechado por uns meses até ele ficar 100% curado?",
          prompt: "Como orientar a família e pactuar o Projeto Terapêutico Singular (PTS) na Rede de Atenção Psicossocial (RAPS)?",
          options: [
            {
              text: "O seu susto é muito compreensível, Carla, mas pela Reforma Psiquiátrica (Lei 10.216/2001) a internação hospitalar só é indicada quando os recursos extra-hospitalares se mostram insuficientes. Como o Mateus aceitou cuidado, tem você como rede de apoio e aceitou proteger o ambiente, vamos construir um PTS intensivo no território: acompanhamento frequente no CAPS II com avaliação médica e psicossocial, articulação com a UBS de referência e retaguarda da UPA ou leito em hospital geral apenas se o risco ultrapassar o cuidado comunitário.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! O manejo integra a Lei 10.216/2001 e a Portaria da RAPS: prioriza o cuidado em liberdade com PTS intensivo no CAPS II, corresponsabilização da família, matriciamento com a Atenção Básica (UBS) e uso criterioso de leitos em hospital geral apenas como último recurso."
            },
            {
              text: "Concordo com você, Carla. Quando há ideação suicida, o único lugar seguro é uma internação prolongada em hospital psiquiátrico fechado; vou pedir a vaga asilar hoje mesmo.",
              quality: "poor",
              points: 0,
              feedback: "Indicar internação manicomial prolongada quando há vínculo, aceitação de cuidado e suporte familiar contraria diretamente a Lei 10.216/2001, estigmatiza o usuário e rompe laços protetivos no território."
            },
            {
              text: "De jeito nenhum, nós nunca acionamos hospital nem urgência em hipótese alguma. O CAPS resolve tudo sozinho sem precisar envolver a UBS, a UPA ou qualquer outro ponto da rede.",
              quality: "ok",
              points: 1,
              feedback: "Defender o cuidado em liberdade é essencial, mas isolar o CAPS do restante da RAPS ignora a integralidade da rede — a Atenção Básica (UBS) e os pontos de urgência/emergência (UPA/SAMU/leito em hospital geral) compõem o cuidado corresponsável."
            }
          ]
        }
      ],
      closingInsight: "Neste plantão no CAPS II, você articulou clínica, ética e políticas públicas do SUS: realizou avaliação direta e acolhedora do risco suicida (Neury Botega), validou a ambivalência e restringiu meios letais, construiu o Plano de Segurança de Stanley & Brown, aplicou o Art. 10 do Código de Ética com transparência e menor prejuízo, e pactuou um PTS em rede na RAPS em consonância com a Lei 10.216/2001."
    },
    {
      id: "case-pes-pbep",
      title: "Supervisão Clínica: Evidências, Ética e CEP",
      patientName: "Camila, psicóloga supervisionanda",
      patientEmoji: "🔬",
      approachId: "pesquisa",
      approachName: "Pesquisa & Evidências",
      difficulty: "medio",
      summary: "Em supervisão, a psicóloga Camila relata dois impasses da mesma semana: um paciente solicita que ela aplique uma 'terapia quântica instantânea' vista nas redes sociais e um ex-colega a convida para coletar questionários com seus pacientes da clínica para publicar um artigo sem submissão ao Comitê de Ética.",
      objective: "Aplicar o tripé da Prática Baseada em Evidências em Psicologia (PBEP/APA 2006), exercer leitura crítica de estudos com conflito de interesses e sem grupo controle, garantir submissão ao CEP/Plataforma Brasil e TCLE conforme a Resolução CNS nº 510/2016 e comunicar limites científicos de forma ética ao paciente.",
      turns: [
        {
          speaker: "Camila (supervisionanda)",
          context: "Fundamentos da PBEP — o tripé da APA (2006) diante de uma demanda por pseudoterapia",
          dialogue: "Estou num dilema com o Eduardo, meu paciente com ansiedade generalizada. Ele viu um influenciador falando de 'Terapia de Frequência Quântica Subconsciente' que promete cura em três sessões e me pediu para aplicar isso nele. Fiquei na dúvida: se a PBEP inclui as preferências do paciente, atender esse pedido já não seria respeitar o modelo?",
          prompt: "Como orientar Camila sobre o tripé da Prática Baseada em Evidências em Psicologia (APA, 2006)?",
          options: [
            {
              text: "Na PBEP, as preferências do paciente não entram na decisão clínica; você deve seguir apenas protocolos de ensaios clínicos randomizados independentemente do que o Eduardo valoriza ou pensa.",
              quality: "ok",
              points: 1,
              feedback: "Embora proteja contra pseudoterapias, essa visão reduz a PBEP a um único pilar e distorce a definição da APA (2006), que exige integrar evidência científica, expertise clínica e características, cultura e preferências do paciente."
            },
            {
              text: "A PBEP da APA (2006) integra três pilares indissociáveis: melhor evidência científica disponível, expertise clínica e características/preferências do paciente. Ouvir o que o Eduardo prefere é fundamental para decidir juntos entre intervenções válidas e seguras, mas preferência isolada não substitui evidência nem autoriza práticas sem fundamentação científica reconhecida na Psicologia.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A decisão compartilhada na PBEP combina os três pilares de forma equilibrada, sem ceder ao 'vale-tudo' de pseudoterapias e em consonância com o compromisso científico-ético do Código de Ética do CFP."
            },
            {
              text: "Se o Eduardo acredita no método, o efeito placebo já pode reduzir a ansiedade dele; você pode aplicar a técnica quântica e explicar que está apenas respeitando a autonomia do cliente.",
              quality: "poor",
              points: 0,
              feedback: "Oferecer intervenções sem respaldo teórico-empírico sob justificativa de efeito placebo ou preferência do cliente viola a PBEP e o Art. 1º e Art. 2º do Código de Ética Profissional do Psicólogo."
            }
          ]
        },
        {
          speaker: "Camila (supervisionanda)",
          context: "Leitura crítica metodológica — conflito de interesses, ausência de grupo controle e viés de aferição",
          dialogue: "Ele até me mandou o 'artigo científico' do método! São 12 pacientes atendidos pelo próprio criador da técnica, publicado no site do instituto dele, sem grupo controle, e o resultado de '92% de cura' veio de uma única pergunta feita pelo criador no fim da terceira sessão: 'Você se sentiu bem melhor?'. Como devo avaliar essa evidência?",
          prompt: "Qual análise metodológica identifica com rigor as falhas desse estudo?",
          options: [
            {
              text: "Como o estudo tem dados numéricos e alcançou 92% de melhora, ele já comprova a eficácia do método; o único cuidado seria esperar mais publicações para aumentar o prestígio.",
              quality: "poor",
              points: 0,
              feedback: "Números percentuais sem rigor metodológico não comprovam eficácia causal; aceitar um relato enviesado como evidência robusta revela falta de letramento científico."
            },
            {
              text: "O único problema ali é ter apenas 12 participantes, porque pesquisas com amostras pequenas ou qualitativas nunca produzem conhecimento científico confiável.",
              quality: "ok",
              points: 1,
              feedback: "O tamanho amostral é pequeno, mas o erro central aqui não é ser amostra pequena (estudos qualitativos e delineamentos de caso único rigorosos têm valor), e sim a combinação de conflito de interesses, ausência de controle e medida não validada."
            },
            {
              text: "Esse material não sustenta alegação de eficácia por vários vieses graves: forte conflito de interesses sem revisão por pares independente, ausência de grupo controle e randomização — impedindo separar efeito real de regressão à média, remissão natural e expectativa — e viés de aferição/desejabilidade social por usar uma pergunta única não validada feita pelo próprio criador.",
              quality: "best",
              points: 2,
              feedback: "Leitura crítica impecável! Identificar conflito de interesses, ausência de comparador/controle, regressão à média e falta de validade/cegamento na mensuração é essencial na hierarquia de evidências em saúde."
            }
          ]
        },
        {
          speaker: "Camila (supervisionanda)",
          context: "Comunicação ética ao paciente — recusando pseudoterapia sem romper a aliança terapêutica",
          dialogue: "Ficou claríssimo por que o artigo não se sustenta. Agora meu receio é como falar isso para o Eduardo na próxima sessão sem humilhá-lo por ter acreditado no vídeo e sem perder o vínculo que construímos.",
          prompt: "Como orientar Camila a comunicar esse posicionamento ético e científico ao paciente?",
          options: [
            {
              text: "Valide o desejo legítimo dele de encontrar um alívio mais rápido para a ansiedade, explique em linguagem clara e respeitosa por que aquele método não possui comprovação confiável nem respaldo ético na Psicologia e apresente opções terapêuticas com evidência sólida para definirem juntos os próximos passos e metas.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A comunicação científica ética acolhe a necessidade humana por trás da busca, informa com transparência sem paternalismo nem ridicularização e convida o paciente à decisão compartilhada baseada em evidências."
            },
            {
              text: "Seja direta e diga que ele caiu num golpe de internet e que, se continuar trazendo pseudociência para a sessão, você terá de encerrar o atendimento imediatamente.",
              quality: "poor",
              points: 0,
              feedback: "Adotar postura punitiva e constrangedora rompe a aliança terapêutica e costuma empurrar o paciente justamente para fora do cuidado qualificado em direção a promessas milagrosas."
            },
            {
              text: "Diga que vai incorporar 'princípios quânticos' na sessão, mas na prática aplique apenas técnicas de relaxamento tradicionais sem avisar, assim você aproveita a motivação dele.",
              quality: "ok",
              points: 1,
              feedback: "Embora evite aplicar uma pseudoterapia literal, enganar o paciente sobre o procedimento realizado viola o dever de transparência, o consentimento informado e a ética profissional."
            }
          ]
        },
        {
          speaker: "Camila (supervisionanda)",
          context: "Ética em pesquisa com seres humanos — CEP, Plataforma Brasil e Resolução CNS nº 510/2016",
          dialogue: "Aproveitando a supervisão, surgiu outra questão: um ex-colega da faculdade me chamou para aplicar um questionário sobre ansiedade em 40 pacientes da minha clínica e publicar um artigo juntos. Ele disse que, por ser só um formulário online sem medicamento, não precisa passar pelo Comitê de Ética na Plataforma Brasil e já podemos coletar na segunda-feira.",
          prompt: "Qual orientação aplica corretamente a Resolução CNS nº 510/2016 e o sistema CEP/CONEP?",
          options: [
            {
              text: "Se for só um questionário de baixo risco, basta pedir uma autorização informal por escrito da coordenação da clínica; o CEP na Plataforma Brasil é exigido apenas para ensaios clínicos com medicamentos.",
              quality: "ok",
              points: 1,
              feedback: "Equívoco frequente: a Resolução CNS nº 510/2016 regulamenta especificamente pesquisas em Ciências Humanas e Sociais, exigindo submissão prévia ao sistema CEP/CONEP via Plataforma Brasil mesmo para entrevistas e questionários."
            },
            {
              text: "Podem coletar os dados agora para não perder o prazo da revista e, depois que terminarem a análise estatística, submetem o protocolo ao CEP para regularizar o parecer.",
              quality: "poor",
              points: 0,
              feedback: "Não existe aprovação ética retrospectiva no sistema CEP/CONEP; coletar dados antes da aprovação do CEP constitui infração ética grave e impede a publicação legítima do estudo."
            },
            {
              text: "Não inicie a coleta na segunda-feira. Toda pesquisa envolvendo seres humanos — inclusive questionários clínicos nas Ciências Humanas e Sociais — exige elaboração de protocolo e aprovação prévia de um Comitê de Ética em Pesquisa (CEP) via Plataforma Brasil, conforme a Resolução CNS nº 510/2016 e a Resolução nº 466/2012, antes de abordar qualquer participante.",
              quality: "best",
              points: 2,
              feedback: "Corretíssimo! O sistema CEP/CONEP via Plataforma Brasil protege dignidade, privacidade e autonomia dos participantes antes da coleta, sendo obrigatório para pesquisas clínicas com questionários sob a Res. CNS nº 510/2016."
            }
          ]
        },
        {
          speaker: "Camila (supervisionanda)",
          context: "Registro de Consentimento (TCLE), vulnerabilidade e separação entre cuidado clínico e pesquisa",
          dialogue: "Você tem razão, vou propor ao meu colega montarmos o projeto direitinho para o CEP. Pensando no TCLE, como devo convidar meus próprios pacientes da clínica para garantir que eles realmente escolham livremente?",
          prompt: "Quais salvaguardas éticas devem constar no processo de consentimento e no recrutamento clínico?",
          options: [
            {
              text: "O processo de consentimento (TCLE) deve informar em linguagem acessível objetivos, procedimentos, riscos e benefícios, garantia de sigilo/anonimização e direito de recusa ou desistência a qualquer momento sem nenhum prejuízo ao tratamento. Além disso, pela relação de dependência terapêutica, convém evitar coerção sutil — por exemplo, deixando o convite e o consentimento a cargo de outro membro da equipe ou assegurando que você não saberá quem recusou.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A Resolução CNS nº 510/2016 enfatiza o consentimento livre, esclarecido e sem vício de subordinação; mitigar a vulnerabilidade da relação terapeuta-paciente protege a autonomia real dos participantes."
            },
            {
              text: "Para facilitar a logística e evitar constrangimento, inclua uma cláusula fixa no contrato de psicoterapia autorizando automaticamente o uso dos dados de todos os pacientes em pesquisas futuras da clínica.",
              quality: "ok",
              points: 1,
              feedback: "Autorização genérica embutida no contrato assistencial retira a liberdade de escolha específica para cada estudo e confunde prestação de serviço clínico com participação voluntária em pesquisa."
            },
            {
              text: "Evite mencionar possíveis desconfortos emocionais ou o direito de desistência no TCLE para não assustar os pacientes e garantir uma taxa de adesão próxima de 100%.",
              quality: "poor",
              points: 0,
              feedback: "Omitir riscos previsíveis ou o direito de retirar o consentimento a qualquer momento viola frontalmente a autonomia dos participantes e os requisitos básicos do TCLE."
            }
          ]
        }
      ],
      closingInsight: "Nesta supervisão em Pesquisa & Evidências, você consolidou o tripé da PBEP (APA, 2006), exercitou a leitura crítica de estudos enviesados sem grupo controle, praticou comunicação ética e respeitosa frente a pseudoterapias e aplicou os requisitos da Resolução CNS nº 510/2016 (CEP/Plataforma Brasil, TCLE e proteção contra vulnerabilidade na clínica)."
    },
    {
      id: "case-tcc-panico",
      title: "Juliana e o Medo no Metrô",
      patientName: "Juliana, 29 anos",
      patientEmoji: "🚇",
      approachId: "tcc",
      approachName: "TCC",
      difficulty: "medio",
      summary: "Juliana, arquiteta, teve sua primeira crise súbita de taquicardia, falta de ar e tontura no metrô há quatro meses. Mesmo após dois exames cardiológicos normais no pronto-socorro, passou a evitar transporte público e locais cheios, saindo apenas com garrafa de água gelada, ansiolítico no bolso e ligação ativa com a mãe.",
      objective: "Praticar acolhimento e psicoeducação do ciclo cognitivo do pânico (David Clark), identificar interpretações catastróficas de sensações corporais, mapear comportamentos de segurança sutis, planejar exposição interoceptiva gradual e estruturar exposição in vivo sem muletas.",
      turns: [
        {
          speaker: "Juliana",
          context: "Acolhimento e psicoeducação — apresentando o modelo cognitivo do pânico (David Clark)",
          dialogue: "Eu já fiz dois eletrocardiogramas e o cardiologista garantiu que meu coração está ótimo, mas eu não consigo acreditar quando a crise vem. Semana passada tentei descer a escada do metrô, meu coração acelerou um pouco e na mesma hora veio um pavor absurdo de infartar ali no meio de todo mundo. Eu sinto que meu corpo está quebrado.",
          prompt: "Como acolher Juliana e introduzir o modelo cognitivo do pânico de David Clark?",
          options: [
            {
              text: "Se o cardiologista já disse que seu coração está ótimo, você precisa confiar nos exames e parar de se assustar à toa, porque ataque de pânico não mata ninguém.",
              quality: "ok",
              points: 1,
              feedback: "A informação médica está correta, porém dizer para ela 'parar de se assustar' sem explicar o mecanismo cognitivo-fisiológico do pânico soa invalidante e raramente reduz o medo durante a crise."
            },
            {
              text: "O susto que uma crise dessas provoca é muito real, Juliana — faz sentido você sair assustada. Na TCC, entendemos o pânico como um ciclo de alarme falso descrito por David Clark: uma sensação corporal normal, como o coração acelerar ao descer uma escada, é interpretada como perigo iminente ('vou infartar'); essa interpretação dispara adrenalina, faz o coração bater ainda mais forte e acaba parecendo confirmar o perigo. Faz sentido olhar para suas crises como esse ciclo juntos?",
              quality: "best",
              points: 2,
              feedback: "Excelente! A psicoeducação colaborativa do modelo de David Clark valida a intensidade da experiência física enquanto despatologiza o corpo, mostrando como a interpretação catastrófica alimenta o círculo vicioso do pânico."
            },
            {
              text: "Como o medo ainda está muito forte, o mais prudente é repetir exames cardiológicos todo mês e evitar o metrô por um ano até ter certeza absoluta de que o coração não vai falhar.",
              quality: "poor",
              points: 0,
              feedback: "Incentivar checagens médicas repetitivas e evitação prolongada reforça a crença de vulnerabilidade cardíaca e consolida a agorafobia secundária ao pânico."
            }
          ]
        },
        {
          speaker: "Juliana",
          context: "Identificação cognitiva — desmontando a interpretação catastrófica das sensações corporais",
          dialogue: "Faz muito sentido esse ciclo... Ontem mesmo, na fila da farmácia, senti uma tontura leve e calor no rosto. No mesmo segundo pensei: 'Vou desmaiar, cair no chão e ninguém vai me ajudar'. Meu coração disparou, larguei os produtos na cesta e saí correndo para a calçada.",
          prompt: "Como explorar a interpretação catastrófica ligada à tontura nesse episódio?",
          options: [
            {
              text: "Então, por enquanto, evite entrar em farmácias com fila e compre tudo por aplicativo para não correr o risco de sentir tontura em público novamente.",
              quality: "poor",
              points: 0,
              feedback: "Prescrever evitação fortalece o reforço negativo e restringe ainda mais a autonomia de Juliana, agravando o padrão agorafóbico."
            },
            {
              text: "Da próxima vez que sentir tontura, repita mentalmente 'estou calma, não vou desmaiar' várias vezes até o mal-estar desaparecer completamente.",
              quality: "ok",
              points: 1,
              feedback: "Autoinstruções genéricas sem examinar a evidência nem a fisiologia da tontura costumam virar tentativas rígidas de controle que falham quando a ansiedade aumenta."
            },
            {
              text: "Repara na ponte que aconteceu em segundos: a sensação foi tontura e calor, mas a conclusão catastrófica foi 'vou desmaiar e ficar desamparada'. Olhando os dados da sua experiência, quantas vezes você já sentiu essa tontura sem desmaiar? Além disso, vale saber que no pânico a pressão arterial tende a subir levemente para preparar o corpo — exatamente o oposto da queda súbita de pressão que causa desmaio.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! Diferenciar sensação física de interpretação catastrófica, somando exame de evidências históricas e psicoeducação fisiológica precisa, reduz a credibilidade da catástrofe sem recorrer a reasseguramento vazio."
            }
          ]
        },
        {
          speaker: "Juliana",
          context: "Análise de mantenedores — mapeando comportamentos de segurança sutis",
          dialogue: "É verdade, nunca desmaiei nenhuma vez. Até consegui ir ao supermercado hoje cedo! Mas só porque fiquei agarrada no carrinho para não cair, tomando água gelada a cada dois minutos, com meu ansiolítico de bolso na mão e falando no viva-voz com a minha mãe o percurso inteiro.",
          prompt: "Como abordar esses comportamentos de segurança na formulação do caso?",
          options: [
            {
              text: "Que bom que você foi ao mercado, Juliana — isso mostra sua coragem! Ao mesmo tempo, segurar o carrinho, beber água o tempo todo, levar o remédio na mão e ficar na ligação com sua mãe funcionam como comportamentos de segurança: eles dão alívio na hora, mas impedem seu cérebro de descobrir que você ficaria segura mesmo sem essas muletas ('eu só não desmaiei porque segurei o carrinho'). Vamos mapeá-los para ir retirando um de cada vez?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Identificar comportamentos de segurança sutis (Salkovskis/Clark) e planejar sua retirada gradual é decisivo na TCC do pânico, pois eles bloqueiam a desconfirmação da crença catastrófica."
            },
            {
              text: "Que estratégia inteligente! Para se sentir ainda mais segura, você pode levar também um oxímetro na bolsa e parar para sentar no final de cada corredor.",
              quality: "poor",
              points: 0,
              feedback: "Adicionar novos comportamentos de segurança e hipervigilância corporal amplifica o foco atencional nas sensações e perpetua o transtorno de pânico."
            },
            {
              text: "Então amanhã mesmo você precisa jogar fora todas essas muletas de uma vez, deixar o celular em casa e atravessar a cidade de metrô no horário de pico para vencer o medo de vez.",
              quality: "ok",
              points: 1,
              feedback: "Retirar comportamentos de segurança é necessário, mas impor uma inundação abrupta sem colaboração nem gradação costuma gerar fuga, trauma experiencial e abandono do tratamento."
            }
          ]
        },
        {
          speaker: "Juliana",
          context: "Intervenção central — planejando exposição interoceptiva gradual",
          dialogue: "Entendi como essas muletas me prendem. Só que eu ainda tenho pavor das sensações físicas em si: se eu subo dois lances de escada ou tomo um café mais forte e sinto o peito bater rápido, já entro em alerta vermelho.",
          prompt: "Qual proposta aplica corretamente a exposição interoceptiva na TCC do pânico?",
          options: [
            {
              text: "Use um relógio para monitorar seus batimentos o dia todo e interrompa qualquer esforço físico sempre que passar de 95 batimentos por minuto, evitando disparar o alerta.",
              quality: "ok",
              points: 1,
              feedback: "Monitorar continuamente os batimentos e evitar elevações fisiológicas saudáveis alimenta a hipervigilância interoceptiva e mantém o medo das próprias sensações."
            },
            {
              text: "Como seus exames cardiológicos estão liberados, podemos praticar exposição interoceptiva gradual aqui na sessão: provocar de propósito, em doses curtas e seguras, sensações parecidas com as temidas — como correr parada por um minuto para acelerar o coração ou girar na cadeira por 30 segundos para sentir tontura — ficando com a sensação sem fugir nem usar muletas, para seu cérebro reaprender na prática que ela é desconfortável, mas inofensiva.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! A exposição interoceptiva (Barlow & Craske / Clark) enfrenta diretamente o 'medo do medo', permitindo testar previsões catastróficas e construir aprendizagem inibitória frente às sensações corporais."
            },
            {
              text: "Enquanto estiver em terapia, evite escadas, exercícios, ambientes quentes e cafeína para manter seu organismo completamente neutro e sem nenhuma oscilação física.",
              quality: "poor",
              points: 0,
              feedback: "Eliminar gatilhos fisiológicos normais da vida cotidiana reforça a ideia de que alterações corporais comuns são perigosas e impede a dessensibilização."
            }
          ]
        },
        {
          speaker: "Juliana",
          context: "Generalização — estruturando exposição in vivo sem comportamentos de segurança",
          dialogue: "Depois dos exercícios aqui na sala, senti a tontura e o coração acelerado e percebi que nada horrível aconteceu! Agora quero testar o metrô de novo. Pensei em andar uma estação amanhã fora do horário de pico, deixando o celular guardado na bolsa sem ligar para minha mãe e sem ficar grudada na porta.",
          prompt: "Como estruturar essa exposição in vivo para maximizar a aprendizagem terapêutica?",
          options: [
            {
              text: "Uma estação fora do pico é pouco demais; para provar que está recuperada, faça logo um trajeto de quarenta minutos no vagão lotado ainda hoje.",
              quality: "poor",
              points: 0,
              feedback: "Pular etapas sem respeitar a hierarquia pactuada desconsidera o empirismo colaborativo e eleva o risco de fuga no meio da tarefa."
            },
            {
              text: "Combinado! Mas se a sua ansiedade passar de 5 numa escala de 0 a 10 dentro do trem, desça imediatamente na estação seguinte e ligue para sua mãe para não passar por nenhum desconforto forte.",
              quality: "ok",
              points: 1,
              feedback: "Orientar fuga automática diante de ansiedade moderada reforça negativamente a esquiva e impede que Juliana descubra que consegue atravessar o pico ansioso no vagão."
            },
            {
              text: "Excelente passo da nossa hierarquia! Vamos estruturá-lo como um experimento comportamental: anotamos antes qual previsão você quer testar ('se o coração acelerar no vagão sem ligar para minha mãe, vou perder o controle?'), combinamos sustentar a permanência durante a estação sem recorrer às muletas — sabendo que o objetivo não é zerar a ansiedade, mas comprovar sua segurança — e depois registramos o que de fato aconteceu para revisarmos juntos.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! Tratar a exposição in vivo como experimento de violação de expectativa (aprendizagem inibitória) sem comportamentos de segurança consolida a generalização e devolve autonomia a Juliana."
            }
          ]
        }
      ],
      closingInsight: "Neste caso de TCC para Transtorno de Pânico e Agorafobia, você aplicou o protocolo baseado em evidências: psicoeducação do ciclo cognitivo de David Clark, reestruturação de interpretações catastróficas das sensações corporais, mapeamento e retirada gradual de comportamentos de segurança, exposição interoceptiva e exposição in vivo estruturada como experimento comportamental."
    },
    {
      id: "case-tcc-toc",
      title: "Henrique e as Portas Conferidas Dez Vezes",
      patientName: "Henrique, 33 anos",
      patientEmoji: "🔑",
      approachId: "tcc",
      approachName: "TCC",
      difficulty: "dificil",
      summary: "Henrique, contador, chega atrasado ao trabalho quase todos os dias porque confere a fechadura, o registro do gás e as tomadas repetidas vezes, tira fotos do fogão e pede confirmação diária à esposa. Ele sofre com imagens intrusivas súbitas de sua casa pegando fogo por negligência própria.",
      objective: "Normalizar pensamentos intrusivos diferenciando-os da avaliação de hiper-responsabilidade (Salkovskis) e fusão pensamento-ação (Rachman), manejar busca por reasseguramento em sessão, mapear rituais abertos e mentais, construir hierarquia de Exposição e Prevenção de Resposta (EPR) e planejar tarefas de tolerância à incerteza.",
      turns: [
        {
          speaker: "Henrique",
          context: "Psicoeducação cognitiva do TOC — intrusões normais vs. hiper-responsabilidade e fusão pensamento-ação",
          dialogue: "Ontem veio uma imagem horrível na minha cabeça de eu saindo de casa com o gás aberto e o prédio inteiro pegando fogo. Eu fico com vergonha de contar isso, porque se um pensamento tão ruim passou pela minha cabeça, deve significar que eu sou descuidado e que isso tem grande chance de acontecer por minha culpa se eu não checar tudo até ter certeza.",
          prompt: "Como intervir utilizando o modelo cognitivo do TOC de Salkovskis e o conceito de fusão pensamento-ação?",
          options: [
            {
              text: "Ter pensamentos intrusivos estranhos ou assustadores é algo que acontece com a imensa maioria das pessoas sem TOC. O que gera o sofrimento no TOC, como explica Paul Salkovskis, não é o pensamento passar pela mente, mas a avaliação que fazemos dele: acreditar que pensar num desastre aumenta a chance real de ele ocorrer (fusão pensamento-ação) e que você teria responsabilidade total de evitar qualquer risco imaginado. Vamos olhar juntos para essa diferença entre ter um pensamento e ele ser um aviso real?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Normalizar intrusões universais e diferenciar o conteúdo intrusivo das crenças de hiper-responsabilidade (Salkovskis) e fusão pensamento-ação (Rachman) reduz a culpa e fundamenta o tratamento."
            },
            {
              text: "Um pensamento tão forte e repetitivo de incêndio merece muita cautela, porque a mente não cria imagens assim do nada; talvez você realmente esteja descuidado com a segurança do apartamento.",
              quality: "poor",
              points: 0,
              feedback: "Validar o significado ameaçador da obsessão reforça diretamente a fusão pensamento-ação e a hiper-responsabilidade, alimentando o ciclo do TOC."
            },
            {
              text: "Sempre que essa imagem do incêndio aparecer na sua cabeça, force sua mente a bloqueá-la na hora e substitua rapidamente pela imagem de uma praia calma.",
              quality: "ok",
              points: 1,
              feedback: "Tentar suprimir pensamentos intrusivos provoca o efeito rebote (efeito do urso branco de Wegner), aumentando a frequência da intrusão e funcionando como mais um ritual mental de neutralização."
            }
          ]
        },
        {
          speaker: "Henrique",
          context: "Manejo clínico em sessão — respondendo à busca por reasseguramento",
          dialogue: "Eu até entendo a teoria, mas me responde uma coisa como profissional: se eu conferir o registro do gás uma única vez com atenção, você pode me garantir que ele não vai vazar e que nada vai explodir? Eu só preciso ouvir sua confirmação para sair daqui tranquilo.",
          prompt: "Qual é o manejo mais adequado diante do pedido de reasseguramento de Henrique?",
          options: [
            {
              text: "Eu já te expliquei como o TOC funciona, então não vou responder esse tipo de pergunta repetitiva aqui na sessão; vamos mudar de assunto.",
              quality: "ok",
              points: 1,
              feedback: "Evitar reassegurar é correto, mas responder de forma ríspida sem acolher a angústia nem explicar colaborativamente a função do reasseguramento pode prejudicar a aliança terapêutica."
            },
            {
              text: "Pode ficar 100% tranquilo, Henrique! Eu te garanto com toda certeza de que, conferindo uma vez, o gás jamais vai vazar; confie na minha palavra e vá em paz.",
              quality: "poor",
              points: 0,
              feedback: "Fornecer reasseguramento funciona como uma compulsão terceirizada: alivia a ansiedade por minutos, mas reforça negativamente a intolerância à incerteza e faz o pedido voltar ainda mais intenso."
            },
            {
              text: "Eu sei o quanto essa dúvida aperta agora e o alívio que uma garantia minha daria por alguns minutos, Henrique. Mas se eu te der essa certeza, eu acabo entrando no ciclo do TOC como mais uma compulsão — porque a garantia momentânea ensina seu cérebro que você não consegue conviver com a dúvida. Que tal notarmos juntos esse impulso de pedir confirmação aqui agora, sem atendê-lo?",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Você acolheu o desconforto, recusou com empatia o reasseguramento compulsivo e transformou o próprio momento da sessão em psicoeducação viva sobre o ciclo do reforço negativo."
            }
          ]
        },
        {
          speaker: "Henrique",
          context: "Avaliação funcional — identificando compulsões abertas e rituais mentais encobertos",
          dialogue: "Nossa, eu faço exatamente isso com a minha esposa todo dia... E tem outra coisa: além de girar a maçaneta dez vezes e tirar foto do fogão no celular, quando eu já estou no elevador fico repassando o filme mental passo a passo até sentir aquele clique de certeza de que fechei tudo direito.",
          prompt: "Como integrar essa informação no mapeamento funcional do TOC?",
          options: [
            {
              text: "Para ganhar tempo de manhã, podemos substituir as dez checagens por uma lista escrita organizada e duas fotos nítidas do fogão e da fechadura no celular.",
              quality: "poor",
              points: 0,
              feedback: "Substituir uma compulsão por outra mais 'eficiente' mantém intacta a lógica compulsiva e a busca por certeza absoluta, perpetuando o transtorno."
            },
            {
              text: "Foi ótimo você perceber isso, Henrique! Tanto as checagens visíveis — maçaneta, foto e perguntas à esposa — quanto repassar o filme mental no elevador buscando o 'clique de certeza' têm exatamente a mesma função de neutralização por reforço negativo. Vamos incluir tanto os rituais comportamentais quanto esse ritual mental na nossa lista para o trabalho de Prevenção de Resposta.",
              quality: "best",
              points: 2,
              feedback: "Excelente! Reconhecer rituais mentais encobertos e a busca pelo 'just right' (sensação de certeza) é crucial, pois deixá-los intactos sabota a eficácia da EPR."
            },
            {
              text: "Vamos focar primeiro apenas em reduzir as checagens físicas na maçaneta; repassar o filme na cabeça no elevador não atrapalha ninguém nem causa atraso, então pode manter por enquanto.",
              quality: "ok",
              points: 1,
              feedback: "Subestimar compulsões mentais é um erro clínico comum no TOC: a revisão mental mantém a ansiedade sensibilizada e impede a habituação e a aprendizagem de tolerância à incerteza."
            }
          ]
        },
        {
          speaker: "Henrique",
          context: "Planejamento terapêutico — construindo a hierarquia de Exposição e Prevenção de Resposta (EPR)",
          dialogue: "Você mencionou Exposição e Prevenção de Resposta, mas só de ouvir esse nome eu já suo frio. Quer dizer que amanhã eu vou ter que sair de casa sem nem olhar para a porta e sem saber se tranquei?",
          prompt: "Como estruturar a hierarquia de EPR de forma colaborativa e baseada em evidências?",
          options: [
            {
              text: "Nada é imposto de surpresa, Henrique. Na EPR — que é o tratamento psicológico de primeira linha para o TOC — nós montamos juntos uma escada de desafios classificados pelo nível de desconforto (SUDS de 0 a 100). Começamos por degraus intermediários manejáveis, como trancar a porta uma única vez sem fotografar nem checar mentalmente, avançando gradualmente enquanto você previne os rituais e observa o que aprende com a experiência.",
              quality: "best",
              points: 2,
              feedback: "Brilhante! A EPR colaborativa com hierarquia de SUDS, início gradual e prevenção consistente de rituais abertos e mentais promove adesão e maximiza os resultados clínicos no TOC."
            },
            {
              text: "Na EPR o ideal é ir direto ao ponto mais temido na primeira semana, então amanhã você já sai sem conferir nenhuma fechadura nem o gás para quebrar o padrão rapidamente.",
              quality: "ok",
              points: 1,
              feedback: "Começar abruptamente pelo topo da hierarquia sem acordo colaborativo eleva drasticamente a chance de esquiva, compulsões ocultas ou desistência do tratamento."
            },
            {
              text: "Não se preocupe: vamos fazer apenas exposições imaginárias bem leves e, sempre que o desconforto passar de 40 numa escala até 100, você pode voltar e conferir a porta duas vezes.",
              quality: "poor",
              points: 0,
              feedback: "Permitir checagens no pico da ansiedade interrompe a Prevenção de Resposta e reforça exatamente a compulsão que o tratamento busca extinguir."
            }
          ]
        },
        {
          speaker: "Henrique",
          context: "Tarefa entre sessões — cultivando a tolerância à incerteza sem neutralização",
          dialogue: "Começar conferindo a porta uma única vez, sem tirar foto e sem perguntar para a minha esposa, parece desafiador mas possível! Só fico pensando: e se a dúvida ficar martelando na minha cabeça o trajeto inteiro até o escritório?",
          prompt: "Como preparar Henrique para lidar com a dúvida residual durante a tarefa de EPR?",
          options: [
            {
              text: "Leve fones com música bem alta e faça cálculos mentais difíceis no caminho para distrair sua atenção e impedir que a dúvida apareça.",
              quality: "ok",
              points: 1,
              feedback: "Distração rígida usada para fugir da dúvida pode operar como estratégia sutil de esquiva/neutralização, reduzindo a aprendizagem de convivência com o pensamento intrusivo."
            },
            {
              text: "Se a dúvida aparecer no caminho, isso não significa que o exercício falhou — é exatamente o treino central! Em vez de discutir com ela ou repassar o filme mental, experimente reconhecê-la com uma frase de tolerância à incerteza, como 'talvez eu tenha trancado bem, talvez não; vou levar essa dúvida comigo até o trabalho sem checar', e registre seu desconforto ao longo do trajeto para avaliarmos na próxima sessão.",
              quality: "best",
              points: 2,
              feedback: "Excelente! A EPR contemporânea prioriza a tolerância à incerteza e a aprendizagem inibitória: conviver com a dúvida sem neutralizar quebra a autoridade tirânica das obsessões."
            },
            {
              text: "Se a dúvida durar mais de dez minutos e te atrapalhar no trânsito, volte em casa apenas dessa vez para checar rapidamente e recomece o exercício na semana que vem.",
              quality: "poor",
              points: 0,
              feedback: "Voltar para checar no auge da dúvida fortalece intensamente o comportamento compulsivo por reforço negativo intermitente, tornando-o ainda mais resistente à extinção."
            }
          ]
        }
      ],
      closingInsight: "Neste atendimento de TCC para TOC, você aplicou os pilares de primeira linha: normalização das intrusões diante da hiper-responsabilidade (Salkovskis) e fusão pensamento-ação (Rachman), recusa empática ao reasseguramento em sessão, mapeamento de compulsões abertas e rituais mentais, construção graduada da hierarquia de EPR e treino deliberado de tolerância à incerteza."
    },
    {
      id: "case-psi-obsessiva",
      title: "Eduardo e o Pensamento Que Não Cala",
      patientName: "Eduardo, 36 anos",
      patientEmoji: "🛋️",
      approachId: "psicanalise",
      approachName: "Psicanálise",
      difficulty: "dificil",
      summary: "Eduardo, advogado meticuloso, procura análise exausto por dúvidas paralisantes sobre casar-se com a noiva Marina e por pensamentos intrusivos recorrentes de que algo grave acontecerá ao pai idoso. Ele discursa com precisão lógica impecável, mas desconectado dos afetos, demandando do analista uma resposta definitiva.",
      objective: "Escutar a dúvida paralisante e a ambivalência afetiva na neurose obsessiva, reconhecer o isolamento do afeto e a anulação retroativa, sustentar a abstinência diante do pedido de certeza/reasseguramento, manejar a transferência e favorecer a associação livre e a implicação subjetiva.",
      turns: [
        {
          speaker: "Eduardo",
          context: "Escuta inicial — dúvida obsessiva paralisante e defesa contra o desejo",
          dialogue: "Eu montei uma planilha mental bem rigorosa: tenho catorze argumentos sólidos para me casar com a Marina e catorze argumentos igualmente sólidos para terminar. Faz dois anos que reviso essa conta todos os dias sem chegar a um veredito. Quanto mais eu penso para decidir direito, mais travado eu fico.",
          prompt: "Como escutar e pontuar essa dúvida paralisante na clínica psicanalítica da neurose obsessiva?",
          options: [
            {
              text: "Se faz dois anos que você está em dúvida, a resposta é óbvia: você não ama a Marina o suficiente e deve cancelar esse noivado ainda esta semana.",
              quality: "poor",
              points: 0,
              feedback: "Decidir no lugar do analisando atua uma resposta autoritária que fecha a escuta do conflito inconsciente e ignora que a dúvida na neurose obsessiva protege o sujeito da própria divisão desejante."
            },
            {
              text: "Chama atenção esse empate perfeito de catorze contra catorze, Eduardo — como se a planilha fosse desenhada justamente para que nenhum lado vença e nada precise ser escolhido. Para além do cálculo lógico, o que surge quando você se imagina bancando uma escolha sem garantia prévia?",
              quality: "best",
              points: 2,
              feedback: "Excelente! Na neurose obsessiva, a dúvida incessante e a ruminação operam como defesa contra a ambivalência afetiva e o encontro com o desejo; pontuar o 'empate' convida o sujeito a sair do cálculo estéril rumo à associação livre."
            },
            {
              text: "Vamos colocar pesos de 1 a 10 para cada um dos catorze argumentos aqui na sessão e somar os pontos para descobrir racionalmente qual é a melhor decisão.",
              quality: "ok",
              points: 1,
              feedback: "Entrar na lógica contábil do obsessivo reforça exatamente a intelectualização e o adiamento infinito que mantêm Eduardo aprisionado no sintoma."
            }
          ]
        },
        {
          speaker: "Eduardo",
          context: "Mecanismos de defesa — reconhecendo o isolamento do afeto (Freud)",
          dialogue: "Semana passada, inclusive, meu pai foi internado às pressas com uma arritmia severa. Enquanto aguardava notícias, veio a ideia absurda de que se eu não alinhasse todos os processos da minha mesa ele morreria. Enfim, foi apenas uma intercorrência cardiológica controlável; na manhã seguinte os exames normalizaram e eu conduzi três audiências normalmente.",
          prompt: "Como reconhecer e manejar o isolamento do afeto presente na fala de Eduardo?",
          options: [
            {
              text: "É marcante o contraste que aparece no jeito como você conta isso: no meio de uma internação grave do seu pai e de um pensamento súbito sobre a morte dele, você descreve tudo com a frieza de um relatório de audiência e passa logo para a pauta seguinte. Como se o fato precisasse ficar bem separado do que ele te faz sentir.",
              quality: "best",
              points: 2,
              feedback: "Excelente leitura clínica! Freud descreveu o isolamento (Isolierung) como defesa típica da neurose obsessiva, que desliga a representação penosa de seu afeto correspondente; pontuar esse corte com tato abre espaço para o afeto recalcado emergir."
            },
            {
              text: "Você tem um autocontrole admirável por conseguir manter a calma e fazer três audiências mesmo com o seu pai internado no hospital.",
              quality: "ok",
              points: 1,
              feedback: "Elogiar a frieza defensiva alia-se à resistência do Eu obsessivo e reforça o desligamento afetivo em vez de escutar o sofrimento subjacente."
            },
            {
              text: "Esse pensamento enquanto alinhava processos prova claramente que você deseja a morte do seu pai para finalmente se livrar dele e assumir o controle da família.",
              quality: "poor",
              points: 0,
              feedback: "Uma interpretação selvagem, brusca e acusatória intensifica a culpa superegoica e endurece as defesas obsessivas, sem permitir que o analisando construa sua própria elaboração."
            }
          ]
        },
        {
          speaker: "Eduardo",
          context: "Ambivalência afetiva e anulação retroativa (Ungeschehenmachen)",
          dialogue: "Falando assim... dá um nó difícil de admitir. Eu amo meu pai, mas às vezes sinto uma irritação enorme porque ele ainda tenta controlar cada passo meu. Só que no segundo seguinte me dá um pavor de ter pensado mal dele, então eu repito mentalmente três vezes uma frase de gratidão e ligo na hora perguntando se ele tomou o remédio, como se isso pudesse apagar o que eu senti.",
          prompt: "Qual intervenção escuta com precisão a anulação retroativa e a ambivalência afetiva?",
          options: [
            {
              text: "Fique tranquilo, todo filho se irrita com o pai às vezes. Para treinar independência, tente não ligar mais para ele durante esta semana.",
              quality: "ok",
              points: 1,
              feedback: "Normalizar apressadamente e prescrever tarefas comportamentais passa ao largo da dinâmica inconsciente da anulação retroativa e da fantasia de onipotência do pensamento."
            },
            {
              text: "Você faz muito bem em repetir a frase de gratidão e ligar para ele; cultivar pensamentos bons ajuda a eliminar a irritação e a manter uma relação saudável.",
              quality: "poor",
              points: 0,
              feedback: "Reforçar o ritual de anulação alimenta o mecanismo obsessivo e censura a ambivalência afetiva, aumentando a severidade do supereu."
            },
            {
              text: "Você descreveu algo muito revelador: mal aparece uma ponta de irritação diante do controle do seu pai, surge o terror de que esse pensamento tenha o poder real de feri-lo — e aí você precisa de um gesto imediato que tente 'desfazer' o que acabou de passar pela sua cabeça, como se amor e raiva não pudessem coexistir sem destruir ninguém.",
              quality: "best",
              points: 2,
              feedback: "Muito bem! A intervenção ilumina a anulação retroativa (Ungeschehenmachen) e a onipotência do pensamento descritas por Freud na neurose obsessiva, abrindo espaço para simbolizar a ambivalência sem pânico."
            }
          ]
        },
        {
          speaker: "Eduardo",
          context: "Manejo da transferência — abstinência diante do pedido de certeza e absolvição",
          dialogue: "Escuta, doutor, o senhor estudou anos e entende a mente humana melhor do que eu. Eu preciso de uma resposta clara e objetiva agora: eu sou uma pessoa má por sentir raiva do meu pai? E, olhando de fora, o senhor acha que eu devo me casar com a Marina ou terminar?",
          prompt: "Como sustentar o manejo transferencial e a regra de abstinência diante dessa demanda?",
          options: [
            {
              text: "Olha o lugar em que você me convoca agora, Eduardo: diante da angústia de escolher e de se haver com sentimentos misturados, você me pede um veredito de juiz — tanto para te absolver quanto para decidir seu casamento no seu lugar. É curioso notar como essa busca por uma autoridade que dê a palavra final ressoa bem de perto com o que você acabou de dizer sobre seu pai.",
              quality: "best",
              points: 2,
              feedback: "Perfeito! Em vez de responder do lugar de mestre/juiz ou reassegurar superficialmente, o analista sustenta a abstinência e interpreta a atualização transferencial, devolvendo ao analisando a pergunta sobre sua posição frente ao Outro."
            },
            {
              text: "De maneira nenhuma você é uma pessoa má, você é um filho dedicado! E quanto à Marina, pelo que você contou, ela parece uma ótima companheira — acho que você deve se casar.",
              quality: "poor",
              points: 0,
              feedback: "Responder ao pedido de absolvição e diretriz coloca o analista exatamente no lugar do Outro que comanda a vida do obsessivo, tamponando o trabalho de análise."
            },
            {
              text: "Ficar em silêncio absoluto e rígido pelo resto da sessão, sem dizer uma palavra nem acolher o que foi endereçado na transferência.",
              quality: "ok",
              points: 1,
              feedback: "Não ceder ao pedido de resposta pronta evita a sugestão, mas o silêncio rígido sem pontuação desperdiça um momento clínico vivo em que a transferência se apresentou com clareza."
            }
          ]
        },
        {
          speaker: "Eduardo",
          context: "Abertura analítica — retificação subjetiva e sustentação da associação livre",
          dialogue: "Nossa... ouvir isso bateu diferente. Eu passo a vida inteira reclamando que meu pai manda em mim e, na hora em que tenho liberdade para escolher, tento transferir o martelo para você. Acho que fico tão ocupado tentando fazer tudo sem erro que nem sei direito o que significa desejar alguma coisa sem pedir permissão antes.",
          prompt: "Como sustentar esse momento de implicação subjetiva no encerramento da sessão?",
          options: [
            {
              text: "Excelente! Agora que você entendeu racionalmente esse padrão com o seu pai, a dúvida obsessiva está resolvida e podemos encerrar o tratamento nas próximas semanas.",
              quality: "poor",
              points: 0,
              feedback: "Confundir uma primeira compreensão intelectual com elaboração concluída ignora o trabalho lento da análise (Durcharbeiten), especialmente na neurose obsessiva onde o insight rápido pode servir de nova defesa."
            },
            {
              text: "Muito bom insight! Para a próxima semana, traga uma lista com três decisões práticas em que você não pediu permissão para o seu pai para avaliarmos seu desempenho.",
              quality: "ok",
              points: 1,
              feedback: "Passar tarefas avaliativas de desempenho devolve Eduardo ao registro da obediência e da prova perante uma autoridade externa, desviando da escuta psicanalítica."
            },
            {
              text: "'Desejar sem pedir permissão' — você trouxe uma questão muito viva sobre o seu próprio lugar nessa história, Eduardo. Não precisamos fechá-la com pressa hoje; podemos guardar esse fio e seguir escutando nas próximas sessões o que aparece quando você fala mais livremente, para além da planilha e do martelo.",
              quality: "best",
              points: 2,
              feedback: "Exemplar! Pontuar o significante emergente, valorizar a implicação subjetiva (retificação subjetiva) e manter a abertura para a associação livre sustenta a ética da psicanálise sem aprisionar o sujeito em respostas prontas."
            }
          ]
        }
      ],
      closingInsight: "Neste percurso psicanalítico com a neurose obsessiva, você escutou a função defensiva da dúvida paralisante, reconheceu o isolamento do afeto e a anulação retroativa articulados à ambivalência afetiva, sustentou a abstinência diante do pedido de certeza e trabalhou a transferência para abrir caminho à associação livre e à implicação subjetiva."
    }
  );
})();
