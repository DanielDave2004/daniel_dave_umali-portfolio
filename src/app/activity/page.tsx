import { GithubContributions } from "@/components/github-contributions";
import { InnerShell, PageSection } from "@/components/inner-shell";

export const metadata = {
  title: "Activity | Daniel Dave M. Umali",
  description:
    "View Daniel Dave Umali’s public GitHub contributions and development activity.",
  alternates: { canonical: "/activity" },
};

export default function ActivityPage() {
  return (
    <InnerShell
      title="Activity"
      eyebrow="BUILD LOG & GITHUB"
      description="My public GitHub contributions over the past year."
    >
      <PageSection title="GitHub Contributions" label="PUBLIC GITHUB ACTIVITY">
        <GithubContributions />
      </PageSection>
    </InnerShell>
  );
}
