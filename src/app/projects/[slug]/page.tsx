import { ProjectImageGallery } from "@/components/project-image-gallery";
import { TechStack } from "@/components/tech-logo";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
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
      description={p.status + " · " + p.stack.slice(0, 3).join(" · ")}
    >
      <PageSection title="Project Overview" label="THE WORK">
        <p className="inner-body-text">{p.description}</p>
        <div
          className="case-facts"
          style={
            p.duration
              ? undefined
              : { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }
          }
        >
          {p.duration && (
            <div>
              <CalendarDays size={17} />
              <span>Timeline</span>
              <strong>{p.duration}</strong>
            </div>
          )}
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
      <PageSection title="Key Features">
        <ul className="clean-points">
          {p.features.map((feature) => (
            <li key={feature}>
              <CheckCircle2 size={17} />
              {feature}
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="My Contributions">
        <ul className="clean-points">
          {p.highlights.map((h) => (
            <li key={h}>
              <CheckCircle2 size={17} />
              {h}
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="Tech Stack">
        <TechStack items={p.stack} />
      </PageSection>
      {p.video && (
        <PageSection
          title={
            p.video.endsWith("/demo.mp4") ? "Project Demo" : "Video Walkthrough"
          }
        >
          <video
            controls
            playsInline
            preload="none"
            poster={p.coverImage}
            aria-label={p.name + " demonstration"}
            style={{ width: "100%", aspectRatio: "16 / 9", display: "block" }}
            src={p.video}
          />
        </PageSection>
      )}
      {p.gallery.length > 0 && (
        <PageSection title="Project Screenshots" label="IMAGE GALLERY">
          <ProjectImageGallery
            title={p.title}
            images={p.gallery}
            isExample={p.imagesAreExamples}
          />
        </PageSection>
      )}
      <div className="portfolio-modal-actions project-resource-links">
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
          Live Demo
        </a>
      </div>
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
