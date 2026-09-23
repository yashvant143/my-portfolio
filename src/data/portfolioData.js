// Centralized Portfolio Data Configuration
// Replace details in this file to update all content across the portfolio website

export const portfolioData = {
  personalInfo: {
    name: "Yashvant Soni",
    role: "Full Stack MERN Developer",
    typedRoles: [
      "Full Stack MERN Developer",
      "React.js & Frontend Specialist",
      "Node.js & Backend Architect",
      "UI/UX & Glassmorphism Specialist",
      "Problem Solver & Competitive Coder"
    ],
    tagline: "Building high-performance, scalable, and modern web applications with clean architecture.",
    bio: "Passionate Full Stack Developer with expertise in MongoDB, Express.js, React.js, and Node.js. Dedicated to crafting pixel-perfect, responsive web solutions that bridge the gap between complex logic and intuitive user experiences.",
    avatar: "/assets/hero_avatar_1784779264427.png",
    location: "INDORE",
    email: "soniyashvant999@gmail.com",
    phone: "+91 9755258577",
    availability: "Available for Roles & Freelance",
    resumeUrl: "/resume.pdf",
    stats: [
      { label: "Years Experience", value: "FRESHER" },
      { label: "Projects Completed", value: "15+" },
      { label: "LeetCode Problems", value: "200+" },
      { label: "Client Satisfaction", value: "100%" },
    ]
  },

  socialLinks: {
    github: "https://github.com/yashvant-soni",
    linkedin: "https://linkedin.com/in/yashvant-soni",
    leetcode: "https://leetcode.com/yashvant-soni",
    hackerrank: "https://hackerrank.com/yashvant-soni",
    youtube: "https://youtube.com/@yashvant-soni",
    email: "mailto:yashvant.soni.dev@gmail.com",
    phone: "tel:+919876543210"
  },

  about: {
    title: "About Me",
    subtitle: "Transforming ideas into polished, high-impact digital experiences.",
    careerObjective: "To secure a challenging position as a Full Stack Software Engineer where I can leverage my MERN stack skills, build scalable microservices, and collaborate with world-class engineering teams.",
    myJourney: [
      {
        year: "2023",
        title: "Started Computer Science Journey",
        description: "Discovered passion for web engineering and data structures at college."
      },
      {
        year: "2024",
        title: "Mastered MERN Stack",
        description: "Built full-stack applications with React, Node.js, Express, and MongoDB."
      },
      {
        year: "2025",
        title: "Software Engineering Internships",
        description: "Delivered production features for fast-growing startups and client projects."
      },
      {
        year: "2026 - Present",
        title: "Senior Staff Engineer & Open Source",
        description: "Architecting microservices, AI integrations, and high-performance Web apps."
      }
    ],
    funFacts: [
      { icon: "Code", text: "Solved over 200+ data structure & algorithm problems" },
      { icon: "Coffee", text: "Fueled by espresso and clean code refactoring" },
      { icon: "Sparkles", text: "Passionate about glassmorphic UI & micro-interactions" },
      { icon: "Globe", text: "Enthusiastic open-source contributor and tech writer" }
    ],
    technologiesILove: [
      "React.js", "Node.js", "TypeScript", "Tailwind CSS", "MongoDB", "Express.js", "Vite", "Framer Motion", "Docker", "Git"
    ]
  },

  skills: {
    categories: [
      {
        id: "frontend",
        name: "Frontend Development",
        icon: "Layout",
        description: "Crafting fast, interactive, and modern user interfaces",
        items: [
          { name: "React.js", level: 92, icon: "Code" },
          { name: "Next.js", level: 85, icon: "Layers" },
          { name: "JavaScript (ES6+)", level: 95, icon: "FileCode" },
          { name: "TypeScript", level: 88, icon: "FileText" },
          { name: "Tailwind CSS", level: 95, icon: "Palette" },
          { name: "HTML5 / CSS3", level: 98, icon: "Globe" },
          { name: "Redux Toolkit", level: 88, icon: "Cpu" },
          { name: "Framer Motion", level: 90, icon: "Zap" }
        ]
      },
      {
        id: "backend",
        name: "Backend & APIs",
        icon: "Server",
        description: "Building robust, secure, and scalable backend services",
        items: [
          { name: "Node.js", level: 90, icon: "Server" },
          { name: "Express.js", level: 92, icon: "Cpu" },
          { name: "RESTful APIs", level: 95, icon: "Globe" },
          { name: "GraphQL", level: 80, icon: "Share2" },
          { name: "JWT Auth & Security", level: 90, icon: "Shield" },
          { name: "Microservices", level: 82, icon: "Box" }
        ]
      },
      {
        id: "database",
        name: "Database Systems",
        icon: "Database",
        description: "Designing optimized schemas and high-throughput queries",
        items: [
          { name: "MongoDB", level: 92, icon: "Database" },
          { name: "Mongoose ORM", level: 90, icon: "HardDrive" },
          { name: "PostgreSQL", level: 82, icon: "Database" },
          { name: "Redis Caching", level: 78, icon: "Zap" },
          { name: "Firebase", level: 85, icon: "Flame" }
        ]
      },
      {
        id: "languages",
        name: "Programming Languages",
        icon: "Terminal",
        description: "Core languages for logic implementation and algorithms",
        items: [
          { name: "JavaScript", level: 95, icon: "FileCode" },
          { name: "TypeScript", level: 88, icon: "Code2" },
          { name: "C++", level: 85, icon: "Terminal" },
          { name: "Python", level: 80, icon: "FileCode2" }
        ]
      },
      {
        id: "tools",
        name: "DevOps & Tools",
        icon: "Wrench",
        description: "Essential workflow, deployment, and developer tools",
        items: [
          { name: "Git & GitHub", level: 94, icon: "GitBranch" },
          { name: "Docker", level: 80, icon: "Box" },
          { name: "Vite & Webpack", level: 90, icon: "Zap" },
          { name: "Postman API", level: 92, icon: "Send" },
          { name: "Vercel / Netlify", level: 95, icon: "Cloud" },
          { name: "VS Code", level: 98, icon: "Code" }
        ]
      },
      {
        id: "soft",
        name: "Professional & Soft Skills",
        icon: "Users",
        description: "Collaboration, problem solving, and effective delivery",
        items: [
          { name: "Problem Solving", level: 95, icon: "Brain" },
          { name: "Team Collaboration", level: 92, icon: "Users" },
          { name: "Agile / Scrum", level: 88, icon: "CheckCircle" },
          { name: "Clean Code & Refactoring", level: 95, icon: "Sparkles" },
          { name: "Technical Communication", level: 90, icon: "MessageSquare" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "blog-app",
      title: "MERN Stack Dev Blog Platform",
      category: "Full Stack",
      description: "A feature-packed developer blogging application with markdown support, user authentication, tag filtering, comment threads, and bookmarking.",
      longDescription: "Engineered a production-ready publishing platform built on the MERN stack. Features include JWT authentication with refresh tokens, draft saving, Cloudinary image upload integration, responsive glassmorphic UI, dynamic like system, and full SEO metadata generation.",
      image: "/assets/project_blog_app_1784779283059.png",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
      features: [
        "JWT Authentication & Role-based authorization",
        "Rich text & Markdown live preview editor",
        "Cloudinary CDN image hosting",
        "Real-time commenting & article bookmarking",
        "Optimized pagination & instant search filtering"
      ],
      github: "https://github.com/yashvant-soni/blog-app",
      demo: "https://blog-app-demo.vercel.app",
      featured: true
    },
    {
      id: "ai-resume-analyzer",
      title: "AI Resume Analyzer & ATS Optimizer",
      category: "AI / ML",
      description: "AI-driven application that parses resumes against target job descriptions, producing detailed ATS compatibility scores and actionable keyword tips.",
      longDescription: "Built an intelligent tool using React, Node.js, and OpenAI API to scan resumes against target roles. Provides comprehensive feedback on formatting, missing keywords, section breakdown, and ATS compliance percentage with automated downloadable reports.",
      image: "/assets/project_ai_resume_1784779297612.png",
      techStack: ["React", "Tailwind CSS", "Node.js", "OpenAI API", "PDFParser", "Framer Motion"],
      features: [
        "PDF & DOCX file drag-and-drop parsing",
        "ATS Score computation with visual dials & metrics",
        "AI keyword gap analysis & missing skill suggestions",
        "Downloadable tailored resume advice report",
        "Smooth Framer Motion progress animations"
      ],
      github: "https://github.com/yashvant-soni/ai-resume-analyzer",
      demo: "https://ai-resume-analyzer-demo.vercel.app",
      featured: true
    },
    {
      id: "smart-crop-advisory",
      title: "Smart Crop Advisory & AgriTech Portal",
      category: "Full Stack",
      description: "Precision agricultural dashboard providing farmers with real-time soil analytics, weather warnings, AI crop recommendation, and market rates.",
      longDescription: "An AgriTech platform designed to empower agricultural decision-making. Integrates weather forecasting APIs, soil parameter calculators, crop disease diagnostic guides, and regional market crop price tracking dashboards.",
      image: "/assets/project_smart_crop_1784779313693.png",
      techStack: ["React", "Express", "Node.js", "MongoDB", "Chart.js", "Weather API"],
      features: [
        "Real-time weather radar & microclimate alerts",
        "Interactive soil health & crop yield prediction graphs",
        "Multi-language support for regional accessibility",
        "Direct market price comparison charts",
        "Light/Dark glassmorphic responsive UI"
      ],
      github: "https://github.com/yashvant-soni/smart-crop-advisory",
      demo: "https://smart-crop-demo.vercel.app",
      featured: true
    },
    {
      id: "company-portfolio",
      title: "Next-Gen Corporate & Agency Showcase",
      category: "Frontend",
      description: "Ultra-modern agency portfolio featuring interactive 3D cards, smooth parallax scrolling, client testimonials carousel, and lead capture system.",
      longDescription: "Designed and developed a premium corporate showcase website for digital agencies. Focuses on high conversion, 60fps Framer Motion micro-animations, glassmorphism, responsive grid layouts, and custom contact modal workflows.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "EmailJS"],
      features: [
        "Glassmorphism dark/light design system",
        "Parallax smooth scroll section animations",
        "Interactive project filter showcase grid",
        "EmailJS automated lead capture form",
        "Lighthouse score of 98+ across performance & SEO"
      ],
      github: "https://github.com/yashvant-soni/company-portfolio",
      demo: "https://agency-showcase-demo.vercel.app",
      featured: false
    },
    {
      id: "weather-app",
      title: "Modern Live Weather & Radar Dashboard",
      category: "Frontend",
      description: "Clean responsive weather app with geolocation auto-detect, 7-day forecast, air quality indices, and hourly temperature charts.",
      longDescription: "Built a sleek live weather application leveraging OpenWeatherMap API. Features auto-location detection, dynamic animated weather backgrounds based on weather condition, UV index gauge, wind velocity map, and search history memory.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80",
      techStack: ["React", "JavaScript", "Tailwind CSS", "OpenWeather API", "Chart.js"],
      features: [
        "Geolocation-based weather detection",
        "7-day detailed weather forecasting & charts",
        "Dynamic background changes according to live weather",
        "Search city with auto-complete suggestions",
        "Air Quality Index (AQI) & UV index monitors"
      ],
      github: "https://github.com/yashvant-soni/weather-app",
      demo: "https://weather-dashboard-demo.vercel.app",
      featured: false
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "Full Stack Developer Intern",
      company: "TechNova Solutions Pvt Ltd",
      location: "Remote",
      period: "Jan 2024 - Jun 2024",
      type: "Internship",
      description: "Worked as a core engineer on client web applications, developing scalable REST APIs and responsive React components.",
      responsibilities: [
        "Developed and maintained 10+ reusable React component libraries using Tailwind CSS and Redux Toolkit.",
        "Engineered RESTful endpoints in Express.js with JWT authentication, handling 50k+ monthly active API calls.",
        "Optimized MongoDB database queries and indexes, reducing backend API response times by 35%.",
        "Collaborated with UI/UX designers and product managers in an Agile Scrum environment."
      ],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Git"]
    },
    {
      id: "exp-2",
      role: "MERN Stack Web Developer Intern",
      company: "InnoTech Digital Labs",
      location: "On-site",
      period: "Jul 2023 - Dec 2023",
      type: "Internship",
      description: "Assisted in building custom admin dashboards and real-time messaging interfaces for enterprise clients.",
      responsibilities: [
        "Constructed interactive data visualization dashboards using React, Chart.js, and Framer Motion.",
        "Implemented real-time notification engine using Socket.io and Node.js event listeners.",
        "Conduct unit testing and bug fixing, achieving 90%+ code coverage across key utility modules.",
        "Configured CI/CD pipelines on GitHub Actions and deployed applications to Vercel."
      ],
      technologies: ["React", "Node.js", "Socket.io", "Chart.js", "Vercel", "GitHub Actions"]
    }
  ],

  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "SUSHILLA DEVI BANSAL COLLAGE OF ENGINEERING",
      location: "Indore",
      period: "2023 - 2027",
      grade: "CGPA: 7.05 / 10.0",
      description: "Focused on Data Structures, Algorithms, Web Engineering, Database Systems, and Object-Oriented Software Design.",
      highlights: [
        "Lead Web Coordinator at College Tech Fest",
        "First prize winner in National Level Hackathon 2023",
        "Published technical paper on Web Performance Optimization"
      ]
    },
    {
      id: "edu-2",
      degree: "Senior Secondary Education (Class XII - Science)",
      institution: "State Senior Secondary High School",
      location: "Nalkheda",
      period: "2021 - 2023",
      grade: "Percentage: 74%",
      description: "Specialized in Physics, Chemistry, and Mathematics (PCM) with Distinction in Computer Science.",
      highlights: [
        "School topper in Computer Science",
        "Active member of Coding & Robotics Club"
      ]
    }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Meta Full Stack Developer Professional Certificate",
      issuer: "Meta (Coursera)",
      issueDate: "2024",
      credentialId: "META-FS-984729",
      credentialUrl: "https://coursera.org/verify/meta-full-stack",
      skills: ["React", "Node.js", "Database Systems", "API Design", "Version Control"]
    },
    {
      id: "cert-2",
      title: "MongoDB Certified Developer Associate",
      issuer: "MongoDB University",
      issueDate: "2023",
      credentialId: "MDB-DEV-339201",
      credentialUrl: "https://university.mongodb.com/verify",
      skills: ["MongoDB", "Aggregation Framework", "Indexing", "Data Modeling"]
    },
    {
      id: "cert-3",
      title: "React Web Developer Nanodegree",
      issuer: "Udacity",
      issueDate: "2023",
      credentialId: "UD-REACT-772910",
      credentialUrl: "https://udacity.com/certificate/verify",
      skills: ["React", "Redux", "React Router", "State Management"]
    },
    {
      id: "cert-4",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "2024",
      credentialId: "AWS-CCP-109283",
      credentialUrl: "https://aws.amazon.com/verification",
      skills: ["AWS S3", "EC2", "Cloud Architecture", "Serverless Basics"]
    }
  ],

  resume: {
    title: "Curriculum Vitae",
    subtitle: "Detailed overview of my professional experience, technical competencies, and academic background.",
    fileUrl: "/resume.pdf",
    highlights: [
      "2+ Years of hands-on MERN Stack web development experience",
      "Proficient in building high-performance React.js frontends & Node.js REST APIs",
      "Strong foundation in Data Structures, Algorithms, & Clean Architecture",
      "Experience with Git, Docker, CI/CD, and Vercel deployments"
    ]
  },

  contact: {
    title: "Get In Touch",
    subtitle: "Have a project in mind, a question, or want to discuss opportunities? Send me a message!",
    email: "soniyashvant999@gmail.com",
    phone: "+91 97552 58577",
    location: "Indore",
    availability: "Mon - Sat: 9:00 AM - 8:00 PM IST",
    formLabels: {
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message"
    },
    emailjsConfig: {
      serviceId: "service_portfolio",
      templateId: "template_portfolio",
      publicKey: "user_public_key_placeholder"
    }
  },

  seo: {
    title: "Yashvant Soni | Senior Staff Full Stack MERN Developer",
    description: "Modern production-ready developer portfolio for Yashvant Soni showcasing React, Node.js, MERN stack skills, projects, and experience.",
    keywords: "Yashvant Soni, Portfolio, React Developer, MERN Stack, Full Stack Developer, Frontend Engineer, Node.js, Web Design",
    author: "Yashvant Soni",
    siteUrl: "https://yashvantsoni.dev"
  }
};
