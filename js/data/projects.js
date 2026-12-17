/**
 * Every public project, in one place.
 *
 * `tier: 'featured'` renders a card in the projects grid (full brief in a dialog);
 * `spotlight: n` lifts a featured project into the large cards above the grid,
 *   ordered by n — keep it to the four or five strongest projects;
 * `coverFocus` (optional, spotlight only) is the CSS object-position used when
 *   the tall spotlight cover crops the screenshot; the default is 'center top';
 * `tier: 'archive'` renders a compact row in the "more projects" list.
 *
 * To add a project: copy an entry, point `repo` at the GitHub repository name
 * and fill in the copy. To hide one without deleting it, set `hidden: true`.
 *
 * Sources of truth for the metadata: github.com/AlejandroPD05 repositories and
 * their live GitHub Pages / Vercel deployments.
 */

import { localized } from '../i18n/i18n.js';

export const GITHUB_USER = 'AlejandroPD05';
export const GITHUB_PROFILE = `https://github.com/${GITHUB_USER}`;

const repoUrl = (name) => `https://github.com/${GITHUB_USER}/${name}`;
const pagesUrl = (name) => `https://${GITHUB_USER.toLowerCase()}.github.io/${name}/`;

/**
 * Filter categories. `order` drives the chip order in the filter bar.
 */
export const categories = [
  { id: 'frontend', labelKey: 'catFrontend', order: 1 },
  { id: 'backend', labelKey: 'catBackend', order: 2 },
  { id: 'api', labelKey: 'catApi', order: 3 },
  { id: 'game', labelKey: 'catGame', order: 4 },
  { id: 'creative', labelKey: 'catCreative', order: 5 },
  { id: 'tool', labelKey: 'catTool', order: 6 },
];

export const projects = [
  /* --------------------------------------------------------------------- */
  /* Featured                                                              */
  /* --------------------------------------------------------------------- */
  {
    id: 'ultraclean',
    ticket: '019',
    tier: 'featured',
    year: 2026,
    language: 'CSS · JavaScript',
    categories: ['frontend', 'tool'],
    repo: repoUrl('spicetify-ultraclean'),
    image: 'assets/projects/ultraclean.webp',
    title: { es: 'UltraClean — tema para Spotify con Spicetify', en: 'UltraClean — a Spotify theme for Spicetify' },
    kicker: {
      es: 'CSS + JavaScript · tema de Spicetify con Inicio plegable',
      en: 'CSS + JavaScript · Spicetify theme with a collapsible Home',
    },
    summary: {
      es: 'Tema para el Spotify de escritorio, aplicado con Spicetify, que lo reduce a lo esencial: superficies planas, sin degradados ni sombras y un solo color de acento en lugar del verde. En Inicio, cada sección se queda en un botón con su título y se despliega al pulsarlo; con todo plegado, los accesos rápidos crecen hasta llenar la ventana. Trae diez paletas, incluye la ficha para el Marketplace de Spicetify y también se instala a mano. Probado con Spotify 1.3.11 y Spicetify 2.46.7; como Spotify cambia a menudo los nombres de sus clases, una actualización puede descolocar alguna parte. No tiene pruebas automáticas.',
      en: 'A theme for desktop Spotify, applied through Spicetify, that strips it back: flat surfaces, no gradients or shadows, and a single accent colour instead of the green. On Home, every section collapses into a button with its title and opens when pressed; with everything collapsed, the shortcut cards grow to fill the window. It ships ten palettes, includes the listing file for the Spicetify Marketplace and can also be installed by hand. Tested with Spotify 1.3.11 and Spicetify 2.46.7; Spotify often renames its classes, so an update can knock part of it out of place. It has no automated tests.',
    },
    highlights: {
      es: [
        'Reasigna los tokens de color de Encore, el sistema de diseño de Spotify, a las variables de la paleta: un solo acento, sin degradados ni sombras, y las cabeceras ya no se tiñen con el color de la portada',
        'Diez paletas (dos oscuras monocromas, seis oscuras con un acento y dos claras monocromas): el texto principal contrasta al menos 13,4:1 con el fondo y el secundario al menos 5,1:1',
        'Un script pliega cada sección de Inicio en un botón con aria-pressed, recuerda en localStorage cuáles quedaron abiertas y agrupa los cambios del DOM en un solo requestAnimationFrame',
        'Con todo plegado, prueba 1, 2 y 3 filas y se queda con la que deja los accesos rápidos más grandes; un ResizeObserver lo recalcula al cambiar el tamaño de la ventana',
        'Ficha para el Marketplace de Spicetify con theme.js servido desde GitHub Pages, e instalación, actualización y desinstalación a mano documentadas para Windows, macOS y Linux',
      ],
      en: [
        'Remaps the colour tokens of Encore, Spotify’s design system, to the palette’s variables: a single accent, no gradients or shadows, and headers no longer tinted with the cover colour',
        'Ten palettes (two monochrome dark, six dark with one accent and two monochrome light): body text contrasts at least 13.4:1 with the background and secondary text at least 5.1:1',
        'A script collapses every Home section into a button with aria-pressed, remembers in localStorage which ones were left open and batches DOM changes into a single requestAnimationFrame',
        'With everything collapsed, it tries one, two and three rows and keeps whichever gives the largest shortcut cards; a ResizeObserver recalculates it when the window is resized',
        'Spicetify Marketplace listing with theme.js served from GitHub Pages, plus documented manual install, update and removal for Windows, macOS and Linux',
      ],
    },
    stack: ['CSS', 'JavaScript', 'Spicetify', 'CSS custom properties', 'MutationObserver', 'ResizeObserver'],
  },
  {
    id: 'libreria-alba',
    ticket: '018',
    tier: 'featured',
    spotlight: 3,
    year: 2026,
    language: 'TypeScript',
    categories: ['frontend', 'api'],
    repo: repoUrl('libreria-alba'),
    demo: 'https://libreria-alba.web.app',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/libreria-alba.webp',
    title: { es: 'La librería de Alba — diario de lectura', en: 'La librería de Alba — reading journal' },
    kicker: {
      es: 'React 19 + Firebase · libro 3D y sin conexión',
      en: 'React 19 + Firebase · 3D book & offline',
    },
    summary: {
      es: 'Biblioteca personal hecha a medida para una lectora real: estanterías de madera con los lomos de sus libros, ficha con un libro 3D que se gira, registro de páginas, cronómetro, calendario, estadísticas y cuaderno de citas. Al escribir un título o un ISBN, rellena la ficha con datos de Open Library, Google Books y Wikipedia; si una fuente no tiene un dato, lo deja vacío en lugar de inventarlo. Se instala como app, funciona sin conexión y se sincroniza entre dispositivos. Se puede probar sin crear cuenta. La interfaz está en español.',
      en: 'A personal library built to order for one real reader: wooden shelves lined with the spines of her books, a book page with a 3D volume you can turn, page logging, a timer, a calendar, statistics and a notebook for quotes. Type a title or an ISBN and it fills in the record from Open Library, Google Books and Wikipedia; when a source lacks a value, the field stays empty instead of being made up. It installs as an app, works offline and syncs across devices. You can try it without an account. The interface is in Spanish.',
    },
    highlights: {
      es: [
        'Sincronización por diferencias con Firestore: solo se escriben los documentos y campos que cambian, los registros de lectura se fusionan entre dispositivos y las reglas limitan a cada persona a sus propios datos',
        'Búsqueda en dos catálogos a la vez que junta ediciones repetidas, prioriza las que están en español y, si hay dudas con la portada, enseña las parecidas para elegir',
        'El libro sale de su estante y vuela hasta la ficha 3D con View Transitions y Web Animations; hay un ajuste propio para reducir el movimiento',
        'Cuatro temas visuales con modo claro y oscuro, y un carné con 40 logros calculados a partir de los datos que desbloquean adornos, marcapáginas y acabados de lomo',
        'App instalable con Workbox: abre sin conexión y avisa de cada versión nueva sin recargar por su cuenta',
      ],
      en: [
        'Diff-based sync with Firestore: only the documents and fields that change are written, reading logs merge across devices, and security rules restrict each person to their own data',
        'Searches two catalogues at once, merges duplicate editions, puts Spanish ones first and, when a cover is uncertain, shows similar ones to pick from',
        'Books leave their shelf and fly into the 3D view using View Transitions and Web Animations, with an in-app setting to reduce motion',
        'Four visual themes in light and dark mode, plus a reader card with 40 achievements computed from the data that unlock ornaments, bookmarks and spine finishes',
        'Installable app built on Workbox: opens offline and announces each new version without reloading on its own',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Firebase Auth', 'Firestore', 'PWA', 'Workbox', 'View Transitions API', 'CSS 3D'],
  },
  {
    id: 'sushiduo',
    ticket: '017',
    tier: 'featured',
    spotlight: 4,
    year: 2026,
    language: 'TypeScript',
    categories: ['frontend', 'backend', 'creative'],
    repo: repoUrl('sushiduo'),
    demo: 'https://sushiduo-d13cd.web.app',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/sushiduo.webp',
    title: { es: 'sushiDuo — duelo de sushi para dos', en: 'sushiDuo — a sushi duel for two' },
    kicker: {
      es: 'React 19 + Firebase · PWA en tiempo real con una caja de sushi en 3D',
      en: 'React 19 + Firebase · realtime PWA with a 3D sushi box',
    },
    summary: {
      es: 'PWA privada para dos personas que cuentan, cada una desde su móvil, cuántas piezas de sushi comen. El marcador se sincroniza en tiempo real, una caja 3D se vacía con cada pieza y cada comida queda guardada como una etiqueta ilustrada con sus propios datos. Sin conexión se puede seguir contando: lo pendiente se guarda en el móvil y se envía al volver la red. Cada espacio admite exactamente a dos personas.',
      en: 'A private PWA for two people who count, each on their own phone, how many sushi pieces they eat. The score syncs in real time, a 3D box empties with every piece and each meal is kept as an illustrated label drawn from its own data. Counting keeps working offline: pending taps are stored on the phone and sent once the network is back. Each space holds exactly two people.',
    },
    highlights: {
      es: [
        'Sin servidor propio: el cliente escribe con transacciones de Firestore y unas reglas de seguridad estrictas validan cada cambio: el marcador solo avanza pieza a pieza, con su operación registrada, y nadie puede entrar en un espacio ajeno',
        'Cada toque lleva un identificador único: los reintentos y la cola sin conexión nunca cuentan una pieza dos veces',
        'Escena en Three.js con piezas modeladas en Blender mediante un script de Python, animada con GSAP y con alternativa para movimiento reducido',
        '44 pruebas unitarias, 44 de reglas y escrituras contra los emuladores de Firebase y 29 de Playwright con dos usuarios a la vez',
      ],
      en: [
        'No custom server: the client writes through Firestore transactions and strict security rules validate every change: the score only moves piece by piece, each with its recorded operation, and nobody can enter someone else’s space',
        'Every tap carries a unique id: retries and the offline queue never count a piece twice',
        'Three.js scene with pieces modelled in Blender through a Python script, animated with GSAP and with a reduced-motion alternative',
        '44 unit tests, 44 rules and write tests against the Firebase emulators and 29 Playwright tests with two simultaneous users',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Firebase Auth', 'Firestore', 'Three.js', 'GSAP', 'Blender', 'PWA', 'Vitest', 'Playwright'],
  },
  {
    id: 'teamfinder',
    ticket: '016',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript · SQL',
    categories: ['frontend', 'backend'],
    repo: repoUrl('teamFinder'),
    demo: 'https://teamfinder-seven.vercel.app',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/teamfinder.webp',
    title: { es: 'TeamFinder — compañeros para VALORANT, CS2 y Apex (beta)', en: 'TeamFinder — teammates for VALORANT, CS2 and Apex (beta)' },
    kicker: {
      es: 'Next.js 16 + Supabase · perfiles, grupos y chat en tiempo real',
      en: 'Next.js 16 + Supabase · profiles, groups and realtime chat',
    },
    summary: {
      es: 'Web para encontrar gente con la que jugar en equipo en VALORANT, Counter-Strike 2 y Apex Legends. Cada jugador describe su rango, roles, personajes, modos, idiomas y horarios, y decide quién ve cada dato. Se buscan jugadores con filtros combinables, se crean grupos con solicitudes para unirse, se coordina la partida en un chat de grupo en tiempo real y, al terminar, cada miembro deja karma a sus compañeros. Además incluye mensajes privados, Clip Zone, ranking semanal y versión en inglés, con bloqueo, denuncias y panel de moderación. El rango lo introduce el jugador: no hay integración con las API de los juegos.',
      en: 'A site to find people to team up with in VALORANT, Counter-Strike 2 and Apex Legends. Each player describes their rank, roles, characters, modes, languages and schedule, and decides who sees each field. Players are found with combinable filters, groups take join requests, the match is coordinated in a realtime group chat and, afterwards, members leave karma for each other. It adds private messages, Clip Zone, a weekly ranking and an English version, plus blocking, reports and a moderation panel. Ranks are self-reported: there is no integration with the games’ APIs.',
    },
    highlights: {
      es: [
        'Privacidad por campo resuelta en la base de datos: las tablas solo las lee su dueño y el resto consulta vistas que ocultan cada dato según quién mira, así que filtrar por un campo oculto nunca revela a nadie',
        'Grupos con plazas garantizadas por funciones de PostgreSQL con bloqueo de fila: dos aceptaciones simultáneas para la última plaza no pueden pasarse del cupo, y hay un test que lo demuestra',
        'Chat con Supabase Realtime limitado a miembros por RLS, límites anti-spam, bloqueo bidireccional, denuncias con copia del mensaje y karma de una valoración por compañero',
        '280 pruebas Vitest (unitarias y de RLS contra Postgres local) y 80 de Playwright que se ejecutan en escritorio y móvil, con auditoría WCAG A/AA automática; CI en GitHub Actions y despliegue en Vercel',
      ],
      en: [
        'Per-field privacy enforced in the database: tables are owner-only and everyone else reads views that mask each field by viewer, so filtering on a hidden field never reveals anyone',
        'Group slots guaranteed by PostgreSQL functions with row locks: two simultaneous accepts for the last slot cannot overfill a group, and a test proves it',
        'Supabase Realtime chat restricted to members by RLS, anti-spam limits, two-way blocking, reports that snapshot the message and one karma vote per teammate',
        '280 Vitest tests (unit and RLS against local Postgres) and 80 Playwright tests run on both desktop and mobile, with automated WCAG A/AA audits; CI on GitHub Actions and deployed on Vercel',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'PostgreSQL', 'Realtime', 'next-intl', 'Zod', 'Vitest', 'Playwright', 'Vercel'],
  },
  {
    id: 'sensconverter',
    ticket: '015',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript · SQL',
    categories: ['frontend', 'backend', 'tool'],
    repo: repoUrl('sensconverter'),
    demo: 'https://sensicore-zeta.vercel.app',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/sensconverter.webp',
    title: { es: 'SensConverter — conversor de sensibilidad', en: 'SensConverter — mouse sensitivity converter' },
    kicker: {
      es: 'Next.js 16 + Neon · cm/360, FOV real y miras',
      en: 'Next.js 16 + Neon · cm/360, real FOV & scopes',
    },
    summary: {
      es: 'Conversor de sensibilidad de ratón entre shooters basado en el cm/360 como referencia física. Convierte el FOV de cada juego al que se ve en tu monitor, ofrece distancia 360°, focal length y distancia de monitor horizontal o vertical, y calcula las miras solo donde hay un modelo con fuente. Funciona sin cuenta; con cuenta guarda perfiles en Postgres sobre Neon. Si un dato no está verificado, lo dice en lugar de inventarlo.',
      en: 'A mouse sensitivity converter for shooters built on cm/360 as the physical reference. It turns each game’s FOV into what your monitor actually shows, offers 360° distance, focal length and horizontal or vertical monitor distance, and only computes scopes where a sourced model exists. It works without an account; signing in saves profiles to Postgres on Neon. When a value is not verified, it says so instead of making it up.',
    },
    highlights: {
      es: [
        'Motor de conversión aislado y registro de juegos por datos: cada constante, convención de FOV y modelo de zoom lleva su fuente y su estado de verificación',
        'Cuentas opcionales con Neon Auth tras un proxy en el propio dominio, perfiles con RLS y borrado de cuenta mediante una función security definer; ninguna URL ni secreto de Neon llega al navegador',
        '46 pruebas Vitest y 50 de Playwright en escritorio, móvil y sin backend, incluido el aislamiento RLS entre usuarios; desplegado en Vercel',
      ],
      en: [
        'Isolated conversion engine and a data-driven game registry: every constant, FOV convention and zoom model carries its source and verification status',
        'Optional accounts with Neon Auth behind a same-origin proxy, RLS-protected profiles and account deletion through a security definer function; no Neon URL or secret ever reaches the browser',
        '46 Vitest and 50 Playwright tests across desktop, mobile and a no-backend build, including cross-user RLS isolation; deployed on Vercel',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Neon', 'Neon Auth', 'PostgreSQL', 'Zod', 'Vitest', 'Playwright', 'Vercel'],
  },
  {
    id: 'atlas',
    ticket: '014',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript',
    categories: ['frontend', 'api'],
    repo: repoUrl('atlas'),
    demo: 'https://atlas-explorador.pages.dev',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/atlas.webp',
    title: { es: 'ATLAS — explorador de rutas y lugares', en: 'ATLAS — routes and places explorer' },
    kicker: {
      es: 'React + MapLibre GL · satélite, rutas y lugares',
      en: 'React + MapLibre GL · satellite, routes & places',
    },
    summary: {
      es: 'Explorador cartográfico en español sobre MapLibre GL: satélite realista con relieve 3D, búsqueda de lugares reales de OpenStreetMap, fichas con los datos publicados, planificación de rutas en coche con OSRM y radio de puntos de interés con Overpass. Cuando una fuente no puede dar un dato, la interfaz lo dice en lugar de inventarlo.',
      en: 'A Spanish-language map explorer built on MapLibre GL: realistic satellite imagery with 3D terrain, search over real OpenStreetMap places, detail sheets with published data, OSRM driving routes and a points-of-interest radius via Overpass. When a source cannot provide a value, the interface says so instead of making it up.',
    },
    highlights: {
      es: [
        'Mapa satelital con relieve 3D, etiquetas y estilos vectoriales alternativos sobre MapLibre GL, con proveedores configurables y atribución siempre visible',
        'Búsqueda real en Nominatim a una petición por segundo, rutas OSRM con hasta cuatro paradas reordenables y exportación a GPX y GeoJSON',
        '74 pruebas Vitest sobre geografía, cámara y serialización, desplegado en Cloudflare Pages con CSP estricta, fallback de SPA y caché inmutable',
      ],
      en: [
        'Satellite map with 3D terrain, labels and alternative vector styles on MapLibre GL, with configurable providers and attribution always visible',
        'Real Nominatim search at one request per second, OSRM routes with up to four reorderable stops and GPX/GeoJSON export',
        '74 Vitest tests covering geography, camera and serialisation, deployed to Cloudflare Pages with a strict CSP, SPA fallback and immutable caching',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'MapLibre GL', 'Zustand', 'OSRM', 'Nominatim', 'Overpass', 'Vitest', 'Cloudflare Pages'],
  },
  {
    id: 'atalaya',
    ticket: '013',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript · Canvas 2D',
    categories: ['frontend', 'creative'],
    repo: repoUrl('atalaya'),
    demo: pagesUrl('atalaya'),
    demoLabelKey: 'linkLive',
    image: 'assets/projects/atalaya.webp',
    title: { es: 'Atalaya — observatorio anual de disponibilidad', en: 'Atalaya — annual availability observatory' },
    kicker: {
      es: 'React + Canvas 2D · un año, torre a torre',
      en: 'React + Canvas 2D · a year, tower by tower',
    },
    summary: {
      es: 'Un observatorio anual para Centinela que convierte 365 días de monitorización en un skyline isométrico. La altura mide el p95, el color el estado del servicio y los faros coral marcan incidencias; calendario, inspector y línea del año permiten pasar del año completo al detalle de un día sin perder contexto. Demo determinista, bilingüe, con temas claro/oscuro y accesibilidad AA.',
      en: 'An annual observatory for Centinela that turns 365 days of monitoring into an isometric skyline. Height encodes p95 latency, colour encodes aggregate service state and coral beacons mark incidents; calendar, inspector and year rail move from the full year to a single day without losing context. A deterministic bilingual demo with light/dark themes and AA accessibility.',
    },
    highlights: {
      es: [
        'Renderer isométrico propio sobre Canvas 2D: 365 torres en una cuadrícula 31 × 12, escala robusta de p95, orden de pintado por profundidad y hit testing por tapa y caras',
        'Tres formas de recorrer el mismo año —skyline, calendario con roving tabindex y rail nativo— con reproducción, inspector e incidencias en UTC',
        '39 pruebas Vitest, snapshot determinista verificable por hash y Lighthouse 1,00 en accesibilidad, buenas prácticas y SEO en tres estados',
      ],
      en: [
        'A custom Canvas 2D isometric renderer: 365 towers on a 31 × 12 grid, a robust p95 scale, depth-sorted painting and top/face hit testing',
        'Three ways through the same year — skyline, roving-tabindex calendar and native range rail — with playback, inspector and incidents in UTC',
        '39 Vitest tests, a deterministic hash-verifiable snapshot and Lighthouse 1.00 for accessibility, best practices and SEO across three states',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Canvas 2D', 'CSS', 'Vitest', 'GitHub Pages'],
  },
  {
    id: 'modulo-ms01',
    ticket: '012',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript',
    categories: ['creative', 'frontend'],
    repo: repoUrl('modulo-ms01'),
    demo: pagesUrl('modulo-ms01'),
    demoLabelKey: 'linkLive',
    image: 'assets/projects/modulo.webp',
    title: { es: 'MÓDULO MS-01 — sintetizador polifónico', en: 'MÓDULO MS-01 — polyphonic synthesizer' },
    kicker: {
      es: 'React + Web Audio API · sintetizador de bolsillo',
      en: 'React + Web Audio API · pocket synthesizer',
    },
    summary: {
      es: 'Un sintetizador polifónico de ocho voces que vive en el navegador y se presenta como un módulo de hardware de sobremesa. Dos osciladores, filtro, envolvente ADSR, delay, presets, teclado, demo, grabación y MIDI; todo el sonido se genera en tiempo real, sin samples ni backend.',
      en: 'An eight-voice polyphonic synthesizer that lives in the browser and presents itself as a desktop hardware module. Two oscillators, filter, ADSR envelope, delay, presets, keyboard, demo, recording and MIDI; all sound is generated in real time, with no samples or backend.',
    },
    highlights: {
      es: [
        'Motor propio sobre Web Audio API: 8 voces con robo de la nota más antigua, dos osciladores, filtro biquad, ADSR, delay, compresor y analizador',
        'Interfaz 2.5D en React con perillas accesibles por teclado, dos octavas, seis presets, demo integrada y grabación de la salida master',
        'Patches compartibles comprimidos en la URL, MIDI opcional y 10 pruebas Vitest sobre el motor y el modelo de parámetros',
      ],
      en: [
        'A custom Web Audio API engine: 8 voices with oldest-note stealing, two oscillators, biquad filter, ADSR, delay, compressor and analyser',
        'A 2.5D interface in React with keyboard-accessible knobs, two octaves, six presets, a built-in demo and master output recording',
        'Shareable patches compressed into the URL, optional MIDI and 10 Vitest tests covering the engine and parameter model',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'Web Audio API', 'CSS', 'Vitest', 'GitHub Pages'],
  },
  {
    id: 'centinela',
    ticket: '011',
    tier: 'featured',
    spotlight: 2,
    coverFocus: 'left top',
    year: 2026,
    language: 'TypeScript · SQL',
    categories: ['backend', 'frontend', 'api'],
    repo: repoUrl('centinela'),
    demo: 'https://centinela-lake.vercel.app/status/demo',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/centinela.webp',
    title: { es: 'Centinela — monitorización de uptime', en: 'Centinela — uptime monitoring' },
    kicker: {
      es: 'Fastify + PostgreSQL · status page pública',
      en: 'Fastify + PostgreSQL · public status page',
    },
    summary: {
      es: 'Plataforma de monitorización auto-alojada que vigila todos mis proyectos desplegados: checks HTTP y TCP, histórico contable, incidencias con línea de tiempo, caducidad de certificados SSL y latidos de entrada. Incluye panel de operador, status page pública con avisos en vivo, insignias SVG para los READMEs y un servidor MCP para preguntar el estado desde un asistente.',
      en: 'A self-hosted monitoring platform watching over every project I deploy: HTTP and TCP checks, accountable history, incidents with a timeline, SSL certificate expiry and inbound heartbeats. It includes an operator panel, a public status page with live updates, SVG badges for READMEs and an MCP server so an assistant can query the status.',
    },
    highlights: {
      es: [
        'Motor de checks con la guarda SSRF pegada al socket y cola de trabajo con SKIP LOCKED: varias instancias se reparten los checks sin pisarse',
        'Avisos en vivo con LISTEN/NOTIFY y SSE, status page pública, insignias SVG y widget embebible servidos desde un solo origen',
        '191 pruebas de API y MCP más 4 de extremo a extremo con servidor víctima sobre PostgreSQL real, y una semilla reproducible con 90 días de histórico',
      ],
      en: [
        'Check engine with the SSRF guard pinned to the socket and a SKIP LOCKED work queue: several instances share the checks without stepping on each other',
        'Live updates over LISTEN/NOTIFY and SSE, a public status page, SVG badges and an embeddable widget — all served from a single origin',
        '191 API and MCP tests plus 4 end-to-end ones with a victim server against a real PostgreSQL, and a reproducible seed with 90 days of history',
      ],
    },
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Drizzle', 'React 19', 'Tailwind CSS v4', 'SSE', 'Playwright', 'MCP', 'Docker'],
  },
  {
    id: 'dinodle',
    ticket: '010',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript · SQL',
    categories: ['frontend', 'backend', 'game'],
    repo: repoUrl('dinodle'),
    demo: 'https://dinodle.vercel.app/',
    image: 'assets/projects/dinodle.webp',
    title: { es: 'Dinodle — el dinosaurio del día', en: 'Dinodle — the daily dinosaur' },
    kicker: { es: 'React + Supabase · sprites procedurales', en: 'React + Supabase · procedural sprites' },
    summary: {
      es: 'Un dinosaurio secreto cada día: búscalo por nombre, compara cinco pistas por intento y añádelo a tu DinoDex, o reta a otra persona a un duelo 1v1 en tiempo real. Detrás del juego hay un estudio procedural que dibuja el sprite de pixel art de los 288 dinosaurios — seis animaciones cada uno — y una galería pública para explorarlos, animarlos y descargarlos.',
      en: 'A secret dinosaur every day: search for it by name, compare five clues per guess and add it to your DinoDex, or take someone on in a realtime 1v1 duel. Behind the game sits a procedural studio that draws a pixel-art sprite for each of the 288 dinosaurs — six animations each — plus a public gallery to browse, animate and download them.',
    },
    highlights: {
      es: [
        'Estudio de sprites determinista en Node: 288 dinosaurios con seis animaciones, encoder GIF89a propio sin dependencias y verificación automática de márgenes y determinismo',
        'El dinosaurio del día nunca llega al navegador: las pistas se calculan en Edge Functions con la service role y el cliente solo ve políticas de lectura',
        'Juego completo con intentos ilimitados, rachas, DinoDex y perfil, más DinoDuel: duelos 1v1 por código de sala en los que PostgreSQL valida tiempo, intentos y ganador',
      ],
      en: [
        'A deterministic sprite studio in Node: 288 dinosaurs with six animations, a hand-rolled dependency-free GIF89a encoder and automated margin and determinism checks',
        'The daily dinosaur never reaches the browser: clues are computed in Edge Functions with the service role, while the client only sees read-only policies',
        'A complete game with unlimited guesses, streaks, a DinoDex and a profile, plus DinoDuel: room-code 1v1 duels where PostgreSQL validates time, guesses and the winner',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Edge Functions', 'Realtime', 'Vitest'],
  },
  {
    id: 'volta-x1',
    ticket: '009',
    tier: 'featured',
    year: 2026,
    language: 'TypeScript · Python',
    categories: ['creative', 'frontend'],
    repo: repoUrl('volta-x1'),
    demo: pagesUrl('volta-x1'),
    image: 'assets/projects/volta.webp',
    demoLabelKey: 'linkLive',
    title: { es: 'VOLTA X1 — landing de producto con despiece', en: 'VOLTA X1 — product landing with teardown' },
    kicker: { es: 'React + Blender/Cycles · despiece fotográfico guiado por scroll', en: 'React + Blender/Cycles · scroll-driven photographic teardown' },
    summary: {
      es: 'Landing de producto para un ratón gaming ficticio de 45 g. El ratón se modeló en Blender con scripts de Python y la página lo muestra con fotogramas renderizados en Cycles: un giro de 360° que se arrastra y un despiece en seis capas que avanza con el scroll, con hotspots que abren la ficha de cada pieza. La luz RGB de la tira se tiñe en el navegador con una onda multicolor. La página no usa WebGL.',
      en: 'A product landing page for a fictional 45 g gaming mouse. The mouse was modelled in Blender with Python scripts and the page shows it through frames rendered in Cycles: a draggable 360° spin and a six-layer teardown that advances as you scroll, with hotspots that open each part’s spec sheet. The strip’s RGB light is tinted in the browser with a multicolour wave. The page does not use WebGL.',
    },
    highlights: {
      es: [
        'Despiece de seis capas controlado por scroll (GSAP ScrollTrigger), slider o botones, sobre 60 fotogramas de Cycles con la posición de cada hotspot calculada por fotograma',
        'Pipeline en Blender con Python: el modelo, el giro de 72 fotogramas y el despiece se renderizan en dos pasadas (estudio y solo la luz de la tira) que se combinan en un canvas 2D para teñir la luz',
        'Sin WebGL en la página, valores por fotograma fuera de React, carga progresiva de fotogramas, prefers-reduced-motion respetado y 12 pruebas Vitest',
      ],
      en: [
        'Six-layer teardown driven by scroll (GSAP ScrollTrigger), slider or buttons, over 60 Cycles frames with each hotspot’s position computed per frame',
        'Blender pipeline in Python: the model, the 72-frame spin and the teardown are rendered in two passes (studio and strip light only) that are combined on a 2D canvas to tint the light',
        'No WebGL on the page, per-frame values kept out of React, progressive frame loading, reduced-motion support and 12 Vitest tests',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Vite 8', 'GSAP', 'ScrollTrigger', 'Framer Motion', 'Tailwind CSS v4', 'Zustand', 'Canvas 2D', 'Blender', 'Cycles', 'Python', 'Vitest', 'GitHub Pages'],
  },
  {
    id: 'mesa2',
    ticket: '008',
    tier: 'featured',
    spotlight: 1,
    coverFocus: 'left top',
    year: 2026,
    language: 'Java · TypeScript',
    categories: ['backend', 'frontend'],
    repo: repoUrl('mesa2'),
    demo: 'https://mesa2.onrender.com',
    demoLabelKey: 'linkLive',
    image: 'assets/projects/mesa2.webp',
    title: { es: 'Mesa 2.0 — portal de soporte IT', en: 'Mesa 2.0 — IT support portal' },
    kicker: { es: 'Spring Boot + React 19 · autoservicio y helpdesk', en: 'Spring Boot + React 19 · self-service & helpdesk' },
    summary: {
      es: 'Portal de autoservicio y mesa de ayuda completo: centro de conocimiento con feedback, tickets con SLA, bandeja técnica con notas internas, panel de indicadores y administración de la base de conocimiento — React 19 delante y Spring Boot + PostgreSQL detrás. Está en el plan gratuito de Render: el primer acceso puede tardar alrededor de un minuto.',
      en: 'A complete self-service portal and helpdesk: a knowledge centre with feedback, SLA-driven tickets, a support desk with internal notes, a KPI dashboard and knowledge-base administration — React 19 in front, Spring Boot + PostgreSQL behind. It runs on Render’s free tier, so the first visit can take about a minute.',
    },
    highlights: {
      es: [
        'API REST con Spring Boot 3.5 y PostgreSQL: JWT en cookie httpOnly, permisos en la capa de servicio, límite de intentos de login por IP y errores RFC 7807 en un único formato',
        '70 pruebas: 39 JUnit de backend (las de API, con MockMvc sobre las mismas migraciones Flyway que producción) y 31 de Vitest en la SPA',
        'SPA en React 19 + TypeScript con accesibilidad AA, tema claro/oscuro y despliegue en un solo contenedor',
      ],
      en: [
        'REST API on Spring Boot 3.5 and PostgreSQL: JWT in an httpOnly cookie, service-layer permissions, per-IP login attempt limiting and RFC 7807 errors everywhere',
        '70 tests: 39 JUnit backend tests (the API ones run through MockMvc against the same Flyway migrations production uses) and 31 Vitest tests in the SPA',
        'React 19 + TypeScript SPA with AA accessibility, light/dark theme and a single-container deployment',
      ],
    },
    stack: ['Java 21', 'Spring Boot 3.5', 'PostgreSQL', 'Flyway', 'React 19', 'TypeScript', 'TanStack Query', 'JUnit 5', 'Vitest', 'Docker'],
  },
  {
    id: 'cinematch',
    ticket: '007',
    tier: 'featured',
    year: 2026,
    language: 'JavaScript',
    categories: ['api', 'frontend'],
    repo: repoUrl('cinematch'),
    demo: 'https://cinematch-lemon.vercel.app/',
    image: 'assets/projects/cinematch.webp',
    title: { es: 'Cinematch — catálogo de películas y series', en: 'Cinematch — film and series catalogue' },
    kicker: { es: 'React · Google Sheets como base de datos', en: 'React · Google Sheets as a database' },
    summary: {
      es: 'Catálogo privado de películas y series para dos personas, con estética de plataforma de streaming. Google Sheets hace de panel de administración: la web lee la hoja como CSV público y nunca escribe en ella. Muestra la nota de cada persona, la media, rankings, en qué coinciden y en qué no, y gráficas de sus valoraciones.',
      en: 'A private film and series catalogue for two people, with a streaming-platform look. Google Sheets acts as the admin panel: the site reads the sheet as a public CSV and never writes to it. It shows each person’s rating, the average, rankings, where they agree and disagree, and charts of their ratings.',
    },
    highlights: {
      es: [
        'Parser CSV propio tolerante con las cabeceras, notas en varios formatos (7,5 · 7.5/10) y ninguna media inventada cuando falta una nota',
        'Estadísticas, rankings, coincidencias y desacuerdos, y gráficas hechas a mano sin librería (dispersión, evolución, barras y calendario cuando la hoja tiene fechas)',
        'Carátulas desde la hoja o resueltas con TMDB, caché de 10 minutos en la sesión y CSP en Vercel',
      ],
      en: [
        'Hand-written CSV parser tolerant of headers, ratings in several formats (7,5 · 7.5/10) and no made-up average when a rating is missing',
        'Stats, rankings, agreements and disagreements, and hand-built charts with no chart library (scatter, timeline, bars and a calendar when the sheet has dates)',
        'Posters from the sheet or resolved through TMDB, a 10-minute session cache and a CSP on Vercel',
      ],
    },
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'Framer Motion', 'Google Sheets (CSV)', 'TMDB', 'Vercel'],
  },
  {
    id: 'gamestash',
    ticket: '006',
    tier: 'featured',
    year: 2026,
    language: 'JavaScript',
    categories: ['api', 'frontend'],
    repo: repoUrl('GameStash'),
    demo: 'https://gamestash.vercel.app/',
    image: 'assets/projects/gamestash.webp',
    title: { es: 'GameStash — hub de videojuegos', en: 'GameStash — game hub' },
    kicker: { es: 'SPA en JavaScript · API REST de RAWG', en: 'JavaScript SPA · RAWG REST API' },
    summary: {
      es: 'Aplicación de una sola página para explorar videojuegos con la API de RAWG: búsqueda por título, filtros de género, plataforma y orden, paginación y un router por hash escrito a mano.',
      en: 'A single-page app for exploring video games through the RAWG API: title search, genre, platform and ordering filters, pagination and a hand-written hash router.',
    },
    highlights: {
      es: [
        'Búsqueda por título, chips de género multiselección con sugerencias, plataformas, orden y paginación; todo se guarda en el hash, así que cada vista se puede compartir y el botón atrás funciona',
        'Router por hash propio con transiciones GSAP, vistas como funciones async y peticiones cancelables con AbortController',
        'Datos externos escapados antes de tocar el DOM, filtro de contenido adulto y CSP en Vercel; la clave de RAWG llega al navegador, como en cualquier SPA sin backend, y el README lo documenta',
      ],
      en: [
        'Title search, multi-select genre chips with suggestions, platforms, ordering and pagination; everything lives in the hash, so every view is shareable and the back button works',
        'Hand-written hash router with GSAP transitions, views as async functions and cancellable requests via AbortController',
        'External data escaped before it touches the DOM, an adult-content filter and a CSP on Vercel; the RAWG key reaches the browser, as in any backend-less SPA, and the README says so',
      ],
    },
    stack: ['JavaScript', 'Vite 8', 'GSAP', 'RAWG API', 'Vercel'],
  },
  {
    id: 'temaui',
    ticket: '005',
    tier: 'featured',
    year: 2026,
    language: 'JavaScript · CSS',
    categories: ['frontend', 'creative'],
    repo: repoUrl('temaUI'),
    demo: pagesUrl('temaUI'),
    image: 'assets/projects/temaui.webp',
    title: { es: 'StreamBox — reproductor con cambio de tema', en: 'StreamBox — player with theme switching' },
    kicker: { es: 'Tokens CSS + View Transitions · cinco temas', en: 'CSS tokens + View Transitions · five themes' },
    summary: {
      es: 'Demo de un reproductor cuya razón de ser es el cambio de tema: cinco paletas completas declaradas como tokens, selector visual, preferencia guardada y transición animada con View Transitions. La reproducción es una simulación con reloj, sin vídeo real. Sin dependencias ni build: se abre con doble clic.',
      en: 'A player interface demo built around theme switching: five complete palettes declared as tokens, a visual picker, a saved preference and an animated transition through View Transitions. Playback is a clock-driven simulation with no real video. No dependencies or build step: it opens with a double click.',
    },
    highlights: {
      es: [
        'Cambiar de tema es cambiar un atributo data-theme: los componentes solo usan variables, sin <style> inyectados ni colores en línea',
        'Sin destello al abrir: un script en el head aplica el tema guardado o el del sistema antes de pintar',
        'Contraste AA en los cinco temas y AAA en alto contraste, 10 atajos de teclado con ayuda y buscador insensible a acentos',
      ],
      en: [
        'Switching theme means changing a data-theme attribute: components only use variables, with no injected <style> or inline colours',
        'No flash on load: a head script applies the saved or system theme before first paint',
        'AA contrast across all five themes and AAA in high contrast, 10 keyboard shortcuts with a help dialog and an accent-insensitive search',
      ],
    },
    stack: ['HTML', 'CSS custom properties', 'JavaScript', 'View Transitions API', 'localStorage'],
  },
  {
    id: 'ticketing',
    ticket: '004',
    tier: 'featured',
    year: 2026,
    language: 'SQL · Java',
    categories: ['backend'],
    repo: repoUrl('ticketing'),
    demo: pagesUrl('ticketing'),
    image: 'assets/projects/ticketing.webp',
    demoLabelKey: 'linkDataModel',
    title: { es: 'Helpdesk RoyalTown — sistema de tickets', en: 'RoyalTown Helpdesk — ticketing system' },
    kicker: { es: 'MySQL + Java/JDBC · máquina de estados', en: 'MySQL + Java/JDBC · state machine' },
    summary: {
      es: 'Sistema de tickets completo: esquema MySQL con ciclo de vida trazable, capa de servicios en Java con JDBC y transacciones, CLI de demostración por roles, API REST de solo lectura sobre el HttpServer del JDK y 32 pruebas JUnit que corren sobre el mismo script SQL. La web publicada documenta el modelo de datos; el sistema se usa desde la terminal.',
      en: 'Complete ticketing system: a traceable MySQL schema, a Java service layer over JDBC with real transactions, a role-based demo CLI, a read-only REST API on the JDK’s HttpServer and 32 JUnit tests running against the same SQL script. The published site documents the data model; the system itself runs in the terminal.',
    },
    highlights: {
      es: [
        '11 tablas, 4 vistas de KPI y una matriz de transiciones validada en base de datos',
        'Capa de servicios Java con permisos, SLA y auditoría campo a campo en Historial_Ticket',
        'API REST de solo lectura sin dependencias nuevas: JSON propio, límite de peticiones por IP con 429 y Retry-After, cabeceras de seguridad y CORS configurable',
        '32 pruebas JUnit 5 sobre H2 en modo MySQL (15 de servicio, 6 de autenticación, catálogo e informes y 11 de la API) y CLI demo con usuarios de prueba',
      ],
      en: [
        '11 tables, 4 KPI views and a transition matrix enforced at the database level',
        'Java service layer with permissions, SLAs and field-level auditing in Historial_Ticket',
        'Read-only REST API with no new dependencies: hand-written JSON, per-IP rate limiting with 429 and Retry-After, security headers and configurable CORS',
        '32 JUnit 5 tests on H2 in MySQL mode (15 service, 6 auth/catalogue/reporting and 11 API tests) and a demo CLI with seeded users',
      ],
    },
    stack: ['MySQL', 'Java 21', 'JDBC', 'JDK HttpServer', 'Maven', 'JUnit 5', 'H2', 'bcrypt'],
  },
  {
    id: 'web-animada',
    ticket: '003',
    tier: 'featured',
    hidden: true, // personal piece without the author's own star
    year: 2026,
    language: 'CSS · JavaScript',
    categories: ['creative', 'frontend'],
    repo: repoUrl('web-animada'),
    demo: pagesUrl('web-animada'),
    image: 'assets/projects/webanimada.webp',
    title: { es: 'Web animada — línea de tiempo con scroll', en: 'Animated web page — scroll-driven timeline' },
    kicker: { es: 'GSAP + Lenis · línea de tiempo guiada por scroll', en: 'GSAP + Lenis · scroll-driven timeline' },
    summary: {
      es: 'Web narrativa de scroll que cuenta una historia en cinco fechas como línea de tiempo: el trazado SVG se dibuja al avanzar, las palabras se iluminan una a una, una constelación une las fechas y una flor se abre al final. Sin build, sin framework y sin fotos.',
      en: 'A scroll-driven narrative page that tells a story across five dates as a timeline: the SVG path draws itself as you advance, words light up one by one, a constellation links the dates and a flower opens at the end. No build, no framework and no photos.',
    },
    highlights: {
      es: [
        'GSAP ScrollTrigger con Lenis para los scrubs: parallax del hero, palabras que se iluminan una a una y la línea dibujada con stroke-dashoffset',
        'CSS moderno: @layer, @property para interpolar variables, container queries, paleta oklch con color-mix y <details> animado con grid-template-rows',
        'Una capa entera para prefers-reduced-motion, lectura completa sin JavaScript y constelación navegable con teclado',
      ],
      en: [
        'GSAP ScrollTrigger with Lenis for the scrubs: hero parallax, word-by-word highlighting and the line drawn with stroke-dashoffset',
        'Modern CSS: @layer, @property to interpolate variables, container queries, an oklch palette with color-mix and <details> animated via grid-template-rows',
        'A full reduced-motion layer, fully readable without JavaScript and a keyboard-navigable constellation',
      ],
    },
    stack: ['GSAP', 'ScrollTrigger', 'Lenis', 'SVG', 'Canvas 2D', 'CSS @layer/@property', 'IntersectionObserver'],
  },
  {
    id: 'huapi',
    ticket: '002',
    tier: 'featured',
    year: 2026,
    language: 'HTML · CSS',
    categories: ['frontend'],
    repo: repoUrl('huapi'),
    demo: pagesUrl('huapi'),
    image: 'assets/projects/huapi.webp',
    title: { es: 'Carta Digital — Huapi', en: 'Digital menu — Huapi' },
    kicker: { es: 'Frontend · mobile first', en: 'Frontend · mobile first' },
    summary: {
      es: 'Carta digital de restaurante pensada para abrirse en el móvil desde un QR: tres categorías y 14 platos con precio, descripción y etiquetas, y una barra de pestañas que se resalta sola según la sección visible.',
      en: 'A restaurant digital menu designed to be opened on a phone from a QR code: three categories and 14 dishes with price, description and tags, plus a tab bar that highlights itself as each section comes into view.',
    },
    highlights: {
      es: [
        'Pestañas que se marcan solas con IntersectionObserver y que siguen funcionando sin JavaScript gracias a las anclas nativas',
        'Maquetación mobile first: la carta se abre desde un QR y se lee en el móvil',
        'Cero dependencias: HTML, CSS y JavaScript sin frameworks',
      ],
      en: [
        'Tabs that highlight themselves with IntersectionObserver and keep working without JavaScript thanks to native anchors',
        'Mobile-first layout: the menu opens from a QR code and is read on a phone',
        'Zero dependencies: HTML, CSS and JavaScript with no frameworks',
      ],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'IntersectionObserver'],
  },
  {
    id: 'asteroides',
    ticket: '001',
    tier: 'featured',
    year: 2026,
    language: 'HTML · Canvas',
    categories: ['game'],
    repo: repoUrl('JuegoNaves'),
    demo: pagesUrl('JuegoNaves'),
    image: 'assets/projects/asteroides.webp',
    title: { es: 'Juego de asteroides', en: 'Asteroids game' },
    kicker: { es: 'Canvas · bucle de juego', en: 'Canvas · game loop' },
    summary: {
      es: 'Juego arcade de asteroides en Canvas y JavaScript puro, sin dependencias ni build (un index.html y seis sonidos): nave con inercia, disparo, colisiones, tres vidas, niveles que suben la dificultad, récord guardado y música que acelera cuando quedan pocos asteroides.',
      en: 'An arcade asteroids game in Canvas and vanilla JavaScript with no dependencies or build step (one index.html and six sound files): a ship with inertia, shooting, collisions, three lives, levels that raise the difficulty, a saved high score and music that speeds up as the asteroids run out.',
    },
    highlights: {
      es: [
        'Bucle con requestAnimationFrame y delta time acotado: la física no depende de la tasa de refresco',
        'Cada nivel añade un asteroide y un 10 % de velocidad, y ninguno aparece encima de la nave',
        'Menú, pausa y fin con reintento, controles táctiles, efecto CRT que respeta prefers-reduced-motion y canvas nítido en HiDPI',
      ],
      en: [
        'requestAnimationFrame loop with clamped delta time: physics do not depend on the refresh rate',
        'Each level adds one asteroid and 10% speed, and none spawns on top of the ship',
        'Menu, pause and game-over with retry, touch controls, a CRT effect that respects reduced motion and a crisp HiDPI canvas',
      ],
    },
    stack: ['Canvas 2D', 'JavaScript', 'requestAnimationFrame', 'HTML Audio', 'localStorage'],
  },

  /* --------------------------------------------------------------------- */
  /* Archive — creative pieces, games and tools, all with public code.     */
  /*                                                                        */
  /* `hidden: true` keeps an entry's copy without publishing it: personal   */
  /* pieces stay out unless their repo carries the author's own GitHub      */
  /* star. Delete that single line to bring one back.                       */
  /* --------------------------------------------------------------------- */
  {
    id: 'ramo-3d',
    tier: 'archive',
    year: 2026,
    language: 'JavaScript',
    categories: ['creative', 'frontend'],
    repo: repoUrl('3d'),
    demo: pagesUrl('3d'),
    name: { es: 'Ramo 3D en Three.js', en: 'Three.js 3D bouquet' },
    tag: {
      es: 'Ramo de rosas procedural en Three.js con cámara orbital y tarjeta',
      en: 'Procedural rose bouquet in Three.js with an orbit camera and a card',
    },
  },
  {
    id: 'ramo-para-ti',
    tier: 'archive',
    year: 2026,
    language: 'JavaScript',
    categories: ['creative', 'frontend'],
    repo: repoUrl('ramo-para-ti'),
    demo: pagesUrl('ramo-para-ti'),
    name: { es: 'Ramo SVG animado', en: 'Animated SVG bouquet' },
    tag: {
      es: 'Ramo SVG animado con GSAP: tallos que se dibujan y partículas al clic',
      en: 'GSAP-animated SVG bouquet: stems that draw in and particles on click',
    },
  },
  {
    id: 'mesario',
    tier: 'archive',
    year: 2026,
    language: 'JavaScript',
    categories: ['creative', 'frontend'],
    repo: repoUrl('Mesario6'),
    demo: pagesUrl('Mesario6'),
    name: { es: 'Relato interactivo por pantallas', en: 'Screen-by-screen interactive story' },
    tag: {
      es: 'Pantallas encadenadas con texto a máquina y 100 notas navegables',
      en: 'Chained screens with typewriter text and 100 browsable notes',
    },
  },
  {
    id: 'universo',
    tier: 'archive',
    year: 2026,
    language: 'HTML',
    categories: ['creative', 'frontend'],
    repo: repoUrl('web-nasa-Alba'),
    demo: pagesUrl('web-nasa-Alba'),
    name: { es: 'Cronología espacial', en: 'Space timeline' },
    tag: {
      es: 'Cronología de tres fechas con la imagen de la NASA de cada día',
      en: 'A three-date timeline paired with NASA’s image of each day',
    },
  },
  {
    id: 'sant-jordi-rosa',
    tier: 'archive',
    year: 2026,
    language: 'HTML',
    categories: ['creative', 'frontend'],
    repo: repoUrl('sant-jordiv2'),
    demo: pagesUrl('sant-jordiv2'),
    name: { es: 'Sant Jordi: leyenda y rosa', en: 'Sant Jordi: legend and rose' },
    tag: {
      es: 'La leyenda de Sant Jordi con rosa SVG, modal y cupón copiable',
      en: 'The Sant Jordi legend with an SVG rose, a modal and a copyable coupon',
    },
  },
  {
    id: 'sant-jordi-minimalista',
    tier: 'archive',
    year: 2026,
    language: 'HTML',
    categories: ['creative'],
    repo: repoUrl('sant-jordi-minimalista'),
    demo: pagesUrl('sant-jordi-minimalista'),
    name: { es: 'Rosa de Sant Jordi en CSS', en: 'CSS Sant Jordi rose' },
    tag: {
      es: 'Tarjeta de Sant Jordi con una rosa que florece solo con CSS',
      en: 'A Sant Jordi card with a rose that blooms in pure CSS',
    },
  },
  {
    id: 'baraja',
    tier: 'archive',
    year: 2026,
    language: 'HTML · CSS',
    categories: ['creative', 'frontend'],
    repo: repoUrl('Baraja_Cartas_ADMV'),
    demo: pagesUrl('Baraja_Cartas_ADMV'),
    name: { es: 'Baraja con volteo 3D', en: '3D flip card deck' },
    tag: {
      es: 'Abanico de cartas con volteo 3D en CSS y brillo que sigue al cursor',
      en: 'A card fan with CSS 3D flips and a cursor-following shine',
    },
  },
  {
    id: 'poema-web',
    tier: 'archive',
    year: 2026,
    language: 'CSS · JavaScript',
    categories: ['creative'],
    repo: repoUrl('web-poema'),
    demo: pagesUrl('web-poema'),
    name: { es: 'Poema animado', en: 'Animated poem' },
    tag: {
      es: 'Poema que aparece estrofa a estrofa sobre un cielo de estrellas',
      en: 'A poem revealed stanza by stanza over a starry sky',
    },
  },
  {
    id: 'tekbowfix',
    tier: 'archive',
    year: 2026,
    language: 'C++',
    categories: ['game', 'tool'],
    repo: repoUrl('TekBowFix'),
    name: { es: 'TekBowFix', en: 'TekBowFix' },
    tag: {
      es: 'Prototipo de plugin C++ para ARK que anula el daño de flechas Tek a jugadores',
      en: 'Prototype C++ plugin for ARK that cancels Tek arrow damage to players',
    },
  },

  /* Hidden: personal pieces without the author's star, or not suitable for a
     professional page (private chats, photos and third parties). */
  {
    id: 'nuestra-historia',
    tier: 'archive',
    hidden: true,
    year: 2026,
    language: 'HTML',
    categories: ['creative'],
    repo: repoUrl('NuestraHistoria'),
    demo: pagesUrl('NuestraHistoria'),
    name: { es: 'Historia en scroll', en: 'Scroll-driven story' },
    tag: {
      es: 'Relato cronológico en scroll con chats recreados, fotos, vídeo y audio',
      en: 'A scroll-driven timeline with recreated chats, photos, video and audio',
    },
  },
  {
    id: 'portal-candado',
    tier: 'archive',
    hidden: true,
    year: 2026,
    language: 'HTML',
    categories: ['creative'],
    repo: repoUrl('web-candado'),
    demo: pagesUrl('web-candado'),
    name: { es: 'Pantalla de acceso simulada', en: 'Mock access screen' },
    tag: {
      es: 'Pantalla de acceso de broma con el código comprobado en el navegador',
      en: 'A joke access screen whose code is checked in the browser',
    },
  },
  {
    id: 'plataformas',
    tier: 'archive',
    hidden: true,
    year: 2026,
    language: 'HTML · Canvas',
    categories: ['game', 'frontend'],
    repo: repoUrl('JuegoPlataformas'),
    demo: pagesUrl('JuegoPlataformas'),
    name: { es: 'Juego de plataformas en Canvas', en: 'Canvas platformer' },
    tag: {
      es: 'Plataformas de un nivel en Canvas con salto, pinchos y colisiones',
      en: 'A single-level Canvas platformer with jumping, spikes and collisions',
    },
  },
  {
    id: 'mapa-estelar',
    tier: 'archive',
    hidden: true,
    year: 2026,
    language: 'HTML',
    categories: ['creative', 'frontend'],
    repo: repoUrl('MapaEstelar'),
    demo: pagesUrl('MapaEstelar'),
    name: { es: 'Mapa estelar', en: 'Star map' },
    tag: {
      es: 'Cielo de cualquier fecha y lugar con posiciones estelares calculadas',
      en: 'The sky for any date and place, with computed star positions',
    },
  },
  {
    id: 'huapi-web',
    tier: 'archive',
    hidden: true,
    year: 2026,
    language: 'CSS',
    categories: ['frontend'],
    repo: repoUrl('huapi-web'),
    demo: pagesUrl('huapi-web'),
    name: { es: 'Carta Digital Huapi (versión MIT)', en: 'Huapi digital menu (MIT release)' },
    tag: {
      es: 'Versión anterior del menú, publicada con licencia MIT',
      en: 'Earlier menu release, published under the MIT licence',
    },
  },
];

/* ------------------------------------------------------------------------ */
/* Query helpers — pure functions over the dataset, used by the UI layer.    */
/* ------------------------------------------------------------------------ */

const isVisible = (project) => !project.hidden;
const isFeatured = (project) => project.tier === 'featured';

export const getVisibleProjects = () => projects.filter(isVisible);
export const getFeaturedProjects = () => getVisibleProjects().filter(isFeatured);
export const getProjectCount = () => getVisibleProjects().length;
export const getLiveDemoCount = () => getVisibleProjects().filter((p) => Boolean(p.demo)).length;


/** Category ids mapped to how many projects use them. */
export function getCategoryCounts() {
  const counts = new Map();

  getVisibleProjects().forEach((project) => {
    project.categories.forEach((categoryId) => {
      counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1);
    });
  });

  return counts;
}

function searchableText(project, lang) {
  return [
    localized(project.title ?? project.name, lang),
    localized(project.summary ?? project.tag, lang),
    localized(project.kicker, lang),
    project.language,
    ...(project.stack ?? []),
    ...project.categories,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

/**
 * Filter the catalogue. `category` is a category id or 'all'; `query` is free
 * text matched against names, descriptions, technologies and categories.
 */
export function filterProjects({ category = 'all', query = '' }, lang) {
  const needle = query.trim().toLowerCase();

  return getVisibleProjects().filter((project) => {
    const matchesCategory = category === 'all' || project.categories.includes(category);
    if (!matchesCategory) return false;

    if (!needle) return true;
    return searchableText(project, lang).includes(needle);
  });
}
