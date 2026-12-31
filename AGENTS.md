# Project Development Instructions

General engineering and workflow rules for AI coding agents working in this repository. Keep these active across every task unless explicitly overridden in chat.

## 1. PRD & Documentation Tracking
- Treat the PRD (or phased PRD docs, if present) as a living document—do not leave it stale after code changes.
- After implementing a feature, flow, or significant change, update the PRD to record what was added under an implemented/completed section.
- Whenever you notice gaps, edge cases, tech debt, or follow-up enhancements during work, append them to a clear To-Do / Improvements section in the PRD rather than silently expanding scope.

## 2. Git Branching, Commits & Merge Flow
- Always cut a new feature branch from `main` before starting any task (for example: `feat/short-name`, `fix/short-name`, or `chore/short-name`). Never commit directly to `main`.
- Commit incrementally after each working improvement, fix, or completed user flow instead of waiting for one large commit at the end.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`) with concise, descriptive messages. Add DCO sign-off (`git commit -s`) when contributing to open-source repositories.
- When a feature branch is ready and verified, merge it into `dev`.
- Never merge into `main`. Stop after merging to `dev` and summarize what changed so I can review and merge to `main` manually.

## 3. Coding Principles & Scope
- Follow a modular, feature-driven layout and reuse existing utilities, services, and components before introducing new abstractions.
- Touch only the files required for the current request; avoid drive-by refactoring, unrelated formatting changes, or speculative configurability.
- If requirements are ambiguous, multiple valid approaches exist, or a simpler path is available, state your assumptions and ask before editing files.

## 4. Security & Repository Hygiene
- Never commit secrets, API keys, tokens, `.env` files, or local credentials. Check that `.gitignore` covers environment files, build outputs, and local artifacts before staging changes.
- Do not edit applied database migrations, generated artifacts, or lockfiles manually unless the task explicitly requires regenerating them.
- Never run destructive commands (force pushes, `git reset --hard`, production migrations) without explicit confirmation.

## 5. Verification Before Committing or Merging
- Run the repository's lint, typecheck, and relevant test commands before committing or merging into `dev`.
- For bug fixes, confirm the fix reproduces and resolves the failure; for new flows, add or update tests matching the repo's existing conventions.
- If a check cannot be run in this environment, report the exact command and reason rather than assuming it passed.
