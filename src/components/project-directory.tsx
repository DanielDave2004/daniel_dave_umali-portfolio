"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ExternalLink, Github, Search } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { collections } from "./project-collections";
import { useSearchParams } from "next/navigation";
import styles from "./project-directory.module.css";

type Project = (typeof portfolio.projects)[number];

const summaries: Record<string, string> = {
  "greenway-smart-waste-management":
    "Residents in Candelaria can check collection schedules and track waste trucks in real time.",
  "idframe-studio":
    "Turn a casual photo into a formal ID portrait and export a printable photo sheet.",
  knovara:
    "Turn class documents into AI quizzes, practice with a timer and review your scores.",
};

const categories = [
  "All Projects",
  "Web Applications",
  "Mobile Applications",
  "Academic Projects",
];

function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.grid}>
      {projects.map((project) => {
        const href = "/projects/" + project.slug;
        const mobile = project.category === "Mobile Applications";
        return (
          <article className={styles.card} key={project.slug}>
            <Link
              href={href}
              className={styles.cover}
              aria-label={"View " + project.name}
            >
              <Image
                src={project.coverImage}
                alt=""
                fill
                sizes="(max-width: 1100px) 96vw, min(calc(100vw - 320px), 1080px)"
              />
            </Link>
            <div className={styles.body}>
              <span className={styles.kind}>
                {mobile
                  ? "Android App"
                  : project.category === "Academic Projects"
                    ? "Academic Thesis"
                    : "Web App"}
              </span>
              <h3>
                <Link href={href}>{project.name}</Link>
              </h3>
              <p>{summaries[project.slug] ?? project.description}</p>
              <div className={styles.stack}>
                {project.stack.slice(0, 3).join(" · ")}
              </div>
              <div className={styles.links}>
                <Link href={href}>
                  View Project <ArrowRight size={13} />
                </Link>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={13} /> Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={13} /> GitHub
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ProjectDirectory() {
  const [term, setTerm] = useState("");
  const params = useSearchParams();
  const filter =
    collections.find((item) => item.slug === params.get("category"))
      ?.category ?? categories[0];
  function setFilter(category: string) {
    const url = new URL(window.location.href);
    const item = collections.find((c) => c.category === category);
    if (item) url.searchParams.set("category", item.slug);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
  }
  const query = term.trim().toLowerCase();
  const matches = portfolio.projects.filter((project) => {
    const searchable = [
      project.title,
      ...project.features,
      project.description,
      project.category,
      ...project.stack,
    ].join(" ");
    return (
      (filter === categories[0] || filter === project.category) &&
      searchable.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <div className={styles.toolbar}>
        <label className="directory-search">
          <Search size={17} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search Projects or Technologies"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </label>
        <div
          className={styles.filters}
          role="group"
          aria-label="Project category"
        >
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      {matches.length ? (
        <ProjectCards projects={matches} />
      ) : (
        <div role="status" className="panel empty-state">
          No projects match your search and category.
        </div>
      )}
    </>
  );
}
