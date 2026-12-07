import type { Metadata } from "next";
import { portfolio } from "@/data/portfolio";
import "./globals.css";
import "./sidebar-theme.css";
import { CircleCursor } from "@/components/circle-cursor";
import { googleVerification, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Daniel Dave Umali | Computer Science Student | Full-Stack Developer",
    template: "%s",
  },
  description: `Daniel Dave Umali — ${portfolio.intro} Explore my software projects, technical skills, education, and resume.`,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    type: "website",
    siteName: portfolio.name,
    title:
      "Daniel Dave Umali | Computer Science Student | Full-Stack Developer",
    description: portfolio.intro,
    images: [{ url: "/images/danieldaveumali.jpg" }],
  },
  twitter: {
    card: "summary",
    title:
      "Daniel Dave Umali | Computer Science Student | Full-Stack Developer",
    description: portfolio.intro,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  alternateName: "Daniel Dave Umali",
  image: `${siteUrl}/images/danieldaveumali.jpg`,
  jobTitle: portfolio.role,
  description: portfolio.intro,
  url: siteUrl,
  sameAs: [portfolio.github, portfolio.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <CircleCursor />
      </body>
    </html>
  );
}
