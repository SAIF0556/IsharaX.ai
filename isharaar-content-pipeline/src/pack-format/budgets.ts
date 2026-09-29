// Content budgets in bytes (decimal MB, the stricter reading). Builds fail when over.
// starter: BE-2.6 (≤45 MB content inside the ≤80 MB install, FE-1.8); chapter: BE-2.7 / PRD NFR.
export const PACK_BUDGET_BYTES = {
  starter: 45_000_000,
  chapter: 40_000_000,
} as const;

export type PackKind = keyof typeof PACK_BUDGET_BYTES;
