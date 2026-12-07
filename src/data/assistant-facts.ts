import { portfolio, certifications, competitions } from "@/data/portfolio";
import { resume } from "@/data/resume";

export const assistantFacts = [
  {
    id: "profile",
    text: `${portfolio.name} — ${portfolio.role}. ${portfolio.summary}`,
    href: "/about",
  },
  { id: "availability", text: portfolio.availability, href: "/contact" },
  {
    id: "education",
    text: `${portfolio.education.degree}\n${portfolio.education.school}\n${portfolio.education.period}\n${portfolio.education.description}`,
    href: "/education",
  },
  {
    id: "contact",
    text: `Email: ${portfolio.email}\nGitHub: ${portfolio.github}\nLinkedIn: ${portfolio.linkedin}`,
    href: "/contact",
  },
  {
    id: "resume",
    text: "Daniel's resume is available to view or download.",
    href: resume.filePath,
  },
  ...portfolio.skills.map((group, index) => ({
    id: `skill-${index}`,
    text: `${group.category}: ${group.items.join(", ")}`,
    href: "/skills",
  })),
  ...portfolio.projects.flatMap((project) => [
    {
      id: project.slug,
      text: `${project.title}\n${project.description}\nRole: ${project.role}\nStatus: ${project.status}\nDuration: ${project.duration}`,
      href: `/projects/${project.slug}`,
    },
    {
      id: `${project.slug}-stack`,
      text: `${project.title} — Tech Stack: ${project.stack.join(", ")}`,
      href: `/projects/${project.slug}`,
    },
    {
      id: `${project.slug}-details`,
      text: `${project.title}\n${project.highlights.join("\n")}`,
      href: `/projects/${project.slug}`,
    },
  ]),
  ...certifications
    .filter((item) => !item.example)
    .map((item) => ({
      id: item.id,
      text: `${item.title} — ${item.issuer}, ${item.date}. ${item.description}`,
      href: "/achievements",
    })),
  ...competitions
    .filter((item) => !item.example)
    .map((item) => ({
      id: item.id,
      text: `${item.title} — ${item.date}. ${item.result}. ${item.description}`,
      href: "/achievements",
    })),
];
