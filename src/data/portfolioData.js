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
    github: "https://github.com/yashvant143?tab=repositories",
    linkedin: " https://www.linkedin.com/in/yashvant-soni-03898a299?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    leetcode: " https://leetcode.com/u/Ps8veKLzlJ/",
    hackerrank: "https://hackerrank.com/yashvant-soni",
    youtube: "https://youtube.com/@yashvant-soni",
    email: "mailto:soniyashvant999@gmail.com",
    phone: "tel:+91 9755258577"
  },

  about: {
    title: "About Me",
    subtitle: "Transforming ideas into polished, high-impact digital experiences.",
    careerObjective: "To secure a challenging position as a Full Stack Software Engineer where I can leverage my MERN stack skills, build scalable microservices, and collaborate with world-class engineering teams.",
    myJourney: [
  {
    year: "2023",
    title: "Started B.Tech in Computer Science",
    description: "Started my B.Tech in Computer Science Engineering and began building a strong foundation in programming and computer science."
  },
  {
    year: "2024",
    title: "Started MERN Stack Development",
    description: "Started learning the MERN stack and developed full-stack web applications using React, Node.js, Express.js, and MongoDB."
  },
  {
    year: "2025",
    title: "Internship at Crystal Tech Private Limited",
    description: "Joined Crystal Tech Private Limited as an intern and gained practical experience by working on real-world web development projects."
  },
  {
    year: "2026",
    title: "Deployed Full-Stack Projects",
    description: "Built and deployed full-stack projects, applying my MERN stack skills to create practical and production-ready web applications."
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
      description: "Building responsive and user-friendly web interfaces",
      items: [
        { name: "HTML5", icon: "Code" },
        { name: "CSS3", icon: "Palette" },
        { name: "JavaScript (ES6+)", icon: "FileCode" },
        { name: "React.js", icon: "Layers" },
        { name: "Tailwind CSS", icon: "Wind" },
        { name: "Bootstrap", icon: "Globe" }
      ]
    },

    {
      id: "backend",
      name: "Backend Development",
      icon: "Server",
      description: "Developing server-side applications and REST APIs",
      items: [
        { name: "Node.js", icon: "Server" },
        { name: "Express.js", icon: "Cpu" },
        { name: "REST APIs", icon: "Globe" },
        { name: "JWT Authentication", icon: "Shield" }
      ]
    },

    {
      id: "database",
      name: "Database Management",
      icon: "Database",
      description: "Working with databases and managing application data",
      items: [
        { name: "MongoDB", icon: "Database" },
        { name: "Mongoose", icon: "HardDrive" },
        { name: "MySQL", icon: "Database" },
        { name: "SQL", icon: "Code" }
      ]
    },

    {
      id: "languages",
      name: "Programming Languages",
      icon: "Terminal",
      description: "Programming fundamentals and problem-solving",
      items: [
        { name: "Java", icon: "Coffee" },
        { name: "JavaScript", icon: "FileCode" },
        { name: "C++", icon: "Terminal" }
      ]
    },

    {
      id: "tools",
      name: "Tools & Technologies",
      icon: "Wrench",
      description: "Development tools, API testing and version control",
      items: [
        { name: "Git", icon: "GitBranch" },
        { name: "GitHub", icon: "Github" },
        { name: "Postman", icon: "Send" },
        { name: "VS Code", icon: "Code" },
        { name: "Vite", icon: "Zap" },
        { name: "Vercel", icon: "Cloud" },
        { name: "Netlify", icon: "Cloud" }
      ]
    },

    {
      id: "soft",
      name: "Professional Skills",
      icon: "Users",
      description: "Personal abilities and professional collaboration",
      items: [
        { name: "Problem Solving", icon: "Brain" },
        { name: "Teamwork", icon: "Users" },
        { name: "Quick Learning", icon: "BookOpen" },
        { name: "Adaptability", icon: "RefreshCw" },
        { name: "Client Communication", icon: "MessageSquare" },
        { name: "Time Management", icon: "Clock" }
      ]
    }
  ]
},

projects: [
  {
    id: "smart-placement-management",
    title: "Smart Placement Management System",
    category: "Full Stack",
    description: "A web-based placement management application that helps students, HR teams, and placement administrators manage job opportunities, applications, interviews, and placement activities.",
    longDescription: "Developed a full-stack placement management system using the MERN stack. The application provides separate functionalities for students, HR teams, and administrators to manage student profiles, job opportunities, applications, interviews, and placement records.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT"
    ],
    features: [
      "Student registration and login",
      "Student profile and resume management",
      "Job and company management",
      "Job application tracking",
      "Interview scheduling and management",
      "HR and Admin dashboards",
      "Application status management"
    ],
    github: "https://github.com/yashvant143/placement-Management",
    featured: true
  },

  {
    id: "smart-rental-management",
    title: "Smart Rental & Property Management System",
    category: "Full Stack",
    description: "A web application designed to manage rental properties, tenants, rental agreements, and property-related documents through a centralized platform.",
    longDescription: "Developed a full-stack rental and property management application using MongoDB, Express.js, React.js, and Node.js. The system helps manage property information, tenant records, rental agreements, and document uploads. It also includes authentication and cloud-based file storage integration.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Cloudinary",
      "Multer"
    ],
    features: [
      "User registration and authentication",
      "Property listing and management",
      "Tenant information management",
      "Rental agreement management",
      "Document upload functionality",
      "Cloudinary file storage integration",
      "Rental and property status tracking"
    ],
    github: "YOUR_GITHUB_REPOSITORY_URL",
    featured: true
  },

  {
    id: "resume-analyzer",
    title: "Resume Analyzer System",
    category: "Full Stack",
    description: "A resume analysis application that evaluates resume content and provides ATS-oriented feedback based on job descriptions.",
    longDescription: "Developed a resume analyzer using React.js, Node.js, Express.js, and MongoDB. The application supports PDF and DOCX resume uploads, extracts relevant information, analyzes skills and experience, and compares resume content with job descriptions to provide matching results and improvement suggestions.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT"
    ],
    features: [
      "PDF and DOCX resume upload",
      "Resume parsing and information extraction",
      "Skills and experience analysis",
      "Job description keyword matching",
      "Resume matching score",
      "ATS-oriented improvement suggestions"
    ],
    github: "https://github.com/yashvant143/resume-ai",
    featured: true
  },

  {
    id: "task-manager",
    title: "Task Manager",
    category: "Full Stack",
    description: "A task management application that allows users to create, organize, update, delete, and track their daily tasks.",
    longDescription: "Developed a full-stack task management application using React.js, Node.js, Express.js, and MongoDB. The application provides user authentication and task management functionality with a responsive interface.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "JWT"
    ],
    features: [
      "User registration and login",
      "Create and manage tasks",
      "Update and delete tasks",
      "Task status tracking",
      "MongoDB data storage",
      "Responsive user interface"
    ],
    github: "https://github.com/yashvant143/Task-manager",
    featured: true
  },

  {
    id: "maa-bagalamukhi-temple",
    title: "Maa Bagalamukhi Temple Website",
    category: "Frontend & Full Stack",
    description: "A responsive temple website providing information about Maa Bagalamukhi Temple, its history, services, events, and visitor information.",
    longDescription: "Designed and developed a temple website using React.js and the MERN stack. The website presents temple information, services, events, gallery content, and contact details through a responsive and user-friendly interface.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JavaScript"
    ],
    features: [
      "Temple information and history",
      "Services and event information",
      "Image gallery",
      "Contact information",
      "Responsive mobile and desktop layout"
    ],
    github: "https://github.com/yashvant143/MaaBagalamukhiTemple",
    featured: false
  }
],

experience: [
 {
  id: "exp-1",
  role: "Frontend Developer Intern",
  company: "Crystal Tech Private Limited",
  location: "Indore, Madhya Pradesh",
  period: "2025 (2 Months)",
  type: "Internship",
  description: "Completed a 2-month frontend development internship, gaining practical experience in building responsive web interfaces and working with React.js.",
  responsibilities: [
    "Worked on developing responsive user interfaces using React.js, HTML, CSS, and JavaScript.",
    "Created reusable React components to improve code structure and maintainability.",
    "Implemented responsive designs for different screen sizes.",
    "Learned to integrate frontend components with REST APIs.",
    "Used Git and GitHub for basic version control and project management."
  ],
  technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Git", "GitHub"]
},
{
  id: "exp-2",
  role: "Business Development Associate Intern",
  company: "Oneron Technologies Private Limited",
  location: "Indore, Madhya Pradesh",
  period: "2026 – Present",
  type: "Internship",
  description: "Currently working as a Business Development Associate Intern, focusing on client interaction, lead generation, and promoting the company's web and application development services.",
  responsibilities: [
    "Identifying potential clients and generating business leads.",
    "Connecting with prospective clients through calls and explaining company services.",
    "Understanding client requirements and suggesting suitable web and application development solutions.",
    "Following up with potential clients and maintaining professional relationships.",
    "Learning sales strategies, client handling, and business development processes."
  ],
  technologies: ["Lead Generation", "Client Communication", "Sales", "CRM", "Business Development"]
},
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
    }
   
  ],
resume: {
  title: "Curriculum Vitae",
  subtitle: "A fresher passionate about software development, with a strong foundation in programming, web technologies, and problem-solving.",
  fileUrl: "/resume.pdf",
  highlights: [
    "Fresher with a strong foundation in Java, JavaScript, and Object-Oriented Programming",
    "Knowledge of MERN Stack, including React.js, Node.js, Express.js, and MongoDB",
    "Developed academic and personal projects using modern web technologies",
    "Understanding of REST APIs, Database Management, Git, and GitHub",
    "Quick learner with problem-solving skills and a strong willingness to learn new technologies"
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
    title: "Yashvant Soni |  Full Stack MERN Developer",
    description: "Modern production-ready developer portfolio for Yashvant Soni showcasing React, Node.js, MERN stack skills, projects, and experience.",
    keywords: "Yashvant Soni, Portfolio, React Developer, MERN Stack, Full Stack Developer, Frontend Engineer, Node.js, Web Design",
    author: "Yashvant Soni",
    siteUrl: "https://yashvantsoni.dev"
  }
};
