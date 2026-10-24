/**
 * Common irregular English forms seen in Class 6 text. Looked up only after an exact
 * lemma_map miss, and only to produce a candidate that is itself looked up; a wrong entry can
 * miss but can never invent a sign. (`compromise` remains the planned broader fallback,
 * loaded lazily; see DEPENDENCIES.md.)
 */
export const IRREGULAR_EN: Readonly<Record<string, string>> = {
  went: 'go', gone: 'go', goes: 'go', saw: 'see', seen: 'see', ate: 'eat', eaten: 'eat', ran: 'run',
  came: 'come', took: 'take', taken: 'take', gave: 'give', given: 'give', made: 'make', knew: 'know',
  known: 'know', wrote: 'write', written: 'write', drew: 'draw', drawn: 'draw', grew: 'grow', grown: 'grow',
  flew: 'fly', flown: 'fly', swam: 'swim', sang: 'sing', sung: 'sing', spoke: 'speak', spoken: 'speak',
  broke: 'break', broken: 'break', chose: 'choose', chosen: 'choose', fell: 'fall', fallen: 'fall',
  found: 'find', bought: 'buy', brought: 'bring', caught: 'catch', taught: 'teach', thought: 'think',
  sold: 'sell', told: 'tell', said: 'say', paid: 'pay', met: 'meet', held: 'hold', kept: 'keep',
  left: 'leave', felt: 'feel', slept: 'sleep', stood: 'stand', understood: 'understand', built: 'build',
  sent: 'send', spent: 'spend', lost: 'lose', won: 'win', began: 'begin', begun: 'begin', drank: 'drink',
  drunk: 'drink', rode: 'ride', ridden: 'ride', rose: 'rise', risen: 'rise', threw: 'throw', thrown: 'throw',
  wore: 'wear', worn: 'wear', woke: 'wake', woken: 'wake', did: 'do', done: 'do', does: 'do', had: 'have',
  has: 'have', was: 'be', were: 'be', been: 'be', is: 'be', are: 'be', am: 'be',
  children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', geese: 'goose',
  leaves: 'leaf', lives: 'life', knives: 'knife', wolves: 'wolf', people: 'person', better: 'good', best: 'good',
};
