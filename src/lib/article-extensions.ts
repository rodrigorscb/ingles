import type { ArticleSection } from "@/lib/articles";

// Seções extras para artigos que estavam curtos. Entram antes de "Perguntas frequentes"
// (ou antes da seção final de continuidade) e marcam o artigo como revisado em `extendedOn`.
export const extendedOn = "2026-12-11";

const s = (heading: string, paragraphs: string[], examples?: string[], bullets?: string[]): ArticleSection => ({ heading, paragraphs, ...(examples ? { examples } : {}), ...(bullets ? { bullets } : {}) });

export const articleExtensions: Record<string, ArticleSection[]> = {
  "pte-academic-o-que-e-validade": [
    s("Como é a prova, parte por parte", ["O PTE Academic é feito inteiro no computador, em um centro de provas, com fones e microfone. A Pearson organiza a prova em três partes. Os nomes das tarefas abaixo são os divulgados pela Pearson; confira na página oficial se houve mudança antes de estudar."], undefined, [
      "Speaking & Writing (cerca de 1 hora): apresentação pessoal (não pontuada), Read Aloud, Repeat Sentence, Describe Image, Re-tell Lecture, Answer Short Question, Summarize Group Discussion, Respond to a Situation, Summarize Written Text e Essay.",
      "Reading (cerca de 30 minutos): Reading & Writing Fill in the Blanks, múltipla escolha com uma ou várias respostas, Re-order Paragraphs e Reading Fill in the Blanks.",
      "Listening (30 a 45 minutos): Summarize Spoken Text, múltipla escolha, Fill in the Blanks, Highlight Correct Summary, Select Missing Word, Highlight Incorrect Words e Write from Dictation.",
    ]),
    s("Como funciona a nota", ["A pontuação vai de 10 a 90, com nota geral e notas por habilidade (speaking, writing, reading e listening). A correção é automatizada, e muitas tarefas são integradas: Read Aloud, por exemplo, conta para speaking e para reading; Write from Dictation conta para listening e para writing. Por isso, uma tarefa curta pode pesar mais do que parece.", "A Pearson informa que o resultado costuma sair em cerca de dois dias. Universidades e órgãos de imigração definem a nota mínima — e, muitas vezes, também um mínimo em cada habilidade."]),
    s("Erros comuns de brasileiros no PTE", ["A correção automática é rígida com detalhes de formato. Estes deslizes custam pontos mesmo para quem tem um bom nível de inglês:"], undefined, [
      "Demorar para começar a falar: depois de alguns segundos de silêncio, o microfone para de gravar. Comece mesmo que com uma frase simples.",
      "Corrigir-se o tempo todo: hesitações e recomeços prejudicam a fluência. Na dúvida, siga em frente.",
      "Escrever mais de uma frase no Summarize Written Text: a resposta deve ser uma única frase, entre 5 e 75 palavras.",
      "Fugir do limite do Essay: o texto deve ter entre 200 e 300 palavras.",
      "Errar a ortografia no Write from Dictation: cada palavra conta; treine com áudios curtos e confira letra por letra.",
    ]),
    s("Plano de estudo de 6 semanas", ["Se você já está por volta do B2, este roteiro ajuda a se acostumar com o formato:"], undefined, [
      "Semana 1: faça um simulado oficial ou de amostra e anote a nota por tarefa, não só a geral.",
      "Semanas 2 e 3: priorize as tarefas integradas de maior peso (Read Aloud, Repeat Sentence, Write from Dictation), 20 minutos por dia.",
      "Semana 4: treine Describe Image e Re-tell Lecture com um modelo fixo de frases para abrir, descrever e concluir.",
      "Semana 5: escreva dois essays por semana e peça revisão; revise vocabulário acadêmico.",
      "Semana 6: faça um simulado completo cronometrado e revise só os erros recorrentes.",
    ]),
  ],
  "duolingo-english-test-o-que-saber": [
    s("Como é a prova por dentro", ["O Duolingo English Test (DET) dura cerca de uma hora e é feito em casa, no computador. A maior parte da prova é adaptativa: as questões ficam mais difíceis ou mais fáceis conforme você responde. O formato tem três momentos:"], undefined, [
      "Configuração (alguns minutos): checagem de câmera, microfone, documento e regras.",
      "Seção adaptativa (cerca de 45 minutos): tarefas curtas e variadas, como Read and Complete (completar letras que faltam), Read and Select (identificar palavras reais), Listen and Type, Read Aloud, Write About the Photo, Speak About the Photo, Read then Write, Listen then Speak, Interactive Reading e Interactive Listening.",
      "Amostras de escrita e fala (cerca de 10 minutos): respostas mais longas que são enviadas às instituições junto com a nota.",
    ]),
    s("Nota, resultado e envio", ["A nota geral vai de 10 a 160, com detalhamento por habilidade. O emissor informa que o resultado costuma sair em até dois dias e que fica válido por dois anos para envio. Você escolhe para quais instituições enviar a nota — confirme no site de cada uma qual pontuação mínima pede e se aceita o DET para o seu curso específico."]),
    s("Requisitos técnicos e regras do ambiente", ["Grande parte das provas anuladas acontece por problema de ambiente, não de inglês. Antes do dia, confira:"], undefined, [
      "Computador com câmera frontal, microfone e alto-falante funcionando; fones de ouvido não são permitidos.",
      "Documento de identidade com foto válido.",
      "Cômodo silencioso e bem iluminado, com você sozinho durante toda a prova.",
      "Nada de celular, papel ou segunda tela por perto; olhe para a tela o tempo todo.",
      "Conexão estável: uma queda no meio pode invalidar a sessão.",
    ]),
    s("Como se preparar em 4 semanas", ["Como as tarefas são curtas e rápidas, a familiaridade com o formato faz muita diferença:"], undefined, [
      "Semana 1: faça o teste prático gratuito oficial e identifique as tarefas em que você trava.",
      "Semana 2: treine vocabulário e ortografia — Read and Complete e Read and Select exigem reconhecer palavras rapidamente.",
      "Semana 3: grave respostas de 1 minuto para fotos e perguntas, e ouça para cortar pausas longas.",
      "Semana 4: faça mais dois testes práticos nas mesmas condições da prova (mesmo cômodo, mesmo horário).",
    ]),
  ],
  "toefl-ibt-o-que-e-validade-e-aceitacao": [
    s("O que mudou no TOEFL iBT em 2026", ["A ETS anunciou uma versão renovada do TOEFL iBT a partir de janeiro de 2026: prova mais curta, com partes adaptativas em Reading e Listening, tarefas mais próximas do dia a dia acadêmico e uma nova escala de 1 a 6 alinhada ao CEFR. Durante a transição, a ETS informa que o boletim também traz a pontuação comparável na escala antiga de 0 a 120.", "Se uma universidade ainda pede nota na escala 0–120, confira na página dela como está tratando a nova escala. Materiais de preparação anteriores a 2026 podem trazer tarefas que não existem mais."]),
    s("As quatro seções", ["A prova continua avaliando as quatro habilidades. Os tipos de tarefa abaixo são os descritos pela ETS para o formato renovado; confirme na página oficial antes de estudar."], undefined, [
      "Reading: completar palavras em um texto, ler textos do cotidiano (avisos, e-mails, anúncios) e ler trechos acadêmicos.",
      "Listening: escolher a melhor resposta a uma fala, ouvir conversas, anúncios e trechos de aula.",
      "Writing: montar frases, escrever um e-mail e participar de uma discussão acadêmica por escrito.",
      "Speaking: ouvir e repetir frases e responder a perguntas em formato de entrevista.",
    ]),
    s("TOEFL iBT, TOEFL ITP e TOEIC não são a mesma coisa", ["É comum confundir as três provas, que são da mesma família, mas têm usos diferentes:"], undefined, [
      "TOEFL iBT: prova individual, usada principalmente em admissão em universidades e em alguns processos de imigração.",
      "TOEFL ITP: prova institucional aplicada por escolas e universidades, comum em programas de mobilidade, nivelamento e pós-graduação no Brasil. Não substitui o iBT quando o destinatário pede iBT.",
      "TOEIC: voltado ao inglês no trabalho, usado por empresas em contratação e promoção.",
    ]),
    s("Como se preparar", ["Antes de tudo, confirme qual versão o destinatário aceita. Depois:"], ["[Treine com os simulados de TOEFL ITP e outros exames](/simulados)", "[Descubra seu nível atual](/diagnostico)"], [
      "Faça um teste de amostra oficial para conhecer o formato novo.",
      "Leia em inglês todos os dias textos curtos do cotidiano e trechos acadêmicos, cronometrando.",
      "Treine e-mails curtos e respostas de discussão acadêmica com um limite de tempo.",
      "Grave respostas faladas e confira clareza, pronúncia e pausas.",
    ]),
  ],
  "como-escolher-exame-certificacao-ingles": [
    s("Qual prova costuma servir para quê", ["Use este resumo como ponto de partida, nunca como substituto do requisito oficial de quem vai receber a nota:"], undefined, [
      "Graduação ou pós no exterior: IELTS Academic, TOEFL iBT, PTE Academic, Duolingo English Test ou Cambridge C1/C2, conforme a lista da universidade.",
      "Imigração e vistos de trabalho: costuma haver lista fechada de provas (por exemplo, IELTS General Training ou provas específicas de cada país).",
      "Pós-graduação e mobilidade no Brasil: muitas universidades aplicam ou aceitam o TOEFL ITP.",
      "Currículo e empresas: TOEIC ou certificados Cambridge, que não têm data de expiração no certificado.",
      "Meta pessoal ou escola: A2 Key e B1 Preliminary (inclusive nas versões for Schools) são bons marcos de progresso.",
    ]),
    s("Quanto tempo leva para subir de nível", ["A Cambridge usa como referência horas de estudo guiado acumuladas para chegar a cada nível. São estimativas — o ritmo real depende de exposição, prática e idioma de origem —, mas ajudam a planejar a data da prova:"], undefined, [
      "A2: cerca de 180 a 200 horas.",
      "B1: cerca de 350 a 400 horas.",
      "B2: cerca de 500 a 600 horas.",
      "C1: cerca de 700 a 800 horas.",
      "C2: cerca de 1.000 a 1.200 horas.",
    ]),
    s("Custos que vão além da inscrição", ["Ao comparar provas, inclua no orçamento:"], undefined, [
      "Envio de notas para instituições extras (algumas provas cobram por envio).",
      "Taxa de remarcação ou cancelamento, caso precise mudar a data.",
      "Deslocamento até o centro de provas, quando a prova não é feita em casa.",
      "Material oficial de preparação e simulados.",
      "Uma possível segunda tentativa, se a nota mínima não vier na primeira.",
    ]),
  ],
  "ielts-academic-ou-general-training": [
    s("O que muda entre os dois módulos", ["Listening e Speaking são iguais nos dois módulos. A diferença está em Reading e Writing:"], undefined, [
      "Reading Academic: três textos longos, tirados de livros, revistas e jornais, sobre temas de interesse geral com linguagem acadêmica.",
      "Reading General Training: textos do cotidiano e do trabalho, como avisos, anúncios, regras de empresa e manuais, terminando com um texto mais longo.",
      "Writing Task 1 Academic: descrever um gráfico, tabela, diagrama de processo ou mapa em pelo menos 150 palavras.",
      "Writing Task 1 General Training: escrever uma carta (formal, semiformal ou informal) de pelo menos 150 palavras.",
      "Writing Task 2 (os dois módulos): um texto dissertativo de pelo menos 250 palavras, que vale mais do que a Task 1.",
    ]),
    s("Duração e notas", ["A prova tem Listening (cerca de 30 minutos, 40 perguntas), Reading (60 minutos, 40 perguntas), Writing (60 minutos, duas tarefas) e Speaking (11 a 14 minutos, entrevista individual em três partes). Cada habilidade recebe uma banda de 0 a 9, em intervalos de meio ponto, e a nota geral é a média das quatro.", "Como referência indicativa publicada pelo IELTS, bandas de 5.5 a 6.5 costumam corresponder ao B2, de 7.0 a 8.0 ao C1 e de 8.5 a 9.0 ao C2. A instituição pode definir cortes próprios."]),
    s("Erros comuns de quem escolhe o módulo errado", ["Antes de pagar, revise estes pontos — refazer a prova por causa do módulo custa tempo e dinheiro:"], undefined, [
      "Fazer General Training para uma universidade que pede Academic.",
      "Fazer IELTS Academic para um visto que exige uma versão específica do teste.",
      "Olhar só a nota geral e ignorar o mínimo por habilidade (é comum pedirem, por exemplo, nenhuma banda abaixo de 6.0).",
      "Esquecer de conferir se o resultado precisa chegar antes do prazo da candidatura.",
    ]),
  ],
  "cambridge-b2-first-como-funciona": [
    s("As quatro provas do B2 First", ["O exame tem quatro componentes, cada um valendo o mesmo peso no resultado final:"], undefined, [
      "Reading and Use of English (1h15): 7 partes e 52 perguntas, com textos e exercícios de gramática e vocabulário (como completar lacunas e transformar frases).",
      "Writing (1h20): 2 tarefas de 140 a 190 palavras. A primeira é um essay obrigatório; na segunda você escolhe entre artigo, e-mail ou carta, relatório e resenha.",
      "Listening (cerca de 40 minutos): 4 partes e 30 perguntas, com áudios ouvidos duas vezes.",
      "Speaking (14 minutos): feito em dupla, com dois examinadores, em 4 partes — apresentação, comparação de fotos, tarefa colaborativa e discussão.",
    ]),
    s("Notas e certificado", ["O resultado sai na Cambridge English Scale. De 160 a 190 pontos você recebe o certificado B2, com conceito A (180–190), B (173–179) ou C (160–172). Quem tira o conceito A recebe certificado indicando desempenho de nível C1. De 140 a 159, o certificado indica nível B1.", "O certificado Cambridge não tem data de expiração. Ainda assim, algumas instituições pedem um resultado recente — confirme com quem vai receber o documento."]),
    s("Plano de 8 semanas para quem já está no B2", ["Uma rotina de 45 a 60 minutos por dia costuma ser suficiente para se adaptar ao formato:"], ["[Faça um simulado Cambridge B2 First grátis](/simulados/cambridge-b2-first-1)", "[Revise as aulas do nível B2](/curso#b2)"], [
      "Semanas 1–2: um simulado para medir cada componente e lista dos erros mais frequentes.",
      "Semanas 3–4: Use of English diário (collocations, phrasal verbs, transformações de frase).",
      "Semanas 5–6: dois textos por semana nos gêneros do Writing, com revisão de estrutura e conectivos.",
      "Semana 7: Speaking em dupla — grave a comparação de fotos em 1 minuto.",
      "Semana 8: simulado completo cronometrado e revisão só do que ainda erra.",
    ]),
  ],
  "cambridge-c1-advanced-o-que-e": [
    s("As quatro provas do C1 Advanced", ["O C1 Advanced segue a mesma lógica do B2 First, com textos mais longos e exigência maior de precisão:"], undefined, [
      "Reading and Use of English (1h30): 8 partes e 56 perguntas.",
      "Writing (1h30): 2 tarefas de 220 a 260 palavras. A primeira é um essay obrigatório; na segunda, você escolhe entre carta ou e-mail, proposta, relatório e resenha.",
      "Listening (cerca de 40 minutos): 4 partes e 30 perguntas.",
      "Speaking (15 minutos): em dupla, em 4 partes, com dois examinadores.",
    ]),
    s("Notas e certificado", ["A faixa do exame na Cambridge English Scale vai de 180 a 210 para o certificado C1, com conceitos A (200–210), B (193–199) e C (180–192). O conceito A indica desempenho de nível C2. Entre 160 e 179, o candidato recebe certificado de nível B2. O certificado não expira, mas cada instituição decide se aceita resultados antigos."]),
    s("O que muda do B2 para o C1", ["O salto não está em gramática nova, e sim em controle e variedade. No C1, espera-se que você:"], undefined, [
      "Escolha o registro certo (formal, neutro, informal) para cada leitor.",
      "Use vocabulário preciso em vez de palavras genéricas como good, thing e very.",
      "Organize ideias com conectivos variados e parágrafos coesos.",
      "Entenda opiniões implícitas, ironia e atitude do autor em textos e áudios.",
      "Fale por mais tempo sem perder a linha, reformulando quando necessário.",
    ]),
    s("Pratique no formato", ["Simulados ajudam a medir o tempo de cada parte e a identificar o componente mais fraco antes da prova real."], ["[Pratique com um simulado C1 Advanced grátis](/simulados/cambridge-c1-advanced-1)", "[Veja as aulas do nível C1](/curso#c1)"]),
  ],
  "ielts-ou-cambridge-qual-prova-escolher": [
    s("Comparação lado a lado", ["As duas provas avaliam as quatro habilidades, mas funcionam de modo diferente:"], undefined, [
      "Formato: o IELTS é uma única prova para todos os níveis; a Cambridge tem um exame para cada nível (A2 Key a C2 Proficiency).",
      "Resultado: o IELTS dá uma banda de 0 a 9; a Cambridge dá pontos na Cambridge English Scale e um certificado do nível do exame.",
      "Validade: o IELTS recomenda considerar o resultado por até dois anos; o certificado Cambridge não expira, embora instituições possam pedir resultado recente.",
      "Speaking: no IELTS é individual; nos exames Cambridge B2 e C1, em dupla.",
      "Risco: no IELTS sempre sai uma nota; na Cambridge, abaixo da faixa mínima você pode não receber o certificado do nível desejado.",
    ]),
    s("Cenários práticos", ["Alguns exemplos de como a escolha costuma funcionar — sempre confirme com o destinatário:"], undefined, [
      "Intercâmbio ou graduação no exterior com lista de provas aceitas: costuma ser mais simples fazer o IELTS Academic, aceito por muitas universidades.",
      "Imigração: siga a lista do órgão de imigração; vários países exigem módulos ou versões específicas do IELTS ou de outras provas.",
      "Currículo e mercado de trabalho no Brasil: um certificado Cambridge B2 ou C1 tem a vantagem de não expirar.",
      "Adolescentes e metas de progresso: as versões for Schools do A2 Key, B1 Preliminary e B2 First trazem temas próximos da vida escolar.",
    ]),
    s("Decida em 10 minutos", ["Responda a estas perguntas em ordem; na primeira resposta definitiva, você tem sua escolha:"], ["[Teste seu nível antes de escolher](/diagnostico)", "[Treine com simulados IELTS e Cambridge](/simulados)"], [
      "O destinatário aceita só uma das provas? Faça essa.",
      "Precisa do resultado para um processo com data de validade curta? O IELTS costuma resolver.",
      "Quer um certificado que sirva por muitos anos no currículo? Considere a Cambridge do seu nível.",
      "Ainda não sabe seu nível com segurança? Faça um diagnóstico e um simulado antes de pagar.",
    ]),
  ],
  "certificado-cambridge-qual-exame-escolher": [
    s("Resumo de cada exame", ["Duração aproximada dos componentes e faixa de pontos na Cambridge English Scale:"], undefined, [
      "A2 Key: Reading and Writing (1 hora), Listening (cerca de 35 minutos) e Speaking (8 a 10 minutos, em dupla). Certificado A2 de 120 a 150 pontos; de 140 a 150, o certificado indica desempenho B1.",
      "B1 Preliminary: Reading (45 minutos), Writing (45 minutos), Listening (cerca de 30 minutos) e Speaking (12 a 17 minutos). Certificado B1 de 140 a 170; de 160 a 170, indica B2.",
      "B2 First: Reading and Use of English (1h15), Writing (1h20), Listening (cerca de 40 minutos) e Speaking (14 minutos). Certificado B2 de 160 a 190; de 180 a 190, indica C1.",
      "C1 Advanced: Reading and Use of English (1h30), Writing (1h30), Listening (cerca de 40 minutos) e Speaking (15 minutos). Certificado C1 de 180 a 210; de 200 a 210, indica C2.",
      "C2 Proficiency: Reading and Use of English (1h30), Writing (1h30), Listening (cerca de 40 minutos) e Speaking (16 minutos). Certificado C2 de 200 a 230.",
    ]),
    s("Versões for Schools", ["A2 Key, B1 Preliminary e B2 First têm versões for Schools, com o mesmo nível de dificuldade e o mesmo certificado, mas com temas e situações pensados para adolescentes. São uma boa escolha para quem está na escola e quer marcar o progresso a cada ano."]),
    s("Como testar seu nível antes de pagar", ["Escolher um exame acima do seu nível é o erro mais caro. Antes da inscrição:"], ["[Faça o teste de nível gratuito](/diagnostico)", "[Simulados de todos os exames Cambridge](/simulados)"], [
      "Faça um teste de nível para ter uma primeira referência.",
      "Faça um simulado completo do exame que você pensa fazer, cronometrado.",
      "Se acertar com folga (acima de 75% a 80%), o nível está adequado; se ficar perto de 60%, considere o exame anterior ou mais alguns meses de estudo.",
      "Confira o componente mais fraco: um nível alto em leitura não compensa sempre uma escrita fraca.",
    ]),
  ],
  "profissoes-em-ingles": [
    s("Pronúncia que costuma confundir", ["Algumas profissões parecem fáceis na escrita, mas têm a sílaba forte em lugar diferente do português:"], ["engineer — en-gi-NEER (a sílaba forte é a última)", "architect — AR-chi-tect (o ch soa como k)", "lawyer — LOY-er", "nurse — nârs (som parecido com o de bird)", "chef — xéf; chief (chefe) — tchíf"]),
    s("Erros comuns de brasileiros", ["Estes deslizes aparecem muito, mesmo em níveis intermediários:"], ["I’m a doctor. — e não I’m doctor (o artigo a/an é obrigatório)", "I work at a bank. — e não I work in a bank, quando é o local de trabalho", "She’s a lawyer. — advogado(a): lawyer; attorney é mais usado nos EUA", "I’m between jobs. — Estou entre empregos (mais natural que I’m unemployed)", "What do you do? — O que você faz? (é a pergunta sobre a profissão; e não What is your work?)"]),
    s("Mini-diálogo: falando do trabalho", ["Leia em voz alta e troque as profissões pela sua realidade:"], ["A: What do you do? — O que você faz?", "B: I’m a nurse. I work at a hospital downtown. — Sou enfermeira. Trabalho num hospital no centro.", "A: Do you like it? — Você gosta?", "B: I love it, but the shifts are long. — Adoro, mas os plantões são longos.", "A: How long have you been a nurse? — Há quanto tempo você é enfermeira?", "B: For six years. — Há seis anos."]),
    s("Exercício rápido (respostas no final)", ["Complete com a ou an: 1) She’s ___ architect. 2) He’s ___ teacher. 3) I’m ___ engineer. 4) My father is ___ electrician. 5) My sister is ___ dentist.", "Respostas: 1) an, 2) a, 3) an, 4) an, 5) a. Lembre: an antes de som de vogal (an architect, an hour) e a antes de som de consoante (a university, a uniform)."]),
  ],
  "familia-em-ingles": [
    s("Palavras que confundem brasileiros", ["Algumas palavras de família não funcionam como em português:"], ["parents — pais (pai e mãe); relatives — parentes", "siblings — irmãos (de qualquer gênero)", "cousin — primo ou prima (a mesma palavra)", "grandchildren — netos; grandson — neto; granddaughter — neta", "only child — filho(a) único(a)"]),
    s("Erros comuns", ["Cuidado com estas construções:"], ["My parents are from Recife. — e não My parents is from Recife", "I have two brothers. — e não I have two brother", "This is my brother’s wife. — a mulher do meu irmão (use ’s para posse)", "How many brothers and sisters do you have? — e não How many brothers do you have? quando quer saber de todos", "She’s my stepmother. — madrasta (step = parentesco por novo casamento)"]),
    s("Mini-diálogo: mostrando uma foto", ["Situação comum em conversas e em provas de nível A1–A2:"], ["A: Who’s this? — Quem é esse?", "B: That’s my older brother, Lucas. — É meu irmão mais velho, o Lucas.", "A: And the girl next to him? — E a menina do lado dele?", "B: She’s his daughter, my niece. She’s four. — É a filha dele, minha sobrinha. Ela tem quatro anos.", "A: You look alike! — Vocês são parecidos!"]),
    s("Exercício rápido (respostas no final)", ["Qual é a palavra? 1) A filha do seu irmão. 2) O pai da sua mãe. 3) O marido da sua irmã. 4) O filho do seu tio. 5) A mãe do seu marido.", "Respostas: 1) niece, 2) grandfather, 3) brother-in-law, 4) cousin, 5) mother-in-law."]),
  ],
  "partes-do-corpo-em-ingles": [
    s("Pronúncia que confunde", ["Estas palavras quase sempre saem erradas na primeira vez:"], ["stomach — STÂ-mâk (ch com som de k)", "knee — níi (o k é mudo)", "thumb — thâm (o b é mudo)", "throat — throut (th com a língua entre os dentes)", "eyebrow — ÁI-brau"]),
    s("Expressões do dia a dia com partes do corpo", ["Muitas expressões comuns usam o corpo em sentido figurado:"], ["Break a leg! — Boa sorte! (principalmente antes de uma apresentação)", "I’m all ears. — Sou todo ouvidos.", "Keep an eye on it. — Fique de olho nisso.", "It costs an arm and a leg. — Custa os olhos da cara.", "My hands are tied. — Estou de mãos atadas."]),
    s("Mini-diálogo: no médico", ["Situação útil em viagens:"], ["Doctor: What seems to be the problem? — Qual parece ser o problema?", "Patient: I’ve had a sore throat since Monday. — Estou com dor de garganta desde segunda.", "Doctor: Do you have a fever? — Está com febre?", "Patient: A little. And my whole body aches. — Um pouco. E meu corpo todo dói.", "Doctor: Let me take a look. Open your mouth, please. — Deixe-me ver. Abra a boca, por favor."]),
    s("Exercício rápido (respostas no final)", ["Complete: 1) I can’t walk. My ___ hurts. (joelho) 2) I ate too much. I have a ___ache. (estômago) 3) She broke her ___ playing volleyball. (dedo da mão) 4) Brush your ___ twice a day. (dentes)", "Respostas: 1) knee, 2) stomach, 3) finger, 4) teeth (singular: tooth)."]),
  ],
  "frases-para-bio-instagram-ingles": [
    s("Erros que deixam a bio estranha", ["Uma bio curta em inglês chama atenção — para o bem ou para o mal. Evite:"], ["Living my best life. — e não Living my better life", "Coffee lover. — e não Coffee loving person", "Based in São Paulo. — Moro em São Paulo (melhor que Living in São Paulo, Brazil, SP)", "Dreamer. Doer. — Sonhadora. Realizadora. (fica natural em bios minimalistas)", "Just a girl who loves books. — e não Just a girl that love books"]),
    s("Bios por tema", ["Adapte ao seu perfil — trocar uma palavra já deixa a frase mais pessoal:"], ["Travel: Collecting moments, not things. — Colecionando momentos, não coisas.", "Fitness: Stronger than yesterday. — Mais forte que ontem.", "Estudos: Learning something new every day. — Aprendendo algo novo todos os dias.", "Negócios: Turning ideas into reality. — Transformando ideias em realidade.", "Família: Mom of two, coffee of many. — Mãe de dois, café de muitos (trocadilho divertido)."]),
    s("Como montar sua própria bio em 3 passos", ["Uma bio boa costuma ter quem você é, o que faz e um toque pessoal:"], ["Designer | Dog mom | Coffee first. — Designer | Mãe de pet | Café primeiro.", "Teacher by day, runner by dawn. — Professora de dia, corredora de madrugada.", "Engineer. Baker on weekends. — Engenheira. Confeiteira nos fins de semana."], ["Escolha uma palavra para sua profissão ou paixão principal.", "Acrescente um hobby ou traço de personalidade.", "Feche com algo divertido ou um convite (DM for collabs — chame no direct para parcerias)."]),
  ],
  "girias-em-ingles": [
    s("Gírias da internet e das redes", ["Muito comuns em comentários, mensagens e vídeos:"], ["No cap. — Sem mentira, é sério.", "It’s giving… — Está com cara de…, passa a vibe de…", "Lowkey / highkey — meio que, discretamente / totalmente, assumidamente", "Slay! — Arrasou!", "I’m dead. 💀 — Morri de rir.", "Vibe check. — Como está o clima/a energia?"]),
    s("Gírias britânicas x americanas", ["Algumas gírias mudam muito entre os países:"], ["UK: mate — amigo; US: buddy, dude", "UK: cheers — obrigado (e também saúde); US: thanks", "UK: knackered — morto de cansaço; US: beat, wiped out", "UK: gutted — arrasado, decepcionado; US: bummed", "UK: quid — libra (dinheiro); US: bucks — dólares"]),
    s("Exercício rápido (respostas no final)", ["Qual gíria combina? 1) Seu amigo cantou muito bem no karaokê. 2) Você está exausto depois do trabalho (inglês americano). 3) Você quer dizer que algo é verdade, sem exagero. 4) Uma situação foi engraçadíssima.", "Respostas: 1) Slay! 2) I’m beat. 3) No cap. 4) I’m dead."]),
  ],
  "frases-de-amor-em-ingles": [
    s("Apelidos carinhosos", ["Os apelidos mais usados em inglês, do mais neutro ao mais meloso:"], ["babe / baby — amor, bebê", "honey / hun — querido(a), mel", "sweetheart — querido(a), coração", "darling — querido(a) (mais comum no inglês britânico)", "my love — meu amor"]),
    s("Frases para ocasiões especiais", ["Para cartões de aniversário de namoro, casamento e Dia dos Namorados:"], ["Happy anniversary to the love of my life. — Feliz aniversário (de namoro/casamento) ao amor da minha vida.", "Every day with you is my favorite day. — Cada dia com você é meu dia favorito.", "I fall for you more every day. — Me apaixono mais por você a cada dia.", "Thank you for being my home. — Obrigado(a) por ser meu lar.", "Here’s to many more years together. — Que venham muitos anos juntos."]),
    s("Como escrever uma mensagem curta e natural", ["Uma mensagem romântica em inglês fica mais natural com três partes: uma lembrança, um sentimento e um desejo."], ["Lembrança: I still remember our first coffee together. — Ainda lembro do nosso primeiro café juntos.", "Sentimento: You make everything lighter. — Você deixa tudo mais leve.", "Desejo: I can’t wait for our next adventure. — Mal posso esperar pela nossa próxima aventura."]),
  ],
  "animais-em-ingles": [
    s("Pronúncia que confunde", ["Fique atento a estas palavras:"], ["horse — hórs (o r é leve no inglês americano)", "bird — bârd (o mesmo som de nurse e work)", "sheep x ship — xíip (ovelha, i longo) x xip (navio, i curto)", "giraffe — djí-RÁF", "butterfly — BÂ-ter-flai"]),
    s("Sons dos animais e filhotes", ["Os sons dos animais também mudam de idioma — e os filhotes têm nomes próprios:"], ["dog: woof — au-au; puppy — filhote de cachorro", "cat: meow — miau; kitten — filhote de gato", "cow: moo — muu; calf — bezerro", "rooster: cock-a-doodle-doo — cocoricó; chick — pintinho", "sheep: baa — mééé; lamb — cordeiro"]),
    s("Expressões com animais", ["Expressões idiomáticas comuns no dia a dia:"], ["It’s raining cats and dogs. — Está chovendo canivetes.", "Let the cat out of the bag. — Deixar escapar um segredo.", "Kill two birds with one stone. — Matar dois coelhos com uma cajadada só.", "The elephant in the room. — O assunto que todos evitam.", "As busy as a bee. — Muito ocupado, trabalhando sem parar."]),
    s("Exercício rápido (respostas no final)", ["Escreva o plural: 1) mouse 2) sheep 3) fish 4) goose 5) wolf.", "Respostas: 1) mice, 2) sheep, 3) fish (fishes só para espécies diferentes), 4) geese, 5) wolves."]),
  ],
  "comidas-em-ingles": [
    s("Falsos amigos e confusões na mesa", ["Palavras que enganam brasileiros em restaurantes e mercados:"], ["pasta — massa (macarrão), não pasta de dente", "chips — batata frita (UK) ou batata chips (US)", "biscuit — biscoito (UK); nos EUA, é um tipo de pão", "dessert — sobremesa; desert — deserto (pronúncias diferentes)", "lunch — almoço; snack — lanche"]),
    s("Pronúncia que confunde", ["Estas palavras quase sempre saem com sotaque de português:"], ["vegetable — VÉDJ-tâ-bol (três sílabas, não quatro)", "chocolate — TCHÓK-lât", "salmon — SÉ-mân (o l é mudo)", "almond — Á-mând", "recipe — RÉ-si-pi (três sílabas)"]),
    s("Mini-diálogo: no restaurante", ["Use como modelo em viagens:"], ["Waiter: Are you ready to order? — Já podem pedir?", "You: Yes, I’ll have the grilled chicken, please. — Sim, vou querer o frango grelhado, por favor.", "Waiter: Would you like anything to drink? — Gostaria de algo para beber?", "You: Just a glass of water, thanks. — Só um copo de água, obrigado.", "You: Could we have the check, please? — Pode trazer a conta, por favor? (no Reino Unido: the bill)"]),
    s("Exercício rápido (respostas no final)", ["Contável ou incontável? 1) apple 2) rice 3) bread 4) egg 5) milk.", "Respostas: 1) contável (an apple, two apples), 2) incontável (some rice), 3) incontável (a slice of bread), 4) contável (an egg), 5) incontável (a glass of milk)."]),
  ],
  "expressoes-idiomaticas-ingles": [
    s("Idioms para o trabalho", ["Expressões que aparecem muito em reuniões e e-mails:"], ["Let’s touch base next week. — Vamos nos falar semana que vem.", "We’re on the same page. — Estamos de acordo, alinhados.", "Back to square one. — Voltar à estaca zero.", "To cut corners. — Fazer algo de qualquer jeito para economizar.", "To think outside the box. — Pensar fora da caixa."]),
    s("Idioms com equivalente direto em português", ["Algumas expressões têm um equivalente quase igual — e outras não:"], ["Break the ice. — Quebrar o gelo (igual).", "Cost an arm and a leg. — Custar os olhos da cara (diferente).", "Hit the nail on the head. — Acertar em cheio.", "Once in a blue moon. — Uma vez na vida, outra na morte.", "Bite off more than you can chew. — Dar um passo maior que a perna."]),
    s("Como aprender idioms sem decorar listas", ["Idioms são mais fáceis de lembrar dentro de situações:"], undefined, ["Anote a expressão com a frase inteira em que a encontrou, não só a tradução.", "Aprenda no máximo três por semana e tente usá-las numa mensagem ou conversa.", "Prefira as expressões que aparecem em séries e podcasts que você já consome.", "Em provas formais (como redações de exames), use idioms com moderação."]),
    s("Exercício rápido (respostas no final)", ["Complete com a expressão certa: 1) The exam was a piece of ___. 2) I’m feeling under the ___ today. 3) Let’s call it a ___ — it’s late. 4) Don’t beat around the ___; tell me the truth.", "Respostas: 1) cake (foi moleza), 2) weather (meio doente), 3) day (vamos encerrar por hoje), 4) bush (não enrole)."]),
  ],
  "numeros-em-ingles": [
    s("13 ou 30? A diferença está no acento", ["A confusão mais comum com números em inglês é entre as dezenas e os números terminados em -teen. A diferença está na sílaba forte:"], ["thirteen (13) — thir-TEEN | thirty (30) — THIR-ty", "fourteen (14) — four-TEEN | forty (40) — FOR-ty (sem u!)", "fifteen (15) — fif-TEEN | fifty (50) — FIF-ty", "eighteen (18) — eigh-TEEN | eighty (80) — EIGH-ty", "Na dúvida, confirme: Did you say one-five or five-zero? — Você disse um-cinco ou cinco-zero?"]),
    s("Datas, horas, preços e telefones", ["Cada situação tem seu jeito de ler os números:"], ["2026 — twenty twenty-six", "May 3rd — May third (EUA) ou the third of May (Reino Unido)", "7:45 — seven forty-five ou a quarter to eight", "$12.99 — twelve ninety-nine ou twelve dollars and ninety-nine cents", "0 em telefones — oh: 555-0193 — five five five, oh one nine three"]),
    s("Ponto e vírgula: o contrário do português", ["Em inglês, a vírgula separa milhares e o ponto separa decimais — o inverso do Brasil. Isso muda preços, distâncias e medidas."], ["1,500 — mil e quinhentos (one thousand five hundred)", "1.5 — um e meio (one point five)", "3.75 — três vírgula setenta e cinco (three point seven five)", "0.5 — zero vírgula cinco (zero point five ou half)"]),
    s("Exercício rápido (respostas no final)", ["Escreva por extenso: 1) 14 2) 40 3) 99 4) 1,200 5) o 3º lugar.", "Respostas: 1) fourteen, 2) forty, 3) ninety-nine, 4) one thousand two hundred (ou twelve hundred), 5) third place."]),
  ],
  "frases-em-ingles-com-traducao": [
    s("Frases para emergências e imprevistos", ["Vale a pena saber estas de cor antes de viajar:"], ["I need help. — Preciso de ajuda.", "Call an ambulance, please. — Chame uma ambulância, por favor.", "I lost my passport. — Perdi meu passaporte.", "I don’t feel well. — Não estou me sentindo bem.", "Is there a pharmacy near here? — Tem uma farmácia aqui perto?"]),
    s("Frases para mensagens e redes sociais", ["Expressões curtas que aparecem o tempo todo em conversas por mensagem:"], ["On my way! — Estou a caminho!", "Running late, sorry! — Estou atrasado, desculpa!", "Let me know. — Me avisa.", "Talk to you later. (TTYL) — Falo com você mais tarde.", "Congrats! — Parabéns! (por uma conquista; aniversário é Happy birthday)"]),
    s("Erros comuns de tradução literal", ["Estas traduções ao pé da letra soam estranhas para um nativo:"], ["I have 25 years. ✗ → I’m 25 years old. ✓ — Tenho 25 anos.", "I am agree. ✗ → I agree. ✓ — Concordo.", "Make a question. ✗ → Ask a question. ✓ — Fazer uma pergunta.", "It depends of you. ✗ → It depends on you. ✓ — Depende de você.", "I’m here since Monday. ✗ → I’ve been here since Monday. ✓ — Estou aqui desde segunda."]),
  ],
  "cores-em-ingles": [
    s("Expressões com cores", ["As cores aparecem em várias expressões que não fazem sentido se traduzidas ao pé da letra:"], ["feeling blue — triste, pra baixo", "green with envy — morrendo de inveja", "out of the blue — do nada, de repente", "a white lie — uma mentirinha inofensiva", "in the red / in the black — no vermelho (devendo) / no azul (com saldo)"]),
    s("A ordem dos adjetivos", ["Quando a cor vem com outros adjetivos, ela fica perto do substantivo, depois de opinião, tamanho e idade:"], ["a beautiful big red car — um lindo carro vermelho grande", "an old blue jacket — uma jaqueta azul velha", "a small black dog — um cachorrinho preto", "long brown hair — cabelo castanho comprido"]),
    s("Exercício rápido (respostas no final)", ["Traduza: 1) olhos verdes 2) uma camisa azul-escura 3) Ela está triste hoje (use uma cor). 4) Ele apareceu do nada.", "Respostas: 1) green eyes, 2) a dark blue shirt, 3) She’s feeling blue today., 4) He showed up out of the blue."]),
  ],
  "alfabeto-em-ingles": [
    s("Alfabeto fonético da aviação e do telefone", ["Para soletrar sem erro por telefone, em aeroportos e em reservas, profissionais usam o alfabeto NATO. Você não precisa decorar todo, mas ele ajuda muito:"], ["A — Alpha, B — Bravo, C — Charlie, D — Delta, E — Echo", "F — Foxtrot, G — Golf, H — Hotel, I — India, J — Juliett", "K — Kilo, L — Lima, M — Mike, N — November, O — Oscar", "P — Papa, Q — Quebec, R — Romeo, S — Sierra, T — Tango", "U — Uniform, V — Victor, W — Whiskey, X — X-ray, Y — Yankee, Z — Zulu"]),
    s("Como ditar um e-mail ou um endereço", ["Símbolos também têm nome em inglês:"], ["@ — at", ". — dot (em e-mails e sites)", "_ — underscore", "- — hyphen ou dash", "maria.silva@email.com — maria dot silva at email dot com"]),
    s("Exercício rápido (respostas no final)", ["Como se fala? 1) a letra E 2) a letra I 3) a letra G 4) a letra J 5) a letra Z (em inglês americano).", "Respostas: 1) /i:/ (som de i), 2) /ai/ (som de ai), 3) /dʒi:/ (dji), 4) /dʒei/ (djei), 5) /zi:/ (zi; no Reino Unido, zed). Trocar E e I e G e J é o erro mais comum de brasileiros ao soletrar."]),
  ],
};
