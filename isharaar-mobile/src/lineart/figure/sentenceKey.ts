/** Lower case, single spaces, no end punctuation: the key a sentence is looked up by. */
export const sentenceKey = (text: string): string =>
  text.toLowerCase().replace(/[.!?"'’”“]+/g, ' ').replace(/\s+/g, ' ').trim();
