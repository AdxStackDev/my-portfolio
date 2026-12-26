export const personalInfo = {
  name: "Aditya Kumar Dixit",
  title: "Full Stack Developer",
  subtitle: "Python · Django · Flask · React.js · AWS",
  location: "Noida, India",
  email: "dixit99304@gmail.com",
  phone: "+91 9990662773",
  github: "https://github.com/AdxStackDev",
  linkedin: "https://www.linkedin.com/in/aditya-dixit-6b10a625b",
  summary: "Full Stack Developer with 7+ years of professional experience designing, developing, and maintaining scalable web applications, RESTful APIs, and microservices. Strong expertise in Python, Django, Flask, FastAPI, JavaScript, React.js, Next.js, Node.js, PHP, and Laravel. Experienced in relational and NoSQL databases, database optimization, AWS cloud services, Terraform, Docker, and CI/CD pipelines. Skilled in developing scalable backend architectures, integrating APIs, optimizing application performance, and building responsive frontend applications. Familiar with Agile/Scrum development methodologies, collaborative software development, and mentoring junior developers. Additional hands-on experience in Machine Learning, Generative AI, and Retrieval-Augmented Generation (RAG).",
};

export const workExperience = [
  {
    company: "Azine Web Technologies",
    location: "Ahmedabad, India",
    position: "Full Stack Developer",
    period: "June 2025 – August 2026",
    achievements: [
      "Developed Python-based data-processing services and Laravel REST APIs for high-volume fintech and identity-verification applications.",
      "Built and integrated backend microservices for IDMerit KYC/AML/KYX, handling identity-verification requests, API communication, verification responses, status processing, and audit data across systems processing 100,000–500,000 transactions daily.",
      "Developed React.js frontend components and modules integrated with Python and Laravel backend services to support secure, API-driven application workflows.",
      "Implemented Redis caching and integrated ClickHouse for high-volume search and audit-log workloads alongside MySQL and MongoDB.",
      "Investigated and optimized application performance across API, database, caching, and search layers; troubleshot production issues and supported reliable application operation.",
      "Supported CI/CD workflows for application deployment and infrastructure management.",
      "Worked with team members on feature delivery and mentored junior developers on backend development standards, API architecture, debugging, and project workflows.",
    ],
  },
  {
    company: "JoomDev",
    location: "Delhi (Remote), India",
    position: "Backend Developer",
    period: "February 2023 – February 2025",
    achievements: [
      "Designed and developed Python backend APIs and business logic for fintech platforms, including Fundkite, Juice Financial, Sensible, and MoneyThumb.",
      "Developed a reimbursement management portal using Django and React.js, implementing claim submission, multi-level L1/L2/L3 approval workflows, document management, and reimbursement tracking.",
      "Built automated document-processing pipelines integrating PDF, Excel, and Dropbox for business workflows supporting 10,000+ transactions daily.",
      "Developed lead-management functionality using Django and React.js, connecting frontend components with backend APIs and database operations.",
      "Implemented authentication and authorization workflows for backend applications and third-party API integrations.",
      "Automated recurring business processes using Pipedream to reduce manual processing and improve operational efficiency.",
      "Collaborated with development teams using Agile methodologies to plan, develop, test, and deliver application features.",
      "Collaborated with clients and cross-functional stakeholders to clarify requirements, troubleshoot technical issues, and deliver application features.",
    ],
  },
  {
    company: "WebMintra Technologies Pvt. Ltd.",
    location: "Noida, India",
    position: "Full Stack Developer",
    period: "April 2022 – January 2023",
    achievements: [
      "Developed and maintained Laravel and CodeIgniter web applications for an international education management portal.",
      "Implemented modules for university management, academic programs, student records, and role-based user management.",
      "Created database-driven CRUD functionality, SQL-backed workflows, and authentication features to support education management processes.",
    ],
  },
  {
    company: "Capgemini",
    location: "NSEZ, Noida, India",
    position: "Process Associate – Application Support & Development",
    period: "August 2019 – March 2022",
    achievements: [
      "Developed and maintained backend web application functionality using PHP.",
      "Managed healthcare-related MySQL data records, supporting data accuracy, database operations, and operational consistency.",
      "Provided application maintenance and issue resolution, troubleshooting reported issues and supporting day-to-day application operations.",
    ],
  },
  {
    company: "FranConnect",
    location: "Noida, India",
    position: "Internship Trainee",
    period: "September 2018 – February 2019",
    achievements: [
      "Completed foundational professional training in web application development using PHP and MySQL.",
      "Contributed to internal tooling and supported senior developers in client-facing project delivery.",
    ],
  },
];

export const education = [
  {
    institution: "IEC College of Engineering and Technology",
    location: "Greater Noida, Uttar Pradesh, India",
    degree: "Bachelor of Technology (B.Tech), Computer Science and Engineering",
    period: "2014 – 2018",
    affiliation: "Affiliated to AKTU (Dr. A.P.J. Abdul Kalam Technical University)",
  }
];

export const skills = {
  backend: [
    "Python", "Django", "Flask", "FastAPI",
    "PHP", "Laravel", "CodeIgniter",
    "Node.js", "RESTful APIs", "SOAP APIs", "GraphQL",
  ],
  frontend: [
    "React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3",
    "Tailwind CSS", "Bootstrap",
  ],
  databases: [
    "MySQL", "PostgreSQL", "MongoDB", "SQLite",
    "Redis", "ClickHouse", "Supabase",
  ],
  cloudAndDevOps: [
    "AWS (EC2, S3, Lambda, IAM, VPC)", "Terraform", "Docker",
    "CI/CD Pipelines", "Serverless Computing",
  ],
  aiAndMl: [
    "Machine Learning", "scikit-learn", "PyTorch",
    "Hugging Face Transformers", "YOLO", "Computer Vision",
    "RAG", "LangChain", "LangGraph", "Ollama", "LLM Integration",
  ],
  apiAndAuth: [
    "API Integration", "Authentication & Authorization",
    "OAuth 2.0", "JWT", "Laravel Sanctum", "Laravel Passport",
  ],
  tools: [
    "Git", "GitHub", "Postman", "Pipedream", "Cron Jobs",
  ],
};

export const projects = [
  {
    title: "IDMERIT KYX Dashboard",
    duration: "Aug – Oct 2025",
    company: "Azine Web Technologies",
    tech: "React.js, Laravel, MySQL, Redis, ClickHouse, Laravel Passport, REST APIs",
    description: [
      "Multi-tenant identity verification dashboard supporting Admin, Operator, and Client roles with granular permission controls.",
      "Integrated live KYC/AML/KYX API calls with real-time verification status tracking, result caching via Redis, and audit log storage in ClickHouse.",
      "Subscription management module with tier-based API quota enforcement, automated billing alerts, and usage analytics.",
    ],
  },
  {
    title: "HealthWell Reimbursement Portal",
    duration: "Mar – Jun 2024",
    company: "JoomDev",
    tech: "Django, React.js, MySQL, AWS S3, Pipedream, Dropbox API",
    description: [
      "End-to-end reimbursement management system covering claim submission, multi-level L1/L2/L3 approval workflows, document management, and reimbursement tracking.",
      "Integrated Dropbox and AWS S3 for document storage; built automated PDF and Excel processing pipelines for business workflows supporting 10,000+ transactions daily.",
      "Automated recurring notifications and business processes using Pipedream to reduce manual processing and improve operational efficiency.",
    ],
  },
  {
    title: "Laravel RAG Document Analyst",
    duration: "2026",
    company: "Personal Project",
    tech: "Laravel 13, PHP 8.3+, Ollama (Qwen 2.5 Coder 7B), SQLite, MySQL, Tailwind CSS v4, Vite",
    github: "https://github.com/AdxStackDev/laravel_rag_doc_analyst",
    description: [
      "Privacy-focused Retrieval-Augmented Generation application that lets users query documents locally without sending document data to cloud-based AI services.",
      "Implemented document ingestion, text chunking, contextual retrieval, and response-generation workflows using Ollama and Qwen 2.5 Coder 7B.",
      "Integrated Google Custom Search as an additional retrieval source for web-augmented queries.",
    ],
  },
  {
    title: "ML Skin Condition Detector",
    duration: "2026",
    company: "Personal Project",
    tech: "Python, FastAPI, YOLO, PyTorch, Computer Vision, REST APIs, HTML, CSS",
    github: "https://github.com/AdxStackDev/ml_skin1",
    description: [
      "Python computer-vision application using FastAPI for facial image processing and automated skin analysis.",
      "Integrated YOLO-based models to detect visible skin conditions including acne, scars, and dark circles; exposed REST API endpoints for image upload, model inference, and prediction workflows.",
      "Returns confidence scores and severity classification per detected condition; supports webcam capture and image upload.",
    ],
  },
  {
    title: "NSE F&O Options Dashboard",
    duration: "2026",
    company: "Personal Project",
    tech: "PHP 7.4+, cURL, Vanilla CSS, HTML, SVG, Vercel",
    live: "https://php-nse-oi-data.vercel.app",
    description: [
      "Professional-grade NSE Futures & Options open interest analytics dashboard fetching live data from NSE via cURL with zero external dependencies.",
      "Visualises OI buildup, PCR ratios, and top gainers/losers across contracts using pure PHP and SVG-based charts — no JS framework required.",
      "Deployed serverless on Vercel with PHP runtime; auto-refreshes market data on each request during trading hours.",
    ],
  },
  {
    title: "Larav Eventos - Event Management",
    duration: "2026",
    company: "Personal Project",
    tech: "Laravel 12, MongoDB, PHP, Laravel Sanctum, Tailwind CSS, Vite, PHPUnit",
    github: "https://github.com/AdxStackDev/larav_eventos",
    description: [
      "Comprehensive RESTful API for managing events, tickets, subscriptions, categories, locations, and tags on a MongoDB back-end.",
      "Laravel Sanctum token authentication with role-based access for organisers and attendees; full CRUD with pagination, filtering, and search.",
      "100% PHPUnit test coverage on all API endpoints; documented with Postman collection.",
    ],
  },
  {
    title: "Gmail Bulk Manager",
    duration: "2026",
    company: "Personal Project",
    tech: "PHP 7.4+, Google Gmail API v1, Google OAuth 2.0, Tailwind CSS, Vercel",
    live: "https://gmail-bulk-manger.vercel.app",
    description: [
      "Web app for bulk Gmail operations — label management, mass delete, archiving, and unsubscribe automation — via the Gmail API v1.",
      "Full OAuth 2.0 flow with token refresh; built entirely in PHP with Tailwind CSS UI; deployed on Vercel.",
    ],
  },
  {
    title: "App Sanatan - React Native App",
    duration: "2026",
    company: "Personal Project",
    tech: "React Native, JavaScript, Axios, Prokerala API, React Navigation, Metro",
    github: "https://github.com/AdxStackDev/app_sanatan",
    description: [
      "Cross-platform devotional app for the Hindu community featuring daily panchang, festival calendar, temple locator, and astrology data sourced from the Prokerala API.",
      "Drawer + native-stack navigation; linear gradient UI theming; Jest unit tests for core services.",
    ],
  },
];

export const certifications = [
  {
    name: "Machine Learning with Python",
    issuer: "IBM",
    date: "2025",
    icon: "🤖",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "2026",
    icon: "☁️",
  },
  {
    name: "Foundations of Prompt Engineering",
    issuer: "Amazon Web Services (AWS)",
    date: "2026",
    icon: "📊",
  },
  {
    name: "Python for Data Science",
    issuer: "IBM",
    date: "2025",
    icon: "🐍",
  },
  {
    name: "Power BI",
    issuer: "Simplilearn",
    date: "2025",
    icon: "📈",
  },
];