/**
 * The "Recorrido" timeline in the About section, drawn as a git graph with
 * two lanes: `it` (support) and `dev` (development). The dev lane branches
 * off the support lane and the support lane merges into it at Mesa 2.0.
 *
 * Every date comes from the CV (education and work) or from the first commit
 * of each project's repository. Keep it that way: no invented milestones.
 *
 * Fields:
 *   lane     'it' | 'dev' | 'merge' — which lane the dot sits on ('merge' is
 *            drawn on the dev lane and receives the support lane)
 *   tag      'it' | 'dev' | 'branch' | 'merge' | 'head' — the branch label
 *   projects ids from `js/data/projects.js`; each opens its technical brief
 */

export const journey = [
  {
    id: 'smr',
    lane: 'it',
    tag: 'it',
    date: { es: '2022 – 2024', en: '2022 – 2024' },
    title: {
      es: 'Grado medio en Sistemas Microinformáticos y Redes',
      en: 'Vocational diploma in Computer Systems and Networks',
    },
    text: {
      es: 'Redes, entornos Windows, Active Directory, servicios como DNS y DHCP, y montaje y diagnóstico de equipos.',
      en: 'Networking, Windows environments, Active Directory, services such as DNS and DHCP, and hardware assembly and diagnostics.',
    },
  },
  {
    id: 'centribal',
    lane: 'it',
    tag: 'it',
    date: { es: 'mar 2024 – jun 2025', en: 'Mar 2024 – Jun 2025' },
    title: {
      es: 'Técnico de soporte IT N1 en Centribal',
      en: 'L1 IT support technician at Centribal',
    },
    text: {
      es: 'Tickets priorizados, usuarios y permisos en Active Directory, redes, impresoras y accesos. Cada solución, documentada para que la siguiente incidencia se cierre antes.',
      en: 'Prioritised tickets, users and permissions in Active Directory, networks, printers and access. Every fix documented so the next incident closes faster.',
    },
  },
  {
    id: 'daw',
    lane: 'dev',
    tag: 'branch',
    date: { es: '2024', en: '2024' },
    title: {
      es: 'Empiezo el grado superior en Desarrollo de Aplicaciones Web',
      en: 'I start the Higher Diploma in Web Application Development',
    },
    text: {
      es: 'En paralelo al trabajo en soporte: HTML, CSS, JavaScript, Java y bases de datos.',
      en: 'Alongside the support job: HTML, CSS, JavaScript, Java and databases.',
    },
  },
  {
    id: 'first-projects',
    lane: 'dev',
    tag: 'dev',
    date: { es: '2026', en: '2026' },
    title: {
      es: 'Primeros proyectos publicados',
      en: 'First published projects',
    },
    text: {
      es: 'Piezas pequeñas para aprender cada capa: un juego en Canvas, una SPA que consume una API, un sistema de temas y una API REST en Java.',
      en: 'Small pieces to learn each layer: a Canvas game, an SPA that consumes an API, a theming system and a REST API in Java.',
    },
    projects: ['asteroides', 'gamestash', 'temaui', 'ticketing'],
  },
  {
    id: 'mesa2',
    lane: 'merge',
    tag: 'merge',
    date: { es: 'oct 2026', en: 'Oct 2026' },
    title: {
      es: 'Mesa 2.0: el soporte, convertido en producto',
      en: 'Mesa 2.0: support turned into a product',
    },
    text: {
      es: 'Aquí se juntan las dos ramas. Lo aprendido en el helpdesk pasa a ser un portal de soporte con tickets y SLA, base de conocimiento e indicadores: Spring Boot, React y 70 pruebas.',
      en: 'This is where both branches meet. What I learned on the helpdesk becomes a support portal with SLA tickets, a knowledge base and metrics: Spring Boot, React and 70 tests.',
    },
    projects: ['mesa2'],
  },
  {
    id: 'backend',
    lane: 'dev',
    tag: 'dev',
    date: { es: 'oct 2026', en: 'Oct 2026' },
    title: {
      es: 'Backend, datos y operaciones',
      en: 'Backend, data and operations',
    },
    text: {
      es: 'Monitorización de uptime con PostgreSQL, incidencias y status page pública, y mapas con datos y rutas reales.',
      en: 'Uptime monitoring with PostgreSQL, incidents and a public status page, and maps with real data and routing.',
    },
    projects: ['centinela', 'atlas'],
  },
  {
    id: 'products',
    lane: 'dev',
    tag: 'dev',
    date: { es: 'nov – dic 2026', en: 'Nov – Dec 2026' },
    title: {
      es: 'Productos completos',
      en: 'Complete products',
    },
    text: {
      es: 'Apps pensadas de principio a fin: autenticación, tiempo real, pruebas de extremo a extremo y funcionamiento sin conexión.',
      en: 'Apps built end to end: authentication, realtime, end-to-end tests and offline support.',
    },
    projects: ['teamfinder', 'sensconverter', 'libreria-alba', 'sushiduo'],
  },
  {
    id: 'now',
    lane: 'dev',
    tag: 'head',
    date: { es: 'ahora', en: 'now' },
    title: {
      es: 'DAW en curso',
      en: 'Web development diploma in progress',
    },
    text: {
      es: 'Sigo con el grado superior y con proyectos que unen las dos mitades: entender el problema de quien usa la tecnología y construir la herramienta que lo resuelve.',
      en: 'Still on the diploma, building projects that join both halves: understanding the problem of whoever uses the technology, and building the tool that solves it.',
    },
  },
];
