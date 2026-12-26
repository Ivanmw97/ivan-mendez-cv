export default {
  nav: {
    home: 'Home',
    cv: 'CV',
    blog: 'Blog',
    contact: 'Contact'
  },
  landing: {
    title: "Hi, I'm Iván",
    subtitle: 'Software Developer (Mobile & Web)',
    viewCv: 'View CV',
    readBlog: 'Read Blog',
    contactMe: 'Contact',
    alsoInSpanish: 'Also in Spanish'
  },
  contact: {
    title: 'Contact',
    name: 'Your Name',
    email: 'Your Email',
    message: 'Your Message',
    send: 'Send Message',
    success: 'Thanks! Your message has been sent.'
  },
  personalInfo: {
    name: "Ivan Mendez",
    title: "Software Developer",
    summary: "Versatile software developer with 5+ years of experience in mobile and web development. Skilled in building native and cross-platform mobile apps using Kotlin, Swift, and Flutter, as well as web applications with Java, Vue.js, and React. Experienced working in Agile teams, delivering scalable solutions with clean, maintainable code and strong adherence to best practices. Passionate about technology, continuous learning, and delivering high-quality user experiences.",
    email: "ivanmw97@gmail.com",
    location: "Santa Cruz de Tenerife, Spain",
    linkedin: "https://www.linkedin.com/in/ivanmw97/",
    github: "https://github.com/Ivanmw97"
  },
  sectionTitles: {
    experience: "Work Experience",
    skills: "Skills",
    projects: "Projects",
    languages: "Languages",
    downloadCV: "Download CV"
  },
  skills: [
    {
      category: "Mobile Development",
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
      category: "Databases",
      items: ["Microsoft SQL Server", "Oracle"]
    },
    {
      category: "DevOps & Tools",
      items: ["Git", "Docker", "Jenkins", "CI/CD", "Agile/Scrum", "Android Studio", "Visual Studio Code", "IntelliJ IDEA"]
    }
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "Swedish", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "German", level: "Basic" }
  ],
  experiences: [
    {
      company: "Atlantis Technology (Binter)",
      position: "Software Developer",
      period: "Mar. 2026 - Present",
      location: "Las Palmas de Gran Canaria, Spain",
      achievements: [
        "Develop and maintain Flutter applications for Binter, most notably nt (Binter's official app) and CanaryFly, alongside cross-platform projects with JavaScript/TypeScript",
        "Handle requirements analysis, technical documentation, and direct client communication, beyond just coding",
        "Have the freedom to define the architecture of new projects from scratch, applying scalable and maintainable patterns",
        "Collaborate with cross-functional teams, combining mobile development with web integrations and tooling in JS/TS",
        "Contribute to technical decision-making alongside stakeholders, aligning solutions with business needs",
        "Working on an ongoing urban-mobility project (confidential client) involving Google Maps Platform and Firebase integration"
      ]
    },
    {
      company: "Modulum Studio",
      position: "Independent Developer & Founder",
      period: "Apr. 2025 - Mar. 2026",
      location: "Las Palmas de Gran Canaria, Spain",
      achievements: [
        "Built and published DelYo, a cross-platform Flutter app on Google Play with 6 languages and an offline-first architecture (Hive, Riverpod)",
        "Created and maintain KompKit, a monorepo with identical APIs across TypeScript, Kotlin and Dart",
        "Dedicated this period to continuous learning and personal product development"
      ]
    },
    {
      company: "CIB Group of companies",
      position: "Software Developer",
      period: "Mar. 2021 - Apr. 2025",
      location: "Las Palmas de Gran Canaria, Spain",
      achievements: [
        "Contributed to the development of native and cross-platform mobile applications using Kotlin, Swift, and Flutter (Dart)",
        "Worked closely with a web team on enterprise-grade applications for a major German client, using Java, Vaadin, and Vue.js",
        "Handled backend integrations with various databases including Oracle and Microsoft SQL Server",
        "Actively participated in Agile/Scrum workflows, code reviews, and CI/CD processes with Git and Jenkins",
        "Delivered scalable and maintainable solutions across both mobile and web platforms, ensuring high performance and usability"
      ]
    },
    {
      company: "Freelance",
      position: "Mobile Developer",
      period: "Jan. 2020 - Jan. 2021",
      location: "Tenerife, Spain",
      achievements: [
        "Designed and built native and cross-platform mobile applications tailored to client needs",
        "Utilized technologies like Kotlin, Swift, and Flutter to deliver performant and polished apps",
        "Managed all stages of the development lifecycle, from client communication to app deployment",
        "Incorporated best practices in version control (Git), testing, and agile project management",
        "Provided post-launch support and updates to ensure long-term client satisfaction"
      ]
    }
  ],
  projects: [
    {
      title: "Full-stack platform (in development)",
      description: "Personal product built from scratch: Ktor (Kotlin) backend, Flutter mobile app and Vue web front-end, with PostgreSQL and Docker. I handle architecture, infrastructure and DevOps.",
      technologies: ["Ktor", "Flutter", "Vue", "PostgreSQL", "Docker"]
    },
    {
      title: "Binter",
      description: "Official app for Binter, the leading airline in the Canary Islands. Development and maintenance of Flutter features, from flight booking to ticket management, for thousands of active users.",
      technologies: ["Flutter", "Dart"],
      playStoreLink: "https://play.google.com/store/apps/details?id=com.bintercanarias.binterApp&hl=es",
      appStoreLink: "https://apps.apple.com/es/app/binter/id929074339"
    },
    {
      title: "CanaryFly",
      description: "Official CanaryFly app for booking and managing inter-island flights. Flutter development focused on a smooth and reliable user experience.",
      technologies: ["Flutter", "Dart"],
      playStoreLink: "https://play.google.com/store/apps/details?id=es.canaryfly.canaryflyapp&hl=es",
      appStoreLink: "https://apps.apple.com/es/app/canaryfly/id1240747230"
    },
    {
      title: "DelYo - Padel Match Tracker",
      description: "Track your padel journey with simplicity and privacy. A cross-platform Flutter app supporting 6 languages, offline-first architecture, and clean Material Design interface for recording matches, managing players, and viewing statistics.",
      technologies: ["Flutter", "Dart", "Hive", "Riverpod", "Material Design", "Internationalization"],
      playStoreLink: "https://play.google.com/store/apps/details?id=com.delyo.delyo"
    },
    {
      title: "Cuadra Mobile",
      description: "The mobile app for Cuadra, my personal finance project: accounts, debts, savings, budgets and shared spaces to split costs, in light and dark mode. Built with Flutter and Riverpod, it shares Firebase and the data model with the web app, and includes a demo mode with sample data and no account needed.",
      technologies: ["Flutter", "Dart", "Riverpod", "Firebase"],
      link: "https://github.com/Ivanmw97/cuadra-app"
    },
    {
      title: "KompKit",
      description: "A lightweight cross-platform utility kit providing essential functions for Web (TypeScript), Android (Kotlin), and Flutter (Dart) development. Built as a monorepo with identical APIs across platforms, featuring debounce, email validation, and currency formatting utilities.",
      technologies: ["TypeScript", "Kotlin", "Dart", "Monorepo", "Cross-platform", "Utilities"],
      link: "https://github.com/Kompkit/KompKit"
    },
    {
      title: "Cuadra",
      description: "A personal finance web app to keep track of accounts and cards, budgets, goals, debts and recurring expenses, with shared spaces to split costs. Built with Vue 3, TypeScript and Vite, using Firebase for authentication and data. Works as a guest with no account, or signed in to keep your data in the cloud.",
      technologies: ["Vue 3", "TypeScript", "Vite", "Pinia", "Firebase", "TailwindCSS"],
      link: "https://ivanmw97.github.io/cuadra/"
    },
    {
      title: "CryptoTracker",
      description: "A mobile application developed in Kotlin for real-time cryptocurrency tracking. Features live price monitoring, detailed cryptocurrency information with interactive charts, search functionality, favorites management, and dynamic themes. Built with MVVM architecture, Jetpack Compose, and modern Android development practices.",
      technologies: ["Kotlin", "Jetpack Compose", "Ktor", "Room", "Koin", "MVVM", "Material Design 3"],
      link: "https://github.com/Ivanmw97/CryptoTracker"
    }
  ]
};