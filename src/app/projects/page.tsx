import { InnerShell } from "@/components/inner-shell";
import { ProjectDirectory } from "@/components/project-directory";
export const metadata = {
  title: "Projects | Daniel Dave M. Umali",
  description:
    "Explore Daniel Dave Umali’s academic and personal software projects, including Greenway, Knovara, and IDFrame Studio.",
  alternates: { canonical: "/projects" },
};
export default function ProjectsPage() {
  return (
    <InnerShell
      title="Projects"
      eyebrow="SELECTED WORK"
      description="Browse my development, academic, and personal projects. Open any project to view its own page, background, technologies, and contributions."
    >
      <ProjectDirectory />
    </InnerShell>
  );
}
