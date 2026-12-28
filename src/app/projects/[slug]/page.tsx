import { ProjectImageGallery } from "@/components/project-image-gallery";
import { TechStack } from "@/components/tech-logo";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
  ExternalLink,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { InnerShell, PageSection } from "@/components/inner-shell";
import styles from "./detail.module.css";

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
      title={p.name}
      eyebrow="PROJECT DETAILS"
      description={p.title.replace(p.name + " – ", "")}
    >
      <div
        className={styles.intro}
        data-mobile-app={p.category === "Mobile Applications"}
      >
        {p.gallery.length > 0 && (
          <PageSection title="Project Screenshots">
            <ProjectImageGallery
              title={p.name}
              images={p.gallery}
              isExample={p.imagesAreExamples}
            />
          </PageSection>
        )}
        <PageSection title="Project Overview">
          <p className="inner-body-text">{p.description}</p>
          <div className={styles.actions}>
            <a
              className="button button-primary"
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
            <a
              className="button button-outline"
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={15} /> GitHub
            </a>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>My Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Project Type</dt>
              <dd>{p.status}</dd>
            </div>
            {p.duration && (
              <div>
                <dt>Timeline</dt>
                <dd>{p.duration}</dd>
              </div>
            )}
          </dl>
        </PageSection>
      </div>
      <div className={styles.details}>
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
      </div>
      <PageSection title="Tech Stack">
        <TechStack items={p.stack} />
      </PageSection>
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
