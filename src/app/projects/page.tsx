import { Suspense } from "react";
import { InnerShell } from "@/components/inner-shell";
import { ProjectDirectory } from "@/components/project-directory";
export const metadata = {
  title: "Projects | Daniel Dave M. Umali",
  description:
    "Explore Daniel Dave Umali’s web applications, Android apps and academic projects.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <InnerShell
      title="Projects"
      eyebrow="SELECTED WORK"
      description="Explore my web applications, Android apps and academic work."
    >
      <Suspense fallback={<p role="status">Loading projects…</p>}>
        <ProjectDirectory />
      </Suspense>
    </InnerShell>
  );
}
