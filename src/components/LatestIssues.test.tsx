import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LatestIssues } from "@/components/LatestIssues";
import type { Project } from "@/lib/projectHelpers";

const project: Project = {
  id: 1,
  name: "Hello World",
  slug: "hello-world",
  repoUrl: "https://github.com/octocat/hello-world",
  description: "A small example project.",
  addedOn: "2026-12-12",
  helpTypes: ["code"],
  topics: ["example"],
};

describe("LatestIssues", () => {
  it("links to the project, the issue and all projects", () => {
    render(
      <LatestIssues
        issues={[
          {
            project,
            title: "Fix a typo",
            url: `${project.repoUrl}/issues/7`,
            createdAt: "2020-01-02T10:00:00Z",
          },
        ]}
        projectCount={12}
      />,
    );

    const section = screen.getByRole("region", {
      name: "Latest good first issues",
    });
    const row = within(within(section).getByRole("listitem"));
    expect(row.getByRole("link", { name: "Hello World" })).toHaveAttribute(
      "href",
      "/projects/hello-world",
    );
    const issue = row.getByRole("link", {
      name: "Fix a typo (opens in a new tab)",
    });
    expect(issue).toHaveAttribute("href", `${project.repoUrl}/issues/7`);
    expect(issue).toHaveAttribute("target", "_blank");
    expect(row.getByTitle("2 January 2020")).toHaveTextContent(/^Opened /);
    expect(
      within(section).getByRole("link", { name: "See all 12 projects" }),
    ).toHaveAttribute("href", "/projects");
  });

  it("shows nothing without issues", () => {
    const { container } = render(<LatestIssues issues={[]} projectCount={3} />);

    expect(container).toBeEmptyDOMElement();
  });
});
