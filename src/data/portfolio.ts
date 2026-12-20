
/**
 * Bhumik Desai — Portfolio Content Configuration
 * File: src/data/portfolio.ts
 *
 * Keep all portfolio content here.
 * Replace placeholder links before publishing.
 */

// ==========================================
// PROFILE
// ==========================================

export const profile = {
  name: "Bhumik Desai",

  role: "Full Stack Developer | AI/ML | Software Engineer",

  handle: "BUILDING_REAL_WORLD_SOLUTIONS()",

  college: "Veer Surendra Sai University of Technology (VSSUT), Burla",

  branch: "Computer Science & Engineering — AI/ML",

  status: "3RD YEAR B.TECH STUDENT",

  location: "ODISHA, INDIA",

  mission: "Think. Build. Automate.",

  tagline: "Developer. Problem Solver. Builder.",

  secondaryTagline:
    "Full Stack Development | AI/ML | Low-Code Automation",

  availability:
    "Open to Software Development, Full Stack, AI/ML and SDE Internship Opportunities",

  intro:
    "Hey, I'm Bhumik Desai — a Computer Science and Engineering student specializing in AI/ML at VSSUT, Burla. I enjoy building practical software products, developing full-stack applications and turning ideas into working solutions.",

  introSecondary:
    "From building AI-powered applications like PrepAI Studio to developing MERN applications and automating business workflows using Zoho Creator and Deluge, I love exploring technology that solves real-world problems.",
};

// ==========================================
// SOCIAL LINKS
// ==========================================

export const links = {
  email: "REPLACE_ME_EMAIL",

  github: "https://github.com/BhumikDesai",

  linkedin:
    "https://www.linkedin.com/in/bhumik-desai-48096b311/",

  leetcode: "REPLACE_ME_LEETCODE_URL",

  instagram:
    "https://www.instagram.com/bhumik__desai1508/",

  resume: "resume2.pdf",
};

export const isConfiguredLink = (url: string) =>
  Boolean(url) &&
  !url.includes("REPLACE_ME") &&
  url.trim().length > 0;

// ==========================================
// DESIGN STUDIES
// ==========================================

export type DesignStudy = {
  slug: string;
  title: string;
  description: string;
  previewImage?: string;
  figmaUrl?: string;
};

export const designStudies: DesignStudy[] = [];

// ==========================================
// NAVIGATION
// ==========================================

export const navItems = [
  { label: "HOME", href: "#home" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },

  ...(designStudies.length > 0
    ? [{ label: "DESIGN", href: "#design" }]
    : []),

  { label: "SKILLS", href: "#skills" },
  { label: "EDUCATION", href: "#education" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "CONTACT", href: "#contact" },
];

// ==========================================
// DEVELOPER TERMINAL
// ==========================================

export const terminalLines = [
  {
    cmd: "whoami",
    out: "Bhumik Desai | Full Stack Developer",
  },
  {
    cmd: "education",
    out: "CSE AI/ML @ VSSUT Burla",
  },
 
  {
    cmd: "goal",
    out: "Building software that solves real problems",
  },
];

// ==========================================
// ACCENT COLORS
// ==========================================

export type Accent =
  | "grape"
  | "lemon"
  | "bubblegum"
  | "mint"
  | "tangerine"
  | "sky";

// ==========================================
// PROFESSIONAL EXPERIENCE
// ==========================================

export const experience: {
  role: string;
  org: string;
  duration: string;
  skills: string[];
  description: string;
  accent: Accent;
  image?: string;
  certificate?: string;
}[] = [
  {
  role: "Winter Intern",
  org: "Zoho Corporation",
  duration: "Dec 2026 – Present",
  skills: [
    "Zoho Creator",
    "Deluge",
    "Workflow Automation",
    "Business Logic",
    "Application Development",
  ],
  description:
    "Building low-code business applications using Zoho Creator. Designing forms, reports, dashboards and automated workflows while implementing business logic and translating requirements into working solutions.",
  accent: "mint",
  image: "Screenshot 2026-12-20 030544.png",
  certificate: "/certificates/zoho-certificate.pdf",
},

{
  role: "Web Development Intern",
  org: "InternsElite",
  duration: "Dec 2025 – Feb 2026",
  skills: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication",
    "Payment Integration",
  ],
  description:
    "Built a full-stack e-commerce application using React, Node.js, Express and MongoDB. Implemented authentication, authorization and payment gateway integration.",
  accent: "grape",
  image: "Screenshot 2026-12-20 031117.png",
  certificate: "internselite.pdf",
},

  {
  role: "Intern",
  org: "SAIL Rourkela",
  duration: "JUNE-JULY",
  skills: [
    "Machine Learning",
    "Project Management",
    "Team Coordination",
    "Leadership",
    "Problem Solving",
  ],
  description:
    "Gained exposure to Machine Learning concepts and practical applications while developing project management, team coordination and leadership skills. Learned how technology-driven solutions can address real-world industrial challenges.",
  accent: "lemon",
  image: "Screenshot 2026-12-20 031805.png",
  certificate: "sail.pdf",
},
  {
  role: "Graphic Designer",
  org: "Entrepreneurship Club, VSSUT",
  duration: "Club Activity",
  skills: [
    "Graphic Design",
    "Figma",
    "Photoshop",
    "Event Creatives",
    "Visual Branding",
  ],
  description:
    "Designed posters, event creatives and branding materials for entrepreneurship initiatives and college events. Developed creative design, visual communication and teamwork skills.",
  accent: "bubblegum",
  image: "Screenshot 2026-12-20 032503.png",
},

{
  role: "Web Developer & ML Contributor",
  org: "Enigma Club, VSSUT",
  duration: "Technical Club",
  skills: [
    "Web Development",
    "Frontend Development",
    "Machine Learning",
    "Team Collaboration",
    "Problem Solving",
  ],
  description:
    "Explored web development and machine learning through technical club activities and collaborative projects. Strengthened development skills, technical knowledge and teamwork while contributing to technology-driven initiatives.",
  accent: "sky",
  image: "Screenshot 2026-12-20 032613.png",
},
];

// ==========================================
// PROJECTS
// ==========================================

export const projects: {
  slug: string;
  name: string;
  category: string;
  goal: string;
  role: string;
  tech: string[];
  description: string;
  github: string;
  demo: string;
  accent: Accent;
  previewImage?: string;
}[] = [

  // 1. PREPAI STUDIO
  {
    slug: "prepai-studio",

    name: "PrepAI Studio",

    category: "AI-Powered Career Preparation Platform",

    goal:
      "Help students prepare for placements through AI-powered resume analysis and career preparation tools.",

    role: "Full Stack Developer",

    tech: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini AI",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],

    description:
      "Developing an AI-powered career preparation platform featuring resume uploads, resume parsing, ATS scoring and AI-generated resume feedback. Built backend services using TypeScript, Node.js, MongoDB and Gemini AI, with Cloudinary for resume storage. The platform also includes interfaces for AI assistance, aptitude practice, CGPA tools and job discovery.",

    github: "https://github.com/BhumikDesai/prepai-studio",

    demo: "REPLACE_ME_PREPAI_LIVE_URL",
    previewImage: "Screenshot 2026-03-25 124941.png",

    accent: "grape",
  },

  // 2. SHOPFLOW
  {
    slug: "shopflow",

    name: "ShopFlow",

    category: "Full Stack E-Commerce Platform",

    goal:
      "Build an online shopping experience covering authentication, product discovery, cart management and checkout.",

    role: "Full Stack Developer",

    tech: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Tailwind CSS",
    ],

    description:
      "Developed a MERN stack e-commerce application with user authentication, product management, shopping cart, order handling and payment integration. Implemented REST APIs, backend services and database operations, with frontend and backend deployment experience.",

    github: "https://github.com/BhumikDesai/bhumiks-shopflow-ecommerce",

    demo: "https://bhumiks-shopflow-ecommerce-12.onrender.com/login",

    accent: "mint",
     previewImage: "Screenshot 2026-12-20 013932.png",
  },

  // 3. PETIOLE
  

  // 4. ZOHO EVENT MANAGEMENT
  {
  slug: "service-booking-management-system",

  name: "Service Booking Management System",

  category: "Low-Code Application & Workflow Automation",

  goal:
    "Streamline local service bookings, mechanic assignments, customer management, and payment tracking through a centralized platform.",

  role: "Zoho Creator Developer",

  tech: [
    "Zoho Creator",
    "Deluge",
    "Workflow Automation",
    "Form Design",
    "Business Logic",
    "Dashboard & Reports",
  ],

  description:
    "Developed a Service Booking Management System using Zoho Creator to manage customer profiles, mechanic registrations, service requests, mechanic assignments, and payment records. Implemented structured booking workflows, visiting fee management, 10% platform commission tracking, and an administrative dashboard to simplify service operations and improve booking management.",

  github: "https://github.com/BhumikDesai/service-booking-system",

  demo: "",

  accent: "bubblegum",
  previewImage: "Screenshot 2026-12-20 012340.png",
},

  // 5. SMART BIN
  {
  slug: "eady-food-app",

  name: "Eady – Food Ordering App UI/UX Design",

  category: "UI/UX Design & Food Tech",

  goal:
    "Design an intuitive and visually appealing food ordering app that provides users with a smooth food discovery and ordering experience.",

  role: "UI/UX Designer",

  tech: [
    "Figma",
    "UI/UX Design",
    "Wireframing",
    "Prototyping",
    "Mobile App Design",
    "User-Centered Design",
  ],

  description:
    "Designed the UI/UX for Eady, a food ordering application focused on delivering a seamless and engaging user experience. Created visually appealing interfaces for food discovery, menu browsing, and ordering, with intuitive navigation and modern layouts to make the overall ordering journey simple and user-friendly.",

  github: "",

  demo: "https://www.figma.com/proto/IOi9W2JzilblKNKLqX4iz1/eady?node-id=0-1&t=1dSxctLPzSe89Oa5-1",

  accent: "lemon",
  previewImage: "Screenshot 2026-12-20 024743.png",
},

{
  slug: "nike-airmax-ui",

  name: "Nike Air Max – E-Commerce UI/UX Design",

  category: "UI/UX Design & E-Commerce",

  goal:
    "Design a modern and visually engaging sneaker shopping interface that showcases Nike Air Max products and delivers a premium online shopping experience.",

  role: "UI/UX Designer & Frontend Developer",

  tech: [
    "Figma",
    "UI/UX Design",
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Web Design",
    "Product Showcase Design",
  ],

  description:
    "Designed a sleek and modern Nike Air Max sneaker shopping interface featuring a premium dark theme, bold typography, product-focused visuals, and minimalist navigation. Focused on creating an engaging landing page with product highlights, pricing, promotional content, and an intuitive Add to Cart experience to deliver a stylish and user-friendly e-commerce interface.",

  github: "",

  demo: "https://www.figma.com/proto/0wrlIwcKg4VtNwH8vdEdaX/Untitled?t=JA3nIoSVNFosW3sX-1",

  accent: "lemon",
  previewImage: "Screenshot 2026-12-20 023517.png",
},
  // 6. TEAM ETERNUM
  {
  slug: "team-eternum",

  name: "EcoTrack – Personal Climate Credit System",

  category: "Sustainability & Climate Innovation",

  goal:
    "Encourage sustainable habits by rewarding eco-friendly actions with Climate Credits and promoting measurable environmental impact.",

  role: "Project Contributor & Developer",

  tech: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "ShadCN UI",
    "OpenStreetMap",
    "Nominatim API",
    "OSRM",
    "QR Code Integration",
    "Browser GPS & Camera APIs",
  ],

  description:
    "Collaborated with Team Eternum to build EcoTrack, a reward-based sustainability platform developed for HackNITR. The platform converts eco-friendly activities such as walking, public transport usage, tree plantation, and plastic bottle recycling into Climate Credits. Features include a sustainability dashboard, estimated CO₂ reduction tracking, activity history, streaks, road-distance calculations, staged tree plantation verification, and recycling verification using vendor machine codes. The project aims to encourage long-term sustainable behavior through positive reinforcement and gamification.",

  github: "https://github.com/madhusailesh/Team_Eternum",

  demo: "https://team-codesprinters.vercel.app/",

  accent: "tangerine",
  previewImage: "Screenshot 2026-12-20 014830.png",
},
];

// ==========================================
// TECHNICAL SKILLS
// ==========================================

export const skills: {
  title: string;
  accent: Accent;
  items: string[];
}[] = [

  {
    title: "Programming Languages",

    accent: "bubblegum",

    items: [
      "C",
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
    ],
  },

  {
    title: "Frontend Development",

    accent: "sky",

    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
      "Vite",
      
    ],
  },

  {
    title: "Backend Development",

    accent: "mint",

    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Multer",
      
    ],
  },

  {
    title: "Databases",

    accent: "lemon",

    items: [
      "MongoDB",
      "MongoDB Atlas",
      "PostgreSQL",
      "SQL",
    ],
  },

  {
    title: "AI & Machine Learning",

    accent: "grape",

    items: [
      "Gemini API",
      "NumPy",
      "Pandas",
      "Data Preprocessing",
      "Machine Learning",
      "Resume Parsing",
      "AI Integration",
    ],
  },

  {
    title: "Low-Code & Automation",

    accent: "tangerine",

    items: [
      "Zoho Creator",
      "Deluge",
      "Workflow Automation",
      "Form Automation",
      "Business Process Automation",
    ],
  },

  {
    title: "Core Computer Science",

    accent: "bubblegum",

    items: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },

  {
    title: "Tools & Cloud",

    accent: "sky",

    items: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Google Cloud",
      "Vercel",
      "Railway",
    ],
  },
];

// ==========================================
// EDUCATION
// ==========================================

export const education = {
  institution:
    "Veer Surendra Sai University of Technology (VSSUT), Burla",

  degree:
    "B.Tech in Computer Science & Engineering (AI/ML)",

  status: "3rd Year",

  location: "Burla, Odisha, India",

  coursework: [
    "Data Structures & Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Artificial Intelligence",
    "Machine Learning",
  ],
};

// ==========================================
// ACHIEVEMENTS
// ==========================================


export const achievements: {
  title: string;
  image?: string;
certificate?: string;
description?: string;
  accent: Accent;
}[] = [
 {
    title:
      "Registered Industrial Design — Smart Bin (Set), Design No. 491097-001, Patent Office, Government of India. Co-registrant in a team of 7.",
    accent: "lemon",
    image: "Registered Industrial Design Achievement.png",
    certificate: "patient.pdf",
  },
  {
    title:
      "Google Cloud Arcade Champion (2026) — Earned 95 points.",
    accent: "sky",
    image: "Google Cloud Arcade Champion 2026.png",
    certificate: "/certificates/google-cloud-arcade.pdf",
  },
  {
    title:
      "1st Prize to our team — Startup Idea Competition, FTBI, NIT Rourkela.",
    accent: "mint",
    image: "1st Prize Achievement Banner.png",
    certificate: "nit rkl ftbi.pdf",
  },
  {
    title:
      "Selected for HackNITR, NIT Rourkela — Among the top 10 teams from VSSUT.",
    accent: "grape",
    image: "Selected for HackNITR.png",
    certificate: "hack nitr",
  },
  {
    title:
      "Machine Learning Workshop Certificate — Techfest, IIT Bombay (December 2025).",
    accent: "sky",
    image: "Machine Learning Workshop Achievement.png",
    certificate: "iitb.pdf",
  },
  {
    title:
      "Data Science and Python Bootcamp Certification — CodeWithHarry (2026).",
    accent: "tangerine",
    image: "CodeWithHarry Data Science Course Badge.png",
    certificate: "The_Ultimate_Job_Ready_Data_Science_Course_Certificate (1).pdf",
  },
  {
    title:
      "Solved 80+ problems on LeetCode.",
    accent: "tangerine",
    image: "public/LeetCode Problem Solver Milestone.png",
  },
];


// ==========================================
// BLOG POSTS
// Keep this export because existing blog
// components may depend on its structure.
// ==========================================

export const blogPosts: {
  title: string;
  excerpt: string;
  readingTime: number;
  accent: Accent;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}[] = [
  {
    title: "Building PrepAI Studio: An AI-Powered Career Platform",
    excerpt:
      "My experience building an AI-based resume analysis and career preparation platform using React, TypeScript, Node.js, Cloudinary and Gemini.",
    readingTime: 6,
    accent: "grape",
    sections: [
      {
        heading: "The idea behind PrepAI Studio",
        paragraphs: [
          "I wanted to build a platform that could help students improve their resumes and prepare more effectively for placements. Many students struggle to understand how recruiters evaluate resumes and what skills they should improve.",
          "PrepAI Studio started as an attempt to combine resume analysis, ATS scoring and AI-powered feedback into a single application.",
        ],
      },
      {
        heading: "Building the backend",
        paragraphs: [
          "I used Node.js with TypeScript to structure the backend into controllers, routes, services, models and utility functions. This helped me keep the application organized and easier to maintain.",
          "Cloudinary was used for resume file handling, while the backend managed parsing, analysis and communication with AI services.",
        ],
      },
      {
        heading: "Integrating AI",
        paragraphs: [
          "Integrating Google's Gemini API was one of the most interesting parts of the project. I explored how AI could analyze resume content and provide structured feedback about strengths, weaknesses and areas for improvement.",
          "This project helped me understand how AI APIs can be integrated into real applications rather than remaining isolated experiments.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "PrepAI Studio taught me about backend architecture, file uploads, API integration, TypeScript, environment variables and handling real development errors.",
          "It also helped me understand that building an AI product requires more than a model. The surrounding user experience, data flow and reliability are equally important.",
        ],
      },
    ],
  },
  {
    title: "Building Full-Stack Applications with MERN",
    excerpt:
      "Lessons from developing complete web applications with React, Node.js, Express and MongoDB, from frontend interfaces to backend APIs.",
    readingTime: 5,
    accent: "lemon",
    sections: [
      {
        heading: "Moving beyond frontend development",
        paragraphs: [
          "Building frontend interfaces was my starting point, but I wanted to understand how complete applications work behind the scenes. This motivated me to explore full-stack development.",
          "The MERN stack gave me a practical way to connect user interfaces, server-side logic, APIs and database operations.",
        ],
      },
      {
        heading: "Understanding the architecture",
        paragraphs: [
          "React handles the frontend and user interactions, while Node.js and Express provide the backend APIs. MongoDB stores application data and allows the backend to retrieve and update records.",
          "Understanding how these layers communicate helped me move from building static interfaces to creating applications with real functionality.",
        ],
      },
      {
        heading: "Working with authentication and APIs",
        paragraphs: [
          "Authentication, form validation, API requests and database operations introduced me to challenges that do not appear in frontend-only projects.",
          "I learned the importance of separating responsibilities, handling errors properly and keeping sensitive configuration values in environment variables.",
        ],
      },
      {
        heading: "Lessons from development",
        paragraphs: [
          "Full-stack development taught me to debug systematically. Sometimes the issue was in the frontend, sometimes in the API response, and sometimes in the database configuration.",
          "The biggest takeaway was that a successful application depends on how well all its components work together.",
        ],
      },
    ],
  },
  {
    title: "Exploring Low-Code Development with Zoho Creator",
    excerpt:
      "How working with Zoho Creator introduced me to workflow automation, business requirements, forms, reports and application logic.",
    readingTime: 5,
    accent: "mint",
    sections: [
      {
        heading: "A different approach to development",
        paragraphs: [
          "Traditional software development involves writing code for almost every feature. Low-code platforms offer another approach by providing visual tools for building applications and automating workflows.",
          "Exploring Zoho Creator helped me understand how business applications can be developed using forms, reports, relationships and custom logic.",
        ],
      },
      {
        heading: "Designing data-driven applications",
        paragraphs: [
          "I worked with forms containing structured information, lookup fields, relationships and reports. Designing these elements required understanding how data should flow between different parts of an application.",
          "This made me think more carefully about database structure, validation and how users interact with business systems.",
        ],
      },
      {
        heading: "Workflow automation",
        paragraphs: [
          "Automation scripts can respond to user actions, fetch related records, calculate values and update fields. This showed me how repetitive business tasks can be handled more efficiently.",
          "Debugging workflow scripts also helped me understand the importance of field names, data types and execution context.",
        ],
      },
      {
        heading: "Connecting development with business needs",
        paragraphs: [
          "Low-code development taught me that building software is not only about writing code. Understanding requirements, users and business processes is equally important.",
          "It gave me a broader perspective on application development and how technology can solve practical organizational problems.",
        ],
      },
    ],
  },
  {
    title: "Integrating Generative AI into Web Applications",
    excerpt:
      "My exploration of Gemini APIs and how generative AI can make web applications more interactive, useful and intelligent.",
    readingTime: 5,
    accent: "bubblegum",
    sections: [
      {
        heading: "From AI experiments to applications",
        paragraphs: [
          "Generative AI became especially interesting to me when I started exploring how it could be integrated into applications people actually use.",
          "Instead of simply sending prompts to an AI model, I wanted to understand how a frontend, backend and AI service could work together.",
        ],
      },
      {
        heading: "Connecting APIs with the backend",
        paragraphs: [
          "I explored Google's Gemini API through backend services. The server receives user input, processes the request and communicates with the AI model before returning a response to the frontend.",
          "Keeping API calls on the backend also helps protect credentials and gives the application more control over request handling.",
        ],
      },
      {
        heading: "Challenges I encountered",
        paragraphs: [
          "Working with AI APIs introduced challenges such as model availability, quota limits, response formatting and error handling.",
          "These issues taught me to design applications that handle failed requests gracefully instead of assuming every API call will succeed.",
        ],
      },
      {
        heading: "What AI integration taught me",
        paragraphs: [
          "AI features become valuable when they solve a clear problem and fit naturally into an application's workflow.",
          "I learned that reliable AI-powered products need good prompts, structured outputs, validation and a thoughtful user experience.",
        ],
      },
    ],
  },
  {
    title: "ShopFlow: Building an E-Commerce Application",
    excerpt:
      "A look into building ShopFlow, a full-stack shopping application featuring product browsing, authentication, cart functionality and payment integration.",
    readingTime: 6,
    accent: "tangerine",
    sections: [
      {
        heading: "Building a shopping experience",
        paragraphs: [
          "ShopFlow was an opportunity to explore how a modern e-commerce application works. I wanted to build a complete shopping flow rather than just a collection of product cards.",
          "The project combines a React frontend with a Node.js, Express and MongoDB backend.",
        ],
      },
      {
        heading: "Core application features",
        paragraphs: [
          "The application includes user authentication, product browsing, cart management and order-related functionality. These features helped me understand how frontend state connects with backend data.",
          "I focused on making the interface intuitive while keeping the application logic organized.",
        ],
      },
      {
        heading: "Exploring payment integration",
        paragraphs: [
          "Integrating Razorpay introduced me to the additional steps involved in handling payments, including creating payment orders and communicating with a payment service.",
          "It helped me understand why payment flows require careful backend validation and secure handling rather than trusting frontend data alone.",
        ],
      },
      {
        heading: "Deployment and debugging",
        paragraphs: [
          "Deploying the application introduced challenges involving environment variables, database connectivity, API URLs and production configuration.",
          "ShopFlow helped me understand how development and production environments differ and why deployment is an important part of building software.",
        ],
      },
    ],
  },
  {
    title: "My Journey with DSA and Problem Solving",
    excerpt:
      "How practicing data structures and algorithms is improving my logical thinking, coding discipline and preparation for software engineering interviews.",
    readingTime: 5,
    accent: "sky",
    sections: [
      {
        heading: "Why I started focusing on DSA",
        paragraphs: [
          "As a computer science student interested in software engineering roles, I realized that building projects and solving algorithmic problems develop different but complementary skills.",
          "Data structures and algorithms help me understand how to solve problems efficiently and reason about performance.",
        ],
      },
      {
        heading: "Learning through practice",
        paragraphs: [
          "I have been practicing problems involving arrays, strings, searching, sorting, recursion and other fundamental topics.",
          "Each problem gives me an opportunity to explore different approaches, compare their complexity and improve my implementation.",
        ],
      },
      {
        heading: "Understanding patterns",
        paragraphs: [
          "One important lesson has been that many coding problems share common patterns. Recognizing approaches such as two pointers, sliding windows and binary search makes problem solving more structured.",
          "Rather than memorizing solutions, I try to understand why an approach works and when it can be applied.",
        ],
      },
      {
        heading: "Consistency over shortcuts",
        paragraphs: [
          "DSA preparation requires patience. Some problems take much longer than expected, and revisiting concepts is a normal part of the process.",
          "My goal is to keep improving my problem-solving ability through consistent practice and a stronger understanding of fundamentals.",
        ],
      },
    ],
  },
  {
    title: "From Hackathon Idea to Team Project",
    excerpt:
      "What I learned about turning an initial idea into a practical project through teamwork, rapid development and collaborative problem solving.",
    readingTime: 5,
    accent: "grape",
    sections: [
      {
        heading: "Starting with a problem",
        paragraphs: [
          "Hackathons provide an opportunity to explore ideas that solve practical problems. The challenge is not only coming up with an idea but also identifying what can realistically be built within the available time.",
          "I learned to begin by understanding the problem, identifying users and defining the most important features.",
        ],
      },
      {
        heading: "Building with a team",
        paragraphs: [
          "Collaborative development requires clear communication and dividing work into manageable tasks. Different team members can focus on frontend development, backend logic, research and presentation.",
          "Working together also means integrating everyone's contributions and resolving issues when different parts of the application do not work as expected.",
        ],
      },
      {
        heading: "Choosing what to build first",
        paragraphs: [
          "A hackathon project cannot include every possible feature. Focusing on the core functionality helps create a working prototype before spending time on additional improvements.",
          "This approach makes it easier to demonstrate the idea and explain its value to judges or potential users.",
        ],
      },
      {
        heading: "Lessons beyond coding",
        paragraphs: [
          "Hackathons helped me appreciate the importance of teamwork, planning, adaptability and communicating technical ideas.",
          "They also taught me that a strong project is not defined only by its code, but by the problem it solves and how clearly its solution can be demonstrated.",
        ],
      },
    ],
  },
  {
    title: "Learning React by Building Real Interfaces",
    excerpt:
      "My experience learning React through projects, reusable components, state management and responsive UI development.",
    readingTime: 5,
    accent: "lemon",
    sections: [
      {
        heading: "Learning by building",
        paragraphs: [
          "React became easier to understand when I started using it to build actual interfaces. Concepts such as components, props and state made more sense when connected to visible features.",
          "Building project pages, forms and interactive components helped me learn how frontend applications are structured.",
        ],
      },
      {
        heading: "Reusable components",
        paragraphs: [
          "Breaking an interface into smaller components helps keep code organized and makes it easier to reuse common elements.",
          "Instead of repeating the same markup, I can create components that accept different data and display consistent UI elements.",
        ],
      },
      {
        heading: "Managing state and interactions",
        paragraphs: [
          "State management is essential for features such as forms, modals, filters and interactive dashboards. React hooks helped me understand how components respond to changes in data.",
          "I also learned to think about loading states, validation and user feedback when building interactive features.",
        ],
      },
      {
        heading: "Making interfaces responsive",
        paragraphs: [
          "A good interface should work across different screen sizes. Tailwind CSS helped me experiment with responsive layouts and consistent styling.",
          "I continue to explore how visual design, accessibility and component structure contribute to a better frontend experience.",
        ],
      },
    ],
  },
  {
    title: "Deploying Projects: What Changes After Local Development?",
    excerpt:
      "Lessons from deploying full-stack projects and handling production configuration, environment variables, database access and debugging.",
    readingTime: 5,
    accent: "mint",
    sections: [
      {
        heading: "The difference between local and production",
        paragraphs: [
          "An application working perfectly on a local machine does not guarantee that it will work after deployment. Production environments introduce different configurations, network conditions and access requirements.",
          "Deploying my projects helped me understand the practical side of delivering software beyond the development environment.",
        ],
      },
      {
        heading: "Environment variables and configuration",
        paragraphs: [
          "Applications often rely on API keys, database connection strings and service configuration. These values need to be managed carefully across development and production environments.",
          "I learned to use environment variables and verify that the correct configuration is available when the application starts.",
        ],
      },
      {
        heading: "Debugging deployment issues",
        paragraphs: [
          "Common deployment problems include incorrect API URLs, database access restrictions, build errors and missing configuration values.",
          "Reading logs and checking each part of the application systematically helped me identify problems more efficiently.",
        ],
      },
      {
        heading: "A valuable development lesson",
        paragraphs: [
          "Deployment made me realize that software development includes testing, configuration, monitoring and troubleshooting in addition to writing code.",
          "Being able to deploy a project and make it accessible to others is an important step toward building complete and practical applications.",
        ],
      },
    ],
  },
];