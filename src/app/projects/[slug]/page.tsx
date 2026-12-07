import { ProjectImageGallery } from "@/components/project-image-gallery";
import { TechStack } from "@/components/tech-logo";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
  Code2,
  UserRound,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { InnerShell, PageSection } from "@/components/inner-shell";
export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = portfolio.projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return {
    title: `${p.title} | Daniel Dave Umali`,
    description: p.description,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}
export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = portfolio.projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <InnerShell
      title={p.title}
      eyebrow="PROJECT DETAILS"
      description={p.description}
    >
      <PageSection title="Project Screenshots" label="IMAGE GALLERY">
        <ProjectImageGallery
          title={p.title}
          images={p.gallery}
          isExample={p.imagesAreExamples}
        />
      </PageSection>
      <PageSection title="Project Overview" label="THE WORK">
        <p className="inner-body-text">{p.description}</p>
        <div className="case-facts">
          <div>
            <CalendarDays size={17} />
            <span>Timeline</span>
            <strong>{p.duration}</strong>
          </div>
          <div>
            <UserRound size={17} />
            <span>My Role</span>
            <strong>{p.role}</strong>
          </div>
          <div>
            <CheckCircle2 size={17} />
            <span>Project Type</span>
            <strong>{p.status}</strong>
          </div>
        </div>
      </PageSection>
      <PageSection title="Key Contributions" label="HIGHLIGHTS">
        <ul className="clean-points">
          {p.highlights.map((h) => (
            <li key={h}>
              <CheckCircle2 size={17} />
              {h}
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="Technologies & Methods" label="TOOLS">
        <TechStack items={p.stack} />
      </PageSection>
      {(p.challenges.length > 0 || p.results.length > 0) && (
        <PageSection title="Challenges & Outcomes" label="REFLECTION">
          {p.challenges.map((t) => (
            <p key={t} className="inner-body-text">
              Challenge: {t}
            </p>
          ))}
          {p.results.map((t) => (
            <p key={t} className="inner-body-text">
              Outcome: {t}
            </p>
          ))}
        </PageSection>
      )}
      {(p.githubUrl || p.liveUrl || p.documentationUrl) && (
        <div className="portfolio-modal-actions project-resource-links">
          {p.githubUrl && (
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
          {p.documentationUrl && (
            <a
              href={p.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          )}
        </div>
      )}
      <div className="back-strip">
        <Link href="/projects">
          <ArrowLeft size={16} /> All Projects
        </Link>
        <Link href="/contact">
          Discuss This Project <ArrowUpRight size={16} />
        </Link>
      </div>
    </InnerShell>
  );
}
