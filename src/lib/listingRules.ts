// Shared by the submit form and the projects.json test, so a listing that
// passes the form also passes the test (and the other way round).
export const maxProjectNameLength = 60;
export const maxProjectDescriptionLength = 200;
export const maxTopicLength = 30;

// A listed link has no trailing slash and no ".git".
export const repoUrlPattern =
  /^https:\/\/github\.com\/[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+$/;

/** The link without its trailing slash and ".git", or undefined if it isn't a GitHub repository. */
export function cleanRepoUrl(value: string): string | undefined {
  const url = value
    .trim()
    .replace(/\/+$/, "")
    .replace(/\.git$/i, "");
  return repoUrlPattern.test(url) ? url : undefined;
}

export const helpTypes = ["code", "docs", "design", "testing"] as const;

export type HelpType = (typeof helpTypes)[number];

// Shared by the submit form and the project cards, so both use the same wording.
export const helpTypeLabels: Record<HelpType, string> = {
  code: "Code",
  docs: "Docs and writing",
  design: "Design and accessibility",
  testing: "Testing and review",
};
