import { Layers3 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { TechStack } from "@/components/tech-logo";
import { InnerShell, PageSection } from "@/components/inner-shell";
export const metadata = {
  title: "Tech Stack | Daniel Dave M. Umali",
  description:
    "Explore the programming languages, frameworks, databases, and development tools used by Daniel Dave Umali.",
  alternates: { canonical: "/skills" },
};
export default function SkillsPage() {
  return (
    <InnerShell
      title="Tech Stack"
      eyebrow="TOOLS & TECHNOLOGIES"
      description="Programming languages, development tools, frameworks, and technologies from my technical skills profile."
    >
      <PageSection title="Skills & Technologies" label="MY TOOLKIT">
        <div className="inner-skills">
          {portfolio.skills.map((group) => (
            <div className="inner-skill-card" key={group.category}>
              <div className="skill-group-title">
                <Layers3 size={18} />
                <h3>{group.category}</h3>
              </div>
              <TechStack items={group.items} />
            </div>
          ))}
        </div>
      </PageSection>
    </InnerShell>
  );
}
