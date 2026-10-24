/**
 * Why a generated explainer cannot ship yet. Mirrors the content pipeline's rule (PRD section 9):
 * nothing reaches children without Deaf Content Review Board approval. Until a board exists the
 * list is never empty, so generated explainers stay in dev builds.
 *
 * Automated verification covers factual correctness of the numbers. It does not cover caption
 * language, reading level for deaf learners, or whether a picture is clear.
 */
export interface Approval {
  reviewerId: string;
  deaf: boolean;
}

export function releaseBlockers(reviewers: Approval[]): string[] {
  const blockers: string[] = [];
  if (reviewers.length < 3)
    blockers.push('needs at least three Deaf Content Review Board approvals (PRD section 9)');
  if (!reviewers.some((r) => r.deaf))
    blockers.push('needs at least one Deaf reviewer for caption language and clarity');
  return blockers;
}
