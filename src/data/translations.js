export const translations = {
  en: {
    nav: {
      chapters: ["Hero", "About", "Services", "Projects", "Contact"],
      replayIntro: "Intro",
      langLabel: "AR",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
    },

    intro: {
      kicker: "01 // ENTRY GATE",
      title: "Abdullah Gomaa",
      subtitle:
        "Front-End Engineer building fast, clean React & Tailwind CSS web interfaces.",
      cta: "ENTER PORTFOLIO",
      skip: "SKIP",
    },

    hero: {
      avatarSrc: "/hero-portrait.png",
      name: "Abdullah Gomaa",
      headline: "Front-End Developer · React & Tailwind CSS",
      subline:
        "Crafting responsive, performance-first web applications with clean architecture and bilingual RTL/LTR precision.",
      primaryCta: "View Projects",
      secondaryCta: "About Me",
      metaBar: [
        { label: "ROLE", value: "FRONT-END DEV" },
        { label: "STACK", value: "REACT · TAILWIND · TS" },
        { label: "LOCATION", value: "EGYPT" },
        { label: "STATUS", value: "OPEN TO WORK" },
      ],
    },

    about: {
      index: "02",
      kicker: "ABOUT",
      title: "Engineering calm interfaces",
      lead: "Front-End developer turning complex product requirements into clear, responsive React applications.",
      body: "I focus on maintainable component architecture, predictable state management, and fast rendering across browsers. Every interface is built from first principles with clean code, bilingual RTL/LTR balance, and practical performance in mind.",
      stackLabel: "CORE TOOLING",
      certsLabel: "CREDENTIALS",
      pillarsLabel: "HOW I WORK",
      highlights: [
        { label: "Role", value: "Front-End Dev" },
        { label: "Focus", value: "React & UI" },
        { label: "Delivery", value: "Clean & Fast" },
      ],
      stack: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
        "React Router",
        "Formik & Yup",
        "Axios",
        "Bootstrap",
        "Git / GitHub",
      ],
      certificates: [
        {
          title: "Front-End Development Diploma",
          issuer: "EraaSoft",
          period: "2026",
          focus:
            "Figma to Code, HTML5, CSS3, Bootstrap, JavaScript, React, Tailwind CSS, Zustand, Formik, Yup, Axios",
        },
        {
          title: "Computer Science & Software Foundations",
          issuer: "University Coursework",
          period: "2026",
          focus:
            "C++ Data Structures (Linked Lists, Stacks, Queues), C#, SQL Server",
        },
      ],
      pillars: [
        {
          title: "Maintainable Architecture",
          detail:
            "Predictable component boundaries, clean state flow, and zero unnecessary abstractions.",
        },
        {
          title: "Real-World Frame Budget",
          detail:
            "Smooth scrolling and responsive interactions prioritized over heavy visual gimmicks.",
        },
        {
          title: "Bilingual Editorial Craft",
          detail:
            "Deliberate RTL/LTR layout parity, clean typography, and consistent spacing tokens.",
        },
      ],
    },

    services: {
      index: "03",
      kicker: "SERVICES",
      title: "Capabilities",
      lead: "End-to-end front-end execution from design handoff to production deployment.",
      cta: "START A PROJECT",
      items: [
        {
          tag: "REACT / SPA",
          title: "Front-End Web Applications",
          timeline: "2–4 weeks",
          description:
            "Building responsive, component-driven web apps with predictable state, clean routing, and validated forms.",
          deliverables: [
            "Modular React component architecture",
            "REST API & Zustand state integration",
            "Form validation with Formik & Yup",
            "Cross-browser & mobile responsive QA",
          ],
          stack: ["React", "Tailwind CSS", "Zustand", "Axios", "React Router"],
        },
        {
          tag: "UI / LANDING",
          title: "Design-to-Code & Landing Pages",
          timeline: "1–2 weeks",
          description:
            "Translating Figma designs into crisp, high-converting dark/light interfaces with full Arabic & English support.",
          deliverables: [
            "Tokenized dark & light theme system",
            "Full RTL / LTR bilingual parity",
            "Fast load speed & semantic HTML",
            "Clean Git repository handoff",
          ],
          stack: ["HTML5", "CSS3", "Tailwind CSS", "Inter & Cairo"],
        },
        {
          tag: "SCALING",
          title: "TypeScript & Next.js Builds",
          timeline: "Scoped",
          description:
            "Structuring modern web projects with strict type safety, scalable routing, and clean release workflows.",
          deliverables: [
            "Type-safe components & API models",
            "Structured Next.js App Router setup",
            "Performance & render optimization",
            "Clear documentation & commit history",
          ],
          stack: ["TypeScript", "Next.js", "Tailwind CSS", "Git / GitHub"],
        },
      ],
    },

    projects: {
      index: "04",
      kicker: "PROJECTS",
      title: "Selected Work",
      lead: "Practical web applications built with clean structure, real state flows, and responsive UI.",
      items: [
        {
          name: "AG. Studio Portfolio",
          year: "2026",
          summary:
            "Bilingual personal front-end portfolio featuring dark/light theming, glassmorphic surfaces, and continuous editorial scroll.",
          stack: ["React", "Tailwind CSS", "Zustand", "React Router"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
        {
          name: "Operations & Payment Dashboard",
          year: "2026",
          summary:
            "Client-side management dashboard for tracking users, active jobs, and payment statuses with instant filtering and persistence.",
          stack: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
        {
          name: "Full-Stack E-Commerce Front-End",
          year: "2026",
          summary:
            "Multi-route React storefront with cart state, authenticated user flows, schema-validated forms, and live API integration.",
          stack: ["React", "Tailwind CSS", "Axios", "Formik", "Yup"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
      ],
    },

    contact: {
      index: "05",
      kicker: "CONTACT",
      title: "Let’s work together",
      lead: "Have a front-end project, landing page, or React build in mind? Reach out directly through any of my links below.",
      email: "abdullah.m.gomaa1@gmail.com",
      location: "Egypt",
      links: [
        {
          id: "email",
          label: "Email",
          value: "abdullah.m.gomaa1@gmail.com",
          href: "mailto:abdullah.m.gomaa1@gmail.com",
          external: false,
          icon: "mail",
        },
        {
          id: "github",
          label: "GitHub",
          value: "github.com/Abdullah-Gomaa-1",
          href: "https://github.com/Abdullah-Gomaa-1",
          external: true,
          icon: "github",
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/abdullah-gomaa",
          href: "https://linkedin.com",
          external: true,
          icon: "linkedin",
        },
        {
          id: "portfolio",
          label: "Portfolio",
          value: "ag-studio.dev",
          href: "#hero",
          external: false,
          icon: "globe",
        },
      ],
    },
  },

  ar: {
    nav: {
      chapters: ["الرئيسية", "نبذة عني", "الخدمات", "المشاريع", "تواصل"],
      replayIntro: "المقدمة",
      langLabel: "EN",
      themeToLight: "التبديل إلى الوضع النهاري",
      themeToDark: "التبديل إلى الوضع الليلي",
    },

    intro: {
      kicker: "01 // بوابة الدخول",
      title: "عبد الله جمعة",
      subtitle:
        "مهندس واجهات أمامية أبني تطبيقات ويب سريعة ومنظمة باستخدام React وTailwind CSS.",
      cta: "دخول البورتفوليو",
      skip: "تخطي",
    },

    hero: {
      avatarSrc: "/hero-portrait.png",
      name: "عبد الله جمعة",
      headline: "مطور واجهات أمامية · React & Tailwind CSS",
      subline:
        "أبني واجهات ويب سريعة ومتجاوبة بمعمارية كود نظيفة وتجربة مستخدم متوازنة باللغتين العربية والإنجليزية.",
      primaryCta: "استعراض المشاريع",
      secondaryCta: "نبذة عني",
      metaBar: [
        { label: "التخصص", value: "FRONT-END DEV" },
        { label: "التقنيات", value: "REACT · TAILWIND · TS" },
        { label: "الموقع", value: "EGYPT" },
        { label: "الحالة", value: "OPEN TO WORK" },
      ],
    },

    about: {
      index: "02",
      kicker: "نبذة عني",
      title: "هندسة واجهات واضحة وسريعة",
      lead: "مطور Front-End أحوّل متطلبات المشاريع إلى تطبيقات React منظمة وسهلة الاستخدام.",
      body: "أركز على تقسيم المكونات بشكل قابل للصيانة، وإدارة الحالة بوضوح، وضمان سلاسة الأداء على مختلف المتصفحات والأجهزة. كل واجهة تُبنى من الأساس بكود نظيف وتناسق كامل بين العربية (RTL) والإنجليزية (LTR).",
      stackLabel: "الأدوات الأساسية",
      certsLabel: "الاعتمادات والمسار",
      pillarsLabel: "طريقة العمل",
      highlights: [
        { label: "الدور", value: "مطور واجهات" },
        { label: "التركيز", value: "React & UI" },
        { label: "التسليم", value: "سريع ومنظم" },
      ],
      stack: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
        "React Router",
        "Formik & Yup",
        "Axios",
        "Bootstrap",
        "Git / GitHub",
      ],
      certificates: [
        {
          title: "دبلومة تطوير الواجهات الأمامية (Front-End)",
          issuer: "EraaSoft",
          period: "2026",
          focus:
            "Figma to Code, HTML5, CSS3, Bootstrap, JavaScript, React, Tailwind CSS, Zustand, Formik, Yup, Axios",
        },
        {
          title: "أساسيات علوم الحاسب وهياكل البيانات",
          issuer: "الدراسة الجامعية",
          period: "2026",
          focus:
            "C++ Data Structures (Linked Lists, Stacks, Queues), C#, SQL Server",
        },
      ],
      pillars: [
        {
          title: "معمارية قابلة للصيانة",
          detail:
            "تقسيم واضح للمكونات وتدفق منطقي للبيانات بدون تعقيد أو كود زائد.",
        },
        {
          title: "أداء فعلي على المتصفح",
          detail:
            "أولوية لسرعة التحميل وسلاسة التمرير والاستجابة قبل أي مؤثرات ثقيلة.",
        },
        {
          title: "توازن حقيقي بين اللغتين",
          detail:
            "ضبط دقيق لاتجاهات RTL وLTR والمسافات والخطوط في كل شاشة.",
        },
      ],
    },

    services: {
      index: "03",
      kicker: "الخدمات",
      title: "ما أقدمه",
      lead: "تنفيذ متكامل للواجهات الأمامية من استلام التصميم وحتى التسليم النهائي.",
      cta: "ابدأ مشروعك",
      items: [
        {
          tag: "REACT / SPA",
          title: "تطوير تطبيقات الويب التفاعلية",
          timeline: "2–4 أسابيع",
          description:
            "بناء تطبيقات React متكاملة بإدارة حالة منظمة، وتنقل سلس بين الصفحات، ونماذج إدخال محققة بالكامل.",
          deliverables: [
            "معمارية مكونات React قابلة للتوسع",
            "ربط APIs وإدارة الحالة بـ Zustand",
            "التحقق من البيانات بـ Formik & Yup",
            "اختبار التجاوب على الموبايل والديسكتوب",
          ],
          stack: ["React", "Tailwind CSS", "Zustand", "Axios", "React Router"],
        },
        {
          tag: "UI / LANDING",
          title: "تحويل التصاميم وصفحات الهبوط",
          timeline: "1–2 أسبوع",
          description:
            "تحويل ملفات Figma إلى واجهات حديثة تدعم الوضع الليلي والنهاري واللغتين العربية والإنجليزية بدقة.",
          deliverables: [
            "نظام ألوان متكامل Dark & Light",
            "دعم كامل لاتجاهي RTL وLTR",
            "سرعة تحميل عالية وكود دلالي نظيف",
            "تسليم منظم عبر Git / GitHub",
          ],
          stack: ["HTML5", "CSS3", "Tailwind CSS", "Inter & Cairo"],
        },
        {
          tag: "SCALING",
          title: "تطوير مشاريع TypeScript وNext.js",
          timeline: "حسب النطاق",
          description:
            "بناء وتطوير المشاريع الحديثة بأنواع بيانات صارمة وبنية مسارات واضحة وسهلة الصيانة.",
          deliverables: [
            "تغطية TypeScript للمكونات والبيانات",
            "تنظيم مسارات Next.js App Router",
            "تحسين الأداء وتقليل حجم الحزم",
            "توثيق واضح وسجل تحديثات مرتب",
          ],
          stack: ["TypeScript", "Next.js", "Tailwind CSS", "Git / GitHub"],
        },
      ],
    },

    projects: {
      index: "04",
      kicker: "المشاريع",
      title: "أعمال مختارة",
      lead: "تطبيقات ويب عملية مبنية بهيكلة نظيفة وتجربة استخدام سريعة.",
      items: [
        {
          name: "AG. Studio Portfolio",
          year: "2026",
          summary:
            "بورتفوليو شخصي ثنائي اللغة يدعم الوضع الليلي والنهاري وتصميم الزجاج الشفاف مع تمرير سلس.",
          stack: ["React", "Tailwind CSS", "Zustand", "React Router"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
        {
          name: "لوحة إدارة العمليات والمدفوعات",
          year: "2026",
          summary:
            "لوحة تحكم لإدارة المستخدمين والمهام وحالات الدفع مع فلترة فورية وحفظ محلي للبيانات.",
          stack: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
        {
          name: "واجهة متجر إلكتروني متكامل",
          year: "2026",
          summary:
            "متجر React متعدد الصفحات يشمل سلة مشتريات، تسجيل دخول، نماذج محققة، وربط حي مع الـ API.",
          stack: ["React", "Tailwind CSS", "Axios", "Formik", "Yup"],
          demoUrl: "https://github.com/Abdullah-Gomaa-1",
          repoUrl: "https://github.com/Abdullah-Gomaa-1",
        },
      ],
    },

    contact: {
      index: "05",
      kicker: "تواصل",
      title: "خلّينا نشتغل سوا",
      lead: "عندك مشروع واجهة أمامية أو صفحة هبوط أو تطبيق React؟ تقدر تتواصل معايا مباشرة من أي لينك هنا.",
      email: "abdullah.m.gomaa1@gmail.com",
      location: "مصر",
      links: [
        {
          id: "email",
          label: "البريد الإلكتروني",
          value: "abdullah.m.gomaa1@gmail.com",
          href: "mailto:abdullah.m.gomaa1@gmail.com",
          external: false,
          icon: "mail",
        },
        {
          id: "github",
          label: "GitHub",
          value: "github.com/Abdullah-Gomaa-1",
          href: "https://github.com/Abdullah-Gomaa-1",
          external: true,
          icon: "github",
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/abdullah-gomaa",
          href: "https://linkedin.com",
          external: true,
          icon: "linkedin",
        },
        {
          id: "portfolio",
          label: "معرض الأعمال",
          value: "ag-studio.dev",
          href: "#hero",
          external: false,
          icon: "globe",
        },
      ],
    },
  },
};