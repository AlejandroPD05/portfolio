/**
 * UI copy for the whole site, Spanish (Spain) first with an English mirror.
 *
 * Keys are flat and grouped by section. Project copy lives with the project
 * data in `js/data/projects.js`; only interface strings belong here.
 */

export const translations = {
  /* --- Document ---------------------------------------------------------- */
  metaTitle: {
    es: 'Alejandro Prieto Díez — Soporte IT y Desarrollo Web',
    en: 'Alejandro Prieto Díez — IT Support & Web Development',
  },
  metaDescription: {
    es: 'Portfolio de Alejandro Prieto Díez: técnico de soporte IT N1 y desarrollador web. Proyectos de frontend, APIs, juegos y backend con demo en vivo y código abierto.',
    en: 'Portfolio of Alejandro Prieto Díez: L1 IT support technician and web developer. Frontend, API, game and backend projects with live demos and open source code.',
  },

  /* --- Navigation & header ---------------------------------------------- */
  navHome: { es: 'Inicio', en: 'Home' },
  navAbout: { es: 'Sobre mí', en: 'About' },
  navCv: { es: 'CV', en: 'CV' },
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navStack: { es: 'Tecnologías', en: 'Tech stack' },
  navContact: { es: 'Contacto', en: 'Contact' },
  toggleLangLabel: { es: 'View page in English', en: 'Ver página en español' },
  toggleThemeToDay: { es: 'Cambiar a modo día', en: 'Switch to day mode' },
  toggleThemeToNight: { es: 'Cambiar a modo noche', en: 'Switch to night mode' },
  openMenu: { es: 'Abrir menú', en: 'Open menu' },
  closeMenu: { es: 'Cerrar menú', en: 'Close menu' },
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },

  /* --- Boot intro --------------------------------------------------------- */
  introSkip: { es: 'pulsa cualquier tecla para saltar', en: 'press any key to skip' },
  introBoot1: { es: '> iniciando alejandro.dev', en: '> boot alejandro.dev' },
  introBoot2: { es: '> montando /sobre-mi', en: '> mount /sobre-mi' },
  introBoot3: { es: '> montando /proyectos', en: '> mount /proyectos' },
  introBoot4: { es: '> montando /tecnologias', en: '> mount /tecnologias' },
  introBoot5: { es: '> resolviendo /contacto', en: '> resolve /contacto' },
  introBoot6: { es: '> listo_', en: '> ready_' },

  /* --- Hero -------------------------------------------------------------- */
  heroBadge: {
    es: 'Disponible para nuevas oportunidades',
    en: 'Available for new opportunities',
  },
  heroRole: {
    es: 'Helpdesk IT & Junior Web Developer',
    en: 'Helpdesk IT & Junior Web Developer',
  },
  heroDesc: {
    es: 'Resuelvo incidencias del lado del usuario y construyo la interfaz que las previene. Un perfil a medio camino entre el soporte técnico y el desarrollo web.',
    en: 'I resolve incidents from the user side and build the interface that prevents them. A profile halfway between technical support and web development.',
  },
  btnViewProjects: { es: 'Ver proyectos', en: 'View projects' },
  btnContact: { es: 'Contactar', en: 'Get in touch' },
  btnDownloadCv: { es: 'Descargar CV', en: 'Download CV' },
  btnDownloadCvFull: { es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' },
  btnPrintCv: { es: 'Imprimir o guardar como PDF', en: 'Print or save as PDF' },
  statProjects: { es: 'proyectos publicados', en: 'published projects' },
  statDemos: { es: 'con demo en vivo', en: 'with a live demo' },
  statFeatured: { es: 'destacados con ficha técnica', en: 'featured with a technical brief' },

  /* --- About ------------------------------------------------------------- */
  titleAbout: { es: 'Sobre mí', en: 'About me' },
  aboutP1: {
    es: 'Empecé resolviendo incidencias de soporte N1: usuarios bloqueados, redes que fallan, aplicaciones que no arrancan y tickets que hay que priorizar y cerrar contra reloj. Ese contacto diario con el problema real de quien usa la tecnología es lo que me llevó a querer construir yo mismo las herramientas, no solo repararlas.',
    en: 'I started out resolving L1 support incidents: locked-out users, failing networks, apps that will not start, and tickets that have to be prioritised and closed against the clock. That daily contact with the real problems of the people using the technology is what made me want to build the tools myself, not just fix them.',
  },
  aboutP2: {
    es: 'Hoy combino esa experiencia con el desarrollo de aplicaciones web: maquetación responsiva, interactividad con JavaScript y las bases de backend necesarias para que una idea funcione de principio a fin. Sigo aprendiendo cada día, con la misma disciplina con la que se cierra un ticket bien documentado.',
    en: 'Today I combine that experience with web application development: responsive layouts, JavaScript interactivity, and the backend foundations needed to take an idea from start to finish. I keep learning every day, with the same discipline it takes to close a well-documented ticket.',
  },
  statusPanelTitle: { es: 'perfil_actual.status', en: 'current_profile.status' },
  statRoleLabel: { es: 'rol', en: 'role' },
  statRoleValue: { es: 'Técnico de Soporte IT — N1', en: 'IT Support Technician — L1' },
  statFocusLabel: { es: 'enfoque', en: 'focus' },
  statFocusValue: { es: 'Desarrollo Web Frontend', en: 'Frontend Web Development' },
  statLanguagesLabel: { es: 'lenguajes', en: 'languages' },
  statModeLabel: { es: 'modo', en: 'mode' },
  statModeValue: { es: 'Full-stack en formación', en: 'Full-stack in training' },
  statLocationLabel: { es: 'ubicación', en: 'location' },
  statLocationValue: { es: 'Madrid, España', en: 'Madrid, Spain' },
  statAvailabilityLabel: { es: 'disponibilidad', en: 'availability' },
  statAvailabilityValue: {
    es: 'Jornada completa · híbrido o remoto',
    en: 'Full time · hybrid or remote',
  },

  /* --- Curriculum -------------------------------------------------------- */
  titleCv: { es: 'CV', en: 'Résumé' },
  cvNote: {
    es: 'Versión web del currículum · también en PDF',
    en: 'Web version of the résumé · also available as PDF',
  },

  cvProfileTitle: { es: 'Perfil', en: 'Profile' },
  cvProfileP1: {
    es: 'Técnico de soporte informático junior con experiencia en gestión de incidencias y soporte N1 en entorno empresarial.',
    en: 'Junior IT support technician with experience in incident management and L1 support in a corporate environment.',
  },
  cvProfileP2: {
    es: 'Formación en sistemas microinformáticos y redes, con conocimientos en Active Directory, servicios de red (DNS, DHCP) y entornos Windows.',
    en: 'Training in computer systems and networking, with knowledge of Active Directory, network services (DNS, DHCP) and Windows environments.',
  },
  cvProfileP3: {
    es: 'Acostumbrado a trabajar con usuarios finales, documentar incidencias y colaborar con otros departamentos técnicos para la resolución de problemas.',
    en: 'Used to working with end users, documenting incidents and collaborating with other technical departments to resolve problems.',
  },

  cvLangTitle: { es: 'Idiomas', en: 'Languages' },
  cvLangEnglish: { es: 'Inglés', en: 'English' },

  cvContactTitle: { es: 'Contacto', en: 'Contact' },

  cvExperienceTitle: { es: 'Experiencia laboral', en: 'Work experience' },
  cvJobTitle: {
    es: 'Técnico de Soporte IT – Gestión de Incidencias (Helpdesk N1)',
    en: 'IT Support Technician – Incident Management (Helpdesk L1)',
  },
  cvJobPlace: { es: 'Centribal', en: 'Centribal' },
  cvJobDates: { es: 'Marzo 2024 – Junio 2025', en: 'March 2024 – June 2025' },
  cvJobDuties: { es: 'Funciones:', en: 'Key duties:' },
  cvJobF1: {
    es: 'Gestión y resolución de incidencias informáticas mediante sistema de ticketing.',
    en: 'Managing and resolving IT incidents through a ticketing system.',
  },
  cvJobF2: {
    es: 'Soporte técnico de primer nivel a usuarios en entorno Windows.',
    en: 'L1 technical support to users on Windows.',
  },
  cvJobF3: {
    es: 'Resolución de incidencias de hardware y software.',
    en: 'Resolving hardware and software incidents.',
  },
  cvJobF4: {
    es: 'Gestión básica de Active Directory (usuarios y permisos).',
    en: 'Basic Active Directory administration (users and permissions).',
  },
  cvJobF5: {
    es: 'Soporte en incidencias de red, impresoras y accesos.',
    en: 'Support for network, printer and access incidents.',
  },
  cvJobF6: {
    es: 'Documentación de incidencias y soluciones aplicadas.',
    en: 'Documenting incidents and the solutions applied.',
  },
  cvJobF7: {
    es: 'Colaboración con otros departamentos técnicos para la detección de problemas recurrentes.',
    en: 'Collaborating with other technical departments to spot recurring problems.',
  },

  cvEducationTitle: { es: 'Formación', en: 'Education' },
  cvEdu1Title: {
    es: 'Grado superior en Desarrollo de aplicaciones web',
    en: 'Higher National Diploma in Web Application Development',
  },
  cvEdu1Place: { es: 'IES El Cañaveral · 2024 – actualidad', en: 'IES El Cañaveral · 2024 – present' },
  cvEdu2Title: {
    es: 'Grado medio en Sistemas microinformáticos y redes',
    en: 'Intermediate Vocational Training in Computer Systems and Networking',
  },
  cvEdu2Place: { es: 'IES El Cañaveral · 2022 – 2024', en: 'IES El Cañaveral · 2022 – 2024' },

  cvSkillsTitle: { es: 'Competencias técnicas', en: 'Technical skills' },
  cvSkillsSystems: { es: 'Sistemas y redes', en: 'Systems and networking' },
  cvSkillsSupport: { es: 'Soporte IT y hardware', en: 'IT support and hardware' },
  cvSkillNet: { es: 'Conectividad de red', en: 'Network connectivity' },
  cvSkillPrinters: { es: 'Impresoras de red', en: 'Network printers' },
  cvSkillTicket: {
    es: 'Gestión de incidencias y ticketing',
    en: 'Incident and ticket management',
  },
  cvSkillUsers: { es: 'Atención a usuarios finales', en: 'End-user support' },
  cvSkillDocs: { es: 'Documentación técnica', en: 'Technical documentation' },
  cvSkillFix: {
    es: 'Diagnóstico y resolución de averías',
    en: 'Fault diagnosis and repair',
  },
  cvSkillInstall: {
    es: 'Instalación y configuración de equipos',
    en: 'Equipment installation and configuration',
  },
  cvSkillHw: { es: 'Hardware y software', en: 'Hardware and software' },

  /* --- Projects --------------------------------------------------------- */
  titleProjects: { es: 'Proyectos', en: 'Projects' },
  projectsNote: {
    es: '{total} proyectos · {featured} destacados con ficha técnica',
    en: '{total} projects · {featured} featured with a technical brief',
  },
  filtersLabel: { es: 'Filtrar:', en: 'Filter:' },
  chipAll: { es: 'Todos', en: 'All' },
  catFrontend: { es: 'Frontend', en: 'Frontend' },
  catBackend: { es: 'Backend y datos', en: 'Backend & data' },
  catApi: { es: 'SPA y APIs', en: 'SPA & APIs' },
  catGame: { es: 'Juegos', en: 'Games' },
  catCreative: { es: 'Creativo', en: 'Creative' },
  catTool: { es: 'Herramientas', en: 'Tools' },
  searchLabel: { es: 'Buscar proyecto o tecnología', en: 'Search project or technology' },
  searchPlaceholder: { es: 'React, Java, API…', en: 'React, Java, API…' },
  emptyTitle: {
    es: 'Ningún proyecto coincide con ese filtro.',
    en: 'No project matches that filter.',
  },
  emptyDesc: {
    es: 'Prueba con otra categoría o borra la búsqueda.',
    en: 'Try another category or clear the search.',
  },
  clearFilters: { es: 'Borrar filtros', en: 'Clear filters' },
  journeyTitle: { es: 'Recorrido', en: 'Journey' },
  journeyNote: {
    es: 'De resolver incidencias a construir las herramientas',
    en: 'From fixing incidents to building the tools',
  },
  journeyTagIt: { es: 'soporte', en: 'support' },
  journeyTagDev: { es: 'desarrollo', en: 'development' },
  journeyTagBranch: { es: 'nueva rama · desarrollo', en: 'new branch · development' },
  journeyTagMerge: { es: 'merge · soporte → desarrollo', en: 'merge · support → development' },
  journeyTagHead: { es: 'HEAD · desarrollo', en: 'HEAD · development' },
  journeyProjectsLabel: { es: 'Proyectos de esta etapa', en: 'Projects from this stage' },
  journeyOpenProject: { es: 'Abrir la ficha técnica de {name}', en: 'Open the technical brief for {name}' },

  archiveTitle: { es: 'Más proyectos y experimentos', en: 'More projects and experiments' },
  archiveNote: {
    es: 'Piezas creativas, juegos y herramientas — todos con código público.',
    en: 'Creative pieces, games and tools — all with public code.',
  },
  linkLive: { es: 'Ver en vivo', en: 'View live' },
  linkCode: { es: 'Código', en: 'Code' },
  cardDetails: { es: 'Ficha técnica', en: 'Technical brief' },
  cardDetailsLabel: { es: 'Ficha técnica de {title}', en: 'Technical brief for {title}' },
  dialogClose: { es: 'Cerrar ficha', en: 'Close brief' },
  dialogHighlights: { es: 'Lo más destacado', en: 'Highlights' },
  dialogStack: { es: 'Tecnologías', en: 'Tech stack' },
  linkSchema: { es: 'Ver esquema', en: 'View schema' },
  linkDataModel: { es: 'Ver modelo de datos', en: 'View data model' },
  linkRepoOnly: { es: 'Ver repositorio', en: 'View repository' },
  viewAllRepos: { es: 'Ver todos los repositorios en GitHub', en: 'See every repository on GitHub' },
  resultsLabel: { es: 'Mostrando {n} de {total}', en: 'Showing {n} of {total}' },

  /* --- Stack ------------------------------------------------------------ */
  titleStack: { es: 'Tecnologías', en: 'Tech stack' },
  stackNote: {
    es: 'Lo que uso en el día a día y lo que estoy aprendiendo.',
    en: 'What I use day to day and what I am learning.',
  },
  stackFrontend: { es: 'Frontend', en: 'Frontend' },
  stackLanguages: { es: 'Lenguajes', en: 'Languages' },
  stackBackend: { es: 'Backend y datos', en: 'Backend & data' },
  stackTools: { es: 'Herramientas y flujo', en: 'Tools & workflow' },
  stackLearningTitle: { es: 'Aprendiendo ahora', en: 'Currently learning' },
  stackLearningNote: {
    es: 'React a fondo, Java y patrones de backend, y accesibilidad web (WCAG).',
    en: 'React in depth, Java and backend patterns, and web accessibility (WCAG).',
  },

  /* --- Contact ---------------------------------------------------------- */
  titleContact: { es: 'Contacto', en: 'Contact' },
  contactDesc: {
    es: '¿Buscas a alguien que entienda tanto el ticket como el código que lo evita? Hablemos.',
    en: 'Looking for someone who understands both the ticket and the code that prevents it? Let us talk.',
  },
  contactCta: { es: 'Escríbeme un correo', en: 'Send me an email' },
  contactCopyEmail: { es: 'Copiar correo', en: 'Copy email' },
  contactCopied: { es: 'Correo copiado', en: 'Email copied' },
  contactCopyFailed: {
    es: 'Copia el correo manualmente',
    en: 'Please copy the address manually',
  },
  labelEmail: { es: 'Correo', en: 'Email' },
  labelLinkedin: { es: 'LinkedIn', en: 'LinkedIn' },
  labelGithub: { es: 'GitHub', en: 'GitHub' },
  contactLocationLabel: { es: 'Ubicación', en: 'Location' },
  contactLocationValue: { es: 'Madrid, España — remoto', en: 'Madrid, Spain — remote' },

  /* --- Footer ----------------------------------------------------------- */
  footerBuilt: {
    es: 'HTML, CSS y JavaScript sin frameworks ni dependencias',
    en: 'HTML, CSS and JavaScript — no frameworks, no dependencies',
  },
  footerRights: { es: '© {year} Alejandro Prieto Díez', en: '© {year} Alejandro Prieto Díez' },
  footerSource: { es: 'Código de este portfolio', en: 'Source of this portfolio' },
  footerTop: { es: 'Volver arriba', en: 'Back to top' },
};
