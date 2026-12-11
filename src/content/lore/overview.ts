export const LORE_OVERVIEW = {
  hero: {
    label: "Lore officiel",
    place: "Los Santos",
    year: "2026.",
    statement: "La ville change.",
    summary:
      "Un nouveau gouverneur. Un nouvel ordre. Une population qui découvre progressivement le prix de la stabilité.",
  },
  quickRead: [
    {
      index: "01",
      label: "2026",
      text: "Darwin Fitcher remporte les élections et devient gouverneur.",
    },
    {
      index: "02",
      label: "Une promesse",
      text: "Ordre. Sécurité. Stabilité.",
    },
    {
      index: "03",
      label: "Une transformation",
      text: "Le gouvernement renforce progressivement son influence sur les institutions, la sécurité et la ville.",
    },
    {
      index: "04",
      label: "Vous arrivez ici",
      text: "L'histoire n'est pas terminée. Les joueurs arrivent au milieu de cette évolution.",
    },
  ],
  before: {
    paragraphs: [
      "Avant l'élection, Los Santos connaît les lenteurs et les fragilités d'une administration que beaucoup jugent incapable de répondre assez vite aux problèmes de la ville.",
      "Issu de cette administration, Darwin Fitcher construit son image autour de l'efficacité. Calme et accessible, il promet de restaurer la confiance par un État plus présent.",
    ],
    year: "2026",
    event: "Élection.",
  },
  promises: [
    { title: "Ordre", consequence: "Davantage de contrôle" },
    { title: "Sécurité", consequence: "Davantage de surveillance" },
    { title: "Stabilité", consequence: "Davantage de pouvoir gouvernemental" },
  ],
  today: [
    { label: "Gouvernement", text: "Plus présent et plus centralisé qu'auparavant." },
    { label: "Forces de l'ordre", text: "Renforcées dans le cadre de la politique de sécurité." },
    { label: "Économie", text: "Les entreprises sont fortement encouragées à travailler avec l'État." },
    { label: "Médias", text: "La communication gouvernementale occupe une place croissante." },
    { label: "Citoyens", text: "Certains apprécient cette stabilité. D'autres commencent à s'inquiéter." },
    { label: "Monde criminel", text: "La pression exercée par les autorités augmente." },
  ],
  darwin: {
    title: "Darwin Fitcher",
    paragraphs: [
      "Ancien homme de l'administration devenu gouverneur en 2026, Darwin Fitcher place l'ordre, la sécurité et la stabilité au centre de son mandat. Son calme, son sens politique et sa maîtrise des institutions lui donnent d'abord l'image d'un dirigeant efficace et accessible.",
      "Sa vision repose sur une conviction profonde : une ville ne peut fonctionner que si le pouvoir sait anticiper, décider et contrôler. À mesure que ses réformes avancent, les forces de l'ordre se renforcent, les postes importants sont confiés à des personnes loyales et la communication gouvernementale prend davantage de place.",
      "Pour ses soutiens, il répare une ville trop longtemps désorganisée. Pour ses opposants, il réduit progressivement les contre-pouvoirs. En septembre 2026, son projet n'est ni achevé ni définitivement jugé. Darwin est l'homme au centre d'un système encore en transformation.",
    ],
  },
  symbols: [
    {
      id: "eagle",
      title: "L'aigle",
      text: "Présenté comme un symbole de puissance, de protection et de stabilité.",
    },
    {
      id: "ceremonies",
      title: "Les cérémonies",
      text: "Le pouvoir se met en scène et rend l'action de l'État visible dans la ville.",
    },
    {
      id: "medal",
      title: "La médaille du gouverneur",
      text: "Elle distingue les personnes ayant participé activement au développement de la ville.",
    },
    {
      id: "exception",
      title: "L'état de stabilité exceptionnelle",
      text: "Un mécanisme temporaire qui permet des décisions exigeant normalement plus de validations.",
    },
  ],
  opinions: {
    support: "La ville devient plus sûre, plus organisée et plus efficace.",
    concern: "Le gouvernement devient trop puissant et certaines libertés disparaissent progressivement.",
  },
  player: {
    date: "Septembre 2026",
    title: "L'histoire n'est pas écrite.",
    text: "WESTLINE débute en septembre 2026. Le futur de la ville dépendra aussi des événements vécus par les joueurs.",
    question: "Quelle place prendrez-vous ?",
  },
} as const;

export const LORE_NAVIGATION = [
  { id: "contexte", index: "01", label: "Contexte" },
  { id: "tournant", index: "02", label: "2026" },
  { id: "aujourdhui", index: "03", label: "Aujourd'hui" },
  { id: "fitcher", index: "04", label: "Fitcher" },
  { id: "votre-histoire", index: "05", label: "Votre histoire" },
] as const;
