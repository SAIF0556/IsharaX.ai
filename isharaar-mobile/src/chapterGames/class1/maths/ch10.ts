/**
 * Chapter games for Class 1 Maths, chapter 10: How do I Spend my Day? (Time) (मेरी दिनचर्या (समय)).
 * Book: Joyful Mathematics, aejm110.pdf / ahjm110.pdf.
 *
 * Reading the time of day from the sky, putting Pihu's day in order, day or night, things for each season, and true
 * or false. Answers come from the same tables the pictures use.
 */
import { bi, picture } from '@/chapterGames/build';
import { wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { ACTIVITY_TIME, ACTIVITY_WORDS, activityPicture, SEASON_WORDS, skyPicture, TIME_WORDS, type Activity, type Season, type TimeOfDay } from '@/lineart/gen/class1/maths/pictures10';
import { CH10 } from '@/lineart/lessons/class1/maths/ch10';
import type { Bi } from '@/lineart/scene';

/** Sky and activity pictures to name the time of day (two wrong options each, chosen to be close). */
export const TIME_ROUNDS: readonly { show: TimeOfDay | Activity; options: readonly TimeOfDay[] }[] = [
  { show: 'evening', options: ['morning', 'evening', 'night'] },
  { show: 'afternoon', options: ['afternoon', 'evening', 'morning'] },
  { show: 'night', options: ['evening', 'night', 'afternoon'] },
  { show: 'morning', options: ['morning', 'evening', 'afternoon'] },
  { show: 'breakfast', options: ['morning', 'night', 'evening'] },
  { show: 'dinner', options: ['afternoon', 'morning', 'night'] },
];

/** Parts of Pihu's day to put in order (each round keeps the book's order). */
export const ORDER_ROUNDS: readonly (readonly Activity[])[] = [
  ['wake', 'yoga', 'breakfast', 'school'],
  ['school', 'lunch', 'rest'],
  ['lunch', 'play', 'dinner', 'sleep'],
  ['water', 'bath', 'school'],
  ['breakfast', 'lunch', 'dinner'],
];

const DAY = 0;
const NIGHT = 1;
const thing = (en: string, hi: string, bin: number) => ({ text: bi(en, hi), bin });
/** Things we do or see in the day or at night. */
export const DAY_NIGHT_ROUNDS: readonly { text: Bi; bin: number }[][] = [
  [thing('Go to school', 'स्कूल जाना', DAY), thing('See the stars', 'तारे देखना', NIGHT), thing('Eat lunch', 'दोपहर का खाना', DAY), thing('Sleep in bed', 'बिस्तर में सोना', NIGHT)],
  [thing('See the moon', 'चाँद देखना', NIGHT), thing('Play in the sun', 'धूप में खेलना', DAY), thing('Eat dinner', 'रात का खाना', NIGHT)],
  [thing('Eat breakfast', 'नाश्ता करना', DAY), thing('Read a bedtime story', 'सोते समय कहानी', NIGHT), thing('See the sun rise', 'सूरज उगते देखना', DAY), thing('See the stars', 'तारे देखना', NIGHT)],
  [thing('Do yoga', 'योग करना', DAY), thing('Sleep in bed', 'बिस्तर में सोना', NIGHT), thing('Go to school', 'स्कूल जाना', DAY)],
  [thing('Eat dinner', 'रात का खाना', NIGHT), thing('Eat lunch', 'दोपहर का खाना', DAY), thing('See the moon', 'चाँद देखना', NIGHT), thing('Play in the sun', 'धूप में खेलना', DAY)],
];

/** Things and their season, after the book's matching page. */
export const SEASON_THINGS: Record<Season, readonly Bi[]> = {
  summer: [bi('Ice cream', 'आइसक्रीम'), bi('Sun hat', 'धूप की टोपी'), bi('Cold water', 'ठंडा पानी'), bi('Swimming', 'तैरना')],
  monsoon: [bi('Umbrella', 'छाता'), bi('Raincoat', 'बरसाती'), bi('Rain cloud', 'बादल'), bi('Frog', 'मेंढक')],
  winter: [bi('Sweater', 'स्वेटर'), bi('Woolly cap', 'ऊनी टोपी'), bi('Gloves', 'दस्ताने'), bi('Hot tea', 'गरम चाय')],
  spring: [bi('Flowers', 'फूल'), bi('Butterfly', 'तितली'), bi('Bee', 'मधुमक्खी'), bi('New leaves', 'नई पत्तियाँ')],
};
const SEASONS: readonly Season[] = ['summer', 'monsoon', 'winter', 'spring'];

/** Claims about time and seasons; the day-order claims are worked out from Pihu's day. */
const dayIndex = (a: Activity): number => CH10.day.indexOf(a);
export const CLAIMS: readonly { statement: Bi; isTrue: boolean; why: Bi }[] = [
  {
    statement: bi('We see the moon and stars at night.', 'रात में चाँद और तारे दिखते हैं।'),
    isTrue: true,
    why: bi('At night the sky is dark and the moon shows.', 'रात में आकाश अँधेरा होता है और चाँद दिखता है।'),
  },
  {
    statement: bi('The sun is high in the sky in the morning.', 'सुबह सूरज आकाश में सबसे ऊपर होता है।'),
    isTrue: false,
    why: bi('In the morning the sun is low. It is high in the afternoon.', 'सुबह सूरज नीचे होता है। दोपहर में ऊपर।'),
  },
  {
    statement: bi('Pihu eats breakfast before she goes to school.', 'पीहू स्कूल जाने से पहले नाश्ता करती है।'),
    isTrue: dayIndex('breakfast') < dayIndex('school'),
    why: bi('Breakfast comes first, then school.', 'पहले नाश्ता, फिर स्कूल।'),
  },
  {
    statement: bi('Pihu goes to sleep before dinner.', 'पीहू रात के खाने से पहले सो जाती है।'),
    isTrue: dayIndex('sleep') < dayIndex('dinner'),
    why: bi('She eats dinner first, then reads and sleeps.', 'पहले वह खाना खाती है, फिर पढ़कर सोती है।'),
  },
  {
    statement: bi('Cooking takes longer than eating.', 'पकाने में खाने से ज़्यादा समय लगता है।'),
    isTrue: CH10.minutes.cook > CH10.minutes.eat,
    why: bi('Cooking takes a long time. Eating is quicker.', 'पकाने में देर लगती है। खाना जल्दी खा लेते हैं।'),
  },
  {
    statement: bi('We wear sweaters in summer.', 'हम गर्मी में स्वेटर पहनते हैं।'),
    isTrue: false,
    why: bi('Summer is hot. We wear sweaters in winter.', 'गर्मी में गरमी होती है। स्वेटर सर्दी में पहनते हैं।'),
  },
];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 10,
  topicId: 'class1.maths.10',
  games: [
    {
      id: 'c1-maths-ch10-time-of-day',
      kind: 'quiz',
      title: bi('What time of day?', 'दिन का कौन-सा समय?'),
      intro: bi('Look at the sun, the moon or what Pihu is doing.', 'सूरज, चाँद या पीहू का काम देखो।'),
      rounds: TIME_ROUNDS.map(({ show, options }) => {
        const isTime = (TIME_WORDS as Record<string, Bi>)[show] !== undefined;
        const right: TimeOfDay = isTime ? (show as TimeOfDay) : ACTIVITY_TIME[show as Activity];
        return wordQuiz(
          bi('What time of day is it?', 'दिन का कौन-सा समय है?'),
          options.map(t => TIME_WORDS[t]),
          TIME_WORDS[right],
          isTime ? bi(`The sky shows ${TIME_WORDS[right].en.toLowerCase()}.`, `आकाश में ${TIME_WORDS[right].hi} दिख रही है।`) : bi(`Pihu does this in the ${TIME_WORDS[right].en.toLowerCase()}.`, `पीहू यह ${TIME_WORDS[right].hi} में करती है।`),
          picture(d => (isTime ? skyPicture(d, show as TimeOfDay) : activityPicture(d, show as Activity, { label: true, mark: false }))),
        );
      }),
    },
    {
      id: 'c1-maths-ch10-my-day',
      kind: 'order',
      title: bi("Pihu's day in order", 'पीहू का दिन क्रम से'),
      intro: bi('What does Pihu do first? Put her day in order.', 'पीहू पहले क्या करती है? उसका दिन क्रम से लगाओ।'),
      rounds: ORDER_ROUNDS.map(r => ({
        prompt: bi('First thing first.', 'जो पहले होता है, वह पहले।'),
        items: r.map(a => ACTIVITY_WORDS[a]),
        why: bi(r.map(a => ACTIVITY_WORDS[a].en.toLowerCase()).join(', then ') + '.', r.map(a => ACTIVITY_WORDS[a].hi).join(', फिर ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch10-day-or-night',
      kind: 'sort',
      title: bi('Day or night?', 'दिन या रात?'),
      intro: bi('When do we do this, or see this?', 'यह कब करते हैं या देखते हैं?'),
      rounds: DAY_NIGHT_ROUNDS.map(items => ({
        prompt: bi('Day or night?', 'दिन या रात?'),
        bins: [bi('Day', 'दिन'), bi('Night', 'रात')],
        items,
        why: bi('The sun is out in the day. The moon and stars come at night.', 'दिन में सूरज होता है। रात में चाँद-तारे।'),
      })),
    },
    {
      id: 'c1-maths-ch10-seasons',
      kind: 'match',
      title: bi('Things and seasons', 'चीज़ें और ऋतुएँ'),
      intro: bi('Join each thing to its season.', 'हर चीज़ को उसकी ऋतु से मिलाओ।'),
      rounds: [0, 1, 2, 3, 0].map((k, r) => {
        const pick = r === 4 ? SEASONS.slice(0, 3) : SEASONS;
        return {
          prompt: bi('Which season?', 'कौन-सी ऋतु?'),
          pairs: pick.map((s, i) => ({ left: SEASON_THINGS[s][(k + i + (r === 4 ? 1 : 0)) % 4] as Bi, right: SEASON_WORDS[s] })),
          why: bi('Hot summer, rainy monsoon, cold winter, flowery spring.', 'गरम गर्मी, बारिश वाली बरसात, ठंडी सर्दी, फूलों वाला वसंत।'),
        };
      }),
    },
    {
      id: 'c1-maths-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Think about your day. Is it true?', 'अपने दिन के बारे में सोचो। क्या यह सही है?'),
      rounds: [...CLAIMS],
    },
  ],
};
