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
    role: "Coordenadora",
    bio: "Possui graduação (2000), mestrado (2004) e doutorado (2011) em Filosofia pela Universidade de São Paulo (USP-SP). É professora de Estética no curso de Filosofia da UFABC. Desenvolve pesquisa nas áreas de Estética e Filosofia Contemporânea.",
    line: "Estética e Filosofia Contemporânea",
    email: "marine.pereira@ufabc.edu.br",
  },
];

const memberDescription = "Adicionar descrição, o que pesquisa, linhas de interesse";

export const members: Person[] = [
  { name: "Aylla Johann Dias Freitas", role: "Graduação em Neurociência", bio: memberDescription },
  { name: "Henrique Germano Assato", role: "Graduação em Filosofia", bio: memberDescription },
  { name: "Isabela Pereira Rodrigues", role: "Graduação em Ciência da Computação e Filosofia", bio: memberDescription },
  { name: "Júlia Andreeta Aguirre", role: "Mestrado em Filosofia", bio: memberDescription },
  { name: "Mariana Sevikel Benesta", role: "Graduação em Planejamento Territorial", bio: memberDescription },
  { name: "Matheus Camilo Martins", role: "Graduação em Planejamento Territorial", bio: memberDescription },
  { name: "Matheus de Almeida Magalhães", role: "Mestrado em Filosofia", bio: memberDescription },
  { name: "Thiago Santos de Araujo", role: "Graduação em Filosofia", bio: memberDescription },
  { name: "Victória Rodrigues de Brito Pereira", role: "Graduação em Neurociência e Filosofia", bio: memberDescription },
  { name: "Vitória Carvalho Pontes", role: "Graduação em Relações Internacionais", bio: memberDescription },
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
    text: "Ensaio em que Bergson apresenta seu método da Intuição.",
  },
];

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/pesquisadores", label: "Pesquisadores" },
  { to: "/reunioes", label: "Reuniões" },
  { to: "/linhas-de-pesquisa", label: "Linhas de Pesquisa" },
  { to: "/alem-da-pesquisa", label: "Além da Pesquisa" },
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
  "text6": "coordenadora",
  "text7": "coordenadores",
  "text8": "membro",
  "text9": "membros",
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
  "text40": "Além da Pesquisa",
  "text41": "Divulgação filosófica, atividades de extensão e portas de entrada para a obra de Bergson.",
  "text42": "Bergson fora da sala",
  "text43": "Para começar",
  "text44": "Por onde começar a ler Bergson",
  "text45": "Entre em contato com a coordenação:",
  "text46": "Redes & Informações",
  "text47": "Currículo Lattes",
  "text48": "Contato",
  "text49": "Escreva para o grupo",
  "text50": "Para dúvidas sobre as reuniões, as linhas de pesquisa ou a participação no grupo, escreva para o nosso e-mail.",
  "text51": "Enviar e-mail",
  language: "Idioma do site",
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

export const languages = [
  {
    "code": "pt-BR",
    "label": "Português (BR)",
    "short": "PT"
  },
  {
    "code": "en",
    "label": "English",
    "short": "EN"
  },
  {
    "code": "fr",
    "label": "Français",
    "short": "FR"
  },
  {
    "code": "it",
    "label": "Italiano",
    "short": "IT"
  },
  {
    "code": "es",
    "label": "Español",
    "short": "ES"
  }
] as const;

export const translations: Record<string, readonly string[]> = {
  "A definir": [
    "To be defined",
    "À définir",
    "Da definire",
    "Por definir"
  ],
  "Home": [
    "Home",
    "Accueil",
    "Home",
    "Inicio"
  ],
  "Pesquisadores": [
    "Researchers",
    "Chercheurs",
    "Ricercatori",
    "Investigadores"
  ],
  "Reuniões": [
    "Meetings",
    "Rencontres",
    "Incontri",
    "Reuniones"
  ],
  "Linhas de Pesquisa": [
    "Research Areas",
    "Axes de recherche",
    "Linee di ricerca",
    "Líneas de investigación"
  ],
  "Linhas de pesquisa": [
    "Research areas",
    "Axes de recherche",
    "Linee di ricerca",
    "Líneas de investigación"
  ],
  "Além da Pesquisa": [
    "Beyond Research",
    "Au-delà de la recherche",
    "Oltre la ricerca",
    "Más allá de la investigación"
  ],
  "Grupo Interdisciplinar de Estudos Bergsonianos": [
    "Interdisciplinary Group for Bergsonian Studies",
    "Groupe interdisciplinaire d’études bergsoniennes",
    "Gruppo interdisciplinare di studi bergsoniani",
    "Grupo Interdisciplinario de Estudios Bergsonianos"
  ],
  "Grupo de pesquisa em filosofia": [
    "Philosophy research group",
    "Groupe de recherche en philosophie",
    "Gruppo di ricerca in filosofia",
    "Grupo de investigación en filosofía"
  ],
  "Conheça as linhas de pesquisa": [
    "Explore our research areas",
    "Découvrez nos axes de recherche",
    "Scopri le linee di ricerca",
    "Conoce las líneas de investigación"
  ],
  "Participe das reuniões": [
    "Join our meetings",
    "Participez aux rencontres",
    "Partecipa agli incontri",
    "Participa en las reuniones"
  ],
  "O que estudamos": [
    "What we study",
    "Ce que nous étudions",
    "Cosa studiamo",
    "Qué estudiamos"
  ],
  "coordenadora": [
    "coordinator",
    "coordinatrice",
    "coordinatrice",
    "coordinadora"
  ],
  "coordenadores": [
    "coordinators",
    "coordinateurs",
    "coordinatori",
    "coordinadores"
  ],
  "membro": [
    "member",
    "membre",
    "membro",
    "miembro"
  ],
  "membros": [
    "members",
    "membres",
    "membri",
    "miembros"
  ],
  "obras": [
    "works",
    "œuvres",
    "opere",
    "obras"
  ],
  "linhas": [
    "areas",
    "axes",
    "linee",
    "líneas"
  ],
  "Mudar para tema claro": [
    "Switch to light mode",
    "Passer au thème clair",
    "Passa al tema chiaro",
    "Cambiar al tema claro"
  ],
  "Mudar para tema escuro": [
    "Switch to dark mode",
    "Passer au thème sombre",
    "Passa al tema scuro",
    "Cambiar al tema oscuro"
  ],
  "Desde": [
    "Since",
    "Depuis",
    "Dal",
    "Desde"
  ],
  "Todos os direitos reservados.": [
    "All rights reserved.",
    "Tous droits réservés.",
    "Tutti i diritti riservati.",
    "Todos los derechos reservados."
  ],
  "Liderança": [
    "Leadership",
    "Direction",
    "Direzione",
    "Dirección"
  ],
  "Coordenação": [
    "Coordination",
    "Coordination",
    "Coordinamento",
    "Coordinación"
  ],
  "Coordenadora": [
    "Coordinator",
    "Coordinatrice",
    "Coordinatrice",
    "Coordinadora"
  ],
  "Atual": [
    "Current",
    "Actuel",
    "Attuale",
    "Actual"
  ],
  "Membros Ativos": [
    "Active Members",
    "Membres actifs",
    "Membri attivi",
    "Miembros activos"
  ],
  "Dia": [
    "Day",
    "Jour",
    "Giorno",
    "Día"
  ],
  "Participe": [
    "Join us",
    "Participez",
    "Partecipa",
    "Participa"
  ],
  "Como participar": [
    "How to join",
    "Comment participer",
    "Come partecipare",
    "Cómo participar"
  ],
  "As reuniões são abertas a estudantes e pesquisadores de qualquer área. Para receber o texto do próximo encontro e o endereço da sala, escreva para a coordenação.": [
    "Meetings are open to students and researchers from any field. Contact the coordinator to receive the text for the next meeting and the room location.",
    "Les rencontres sont ouvertes aux étudiants et chercheurs de tous les domaines. Écrivez à la coordination pour recevoir le texte de la prochaine rencontre et l’adresse de la salle.",
    "Gli incontri sono aperti a studenti e ricercatori di qualsiasi ambito. Scrivi alla coordinatrice per ricevere il testo del prossimo incontro e l’indirizzo dell’aula.",
    "Las reuniones están abiertas a estudiantes e investigadores de cualquier área. Escribe a la coordinación para recibir el texto del próximo encuentro y la ubicación del aula."
  ],
  "Escrever para a coordenação": [
    "Contact the coordinator",
    "Écrire à la coordination",
    "Scrivi alla coordinatrice",
    "Escribir a la coordinación"
  ],
  "Encontros": [
    "Gatherings",
    "Rencontres",
    "Incontri",
    "Encuentros"
  ],
  "Agenda dos encontros do grupo e o percurso de leituras que estamos fazendo juntos.": [
    "Our meeting schedule and the reading journey we share.",
    "Le calendrier des rencontres du groupe et notre parcours de lecture commun.",
    "Il calendario degli incontri e il percorso di lettura condiviso.",
    "La agenda de encuentros del grupo y nuestro recorrido de lecturas compartidas."
  ],
  "Agenda": [
    "Schedule",
    "Calendrier",
    "Calendario",
    "Agenda"
  ],
  "Reuniões do Grupo": [
    "Group Meetings",
    "Rencontres du groupe",
    "Incontri del gruppo",
    "Reuniones del grupo"
  ],
  "Leituras": [
    "Readings",
    "Lectures",
    "Letture",
    "Lecturas"
  ],
  "Percurso de Leituras": [
    "Reading Journey",
    "Parcours de lecture",
    "Percorso di lettura",
    "Recorrido de lecturas"
  ],
  "Temas": [
    "Topics",
    "Thèmes",
    "Temi",
    "Temas"
  ],
  "Obras de referência": [
    "Reference works",
    "Œuvres de référence",
    "Opere di riferimento",
    "Obras de referencia"
  ],
  "Investigação": [
    "Research",
    "Recherche",
    "Ricerca",
    "Investigación"
  ],
  "Conheça os eixos que organizam as leituras, os projetos e as discussões do GIEB.": [
    "Explore the areas that shape GIEB’s readings, projects and discussions.",
    "Découvrez les axes qui structurent les lectures, les projets et les discussions du GIEB.",
    "Scopri le linee che organizzano le letture, i progetti e le discussioni del GIEB.",
    "Conoce los ejes que organizan las lecturas, los proyectos y los debates del GIEB."
  ],
  "Eixos de estudo": [
    "Study areas",
    "Axes d’étude",
    "Ambiti di studio",
    "Ejes de estudio"
  ],
  "Linhas": [
    "Areas",
    "Axes",
    "Linee",
    "Líneas"
  ],
  "Divulgação filosófica, atividades de extensão e portas de entrada para a obra de Bergson.": [
    "Philosophical outreach, community activities and introductions to Bergson’s work.",
    "Diffusion philosophique, activités ouvertes à la communauté et introductions à l’œuvre de Bergson.",
    "Divulgazione filosofica, attività per la comunità e introduzioni all’opera di Bergson.",
    "Divulgación filosófica, actividades de extensión e introducciones a la obra de Bergson."
  ],
  "Bergson fora da sala": [
    "Bergson beyond the classroom",
    "Bergson hors de la salle",
    "Bergson fuori dall’aula",
    "Bergson fuera del aula"
  ],
  "Para começar": [
    "Getting started",
    "Pour commencer",
    "Per iniziare",
    "Para empezar"
  ],
  "Por onde começar a ler Bergson": [
    "Where to start reading Bergson",
    "Par où commencer à lire Bergson",
    "Da dove iniziare a leggere Bergson",
    "Por dónde empezar a leer a Bergson"
  ],
  "Entre em contato com a coordenação:": [
    "Contact the coordinator:",
    "Contactez la coordination :",
    "Contatta la coordinatrice:",
    "Contacta con la coordinación:"
  ],
  "Redes & Informações": [
    "Social & Information",
    "Réseaux et informations",
    "Social e informazioni",
    "Redes e información"
  ],
  "Currículo Lattes": [
    "Lattes CV",
    "CV Lattes",
    "Curriculum Lattes",
    "Currículum Lattes"
  ],
  "Intersecção com ciência": [
    "Intersection with science",
    "Intersection avec les sciences",
    "Intersezione con la scienza",
    "Intersección con la ciencia"
  ],
  "Intersecção com neurociência": [
    "Intersection with neuroscience",
    "Intersection avec les neurosciences",
    "Intersezione con le neuroscienze",
    "Intersección con la neurociencia"
  ],
  "Intersecção com educação": [
    "Intersection with education",
    "Intersection avec l’éducation",
    "Intersezione con l’educazione",
    "Intersección con la educación"
  ],
  "Intersecção com estética": [
    "Intersection with aesthetics",
    "Intersection avec l’esthétique",
    "Intersezione con l’estetica",
    "Intersección con la estética"
  ],
  "Filosofia contemporânea": [
    "Contemporary philosophy",
    "Philosophie contemporaine",
    "Filosofia contemporanea",
    "Filosofía contemporánea"
  ],
  "Estética e Filosofia Contemporânea": [
    "Aesthetics and Contemporary Philosophy",
    "Esthétique et philosophie contemporaine",
    "Estetica e filosofia contemporanea",
    "Estética y Filosofía Contemporánea"
  ],
  "Adicionar descrição, o que pesquisa, linhas de interesse": [
    "Add a description, research and areas of interest",
    "Ajouter une description, les recherches et les centres d’intérêt",
    "Aggiungere descrizione, ricerca e ambiti di interesse",
    "Añadir descripción, investigación y líneas de interés"
  ],
  "Graduanda em Neurociência": [
    "Undergraduate in Neuroscience",
    "Étudiante en neurosciences",
    "Studentessa di neuroscienze",
    "Estudiante de grado en Neurociencia"
  ],
  "Graduando em Filosofia": [
    "Undergraduate in Philosophy",
    "Étudiant en philosophie",
    "Studente di filosofia",
    "Estudiante de grado en Filosofía"
  ],
  "Graduanda em Ciência da Computação e Filosofia": [
    "Undergraduate in Computer Science and Philosophy",
    "Étudiante en informatique et philosophie",
    "Studentessa di informatica e filosofia",
    "Estudiante de grado en Informática y Filosofía"
  ],
  "Mestranda em Filosofia": [
    "Master’s student in Philosophy",
    "Étudiante en master de philosophie",
    "Studentessa magistrale in filosofia",
    "Estudiante de máster en Filosofía"
  ],
  "Graduanda em Planejamento Territorial": [
    "Undergraduate in Territorial Planning",
    "Étudiante en aménagement du territoire",
    "Studentessa di pianificazione territoriale",
    "Estudiante de grado en Planificación Territorial"
  ],
  "Graduande em Planejamento Territorial": [
    "Undergraduate in Territorial Planning",
    "Étudiant·e en aménagement du territoire",
    "Studente di pianificazione territoriale",
    "Estudiante de grado en Planificación Territorial"
  ],
  "Mestrando em Filosofia": [
    "Master’s student in Philosophy",
    "Étudiant en master de philosophie",
    "Studente magistrale in filosofia",
    "Estudiante de máster en Filosofía"
  ],
  "Graduanda em Neurociência e Filosofia": [
    "Undergraduate in Neuroscience and Philosophy",
    "Étudiante en neurosciences et philosophie",
    "Studentessa di neuroscienze e filosofia",
    "Estudiante de grado en Neurociencia y Filosofía"
  ],
  "Graduanda em Relações Internacionais": [
    "Undergraduate in International Relations",
    "Étudiante en relations internationales",
    "Studentessa di relazioni internazionali",
    "Estudiante de grado en Relaciones Internacionales"
  ],
  "Encontro de Leitura do GIEB": [
    "GIEB Reading Meeting",
    "Rencontre de lecture du GIEB",
    "Incontro di lettura del GIEB",
    "Encuentro de lectura del GIEB"
  ],
  "Sexta-feira": [
    "Friday",
    "Vendredi",
    "Venerdì",
    "Viernes"
  ],
  "Quinzenal": [
    "Every two weeks",
    "Toutes les deux semaines",
    "Ogni due settimane",
    "Cada dos semanas"
  ],
  "Leitura concluída": [
    "Completed",
    "Lecture terminée",
    "Lettura conclusa",
    "Lectura finalizada"
  ],
  "Em leitura": [
    "Currently reading",
    "En cours de lecture",
    "In lettura",
    "En lectura"
  ],
  "Previsto": [
    "Planned",
    "Prévu",
    "Previsto",
    "Previsto"
  ],
  "Extensão": [
    "Community Outreach",
    "Activités ouvertes à la communauté",
    "Attività per la comunità",
    "Extensión"
  ],
  "Estamos elaborando as atividades de extensão do grupo. Em breve, divulgaremos mais informações.": [
    "We are preparing the group’s community outreach activities. More information will be shared soon.",
    "Nous préparons les activités du groupe ouvertes à la communauté. Plus d’informations seront bientôt disponibles.",
    "Stiamo preparando le attività del gruppo per la comunità. Presto condivideremo maggiori informazioni.",
    "Estamos preparando las actividades de extensión del grupo. Pronto compartiremos más información."
  ],
  "Ensaio sobre os dados imediatos da consciência": [
    "Time and Free Will: An Essay on the Immediate Data of Consciousness",
    "Essai sur les données immédiates de la conscience",
    "Saggio sui dati immediati della coscienza",
    "Ensayo sobre los datos inmediatos de la conciencia"
  ],
  "Introdução à Metafísica": [
    "An Introduction to Metaphysics",
    "Introduction à la métaphysique",
    "Introduzione alla metafisica",
    "Introducción a la metafísica"
  ],
  "A Evolução Criadora": [
    "Creative Evolution",
    "L’Évolution créatrice",
    "L’evoluzione creatrice",
    "La evolución creadora"
  ],
  "Duração e Simultaneidade": [
    "Duration and Simultaneity",
    "Durée et simultanéité",
    "Durata e simultaneità",
    "Duración y simultaneidad"
  ],
  "Matéria e Memória": [
    "Matter and Memory",
    "Matière et mémoire",
    "Materia e memoria",
    "Materia y memoria"
  ],
  "O Riso": [
    "Laughter",
    "Le Rire",
    "Il riso",
    "La risa"
  ],
  "O Pensamento e o Movente": [
    "The Creative Mind",
    "La Pensée et le Mouvant",
    "Il pensiero e il movente",
    "El pensamiento y lo moviente"
  ],
  "Outras": [
    "Others",
    "Autres",
    "Altre",
    "Otras"
  ],
  "Preencher temas": [
    "Topics to be added",
    "Thèmes à compléter",
    "Temi da aggiungere",
    "Temas por completar"
  ],
  "Preencher obras de referência": [
    "Reference works to be added",
    "Œuvres de référence à compléter",
    "Opere di riferimento da aggiungere",
    "Obras de referencia por completar"
  ],
  "Tempo da física e duração": [
    "Physical time and duration",
    "Temps physique et durée",
    "Tempo fisico e durata",
    "Tiempo físico y duración"
  ],
  "Vida, evolução e impulso vital": [
    "Life, evolution and élan vital",
    "Vie, évolution et élan vital",
    "Vita, evoluzione e slancio vitale",
    "Vida, evolución e impulso vital"
  ],
  "Mecanicismo e finalismo": [
    "Mechanism and finalism",
    "Mécanisme et finalisme",
    "Meccanicismo e finalismo",
    "Mecanicismo y finalismo"
  ],
  "Memória-hábito e lembrança pura": [
    "Habit memory and pure recollection",
    "Mémoire-habitude et souvenir pur",
    "Memoria-abitudine e ricordo puro",
    "Memoria-hábito y recuerdo puro"
  ],
  "Cérebro, ação e percepção": [
    "Brain, action and perception",
    "Cerveau, action et perception",
    "Cervello, azione e percezione",
    "Cerebro, acción y percepción"
  ],
  "Atenção e reconhecimento": [
    "Attention and recognition",
    "Attention et reconnaissance",
    "Attenzione e riconoscimento",
    "Atención y reconocimiento"
  ],
  "Esforço intelectual e atenção": [
    "Intellectual effort and attention",
    "Effort intellectuel et attention",
    "Sforzo intellettuale e attenzione",
    "Esfuerzo intelectual y atención"
  ],
  "Criação e formação": [
    "Creation and education",
    "Création et formation",
    "Creazione e formazione",
    "Creación y formación"
  ],
  "Bergson e a fenomenologia": [
    "Bergson and phenomenology",
    "Bergson et la phénoménologie",
    "Bergson e la fenomenologia",
    "Bergson y la fenomenología"
  ],
  "A leitura de Deleuze": [
    "Deleuze’s reading",
    "La lecture de Deleuze",
    "La lettura di Deleuze",
    "La lectura de Deleuze"
  ],
  "Bergsonismos de hoje": [
    "Bergsonism today",
    "Bergsonismes d’aujourd’hui",
    "Bergsonismi contemporanei",
    "Bergsonismos actuales"
  ],
  "O real e o possível, em O Pensamento e o Movente": [
    "The Possible and the Real, in The Creative Mind",
    "Le Possible et le Réel, dans La Pensée et le Mouvant",
    "Il possibile e il reale, in Il pensiero e il movente",
    "Lo posible y lo real, en El pensamiento y lo moviente"
  ],
  "A percepção da mudança, em O Pensamento e o Movente": [
    "The Perception of Change, in The Creative Mind",
    "La Perception du changement, dans La Pensée et le Mouvant",
    "La percezione del cambiamento, in Il pensiero e il movente",
    "La percepción del cambio, en El pensamiento y lo moviente"
  ],
  "Gilles Deleuze, Bergsonismo": [
    "Gilles Deleuze, Bergsonism",
    "Gilles Deleuze, Le Bergsonisme",
    "Gilles Deleuze, Il bergsonismo",
    "Gilles Deleuze, El bergsonismo"
  ],
  "Capítulos sobre a intensidade dos estados psicológicos e a ideia de duração.": [
    "Chapters on the intensity of psychological states and the idea of duration.",
    "Chapitres sur l’intensité des états psychologiques et l’idée de durée.",
    "Capitoli sull’intensità degli stati psicologici e l’idea di durata.",
    "Capítulos sobre la intensidad de los estados psicológicos y la idea de duración."
  ],
  "Texto breve em que Bergson apresenta a intuição como método da filosofia.": [
    "A short text in which Bergson presents intuition as the method of philosophy.",
    "Un court texte dans lequel Bergson présente l’intuition comme méthode philosophique.",
    "Un breve testo in cui Bergson presenta l’intuizione come metodo della filosofia.",
    "Un texto breve en el que Bergson presenta la intuición como método de la filosofía."
  ],
  "A evolução da vida, o impulso vital e a crítica ao mecanismo cinematográfico do pensamento.": [
    "The evolution of life, élan vital and the critique of the cinematographic mechanism of thought.",
    "L’évolution de la vie, l’élan vital et la critique du mécanisme cinématographique de la pensée.",
    "L’evoluzione della vita, lo slancio vitale e la critica del meccanismo cinematografico del pensiero.",
    "La evolución de la vida, el impulso vital y la crítica del mecanismo cinematográfico del pensamiento."
  ],
  "A primeira grande obra, onde aparece a noção de duração e a discussão sobre a liberdade.": [
    "His first major work, introducing the notion of duration and the discussion of freedom.",
    "Sa première grande œuvre, qui introduit la notion de durée et la discussion sur la liberté.",
    "La sua prima grande opera, che introduce la nozione di durata e la discussione sulla libertà.",
    "Su primera gran obra, que introduce la noción de duración y la discusión sobre la libertad."
  ],
  "Idioma do site": [
    "Site language",
    "Langue du site",
    "Lingua del sito",
    "Idioma del sitio"
  ],
  "Principal": [
    "Main navigation",
    "Navigation principale",
    "Navigazione principale",
    "Navegación principal"
  ],
  "Principal (móvel)": [
    "Mobile navigation",
    "Navigation mobile",
    "Navigazione mobile",
    "Navegación móvil"
  ],
  "Abrir menu": [
    "Open menu",
    "Ouvrir le menu",
    "Apri menu",
    "Abrir menú"
  ],
  "Fechar menu": [
    "Close menu",
    "Fermer le menu",
    "Chiudi menu",
    "Cerrar menú"
  ],
  "Página não encontrada": [
    "Page not found",
    "Page introuvable",
    "Pagina non trovata",
    "Página no encontrada"
  ],
  "A página que você procura não existe ou foi movida.": [
    "The page you are looking for does not exist or has moved.",
    "La page recherchée n’existe pas ou a été déplacée.",
    "La pagina cercata non esiste o è stata spostata.",
    "La página que buscas no existe o ha sido movida."
  ],
  "Voltar ao início": [
    "Back to home",
    "Retour à l’accueil",
    "Torna alla home",
    "Volver al inicio"
  ],
  "Esta página não carregou": [
    "This page did not load",
    "Cette page ne s’est pas chargée",
    "Questa pagina non è stata caricata",
    "Esta página no se cargó"
  ],
  "Algo deu errado. Tente novamente ou volte ao início.": [
    "Something went wrong. Try again or return home.",
    "Une erreur est survenue. Réessayez ou revenez à l’accueil.",
    "Si è verificato un errore. Riprova o torna alla home.",
    "Algo salió mal. Inténtalo de nuevo o vuelve al inicio."
  ],
  "Tentar de novo": [
    "Try again",
    "Réessayer",
    "Riprova",
    "Intentar de nuevo"
  ],
  "Somos um grupo de pesquisa recém-formado, dedicado à leitura e à discussão da obra de Henri Bergson e de seus desdobramentos contemporâneos. Reunimos pesquisadoras e pesquisadores de diferentes áreas em torno de questões como a duração, a memória, a vida e a criação. Nossas linhas de pesquisa investigam as intersecções do pensamento bergsoniano com a ciência, a neurociência, a educação e a estética, além de seus desdobramentos na filosofia contemporânea.": [
    "We are a recently established research group dedicated to reading and discussing Henri Bergson’s work and its contemporary developments. We bring together researchers from different fields around questions of duration, memory, life and creation. Our research explores the intersections of Bergsonian thought with science, neuroscience, education and aesthetics, as well as its developments in contemporary philosophy.",
    "Nous sommes un groupe de recherche récemment constitué, consacré à la lecture et à la discussion de l’œuvre de Henri Bergson et de ses prolongements contemporains. Nous réunissons des chercheurs de différents domaines autour de la durée, de la mémoire, de la vie et de la création. Nos recherches explorent les intersections de la pensée bergsonienne avec les sciences, les neurosciences, l’éducation et l’esthétique, ainsi que ses prolongements dans la philosophie contemporaine.",
    "Siamo un gruppo di ricerca di recente formazione, dedicato alla lettura e alla discussione dell’opera di Henri Bergson e dei suoi sviluppi contemporanei. Riuniamo ricercatori di diversi ambiti intorno a questioni quali la durata, la memoria, la vita e la creazione. Le nostre ricerche esplorano le intersezioni del pensiero bergsoniano con la scienza, le neuroscienze, l’educazione e l’estetica, oltre ai suoi sviluppi nella filosofia contemporanea.",
    "Somos un grupo de investigación de reciente formación, dedicado a la lectura y al debate de la obra de Henri Bergson y sus desarrollos contemporáneos. Reunimos a investigadores de diferentes áreas en torno a la duración, la memoria, la vida y la creación. Nuestras investigaciones exploran las intersecciones del pensamiento bergsoniano con la ciencia, la neurociencia, la educación y la estética, así como sus desarrollos en la filosofía contemporánea."
  ],
  "Possui graduação (2000), mestrado (2004) e doutorado (2011) em Filosofia pela Universidade de São Paulo (USP-SP). É professora de Estética no curso de Filosofia da UFABC. Desenvolve pesquisa nas áreas de Estética e Filosofia Contemporânea.": [
    "She holds a bachelor’s degree (2000), a master’s degree (2004) and a doctorate (2011) in Philosophy from the University of São Paulo (USP-SP). She teaches Aesthetics in UFABC’s Philosophy program and researches Aesthetics and Contemporary Philosophy.",
    "Elle est titulaire d’une licence (2000), d’un master (2004) et d’un doctorat (2011) en philosophie de l’Université de São Paulo (USP-SP). Elle enseigne l’esthétique dans le cursus de philosophie de l’UFABC et mène des recherches en esthétique et en philosophie contemporaine.",
    "Ha conseguito la laurea (2000), il master (2004) e il dottorato (2011) in filosofia presso l’Università di São Paulo (USP-SP). Insegna estetica nel corso di filosofia dell’UFABC e svolge ricerche in estetica e filosofia contemporanea.",
    "Es licenciada (2000), máster (2004) y doctora (2011) en Filosofía por la Universidad de São Paulo (USP-SP). Es profesora de Estética en el curso de Filosofía de la UFABC e investiga en Estética y Filosofía Contemporánea."
  ],
  "Encontro quinzenal para leitura comentada de textos de Bergson, apresentação de pesquisas em andamento e planejamento das atividades do grupo.": [
    "A meeting every two weeks for guided readings of Bergson, presentations of ongoing research and planning the group’s activities.",
    "Une rencontre toutes les deux semaines pour la lecture commentée de textes de Bergson, la présentation de recherches en cours et la planification des activités du groupe.",
    "Un incontro ogni due settimane per la lettura commentata di testi di Bergson, la presentazione delle ricerche in corso e la pianificazione delle attività del gruppo.",
    "Un encuentro cada dos semanas para la lectura comentada de textos de Bergson, la presentación de investigaciones en curso y la planificación de actividades del grupo."
  ],
  "Intersecção com Ciência": [
    "Intersection with Science",
    "Intersection avec les sciences",
    "Intersezione con la scienza",
    "Intersección con la ciencia"
  ],
  "Intersecção com Neurociência": [
    "Intersection with Neuroscience",
    "Intersection avec les neurosciences",
    "Intersezione con le neuroscienze",
    "Intersección con la neurociencia"
  ],
  "Intersecção com Educação": [
    "Intersection with Education",
    "Intersection avec l’éducation",
    "Intersezione con l’educazione",
    "Intersección con la educación"
  ],
  "Intersecção com Estética": [
    "Intersection with Aesthetics",
    "Intersection avec l’esthétique",
    "Intersezione con l’estetica",
    "Intersección con la estética"
  ],
  "Graduação em Neurociência": [
    "Undergraduate in Neuroscience",
    "Licence en neurosciences",
    "Laurea in neuroscienze",
    "Grado en Neurociencia"
  ],
  "Graduação em Filosofia": [
    "Undergraduate in Philosophy",
    "Licence en philosophie",
    "Laurea in filosofia",
    "Grado en Filosofía"
  ],
  "Graduação em Ciência da Computação e Filosofia": [
    "Undergraduate in Computer Science and Philosophy",
    "Licence en informatique et philosophie",
    "Laurea in informatica e filosofia",
    "Grado en Informática y Filosofía"
  ],
  "Mestrado em Filosofia": [
    "Master’s in Philosophy",
    "Master en philosophie",
    "Master in filosofia",
    "Máster en Filosofía"
  ],
  "Graduação em Planejamento Territorial": [
    "Undergraduate in Territorial Planning",
    "Licence en aménagement du territoire",
    "Laurea in pianificazione territoriale",
    "Grado en Planificación Territorial"
  ],
  "Graduação em Neurociência e Filosofia": [
    "Undergraduate in Neuroscience and Philosophy",
    "Licence en neurosciences et philosophie",
    "Laurea in neuroscienze e filosofia",
    "Grado en Neurociencia y Filosofía"
  ],
  "Graduação em Relações Internacionais": [
    "Undergraduate in International Relations",
    "Licence en relations internationales",
    "Laurea in relazioni internazionali",
    "Grado en Relaciones Internacionales"
  ],
  "Leitura integral do livro concluída.": [
    "The entire book has been read.",
    "Lecture intégrale du livre terminée.",
    "Lettura integrale del libro conclusa.",
    "Lectura completa del libro finalizada."
  ],
  "Ensaio em que Bergson apresenta seu método da Intuição.": [
    "An essay in which Bergson presents his method of intuition.",
    "Un essai dans lequel Bergson présente sa méthode de l’intuition.",
    "Un saggio in cui Bergson presenta il suo metodo dell’intuizione.",
    "Un ensayo en el que Bergson presenta su método de la intuición."
  ],
  "Contato": [
    "Contact",
    "Contact",
    "Contatto",
    "Contacto"
  ],
  "Escreva para o grupo": [
    "Write to the group",
    "Écrivez au groupe",
    "Scrivi al gruppo",
    "Escribe al grupo"
  ],
  "Para dúvidas sobre as reuniões, as linhas de pesquisa ou a participação no grupo, escreva para o nosso e-mail.": [
    "For questions about meetings, research areas or joining the group, write to our email.",
    "Pour toute question sur les rencontres, les axes de recherche ou la participation au groupe, écrivez à notre adresse e-mail.",
    "Per domande sugli incontri, sulle linee di ricerca o sulla partecipazione al gruppo, scrivi alla nostra e-mail.",
    "Para dudas sobre las reuniones, las líneas de investigación o la participación en el grupo, escribe a nuestro correo electrónico."
  ],
  "Enviar e-mail": [
    "Send email",
    "Envoyer un e-mail",
    "Invia un’e-mail",
    "Enviar correo"
  ]
};
