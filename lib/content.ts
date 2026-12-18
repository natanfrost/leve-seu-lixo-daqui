// Todo o conteúdo da página vive aqui. Edite à vontade.

export const SITE = {
  name: "Leve Seu Lixo Daqui",
  tagline:
    "Música, atitude coletiva e parcerias locais para manter as praias de Garopaba limpas.",
  eyebrow: "Movimento cultural & ambiental • Garopaba – SC",
  // TODO: preencher com os contatos reais da campanha
  contactEmail: "contato@exemplo.com.br",
  contactWhatsapp: "5548999999999", // formato: 55 + DDD + número
  instagram: "https://instagram.com/",
};

export const NAV = [
  { href: "#contexto", label: "A campanha" },
  { href: "#trilha", label: "Trilha sonora" },
  { href: "#programacao", label: "Programação" },
  { href: "#camiseta", label: "Camiseta" },
  { href: "#apoie", label: "Apoie" },
];

export const EVENTS = [
  {
    day: "16",
    month: "Jan",
    weekday: "Sábado",
    title: "Show de lançamento + Best Trick de Skate",
    place: "Skate Pub Na Lata · Garopaba",
    description:
      "Show com as bandas Djambi e Happy Family e competição Best Trick de Skate, com apoio da ASKG (Associação de Skate de Garopaba) e premiação oferecida pelos apoiadores. Lançamento oficial da música tema.",
  },
  {
    day: "17",
    month: "Jan",
    weekday: "Domingo",
    title: "Ação de limpeza de praia",
    place: "Praia da Barra · Garopaba",
    description:
      "Mutirão comunitário de limpeza e orientação direta aos banhistas sobre levar o lixo de volta.",
  },
];

export const SHIRT_ROWS = [
  ["Frente", "Frase principal em destaque: “Leve Seu Lixo Daqui”"],
  ["Costas — topo", "Frase: “Ação Local”"],
  ["Costas — centro", "Logos das 2 bandas (Djambi e Happy Family)"],
  ["Costas — base", "Frase: “Pensamento Global”"],
  ["Manga 1", "Espaço exclusivo para a marca do Patrocinador Master"],
  ["Manga 2", "Logo institucional da Prefeitura de Garopaba"],
];

export const TIERS = [
  {
    name: "Patrocinador",
    price: "A partir de R$ 1.000",
    highlight: true,
    perks: [
      "Destaque principal nas peças de divulgação da campanha",
      "Menção oficial no show de lançamento (16/01, Na Lata) e na ação de limpeza (17/01, Praia da Barra)",
      "Possibilidade de cota exclusiva de Patrocinador Master, com a marca na manga da camiseta oficial",
    ],
  },
  {
    name: "Apoiador",
    price: "A partir de R$ 200",
    highlight: false,
    perks: [
      "Marca como empresa apoiadora nos materiais digitais da campanha",
      "Agradecimento público durante o evento e o mutirão ambiental",
      "Associação direta a uma iniciativa local de preservação das praias de Garopaba",
    ],
  },
];

export const INSTITUTIONAL = {
  responsible: "Eng. Ambiental Pedro Isfer",
  crea: "CREA-SC 101268-1",
  city: "Garopaba – SC",
};
