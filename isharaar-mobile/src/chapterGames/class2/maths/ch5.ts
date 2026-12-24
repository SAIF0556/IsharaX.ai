/**
 * Chapter games for Class 2 Maths, chapter 5: Playing with Lines. Book: Joyful Mathematics, bejm105.pdf /
 * bhjm105.pdf. Game ids start with `c2-maths-ch5-`. Test: __tests__/chapterGames/class2/maths/ch5.test.ts.
 * Quiz pictures are named by the lessons' `lineKind`, so the answer is always the line the picture draws.
 */
import { picture } from '@/chapterGames/build';
import { bi, textFill, textQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { LINE_NAME, THREADS, arcPts, isStraight, lineKind, type LineKind } from '@/lineart/lessons/class2/maths/ch5';
import type { Pt } from '@/lineart/scene';

const KINDS: LineKind[] = ['standing', 'sleeping', 'slanting', 'curved'];
const others = (k: LineKind, i: number): Bi[] => KINDS.filter(x => x !== k).filter((_, j) => j !== i % 3).map(x => LINE_NAME[x]);

const QUIZ_LINES: Pt[][] = [
  [
    [160, 40],
    [160, 190],
  ],
  [
    [60, 120],
    [260, 120],
  ],
  [
    [80, 180],
    [240, 60],
  ],
  arcPts([160, 160], 90, 180, 360),
  [
    [90, 60],
    [230, 170],
  ],
  arcPts([160, 70], 80, 20, 160),
];

/** Things and the line they show (the book's poses and playground, then our own). */
const MATCH: Array<Array<[Bi, LineKind]>> = [
  [
    [bi('flagpole', 'झंडे का डंडा'), 'standing'],
    [bi('lying-down pose', 'लेटने का आसन'), 'sleeping'],
    [bi('slide', 'फिसलपट्टी'), 'slanting'],
    [bi('rainbow', 'इंद्रधनुष'), 'curved'],
  ],
  [
    [bi('swing post', 'झूले का खंभा'), 'standing'],
    [bi('swing top bar', 'झूले की ऊपरी छड़'), 'sleeping'],
    [bi('see-saw', 'सी-सॉ'), 'slanting'],
    [bi('climbing arch', 'मेहराब'), 'curved'],
  ],
  [
    [bi('tight thread, hands up-down', 'ऊपर-नीचे खिंचा धागा'), 'standing'],
    [bi('tight thread, hands level', 'बराबर खिंचा धागा'), 'sleeping'],
    [bi('tight thread, one hand high', 'एक हाथ ऊँचा, खिंचा धागा'), 'slanting'],
    [bi('loose thread', 'ढीला धागा'), 'curved'],
  ],
  [
    [bi('tree trunk', 'पेड़ का तना'), 'standing'],
    [bi('floor', 'फ़र्श'), 'sleeping'],
    [bi('house roof', 'घर की छत'), 'slanting'],
    [bi('bangle', 'चूड़ी'), 'curved'],
  ],
  [
    [bi('standing pose', 'खड़े होने का आसन'), 'standing'],
    [bi('table top', 'मेज़ का ऊपरी भाग'), 'sleeping'],
    [bi('ladder on a wall', 'दीवार से टिकी सीढ़ी'), 'slanting'],
    [bi('bridge pose', 'पुल जैसा आसन'), 'curved'],
  ],
];

const SORT: Array<Array<[Bi, boolean]>> = [
  [
    [bi('ruler edge', 'पटरी का किनारा'), true],
    [bi('rainbow', 'इंद्रधनुष'), false],
    [bi('door edge', 'दरवाज़े का किनारा'), true],
    [bi('bangle', 'चूड़ी'), false],
    [bi('slide', 'फिसलपट्टी'), true],
  ],
  [
    [bi('tight thread', 'खिंचा धागा'), true],
    [bi('loose thread', 'ढीला धागा'), false],
    [bi('paper crease', 'काग़ज़ का मोड़'), true],
    [bi('cloud', 'बादल'), false],
  ],
  [
    [bi('flagpole', 'झंडे का डंडा'), true],
    [bi('snake', 'साँप'), false],
    [bi('see-saw', 'सी-सॉ'), true],
    [bi('climbing arch', 'मेहराब'), false],
    [bi('swing top bar', 'झूले की ऊपरी छड़'), true],
  ],
  [
    [bi('pencil', 'पेंसिल'), true],
    [bi('wheel', 'पहिया'), false],
    [bi('bridge pose', 'पुल जैसा आसन'), false],
    [bi('triangle pose legs', 'त्रिकोणासन के पैर'), true],
  ],
  [
    [bi('window edge', 'खिड़की का किनारा'), true],
    [bi('river', 'नदी'), false],
    [bi('ladder side', 'सीढ़ी की बगल'), true],
    [bi('smile', 'मुस्कान'), false],
    [bi('table edge', 'मेज़ का किनारा'), true],
    [bi('ball', 'गेंद'), false],
  ],
];

const lineScene = (pts: readonly Pt[]) => picture(d => d.path(pts, { role: 'primary', stroke: 5, at: 0.1, dur: 0.6 }));

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch5-name-the-line',
    kind: 'quiz',
    title: bi('Name the line', 'रेखा का नाम बताओ'),
    rounds: QUIZ_LINES.map((pts, i) => {
      const k = lineKind(pts);
      return textQuiz(bi('What kind of line is this?', 'यह कैसी रेखा है?'), LINE_NAME[k], others(k, i), bi(`It is a ${LINE_NAME[k].en}.`, `यह ${LINE_NAME[k].hi} है।`), i, lineScene(pts));
    }),
  },
  {
    id: 'c2-maths-ch5-match-lines',
    kind: 'match',
    title: bi('Which line do you see?', 'कौन-सी रेखा दिखती है?'),
    rounds: MATCH.map(set => ({
      prompt: bi('Match each thing to its line.', 'हर चीज़ को उसकी रेखा से मिलाओ।'),
      pairs: set.map(([t, k]) => ({ left: t, right: LINE_NAME[k] })),
      why: bi('Up-down is standing, flat is sleeping, leaning is slanting, bending is curved.', 'ऊपर-नीचे खड़ी, लेटी पड़ी, झुकी तिरछी, मुड़ी घुमावदार।'),
    })),
  },
  {
    id: 'c2-maths-ch5-straight-or-curved',
    kind: 'sort',
    title: bi('Straight or curved?', 'सीधी या घुमावदार?'),
    rounds: SORT.map(set => ({
      prompt: bi('Sort by the line you see.', 'दिखने वाली रेखा के अनुसार छाँटो।'),
      bins: [bi('Straight', 'सीधी'), bi('Curved', 'घुमावदार')],
      items: set.map(([t, straight]) => ({ text: t, bin: straight ? 0 : 1 })),
      why: bi('Standing, sleeping and slanting lines are all straight.', 'खड़ी, पड़ी और तिरछी, सभी रेखाएँ सीधी हैं।'),
    })),
  },
  {
    id: 'c2-maths-ch5-true-false',
    kind: 'true_false',
    title: bi('True or false?', 'सही या गलत?'),
    rounds: [
      tf(bi('A thread pulled tight makes a straight line.', 'खिंचा धागा सीधी रेखा बनाता है।'), isStraight(lineKind(THREADS.tight)), bi('Pulled tight, it does not bend.', 'खिंचने पर वह मुड़ता नहीं।')),
      tf(bi('A loose thread makes a straight line.', 'ढीला धागा सीधी रेखा बनाता है।'), isStraight(lineKind(THREADS.loose)), bi('A loose thread hangs in a curve.', 'ढीला धागा घुमावदार लटकता है।')),
      tf(bi('A slanting line is a straight line.', 'तिरछी रेखा सीधी रेखा है।'), isStraight(lineKind(THREADS.slant)), bi('It leans, but it does not bend.', 'यह झुकी है, पर मुड़ी नहीं।')),
      tf(bi('A rainbow is a sleeping line.', 'इंद्रधनुष पड़ी रेखा है।'), lineKind(arcPts([0, 0], 50, 180, 360)) === 'sleeping', bi('A rainbow bends: it is a curved line.', 'इंद्रधनुष मुड़ा है: घुमावदार रेखा।')),
      tf(bi('A flagpole is a standing line.', 'झंडे का डंडा खड़ी रेखा है।'), lineKind(THREADS.upDown) === 'standing', bi('It goes straight up and down.', 'यह सीधा ऊपर-नीचे है।')),
      tf(bi('Folding paper makes curved creases.', 'काग़ज़ मोड़ने से घुमावदार रेखाएँ बनती हैं।'), false, bi('A sharp fold makes a straight crease.', 'कसकर मोड़ने से सीधी रेखा बनती है।')),
    ],
  },
  {
    id: 'c2-maths-ch5-fill-the-line',
    kind: 'fill_blank',
    title: bi('Which line?', 'कौन-सी रेखा?'),
    rounds: KINDS.map((k, i) => {
      const like: Record<LineKind, Bi> = {
        standing: bi('a tree trunk', 'पेड़ का तना'),
        sleeping: bi('a person lying down', 'लेटा हुआ व्यक्ति'),
        slanting: bi('a slide', 'फिसलपट्टी'),
        curved: bi('a rainbow', 'इंद्रधनुष'),
      };
      return textFill(bi(`A ___ is like ${like[k].en}.`, `___ ${like[k].hi} जैसी होती है।`), LINE_NAME[k], others(k, i + 1), bi(`${like[k].en}: ${LINE_NAME[k].en}.`, `${like[k].hi}: ${LINE_NAME[k].hi}।`), i);
    }).concat([
      textFill(bi('Standing, sleeping and slanting lines are ___.', 'खड़ी, पड़ी और तिरछी रेखाएँ ___ होती हैं।'), bi('straight', 'सीधी'), [bi('curved', 'घुमावदार'), bi('loose', 'ढीली')], bi('A tight thread shows all three.', 'खिंचा धागा तीनों दिखाता है।'), 2),
    ]),
  },
];

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 5,
  topicId: 'class2.maths.5',
  games: GAMES,
};
