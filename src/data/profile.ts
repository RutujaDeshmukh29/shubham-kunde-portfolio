export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: 'AI / Hardware' | 'Web App' | 'Full Stack';
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  paperPdfUrl?: string;
  featured: boolean;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; tag?: string }[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  badge: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  highlights?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  badgeUrl?: string;
  pdfUrl?: string;
}

export const SHUBHAM_PROFILE = {
  name: "Shubham Kunde",
  handle: "shubham_kunde",
  title: "AI & ML Developer | Python & Cyber Security Practitioner",
  tagline: "Building intelligent machine learning systems, secure software applications, and IoT robotics.",
  bio: "Highly motivated AI & Machine Learning student at K. K. Wagh Polytechnic Nashik with strong foundational expertise in Python, Data Analysis, Machine Learning, Cyber Security, and Web Architecture. Author of a published international research paper on AI-driven robotics.",
  location: "Nashik, Maharashtra, India",
  email: "shubhamkunde48@gmail.com",
  phone: "+91-9022349472",
  github: "https://github.com/skpatil9022",
  linkedin: "https://www.linkedin.com/in/shubham-kunde-b77761346",
  resumePdf: "/Shubham Kunde CV.pdf",
  paperCertPdf: "/Paper Presentation.pdf",
  photoUrl: "/Shubham_kunde_photo.png",
  paperLink: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
  agrobotGithub: "https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower",

  stats: [
    { label: "AI/ML Diploma Aggregate", value: "87.35%" },
    { label: "SSC Board Percentage", value: "91.40%" },
    { label: "Industry Internships", value: "2 Completed" },
    { label: "Published Research Paper", value: "1 (IJARCCE)" },
  ],

  experiences: [
    {
      id: "bitspark",
      company: "Bitspark Technologies Pvt. Ltd.",
      role: "Machine Learning & Data Analysis Intern",
      location: "Nashik, Maharashtra",
      period: "Internship",
      badge: "AI / ML & Analytics",
      description: [
        "Developed and trained predictive machine learning models using Python and standard scientific computing libraries.",
        "Analyzed, preprocessed, and cleaned large datasets using Pandas and NumPy to optimize data pipelines for model intake.",
        "Created interactive performance metrics dashboards in Power BI for clear stakeholder decision-making and reporting.",
      ],
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI", "Scikit-Learn"],
    },
    {
      id: "cybersanskar",
      company: "Cyber Sanskar Pvt. Ltd.",
      role: "Cyber Security & System Assessment Intern",
      location: "Nashik, Maharashtra",
      period: "Internship",
      badge: "Cyber Security",
      description: [
        "Conducted basic vulnerability assessments and manual system penetration testing to identify unauthorized entry points.",
        "Researched secure coding guidelines and network configuration standards to assist in developing mitigation strategies.",
        "Documented potential security weaknesses and mitigation protocols for internal security audits.",
      ],
      technologies: ["Cyber Security", "Vulnerability Assessment", "Network Testing", "Secure Coding", "Linux"],
    },
  ] as Experience[],

  education: [
    {
      degree: "Diploma in Artificial Intelligence & Machine Learning",
      institution: "K. K. Wagh Polytechnic, Nashik",
      location: "Nashik, Maharashtra",
      period: "July 2023 – May 2026",
      score: "Aggregate: 87.35%",
      highlights: [
        "Specialized in Python, Machine Learning Algorithms, Data Structures, and Software Engineering.",
        "Lead author & developer on AgroBot AI-Powered Hardware & Robotics Capstone Project.",
      ],
    },
    {
      degree: "SSC (Secondary School Certificate)",
      institution: "Vainateya Vidyalaya, Niphad",
      location: "Niphad, Nashik",
      period: "Jun 2022 – March 2023",
      score: "Percentage: 91.40%",
      highlights: ["Academic excellence with top rank in Mathematics & Science foundational courses."],
    },
  ] as Education[],

  certifications: [
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      badgeUrl: "AWS Cloud",
    },
    {
      title: "HTML Course",
      issuer: "Infosys Springboard",
      badgeUrl: "Web Dev",
    },
    {
      title: "Database Management System",
      issuer: "Infosys Springboard",
      badgeUrl: "DBMS",
    },
    {
      title: "Programming in C",
      issuer: "Infosys Springboard",
      badgeUrl: "Core C",
    },
    {
      title: "AgroBot Research Paper Presentation Certificate",
      issuer: "National Conference / IJARCCE Journal",
      pdfUrl: "/Paper Presentation.pdf",
    },
  ] as Certification[],

  projects: [
    {
      id: "agrobot",
      title: "AgroBot — AI-Powered Smart Robotic Lawn Mower",
      subtitle: "Published Research Project (IJARCCE Journal)",
      description: "Semi-automated AI robotic lawn mower combining mobile application control, hardware embedded sensors, and real-time obstacle processing.",
      longDescription: "AgroBot is an intelligent, hardware-software integrated robotic mower engineered for automated agricultural and lawn maintenance. Built using an Android Studio mobile control application, Python backend processing, C microcontrollers, and Firebase real-time database synchronization. The team published an international research paper in IJARCCE.",
      category: "AI / Hardware",
      techStack: ["Android Studio", "Python", "C Programming", "Firebase", "IoT Hardware"],
      githubUrl: "https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower",
      paperUrl: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
      paperPdfUrl: "/Paper Presentation.pdf",
      featured: true,
      highlights: [
        "Published research paper in IJARCCE journal",
        "Mobile App controlled via Android Studio interface",
        "Real-time Firebase data sync & sensor telemetry",
        "Embedded Python & C hardware controller integration",
      ],
    },
    {
      id: "ecommerce",
      title: "Django E-Commerce Platform",
      subtitle: "Full-Stack Web Store",
      description: "Scalable e-commerce web application featuring user authentication, product catalog, cart management, and order processing.",
      longDescription: "A full-featured web store built with Django backend architecture and HTML5/CSS3 interface. Features database model relationships, secure user auth, session management, and responsive product filtering.",
      category: "Web App",
      techStack: ["Django", "Python", "HTML5", "CSS3", "SQLite / MySQL"],
      githubUrl: "https://github.com/skpatil9022",
      featured: true,
      highlights: [
        "Django MVC pattern architecture",
        "Secure user registration & login sessions",
        "Interactive shopping cart & checkout simulation",
      ],
    },
    {
      id: "instagram-clone",
      title: "Instagram Full-Stack Clone",
      subtitle: "Social Media Web App",
      description: "Custom social web app simulating core Instagram features including post feeds, database schema design, and user profiles.",
      longDescription: "A full-stack social network clone utilizing HTML/CSS front-end views powered by Python backend handlers and MySQL relational database running on a Wamp server environment.",
      category: "Full Stack",
      techStack: ["Python", "HTML5", "CSS3", "MySQL", "Wamp Server"],
      githubUrl: "https://github.com/skpatil9022",
      featured: true,
      highlights: [
        "Relational database design in MySQL",
        "Dynamic feed loading & user profiles",
        "Clean responsive web UI",
      ],
    },
  ] as Project[],

  skillCategories: [
    {
      title: "Programming Languages",
      iconName: "Code2",
      skills: [
        { name: "Python", level: 92, tag: "Primary" },
        { name: "C Language", level: 85 },
        { name: "Java", level: 78 },
        { name: "SQL / MySQL", level: 88, tag: "Database" },
        { name: "HTML5 / CSS3", level: 90 },
        { name: "PHP", level: 75 },
      ],
    },
    {
      title: "Frameworks & ML Libraries",
      iconName: "Cpu",
      skills: [
        { name: "Django", level: 86, tag: "Backend" },
        { name: "Pandas", level: 88, tag: "Data Analysis" },
        { name: "NumPy", level: 86, tag: "Data Science" },
        { name: "Matplotlib", level: 82, tag: "Visualization" },
        { name: "Scikit-Learn", level: 80 },
      ],
    },
    {
      title: "Databases & Cloud",
      iconName: "Database",
      skills: [
        { name: "MySQL", level: 90, tag: "Wamp / Server" },
        { name: "Firebase", level: 85, tag: "Real-time" },
        { name: "MariaDB", level: 80 },
        { name: "Oracle DBMS", level: 78 },
        { name: "AWS Cloud Foundations", level: 82, tag: "AWS Graduate" },
      ],
    },
    {
      title: "Tools & Cyber Security",
      iconName: "ShieldCheck",
      skills: [
        { name: "Power BI", level: 85, tag: "Dashboards" },
        { name: "VS Code", level: 95 },
        { name: "Git & GitHub", level: 88 },
        { name: "Android Studio", level: 80, tag: "Mobile" },
        { name: "Vulnerability Assessment", level: 82, tag: "Security" },
        { name: "Figma", level: 78 },
      ],
    },
  ] as SkillCategory[],

  softSkills: [
    "Problem Solving & Analytical Thinking",
    "Team Collaboration & Leadership",
    "Fast Learner & Adaptability",
    "Time Management",
    "Technical & Verbal Communication",
  ],
};
