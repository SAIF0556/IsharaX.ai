/**
 * Curated Hindi → English meanings that override the library's imported ones (lib_hi_en, from
 * Wiktionary), used when a Hindi word on a book page has no sign of its own in the
 * library (Hindi fallback chain, step 3): the English word's sign is shown instead, and labelled
 * as such. Keys are dictionary forms (NFC), so inflected words reach them through the Hindi
 * lemmatiser first.
 *
 * Only words with ONE clear English meaning belong here: a wrong-sense sign teaches the wrong
 * thing. This seed is small and conservative. It must be reviewed and extended with the
 * Deaf Content Review Board and educators before release (the content pipeline will own it later).
 */
const ENTRIES: Record<string, string> = {
  पानी: 'water',
  पेड़: 'tree',
  पौधा: 'plant',
  फूल: 'flower',
  पत्ती: 'leaf',
  जड़: 'root',
  बीज: 'seed',
  फल: 'fruit',
  सूरज: 'sun',
  चाँद: 'moon',
  तारा: 'star',
  धरती: 'earth',
  हवा: 'air',
  बादल: 'cloud',
  बारिश: 'rain',
  नदी: 'river',
  पहाड़: 'mountain',
  समुद्र: 'sea',
  मछली: 'fish',
  पक्षी: 'bird',
  गाय: 'cow',
  कुत्ता: 'dog',
  बिल्ली: 'cat',
  घोड़ा: 'horse',
  हाथी: 'elephant',
  किताब: 'book',
  स्कूल: 'school',
  शिक्षक: 'teacher',
  विद्यार्थी: 'student',
  घर: 'house',
  माँ: 'mother',
  पिता: 'father',
  भाई: 'brother',
  बहन: 'sister',
  दूध: 'milk',
  आग: 'fire',
  मिट्टी: 'soil',
  पत्थर: 'stone',
  लोहा: 'iron',
  चाँदी: 'silver',
  हड्डी: 'bone',
  दिल: 'heart',
  आँख: 'eye',
  कान: 'ear',
  नाक: 'nose',
  खेलना: 'play',
  दौड़ना: 'run',
  पढ़ना: 'read',
  लिखना: 'write',
};

// Ambiguous spellings (सोना: gold or sleep; खाना: eat or food) are left out on purpose.
const TABLE: ReadonlyMap<string, string> = new Map(
  Object.entries(ENTRIES).map(([hindi, english]) => [hindi.normalize('NFC'), english]),
);

/** The curated meaning of the first of `forms` (own spelling first, then dictionary forms) that has one. */
export function englishFor(forms: readonly string[]): string | null {
  for (const form of forms) {
    const english = TABLE.get(form.normalize('NFC'));
    if (english) {
      return english;
    }
  }
  return null;
}
