// Function words excluded from the "content token" hit rate. Server-side reporting only; the
// Sentence Mode stop list (FE-3.5) ships inside packs and is curated separately.
export const ENGLISH_STOPWORDS: ReadonlySet<string> = new Set(
  (
    'a an the is am are was were be been being of in on at to and or but for with by from as it its this that ' +
    'these those has have had do does did not no nor so if then than there their theirs they them he she him her ' +
    'hers his we us our ours you your yours i me my mine what which who whom whose when where why how all any ' +
    'some can could will would shall should may might must also very just into about up down out over under ' +
    'again more most such only own same other each both few many much too here off once while until because ' +
    "let's it's don't isn't aren't wasn't weren't can't won't"
  ).split(/\s+/),
);
