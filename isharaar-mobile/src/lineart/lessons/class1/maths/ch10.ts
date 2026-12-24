/**
 * Picture lessons for Class 1 Maths, chapter 10: How do I Spend my Day? (Time) (मेरी दिनचर्या (समय)).
 * Book: Joyful Mathematics, aejm110.pdf / ahjm110.pdf.
 *
 * Pihu's day from morning to night, reading the time of day from the sky, which job takes longer, and the four
 * seasons with their things. Our own sentences and drawings.
 */
import { bi, pickWord } from '@/lineart/gen/class1/maths/kit';
import {
  ACTIVITY_TIME,
  activityPicture,
  JOB_WORDS,
  longerPicture,
  SEASON_WORDS,
  seasonPicture,
  skyPicture,
  TIME_WORDS,
  type Activity,
  type TimeOfDay,
} from '@/lineart/gen/class1/maths/pictures10';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Pihu's day in the book's order, and our own minutes for the "takes longer" pairs (only their order matters). */
export const CH10 = {
  age: 6,
  day: ['wake', 'water', 'yoga', 'bath', 'breakfast', 'school', 'lunch', 'rest', 'play', 'study', 'dinner', 'sleep'] as Activity[],
  minutes: { cook: 40, eat: 15, washHands: 1, fillTank: 30 },
};

const times = (keep: TimeOfDay[]): ReturnType<typeof bi>[] => keep.map(t => TIME_WORDS[t]);

const morning: Lesson = {
  id: 'c1-maths-ch10-morning',
  section: 'day',
  title: bi("Pihu's morning", 'पीहू की सुबह'),
  steps: [
    step(
      'sunrise',
      bi(`Pihu is ${CH10.age}. The sun is rising. It is morning.`, `पीहू ${CH10.age} साल की है। सूरज उग रहा है। सुबह हो गई।`),
      d => skyPicture(d, 'morning', { label: true }),
      ['morning', 'sunrise', 'sun'],
    ),
    step(
      'wake',
      bi('Pihu gets up and drinks a glass of warm water.', 'पीहू उठती है और एक गिलास गुनगुना पानी पीती है।'),
      d => activityPicture(d, 'water', { label: true }),
      ['morning', 'water'],
    ),
    step(
      'yoga',
      bi('She does yoga. Then she brushes her teeth and takes a bath.', 'वह योग करती है। फिर ब्रश करती है और नहाती है।'),
      d => activityPicture(d, 'yoga', { label: true }),
      ['yoga', 'exercise', 'bath'],
      pickWord(bi('When does Pihu do yoga?', 'पीहू योग कब करती है?'), times(['morning', 'night']), TIME_WORDS.morning, bi('Her day starts with yoga in the morning.', 'उसका दिन सुबह योग से शुरू होता है।')),
    ),
    step(
      'school',
      bi('She eats breakfast and goes to school.', 'वह नाश्ता करती है और स्कूल जाती है।'),
      d => activityPicture(d, 'school', { label: true }),
      ['breakfast', 'school'],
      pickWord(
        bi('What does Pihu do before school?', 'स्कूल से पहले पीहू क्या करती है?'),
        [bi('Eats breakfast', 'नाश्ता करती है'), bi('Eats dinner', 'रात का खाना खाती है')],
        bi('Eats breakfast', 'नाश्ता करती है'),
        bi('Breakfast is the morning meal.', 'नाश्ता सुबह का खाना है।'),
      ),
    ),
  ],
};

const afternoon: Lesson = {
  id: 'c1-maths-ch10-afternoon',
  section: 'day',
  title: bi('Afternoon and evening', 'दोपहर और शाम'),
  steps: [
    step(
      'noon',
      bi('The sun is high in the sky. It is afternoon. Pihu washes her hands and eats lunch.', 'सूरज आकाश में ऊपर है। दोपहर है। पीहू हाथ धोकर दोपहर का खाना खाती है।'),
      d => skyPicture(d, 'afternoon', { label: true }),
      ['afternoon', 'lunch', 'sun'],
      pickWord(bi('Where is the sun in the afternoon?', 'दोपहर में सूरज कहाँ होता है?'), [bi('High up', 'ऊपर'), bi('Low down', 'नीचे')], bi('High up', 'ऊपर'), bi('At lunch time the sun is high.', 'दोपहर के खाने के समय सूरज ऊपर होता है।')),
    ),
    step(
      'rest',
      bi('She comes home from school and rests for a while.', 'वह स्कूल से घर आती है और कुछ देर आराम करती है।'),
      d => activityPicture(d, 'rest', { label: true }),
      ['afternoon', 'house home'],
    ),
    step(
      'evening',
      bi('The sun is setting. It is evening. Pihu plays, then studies.', 'सूरज छिप रहा है। शाम है। पीहू खेलती है, फिर पढ़ती है।'),
      d => activityPicture(d, 'play', { label: true }),
      ['evening', 'sunset', 'play', 'study'],
      pickWord(bi('When does the sun set?', 'सूरज कब छिपता है?'), times(['morning', 'evening']), TIME_WORDS.evening, bi('The sun goes down in the evening.', 'शाम को सूरज नीचे चला जाता है।')),
    ),
  ],
};

const night: Lesson = {
  id: 'c1-maths-ch10-night',
  section: 'day',
  title: bi("Pihu's night", 'पीहू की रात'),
  steps: [
    step(
      'stars',
      bi('The moon and stars are in the sky. It is night.', 'आकाश में चाँद और तारे हैं। रात हो गई।'),
      d => skyPicture(d, 'night', { label: true }),
      ['night', 'moon', 'star'],
    ),
    step(
      'dinner',
      bi('Pihu eats dinner with her family.', 'पीहू परिवार के साथ रात का खाना खाती है।'),
      d => activityPicture(d, 'dinner', { label: true }),
      ['dinner', 'night'],
      pickWord(bi('When does Pihu eat dinner?', 'पीहू रात का खाना कब खाती है?'), times(['afternoon', 'night']), TIME_WORDS.night, bi('Dinner is the night meal.', 'रात का खाना रात में खाते हैं।')),
    ),
    step(
      'sleep',
      bi('She reads a story book and goes to sleep.', 'वह कहानी की किताब पढ़ती है और सो जाती है।'),
      d => activityPicture(d, 'sleep', { label: true }),
      ['read', 'book', 'sleep'],
      pickWord(
        bi('What does Pihu do last?', 'पीहू सबसे आख़िर में क्या करती है?'),
        [bi('Goes to sleep', 'सो जाती है'), bi('Does yoga', 'योग करती है'), bi('Eats lunch', 'दोपहर का खाना')],
        bi('Goes to sleep', 'सो जाती है'),
        bi('Sleep comes at the end of the day.', 'दिन के आख़िर में नींद आती है।'),
      ),
    ),
  ],
};

const sky: Lesson = {
  id: 'c1-maths-ch10-sky',
  section: 'day',
  title: bi('Read the sky', 'आकाश देखकर समय बताओ'),
  steps: (['morning', 'afternoon', 'evening', 'night'] as TimeOfDay[]).map((t, i, all) => {
    const others = all.filter(x => x !== t);
    const options = [t, others[i % 3] ?? 'night'].map(x => TIME_WORDS[x]);
    return step(
      t,
      bi('Look at the sky. What time of day is it?', 'आकाश देखो। दिन का कौन-सा समय है?'),
      d => skyPicture(d, t),
      [t, 'time'],
      pickWord(
        bi('What time of day is it?', 'दिन का कौन-सा समय है?'),
        options.sort((a, b) => a.en.localeCompare(b.en)),
        TIME_WORDS[t],
        {
          morning: bi('The sun is just coming up.', 'सूरज अभी उग रहा है।'),
          afternoon: bi('The sun is high in the sky.', 'सूरज आकाश में ऊपर है।'),
          evening: bi('The sun is going down.', 'सूरज नीचे जा रहा है।'),
          night: bi('We see the moon and stars.', 'चाँद और तारे दिख रहे हैं।'),
        }[t],
      ),
    );
  }),
};

const M = CH10.minutes;
const longer: Lesson = {
  id: 'c1-maths-ch10-longer',
  section: 'longer',
  title: bi('Which takes longer?', 'किसमें ज़्यादा समय लगता है?'),
  steps: [
    step(
      'cook',
      bi('Cooking food or eating it: which takes longer?', 'खाना पकाना या खाना खाना: किसमें ज़्यादा समय लगता है?'),
      d => longerPicture(d, 'cook', 'eat', { bars: { a: M.cook, b: M.eat } }),
      ['cook', 'eat', 'time', 'long'],
      pickWord(bi('Which takes longer?', 'किसमें ज़्यादा समय लगता है?'), [JOB_WORDS.cook, JOB_WORDS.eat], M.cook > M.eat ? JOB_WORDS.cook : JOB_WORDS.eat, bi('Cooking takes longer. The bar under it is longer.', 'पकाने में ज़्यादा समय लगता है। उसकी पट्टी लंबी है।')),
    ),
    step(
      'tank',
      bi('Washing hands or filling a big tank: which takes longer?', 'हाथ धोना या बड़ी टंकी भरना: किसमें ज़्यादा समय लगता है?'),
      d => longerPicture(d, 'washHands', 'fillTank', { bars: { a: M.washHands, b: M.fillTank } }),
      ['wash', 'hands', 'water', 'time'],
      pickWord(
        bi('Which takes longer?', 'किसमें ज़्यादा समय लगता है?'),
        [JOB_WORDS.washHands, JOB_WORDS.fillTank],
        M.fillTank > M.washHands ? JOB_WORDS.fillTank : JOB_WORDS.washHands,
        bi('A tank holds a lot of water, so it fills slowly.', 'टंकी में बहुत पानी आता है, इसलिए देर से भरती है।'),
      ),
    ),
  ],
};

const seasons: Lesson = {
  id: 'c1-maths-ch10-seasons',
  section: 'seasons',
  title: bi('Four seasons', 'चार ऋतुएँ'),
  steps: [
    step(
      'summer',
      bi('Summer is hot. We like ice cream and cold water.', 'गर्मी में बहुत गरमी होती है। आइसक्रीम और ठंडा पानी अच्छा लगता है।'),
      d => seasonPicture(d, 'summer', { label: true }),
      ['summer', 'hot', 'ice cream'],
    ),
    step(
      'monsoon',
      bi('In the monsoon it rains a lot. We carry an umbrella.', 'बरसात में ख़ूब बारिश होती है। हम छाता लेते हैं।'),
      d => seasonPicture(d, 'monsoon', { label: true }),
      ['monsoon', 'rain', 'umbrella'],
      pickWord(bi('When do we need an umbrella most?', 'छाते की सबसे ज़्यादा ज़रूरत कब होती है?'), [SEASON_WORDS.monsoon, SEASON_WORDS.winter], SEASON_WORDS.monsoon, bi('It rains in the monsoon.', 'बरसात में बारिश होती है।')),
    ),
    step(
      'winter',
      bi('Winter is cold. We wear a sweater and a woolly cap.', 'सर्दी में ठंड होती है। हम स्वेटर और ऊनी टोपी पहनते हैं।'),
      d => seasonPicture(d, 'winter', { label: true }),
      ['winter', 'cold', 'sweater'],
      pickWord(bi('When do we wear a sweater?', 'स्वेटर कब पहनते हैं?'), [SEASON_WORDS.summer, SEASON_WORDS.winter], SEASON_WORDS.winter, bi('A sweater keeps us warm in the cold.', 'स्वेटर ठंड में गरम रखता है।')),
    ),
    step(
      'spring',
      bi('In spring, flowers bloom and butterflies fly.', 'वसंत में फूल खिलते हैं और तितलियाँ उड़ती हैं।'),
      d => seasonPicture(d, 'spring', { label: true }),
      ['spring', 'flower', 'butterfly'],
      pickWord(bi('Which season has many flowers?', 'किस ऋतु में बहुत फूल खिलते हैं?'), [SEASON_WORDS.spring, SEASON_WORDS.winter, SEASON_WORDS.monsoon], SEASON_WORDS.spring, bi('Spring is the season of flowers.', 'वसंत फूलों की ऋतु है।')),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 10,
  topicId: 'class1.maths.10',
  title: chapterTitle(1, 'maths', 10),
  sections: [
    { id: 'day', title: bi('My day', 'मेरी दिनचर्या'), ref: '10' },
    { id: 'longer', title: bi('Longer and shorter time', 'ज़्यादा और कम समय'), ref: '10' },
    { id: 'seasons', title: bi('Seasons', 'ऋतुएँ'), ref: '10' },
  ],
  lessons: [morning, afternoon, night, sky, longer, seasons],
};

/** For tests: the time each part of Pihu's day happens. */
export const dayTimes = (): TimeOfDay[] => CH10.day.map(a => ACTIVITY_TIME[a]);
