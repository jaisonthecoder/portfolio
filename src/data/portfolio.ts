// Portfolio data – Jaison Joseph | Designer → Full-Stack Developer
// Terminology patterns inspired by https://mattfarley.ca/

export const profile = {
  name: "Jaison Joseph",
  role: "Designer, Frontend Developer & Full-Stack",
  tagline:
    "Started as a graphic & UX designer → frontend → full-stack. I ship full-stack products end-to-end: React, Angular, Node.js, Next.js, NestJS, MongoDB, PostgreSQL. Abu Dhabi.",
  heroSubline: "I design and code beautifully simple things, and I love what I do.",
  email: "Jais.on@hotmail.com",
  phone: "+971 56 929 9599",
  location: "Abu Dhabi, UAE",
  linkedin: "https://linkedin.com/in/jfolio",
  github: "https://github.com/jaisonthecoder",
  githubUsername: "jaisonthecoder",
};

export const aboutGreeting = "Hi, I'm Jaison. Nice to meet you.";

export const about = `Since beginning my journey as a graphic and UX designer over 10 years ago, I've worked with agencies and enterprises, and collaborated with talented teams to create digital products for both business and consumer use. I'm quietly confident, naturally curious, and perpetually working on improving my chops.

I now design and build full-stack products from concept and UI through to backend and database—React, Angular, Node.js, Next.js, NestJS, MongoDB, PostgreSQL, and more. Design roots plus full-stack experience means nothing gets lost in translation between UX and code.`;

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Abu Dhabi Port Group",
    location: "Abu Dhabi, UAE",
    period: "Oct 2020 – Present",
    description:
      "Full SDLC: sprint planning, development, documentation, testing, code reviews. Building Angular frontends with authentication, secure routing, NGRX, and converting UX mockups to functional UI with HTML, SCSS, and Angular.",
  },
  {
    role: "Frontend Developer",
    company: "Enterprise Systems Analysis Technologies",
    location: "Abu Dhabi, UAE",
    period: "Sep 2014 – Aug 2020",
    description:
      "Reusable dynamic controls and dashboards for ERP. Library projects, SSO integration, user registration/auth, and Web API integration.",
  },
  {
    role: "Web & Graphic Designer",
    company: "Lorenzo House FZCO",
    location: "Dubai, UAE",
    period: "Dec 2012 – Aug 2014",
    description:
      "Where it started: pure graphic and UX design. Application UI from scratch, wireframes, HTML/CSS/jQuery, icons and graphics, SEO, web hosting and domain management.",
  },
];

export const projects = [
  {
    title: "MorAI",
    description:
      "AI platform for ADPG Digital Cluster – MorA (More Assistant), MorDev (developer assistant), and more. Advanced AI integration.",
    tech: ["Angular", "AI/ML", "TypeScript"],
    link: "#",
    featured: true,
  },
  {
    title: "ATLP – Advanced Trade Logistics Platform",
    description:
      "Official Single Window for Trade in Abu Dhabi. Digital trade via sea, land, air, industrial and free zones.",
    tech: ["Angular", "REST API", "Enterprise"],
    link: "https://www.atlp.ae/en/home/",
    featured: true,
  },
  {
    title: "m-Unity – Covid Vaccine Tracking",
    description:
      "TLME Award–winning solution for UAE Government. Blockchain-based tracking for COVID-19 vaccine journey.",
    tech: ["Blockchain", "Angular", "Government"],
    link: "#",
    featured: true,
  },
  {
    title: "Abu Dhabi Maritime Academy (ADMA)",
    description:
      "Transformed offline maritime course booking to 100% online for Abu Dhabi Maritime Academy.",
    tech: ["Angular", "Booking", "E-learning"],
    link: "https://www.admacademy.ae/",
  },
  {
    title: "Port Communication System (PCS)",
    description: "Maritime course booking and communication platform.",
    tech: ["Angular", "Enterprise"],
    link: "https://www.admacademy.ae/",
  },
  {
    title: "Land Border Appointment System (LBA)",
    description: "Issuance of truck permits for Abu Dhabi Customs crossing system.",
    tech: ["Angular", "Government", "REST API"],
    link: "https://www.atlp.ae/en/services-landing/land-services",
  },
  {
    title: "ESAT ERP Solutions",
    description:
      "Multiple business solutions: Payroll, Finance, Asset Management, CRM, HCM.",
    tech: ["Angular", "ERP", "Micro Frontends"],
    link: "https://www.esat.ae/",
  },
  {
    title: "Burjmall.com",
    description: "E-commerce site with multiple product categories.",
    tech: ["E-commerce", "Angular", "Responsive"],
    link: "https://www.burjmall.com/",
  },
];

// Three pillars (Matt Farley pattern): Designer | Frontend Developer | Full-Stack
export const services = [
  {
    title: "Designer",
    intro: "I value simple content structure, clean design patterns, and thoughtful interactions.",
    thingsLabel: "Things I enjoy designing:",
    things: "UX, UI, Web, Apps, Wireframes, Design Systems",
    toolsLabel: "Design Tools:",
    tools: ["Figma", "Adobe Xd", "Photoshop", "Illustrator", "Pen & Paper"],
  },
  {
    title: "Frontend Developer",
    intro: "I like to code things from scratch, and enjoy bringing ideas to life in the browser.",
    thingsLabel: "Languages I speak:",
    things: "HTML, CSS, SCSS, JavaScript, TypeScript",
    toolsLabel: "Dev Tools:",
    tools: ["React", "Angular", "Nx", "Tailwind CSS", "VS Code", "Git", "GitHub"],
  },
  {
    title: "Full-Stack",
    intro: "I build products from idea to production—frontend, backend, and database in one flow.",
    thingsLabel: "Experiences I draw from:",
    things: "MEAN/MERN, Micro Frontends, ERP, REST APIs",
    toolsLabel: "Stack & Tools:",
    tools: ["Node.js", "Next.js", "NestJS", "MongoDB", "PostgreSQL", "Agile"],
  },
];

// Legacy flat list for any existing usage (optional)
export const servicesSimple = [
  { title: "Complete application development", description: "From idea to production. I deliver the full stack: frontend (React, Angular), backend (Node.js, Next.js, NestJS), and databases (MongoDB, PostgreSQL)." },
  { title: "Design → code (no handoff)", description: "Graphic & UX design background means I own the full loop: wireframes, UI, and implementation." },
  { title: "Frontend & backend APIs", description: "SPAs, Micro Frontends, Nx, NGRX. RESTful APIs, auth, and integrations." },
];

// Grouped for a "Libraries & tools" section
export const librariesAndTools = {
  frontend: [
    "Angular (v2–v17)",
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "SCSS",
    "Bootstrap",
    "Angular Material",
    "Tailwind CSS",
    "Nx",
    "Webpack 5",
    "jQuery",
  ],
  backend: ["Node.js", "Express.js", "Next.js", "NestJS", ".NET Core", "RESTful API"],
  database: ["MongoDB", "PostgreSQL", "MySQL"],
  architecture: ["Mono-repo", "Micro Frontends", "Module Federation", "NGRX"],
  tools: [
    "VS Code",
    "Visual Studio",
    "Adobe Xd",
    "Photoshop",
    "Illustrator",
    "JIRA",
    "GitHub",
    "Git",
  ],
};

export const technologies = [
  "React",
  "Angular",
  "Next.js",
  "NestJS",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "NGRX",
  "Nx",
  "Tailwind CSS",
  "Micro Frontends",
  "REST APIs",
  "Git",
  "Agile",
];

// Stats for hero or a small stats bar
export const stats = [
  { value: "10+", label: "Years experience" },
  { value: "8+", label: "Projects shipped" },
  { value: "3", label: "Companies" },
];

// Work section (Matt Farley pattern)
export const workSectionTitle = "My Recent Work";
export const workSectionIntro = "Here are a few past design and development projects I've worked on. Want to see more? Email me.";

// Contact / CTA (Matt Farley pattern)
export const contactHeadline = "Interested in collaborating with me?";
export const contactSubline = "I'm always open to discussing product design work or partnership opportunities.";
export const ctaButtonText = "Start a conversation";

// Footer
export const footerTagline = "Living, learning, & leveling up one day at a time.";
