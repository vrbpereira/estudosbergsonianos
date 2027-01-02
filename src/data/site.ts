// Todo o conteúdo editável do site fica aqui: nomes, textos, contatos, agenda.

export const group = {
  acronym: "GIEB",
  name: "Grupo Interdisciplinar de Estudos Bergsonianos",
  tagline: "Grupo de pesquisa em filosofia",
  intro:
    "Somos um grupo de pesquisa recém-formado, dedicado à leitura e à discussão da obra de Henri Bergson e de seus desdobramentos contemporâneos. Reunimos pesquisadoras e pesquisadores de diferentes áreas em torno de questões como a duração, a memória, a vida e a criação. Nossas linhas de pesquisa investigam as intersecções do pensamento bergsoniano com a ciência, a neurociência, a educação e a estética, além de seus desdobramentos na filosofia contemporânea.",
  location: "Universidade Federal do ABC, São Bernardo do Campo",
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
    role: "Coordenação",
    bio: "Possui graduação (2000), mestrado (2004) e doutorado (2011) em Filosofia pela Universidade de São Paulo (USP-SP). É professora de Estética no curso de Filosofia da UFABC. Desenvolve pesquisa nas áreas de Estética e Filosofia Contemporânea.",
    line: "Estética e Filosofia Contemporânea",
    email: "marine.pereira@ufabc.edu.br",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/8664435827314548",
  },
];

const memberDescription = "Adicionar descrição, o que pesquisa, linhas de interesse";

export const members: Person[] = [
  { name: "Aylla Johann Dias Freitas", role: "Graduação em Neurociência", bio: memberDescription },
  {
    name: "Henrique Germano Assato",
    role: "Graduação em Filosofia",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/5673587530156070",
  },
  {
    name: "Isabela Pereira Rodrigues",
    role: "Graduação em Ciência da Computação e Filosofia",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/2464514557620782",
  },
  {
    name: "Júlia Andreeta Aguirre",
    role: "Mestrado em Filosofia",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/0899217123275055",
  },
  {
    name: "Mariana Sevikel Benesta",
    role: "Graduação em Planejamento Territorial",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7472054055090112",
  },
  {
    name: "Matheus Camilo Martins",
    role: "Graduação em Planejamento Territorial",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/6917793510449294",
  },
  {
    name: "Matheus de Almeida Magalhães",
    role: "Mestrado em Filosofia",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/7899198668343548",
  },
  {
    name: "Thiago Santos de Araujo",
    role: "Graduação em Filosofia",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/0068373462726097",
  },
  {
    name: "Victória Rodrigues de Brito Pereira",
    role: "Graduação em Neurociência e Filosofia",
    bio: memberDescription,
    email: "victoria.brito@aluno.ufabc.edu.br",
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/5776484275573680",
  },
  {
    name: "Vitória Carvalho Pontes",
    role: "Graduação em Relações Internacionais",
    bio: memberDescription,
    lattes: "https://busca-cv-lattes.cnpq.br/curriculo/4230382575434433",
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
    icon: "contemporary",
    title: "Filosofia contemporânea",
    summary: "A definir",
    description: "A definir",
    topics: ["Bergson e a fenomenologia", "A leitura de Deleuze", "Bergsonismos de hoje"],
    works: ["O Pensamento e o Movente (1934)", "Gilles Deleuze, Bergsonismo (1966)"],
  },
  {
    icon: "science",
    title: "Intersecção com Ciência",
    summary: "A definir",
    description: "A definir",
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
    title: "Intersecção com Neurociência",
    summary: "A definir",
    description: "A definir",
    topics: ["Memória-hábito e lembrança pura", "Cérebro, ação e percepção", "Atenção e reconhecimento"],
    works: [
      "Matéria e Memória (1896)",
      "Ensaio sobre os dados imediatos da consciência (1889)",
      "O real e o possível, em O Pensamento e o Movente (1934)",
    ],
  },
  {
    icon: "education",
    title: "Intersecção com Educação",
    summary: "A definir",
    description: "A definir",
    topics: ["Esforço intelectual e atenção", "Criação e formação"],
    works: ["Preencher obras de referência"],
  },
  {
    icon: "aesthetics",
    title: "Intersecção com Estética",
    summary: "A definir",
    description: "A definir",
    topics: ["Preencher temas"],
    works: [
      "O Riso (1900)",
      "A percepção da mudança, em O Pensamento e o Movente (1934)",
      "Ensaio sobre os dados imediatos da consciência (1889)",
      "Outras",
    ],
  },
];

export const meeting = {
  title: "Encontros",
  description:
    "Encontro quinzenal para leitura comentada de textos de Bergson, apresentação de pesquisas em andamento e planejamento das atividades do grupo.",
  day: "Sexta-feira",
  time: "17:00",
  frequency: "Quinzenal",
  format: "A1-L103 (Campus SBC)",
};

export const readings = [
  {
    statusId: "completed",
    status: "Leitura concluída",
    title: "Ensaio sobre os dados imediatos da consciência",
    year: "1889",
    note: "Leitura integral do livro concluída.",
  },
  {
    statusId: "current",
    status: "Em leitura",
    title: "Introdução à Metafísica",
    year: "1903",
    note: "Ensaio em que Bergson apresenta seu método da Intuição.",
  },
  {
    statusId: "planned",
    status: "Previsto",
    title: "A Evolução Criadora",
    year: "1907",
    note: "A evolução da vida, o impulso vital e a crítica ao mecanismo cinematográfico do pensamento.",
  },
];

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/pesquisadores", label: "Pesquisadores" },
  { to: "/reunioes", label: "Reuniões" },
  { to: "/linhas-de-pesquisa", label: "Linhas de Pesquisa" },
] as const;

export const social = { instagram: "@adefinir" };

export const contact = {
  email: "estudosbergsonianos.ufabc@gmail.com",
};

export const ui = {
  "text2": "Conheça as linhas de pesquisa",
  "text3": "Participe das reuniões",
  "text4": "O que estudamos",
  "text5": "Linhas de pesquisa",
  "text10": "obras",
  "text11": "linhas",
  "text12": "Mudar para tema claro",
  "text13": "Mudar para tema escuro",
  "text14": "Desde",
  "text15": "Todos os direitos reservados.",
  "text16": "Pesquisadores",
  "text18": "Coordenação",
  "text20": "Membros Ativos",
  "text21": "Dia",
  "text26": "Encontros",
  "text27": "Reuniões",
  "text28": "Agenda dos encontros do grupo e o percurso de leituras que estamos fazendo juntos.",
  "text29": "Agenda",
  "text30": "Reuniões do Grupo",
  "text31": "Leituras",
  "text32": "Percurso de Leituras",
  "text33": "Temas",
  "text34": "Obras de referência",
  "text35": "Investigação",
  "text36": "Linhas de Pesquisa",
  "text37": "Conheça os eixos que organizam as leituras, os projetos e as discussões do GIEB.",
  "text38": "Eixos de estudo",
  "text39": "Linhas",
  "text46": "Redes & Informações",
  "text47": "Currículo Lattes",
  "text48": "Contato",
  "text49": "Escreva para o grupo",
  "text50": "Para dúvidas sobre as reuniões, as linhas de pesquisa ou a participação no grupo, escreva para o nosso e-mail.",
  "text51": "Enviar e-mail",
  emailPerson: "Enviar e-mail para",
  emailPending: "E-mail não informado para",
  lattesPending: "Currículo Lattes não informado para",
  navigation: "Principal",
  mobileNavigation: "Principal (móvel)",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  notFound: "Página não encontrada",
  notFoundLead: "A página que você procura não existe ou foi movida.",
  home: "Voltar ao início",
  error: "Esta página não carregou",
  errorLead: "Algo deu errado. Tente novamente ou volte ao início.",
  retry: "Tentar de novo",
};
