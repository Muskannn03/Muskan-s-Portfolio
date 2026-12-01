export interface SkillItem {
  name: string;
  iconKey: string;
  category: SkillCategoryId;
}

export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "tools"
  | "other";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  organizationNote?: string;
  role: string;
  duration: string;
  period?: string;
  type: string;
  location?: string;
  certificatePdfPath?: string;
  certificateDriveUrl?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  status: "Completed" | "Ongoing Project";
  featured?: boolean;
  description: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  imagePath?: string;
  previewType: "corporate" | "medical" | "links" | "ai-agent" | "finance";
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location?: string;
  coursework?: string[];
  highlight?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  score?: string;
  credentialId?: string;
  credentialUrl?: string;
  pdfPath?: string;
  driveUrl?: string;
  category: string;
}

export interface ExtracurricularItem {
  id: string;
  organization: string;
  role: string;
  badge: string;
  responsibilities: string[];
}

export const siteConfig = {
  name: "Muskan L. Kapri",
  shortName: "Muskan Kapri",
  monogram: "MK.",
  title: "Muskan Kapri | Full-Stack Developer & IT Engineering Student",
  professionalHeadline:
    "Information Technology Engineering Student | Full-Stack Developer | AI Enthusiast",
  description:
    "Explore the portfolio of Muskan Kapri, an Information Technology engineering student and full-stack developer building modern web applications and AI-powered solutions.",
  location: "Mumbai, India",
  email: "kaprimuskan6@gmail.com",
  phone: "+91 9920894980",
  resumePath: "/resume/Muskan_Kapri_Resume.pdf",
  // Set profileImagePath to "/images/profile.jpg" after placing your photo in public/images/profile.jpg
  profileImagePath: "/images/profile.jpg",
  // Configure your social links via environment variables or directly here
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Muskannn03",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/muskan-kapri-101504324/",
  certificatesFolderUrl:
    "https://drive.google.com/drive/u/0/folders/1MPFs07-2nPAPwgfmlUmOQO-_g2Un89fs",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://muskankapri.vercel.app",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const heroData = {
  eyebrow: "HELLO, I'M MUSKAN KAPRI",
  heading: "Building Digital Experiences Through Code.",
  supportingText:
    "An Information Technology engineering student passionate about building scalable web applications, intelligent systems, and meaningful digital experiences.",
  labels: [
    "Full-Stack Developer",
    "IT Engineering Student",
    "AI Enthusiast",
  ],
  metadata: [
    { label: "LOCATION", value: "MUMBAI, INDIA" },
    { label: "FOCUS", value: "FULL-STACK DEVELOPMENT" },
    { label: "STATUS", value: "BUILDING & LEARNING" },
  ],
  ecosystemStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring Boot",
    "PostgreSQL",
  ],
};

export const aboutData = {
  heading: "Curiosity Drives. Code Creates.",
  paragraphs: [
    "I'm currently pursuing my Bachelor of Engineering in Information Technology at Thakur College of Engineering and Technology, Mumbai.",
    "I enjoy exploring technology, developing practical solutions, and transforming ideas into functional digital products.",
    "From responsive web applications to full-stack systems and AI-powered projects, I continuously explore new ways to solve real-world problems.",
  ],
  philosophy: "Learn continuously. Build intentionally. Improve consistently.",
  summary:
    "I am an Information Technology undergraduate passionate about building modern, scalable, and user-centric web applications. I have hands-on experience in full-stack development using React, Next.js, Node.js, Spring Boot, PostgreSQL, and modern development tools. I enjoy integrating AI capabilities into applications and building solutions that solve real-world problems.",
  cards: [
    {
      value: "8.73/10",
      label: "CGPA",
      detail: "Current Academic Standing",
    },
    {
      value: "2028",
      label: "Graduation",
      detail: "Expected B.E. Completion",
    },
    {
      value: "Mumbai, India",
      label: "Location",
      detail: "Thakur College of Engineering & Technology",
    },
    {
      value: "Information Technology",
      label: "Discipline",
      detail: "Full-Stack & AI Systems",
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming",
    description: "Core languages for systems logic, OOP, and web engineering.",
    items: [
      { name: "C", iconKey: "c", category: "languages" },
      { name: "Java", iconKey: "java", category: "languages" },
      { name: "JavaScript", iconKey: "javascript", category: "languages" },
      { name: "TypeScript", iconKey: "typescript", category: "languages" },
      { name: "HTML5", iconKey: "html5", category: "languages" },
      { name: "CSS3", iconKey: "css3", category: "languages" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Component-driven interfaces, SSR, and responsive layouts.",
    items: [
      { name: "React.js", iconKey: "react", category: "frontend" },
      { name: "Next.js", iconKey: "nextjs", category: "frontend" },
      { name: "Angular", iconKey: "angular", category: "frontend" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "API architecture, server logic, and enterprise services.",
    items: [
      { name: "Node.js", iconKey: "nodejs", category: "backend" },
      { name: "Express.js", iconKey: "express", category: "backend" },
      { name: "Spring Boot", iconKey: "springboot", category: "backend" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational schemas, document stores, and type-safe ORMs.",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql", category: "databases" },
      { name: "MySQL", iconKey: "mysql", category: "databases" },
      { name: "MongoDB", iconKey: "mongodb", category: "databases" },
      { name: "Prisma", iconKey: "prisma", category: "databases" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Version control, cloud infrastructure, containers, and design.",
    items: [
      { name: "Git", iconKey: "git", category: "tools" },
      { name: "GitHub", iconKey: "github", category: "tools" },
      { name: "VS Code", iconKey: "vscode", category: "tools" },
      { name: "AWS", iconKey: "aws", category: "tools" },
      { name: "Docker", iconKey: "docker", category: "tools" },
      { name: "Figma", iconKey: "figma", category: "tools" },
      { name: "Canva", iconKey: "canva", category: "tools" },
    ],
  },
  {
    id: "other",
    label: "Additional",
    description: "Architectural practices, workflows, and AI capabilities.",
    items: [
      { name: "REST APIs", iconKey: "api", category: "other" },
      { name: "Responsive Design", iconKey: "responsive", category: "other" },
      { name: "Agile Methodologies", iconKey: "agile", category: "other" },
      { name: "AI Integration", iconKey: "ai", category: "other" },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "sugamaya",
    company: "Sugamaya",
    organizationNote: "Shreshth Sugamaya Governance LLP",
    role: "Frontend Developer Intern",
    duration: "1 Month",
    period: "12 July 2026 – 13 August 2026",
    type: "Internship",
    location: "Mumbai, India",
    certificatePdfPath: "/experience/sugamaya-internship-certificate.pdf",
    certificateDriveUrl:
      "https://drive.google.com/file/d/1efMc4lMSXUljkkr_fG5uoKbKGpgkPh1W/view",
    responsibilities: [
      "Developed responsive user interface components.",
      "Optimized frontend experiences.",
      "Translated design mockups into functional interfaces.",
      "Collaborated with team members.",
      "Improved cross-device compatibility.",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "UI Optimization",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "aisa",
    number: "04",
    slug: "aisa-ai-student-agent",
    title: "AISA – AI Student Agent",
    subtitle: "AI-Powered Academic Assistant with Local RAG & Streaming",
    status: "Ongoing Project",
    featured: true,
    description:
      "Building an AI-powered student assistant designed to simplify academic task management, assignments, deadlines, and study-related queries.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Ollama"],
    features: [
      "Ollama-powered local AI integration.",
      "Conversational memory.",
      "Retrieval-Augmented Generation (RAG).",
      "Academic task management.",
      "Assignment and deadline assistance.",
      "PostgreSQL integration.",
      "Real-time AI response streaming.",
    ],
    githubUrl: "https://github.com/Muskannn03/ai-student-agent-",
    liveUrl: "",
    previewType: "ai-agent",
  },
  {
    id: "adarsh-engineering",
    number: "01",
    slug: "adarsh-engineering-website",
    title: "Adarsh Engineering Website",
    subtitle: "Corporate Web Platform & Inquiry Pipeline",
    status: "Completed",
    description:
      "Developed a responsive corporate website showcasing company services, projects, and business information.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Nodemailer"],
    features: [
      "Responsive corporate interface.",
      "Company service and project showcase.",
      "Backend-integrated contact form.",
      "Email inquiry functionality using Node.js and Nodemailer.",
      "Cross-device optimization.",
    ],
    liveUrl: "https://www.adarshengineeringfabricators.com/",
    githubUrl: "https://github.com/Muskannn03/Adarsh-Engineering-Portfolio-Weebsite",
    previewType: "corporate",
  },
  {
    id: "dr-arpit-sohane",
    number: "02",
    slug: "dr-arpit-sohane-portfolio",
    title: "Dr. Arpit Sohane – Doctor Portfolio",
    subtitle: "Bilingual Medical Portfolio & OPD Appointment Booking",
    status: "Completed",
    description:
      "Built and deployed a bilingual professional portfolio and OPD appointment-booking web application for a medical specialist.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
    features: [
      "English and Hindi language support.",
      "Professional profile and credentials.",
      "Research publication showcase.",
      "Clinical services section.",
      "Appointment request functionality.",
      "Responsive backend contact pipeline.",
    ],
    githubUrl: "https://github.com/Muskannn03/Dr.-Arpit-Sohane",
    liveUrl: "https://www.drarpitsohane.com/",
    previewType: "medical",
  },
  {
    id: "smartlink-hub",
    number: "03",
    slug: "smartlink-hub",
    title: "SmartLink Hub",
    subtitle: "Full-Stack Digital Link Organization Platform",
    status: "Completed",
    description:
      "Developed a full-stack platform that allows users to efficiently store, organize, and manage important digital links.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    features: [
      "Dynamic link management.",
      "Complete CRUD functionality.",
      "MySQL database integration.",
      "Clean and intuitive interface.",
      "Responsive design.",
    ],
    githubUrl: "https://github.com/Muskannn03/SmartLink-hub",
    liveUrl: "",
    previewType: "links",
  },
  {
    id: "bachat",
    number: "05",
    slug: "bachat-personal-finance",
    title: "BACHAT – Personal Finance & Budget Management System",
    subtitle: "Full-Stack Financial Tracking & Goal Analytics",
    status: "Ongoing Project",
    description:
      "Developing a centralized personal financial management system to track income, expenses, budgets, and savings goals.",
    technologies: ["Angular", "Spring Boot", "PostgreSQL", "REST APIs"],
    features: [
      "Income and expense tracking.",
      "Category-wise budget management.",
      "Savings goal tracking.",
      "RESTful API architecture.",
      "Spring Boot backend.",
      "PostgreSQL transactional data management.",
      "Financial insights dashboard.",
    ],
    githubUrl: "https://github.com/Muskannn03/Personal-Finance-and-Budget-management-",
    liveUrl: "",
    previewType: "finance",
  },
];

export const educationList: EducationItem[] = [
  {
    id: "tcet",
    institution: "Thakur College of Engineering and Technology, Mumbai",
    degree: "Bachelor of Engineering (B.E.) – Information Technology",
    period: "Expected Graduation: 2028",
    scoreLabel: "Current CGPA",
    scoreValue: "8.73 / 10",
    location: "Mumbai, India",
    highlight: true,
    coursework: [
      "Data Structures",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Web Development",
    ],
  },
  {
    id: "hsc",
    institution: "Higher Secondary Certificate (HSC)",
    degree: "Class XII – Senior Secondary Education",
    period: "Completed",
    scoreLabel: "Percentage",
    scoreValue: "71.33%",
  },
  {
    id: "ssc",
    institution: "Secondary School Certificate (SSC)",
    degree: "Class X – Secondary Education",
    period: "Completed",
    scoreLabel: "Percentage",
    scoreValue: "82.20%",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "google-ux",
    title: "Google UX Design Professional Certificate",
    issuer: "Coursera",
    date: "August 2025",
    category: "UI/UX Design",
    credentialUrl: "https://coursera.org/verify/professional-cert/JSV57Q76DWLB",
    pdfPath: "/certificates/google-ux-design-certificate.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1eWR2XkqHlGObLbys06Z-gi7bVC-W3xos/view",
  },
  {
    id: "fullstack-iitg",
    title: "Full Stack Web Development",
    issuer: "IIT Guwahati / 1Stop",
    date: "January – February 2025",
    category: "Full-Stack Engineering",
    credentialUrl: "https://1stop.ai/verify-certificate",
    pdfPath: "/certificates/full-stack-web-dev-iit-guwahati.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1miVLdWvy19gjMD_CQRRQA4debSOLQcaR/view",
  },
  {
    id: "java-iitb",
    title: "Java Training",
    issuer: "Spoken Tutorial, IIT Bombay",
    date: "March 2025",
    score: "Score: 87.50%",
    credentialId: "4233354BCZ",
    category: "Programming",
    pdfPath: "/certificates/java-training-iit-bombay.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1DlKDuuNr-kdCMQp8_lTuADkusPt44j_d/view",
  },
  {
    id: "digital-marketing",
    title: "Social Media and Digital Marketing Fundamentals",
    issuer: "Digital Marketing Institute · Coursera",
    date: "December 2025",
    category: "Digital Strategy",
    credentialUrl: "https://coursera.org/verify/P76LPGZ5U3VZ",
    pdfPath: "/certificates/digital-marketing-certificate.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1s3YkMElYznzNFYO14qb4b67w7tpeFdIG/view",
  },
  {
    id: "isro-hack2skill",
    title: "Bharatiya Antariksh Hackathon 2026 – Certificate of Participation",
    issuer: "Indian Space Research Organisation (ISRO) · Hack2skill",
    date: "2026",
    credentialId: "2026H2S06BAH-P42288",
    category: "Hackathon",
    pdfPath: "/certificates/hack2skill-certificate.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1Y6S1Xx6QUR_Pka97I5D-4NT8v4V1iBj7/view",
  },
];

export const extracurriculars: ExtracurricularItem[] = [
  {
    id: "acm-tcet",
    organization: "ACM-TCET",
    role: "Sponsorship and PR Marketing Working Committee Member",
    badge: "Outreach & PR",
    responsibilities: [
      "Managed public relations and outreach strategies.",
      "Contributed to corporate sponsorship activities.",
      "Supported technical events and symposiums.",
    ],
  },
  {
    id: "iste-tcet",
    organization: "ISTE TCET Student Chapter",
    role: "Creative and Technical Team Member",
    badge: "Creative & Tech",
    responsibilities: [
      "Designed creative graphics.",
      "Managed event web pages.",
      "Coordinated technical workshops.",
    ],
  },
];

