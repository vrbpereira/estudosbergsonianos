// Todo o conteúdo editável do site fica aqui: nomes, textos, contatos, agenda.

export const group = {
  acronym: "GIEB",
  name: "Grupo Interdisciplinar de Estudos Bergsonianos",
  tagline: "Grupo de pesquisa em filosofia",
  intro:
    "Somos um grupo de pesquisa recém-formado, dedicado à leitura e à discussão da obra de Henri Bergson e de seus desdobramentos contemporâneos. Reunimos pesquisadoras e pesquisadores de diferentes áreas em torno de questões como a duração, a memória, a vida e a criação. Nossas linhas de pesquisa investigam as intersecções do pensamento bergsoniano com a ciência, a neurociência, a educação e a estética, além de seus desdobramentos na filosofia contemporânea.",
  location: "Universidade Federal do ABC, São Bernardo do Campo - SP",
  since: "2025",
};

export type Person = {
  name: string;
  role?: string;
  bio: string;
  line?: string;
  email?: string;
  lattes?: string;
};

export const coordinators: Array<Person & { email: string }> = [
  {
    name: "Profa. Marinê de Souza Pereira",
    role: "Coordenadora",
    bio: "Possui graduação (2000), mestrado (2004) e doutorado (2011) em Filosofia pela Universidade de São Paulo (USP-SP). É professora de Estética no curso de Filosofia da UFABC. Desenvolve pesquisa nas áreas de Estética e Filosofia Contemporânea.",
    line: "Estética e Filosofia Contemporânea",
    email: "marine.pereira@ufabc.edu.br",
  },
];

const memberDescription = "Adicionar descrição, o que pesquisa, linhas de interesse";

export const members: Person[] = [
  { name: "Aylla Johann Dias Freitas", role: "Graduanda em Neurociência", bio: memberDescription },
  { name: "Henrique Germano Assato", role: "Graduando em Filosofia", bio: memberDescription },
  { name: "Isabela Pereira Rodrigues", role: "Graduanda em Ciência da Computação e Filosofia", bio: memberDescription },
  { name: "Júlia Andreeta Aguirre", role: "Mestranda em Filosofia", bio: memberDescription },
  { name: "Mariana Sevikel Benesta", role: "Graduanda em Planejamento Territorial", bio: memberDescription },
  { name: "Matheus Camilo Martins", role: "Graduande em Planejamento Territorial", bio: memberDescription },
  { name: "Matheus de Almeida Magalhães", role: "Mestrando em Filosofia", bio: memberDescription },
  { name: "Thiago Santos de Araujo", role: "Graduando em Filosofia", bio: memberDescription },
  { name: "Victória Rodrigues de Brito Pereira", role: "Graduanda em Neurociência e Filosofia", bio: memberDescription },
  { name: "Vitória Carvalho Pontes", role: "Graduanda em Relações Internacionais", bio: memberDescription },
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
    works: [
      "A Evolução Criadora (1907)",
      "Duração e Simultaneidade (1922)",
      "Ensaio sobre os dados imediatos da consciência (1889)",
      "O real e o possível, em O Pensamento e o Movente (1934)",
    ],
  },
  {
    icon: "neuro",
    title: "Intersecção com neurociência",
    summary: "Memória, percepção e a relação entre cérebro e consciência.",
    description:
      "Lemos a teoria bergsoniana da memória e da percepção em conversa com as neurociências e as ciências cognitivas, discutindo o papel do cérebro na ação, as formas da memória e os limites da localização das lembranças.",
    topics: ["Memória-hábito e lembrança pura", "Cérebro, ação e percepção", "Atenção e reconhecimento"],
    works: [
      "Matéria e Memória (1896)",
      "Ensaio sobre os dados imediatos da consciência (1889)",
      "O real e o possível, em O Pensamento e o Movente (1934)",
    ],
  },
  {
    icon: "education",
    title: "Intersecção com educação",
    summary: "Tempo de aprender, atenção e criação na formação.",
    description:
      "Investigamos o que as noções de duração, esforço intelectual e intuição permitem pensar sobre o ensino e a aprendizagem, e revisitamos os textos em que Bergson, ele próprio professor, reflete sobre a educação.",
    topics: ["Esforço intelectual e atenção", "Criação e formação"],
    works: ["Preencher obras de referência"],
  },
  {
    icon: "aesthetics",
    title: "Intersecção com estética",
    summary: "Arte, percepção e o cômico; Bergson na literatura e no cinema.",
    description:
      "Exploramos a reflexão de Bergson sobre o riso e sobre a arte como ampliação da percepção, e acompanhamos sua presença na literatura, nas artes visuais e no pensamento sobre o cinema.",
    topics: ["O cômico e o riso", "Arte e percepção da mudança", "Bergson, literatura e cinema"],
    works: [
      "O Riso (1900)",
      "A percepção da mudança, em O Pensamento e o Movente (1934)",
      "Ensaio sobre os dados imediatos da consciência (1889)",
    ],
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
  day: "Sexta-feira",
  time: "17:00",
  frequency: "Quinzenal",
  format: "A1-L103 (Campus SBC)",
};

export const readings = [
  {
    status: "Leitura concluída",
    title: "Ensaio sobre os dados imediatos da consciência",
    year: "1889",
    note: "Capítulos sobre a intensidade dos estados psicológicos e a ideia de duração.",
  },
  {
    status: "Em leitura",
    title: "Introdução à Metafísica",
    year: "1903",
    note: "Texto breve em que Bergson apresenta a intuição como método da filosofia.",
  },
  {
    status: "Previsto",
    title: "A Evolução Criadora",
    year: "1907",
    note: "A evolução da vida, o impulso vital e a crítica ao mecanismo cinematográfico do pensamento.",
  },
];

export const extension = {
  title: "Extensão",
  description: "Estamos elaborando as atividades de extensão do grupo. Em breve, divulgaremos mais informações.",
};

export const startingPoints = [
  {
    title: "Ensaio sobre os dados imediatos da consciência",
    year: "1889",
    text: "A primeira grande obra, onde aparece a noção de duração e a discussão sobre a liberdade.",
  },
  {
    title: "Introdução à Metafísica",
    year: "1903",
    text: "Texto breve em que Bergson apresenta a intuição como método da filosofia.",
  },
];

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/pesquisadores", label: "Pesquisadores" },
  { to: "/reunioes", label: "Reuniões" },
  { to: "/linhas-de-pesquisa", label: "Linhas de Pesquisa" },
  { to: "/alem-da-pesquisa", label: "Além da Pesquisa" },
] as const;
