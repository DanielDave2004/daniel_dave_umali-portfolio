/** Profile information from the supplied resume. Edit this file to update the site. */
export const portfolio = {
  name: "Daniel Dave M. Umali",
  initials: "DU",
  role: "Computer Science Student | Full-Stack Developer",
  location: "Sariaya, Quezon, Philippines",
  availability: "Seeking an on-the-job training (OJT) opportunity",
  email: "danieldaveumali102804@gmail.com",
  phone: "+63 995 985 1142",
  github: "https://github.com/DanielDave2004",
  linkedin: "https://www.linkedin.com/in/danieldavemumali/",
  intro:
    "Fourth-year BS Computer Science student and full-stack developer seeking an On-the-Job Training (OJT) opportunity.",
  summary: [
    "I am a fourth-year Bachelor of Science in Computer Science student with a strong foundation in programming, full-stack web development, and database management.",
    "I have developed and deployed academic and personal software projects, integrated AI technologies, and built responsive web applications.",
    "I enjoy collaborating in teams and learning new technologies. I am seeking an On-the-Job Training (OJT) opportunity to contribute to real-world software development and gain practical industry experience.",
  ].join(" "),
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "Manuel S. Enverga University Foundation – Candelaria, Inc.",
    period: "Aug 2023 – Present (Expected Graduation: 2027)",
    description: "Candelaria, Quezon, Philippines",
  },
  skills: [
    {
      category: "Programming Languages",
      items: [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "PHP",
        "C#",
        "C++",
        "Dart",
      ],
    },
    {
      category: "Frontend Development",
      items: [
        "HTML",
        "CSS",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Bootstrap",
        "Vite",
        "TanStack Query",
      ],
    },
    {
      category: "Backend & API",
      items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
    },
    {
      category: "Mobile Development",
      items: ["Flutter", "React Native", "Expo"],
    },
    {
      category: "Cloud & Deployment",
      items: ["Cloudflare Workers", "Vercel", "Netlify", "Render"],
    },
    {
      category: "Databases & BaaS",
      items: ["MySQL", "PostgreSQL", "Supabase"],
    },
    {
      category: "Developer Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "WordPress", "Blogger"],
    },
    {
      category: "AI & LLM Integration",
      items: [
        "Prompt Engineering",
        "Gemini API",
        "ChatGPT",
        "Claude",
        "Gemini",
        "Grok",
        "Cloudflare Workers AI",
      ],
    },
    {
      category: "Testing & Quality Assurance",
      items: [
        "Manual Testing",
        "Unit Testing",
        "Integration Testing",
        "API Testing",
        "Debugging",
      ],
    },
    {
      category: "Documentation",
      items: ["Technical Documentation", "System Documentation"],
    },
  ],
  projects: [
    {
      slug: "greenway-smart-waste-management",
      coverImage: "/projects/greenway-thumbnail.png",
      gallery: [
        "/projects/greenway1.png",
        "/projects/greenway2.png",
        "/projects/greenway3.png",
        "/projects/greenway4.png",
        "/projects/greenway5.png",
        "/projects/greenway6.jpg",
        "/projects/greenway7.jpg",
      ],
      imagesAreExamples: false,
      githubUrl: "https://github.com/jztn-zw/Greenway-Candelaria",
      liveUrl: "https://greenway-candelaria.vercel.app",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "Academic Thesis",
      role: "Thesis Researcher, System Tester, and Technical Documenter",
      duration: "Jan – Nov 2026",
      highlights: [
        "Interviewed waste collectors, residents, the MENRO Candelaria administrative officer, and the Candelaria IT Department head to identify challenges and gather system requirements.",
        "Tested the web and mobile applications for functionality, usability, and reliability.",
        "Documented requirements, features, workflows, diagrams, interfaces, and testing procedures in the thesis paper.",
        "Analyzed interview and testing findings to ensure the documentation reflected users’ needs and processes.",
        "Collaborated with the project developer to align the system and documentation with stakeholder needs.",
      ],
      number: "01",
      category: "CAPSTONE / RESEARCH",
      title: "GreenWay – Web and Mobile-Based Smart Waste Management System",
      description:
        "A web and mobile-based smart waste management system for the Municipality of Candelaria, Quezon. I served as thesis researcher, system tester, and technical documenter.",
      stack: [
        "React",
        "React Native",
        "Expo",
        "Node.js",
        "Express",
        "MySQL",
        "Socket.IO",
      ],
      type: "thesis",
      link: "#contact",
      linkText: "Discuss the project",
    },
    {
      slug: "idframe-studio",
      coverImage: "/projects/idframe/showcase.png",
      gallery: [
        "/projects/idframe/1.png",
        "/projects/idframe/2.png",
        "/projects/idframe/3.png",
        "/projects/idframe/4.png",
        "/projects/idframe/5.png",
        "/projects/idframe/6.png",
        "/projects/idframe/7.png",
      ],
      imagesAreExamples: false,
      githubUrl: "https://github.com/DanielDave2004/idframe-studio",
      liveUrl: "https://idframe-studio-web.pages.dev",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "Portfolio Demo",
      role: "Developer",
      duration: "Nov 2026 – Present",
      highlights: [
        "Integrated MediaPipe and OpenCV for face detection, framing, and image enhancement, with interactive crop and zoom controls.",
        "Built client-side image and PDF export with PDF-lib for 600 × 600 pixel portraits and printable 2×2 and 1×1 photo packages with cutting guides.",
        "Used Cloudflare Turnstile for bot protection, Durable Objects for generation rate limiting, and IndexedDB to persist photo sessions in the browser.",
      ],
      number: "02",
      category: "WEB DEVELOPMENT / AI",
      title: "IDFrame Studio – AI-Powered Professional ID Photo Generator",
      description:
        "A responsive full-stack portfolio demo that turns casual photographs into professional ID portraits using Cloudflare Workers AI and FLUX.2 image generation models.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Python",
        "FastAPI",
        "OpenCV",
        "MediaPipe",
        "Cloudflare Workers AI",
      ],
      type: "system",
      link: "#contact",
      linkText: "Discuss the project",
    },
    {
      slug: "knovara",
      coverImage: "/projects/knovara/showcase.png",
      gallery: [
        "/projects/knovara/1.png",
        "/projects/knovara/2.png",
        "/projects/knovara/3.png",
        "/projects/knovara/4.png",
        "/projects/knovara/5.png",
        "/projects/knovara/6.png",
        "/projects/knovara/7.png",
      ],
      imagesAreExamples: false,
      githubUrl: "https://github.com/DanielDave2004/knovara",
      liveUrl: "https://knovara-web.vercel.app",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "Portfolio Demo",
      role: "Developer",
      duration: "Nov 2026 – Present",
      highlights: [
        "Built a personal document library with private cloud storage and an integrated document reader.",
        "Implemented multiple question formats, Practice and Exam modes, timed assessments, automatic scoring, answer explanations, and learning analytics.",
        "Integrated Supabase Authentication, Google OAuth, PostgreSQL, and TanStack Query for account access, persistent storage, and client-side data management.",
        "Implemented AI generation quotas, structured response validation, and error handling in FastAPI, with a responsive interface across devices.",
      ],
      number: "03",
      category: "WEB DEVELOPMENT / AI",
      title:
        "Knovara – AI-Powered Student Learning and Quiz Generation Platform",
      description:
        "A full-stack portfolio demo that extracts content from PDF, DOCX, and PPTX documents and uses the Google Gemini API to generate interactive quizzes based on the source material.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Python",
        "FastAPI",
        "Supabase",
        "PostgreSQL",
        "Google Gemini API",
      ],
      type: "system",
      link: "#contact",
      linkText: "Discuss the project",
    },
  ],
};

/** Actual credentials / participation from supplied resume; credential links can be added later. */
export const certifications = [
  {
    id: "fcc-responsive-web-design",
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "October 2026",
    category: "Web Development",
    credentialId: "",
    credentialUrl: "",
    description: "Responsive Web Design certification.",
    example: false,
    image: "/certificates/responsive-web-design.jpg", // Replace with your actual certificate image
    imageIsSample: false,
  },
];

export const competitions = [
  {
    id: "isite-quiz-bee-2026",
    title: "ISITE National IT Skills Competition – IT Quiz Bee",
    organizer: "ISITE National IT Skills Competition",
    date: "April 2026",
    result: "Certificate of Participation",
    category: "IT Quiz Bee",
    description:
      "Participated in the IT Quiz Bee as part of the ISITE National IT Skills Competition.",
    link: "",
    example: false,
    image: "/certificates/isite-quiz-bee.jpg", // Replace with your actual participation certificate
    imageIsSample: false,
  },
];

/** Optional activity feed. Empty until real milestones are added. */
export const activities: {
  id: string;
  date: string;
  type: string;
  title: string;
  description: string;
  example: boolean;
}[] = [];

/** Username used for the public GitHub contribution calendar. */
export const githubUsername = "DanielDave2004";
