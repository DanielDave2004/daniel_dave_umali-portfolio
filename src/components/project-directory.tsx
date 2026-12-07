"use client";

import { useMemo, useState } from "react";
import { TechStack } from "@/components/tech-logo";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const categories = ["All", "Development", "Academic"];

export function ProjectDirectory() {
  const [term, setTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const items = useMemo(
    () =>
      portfolio.projects.filter((project) => {
        const category =
          filter === "All" ||
          (filter === "Development"
            ? project.category.includes("WEB")
            : !project.category.includes("WEB"));
        const searchable = `${project.title} ${project.description} ${project.stack.join(" ")}`;
        return (
          category && searchable.toLowerCase().includes(term.toLowerCase())
        );
      }),
    [term, filter],
  );

  return (
    <>
      <div className="directory-toolbar">
        <div className="directory-search">
          <Search size={17} />
          <input
            aria-label="Search projects"
            placeholder="Search Projects or Technologies"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </div>
        <div className="directory-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="directory-list">
        {items.map((project) => (
          <Link
            href={`/projects/${project.slug}`}
            key={project.slug}
            className="directory-project panel"
          >
            <div className="directory-project-preview">
              <img
                src={project.coverImage}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="directory-project-content">
              <div className="directory-meta">
                <span>{project.category}</span>
                <span>{project.status}</span>
              </div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <TechStack items={project.stack} />
              <span className="directory-view">
                View Project <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        ))}
        {items.length === 0 && (
          <div className="panel empty-state">
            No projects found. Try another keyword or category.
          </div>
        )}
      </div>
    </>
  );
}
