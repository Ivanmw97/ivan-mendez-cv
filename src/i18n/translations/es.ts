export default {
  nav: {
    home: 'Inicio',
    cv: 'CV',
    blog: 'Blog',
    contact: 'Contacto'
  },
  landing: {
    title: "Hola, soy Iván",
    subtitle: 'Desarrollador de Software (Móvil y Web)',
    viewCv: 'Ver CV',
    readBlog: 'Leer Blog',
    contactMe: 'Contacto',
    alsoInSpanish: 'También en Inglés'
  },
  contact: {
    title: 'Contacto',
    name: 'Tu Nombre',
    email: 'Tu Email',
    message: 'Tu Mensaje',
    send: 'Enviar Mensaje',
    success: '¡Gracias! Tu mensaje ha sido enviado.'
  },
  personalInfo: {
    name: "Ivan Mendez",
    title: "Desarrollador de Software",
    summary: "Desarrollador de software versátil con más de 5 años de experiencia en desarrollo móvil y web. Experto en la creación de aplicaciones móviles nativas y multiplataforma usando Kotlin, Swift y Flutter, así como aplicaciones web con Java, Vue.js y React. Experiencia trabajando en equipos Agile, entregando soluciones escalables con código limpio y mantenible, siguiendo las mejores prácticas. Apasionado por la tecnología, el aprendizaje continuo y la entrega de experiencias de usuario de alta calidad.",
    email: "ivanmw97@gmail.com",
    location: "Santa Cruz de Tenerife, España",
    linkedin: "https://www.linkedin.com/in/ivanmw97/",
    github: "https://github.com/Ivanmw97"
  },
  sectionTitles: {
    experience: "Experiencia Laboral",
    skills: "Habilidades",
    projects: "Proyectos",
    languages: "Idiomas",
    downloadCV: "Descargar CV"
  },
  skills: [
    {
      category: "Desarrollo Móvil",
      items: ["Kotlin", "Java", "Swift", "Dart", "Flutter"]
    },
    {
      category: "Frontend",
      items: ["React", "Vue.js", "Vaadin", "JavaScript", "TypeScript", "HTML5", "CSS3"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "Python", "Django", "Java", "RESTful APIs", "GraphQL"]
    },
    {
      category: "Bases de Datos",
      items: ["Microsoft SQL Server", "Oracle"]
    },
    {
      category: "DevOps y Herramientas",
      items: ["Git", "Docker", "Jenkins", "CI/CD", "Agile/Scrum", "Android Studio", "Visual Studio Code", "IntelliJ IDEA"]
    }
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Sueco", level: "Nativo" },
    { name: "Inglés", level: "Profesional" },
    { name: "Alemán", level: "Básico" }
  ],
  experiences: [
    {
      company: "Atlantis Technology (Binter)",
      position: "Desarrollador de Software",
      period: "Mar. 2026 - Presente",
      location: "Las Palmas de Gran Canaria, España",
      achievements: [
        "Desarrollo y mantengo aplicaciones Flutter para Binter, destacando nt (app oficial de Binter) y CanaryFly, además de proyectos multiplataforma con JavaScript/TypeScript",
        "Participo en el análisis de requisitos, la elaboración de documentación técnica y el trato directo con clientes, más allá de la programación",
        "Cuento con libertad para definir la arquitectura de nuevos proyectos desde cero, aplicando patrones escalables y mantenibles",
        "Colaboro con equipos multidisciplinares combinando desarrollo mobile con integraciones y herramientas web en JS/TS",
        "Contribuyo a la toma de decisiones técnicas junto a stakeholders, alineando soluciones con las necesidades del negocio",
        "Participo en un proyecto de movilidad urbana en curso (cliente confidencial) con integración de Google Maps Platform y Firebase"
      ]
    },
    {
      company: "Modulum Studio",
      position: "Desarrollador independiente y fundador",
      period: "Abr. 2025 - Mar. 2026",
      location: "Las Palmas de Gran Canaria, España",
      achievements: [
        "Desarrollé y publiqué DelYo, app Flutter multiplataforma en Google Play con 6 idiomas y arquitectura offline-first (Hive, Riverpod)",
        "Creé y mantengo KompKit, un monorepo con APIs idénticas en TypeScript, Kotlin y Dart",
        "Dediqué este periodo a la formación continua y al desarrollo de producto propio"
      ]
    },
    {
      company: "CIB Group of companies",
      position: "Desarrollador de Software",
      period: "Mar. 2021 - Abr. 2025",
      location: "Las Palmas de Gran Canaria, España",
      achievements: [
        "Contribuí al desarrollo de aplicaciones móviles nativas y multiplataforma usando Kotlin, Swift y Flutter (Dart)",
        "Trabajé estrechamente con un equipo web en aplicaciones empresariales para un importante cliente alemán, usando Java, Vaadin y Vue.js",
        "Gestioné integraciones backend con varias bases de datos incluyendo Oracle y Microsoft SQL Server",
        "Participé activamente en flujos de trabajo Agile/Scrum, revisiones de código y procesos CI/CD con Git y Jenkins",
        "Entregué soluciones escalables y mantenibles tanto en plataformas móviles como web, asegurando alto rendimiento y usabilidad"
      ]
    },
    {
      company: "Freelance",
      position: "Desarrollador Móvil",
      period: "Ene. 2020 - Ene. 2021",
      location: "Tenerife, España",
      achievements: [
        "Diseñé y construí aplicaciones móviles nativas y multiplataforma adaptadas a las necesidades del cliente",
        "Utilicé tecnologías como Kotlin, Swift y Flutter para entregar apps de alto rendimiento y acabado profesional",
        "Gestioné todas las etapas del ciclo de desarrollo, desde la comunicación con el cliente hasta el despliegue de la app",
        "Incorporé mejores prácticas en control de versiones (Git), testing y gestión ágil de proyectos",
        "Proporcioné soporte post-lanzamiento y actualizaciones para asegurar la satisfacción del cliente a largo plazo"
      ]
    }
  ],
  projects: [
    {
      title: "Plataforma full-stack (en desarrollo)",
      description: "Producto propio construido desde cero: backend en Ktor (Kotlin), app móvil en Flutter y front web en Vue, con PostgreSQL y Docker. Me encargo de la arquitectura, la infraestructura y el DevOps.",
      technologies: ["Ktor", "Flutter", "Vue", "PostgreSQL", "Docker"]
    },
    {
      title: "Binter",
      description: "App oficial de Binter, la aerolínea líder en Canarias. Desarrollo y mantenimiento de funcionalidades en Flutter, desde reserva de vuelos hasta gestión de billetes, para miles de usuarios activos.",
      technologies: ["Flutter", "Dart"],
      playStoreLink: "https://play.google.com/store/apps/details?id=com.bintercanarias.binterApp&hl=es",
      appStoreLink: "https://apps.apple.com/es/app/binter/id929074339"
    },
    {
      title: "CanaryFly",
      description: "App oficial de CanaryFly para la reserva y gestión de vuelos interinsulares. Desarrollo Flutter con foco en una experiencia de usuario fluida y fiable.",
      technologies: ["Flutter", "Dart"],
      playStoreLink: "https://play.google.com/store/apps/details?id=es.canaryfly.canaryflyapp&hl=es",
      appStoreLink: "https://apps.apple.com/es/app/canaryfly/id1240747230"
    },
    {
      title: "DelYo - Seguimiento de Partidos de Pádel",
      description: "Registra tu trayectoria en pádel con simplicidad y privacidad. Una app Flutter multiplataforma con soporte para 6 idiomas, arquitectura offline-first e interfaz Material Design limpia para registrar partidos, gestionar jugadores y ver estadísticas.",
      technologies: ["Flutter", "Dart", "Hive", "Riverpod", "Material Design", "Internacionalización"],
      playStoreLink: "https://play.google.com/store/apps/details?id=com.delyo.delyo"
    },
    {
      title: "Cuadra Mobile",
      description: "La app móvil de Cuadra, mi proyecto de finanzas personales: cuentas, deudas, ahorros, presupuestos y espacios compartidos para repartir gastos, en modo claro y oscuro. Hecha con Flutter y Riverpod, comparte Firebase y el modelo de datos con la web, e incluye un modo demostración con datos de ejemplo y sin necesidad de cuenta.",
      technologies: ["Flutter", "Dart", "Riverpod", "Firebase"],
      link: "https://github.com/Ivanmw97/cuadra-app"
    },
    {
      title: "KompKit",
      description: "Un kit de utilidades multiplataforma ligero que proporciona funciones esenciales para desarrollo Web (TypeScript), Android (Kotlin) y Flutter (Dart). Construido como monorepo con APIs idénticas entre plataformas, incluyendo debounce, validación de email y formateo de moneda.",
      technologies: ["TypeScript", "Kotlin", "Dart", "Monorepo", "Multiplataforma", "Utilidades"],
      link: "https://github.com/Kompkit/KompKit"
    },
    {
      title: "Cuadra",
      description: "Una aplicación web de finanzas personales para llevar cuentas y tarjetas, presupuestos, metas, deudas y gastos fijos, con espacios compartidos para repartir gastos. Construida con Vue 3, TypeScript y Vite, con Firebase para la autenticación y los datos. Funciona como invitado sin cuenta, o con sesión iniciada para guardar tus datos en la nube.",
      technologies: ["Vue 3", "TypeScript", "Vite", "Pinia", "Firebase", "TailwindCSS"],
      link: "https://ivanmw97.github.io/cuadra/"
    },
    {
      title: "CryptoTracker",
      description: "Una aplicación móvil desarrollada en Kotlin para seguimiento de criptomonedas en tiempo real. Incluye monitoreo de precios en vivo, información detallada con gráficos interactivos, funcionalidad de búsqueda, gestión de favoritos y temas dinámicos. Construida con arquitectura MVVM, Jetpack Compose y prácticas modernas de desarrollo Android.",
      technologies: ["Kotlin", "Jetpack Compose", "Ktor", "Room", "Koin", "MVVM", "Material Design 3"],
      link: "https://github.com/Ivanmw97/CryptoTracker"
    }
  ]
};
