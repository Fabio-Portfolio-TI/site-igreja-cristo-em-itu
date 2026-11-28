/**
 * =====================================================================
 *  CONTEÚDO DO SITE — é aqui que você troca os textos e as fotos.
 *  Tudo o que está marcado com "EXEMPLO" é provisório e foi inventado
 *  para o site poder ser visto. Substitua pelos dados reais.
 *  Depois de salvar, o site se atualiza sozinho na tela de visualização.
 * =====================================================================
 */

export const igreja = {
  nome: "Igreja de Cristo em Itu",
  slogan: "Uma igreja acolhedora",
  resumo:
    "Somos uma família cristã semeando o amor de Deus em Itu, região e no mundo.",
  endereco: {
    rua: "Avenida Wolko Orni Yedlin, s/n",
    bairro: "Jardim Paraíso II",
    cidade: "Itu",
    estado: "SP",
    cep: "13304-360",
  },
  // Telefone fixo que consta na página do Facebook da igreja
  telefone: "(11) 4024-0730",
  // EXEMPLO — troque pelo número de celular real ou deixe vazio ("") para esconder o botão
  whatsapp: "5511999999999",
  email: "igrejadeitu@gmail.com",
  instagram: "https://instagram.com/cristoemitu",
  facebook: "https://www.facebook.com/cristoemitu",
  youtube: "https://www.youtube.com/@MULTIPLICA.EEC",
  youtubeNome: "MULTIPLICA.EEC",
  cnpj: "58.974.601/0001-85",
  mapa: {
    embed:
      "https://www.google.com/maps?q=Igreja%20de%20Cristo%20em%20Itu%2C%20Avenida%20Wolko%20Orni%20Yedlin%2C%20Itu%20-%20SP&output=embed",
    google:
      "https://www.google.com/maps/search/?api=1&query=Igreja+de+Cristo+em+Itu+Avenida+Wolko+Orni+Yedlin",
    waze: "https://waze.com/ul?q=Igreja%20de%20Cristo%20em%20Itu%20Avenida%20Wolko%20Orni%20Yedlin",
  },
};

/**
 * Formulários: crie uma conta gratuita em formspree.io e cole o endereço
 * do seu formulário abaixo, no lugar de "SEU-CODIGO".
 * Enquanto não for trocado, o site avisa a pessoa para usar e-mail/telefone.
 */
export const formularios = {
  mensagem: "https://formspree.io/f/SEU-CODIGO",
  oracao: "https://formspree.io/f/SEU-CODIGO",
  visita: "https://formspree.io/f/SEU-CODIGO",
};

export const hero = {
  titulo: "Uma igreja acolhedora",
  subtitulo: "Um lugar para pertencer, crescer na fé e servir a cidade de Itu.",
  versiculo:
    "“Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.”",
  versiculoRef: "Mateus 11:28",
  imagem: "/images/hero.jpg",
};

// EXEMPLO — horários provisórios (o único confirmado é o culto de domingo às 10h)
export const cultos = [
  {
    dia: "Domingo",
    horario: "10h",
    titulo: "Culto da Família",
    descricao:
      "Nosso principal encontro da semana. Louvor, oração e uma mensagem da Palavra para todas as idades. Os portões abrem às 9h15.",
    destaque: true,
    duracao: "Cerca de 1h30",
    publico: "Todas as idades",
  },
  {
    dia: "Quarta-feira",
    horario: "19h30",
    titulo: "Culto de Oração e Estudo Bíblico",
    descricao:
      "Um encontro mais intimista, para orar juntos e estudar a Bíblia com calma.",
    destaque: false,
    duracao: "Cerca de 1h",
    publico: "Jovens e adultos",
  },
  {
    dia: "Sábado",
    horario: "19h",
    titulo: "Encontro de Jovens",
    descricao:
      "Acontece quinzenalmente, com louvor, conversa aberta e café. Confira as datas no Instagram.",
    destaque: false,
    duracao: "Cerca de 1h30",
    publico: "Adolescentes e jovens",
  },
];

// EXEMPLO — valores escritos como exemplo, ajuste como a igreja entende
export const valores = [
  {
    titulo: "Acolhimento",
    texto:
      "Ninguém precisa estar pronto para entrar. Chegue como está: há lugar para você aqui.",
  },
  {
    titulo: "Palavra",
    texto:
      "A Bíblia é a base do que ensinamos, explicada de forma simples e aplicável à vida.",
  },
  {
    titulo: "Comunhão",
    texto:
      "Caminhamos juntos em pequenos grupos, na oração e no cuidado de uns com os outros.",
  },
  {
    titulo: "Serviço",
    texto:
      "Servimos a cidade de Itu com ações sociais, doações e apoio a famílias.",
  },
];

// EXEMPLO — pilares doutrinários resumidos; ajuste com a liderança
export const pilares = [
  {
    icone: "livro",
    titulo: "A Bíblia como regra de fé",
    texto:
      "Pautados no Novo Testamento, buscamos a simplicidade do Evangelho e o ensino fiel das Escrituras, sem invenções e sem tradições que pesem sobre as pessoas.",
  },
  {
    icone: "cruz",
    titulo: "Cristo no centro",
    texto:
      "Tudo o que fazemos aponta para Jesus: sua vida, morte e ressurreição. É a boa notícia que nos reúne e que queremos compartilhar em Itu.",
  },
  {
    icone: "pessoas",
    titulo: "Comunhão e cuidado",
    texto:
      "A igreja é um corpo, não um público. Por isso valorizamos os pequenos grupos, a oração uns pelos outros e o cuidado com quem chega.",
  },
];

// EXEMPLO — descrição de como é o culto, escrita para orientar visitantes
export const experiencia = [
  {
    titulo: "Ambiente familiar, sem pressão",
    texto:
      "Ninguém é colocado em evidência. Não há cobrança pública, não pedimos seus dados e você pode sentar onde preferir.",
  },
  {
    titulo: "Centralidade na Bíblia",
    texto:
      "A mensagem é expositiva: lemos um trecho da Escritura e caminhamos por ele com calma, de um jeito que dá para aplicar na segunda-feira.",
  },
  {
    titulo: "Louvor e oração coletiva",
    texto:
      "Cantamos juntos, com letras simples, e há um momento de oração pelas famílias, pela cidade e por quem está sofrendo.",
  },
  {
    titulo: "Acolhimento a novos moradores",
    texto:
      "Muita gente chegou a Itu há pouco tempo. Depois do culto ficamos conversando — é ali que as amizades começam.",
  },
];

// EXEMPLO — orientações para a primeira visita
export const primeiraVisita = [
  {
    titulo: "Ambiente familiar e sem pressão",
    texto:
      "Não pedimos para visitantes ficarem em pé sozinhos nem fazemos apresentações públicas. Sinta-se livre para sentar onde preferir e adorar em paz.",
    detalhe: "Liberdade e respeito",
  },
  {
    titulo: "Crianças e família",
    texto:
      "Crianças são muito bem-vindas e fazem parte da reunião. Durante a mensagem há atividades próprias, com uma equipe preparada.",
    detalhe: "Gerações unidas",
  },
  {
    titulo: "Como se vestir",
    texto:
      "Traje casual ou informal: venha confortável. Não há exigência de roupa social. O foco é a sinceridade do coração e a Palavra.",
    detalhe: "Simplicidade",
  },
  {
    titulo: "Equipe de recepção",
    texto:
      "Na entrada há alguém para dar boas-vindas, mostrar as instalações, indicar os assentos e responder a qualquer pergunta.",
    detalhe: "Cuidado dedicado",
  },
];

// EXEMPLO — informações de acesso e arredores
export const acesso = [
  {
    icone: "estacionamento",
    titulo: "Estacionamento e parada",
    texto:
      "Há facilidade para estacionar nas imediações e ao longo da avenida, com espaço seguro para embarque e desembarque em manhãs de domingo.",
  },
  {
    icone: "estrada",
    titulo: "Cidades vizinhas e rodovias",
    texto:
      "Acesso rápido a Salto, Sorocaba e Porto Feliz pelas rodovias SP-075 (Santos Dumont) e Marechal Rondon (SP-300).",
  },
  {
    icone: "onibus",
    titulo: "Transporte público",
    texto:
      "Linhas municipais de ônibus com paradas próximas, na própria avenida e nos corredores do entorno.",
  },
  {
    icone: "acessibilidade",
    titulo: "Acessibilidade",
    texto:
      "Entrada em nível, sem degraus, corredores amplos, banheiro adaptado e assentos reservados no salão para cadeirantes.",
  },
  {
    icone: "horario",
    titulo: "Horário de acolhimento",
    texto:
      "Os portões abrem às 9h15, quarenta e cinco minutos antes do culto, com a equipe de recepção a postos.",
  },
];

// EXEMPLO — história provisória, substitua pelos fatos reais
export const historia = [
  "A Igreja de Cristo em Itu nasceu do desejo de um pequeno grupo de famílias de viver a fé de forma simples, bíblica e próxima das pessoas. Os primeiros encontros aconteceram em salas de casa, com oração e estudo da Palavra.",
  "Com o tempo, o grupo cresceu e a igreja passou a se reunir em um espaço próprio no Jardim Paraíso II, onde está até hoje. O prédio foi construído aos poucos, com o trabalho e a contribuição dos próprios membros.",
  "Hoje somos uma comunidade de diferentes idades e histórias, que se reúne aos domingos e ao longo da semana, mantendo o mesmo propósito do início: amar a Deus, cuidar das pessoas e servir a cidade.",
];

// EXEMPLO — missão e visão escritas como exemplo
export const missao =
  "Levar pessoas a conhecer Jesus Cristo, crescer em comunhão e servir a cidade de Itu com amor prático.";
export const visao =
  "Ser uma igreja onde cada pessoa encontre uma família espiritual e descubra o propósito para o qual foi criada.";

// EXEMPLO — nomes e funções provisórios
export const lideranca = [
  {
    nome: "Marcos Andrade",
    funcao: "Pastor",
    bio: "Responsável pelo ensino e pelo cuidado pastoral da igreja.",
  },
  {
    nome: "Ana Paula Ribeiro",
    funcao: "Liderança de Mulheres",
    bio: "Coordena os encontros de mulheres e o cuidado com as famílias.",
  },
  {
    nome: "Daniel Souza",
    funcao: "Ministério de Louvor",
    bio: "Conduz a equipe de música e a organização dos cultos.",
  },
  {
    nome: "Cláudia Menezes",
    funcao: "Ação Social",
    bio: "Organiza as ações sociais e o apoio a famílias da região.",
  },
  {
    nome: "Rafael Lima",
    funcao: "Ministério Infantil",
    bio: "Cuida das crianças com atividades e ensino bíblico durante os cultos.",
  },
  {
    nome: "Juliana Prado",
    funcao: "Recepção e Boas-vindas",
    bio: "Recebe cada visitante e ajuda quem chega pela primeira vez.",
  },
];

// EXEMPLO — frentes de serviço da igreja, com fotos ilustrativas
export const ministerios = [
  {
    titulo: "Acolhimento e recepção",
    texto:
      "Quem chega pela primeira vez é recebido pelo nome, com café e alguém para mostrar onde ficam as salas.",
    imagem: "/images/comunidade.jpg",
    alt: "Pessoas conversando e tomando café após o culto",
  },
  {
    titulo: "Ministério infantil",
    texto:
      "Durante o culto, as crianças têm atividades, histórias bíblicas e trabalhos manuais com uma equipe preparada.",
    imagem: "/images/infantil.jpg",
    alt: "Crianças fazendo atividades com voluntários da igreja",
  },
  {
    titulo: "Ação social",
    texto:
      "Cestas básicas, doações de roupas e visitas a famílias da região — servindo a cidade sem fazer barulho.",
    imagem: "/images/acao-social.jpg",
    alt: "Voluntários organizando cestas básicas para doação",
  },
  {
    titulo: "Louvor e estudo bíblico",
    texto:
      "Equipe de música e pequenos grupos que se encontram durante a semana para orar e estudar a Palavra.",
    imagem: "/images/estudo.jpg",
    alt: "Pequeno grupo estudando a Bíblia ao redor de uma mesa",
  },
];

// EXEMPLO — mensagens provisórias; troque por pregações reais ou pelo link do canal
export const mensagens = [
  {
    titulo: "Um lugar à mesa",
    data: "2026-11-22",
    preletor: "Marcos Andrade",
    texto:
      "Sobre o convite de Jesus para quem se sente de fora — e o que isso muda na forma como recebemos as pessoas.",
    link: "https://www.youtube.com/@MULTIPLICA.EEC",
    tema: "Comunhão",
  },
  {
    titulo: "Fé que se vê na rotina",
    data: "2026-11-15",
    preletor: "Marcos Andrade",
    texto:
      "Como a fé deixa de ser só discurso e passa a aparecer nas pequenas decisões de segunda a segunda.",
    link: "https://www.youtube.com/@MULTIPLICA.EEC",
    tema: "Vida cristã",
  },
  {
    titulo: "Oração que muda o coração",
    data: "2026-11-08",
    preletor: "Ana Paula Ribeiro",
    texto:
      "Uma conversa sobre orar quando as palavras faltam e sobre esperar com paciência.",
    link: "https://www.youtube.com/@MULTIPLICA.EEC",
    tema: "Oração",
  },
  {
    titulo: "Servir sem fazer barulho",
    data: "2026-11-01",
    preletor: "Cláudia Menezes",
    texto:
      "O trabalho social da igreja, as famílias atendidas e por que servimos sem aparecer.",
    link: "https://www.youtube.com/@MULTIPLICA.EEC",
    tema: "Serviço",
  },
];

// EXEMPLO — séries de estudo exibidas na página de mensagens
export const series = [
  {
    titulo: "Exposições bíblicas dominicais",
    texto:
      "Caminhamos por um livro da Bíblia, capítulo a capítulo, nas manhãs de domingo.",
    imagem: "/images/louvor.jpg",
    alt: "Momento de louvor durante o culto",
  },
  {
    titulo: "Estudos nos evangelhos e epístolas",
    texto:
      "Encontros de quarta para olhar o texto com calma, fazer perguntas e aplicar à vida.",
    imagem: "/images/estudo.jpg",
    alt: "Grupo de estudo bíblico ao redor de uma mesa",
  },
  {
    titulo: "Vida cristã e família",
    texto:
      "Conversas sobre casamento, criação de filhos, trabalho e fé no dia a dia.",
    imagem: "/images/comunidade.jpg",
    alt: "Famílias conversando após o culto",
  },
];

// EXEMPLO — como acompanhar as mensagens online
export const passosOnline = [
  {
    numero: "1",
    titulo: "Abra o canal",
    texto:
      "Acesse MULTIPLICA.EEC no YouTube ou toque no botão abaixo. Não é preciso conta para assistir.",
  },
  {
    numero: "2",
    titulo: "Escolha o horário",
    texto:
      "As transmissões acontecem no horário do culto e ficam gravadas para assistir depois.",
  },
  {
    numero: "3",
    titulo: "Participe de onde estiver",
    texto:
      "Comente, peça oração pelo formulário do site ou combine com alguém de vir junto no domingo.",
  },
];

// EXEMPLO — fotos da galeria (imagens ilustrativas até chegarem as reais)
export const galeria = [
  {
    imagem: "/images/congregacao.jpg",
    alt: "Congregação reunida no salão da igreja",
    legenda: "Culto de domingo",
  },
  {
    imagem: "/images/louvor.jpg",
    alt: "Equipe de louvor durante o culto",
    legenda: "Louvor",
  },
  {
    imagem: "/images/infantil.jpg",
    alt: "Crianças em atividade do ministério infantil",
    legenda: "Ministério infantil",
  },
  {
    imagem: "/images/acao-social.jpg",
    alt: "Voluntários separando doações",
    legenda: "Ação social",
  },
];

// EXEMPLO — perguntas frequentes escritas como exemplo
export const duvidas = [
  {
    pergunta: "Preciso pagar entrada ou alguma taxa?",
    resposta:
      "Não. A participação no culto é livre e gratuita. Não há cobrança de entrada nem contribuição obrigatória.",
  },
  {
    pergunta: "Como devo me vestir?",
    resposta:
      "Venha como se sentir bem. Tem gente de camiseta e gente de camisa social — ninguém vai se sentir fora do lugar.",
  },
  {
    pergunta: "Tem lugar para as crianças?",
    resposta:
      "Sim. Durante o culto as crianças têm atividades próprias com uma equipe preparada, e as famílias também podem ficar juntas.",
  },
  {
    pergunta: "Preciso avisar que vou?",
    resposta:
      "Não é necessário. Se quiser, você pode preencher o aviso de visita em Visite-nos e a recepção fica sabendo que você vem.",
  },
  {
    pergunta: "Sou novo na cidade. Como me integro?",
    resposta:
      "Seja bem-vindo! Depois do culto ficamos conversando e podemos apresentar os pequenos grupos mais próximos do seu bairro.",
  },
  {
    pergunta: "E se eu não puder ir ao culto?",
    resposta:
      "As mensagens ficam disponíveis na página Mensagens e no canal MULTIPLICA.EEC, no YouTube. Você também pode pedir oração pelo site.",
  },
  {
    pergunta: "O prédio tem acessibilidade?",
    resposta:
      "Sim: entrada em nível, estacionamento, banheiro adaptado e assentos reservados para cadeirantes.",
  },
  {
    pergunta: "A igreja tem WhatsApp?",
    resposta:
      "O contato oficial é o telefone fixo (11) 4024-0730 e o e-mail igrejadeitu@gmail.com. As novidades saem no Instagram @cristoemitu.",
  },
];

// EXEMPLO — horários de atendimento da secretaria
export const atendimento = [
  { dia: "Terça a sexta", horario: "9h às 17h" },
  { dia: "Sábado", horario: "9h às 12h" },
  { dia: "Domingo", horario: "A partir das 9h15, no templo" },
];

export const navegacao = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Cultos", href: "/cultos" },
  { rotulo: "Mensagens", href: "/mensagens" },
  { rotulo: "Visite-nos", href: "/visite" },
  { rotulo: "Contato", href: "/contato" },
];
