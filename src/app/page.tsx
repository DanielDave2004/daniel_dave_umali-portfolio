"use client";

import { ResumeModalButton } from "@/components/resume-modal";
import { ContactEmailModalButton } from "@/components/contact-email-modal";
import { media } from "@/data/media";
import { SiteHeader, SiteSidebar } from "@/components/inner-shell";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  Layers3,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { TechStack } from "@/components/tech-logo";
import Link from "next/link";
import { GithubContributions } from "@/components/github-contributions";

function monogram(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "YN"
  );
}

function Avatar({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  return (
    <span
      className={`avatar avatar--${size}`}
      aria-label={`Illustrative avatar for ${portfolio.name}`}
    >
      <img
        className="portfolio-avatar-img"
        src={media.avatar}
        alt=""
        decoding="async"
        fetchPriority={size === "large" ? "high" : "auto"}
      />
    </span>
  );
}

function Heading({
  kicker,
  title,
  id,
  right,
}: {
  kicker: string;
  title: string;
  id?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <span className="eyebrow">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {right}
    </div>
  );
}

export default function OverviewPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All Work");
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const filteredProjects = useMemo(
    () =>
      portfolio.projects.filter((p) => {
        const matchCategory =
          projectFilter === "All Work" ||
          (projectFilter === "Development"
            ? p.category.includes("WEB")
            : p.category.includes("CAPSTONE") ||
              p.category.includes("ACADEMIC"));
        return matchCategory;
      }),
    [projectFilter],
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  }

  function jump(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }

  return (
    <div className="site-shell" id="top">
      <SiteHeader onOpenMenu={() => setMobileOpen(true)} />
      {mobileOpen && (
        <button
          type="button"
          className="drawer-shade"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="layout layout--no-right">
        <SiteSidebar
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          path="/"
        />
        <main className="main-column" id="overview">
          <div className="profile-card panel">
            <div
              className="cover-art"
              style={{
                backgroundImage: `url(${media.cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
            <div className="profile-content">
              <div className="profile-row">
                <Avatar size="large" />
                <div className="profile-buttons">
                  <ContactEmailModalButton label="Get in Touch" />
                  <ResumeModalButton />
                </div>
              </div>
              <div className="profile-info">
                <div className="name-line">
                  <h1>{portfolio.name}</h1>
                </div>
                <p className="profile-role">{portfolio.role}</p>
                <p className="profile-intro">{portfolio.intro}</p>
                <div className="meta-line">
                  <span>
                    <MapPin size={15} />
                    {portfolio.location}
                  </span>
                  <span>
                    <span className="status-dot" />
                    {portfolio.availability}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <section className="feed-intro panel">
            <div className="feed-avatar">
              <span className="avatar avatar--small" aria-hidden="true">
                <UserRound size={16} strokeWidth={2} />
              </span>
            </div>
            <div>
              <strong>Hi, welcome to my corner of the internet.</strong>
              <p>
                A little about what I do, what I&apos;m learning, and what
                I&apos;m building.
              </p>
            </div>
            <button
              className="simple-arrow"
              onClick={() => jump("about")}
              aria-label="Read about me"
            >
              <ArrowRight size={20} />
            </button>
          </section>

          <section className="content-panel panel" id="about">
            <Heading kicker="01 / PROFILE" title="A Little About Me" />
            <div className="about-copy">
              <p>{portfolio.summary}</p>
              <p>
                I am seeking on-the-job training where I can contribute to real
                IT work while continuing to build my skills.
              </p>
            </div>
            <div className="three-stats">
              <div>
                <strong>BSCS</strong>
                <span>Academic Background</span>
              </div>
              <div>
                <strong>Full-Stack</strong>
                <span>Area of Interest</span>
              </div>
              <div>
                <strong>Always</strong>
                <span>Learning & Improving</span>
              </div>
            </div>
          </section>

          <section className="content-panel panel" id="projects">
            <Heading
              kicker="02 / SELECTED WORK"
              title="Projects & Work"
              right={
                <span className="section-count">
                  {filteredProjects.length.toString().padStart(2, "0")} PROJECTS
                </span>
              }
            />
            <div className="filter-row">
              <div className="filter-buttons">
                {["All Work", "Development", "Academic"].map((filter) => (
                  <button
                    key={filter}
                    className={projectFilter === filter ? "chosen" : ""}
                    onClick={() => setProjectFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <span className="project-context">
                A record of things I&apos;ve worked on
              </span>
            </div>
            <div className="projects-list">
              {filteredProjects.map((p) => (
                <article className="project-item" key={p.number}>
                  <Link href={`/projects/${p.slug}`}>
                    <img
                      className="project-cover-image"
                      src={p.coverImage}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="project-details">
                    <div className="project-topline">
                      <span>{p.category}</span>
                      <span>
                        {p.number} / 0{portfolio.projects.length}
                      </span>
                    </div>
                    <h3>
                      <Link href={`/projects/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p>{p.description}</p>
                    <TechStack items={p.stack} />
                    <Link href={`/projects/${p.slug}`} className="project-link">
                      View Project
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
              {filteredProjects.length === 0 && (
                <div className="empty-projects">
                  No projects match this filter.{" "}
                  <button
                    onClick={() => {
                      setProjectFilter("All Work");
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </section>

          <section className="content-panel panel" id="skills">
            <Heading kicker="03 / WHAT I USE" title="Tools & Technologies" />
            <p className="section-description">
              Technologies and tools I use or am currently developing my skills
              in.
            </p>
            <div className="skill-groups">
              {portfolio.skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <div className="skill-group-title">
                    <Layers3 size={17} />
                    <h3>{group.category}</h3>
                  </div>
                  <TechStack items={group.items} />
                </div>
              ))}
            </div>
          </section>

          <section className="content-panel panel" id="github-activity">
            <Heading kicker="04 / GITHUB" title="GitHub Contributions" />
            <GithubContributions compact />
          </section>

          <section className="content-panel panel" id="education">
            <Heading kicker="05 / BACKGROUND" title="Education" />
            <div className="education-card">
              <div className="education-icon">
                <GraduationCap size={23} />
              </div>
              <div>
                <span className="eyebrow">ACADEMIC BACKGROUND</span>
                <h3>{portfolio.education.degree}</h3>
                <strong>{portfolio.education.school}</strong>
                <p>{portfolio.education.description}</p>
                <span className="education-date">
                  <CalendarDays size={14} />
                  {portfolio.education.period}
                </span>
              </div>
            </div>
          </section>

          <section className="contact-panel panel" id="contact">
            <span className="eyebrow">05 / GET IN TOUCH</span>
            <h2>
              Have Something in Mind?
              <br />
              <span>Let&apos;s Connect.</span>
            </h2>
            <p>
              Whether it&apos;s a project, an internship opportunity, or simply
              a conversation about technology, feel free to reach out.
            </p>
            <div className="contact-actions">
              <ContactEmailModalButton label="Send an Email" />
              <button className="button button-outline" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
                {copied ? "Email Copied" : "Copy Email"}
              </button>
            </div>
            <a className="plain-email" href={`mailto:${portfolio.email}`}>
              {portfolio.email}
            </a>
          </section>
          <footer className="main-footer">
            <span>
              © {year} {portfolio.name}. Built with care.
            </span>
            <span>Next.js · TypeScript · CSS</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
