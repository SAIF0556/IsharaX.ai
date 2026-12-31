/**
 * The handshape templates shipped in the app.
 *
 * EMPTY ON PURPOSE. There are no recorded ISL fingerspelling samples yet, and a coach that marks
 * a learner wrong against guessed handshapes would teach the wrong signs. Deaf ISL signers must
 * record the templates with the real detector, and Deaf reviewers must approve each letter (with
 * regional variants as extra samples), before any are added to templates/islFingerspelling.json.
 * While the set is empty the Mirror screen never shows the coach.
 */
import { compileTemplateFile, type CompiledTemplate } from '@/features/mirror/handCoach/classifier';
import templateFile from '@/features/mirror/handCoach/templates/islFingerspelling.json';
import { errorField, log } from '@/lib/logger';

let cache: readonly CompiledTemplate[] | null = null;

/** Compiled bundled templates (compiled once). A broken file is logged and treated as empty. */
export function bundledTemplates(): readonly CompiledTemplate[] {
  if (cache === null) {
    try {
      cache = compileTemplateFile(templateFile);
    } catch (error) {
      log.warn('mirror.coach_templates_invalid', { error: errorField(error) });
      cache = [];
    }
  }
  return cache;
}
