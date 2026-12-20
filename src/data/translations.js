export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      switchToLight: "Switch to Light Mode",
      switchToDark: "Switch to Dark Mode",
      switchLang: "Switch to Arabic",
      langBadge: "AR",
    },
    hero: {
      badge: "FRONTEND DEVELOPER • REACT, VITE & TAILWIND",
      title: "Clean Front-End Interfaces Built With Discipline",
      description:
        "Undergraduate developer crafting responsive React applications, design-token systems, and transparent interactive flows with predictable state and clear architecture.",
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
      monogram: "FE",
    },
    about: {
      eyebrow: "ABOUT ME",
      title: "Transparent Code, Practical Execution",
      p1: "I am an undergraduate student and front-end developer focused on turning UI specs into maintainable React applications using Vite, Tailwind CSS, react-router-dom, axios, zustand, formik, and yup.",
      p2: "My workflow favors incremental, readable implementations over heavy abstractions—spanning DOM and localStorage utilities, instructor-reviewed GitHub repositories, and coursework experience with C# Windows Forms and SQL Server.",
      highlights: [
        { label: "Core Stack", value: "React • Vite • Tailwind" },
        { label: "State & Forms", value: "Zustand • Formik • Yup" },
        { label: "Engineering", value: "Git • Conventional Commits" },
      ],
    },
    services: {
      eyebrow: "SERVICES",
      title: "What I Build",
      items: [
        {
          id: "react-apps",
          title: "React & Vite Applications",
          description:
            "Multi-section portfolios and SPAs wired with react-router-dom, axios, zustand, and validated formik + yup workflows.",
        },
        {
          id: "design-tokens",
          title: "Tokenized UI & Glass Surfaces",
          description:
            "Centralized CSS custom properties, dark/light view transitions, and responsive layouts built without hardcoded values.",
        },
        {
          id: "crud-systems",
          title: "CRUD & Data-Driven Interfaces",
          description:
            "Dynamic tables, localStorage persistence, and structured client workflows backed by clean Git history.",
        },
      ],
    },
    projects: {
      eyebrow: "PROJECTS",
      title: "Selected Work",
      filterAll: "All",
      viewDetails: "Inspect",
      closeModal: "Close",
      highlightsLabel: "Key Implementation Details",
      stackLabel: "Stack",
      repoLabel: "GitHub Repository",
      demoLabel: "Live Preview",
      items: [
        {
          id: "user-management-app",
          category: "CRUD & State",
          filter: "JavaScript",
          title: "User Management Dashboard",
          summary:
            "Web app with localStorage persistence, dynamic table rendering, and inline record updates built with HTML, CSS, and JavaScript.",
          details:
            "Built around a single source of truth in localStorage so table rows stay in sync after create, edit, and delete operations without page reloads.",
          highlights: [
            "Dynamic DOM table rendering with querySelector & innerHTML",
            "Inline row editing and validation before persistence",
            "Clean separation between state helpers and UI rendering",
          ],
          stack: ["HTML", "CSS", "JavaScript", "localStorage"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
        {
          id: "todo-coursework",
          category: "Coursework",
          filter: "Bootstrap",
          title: "Interactive Todo Workspace",
          summary:
            "Task manager supporting creation, completion toggling, editing, and deletion for coursework evaluation.",
          details:
            "Focused on responsive grid spacing and immediate feedback for daily coursework tasks using Bootstrap components and vanilla JS.",
          highlights: [
            "Completion toggle states with clear visual hierarchy",
            "Edit-in-place flow with keyboard and button triggers",
            "Submitted and verified for instructor coursework review",
          ],
          stack: ["Bootstrap", "JavaScript", "DOM"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
        {
          id: "automotive-portal",
          category: "Multi-Page UI",
          filter: "Bootstrap",
          title: "Automotive Showcase & Auth",
          summary:
            "Multi-page automotive site paired with Sign In and Sign Up screens modeled after a Figma layout for instructor review.",
          details:
            "Translates a Figma layout into consistent multi-page navigation and authentication forms while preserving spacing and contrast.",
          highlights: [
            "Cohesive multi-page navigation across catalog and auth views",
            "Figma-to-Bootstrap layout fidelity on desktop and mobile",
            "Structured for straightforward React migration",
          ],
          stack: ["HTML", "CSS", "Bootstrap", "Figma"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
      ],
    },
    contact: {
      eyebrow: "CONTACT",
      title: "Let’s Collaborate",
      subtitle:
        "Open to front-end internships, junior roles, and code reviews.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submit: "Send Message",
      sentMessage: "Message validated and ready.",
      validation: {
        nameMin: "Too short",
        nameRequired: "Name is required",
        emailInvalid: "Invalid email",
        emailRequired: "Email is required",
        messageMin: "Message is too short",
        messageRequired: "Required",
      },
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عني",
      services: "الخدمات",
      projects: "المشاريع",
      contact: "تواصل",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToDark: "التبديل إلى الوضع الداكن",
      switchLang: "التبديل إلى الإنجليزية",
      langBadge: "EN",
    },
    hero: {
      badge: "مطور واجهات أمامية • REACT و VITE و TAILWIND",
      title: "واجهات ويب نظيفة وسريعة مبنية بانضباط",
      description:
        "طالب جامعي ومطور واجهات أمامية أعمل على بناء تطبيقات React متجاوبة وأنظمة Design Tokens وتجارب تفاعلية واضحة بحالة مستقرة وهيكلة قابلة للصيانة.",
      primaryCta: "شاهد المشاريع",
      secondaryCta: "تواصل معي",
      monogram: "FE",
    },
    about: {
      eyebrow: "نبذة عني",
      title: "وضوح الكود قبل التعقيد",
      p1: "أدرس في الجامعة وأعمل على تطوير واجهات أمامية قابلة للتوسع باستخدام Vite و Tailwind CSS و react-router-dom و axios و zustand و formik و yup.",
      p2: "أعتمد على التطوير التدريجي والشفاف بعيداً عن التجريدات الثقيلة، مع خبرة عملية في DOM و localStorage وإدارة مستودعات GitHub بنظام Conventional Commits إلى جانب قواعد بيانات سطح المكتب بـ C# و SQL Server.",
      highlights: [
        { label: "الأدوات الأساسية", value: "React • Vite • Tailwind" },
        { label: "الحالة والنماذج", value: "Zustand • Formik • Yup" },
        { label: "الهندسة", value: "Git • Conventional Commits" },
      ],
    },
    services: {
      eyebrow: "الخدمات",
      title: "ماذا أقدم",
      items: [
        {
          id: "react-apps",
          title: "تطبيقات React و Vite",
          description:
            "بناء مواقع ومعارض أعمال متعددة الأقسام مربوطة بـ react-router-dom و axios و zustand ونماذج تحقق بـ formik و yup.",
        },
        {
          id: "design-tokens",
          title: "أنظمة تصميم وأسطح زجاجية",
          description:
            "متغيرات CSS مركزية وانتقالات دائرية بين الدارك واللايت وتخطيطات متجاوبة بدون قيم صريحة.",
        },
        {
          id: "crud-systems",
          title: "واجهات إدارة وبيانات",
          description:
            "جداول ديناميكية وحفظ محلي عبر localStorage وتدفقات عمل منظمة بتاريخ Git نظيف.",
        },
      ],
    },
    projects: {
      eyebrow: "المشاريع",
      title: "أعمال مختارة",
      filterAll: "الكل",
      viewDetails: "معاينة",
      closeModal: "إغلاق",
      highlightsLabel: "أبرز تفاصيل التنفيذ",
      stackLabel: "التقنيات",
      repoLabel: "مستودع GitHub",
      demoLabel: "معاينة مباشرة",
      items: [
        {
          id: "user-management-app",
          category: "CRUD والحالة",
          filter: "JavaScript",
          title: "لوحة إدارة المستخدمين",
          summary:
            "تطبيق ويب يدعم الحفظ في localStorage وعرض الجداول ديناميكياً وتعديل السجلات مباشرة بـ HTML و CSS و JavaScript.",
          details:
            "مبني على مزامنة مباشرة مع localStorage بحيث تظل صفوف الجدول متطابقة بعد الإضافة والتعديل والحذف بدون إعادة تحميل.",
          highlights: [
            "تحديث ديناميكي للجدول عبر querySelector و innerHTML",
            "تعديل مباشر للسجلات مع تحقق قبل الحفظ",
            "فصل واضح بين منطق البيانات والعرض",
          ],
          stack: ["HTML", "CSS", "JavaScript", "localStorage"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
        {
          id: "todo-coursework",
          category: "مشاريع دراسية",
          filter: "Bootstrap",
          title: "مساحة مهام تفاعلية (Todo)",
          summary:
            "إدارة المهام من إضافة وتحديد الإنجاز والتعديل والحذف ضمن تسليمات المقرر الدراسي.",
          details:
            "يركز على تخطيط متجاوب واستجابة فورية لإدارة المهام الدراسية باستخدام Bootstrap و JavaScript.",
          highlights: [
            "تبديل حالة الإنجاز بوضوح بصري مباشر",
            "تعديل سريع للمهام مع الحفاظ على بساطة الكود",
            "مجهز ومراجع لتسليم المقرر الدراسي",
          ],
          stack: ["Bootstrap", "JavaScript", "DOM"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
        {
          id: "automotive-portal",
          category: "واجهات متعددة الصفحات",
          filter: "Bootstrap",
          title: "منصة سيارات وصفحات الدخول",
          summary:
            "موقع سيارات متعدد الصفحات مع شاشات تسجيل الدخول وإنشاء الحساب مستوحاة من تصميم Figma للتقييم.",
          details:
            "تحويل تصميم Figma إلى صفحات مترابطة ونماذج دخول مع الحفاظ على التباعد والتباين في مختلف المقاسات.",
          highlights: [
            "تنقل متناسق بين صفحات العرض وتسجيل الدخول",
            "مطابقة أبعاد Figma باستخدام Bootstrap",
            "هيكلة جاهزة للنقل إلى React",
          ],
          stack: ["HTML", "CSS", "Bootstrap", "Figma"],
          repoUrl: "https://github.com",
          demoUrl: "",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معي",
      title: "لنبدأ عملاً متقناً",
      subtitle:
        "متاح للتدريب في الواجهات الأمامية، الوظائف المبتدئة، ومراجعات الكود.",
      nameLabel: "الاسم",
      emailLabel: "البريد الإلكتروني",
      messageLabel: "الرسالة",
      submit: "إرسال الرسالة",
      sentMessage: "تم التحقق من الرسالة بنجاح.",
      validation: {
        nameMin: "الاسم قصير جداً",
        nameRequired: "الاسم مطلوب",
        emailInvalid: "البريد الإلكتروني غير صالح",
        emailRequired: "البريد الإلكتروني مطلوب",
        messageMin: "الرسالة قصيرة جداً",
        messageRequired: "الرسالة مطلوبة",
      },
    },
  },
};