import Link from "next/link";
import { ArrowUpRight, MapPin, UserRound } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { InnerShell, PageSection } from "@/components/inner-shell";
export const metadata = {
  title: "About | Daniel Dave M. Umali",
  description:
    "Learn about Daniel Dave Umali, a computer science student and full-stack developer in Quezon, Philippines.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <InnerShell
      title="About Me"
      eyebrow="PROFILE"
      description="My background, interests, and approach to software development."
    >
      <PageSection title="Introduction" label="WHO I AM">
        <p className="inner-body-text">{portfolio.summary}</p>
        <p className="inner-body-text">
          I focus on creating useful applications, writing maintainable code,
          and improving through hands-on projects and learning.
        </p>
        <div className="about-facts">
          <div>
            <UserRound size={18} />
            <span>{portfolio.role}</span>
          </div>
          <div>
            <MapPin size={18} />
            <span>{portfolio.location}</span>
          </div>
        </div>
      </PageSection>
      <PageSection title="What I'm Working Toward" label="FOCUS">
        <p className="inner-body-text">
          Building more complete projects, expanding my technical foundation,
          and learning how to take an idea from problem definition to a working
          application.
        </p>
        <Link className="inline-cta" href="/projects">
          Explore My Projects <ArrowUpRight size={16} />
        </Link>
      </PageSection>
    </InnerShell>
  );
}
