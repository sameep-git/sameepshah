export const experiences = [
  {
    id: "clinical-qa",
    role: "Software Engineer",
    company: "The Center for Cancer & Blood Disorders",
    location: "Fort Worth, TX",
    period: "Aug 2025 – May 2026",
    description: [
      "Led a six-person team building a full-stack QA platform for medical linear accelerators across 4 sites, processing 150,000+ data points with sub-second query performance using Next.js, React, ASP.NET Core, and PostgreSQL.",
      "Architected hybrid backend with ASP.NET Core API and Python ETL pipeline, implementing real-time file monitoring to automatically process machine logs.",
      "Deployed centralized PostgreSQL instance with OAuth 2.0 on shared network, enabling 20+ users across 4 facilities to access compliance data and generate reports, reducing report generation time by 93.3%."
    ],
    technologies: ["Next.js", "React", "ASP.NET Core", "PostgreSQL", "Python", "OAuth 2.0"],
    links: []
  },
  {
    id: "cbre-internship",
    role: "Software Engineering Intern",
    company: "CBRE",
    location: "Richardson, TX",
    period: "Jun 2025 - Aug 2025",
    description: [
      "Developed scalable solutions using AngularJS, Python, and Golang, to support an AI team serving over 20,000 monthly users across the company, deploying on AWS using Jenkins.",
      "Engineered a Semantic Kernel powered agent, improving API performance and creating a chart-generation tool to enhance data visualization capabilities.",
      "Developed real-time speech-to-text input and text-to-speech output functionalities, leveraging WebSockets, Google Cloud API for efficient and accurate communication."
    ],
    technologies: ["AngularJS", "Python", "Golang", "AWS", "Jenkins", "WebSockets", "Google Cloud API"],
    links: []
  },
  {
    id: "healthlit-research",
    role: "AI/ML Research Assistant",
    company: "HealthLit Research Lab",
    location: "Fort Worth, TX",
    period: "May 2024 - May 2025",
    description: [
      "Built a Retrieval-Augmented Generation (RAG) application using large language models (LLMs) to generate detailed audit reports on health literacy practices.",
      "Engineered responsive user interfaces using React and TailwindCSS for the RAG-based application, which were deployed using Firebase.",
      "Implemented a vector database with Qdrant and LangChain to retrieve relevant information for RAG, improving the accuracy of reports by 18%.",
      "Co-authored two peer-reviewed research papers, presented research at IEEE/ACM CHASE 2025 conference and received Best Paper Award at IMNS 2025."
    ],
    technologies: ["React", "TailwindCSS", "Firebase", "Qdrant", "LangChain", "Python", "PyTorch"],
    links: [
      {
        name: "IEEE/ACM CHASE 2025 Paper",
        url: "https://doi.org/10.1145/3721201.3725519"
      },
    ]
  },
  {
    role: "AI/ML Research",
    company: "NextGen AI Research Lab",
    location: "Fort Worth, TX",
    period: "Jan 2025 - May 2025",
    description: [
      "Built custom agentic framework routing 7 intent categories using LLM classification with fuzzy matching to intelligently answer 100+ student queries across lectures, homework, and syllabus",
      "Engineered production RAG system with FAISS vector search and HuggingFace embeddings, processing 1,500-token document chunks from 15+ course materials with 95%+ relevance accuracy",
      "Extended LangChain framework with 3 custom classes enabling dynamic document filtering, conversation memory management, and multi-chain routing for pedagogically-optimized responses without direct answers"
    ],
    technologies: ["LangChain",
      "Ollama",
      "FAISS",
      "HuggingFace",
      "Streamlit",
      "Python",
      "Pandas",
      "NumPy",
      "PyTorch",
      "Transformers"
    ],
    links: []
  },
  {
    role: "Undergraduate Teaching Assistant",
    company: "TCU CS Department",
    location: "Fort Worth, TX",
    period: "Aug 2023 - Dec 2023",
    description: [
      "Mentored over 60 students in Java programming, data structures, and algorithmic problem-solving by conducting weekly office hours, which led to a 20% improvement in student performance on coding assignments."
    ],
    technologies: ["Java", "Data Structures", "Algorithms"],
    links: []
  },
  {
    role: "Dining Services Chair",
    company: "TCU Student Government",
    location: "Fort Worth, TX",
    period: "Aug 2025 – May 2026",
    description: [
      "Led a 10-person Student Government committee and represented 13,000 students in discussions with university administrators and dining partners.",
      "Gathered student feedback, presented proposals to administrators, and served as the main point of contact for dining issues."
    ],
    technologies: ["Leadership", "Communication", "Project Management"],
    links: []
  },
  {
    role: "Resident Assistant",
    company: "TCU Housing",
    location: "Fort Worth, TX",
    period: "Aug 2024 – May 2026",
    description: [
      "Worked with a team of 10 resident assistants to organize more than 50 community events and respond to more than 35 emergencies."
    ],
    technologies: ["Leadership", "Crisis Management", "Event Planning"],
    links: []
  }
];

export const projects = [
  {
    id: "tes",
    title: "TES: TCU Econ Scheduler",
    category: "Scheduling software",
    description: "I built a distributed scheduler for TCU Economics. It collects faculty responses through Gmail API, extracts scheduling preferences through an LLM persisted through SQLite, and generates schedules with OR-Tools on AWS Lambda.",
    github: "https://github.com/sameep-git/tes",
  },
  {
    title: "MPC-Plus",
    category: "Clinical software",
    description: "I built a QA platform for four clinics that turns radiation machine logs into reports, cutting report generation time by 93.3%.",
    technologies: ["Python", "C#", ".NET", "React", "TailwindCSS", "PostgreSQL", "Docker"],
    github: "https://github.com/sameep-git/MPC-Plus",
    demo: null
  },
  {
    title: "Sidequest",
    category: "Mobile app",
    description: "A shared grocery app for roommates with errands, split costs, and location-based rewards.",
    technologies: ["React Native", "Expo", "Supabase", "TypeScript", "Swift", "PostgreSQL", "TailwindCSS", "Zustand"],
    github: "https://github.com/sameep-git/sidequest",
    demo: null
  },
  {
    id: "puckle",
    title: "Puckle",
    category: "Web game",
    description: "An NHL player guessing game with more than 100 active users.",
    technologies: ["React", "Supabase", "TailwindCSS", "PostgreSQL", "Python"],
    github: "https://github.com/sameep-git/puckle",
    demo: "https://puckle.vercel.app"
  },
  {
    title: "Virtual TA",
    description: "AI-powered teaching assistant with custom agentic framework that classifies student questions with 95% accuracy using RAG pipeline.",
    technologies: ["Ollama",
      "FAISS",
      "HuggingFace",
      "Streamlit",
      "Python",
      "Pandas",
      "NumPy",
      "PyTorch",
      "Transformers"
    ],
    github: "https://github.com/sameep-git/virtualTA",
    demo: null
  },
  {
    title: "HealthLit",
    description: "RAG powered app to make clinicians' lives easier and improving patient outcomes. Worked in conjunction with HealthLit Research Lab & Children's Health.",
    technologies: ["React", "TailwindCSS", "Firebase", "Qdrant", "LangChain", "Python", "PyTorch"],
    github: "https://github.com/sameep-git/HealthLitPro-RAG",
    demo: null
  },
  {
    title: "ExRx AI",
    description: "Working with UT Southwestern researchers, developing an AI powered exercise prescription generator for physical therapists to create personalized exercise plans for patients with heart conditions. (Currently in prototype phase)",
    technologies: ["React", "Gemini API"],
    github: "https://github.com/sameep-git/ExRxAI",
    demo: "https://ex-rx-ai.vercel.app/"
  },
  {
    title: "Chip-8 Emulator",
    description: "Emulated Chip-8 programming language using 35 operation codes to run and render games with real-time rendering using OpenGL.",
    technologies: ["Rust", "SDL2", "OpenGL", "Typescript"],
    github: "https://github.com/sameep-git/chip8",
    demo: null
  },
  {
    title: "DNS Resolver",
    description: "Built a DNS resolver implementing DNS protocol to construct and parse queries and responses, behaving like standard Linux functions dig and nslookup.",
    technologies: ["C++", "Networking", "Linux"],
    github: "https://github.com/sameep-git/dns-resolver",
    demo: null
  }
];
