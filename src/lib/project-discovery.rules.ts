export type ReadmeProjectBrief = {
  summary: string;
  evidence: string[];
};

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’+-][\p{L}\p{N}]+)*/gu;
const MIN_DESCRIPTION_WORDS = 4;
const MIN_README_PROSE_WORDS = 60;

export function isMeaningfulProjectDescription(description: string | null): boolean {
  if (!description) return false;

  const normalized = description.trim();
  const words = normalized.match(WORD_PATTERN) ?? [];
  if (normalized.length < 24 || words.length < MIN_DESCRIPTION_WORDS) return false;

  return !/^(?:a\s+)?(?:test|demo|practice|learning|todo|wip|no description|my first project)\b/i.test(
    normalized,
  );
}

export function isSubstantiveReadme(readme: string): boolean {
  const hasSectionHeading = /^#{2,3}\s+\S.+$/m.test(readme);
  return hasSectionHeading && getReadmeProseWordCount(readme) >= MIN_README_PROSE_WORDS;
}

export function isReadmeQualifiedProject(description: string | null, readme: string): boolean {
  return isMeaningfulProjectDescription(description) && isSubstantiveReadme(readme);
}

export function getReadmeProseWordCount(readme: string): number {
  const prose = readme
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/^\s*#{1,6}\s*/gm, " ")
    .replace(/^\s*[-*+>]\s*/gm, " ")
    .replace(/https?:\/\/\S+/g, " ");

  return prose.match(WORD_PATTERN)?.length ?? 0;
}

function normalizeSourceText(value: string): string {
  return value.toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

export function isGroundedReadmeBrief(brief: ReadmeProjectBrief, readme: string): boolean {
  const summary = brief.summary.trim();
  if (summary.length < 35 || summary.length > 280 || brief.evidence.length < 2) return false;

  const normalizedReadme = normalizeSourceText(readme);
  return brief.evidence.every((excerpt) => {
    const normalizedExcerpt = normalizeSourceText(excerpt);
    return normalizedExcerpt.length >= 18 && normalizedReadme.includes(normalizedExcerpt);
  });
}