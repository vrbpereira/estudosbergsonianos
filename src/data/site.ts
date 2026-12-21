// Todo o conteúdo editável do site fica aqui: nomes, textos, contatos, agenda.

export const group = {
  acronym: "GIEB",
  name: "Grupo Interdisciplinar de Estudos Bergsonianos",
  tagline: "Grupo de pesquisa em filosofia",
  intro:
    "Somos um grupo de pesquisa recém-formado, dedicado à leitura e à discussão da obra de Henri Bergson e de seus desdobramentos contemporâneos. Reunimos pesquisadoras e pesquisadores de diferentes áreas em torno de questões como a duração, a memória, a vida e a criação. Nossas linhas de pesquisa investigam as intersecções do pensamento bergsoniano com a ciência, a neurociência, a educação e a estética, além de seus desdobramentos na filosofia contemporânea.",
  location: "Departamento e universidade (a informar)",
  since: "2026",
};

export type Person = {
  name: string;
  role: string;
  bio: string;
  line: string;
  email: string;
  lattes?: string;
};

export const coordinators: Person[] = [
  {
    name: "Profa. Helena Marcondes",
    role: "Coordenadora",
    bio: "Pesquisa a noção de duração e a crítica bergsoniana ao tempo espacializado, com interesse nas relações entre filosofia e psicologia.",
    line: "Filosofia contemporânea",
    email: "coordenacao1@exemplo.edu.br",
  },
  {
    name: "Prof. Rafael Antunes",
    role: "Coordenador",
    bio: "Estuda a teoria da memória e da percepção em Matéria e Memória e seu diálogo com as ciências cognitivas contemporâneas.",
    line: "Intersecção com neurociência",
    email: "coordenacao2@exemplo.edu.br",
  },
];

export const members: Person[] = [
  {
    name: "Clara Meirelles",
    role: "Doutorado",
    bio: "Investiga a ideia de impulso vital e a filosofia da biologia em A Evolução Criadora.",
    line: "Intersecção com ciência",
    email: "membro1@exemplo.edu.br",
  },
  {
    name: "Tomás Figueira",
    role: "Mestrado",
    bio: "Estuda a intuição como método filosófico e os limites da linguagem conceitual.",
    line: "Filosofia contemporânea",
    email: "membro2@exemplo.edu.br",
  },
  {
    name: "Lívia Sarmento",
    role: "Mestrado",
    bio: "Pesquisa a recepção de Bergson no cinema e na literatura do século XX.",
    line: "Intersecção com estética",
    email: "membro3@exemplo.edu.br",
  },
  {
    name: "Caio Bittencourt",
    role: "Iniciação Científica",
    bio: "Estuda o esforço intelectual e a atenção como chaves para pensar a aprendizagem.",
    line: "Intersecção com educação",
    email: "membro4@exemplo.edu.br",
  },
];

export type ResearchLineIcon = "science" | "neuro" | "education" | "aesthetics" | "contemporary";

export type ResearchLine = {
  icon: ResearchLineIcon;
  title: string;
  summary: string;
  description: string;
  topics: string[];
  works: string[];
};

export const researchLines: ResearchLine[] = [
  {
    icon: "science",
    title: "Intersecção com ciência",
    summary: "O diálogo de Bergson com a física, a biologia e a filosofia das ciências.",
    description:
      "Estudamos como Bergson pensa com as ciências de seu tempo e o que essa conversa ainda oferece hoje: a filosofia da vida e a evolução, a crítica ao mecanicismo e ao finalismo e o debate sobre o tempo com a física da relatividade.",
    topics: ["Tempo da física e duração", "Vida, evolução e impulso vital", "Mecanicismo e finalismo"],
    works: ["A Evolução Criadora (1907)", "Duração e Simultaneidade (1922)"],
  },
  {
    icon: "neuro",
    title: "Intersecção com neurociência",
    summary: "Memória, percepção e a relação entre cérebro e consciência.",
    description:
      "Lemos a teoria bergsoniana da memória e da percepção em conversa com as neurociências e as ciências cognitivas, discutindo o papel do cérebro na ação, as formas da memória e os limites da localização das lembranças.",
    topics: ["Memória-hábito e lembrança pura", "Cérebro, ação e percepção", "Atenção e reconhecimento"],
    works: ["Matéria e Memória (1896)", "A Energia Espiritual (1919)"],
  },
  {
    icon: "education",
    title: "Intersecção com educação",
    summary: "Tempo de aprender, atenção e criação na formação.",
    description:
      "Investigamos o que as noções de duração, esforço intelectual e intuição permitem pensar sobre o ensino e a aprendizagem, e revisitamos os textos em que Bergson, ele próprio professor, reflete sobre a educação.",
    topics: ["Duração e ritmos de aprendizagem", "Esforço intelectual e atenção", "Criação e formação"],
    works: ["O bom senso e os estudos clássicos (1895)", "O esforço intelectual, em A Energia Espiritual (1919)"],
  },
  {
    icon: "aesthetics",
    title: "Intersecção com estética",
    summary: "Arte, percepção e o cômico; Bergson na literatura e no cinema.",
    description:
      "Exploramos a reflexão de Bergson sobre o riso e sobre a arte como ampliação da percepção, e acompanhamos sua presença na literatura, nas artes visuais e no pensamento sobre o cinema.",
    topics: ["O cômico e o riso", "Arte e percepção da mudança", "Bergson, literatura e cinema"],
    works: ["O Riso (1900)", "A percepção da mudança, em O Pensamento e o Movente (1934)"],
  },
  {
    icon: "contemporary",
    title: "Filosofia contemporânea",
    summary: "A recepção e os desdobramentos do bergsonismo nos séculos XX e XXI.",
    description:
      "Acompanhamos as leituras que renovaram o pensamento de Bergson e os debates atuais que ele alimenta, da fenomenologia às filosofias da diferença, passando pelas discussões recentes sobre tempo, vida e técnica.",
    topics: ["Bergson e a fenomenologia", "A leitura de Deleuze", "Bergsonismos de hoje"],
    works: ["O Pensamento e o Movente (1934)", "Gilles Deleuze, Bergsonismo (1966)"],
  },
];

export const meeting = {
  title: "Encontro de Leitura do GIEB",
  description:
    "Encontro quinzenal para leitura comentada de textos de Bergson, apresentação de pesquisas em andamento e planejamento das atividades do grupo.",
  day: "Quinta-feira",
  time: "18:00",
  frequency: "Quinzenal",
  format: "Presencial, com transmissão online",
};

export const readings = [
  {
    status: "Em leitura",
    title: "Ensaio sobre os dados imediatos da consciência",
    year: "1889",
    note: "Capítulos sobre a intensidade dos estados psicológicos e a ideia de duração.",
  },
  {
    status: "A seguir",
    title: "Matéria e Memória",
    year: "1896",
    note: "A seleção das imagens, as duas formas da memória e o cone da memória.",
  },
  {
    status: "Previsto",
    title: "A Evolução Criadora",
    year: "1907",
    note: "A evolução da vida, o impulso vital e a crítica ao mecanismo cinematográfico do pensamento.",
  },
];

export const outreach = [
  {
    icon: "talks" as const,
    title: "Ciclo de conferências abertas",
    text: "Convidamos pesquisadoras e pesquisadores de diferentes áreas para conferências públicas sobre temas bergsonianos.",
  },
  {
    icon: "reading" as const,
    title: "Leituras abertas à comunidade",
    text: "Sessões de leitura introdutória de Bergson, sem pré-requisitos, para estudantes e público interessado.",
  },
  {
    icon: "schools" as const,
    title: "Filosofia nas escolas",
    text: "Oficinas sobre tempo, memória e criação para estudantes do ensino médio, em parceria com professores.",
  },
];

export const startingPoints = [
  {
    title: "O Riso",
    year: "1900",
    text: "Um ensaio curto e acessível sobre o cômico: boa porta de entrada para o estilo de Bergson.",
  },
  {
    title: "Introdução à Metafísica",
    year: "1903",
    text: "Texto breve em que Bergson apresenta a intuição como método da filosofia.",
  },
  {
    title: "Ensaio sobre os dados imediatos da consciência",
    year: "1889",
    text: "A primeira grande obra, onde aparece a noção de duração e a discussão sobre a liberdade.",
  },
  {
    title: "Matéria e Memória",
    year: "1896",
    text: "O estudo da relação entre corpo e espírito a partir do problema da memória.",
  },
];

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/pesquisadores", label: "Pesquisadores" },
  { to: "/reunioes", label: "Reuniões" },
  { to: "/linhas-de-pesquisa", label: "Linhas de Pesquisa" },
  { to: "/alem-da-pesquisa", label: "Além da Pesquisa" },
] as const;
