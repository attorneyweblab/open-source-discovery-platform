import Link from "next/link";
import { NewTabLink } from "@/components/NewTabLink";
import { RelativeDate } from "@/components/RelativeDate";
import type { LatestIssue } from "@/lib/github";
import { getProjectPath } from "@/lib/projectHelpers";

export function LatestIssues({
  issues,
  projectCount,
}: {
  issues: readonly LatestIssue[];
  projectCount: number;
}) {
  if (issues.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="latest-issues"
      className="mx-auto max-w-2xl text-left"
    >
      <h2 id="latest-issues">Latest good first issues</h2>
      <p className="mb-4">New beginner issues that nobody is assigned to yet</p>
      <ul className="mb-4 divide-y divide-black/10 rounded-lg border border-black/10 bg-white px-6 wrap-anywhere">
        {issues.map(({ project, title, url, createdAt }) => (
          <li key={url} className="py-4">
            <p className="text-sm">
              <Link href={getProjectPath(project)} className="link">
                {project.name}
              </Link>
            </p>
            <p className="my-1">
              <NewTabLink href={url} className="link font-medium">
                {title}
              </NewTabLink>
            </p>
            <p className="text-sm text-black/75">
              <RelativeDate date={createdAt} prefix="Opened " />
            </p>
          </li>
        ))}
      </ul>
      <Link href="/projects" className="link">
        See all {projectCount} projects
      </Link>
    </section>
  );
}
