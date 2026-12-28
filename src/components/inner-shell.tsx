"use client";

import { ContactEmailModalButton } from "@/components/contact-email-modal";
import { PortfolioAssistantButton } from "@/components/portfolio-assistant";

import { useState, type ReactNode } from "react";
import { usePortfolioTheme } from "@/components/use-portfolio-theme";
import Link from "next/link";
import styles from "./breadcrumb.module.css";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Layers3,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Gamepad2,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { BrandLogo } from "@/components/brand-logo";

const navigation = [
  { href: "/", title: "Overview", icon: Home },
  { href: "/about", title: "About Me", icon: UserRound },
  { href: "/projects", title: "Projects", icon: BriefcaseBusiness },
  { href: "/achievements", title: "Achievements", icon: Award },
  { href: "/skills", title: "Tech Stack", icon: Layers3 },
  { href: "/education", title: "Education", icon: GraduationCap },
  { href: "/activity", title: "Activity", icon: Activity },
  { href: "/contact", title: "Contact", icon: Mail },
  { href: "/games", title: "Play Games", icon: Gamepad2 },
];

/** The one sidebar used on the home page and every inner page, so they always look identical. */
export function SiteSidebar({
  open,
  onClose,
  path,
}: {
  open: boolean;
  onClose: () => void;
  path: string;
}) {
  return (
    <aside className={`left-sidebar ${open ? "left-sidebar--open" : ""}`}>
      <div className="mobile-drawer-head">
        <strong>Navigation</strong>
        <button
          className="icon-button"
          onClick={() => onClose()}
          aria-label="Close navigation"
        >
          <X size={19} />
        </button>
      </div>
      <span className="side-label">MENU</span>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ href, title, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            prefetch={false}
            onClick={() => onClose()}
            className={
              href === "/"
                ? path === href
                  ? "selected"
                  : ""
                : path === href || path.startsWith(`${href}/`)
                  ? "selected"
                  : ""
            }
          >
            <Icon size={18} />
            <span>{title}</span>
          </Link>
        ))}
      </nav>
      <div className="side-divider" />
      <span className="side-label">CONNECT</span>
      <nav className="side-nav side-nav--secondary" aria-label="Connect">
        <a href={portfolio.github} target="_blank" rel="noreferrer">
          <Github size={18} />
          GitHub
          <ArrowUpRight className="side-ext" size={14} />
        </a>
        <a href={portfolio.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={18} />
          LinkedIn
          <ArrowUpRight className="side-ext" size={14} />
        </a>
        <ContactEmailModalButton
          className="side-email-button"
          label="Email"
          sidebar
          onOpen={onClose}
        />
      </nav>
      <div className="side-footer">
        {portfolio.availability}
        <p>
          © {new Date().getFullYear()} {portfolio.name}
        </p>
      </div>
    </aside>
  );
}

export function SiteHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { theme, toggleTheme } = usePortfolioTheme();

  return (
    <header className="topbar">
      <div className="topbar-inner shared-topbar">
        <Link className="brand" href="/">
          <span
            className="brand-mark"
            style={{
              width: 46,
              height: 36,
              padding: 0,
              border: 0,
              background: "transparent",
              color: "var(--text)",
              borderRadius: 0,
              flexShrink: 0,
            }}
          >
            <BrandLogo
              style={{ width: "100%", height: "100%", display: "block" }}
            />
          </span>
          <span className="brand-name">
            {portfolio.name}
            <small>DEVELOPER SPACE</small>
          </span>
        </Link>
        <div className="header-actions">
          <PortfolioAssistantButton />
          <button
            className="icon-button theme-button"
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>
        </div>
        <button
          className="mobile-menu icon-button"
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>
      </div>
    </header>
  );
}

export function InnerShell({
  children,
  title,
  description,
  eyebrow = "PORTFOLIO",
}: {
  children: ReactNode;
  title: string;
  description: string;
  eyebrow?: string;
}) {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isProject = path.startsWith("/projects/");
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className={styles.trail}>
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      {isProject && (
        <>
          <Link href="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
        </>
      )}
      <strong aria-current="page">{title}</strong>
    </nav>
  );
  return (
    <div className="site-shell">
      <SiteHeader onOpenMenu={() => setMenuOpen(true)} />
      {menuOpen && (
        <button
          className="drawer-shade inner-shade"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="layout layout--no-right">
        <SiteSidebar
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          path={path}
        />
        <main className="main-column inner-main">
          {!isProject && breadcrumb}
          <div className="inner-page-heading panel">
            <div className="inner-heading-cover" aria-hidden="true" />
            <div className="inner-heading-body">
              <span className="eyebrow">{eyebrow}</span>
              <h1>{title}</h1>
              <p>{description}</p>
              {isProject && breadcrumb}
            </div>
          </div>
          {children}
          <footer className="main-footer">
            <span>
              © {new Date().getFullYear()} {portfolio.name}
            </span>
            <span>Next.js · TypeScript · CSS</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export function PageSection({
  title,
  label,
  children,
}: {
  title: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section className="panel inner-section">
      <div className="inner-section-title">
        <div>
          {label && <span className="eyebrow">{label}</span>}
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

export function ExampleLabel({ example }: { example: boolean }) {
  return example ? (
    <span className="example-pill">EXAMPLE · REPLACE ME</span>
  ) : null;
}
