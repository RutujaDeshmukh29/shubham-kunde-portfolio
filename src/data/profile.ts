export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: 'Hardware / Robotics' | 'Web App' | 'Full Stack';
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  paperPdfUrl?: string;
  featured: boolean;
  highlights: string[];
}

export type SkillLevel = 'Strong' | 'Working' | 'Familiar';

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: SkillLevel }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'BarChart3' | 'Terminal' | 'Globe' | 'Flame';
  deliverable: string;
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
  name: "Shubham D. Kunde",
  handle: "shubham_kunde",
  title: "Freelance Python, Automation & Web App Developer",
  tagline: "Python automation, data dashboards, and Django and Firebase apps for small businesses.",
  bio: "I'm Shubham D. Kunde. I build Python automation, data dashboards, and Django and Firebase apps for small businesses. Co-author of a published research paper on AI-driven robotics. Open for freelance projects.",
  academicSummary: "B.Tech CSE student | Diploma in AI/ML",
  location: "Navi Mumbai, Maharashtra, India",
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
    { label: "Projects", value: "3" },
    { label: "Internships", value: "2" },
    { label: "Published Paper", value: "1" },
  ],

  services: [
    {
      id: "dashboards",
      title: "Data cleaning and dashboards",
      description:
        "Clean messy spreadsheets and databases, then build clear Power BI or Python dashboards.",
      iconName: "BarChart3",
      deliverable: "Power BI / Python",
    },
    {
      id: "automation",
      title: "Python automation",
      description:
        "Scripts that automate repetitive work such as reports, file handling and data entry.",
      iconName: "Terminal",
      deliverable: "Python Scripts",
    },
    {
      id: "django",
      title: "Django web apps",
      description:
        "Business websites and web apps with user login, database and admin panel.",
      iconName: "Globe",
      deliverable: "Django + SQL",
    },
    {
      id: "firebase",
      title: "Firebase apps",
      description:
        "Real-time apps with Firebase for sync and notifications.",
      iconName: "Flame",
      deliverable: "Real-Time Sync",
    },
  ] as ServiceItem[],

  experiences: [
    {
      id: "bitspark",
      company: "Bitspark Technologies Pvt. Ltd.",
      role: "Machine Learning & Data Analysis Intern",
      location: "Nashik, Maharashtra",
      period: "June 2025 – August 2025 (3 months)",
      badge: "ML & Data Dashboards",
      description: [
        "Developed and trained predictive machine learning models using Python and standard scientific computing libraries.",
        "Analyzed, preprocessed, and cleaned large datasets using Pandas and NumPy to prepare reliable inputs for reporting and models.",
        "Created interactive performance metrics dashboards in Power BI for clear stakeholder reporting.",
      ],
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Power BI", "Scikit-Learn"],
    },
    {
      id: "cybersanskar",
      company: "Cyber Sanskar Pvt. Ltd.",
      role: "Cyber Security & System Assessment Intern",
      location: "Nashik, Maharashtra",
      period: "June 2025 – August 2025 (3 months)",
      badge: "Cyber Security",
      description: [
        "Conducted basic vulnerability assessments and manual system testing to identify potential security weaknesses and unauthorized access points.",
        "Researched secure coding guidelines and network configuration standards to assist the team in developing mitigation strategies.",
        "Documented security findings and mitigation steps for internal reviews.",
      ],
      technologies: ["Cyber Security", "Vulnerability Assessment", "Network Testing", "Secure Coding", "Linux"],
    },
  ] as Experience[],

  education: [
    {
      degree: "B.Tech CSE (IoT & Cyber Security incl. Blockchain)",
      institution: "Smt. Indira Gandhi College of Engineering",
      location: "Navi Mumbai, Maharashtra",
      period: "Aug 2026 – Jun 2029",
      score: "Pursuing",
      highlights: [
        "Focusing on IoT systems, network security, and full-stack software engineering.",
      ],
    },
    {
      degree: "Diploma in Artificial Intelligence & Machine Learning",
      institution: "K. K. Wagh Polytechnic, Nashik",
      location: "Nashik, Maharashtra",
      period: "July 2023 – May 2026",
      score: "Aggregate: 87.71%",
      highlights: [
        "Specialized in Python, Machine Learning Algorithms, Data Structures, and Software Engineering.",
        "Co-author and developer on AgroBot (capstone and published paper).",
      ],
    },
    {
      degree: "SSC (Secondary School Certificate)",
      institution: "Vainateya Vidyalaya, Niphad",
      location: "Niphad, Nashik",
      period: "Jun 2022 – March 2023",
      score: "Percentage: 91.40%",
      highlights: ["Strong academic foundation in Mathematics and Science."],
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
      title: "AgroBot — Smart Robotic Lawn Mower",
      subtitle: "Published Paper (IJARCCE)",
      description:
        "AgroBot is a semi-automated robotic lawn mower built as a team project. It combines an Android app for control, Python and C code on the microcontroller side, and Firebase for real-time data sync with the sensors. Our team published the work in the IJARCCE journal.",
      longDescription:
        "AgroBot is a semi-automated robotic lawn mower built as a team project (Raspberry Pi 4, ROS, Pixhawk, LiDAR, YOLOv5 weed detection, Android app with Firebase, tested on a 500 m² field). It combines an Android app for control, Python and C code on the microcontroller side, and Firebase for real-time data sync with the sensors. Our team published the work in the IJARCCE journal.",
      category: "Hardware / Robotics",
      techStack: ["Android Studio", "Python", "C", "Firebase", "Raspberry Pi 4 / ROS"],
      githubUrl: "https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower",
      paperUrl: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
      paperPdfUrl: "/Paper Presentation.pdf",
      featured: true,
      highlights: [
        "Published paper in IJARCCE journal (co-author)",
        "Android app control with Firebase real-time sensor sync",
        "Python and C microcontroller-side integration",
        "500 m² field test with LiDAR & YOLOv5 weed detection",
      ],
    },
    {
      id: "ecommerce",
      title: "Django E-Commerce Platform",
      subtitle: "Full-Stack Web Store",
      description:
        "E-commerce web application built with Django featuring user authentication, product catalog, cart management, and order processing.",
      longDescription:
        "A web store built with Django backend architecture and HTML5/CSS3 interface. Features database model relationships, user authentication, session management, and product filtering.",
      category: "Web App",
      techStack: ["Django", "Python", "HTML5", "CSS3", "SQLite / MySQL"],
      githubUrl: "https://github.com/skpatil9022",
      featured: true,
      highlights: [
        "Django MVC pattern architecture",
        "User registration, login sessions & admin panel",
        "Shopping cart & order flow",
      ],
    },
    {
      id: "instagram-clone",
      title: "Instagram Full-Stack Clone",
      subtitle: "Social Media Web App",
      description:
        "Custom social web app simulating core Instagram features including post feeds, relational database schema design, and user profiles.",
      longDescription:
        "A full-stack social network clone utilizing HTML/CSS front-end views powered by Python backend handlers and MySQL relational database running on a Wamp server environment.",
      category: "Full Stack",
      techStack: ["Python", "HTML5", "CSS3", "MySQL", "Wamp Server"],
      githubUrl: "https://github.com/skpatil9022",
      featured: true,
      highlights: [
        "Relational database design in MySQL",
        "Dynamic feed loading & user profiles",
        "Responsive web UI",
      ],
    },
  ] as Project[],

  skillCategories: [
    {
      title: "Programming Languages",
      iconName: "Code2",
      skills: [
        { name: "Python", level: "Strong" },
        { name: "SQL / MySQL", level: "Strong" },
        { name: "HTML / CSS", level: "Strong" },
        { name: "C", level: "Working" },
        { name: "Java", level: "Working" },
        { name: "PHP", level: "Familiar" },
      ],
    },
    {
      title: "Frameworks & ML Libraries",
      iconName: "Cpu",
      skills: [
        { name: "Django", level: "Strong" },
        { name: "Pandas", level: "Strong" },
        { name: "NumPy", level: "Strong" },
        { name: "Scikit-Learn", level: "Working" },
        { name: "Matplotlib", level: "Working" },
      ],
    },
    {
      title: "Databases & Cloud",
      iconName: "Database",
      skills: [
        { name: "MySQL", level: "Strong" },
        { name: "Firebase", level: "Working" },
        { name: "MariaDB", level: "Familiar" },
        { name: "Oracle", level: "Familiar" },
        { name: "AWS Cloud Foundations", level: "Familiar" },
      ],
    },
    {
      title: "Tools & Cyber Security",
      iconName: "ShieldCheck",
      skills: [
        { name: "Power BI", level: "Working" },
        { name: "Git / GitHub", level: "Working" },
        { name: "Figma", level: "Familiar" },
        { name: "Android Studio", level: "Familiar" },
        { name: "Vulnerability Assessment", level: "Familiar" },
      ],
    },
  ] as SkillCategory[],
};
