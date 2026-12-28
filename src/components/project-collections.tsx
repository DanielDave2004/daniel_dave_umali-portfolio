import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import styles from "./project-collections.module.css";

export const collections = [
  {
    slug: "academic",
    category: "Academic Projects",
    title: "Academic",
    description:
      "Research, testing and documentation for Candelaria’s waste collection system.",
    tags: ["Research", "Testing"],
  },
  {
    slug: "mobile",
    category: "Mobile Applications",
    title: "Mobile Applications",
    description:
      "Offline Android apps for taking notes, listening to music and watching videos.",
    tags: ["Flutter", "Dart"],
  },
  {
    slug: "web",
    category: "Web Applications",
    title: "Web Applications",
    description:
      "AI tools for creating ID photos and turning study materials into quizzes.",
    tags: ["React", "FastAPI"],
  },
] as const;

function Illustration({ slug }: { slug: string }) {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 260 128"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g opacity=".45" strokeDasharray="3 5">
        <circle cx="130" cy="64" r="55" />
        <path d="M18 64H242M130 2V126" />
      </g>
      <path
        opacity=".6"
        d="M24 25h8m-4-4v8m201 70h8m-4-4v8M32 99h6m-3-3v6m188-80h6m-3-3v6"
      />
      {slug === "academic" ? (
        <>
          <g fill="var(--paper)">
            <path d="M60 86l72-24 69 23v10l-70 24-71-23z" />
            <path d="M60 86l71 23 70-24M131 109v10" />
            <path d="M70 73l62-21 57 20v9l-58 20-61-20z" />
            <path d="M70 73l61 19 58-20M131 92v9" />
            <path d="M87 41v23q42 33 86 0V41z" />
            <path d="M53 39l77-28 77 28-77 28z" />
          </g>
          <path
            className={styles.accent}
            d="M130 39L72 56v22m-4 7 4-8 4 8zM107 83l23 8 23-8"
          />
          <ellipse cx="130" cy="39" rx="5" ry="2.5" fill="var(--ink)" />
        </>
      ) : slug === "mobile" ? (
        <>
          <g transform="rotate(-10 93 65)" fill="var(--paper)">
            <rect x="67" y="24" width="53" height="86" rx="7" />
            <path d="M78 43h26M78 51h22M78 59h26M78 67h17M86 102h12" />
          </g>
          <g transform="rotate(10 167 65)" fill="var(--paper)">
            <rect x="140" y="24" width="53" height="86" rx="7" />
            <path d="M151 72h30M151 79h19M160 102h12" />
            <path className={styles.accent} d="M164 43l13 8-13 8z" />
          </g>
          <rect
            x="99"
            y="10"
            width="62"
            height="108"
            rx="10"
            fill="var(--paper)"
          />
          <path d="M122 17h16m-16 94h16M109 87h42M120 97l-5 3 5 3m20-6 5 3-5 3" />
          <circle cx="130" cy="55" r="21" />
          <path
            className={styles.accent}
            d="M127 61V48l11-3v13m-11 3a4 3 0 1 1-8 0 4 3 0 1 1 8 0m11-3a4 3 0 1 1-8 0 4 3 0 1 1 8 0M109 87h16M128 97l5 3-5 3z"
          />
        </>
      ) : (
        <>
          <g fill="var(--paper)">
            <rect x="69" y="13" width="137" height="89" rx="6" />
            <rect x="54" y="25" width="138" height="87" rx="6" />
          </g>
          <path d="M54 43h138M65 34h1m6 0h1m6 0h1M68 56h44v41H68zM78 67h23M78 75h19M78 83h13" />
          <path
            className={styles.accent}
            d="M139 66l-12 10 12 10m28-20 12 10-12 10m-9-26-10 32"
          />
        </>
      )}
    </svg>
  );
}

export function ProjectCollections() {
  return (
    <div className={styles.grid}>
      {collections.map((item, i) => {
        const count = portfolio.projects.filter(
          (p) => p.category === item.category,
        ).length;
        return (
          <Link
            key={item.slug}
            className={styles.card}
            href={"/projects?category=" + item.slug}
            data-kind={item.slug}
          >
            <div className={styles.meta}>
              <span>0{i + 1} / Collection</span>
              <span>
                {count} {count === 1 ? "project" : "projects"}
              </span>
            </div>
            <h3>{item.title}</h3>
            <Illustration slug={item.slug} />
            <p>{item.description}</p>
            <div className={styles.tags}>
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className={styles.action}>
              Explore collection <ArrowUpRight size={16} />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
