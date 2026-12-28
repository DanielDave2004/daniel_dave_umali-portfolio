import { portfolio, certifications, competitions } from "@/data/portfolio";
import { resume } from "@/data/resume";

export const assistantFacts = [
  {
    id: "profile",
    text: `${portfolio.name} — ${portfolio.role}. ${portfolio.summary}`,
    href: "/about",
  },
  {
    id: "availability",
    text: portfolio.availability + " for 300–400 hours.",
    href: "/contact",
  },
  {
    id: "education",
    text: `Fourth-year student · ${portfolio.education.degree}\n${portfolio.education.school}\n${portfolio.education.period}\n${portfolio.education.description}`,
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
  {
    id: "projects",
    text:
      "Daniel’s projects include " +
      portfolio.projects.map((project) => project.name).join(", ") +
      ".",
    href: "/projects",
  },
  ...portfolio.skills.map((group, index) => ({
    id: `skill-${index}`,
    text: `${group.category}: ${group.items.join(", ")}`,
    href: "/skills",
  })),
  ...portfolio.projects.flatMap((project) => [
    {
      id: project.slug,
      text: `${project.title}\n${project.description}\nRole: ${project.role}\nStatus: ${project.status}${project.duration ? "\nDuration: " + project.duration : ""}`,
      href: `/projects/${project.slug}`,
    },
    {
      id: `${project.slug}-stack`,
      text: `${project.title} — Tech Stack: ${project.stack.join(", ")}`,
      href: `/projects/${project.slug}`,
    },
    {
      id: `${project.slug}-details`,
      text: `${project.title}\n${[...project.features, ...project.highlights].join("\n")}`,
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

// Keep common questions useful without an API key or during provider outages.
export function localFacts(question: string) {
  const query = question.toLowerCase();
  const compact = query.replace(/[^a-z0-9]/g, "");
  const ids = new Set<string>();
  for (const project of portfolio.projects) {
    if (!compact.includes(project.name.toLowerCase().replaceAll(" ", "")))
      continue;
    ids.add(project.slug);
    if (/tech|stack|built with|language|framework/.test(query))
      ids.add(project.slug + "-stack");
    if (/feature|contribut|detail|function|role/.test(query))
      ids.add(project.slug + "-details");
  }
  if (!ids.size) {
    if (/android|mobile apps?|flutter apps?/.test(query)) {
      for (const p of portfolio.projects)
        if (p.category === "Mobile Applications") ids.add(p.slug);
    } else if (/web (apps?|projects?)|academic projects?/.test(query)) {
      const category = query.includes("academic")
        ? "Academic Projects"
        : "Web Applications";
      for (const p of portfolio.projects)
        if (p.category === category) ids.add(p.slug);
    } else if (/projects?|portfolio|applications?/.test(query))
      ids.add("projects");
    const groups = portfolio.skills.flatMap((group, i) =>
      group.items.some(
        (item) => item.length > 2 && query.includes(item.toLowerCase()),
      )
        ? ["skill-" + i]
        : [],
    );
    if (groups.length) groups.forEach((id) => ids.add(id));
    else if (/skills?|stack|technolog|programming|tools/.test(query))
      portfolio.skills.forEach((_, i) => ids.add("skill-" + i));
  }
  if (/ojt|intern|training|availab/.test(query)) ids.add("availability");
  if (
    /education|academic background|degree|school|stud(y|ies)|university|college|graduat|year level/.test(
      query,
    )
  )
    ids.add("education");
  if (/contact|email|linkedin/.test(query)) ids.add("contact");
  if (/resume|résumé/.test(query)) ids.add("resume");
  if (/who is daniel|about daniel/.test(query)) ids.add("profile");
  return assistantFacts.filter((f) => ids.has(f.id));
}
