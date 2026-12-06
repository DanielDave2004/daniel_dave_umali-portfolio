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
  intro: "Fourth-year BS Computer Science student interested in full-stack development, software engineering, and practical IT solutions.",
  summary: "Motivated fourth-year BS Computer Science student with a strong foundation in programming, database management, and technical system development. Experienced in developing academic software projects, analyzing data, and collaborating in team environments to solve complex problems. Quick to learn new technologies and workflows, seeking an On-the-Job Training opportunity to contribute to real-world IT operations and gain hands-on industry experience.",
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "Manuel S. Enverga University Foundation – Candelaria, Inc.",
    period: "Aug 2023 – Present",
    description: "Candelaria, Quezon, Philippines",
  },
  skills: [
    { category: "Programming Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "PHP", "C#", "C++", "Dart"] },
    { category: "Frontend Development", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "Bootstrap", "Vite"] },
    { category: "Backend & API", items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
    { category: "Mobile Development", items: ["Flutter"] },
    { category: "Cloud & Deployment", items: ["Cloudflare Workers", "Vercel", "Netlify", "Render"] },
    { category: "Databases & BaaS", items: ["MySQL", "PostgreSQL", "Supabase"] },
    { category: "CMS & Web Platforms", items: ["WordPress", "Blogger"] },
    { category: "Developer Tools & Platforms", items: ["Git", "GitHub", "VS Code"] },
    { category: "AI & LLM Integration", items: ["Gemini API", "Prompt Engineering", "ChatGPT", "Claude", "Gemini", "Grok"] },
    { category: "Testing & QA", items: ["Manual Testing", "Debugging"] },
    { category: "Documentation", items: ["Thesis / System Documentation"] },
  ],
  projects: [
    {
      slug: "greenway-smart-waste-management",
      coverImage: "/projects/project-demo-1.jpg", // Replace with a real screenshot
      gallery: ["/projects/project-demo-1.jpg", "/projects/project-demo-2.jpg"], // Replace with real screenshots
      imagesAreExamples: true,
      githubUrl: "https://github.com/jztn-zw/Greenway-Candelaria",
      liveUrl: "https://greenway-candelaria.vercel.app",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "Academic Thesis",
      role: "Thesis Researcher, System Tester, and Technical Documenter",
      duration: "Jan – Nov 2026",
      highlights: [
        "Interviewed waste collectors, residents, the MENRO Candelaria administrative officer, and the Candelaria IT Department head to gather requirements",
        "Tested the web and mobile applications for functionality, usability, and proper operation of features and modules",
        "Documented requirements, features, workflows, diagrams, interfaces, and testing procedures in the thesis paper",
        "Analyzed and organized interview and testing findings so the documentation matched users' needs and processes",
        "Collaborated with a project partner on the research, evaluation, and documentation of the solution",
      ],
      number: "01",
      category: "CAPSTONE / RESEARCH",
      title: "GreenWay – Smart Waste Management System",
      description:
        "A web and mobile-based smart waste management system for the Municipality of Candelaria, Quezon. I served as thesis researcher, system tester, and technical documenter, working with a project partner who handled development.",
      stack: ["Thesis Research", "Stakeholder Interviews", "System Testing", "Technical Documentation"],
      type: "thesis",
      link: "#contact",
      linkText: "Discuss the project",
    },
    {
      slug: "idframe-studio",
      coverImage: "/projects/project-demo-2.jpg", // Replace with a real screenshot
      gallery: ["/projects/project-demo-1.jpg", "/projects/project-demo-2.jpg"], // Replace with real screenshots
      imagesAreExamples: true,
      githubUrl: "https://github.com/DanielDave2004/idframe-studio",
      liveUrl: "https://idframe-studio-web.pages.dev",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "In Development",
      role: "Developer",
      duration: "Nov 2026 – Present",
      highlights: [
        "Built an AI-assisted formal portrait generation flow for ID photos",
        "Implemented face alignment, cropping, zoom controls, and customizable backgrounds",
        "Created image export and PDF packaging for 2×2 and 1×1 photos on short bond paper with cutting guides",
        "Added backend image processing and API usage limits to control generation requests",
      ],
      number: "02",
      category: "WEB DEVELOPMENT / AI",
      title: "IDFrame Studio – AI-Powered ID Photo Generator",
      description:
        "A web-based ID photo editor that turns casual photographs into professional-looking ID portraits through AI-assisted formal portrait generation.",
      stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "Cloudflare Workers"],
      type: "system",
      link: "#contact",
      linkText: "Discuss the project",
    },
    {
      slug: "knovara",
      coverImage: "/projects/project-demo-1.jpg", // Replace with a real screenshot
      gallery: ["/projects/project-demo-1.jpg", "/projects/project-demo-2.jpg"], // Replace with real screenshots
      imagesAreExamples: true,
      githubUrl: "https://github.com/DanielDave2004/knovara",
      liveUrl: "https://knovara-web.vercel.app",
      documentationUrl: "",
      challenges: [] as string[],
      results: [] as string[],

      status: "In Development",
      role: "Developer",
      duration: "Nov 2026 – Present",
      highlights: [
        "Built a personal document library with cloud storage and an integrated PDF, DOCX, and PPTX reader",
        "Created a quiz system with multiple question types, timed assessments, automatic scoring, and quiz history",
        "Integrated the Google Gemini API for AI-powered quiz generation",
        "Added Supabase authentication and database management for accounts, document storage, and personalized learning",
      ],
      number: "03",
      category: "WEB DEVELOPMENT / AI",
      title: "Knovara – AI-Powered Learning & Quiz Platform",
      description:
        "A web-based learning platform where students upload PDF, DOCX, and PPTX files and automatically generate interactive quizzes using AI-powered content analysis.",
      stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "Supabase", "PostgreSQL", "Google Gemini API"],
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
    description: "Participated in the IT Quiz Bee as part of the ISITE National IT Skills Competition.",
    link: "",
    example: false,
    image: "/certificates/isite-quiz-bee.jpg", // Replace with your actual participation certificate
    imageIsSample: false,
  },
];

/** Optional activity feed. Empty until real milestones are added. */
export const activities: { id: string; date: string; type: string; title: string; description: string; example: boolean }[] = [];

/** Username used for the public GitHub contribution calendar. */
export const githubUsername = "DanielDave2004";
