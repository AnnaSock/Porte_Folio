export const personalInfo = {
  name: "Anna Khadidiatou SOCK",
  title: "Développeuse Full-Stack",
  description:
    "Passionnée par le développement web, je suis une ancienne étudiante en physique-chimie reconvertie avec succès dans l’informatique. Rigoureuse, curieuse et organisée, je possède unebonne capacité d’adaptation qui me permet de relever efficacement les défis techniques. Jedéveloppe mes compétences en Javascript, PHP, Typescript, React et NodeJS pour devenir une développeuse full stack capable de concevoir des applications performantes et innovantes",
  phone: "78 183 26 23",
  email: "annasock542@gmail.com",
  github: "AnnaSock",
  linkedin: "Anna Sock",
};

export const skills = [
  "Développement full-stack : conception d'applications web modernes",
  "Déploiement et hébergement d'applications (Docker, NGINX, Render, cloud)",
  "Résolution de problèmes techniques & optimisation des performances",
];

export const skillLevels = {
  frontend: [
    { name: "HTML/CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 88 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "PHP", level: 85 },
    { name: "MySQL", level: 82 },
    { name: "API REST", level: 78 },
  ],
  database: [
    { name: "MySQL", level: 85 },
    { name: "PostgreSQL", level: 75 },
  ],
  design: [{ name: "Figma", level: 80 }],
  uiux: [{ name: "UI/UX Design", level: 75 }],

  autres: [
    { name: "Git/GitHub", level: 90 },
    { name: "Docker", level: 75 },
    { name: "Méthodes Agiles", level: 85 },
    { name: "Optimisation Performance", level: 80 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Application de Gestion des Apprenants",
    tech: "PHP/MySQL",
    description:
      "Développement d'un système complet pour gérer les apprenants, leurs inscriptions et suivis.",
    details:
      "Mise en place de la base de données relationnelle et d'interfaces CRUD.",
  },
  {
    id: 2,
    title: "Clone WhatsApp",
    tech: "JavaScript, Tailwind CSS, JSON",
    description: "Application de messagerie en temps réel simulée.",
    details:
      "Gestion des utilisateurs, messages, groupes et stories via un fichier JSON.",
  },
  {
    id: 3,
    title: "To-Do List",
    tech: "React & Node.js",
    description:
      "Développement d'une application fullstack pour gérer des tâches.",
    details:
      "Utilisation des hooks React (useState, useEffect, useContext) et API Node.js pour la persistance.",
  },
  {
    id: 4,
    title: "Gestion des Salariés",
    tech: "PHP & MySQL",
    description:
      "Conception d'une application web pour gérer les informations des employés.",
    details:
      "Fonctions : ajout, mise à jour, suppression, recherche et génération de rapports.",
  },
  {
    id: 5,
    title: "Projets Web Divers",
    tech: "HTML, CSS, JavaScript",
    description:
      "Création de sites vitrine, bannières interactives, cartes cliquables.",
    details:
      "Exercices pratiques pour renforcer l'UI/UX et les bonnes pratiques de développement.",
  },
];

export const experience = [
  {
    id: 1,
    period: "2020-2023",
    position:
      "Encadrement personnalisé d’élèves pour renforcer les bases scientifiques.",
    company: "Masse Massear Niang 2",
    description:
      "Renforcement scolaire en mathématiques et physique-chimie. Adaptation des méthodes pédagogiques selon les besoins individuels.",
    achievements:
      "Acquisition d’une solide expérience en pédagogie, développement de la patience et du sens de l’écoute, amélioration des compétences en vulgarisation scientifique et suivi personnalisé des élèves.",
  },

  {
    id: 2,
    period: "2019",
    position: "Monitrice",
    company: "Sea Plaza et Magic-Land",
    description:
      "Gestion autonome d’un manège, animation et accompagnement des enfants.",
    achievements:
      "Développement de compétences en gestion de groupe, sens des responsabilités et application des règles de sécurité. Amélioration des capacités de communication et d’animation auprès d’un jeune public.",
  },
];

export const education = [
  {
    id: 1,
    institution: "UCAD Univercité Cheikh Anta Diop de Dakar",
    degree: "Departement de Physique Chimie et Science de la Matiére",
    duration: "3 ans",
    description:
      "Cette formation m’a permis d’acquérir de solides bases scientifiques, notamment en analyse, expérimentation et résolution de problèmes complexes, tout en développant une rigueur méthodologique et un esprit critique utiles dans différents domaines professionnels.",
  },
  {
    id: 2,
    institution: "Sonatel Academy",
    degree: "Formation en Développement Web et Mobile",
    duration: "10 mois",
    description:
      "Formation intensive et orientée projet. Conception d'applications concrètes en manipulant PHP, JavaScript, React, Node.js et bien plus.",
  },
];

export const interests =
  "Passionnée par la technologie et la science, j’aime explorer de nouveaux outils numériques et résoudre des défis techniques pour regler des problèmes. En dehors de l’informatique, je cultive mon équilibre à travers le sport, la lecture et les voyages, sources d’inspiration et d’ouverture d’esprit.";
