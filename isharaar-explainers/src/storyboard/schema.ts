/**
 * The only thing an LLM is allowed to produce: a declarative storyboard.
 *
 * Scenes carry INPUTS (side lengths, formulas, given values), never results. Every number shown
 * on screen is computed by code in src/verify (and captions are checked there so ungrounded digits
 * matching results cannot slip into on-screen text). There is no free-form code and no free-form
 * drawing: each scene kind maps to a vetted render template.
 */
import { z } from 'zod';

export const SUBJECTS = ['maths', 'physics', 'chemistry', 'biology'] as const;

/** A short on-screen caption. Silent video: the caption is the language channel. */
const caption = z
  .string()
  .trim()
  .min(1)
  .max(160)
  .regex(/^[^\r\n]*$/, 'caption must be a single line')
  .refine((s) => !s.includes('-->'), 'caption must not contain -->');

const pythagoras = z.object({
  kind: z.literal('pythagoras'),
  caption,
  /** Legs of the right triangle, in any consistent unit. The hypotenuse is computed. */
  a: z.number().positive().max(100),
  b: z.number().positive().max(100),
});

const chemEquation = z.object({
  kind: z.literal('chemEquation'),
  caption,
  /** Formulas only. Coefficients are computed by the balancer, never taken from the model. */
  reactants: z.array(z.string().trim().min(1).max(30)).min(1).max(4),
  products: z.array(z.string().trim().min(1).max(30)).min(1).max(4),
});

const physicsLaw = z.object({
  kind: z.literal('physicsLaw'),
  caption,
  law: z.enum(['v=u+at', 'F=ma', 's=ut+1/2at^2', 'v^2=u^2+2as']),
  solveFor: z.string().trim().min(1).max(2),
  /** Known quantities in SI units, keyed by symbol. The unknown is computed. */
  given: z.record(z.string().min(1).max(2), z.number().finite()),
});

const processLoop = z.object({
  kind: z.literal('processLoop'),
  caption,
  /** Ordered steps of a cycle or process (e.g. water cycle). Labels only, no claims to verify. */
  steps: z.array(z.string().trim().min(1).max(36)).min(3).max(6),
});

export const sceneSchema = z.discriminatedUnion('kind', [pythagoras, chemEquation, physicsLaw, processLoop]);

export const storyboardSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{2,60}$/),
  subject: z.enum(SUBJECTS),
  classLevel: z.number().int().min(6).max(10),
  topic: z.string().trim().min(3).max(80),
  /** Where the content comes from (e.g. "NCERT Science Class 9, ch. 9"). Required for grounding. */
  sources: z.array(z.string().trim().min(3).max(120)).min(1).max(5),
  scenes: z.array(sceneSchema).min(1).max(8),
});

export type Scene = z.infer<typeof sceneSchema>;
export type Storyboard = z.infer<typeof storyboardSchema>;
