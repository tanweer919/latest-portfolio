export const personalInfo = {
  name: "Md Tanweer Anwar",
  title: "Full Stack Engineer",
  subtitle: "Building scalable, high-performance mobile and web applications",
  location: "Kolkata, India",
  email: "tanweer.anwar919@gmail.com",
  phone: "+91 7979099373",
  linkedin: "https://www.linkedin.com/in/tanweer919/",
  github: "https://github.com/tanweer919",
  summary: `Software engineer with over 4 years of experience building scalable, high-performance mobile and web applications using Flutter, React and TypeScript. I have a strong background in designing modular frontend architectures and improving user experience for applications serving tens of thousands of users. My work includes a focus on performance optimization, resulting in significant load time reductions, and I have hands-on experience integrating AI models into user-facing features.`,
};

export const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "50K+", label: "Users Served" },
  { value: "15+", label: "Client Organizations" },
  { value: "40%", label: "Faster Load Times" },
];

export const experiences = [
  {
    company: "Pulsarml Global Corp",
    role: "Full Stack Engineer",
    location: "Remote",
    period: "Jan 2022 – Aug 2025",
    highlights: [
      "Architected and developed scalable web applications using React.js, Redux Toolkit, Node.js and TypeScript; supported 50,000+ enterprise users across 15+ client organizations.",
      "Built a Flutter mobile app for machinery performance and analytics.",
      "Improved frontend performance (code splitting, lazy loading, tree shaking, React.memo) achieving ~40% faster page loads.",
      "Designed RESTful APIs and GraphQL endpoints with NestJS/Express and PostgreSQL, handling 10,000+ daily requests with high availability.",
      "Implemented database indexing and query optimization to reduce response times.",
      "Established CI/CD using GitHub Actions, Docker and AWS EC2 to automate deployments and reduce manual errors.",
      "Led a team of 5 developers, mentored 3 junior engineers, and ran regular code reviews.",
      "Integrated third-party services: Stripe, AWS S3, SendGrid, and analytics platforms.",
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer",
    location: "Hyderabad, India",
    period: "Jan 2021 – Jan 2022",
    highlights: [
      "Developed an enterprise document management system with Node.js, Express, MongoDB, and React.js processing 25,000+ documents monthly for government clients.",
      "Implemented OAuth 2.0, RBAC and JWT authentication aligned to OWASP best practices.",
      "Automated document processing using Python, Pandas and OCR to reduce manual effort.",
      "Built responsive UIs with React.js and Material-UI, improving user experience metrics.",
      "Created automated tests with Jest, Cypress and Postman to improve quality and reduce bugs.",
    ],
  },
  {
    company: "Makenica Inc",
    role: "Lead Flutter Developer Intern",
    location: "Bangalore, India",
    period: "Jan 2020 – Apr 2020",
    highlights: [
      "Developed a cross-platform e-commerce mobile app using Flutter, Dart and Firebase (4.5+ store rating, 8,000+ downloads).",
      "Built an admin dashboard with Django, Python and PostgreSQL for inventory and analytics.",
      "Implemented FCM push notifications and an offline-first architecture with SQLite to improve retention.",
      "Ran A/B testing and UAT with 200+ beta users to raise conversion rates.",
      "Collaborated with UI/UX designers in Figma and delivered the project ahead of schedule.",
    ],
  },
];

export const projects = [
  {
    title: "FewMinutes",
    description:
      "E-Commerce Mobile App — Published cross-platform shopping app on Google Play Store with 4.3-star rating, featuring secure payments, order tracking, and Firebase backend integration.",
    tech: ["Flutter", "Firebase", "Payments", "Android"],
    featured: true,
    demoUrl:
      "https://play.google.com/store/apps/details?id=com.dekorner.dailymart",
  },
  {
    title: "CareerScalar",
    description:
      "AI-Powered Resume Optimizer and Job Matching Platform — An AI-powered job board that analyzes resumes, optimizes applications, generates tailored resumes with one click, and matches users with relevant opportunities.",
    tech: ["FastAPI", "Next.js", "AI/ML", "Python"],
    featured: true,
    demoUrl: "https://careerscalar.com/",
  },
  {
    title: "Recipify",
    description:
      "AI-Powered Cooking Assistant — A full-stack application with a Flutter frontend and Django backend that uses a fine-tuned T5 language model to generate personalized cooking recipes in realtime.",
    tech: ["Flutter", "Django", "T5 Model", "AI/ML"],
    featured: true,
    demoUrl:
      "https://play.google.com/store/apps/details?id=com.dekorner.recipify",
  },
  {
    title: "DefiVault Pro",
    description:
      "DeFi Portfolio Management — A web-based decentralized finance tracker with a complex UI for monitoring real-time asset data. Integrates with 1inch APIs to display token values, swap options, and transaction history.",
    tech: ["React", "Web3", "1inch API", "TypeScript"],
    featured: false,
    demoUrl: "https://defi-valult-pro.vercel.app/",
  },
  {
    title: "Football Mojo",
    description:
      "Live Football Analytics Platform — A real-time sports analytics dashboard using Flutter and Django, integrating third-party football APIs for live scores, player statistics, and match predictions.",
    tech: ["Flutter", "Django", "REST APIs", "Analytics"],
    featured: false,
    demoUrl: "https://play.google.com/store/apps/details?id=com.footballmojo",
  },
];

export const skillCategories = [
  {
    name: "Frontend Development",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Redux Toolkit",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind",
      "Material-UI",
    ],
  },
  {
    name: "Mobile Development",
    skills: [
      "Flutter",
      "Dart",
      "React Native",
      "Firebase",
      "Push Notifications",
      "App Store/Play Store Deployment",
    ],
  },
  {
    name: "Backend Development",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Django",
      "Python",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "JWT",
      "OAuth 2.0",
      "WebSockets",
    ],
  },
  {
    name: "Databases",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MySQL",
      "Firebase Firestore",
      "Query Optimization",
    ],
  },
  {
    name: "AI & Machine Learning",
    skills: [
      "TensorFlow",
      "PyTorch",
      "FastAPI",
      "Vertex AI",
      "T5 Fine-Tuning",
      "EfficientNet",
      "Transfer Learning",
      "Model Deployment",
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, Lambda, RDS)",
      "GCP (Vertex AI, Cloud Run)",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Terraform",
      "CI/CD",
    ],
  },
  {
    name: "Testing & Tools",
    skills: [
      "Jest",
      "Cypress",
      "Postman",
      "Git",
      "GitHub",
      "Webpack",
      "Vite",
      "ESLint",
      "Prettier",
      "Figma",
      "Jira",
    ],
  },
];

export const education = {
  institution: "Netaji Subhash Engineering College",
  location: "Kolkata, India",
  degree: "B.Tech in Computer Science & Engineering",
  graduationDate: "June 2020",
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];
