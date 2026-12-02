import { describe, expect, test } from "bun:test";
import {
  isGroundedReadmeBrief,
  isReadmeQualifiedProject,
  isSubstantiveReadme,
} from "./project-discovery.rules";

const DESCRIPTION =
  "A browser-based study planner with spaced repetition and progress tracking.";

const README = `# Study Planner

## Features
Learners can create study plans, organize topics, and review material with spaced repetition. The dashboard tracks completed sessions and highlights subjects that need attention. Study plans can be adjusted as learners make progress, and reminders help keep the routine consistent. The interface supports keyboard navigation and works across desktop and mobile browsers.

## Technology
The application uses TypeScript for the interface and stores study sessions locally. Its modules separate scheduling, progress tracking, and presentation so each area can be maintained independently. The project includes setup instructions and a small set of examples for adding another study method.
`;

describe("README project eligibility", () => {
  test("requires a meaningful description and a substantive README", () => {
    expect(isReadmeQualifiedProject(DESCRIPTION, README)).toBe(true);
  });

  test("does not qualify a project without its description", () => {
    expect(isReadmeQualifiedProject(null, README)).toBe(false);
  });

  test("does not qualify a title-only README", () => {
    expect(isSubstantiveReadme("# Study Planner\n\n## Features\nComing soon.")).toBe(false);
  });
});

describe("README-grounded project briefs", () => {
  test("rejects evidence that does not appear in the README", () => {
    expect(
      isGroundedReadmeBrief(
        {
          summary:
            "The app plans study sessions and tracks progress with reminders for a consistent routine.",
          evidence: [
            "Learners can create study plans, organize topics, and review material with spaced repetition.",
            "The platform uses artificial intelligence to write every learner's study plan.",
          ],
        },
        README,
      ),
    ).toBe(false);
  });

  test("accepts a brief with verbatim README evidence", () => {
    expect(
      isGroundedReadmeBrief(
        {
          summary:
            "The app organizes topics into study plans, uses spaced repetition, and tracks completed sessions.",
          evidence: [
            "Learners can create study plans, organize topics, and review material with spaced repetition.",
            "The dashboard tracks completed sessions and highlights subjects that need attention.",
          ],
        },
        README,
      ),
    ).toBe(true);
  });
});