"use client";

import { useState } from "react";
import {
  Bug,
  ClipboardCheck,
  Code2,
  FileText,
  FlaskConical,
  MessageSquare,
  Network,
  Plug,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Library-hosted SVGs only. No local /stack/*.svg, inline custom art, or data URLs.
 * Icons use Simple Icons / Devicon and retain the existing monochrome CSS filters.
 */
const simpleIcons: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  Python: "python",
  PHP: "php",
  "C++": "cplusplus",
  Dart: "dart",
  HTML: "html5",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  Bootstrap: "bootstrap",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  Flutter: "flutter",
  MySQL: "mysql",
  WordPress: "wordpress",
  Git: "git",
  GitHub: "github",
  "GitHub Actions": "githubactions",
  Vercel: "vercel",
  Netlify: "netlify",
  "Google Gemini": "googlegemini",
  Claude: "claude",
  Vite: "vite",
  FastAPI: "fastapi",
  "Cloudflare Workers": "cloudflareworkers",
  Render: "render",
  PostgreSQL: "postgresql",
  Supabase: "supabase",
  Blogger: "blogger",
  Gemini: "googlegemini",
  "Gemini API": "googlegemini",
  "Google Gemini API": "googlegemini",
  "TanStack Query": "reactquery",
  "Cloudflare Workers AI": "cloudflareworkers",
  "React Native": "react",
  Express: "express",
  Expo: "expo",
  "Socket.IO": "socketdotio",
  OpenCV: "opencv",
  MediaPipe: "mediapipe",
};

/** Skills with no brand logo get a clean line icon instead of a blank tile. */
const genericIcons: Record<string, LucideIcon> = {
  "REST APIs": Network,
  "Prompt Engineering": MessageSquare,
  "Manual Testing": ClipboardCheck,
  Debugging: Bug,
  "Unit Testing": FlaskConical,
  "Integration Testing": Workflow,
  "API Testing": Plug,
  "Technical Documentation": FileText,
  "System Documentation": FileText,
};

const simple = (slug: string, major = 16) =>
  `https://cdn.jsdelivr.net/npm/simple-icons@v${major}/icons/${slug}.svg`;
const devicon = (slug: string, variant = "plain") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@master/icons/${slug}/${slug}-${variant}.svg`;

/** Ordered fallbacks are only external library files. */
function iconSources(name: string): string[] {
  switch (name) {
    // CSS Next is not guaranteed to be published in the icon libraries yet.
    // Use maintained library CSS marks, never a local placeholder or dead URL.
    case "CSS":
      return [devicon("css3"), simple("css3", 15)];
    case "Canva":
      return [devicon("canva"), devicon("canva", "original")];
    case "ChatGPT":
      return [simple("openai", 15), devicon("openai")];
    case "Java":
      return [devicon("java")];
    case "C#":
      return [devicon("csharp")];
    case "VS Code":
      return [devicon("vscode")];
    case "Grok":
      return ["https://cdn.jsdelivr.net/gh/selfhst/icons@main/svg/grok.svg"];
    default: {
      const slug = simpleIcons[name];
      return slug ? [simple(slug)] : [];
    }
  }
}

function LibraryIcon({ name }: { name: string }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const src = iconSources(name)[sourceIndex];

  if (!src) {
    const FallbackIcon = genericIcons[name] ?? Code2;
    return <FallbackIcon size={18} strokeWidth={1.8} aria-hidden="true" />;
  }

  return (
    <img
      key={src}
      className="tech-logo tech-stack-svg"
      src={src}
      alt=""
      width={24}
      height={24}
      loading="lazy"
      decoding="async"
      onError={() => setSourceIndex((index) => index + 1)}
    />
  );
}

export function TechItem({ name }: { name: string }) {
  return (
    <span className="tech-item">
      <span className="tech-icon-wrap" aria-hidden="true">
        <LibraryIcon key={name} name={name} />
      </span>
      <span className="tech-item__label">{name}</span>
    </span>
  );
}

export function TechStack({ items }: { items: readonly string[] }) {
  return (
    <div className="tech-grid">
      {items.map((name) => (
        <TechItem key={name} name={name} />
      ))}
    </div>
  );
}
