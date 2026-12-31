/**
 * The subjects and books that have (or will have) picture lessons and chapter games, class by class, with what
 * the app needs to find a chapter: the Signs Library topic (`class<K>.<subject>.<n>`), the NCERT file code of
 * the book (class letter a..f for Classes 1..6 + `e|h` + code + `1` + chapter, e.g. `fhcu104.pdf`,
 * `chmm104.pdf`), the book's names as the NCERT download and the bundled books title it, and every chapter's
 * title in English and Hindi (Hindi from the Hindi-medium book; English from the English-medium book where it
 * has one, otherwise a faithful translation).
 *
 * Class 6 is `SUBJECTS_INFO` below; Classes 1 to 5 are `PRIMARY_BOOKS` (lessons/primaryBooks.ts). The lookups at
 * the end of this file take a class (`topicIdOf(3, 'maths', 4)`); their older forms without one mean Class 6.
 * Pure data and pure functions: no React.
 */
import { PRIMARY_BOOKS } from '@/lineart/lessons/primaryBooks';
import type { Bi } from '@/lineart/scene';

/**
 * Every subject the app knows, in the order lists show them. `evs` (The World Around Us) is a Class 3 to 5
 * subject; Classes 1 and 2 have only maths, english and hindi.
 */
export const ALL_SUBJECT_IDS = ['maths', 'evs', 'science', 'social', 'hindi', 'english', 'arts', 'physical', 'vocational'] as const;
export type Subject = (typeof ALL_SUBJECT_IDS)[number];

/** The Class 6 subjects, in the usual order (every one has a Class 6 book). */
export const SUBJECT_IDS = ['maths', 'science', 'social', 'hindi', 'english', 'arts', 'physical', 'vocational'] as const;
export type Class6Subject = (typeof SUBJECT_IDS)[number];

/** One NCERT book of a class: what the app needs to find a chapter and title it. */
export interface ClassBook {
  /** The NCERT book (Hindi-medium name in `hi`). */
  book: Bi;
  /** The two-letter NCERT book code: `gp` in fhgp106.pdf, `mm` in chmm104.pdf. */
  code: string;
  /** Book names the NCERT download writes into titles ("Jigyasa – Chapter 4", "Maths Mela – Chapter 4"). */
  downloadNames: readonly string[];
  /** Chapter titles in book order (index 0 is chapter 1). Chapter N is the book's file number N. */
  chapters: readonly Bi[];
}

export interface SubjectInfo extends ClassBook {
  id: Subject;
  /** The subject as the Signs Library names it. */
  name: Bi;
  /** How the bundled books title it ("Science – Chapter 4"), see features/books/bundledBooks.ts. */
  bundledLabel: string;
}

/** Class 6: every subject's book. */
export const SUBJECTS_INFO: Readonly<Record<Class6Subject, SubjectInfo>> = {
  maths: {
    id: 'maths',
    name: { en: 'Mathematics', hi: 'गणित' },
    book: { en: 'Ganita Prakash', hi: 'गणित प्रकाश' },
    code: 'gp',
    bundledLabel: 'Maths',
    downloadNames: ['Ganita Prakash'],
    chapters: [
      { en: 'Patterns in Mathematics', hi: 'गणित में पैटर्न' },
      { en: 'Lines and Angles', hi: 'रेखाएँ और कोण' },
      { en: 'Number Play', hi: 'संख्याओं का खेल' },
      { en: 'Data Handling and Presentation', hi: 'आँकड़ों का प्रबंधन और प्रस्तुतीकरण' },
      { en: 'Prime Time', hi: 'अभाज्य समय' },
      { en: 'Perimeter and Area', hi: 'परिमाप और क्षेत्रफल' },
      { en: 'Fractions', hi: 'भिन्न' },
      { en: 'Playing with Constructions', hi: 'रचनाओं के साथ खेलना' },
      { en: 'Symmetry', hi: 'सममिति' },
      { en: 'The Other Side of Zero', hi: 'शून्य के दूसरी ओर: पूर्णांक' },
    ],
  },
  science: {
    id: 'science',
    name: { en: 'Science', hi: 'विज्ञान' },
    book: { en: 'Curiosity', hi: 'जिज्ञासा' },
    code: 'cu',
    bundledLabel: 'Science',
    downloadNames: ['Jigyasa', 'Curiosity'],
    chapters: [
      { en: 'The Wonderful World of Science', hi: 'विज्ञान का अनूठा संसार' },
      { en: 'Diversity in the Living World', hi: 'सजीव जगत में विविधता' },
      { en: 'Mindful Eating: A Path to a Healthy Body', hi: 'उचित आहार — स्वस्थ शरीर का आधार' },
      { en: 'Exploring Magnets', hi: 'चुंबकों को जानें' },
      { en: 'Measurement of Length and Motion', hi: 'लंबाई एवं गति का मापन' },
      { en: 'Materials Around Us', hi: 'हमारे आस-पास की सामग्री' },
      { en: 'Temperature and its Measurement', hi: 'ताप एवं उसका मापन' },
      { en: 'A Journey through States of Water', hi: 'जल की विविध अवस्थाओं की यात्रा' },
      { en: 'Methods of Separation in Everyday Life', hi: 'दैनिक जीवन में पृथक्करण विधियाँ' },
      { en: 'Living Creatures: Exploring their Characteristics', hi: 'सजीव — विशेषताओं का अन्वेषण' },
      { en: "Nature's Treasures", hi: 'प्रकृति की अमूल्य संपदा' },
      { en: 'Beyond Earth', hi: 'पृथ्वी से परे' },
    ],
  },
  social: {
    id: 'social',
    name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    book: { en: 'Exploring Society: India and Beyond', hi: 'समाज का अध्ययन: भारत और उसके आगे' },
    code: 'es',
    bundledLabel: 'Social Science',
    downloadNames: ['Samaj Ka Adhyayan', 'Exploring Society India and Beyond'],
    chapters: [
      { en: 'Locating Places on the Earth', hi: 'पृथ्वी पर स्थानों की स्थिति' },
      { en: 'Oceans and Continents', hi: 'महासागर एवं महाद्वीप' },
      { en: 'Landforms and Life', hi: 'स्थलरूप एवं जीवन' },
      { en: 'Timeline and Sources of History', hi: 'इतिहास की समय-रेखा एवं उसके स्रोत' },
      { en: 'India, That Is Bharat', hi: 'भारत, अर्थात इंडिया' },
      { en: 'The Beginnings of Indian Civilisation', hi: 'भारतीय सभ्यता का प्रारंभ' },
      { en: "India's Cultural Roots", hi: 'भारत की सांस्कृतिक जड़ें' },
      { en: "Unity in Diversity, or 'Many in the One'", hi: "विविधता में एकता या 'एक में अनेक'" },
      { en: 'Family and Community', hi: 'परिवार और समुदाय' },
      { en: 'Grassroots Democracy – Part 1: Governance', hi: 'आधारभूत लोकतंत्र — भाग 1: शासन' },
      { en: 'Grassroots Democracy – Part 2: Local Government in Rural Areas', hi: 'आधारभूत लोकतंत्र — भाग 2: ग्रामीण क्षेत्रों में स्थानीय सरकार' },
      { en: 'Grassroots Democracy – Part 3: Local Government in Urban Areas', hi: 'आधारभूत लोकतंत्र — भाग 3: नगरीय क्षेत्रों में स्थानीय सरकार' },
      { en: 'The Value of Work', hi: 'कार्य का महत्व' },
      { en: 'Economic Activities Around Us', hi: 'हमारे आस-पास की आर्थिक गतिविधियाँ' },
    ],
  },
  hindi: {
    id: 'hindi',
    name: { en: 'Hindi', hi: 'हिन्दी' },
    book: { en: 'Malhar', hi: 'मल्हार' },
    code: 'ml',
    bundledLabel: 'Hindi',
    downloadNames: ['Malhar'],
    chapters: [
      { en: 'Motherland', hi: 'मातृभूमि' },
      { en: 'The Goal', hi: 'गोल' },
      { en: 'The First Drop', hi: 'पहली बूँद' },
      { en: 'Victory in Defeat', hi: 'हार की जीत' },
      { en: "Rahim's Couplets", hi: 'रहीम के दोहे' },
      { en: 'My Mother', hi: 'मेरी माँ' },
      { en: 'Keep the Lamps Burning', hi: 'जलाते चलो' },
      { en: 'Sattriya and Bihu Dances', hi: 'सत्रिया और बिहू नृत्य' },
      { en: 'Mother, I Did Not Eat the Butter', hi: 'मैया मैं नहिं माखन खायो' },
      { en: 'The Test', hi: 'परीक्षा' },
      { en: 'The Bravery of Chetak', hi: 'चेतक की वीरता' },
      { en: 'A Little India in the Indian Ocean', hi: 'हिंद महासागर में छोटा-सा हिंदुस्तान' },
      { en: "The Tree's Story", hi: 'पेड़ की बात' },
    ],
  },
  english: {
    id: 'english',
    name: { en: 'English', hi: 'अंग्रेज़ी' },
    book: { en: 'Poorvi', hi: 'पूर्वी' },
    code: 'pr',
    bundledLabel: 'English',
    downloadNames: ['Poorvi'],
    chapters: [
      { en: 'Fables and Folk Tales', hi: 'दंतकथाएँ और लोककथाएँ' },
      { en: 'Friendship', hi: 'मित्रता' },
      { en: 'Nurturing Nature', hi: 'प्रकृति का पोषण' },
      { en: 'Sports and Wellness', hi: 'खेल और स्वास्थ्य' },
      { en: 'Culture and Tradition', hi: 'संस्कृति और परंपरा' },
    ],
  },
  arts: {
    id: 'arts',
    name: { en: 'Arts', hi: 'कला' },
    book: { en: 'Kriti', hi: 'कृति' },
    code: 'kr',
    bundledLabel: 'Arts',
    downloadNames: ['Kriti I', 'Kriti'],
    chapters: [
      { en: 'Drawing Objects', hi: 'वस्तु-चित्रण' },
      { en: 'Transforming a Sketch', hi: 'प्रारूपी चित्र में बदलाव' },
      { en: 'Drawing People', hi: 'व्यक्ति-चित्रण' },
      { en: 'Paper Crafts', hi: 'कागज के शिल्प' },
      { en: 'From Seals to Printing', hi: 'मुहर से छपाई तक' },
      { en: 'Music and Feelings', hi: 'संगीत एवं भाव' },
      { en: 'Musical Instruments', hi: 'वाद्ययंत्र' },
      { en: 'Taal or Taalam and Raag or Raagam', hi: 'ताल या तालम और राग या रागम' },
      { en: 'Diversity in Indian Music', hi: 'भारतीय संगीत में विविधता' },
      { en: 'Song Writing', hi: 'गीत लेखन' },
      { en: 'Music and Society', hi: 'संगीत और समाज' },
      { en: 'My Body Movements', hi: 'मेरा शारीरिक संचलन' },
      { en: 'Breaking Barriers through Dance', hi: 'नृत्य के माध्यम से अवरोधकों को तोड़ना' },
      { en: 'Harmony in Movement', hi: 'संचलन में सामंजस्य' },
      { en: 'Indian Dance', hi: 'भारतीय नृत्य' },
      { en: 'Unveiling Feelings!', hi: 'भावों का अनावरण!' },
      { en: "Let's Design", hi: 'आइए, डिजाइन बनाएँ' },
      { en: "In the 'Company Theatre'", hi: "'कंपनी थिएटर' में" },
      { en: 'Stories of Shadows and Puppets', hi: 'छाया और कठपुतलियों की कहानियाँ' },
      { en: 'The Grand Finale', hi: 'भव्य समापन' },
      { en: 'Bringing the Art Forms Together', hi: 'कला रूपों का एकीकरण' },
      { en: 'Assessment', hi: 'मूल्यांकन' },
    ],
  },
  physical: {
    id: 'physical',
    name: { en: 'Physical Education', hi: 'शारीरिक शिक्षा' },
    book: { en: 'Khel Yatra', hi: 'खेल यात्रा' },
    code: 'ky',
    bundledLabel: 'Physical Education',
    downloadNames: ['Khel Yatra'],
    chapters: [
      { en: 'Importance of Physical Education and Wellness', hi: 'शारीरिक शिक्षा और आरोग्य का महत्व' },
      { en: 'Motor Skills', hi: 'गामक दक्षता' },
      { en: 'Basic Skills of Kho-Kho', hi: 'खो-खो के आधारभूत कौशल' },
      { en: 'Basic Skills of Handball', hi: 'हैंडबॉल के आधारभूत कौशल' },
      { en: 'Yoga for Wellbeing', hi: 'समग्र स्वास्थ्य के लिए योग' },
    ],
  },
  vocational: {
    id: 'vocational',
    name: { en: 'Vocational Education', hi: 'व्यावसायिक शिक्षा' },
    book: { en: 'Kaushal Bodh', hi: 'कौशल बोध' },
    code: 'kb',
    bundledLabel: 'Vocational',
    downloadNames: ['Kaushal Bodh'],
    chapters: [
      { en: 'School Kitchen Garden', hi: 'विद्यालयी रसोई उद्यान' },
      { en: 'Biodiversity Register', hi: 'जैव विविधता विवरणिका' },
      { en: 'Maker Skills', hi: 'निर्माता कौशल' },
      { en: 'Animation and Games', hi: 'एनिमेशन और खेल' },
      { en: 'School Museum', hi: 'विद्यालयी संग्रहालय' },
      { en: 'Cooking without Fire', hi: 'आग के बिना खाना बनाना' },
    ],
  },
};

/** Any subject the app knows (`evs` included). */
export const isSubject = (value: unknown): value is Subject => typeof value === 'string' && (ALL_SUBJECT_IDS as readonly string[]).includes(value);

const isClass6Subject = (subject: Subject): subject is Class6Subject => (SUBJECT_IDS as readonly string[]).includes(subject);

/** What every subject is called (the Signs Library's names), for any class. */
export const SUBJECT_NAMES = {
  maths: SUBJECTS_INFO.maths.name,
  evs: { en: 'The World Around Us', hi: 'हमारे आसपास की दुनिया' },
  science: SUBJECTS_INFO.science.name,
  social: SUBJECTS_INFO.social.name,
  hindi: SUBJECTS_INFO.hindi.name,
  english: SUBJECTS_INFO.english.name,
  arts: SUBJECTS_INFO.arts.name,
  physical: SUBJECTS_INFO.physical.name,
  vocational: SUBJECTS_INFO.vocational.name,
} as const satisfies Record<Subject, Bi>;

export const subjectName = (subject: Subject): Bi => SUBJECT_NAMES[subject];

/** The classes whose books the app knows chapter by chapter, in order. */
export const CURRICULUM_CLASSES: readonly number[] = [1, 2, 3, 4, 5, 6];

/** A class's book for a subject; undefined when the class has no such book (Class 1 EVS, Class 6 EVS). */
export function bookOf(klass: number, subject: Subject): ClassBook | undefined {
  if (klass === 6) {
    return isClass6Subject(subject) ? SUBJECTS_INFO[subject] : undefined;
  }
  return PRIMARY_BOOKS[klass]?.[subject];
}

/** The subjects of a class that have a book, in the usual order (Class 6: `SUBJECT_IDS`). */
export const subjectsOfClass = (klass: number): Subject[] => ALL_SUBJECT_IDS.filter(s => bookOf(klass, s) !== undefined);

/** How many chapters a subject's book has: `chapterCount(3, 'maths')`; `chapterCount('maths')` is Class 6. */
export function chapterCount(subject: Subject): number;
export function chapterCount(klass: number, subject: Subject): number;
export function chapterCount(a: Subject | number, b?: Subject): number {
  const klass = typeof a === 'number' ? a : 6;
  const subject = typeof a === 'number' ? b : a;
  return subject ? (bookOf(klass, subject)?.chapters.length ?? 0) : 0;
}

/**
 * A chapter's title, or "Chapter N" when the class has no such chapter: `chapterTitle(3, 'maths', 4)`;
 * `chapterTitle('maths', 4)` is Class 6.
 */
export function chapterTitle(subject: Subject, n: number): Bi;
export function chapterTitle(klass: number, subject: Subject, n: number): Bi;
export function chapterTitle(a: Subject | number, b: Subject | number, c?: number): Bi {
  const [klass, subject, n] = typeof a === 'number' ? [a, b as Subject, c ?? 0] : [6, a, b as number];
  return bookOf(klass, subject)?.chapters[n - 1] ?? { en: `Chapter ${n}`, hi: `अध्याय ${n}` };
}

/**
 * The subject's key in Signs Library topic ids where it differs from the app's id. The library files The World
 * Around Us under `world` (`class3.world.4`); every other subject uses its own id.
 */
const TOPIC_KEYS: Readonly<Partial<Record<Subject, string>>> = { evs: 'world' };

export const topicKeyOf = (subject: Subject): string => TOPIC_KEYS[subject] ?? subject;

const subjectOfTopicKey = (key: string): Subject | undefined =>
  isSubject(key) && TOPIC_KEYS[key] === undefined ? key : ALL_SUBJECT_IDS.find(s => TOPIC_KEYS[s] === key);

/** The Signs Library topic of a chapter: `topicIdOf(3, 'maths', 4)` is `class3.maths.4`; `topicIdOf('science', 4)` is Class 6. */
export function topicIdOf(subject: Subject, n: number): string;
export function topicIdOf(klass: number, subject: Subject, n: number): string;
export function topicIdOf(a: Subject | number, b: Subject | number, c?: number): string {
  const [klass, subject, n] = typeof a === 'number' ? [a, b as Subject, c ?? 0] : [6, a, b as number];
  return `class${klass}.${topicKeyOf(subject)}.${n}`;
}

/** Reads `class6.science.4` (or `class3.world.4`, EVS) back into class, subject and chapter; undefined for anything else. */
export function parseTopicId(topicId: string): { klass: number; subject: Subject; chapter: number } | undefined {
  const m = /^class(\d{1,2})\.([a-z]+)\.(\d{1,2})$/.exec(topicId);
  const subject = m ? subjectOfTopicKey(m[2] ?? '') : undefined;
  if (!m || !subject) {
    return undefined;
  }
  return { klass: Number(m[1]), subject, chapter: Number(m[3]) };
}

/** The subject whose NCERT book code is `code` in a class (`cu` -> science in Class 6, `mm` -> maths in Class 3). */
export function subjectForCode(code: string, klass = 6): Subject | undefined {
  const lower = code.toLowerCase();
  return subjectsOfClass(klass).find(s => bookOf(klass, s)?.code === lower);
}

/**
 * The id prefix of a chapter's games and picture lessons, unique across the app (saved stars and lesson progress
 * are keyed by these ids). Class 6 keeps its original `<subject>-ch<N>-` (`science-ch4-`); Classes 1 to 5 add the
 * class: `c<K>-<subject>-ch<N>-` (`c3-maths-ch4-`). Class 6 Maths lessons are older still (`ch<N>-`); see
 * `__tests__/lineart/_support/chapterChecks.ts`.
 */
export const chapterIdPrefix = (klass: number, subject: Subject, n: number): string =>
  klass === 6 ? `${subject}-ch${n}-` : `c${klass}-${subject}-ch${n}-`;
