/**
 * Build-time authoring agents (FRD AGENT-04). Each writes DRAFTS under `.local/authoring/` for people to
 * review; none of them changes library.db, a pack or the app. Promotion is a reviewed, manual step:
 *
 *   topics:enrich-hi-en     Hindi textbook words with no sign yet → `english<TAB>hindi` candidates
 *                           (reviewed lines go to data/hi-en-generated/, then `lemma:hi-en` imports them)
 *   curriculum:draft-games  chapter text → bilingual chapter-game drafts checked against the app's rules
 *                           (reviewed files go to isharaar-mobile/src/chapterGames/)
 *   explainers:draft        chapter text → explainer topics → storyboards via isharaar-explainers' generator
 *
 * Every command takes --backend claude|gemini and --model (see ./llm.ts).
 */
import type { Command } from '../cli/commands.ts';
import { EXPLAINER_COMMANDS } from './explainers/commands.ts';
import { GAMES_COMMANDS } from './games/commands.ts';
import { HI_EN_COMMANDS } from './hiEn/commands.ts';

export const AUTHORING_COMMANDS: Record<string, Command> = {
  ...HI_EN_COMMANDS,
  ...GAMES_COMMANDS,
  ...EXPLAINER_COMMANDS,
};
