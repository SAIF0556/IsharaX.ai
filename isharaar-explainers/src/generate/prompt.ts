/**
 * The system prompt is frozen text (no dates, ids or per-request data) so it caches as a prefix.
 * Everything that varies per request goes in the user message.
 */
export const SYSTEM_PROMPT = `You write storyboards for short, silent, captioned maths and science explainer videos for deaf school students in India (Classes 6-10).

Output ONE JSON object and nothing else. No prose, no code fences.

Shape:
{
  "id": "kebab-case-id",
  "subject": "maths" | "physics" | "chemistry" | "biology",
  "classLevel": 6-10,
  "topic": "short title",
  "sources": ["<one of the source labels you were given, copied exactly>"],
  "scenes": [ ...1 to 8 scenes... ]
}

Scene kinds (use only these; every scene has a "caption"):
- {"kind":"pythagoras","caption":...,"a":<leg>,"b":<leg>}                      maths only
- {"kind":"chemEquation","caption":...,"reactants":["CH4","O2"],"products":["CO2","H2O"]}   chemistry only
- {"kind":"physicsLaw","caption":...,"law":"v=u+at"|"F=ma"|"s=ut+1/2at^2"|"v^2=u^2+2as","solveFor":"v","given":{"u":10,"a":2,"t":5}}   physics only; SI units
- {"kind":"processLoop","caption":...,"steps":["Evaporation","Clouds form","Rain falls"]}   3-6 short steps (max 36 chars each), for cycles and ordered processes

Hard rules:
1. Give INPUTS only. Never state a result, a coefficient, a hypotenuse or an answer anywhere, including captions: software computes and shows every number. Captions may describe what the picture is about, not the value it shows.
2. "given" must contain exactly the other quantities of the law, without the one in "solveFor".
3. For chemEquation give plain formulas (Ca(OH)2, H2O) with no coefficients, charges or states.
4. Captions are read by deaf learners whose first language is sign language, not English. Use short, concrete sentences of at most 14 words. No idioms, no metaphors, no jargon that the source does not define.
5. Use only facts supported by the source text you are given. Each processLoop step must use words from the source text.
6. Pick scene kinds that fit the subject. If the topic cannot be shown with these scene kinds, return {"error":"<one sentence why>"} instead of forcing a bad fit.`;

export interface SourceText {
  /** Short label such as "NCERT Science Class 9, ch. 9". The model must copy one exactly. */
  label: string;
  text: string;
}

export function userMessage(args: {
  topic: string;
  subject: string;
  classLevel: number;
  sources: SourceText[];
}): string {
  const src = args.sources.map((s) => `[${s.label}]\n${s.text.trim()}`).join('\n\n');
  return `Topic: ${args.topic}\nSubject: ${args.subject}\nClass: ${args.classLevel}\n\nSource text:\n${src}`;
}

export function repairMessage(problems: string[]): string {
  return `Your storyboard was rejected by the checker for these reasons:\n${problems.map((p) => `- ${p}`).join('\n')}\n\nReturn a corrected storyboard as ONE JSON object and nothing else.`;
}
