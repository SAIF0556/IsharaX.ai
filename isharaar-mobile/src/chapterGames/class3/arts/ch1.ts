/**
 * Chapter games for Class 3 Arts, chapter 1: Objects in Art (कला एवं वस्तुएँ). Book: Bansuri – I, cebu101.pdf / chbu101.pdf.
 * Game ids start with `c3-arts-ch1-`. Test: __tests__/chapterGames/class3/arts/ch1.test.ts.
 * The games test the kinds of line, the uses and materials of objects, the steps of trace-cut-overlap and of clay
 * work, and the colours that overlap makes (always named in words, never shown by colour alone).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { bottleCap, COLOURS, drawLine, envelope, LINE_NAMES, MIXES, pot, spinningTop, type LineKind } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { OVERLAP_STEPS } from '@/lineart/lessons/class3/arts/ch1';

/** A quiz picture of one big line. */
const lineScene = (kind: LineKind) =>
  picture(d => {
    const tall = kind === 'standing' || kind === 'sloping' || kind === 'swirling';
    drawLine(d, kind, tall ? { x: 110, y: 40, w: 100, h: 140 } : { x: 50, y: 90, w: 220, h: 50 }, { stroke: 4 });
  });

const name = (k: LineKind) => LINE_NAMES[k];

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 1,
  topicId: 'class3.arts.1',
  games: [
    {
      id: 'c3-arts-ch1-line-quiz',
      kind: 'quiz',
      title: bi('Name the line', 'रेखा का नाम बताओ'),
      intro: bi('Look at the line in each picture. Choose its name.', 'हर चित्र में रेखा देखो। उसका नाम चुनो।'),
      rounds: [
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('wavy'), name('zigzag'), name('dashed')],
          answer: 0,
          why: bi('It goes up and down in smooth curves, like water.', 'यह पानी की तरह मुलायम मोड़ों में ऊपर-नीचे जाती है।'),
          scene: lineScene('wavy'),
        },
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('wavy'), name('zigzag'), name('swirling')],
          answer: 1,
          why: bi('It has sharp points, up and down.', 'इसमें ऊपर-नीचे नुकीले कोने हैं।'),
          scene: lineScene('zigzag'),
        },
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('dashed'), name('sleeping'), name('dotted')],
          answer: 2,
          why: bi('It is a row of dots.', 'यह बिंदुओं की कतार है।'),
          scene: lineScene('dotted'),
        },
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('sloping'), name('standing'), name('sleeping')],
          answer: 0,
          why: bi('It leans to one side.', 'यह एक तरफ झुकी है।'),
          scene: lineScene('sloping'),
        },
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('wavy'), name('swirling'), name('zigzag')],
          answer: 1,
          why: bi('It goes round and round, like a snail shell.', 'यह घोंघे के खोल की तरह गोल-गोल घूमती है।'),
          scene: lineScene('swirling'),
        },
        {
          question: bi('What kind of line is this?', 'यह कैसी रेखा है?'),
          options: [name('standing'), name('dashed'), name('sloping')],
          answer: 0,
          why: bi('It stands straight up, like a pole.', 'यह खंभे की तरह सीधी खड़ी है।'),
          scene: lineScene('standing'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: objects and lines', 'सही या गलत: वस्तुएँ और रेखाएँ'),
      rounds: [
        {
          statement: bi('Pressing the pencil a little makes a thick, dark line.', 'पेंसिल पर थोड़ा दबाव डालने से मोटी, गहरी रेखा बनती है।'),
          isTrue: true,
          why: bi('More pressure gives a thicker, darker line.', 'ज़्यादा दबाव से रेखा मोटी और गहरी बनती है।'),
        },
        {
          statement: bi('A sleeping line stands straight up.', 'पड़ी रेखा सीधी खड़ी होती है।'),
          isTrue: false,
          why: bi('A sleeping line lies flat. A standing line stands up.', 'पड़ी रेखा लेटी होती है। खड़ी रेखा खड़ी होती है।'),
        },
        {
          statement: bi('All objects are made of the same material.', 'सभी वस्तुएँ एक ही सामग्री से बनती हैं।'),
          isTrue: false,
          why: bi('Objects are made of clay, wood, cloth, metal and more.', 'वस्तुएँ मिट्टी, लकड़ी, कपड़े, धातु आदि से बनती हैं।'),
        },
        {
          statement: bi('Where red and yellow overlap, you see orange.', 'जहाँ लाल और पीला एक-दूसरे पर आते हैं, वहाँ नारंगी दिखता है।'),
          isTrue: true,
          why: bi('Red and yellow together make orange.', 'लाल और पीला मिलकर नारंगी बनाते हैं।'),
        },
        {
          statement: bi('A ghatam is a clay pot used as a musical instrument.', 'घटम मिट्टी का घड़ा है जिसे वाद्ययंत्र की तरह बजाते हैं।'),
          isTrue: true,
          why: bi('The book says a special clay pot called a ghatam is played in Indian music.', 'किताब बताती है कि घटम नाम का खास घड़ा भारतीय संगीत में बजाया जाता है।'),
        },
        {
          statement: bi('After clay work, you can leave the mess for later.', 'मिट्टी का काम करके गंदगी बाद के लिए छोड़ सकते हैं।'),
          isTrue: false,
          why: bi('Wash your hands and clean your place when you finish.', 'काम पूरा होने पर हाथ धोओ और अपनी जगह साफ करो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each line to how it looks.', 'हर रेखा को उसके रूप से मिलाओ।'),
          pairs: [
            { left: name('standing'), right: bi('Goes straight up', 'सीधी ऊपर जाती है') },
            { left: name('sleeping'), right: bi('Lies flat', 'लेटी हुई है') },
            { left: name('sloping'), right: bi('Leans to one side', 'एक ओर झुकी है') },
            { left: name('swirling'), right: bi('Goes round and round', 'गोल-गोल घूमती है') },
          ],
          why: bi('The name tells how the line lies.', 'नाम बताता है कि रेखा कैसी है।'),
        },
        {
          prompt: bi('Match each object to its use.', 'हर वस्तु को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Pot', 'बर्तन'), right: bi('Cooking', 'पकाना') },
            { left: bi('Book', 'किताब'), right: bi('Studying', 'पढ़ाई') },
            { left: bi('Bed', 'पलंग'), right: bi('Sleeping', 'सोना') },
            { left: bi('Ball', 'गेंद'), right: bi('Playing', 'खेलना') },
          ],
          why: bi('We use different objects for different work.', 'अलग-अलग काम के लिए हम अलग-अलग वस्तुएँ इस्तेमाल करते हैं।'),
        },
        {
          prompt: bi('Match each colour to a thing of that colour.', 'हर रंग को उस रंग की चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Red', 'लाल'), right: bi('Tomato', 'टमाटर') },
            { left: bi('Yellow', 'पीला'), right: bi('Banana', 'केला') },
            { left: bi('Blue', 'नीला'), right: bi('Sky', 'आसमान') },
            { left: bi('Green', 'हरा'), right: bi('Leaf', 'पत्ता') },
          ],
          why: bi('A ripe tomato is red, a ripe banana yellow, the sky blue, a leaf green.', 'पका टमाटर लाल, पका केला पीला, आसमान नीला और पत्ता हरा होता है।'),
        },
        {
          prompt: bi('Match two colours to the new colour they make.', 'दो रंगों को उनसे बने नए रंग से मिलाओ।'),
          pairs: MIXES.map(m => ({
            left: bi(`${COLOURS[m.a].name.en} + ${COLOURS[m.b].name.en}`, `${COLOURS[m.a].name.hi} + ${COLOURS[m.b].name.hi}`),
            right: m.makes,
          })),
          why: bi('Where two colours overlap, a new colour comes.', 'जहाँ दो रंग एक-दूसरे पर आते हैं, वहाँ नया रंग बनता है।'),
        },
        {
          prompt: bi('Match each object to its material.', 'हर वस्तु को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Clay pot', 'मटका'), right: bi('Clay', 'मिट्टी') },
            { left: bi('Spinning top', 'लट्टू'), right: bi('Wood', 'लकड़ी') },
            { left: bi('School bag', 'बस्ता'), right: bi('Cloth', 'कपड़ा') },
            { left: bi('Spoon', 'चम्मच'), right: bi('Metal', 'धातु') },
          ],
          why: bi('Each object here is made of a different material.', 'यहाँ हर वस्तु अलग सामग्री से बनी है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Trace and cut: put the first steps in order.', 'छापना और काटना: पहले चरण क्रम से लगाओ।'),
          items: OVERLAP_STEPS.slice(0, 4),
          why: bi('First draw, then trace, then cut, then trace a cut-out.', 'पहले चित्र, फिर रेखाकृति, फिर काटना, फिर कटी आकृति की रेखा।'),
        },
        {
          prompt: bi('Overlap: put the last steps in order.', 'अतिच्छादन: आखिरी चरण क्रम से लगाओ।'),
          items: OVERLAP_STEPS.slice(4),
          why: bi('Lay and trace the cut-outs, then colour, then clean up.', 'कटी आकृतियाँ रखकर रेखा बनाओ, फिर रंग भरो, फिर सफाई करो।'),
        },
        {
          prompt: bi('Play with clay: put the steps in order.', 'मिट्टी के साथ खेलें: चरण क्रम से लगाओ।'),
          items: [
            bi('Draw simple shapes', 'सरल आकार बनाओ'),
            bi('Make them with clay', 'उन्हें मिट्टी से बनाओ'),
            bi('Add dots and lines with a stick', 'डंडी से बिंदु और रेखाएँ बनाओ'),
            bi('Give each object a name', 'हर वस्तु को नाम दो'),
          ],
          why: bi('Plan with a drawing, make it, decorate it, then name it.', 'पहले चित्र, फिर बनाना, फिर सजाना, फिर नाम देना।'),
        },
        {
          prompt: bi('Making a pot: put the steps in order.', 'बर्तन बनाना: चरण क्रम से लगाओ।'),
          items: [
            bi('Put clay on the wheel', 'चाक पर मिट्टी रखो'),
            bi('Shape it as the wheel spins', 'चाक घुमाते हुए आकार दो'),
            bi('Let the pot dry', 'बर्तन को सूखने दो'),
            bi('Decorate the pot', 'बर्तन को सजाओ'),
          ],
          why: bi('A pot is shaped wet, dried, and then decorated.', 'बर्तन गीली मिट्टी से बनता है, सूखता है, फिर सजता है।'),
        },
        {
          prompt: bi('Finishing clay work: put the steps in order.', 'मिट्टी का काम खत्म करना: चरण क्रम से लगाओ।'),
          items: [bi('Finish your object', 'अपनी वस्तु पूरी करो'), bi('Wash your hands', 'हाथ धोओ'), bi('Clean your place', 'अपनी जगह साफ करो')],
          why: bi('Finish first, then wash hands and clean up.', 'पहले काम पूरा करो, फिर हाथ धोओ और सफाई करो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('What do we use it for?', 'इसका उपयोग किसके लिए करते हैं?'),
          bins: [bi('Cooking', 'पकाना'), bi('Studying', 'पढ़ाई')],
          items: [
            { text: bi('Pot', 'बर्तन'), bin: 0 },
            { text: bi('Book', 'किताब'), bin: 1 },
            { text: bi('Spoon', 'चम्मच'), bin: 0 },
            { text: bi('Pencil', 'पेंसिल'), bin: 1 },
            { text: bi('Pan', 'कड़ाही'), bin: 0 },
            { text: bi('Notebook', 'कॉपी'), bin: 1 },
          ],
          why: bi('Pots, spoons and pans are for the kitchen. Books and pencils are for study.', 'बर्तन, चम्मच, कड़ाही रसोई के लिए। किताब, पेंसिल पढ़ाई के लिए।'),
        },
        {
          prompt: bi('Straight line or curvy line?', 'सीधी रेखा या मुड़ी रेखा?'),
          bins: [bi('Straight', 'सीधी'), bi('Curvy', 'मुड़ी हुई')],
          items: [
            { text: name('standing'), bin: 0 },
            { text: name('wavy'), bin: 1 },
            { text: name('sleeping'), bin: 0 },
            { text: name('swirling'), bin: 1 },
            { text: name('sloping'), bin: 0 },
          ],
          why: bi('Standing, sleeping and sloping lines are straight. Wavy and swirling lines curve.', 'खड़ी, पड़ी और तिरछी रेखाएँ सीधी हैं। लहरदार और घुमावदार मुड़ती हैं।'),
        },
        {
          prompt: bi('Made of clay or not?', 'मिट्टी से बना है या नहीं?'),
          bins: [bi('Clay', 'मिट्टी'), bi('Not clay', 'मिट्टी नहीं')],
          items: [
            { text: bi('Ghatam', 'घटम'), bin: 0 },
            { text: bi('Diya (lamp)', 'दीया'), bin: 0 },
            { text: bi('Matka (pot)', 'मटका'), bin: 0 },
            { text: bi('Metal spoon', 'धातु का चम्मच'), bin: 1 },
            { text: bi('Cloth bag', 'कपड़े का थैला'), bin: 1 },
          ],
          why: bi('A ghatam, a diya and a matka are made of clay.', 'घटम, दीया और मटका मिट्टी से बनते हैं।'),
        },
        {
          prompt: bi('A starting colour or a new colour from overlap?', 'शुरू का रंग या अतिच्छादन से बना नया रंग?'),
          bins: [bi('Starting colour', 'शुरू का रंग'), bi('New colour', 'नया रंग')],
          items: [
            { text: bi('Red', 'लाल'), bin: 0 },
            { text: bi('Yellow', 'पीला'), bin: 0 },
            { text: bi('Blue', 'नीला'), bin: 0 },
            { text: bi('Orange', 'नारंगी'), bin: 1 },
            { text: bi('Green', 'हरा'), bin: 1 },
            { text: bi('Purple', 'बैंगनी'), bin: 1 },
          ],
          why: bi('We start with red, yellow and blue. Overlaps make orange, green and purple.', 'हम लाल, पीले और नीले से शुरू करते हैं। उनके मेल से नारंगी, हरा और बैंगनी बनते हैं।'),
        },
        {
          prompt: bi('Thick, dark line or thin, light line?', 'मोटी गहरी रेखा या पतली हल्की रेखा?'),
          bins: [bi('Thick and dark', 'मोटी और गहरी'), bi('Thin and light', 'पतली और हल्की')],
          items: [
            { text: bi('Press a little', 'थोड़ा दबाओ'), bin: 0 },
            { text: bi('Draw gently', 'हल्के हाथ से बनाओ'), bin: 1 },
            { text: bi('Press firmly', 'कसकर दबाओ'), bin: 0 },
            { text: bi('Barely touch the paper', 'कागज को बस छुओ'), bin: 1 },
          ],
          why: bi('Pressing makes a line thick and dark. A gentle hand makes it thin and light.', 'दबाने से रेखा मोटी-गहरी बनती है। हल्के हाथ से पतली-हल्की।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A ___ line is a row of dots.', '___ रेखा बिंदुओं की कतार है।'),
          options: [bi('dotted', 'बिंदुदार'), bi('dashed', 'टूटी'), bi('wavy', 'लहरदार')],
          answer: 0,
          why: bi('Dots in a row make a dotted line.', 'कतार में बिंदु बिंदुदार रेखा बनाते हैं।'),
        },
        {
          sentence: bi('Where shapes overlap, you get a new ___.', 'जहाँ आकृतियाँ एक-दूसरे पर आती हैं, वहाँ नई ___ बनती है।'),
          options: [bi('bottle', 'बोतल'), bi('shape', 'आकृति'), bi('pencil', 'पेंसिल')],
          answer: 1,
          why: bi('Overlapping outlines make a new shape.', 'एक-दूसरे पर आई रेखाएँ नई आकृति बनाती हैं।'),
        },
        {
          sentence: bi('A potter shapes clay on a spinning ___.', 'कुम्हार घूमते ___ पर मिट्टी को आकार देता है।'),
          options: [bi('table', 'मेज़'), bi('bed', 'पलंग'), bi('wheel', 'चाक')],
          answer: 2,
          why: bi('The potter’s wheel turns while the hands shape the pot.', 'चाक घूमता है और हाथ बर्तन को आकार देते हैं।'),

        },
        {
          sentence: bi('We add dots and lines to clay with a thin ___.', 'मिट्टी पर बिंदु और रेखाएँ पतली ___ से बनाते हैं।'),
          options: [bi('stick', 'डंडी'), bi('cloth', 'कपड़े'), bi('leaf', 'पत्ती')],
          answer: 0,
          why: bi('A thin stick presses dots and lines into soft clay.', 'पतली डंडी नरम मिट्टी पर बिंदु और रेखाएँ बनाती है।'),
        },
        {
          sentence: bi('Yellow and blue overlap to make ___.', 'पीला और नीला मिलकर ___ बनाते हैं।'),
          options: [bi('orange', 'नारंगी'), bi('purple', 'बैंगनी'), bi('green', 'हरा')],
          answer: 2,
          why: bi('Yellow and blue make green, like a leaf.', 'पीला और नीला मिलकर हरा बनाते हैं, पत्ते जैसा।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch1-objects-quiz',
      kind: 'quiz',
      title: bi('Objects, shapes and clay', 'वस्तुएँ, आकार और मिट्टी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What shape do you see in this ball?', 'इस गेंद में कौन-सा आकार दिखता है?'),
          options: [bi('Circle', 'वृत्त'), bi('Square', 'वर्ग'), bi('Triangle', 'त्रिभुज')],
          answer: 0,
          why: bi('A ball is round, like a circle.', 'गेंद वृत्त की तरह गोल है।'),
          scene: picture(d => thing(d, 'ball', { at: [160, 110], size: 56 })),
        },
        {
          question: bi('This toy is made of wood. What is it?', 'यह खिलौना लकड़ी का है। यह क्या है?'),
          options: [bi('A spinning top', 'लट्टू'), bi('A clay pot', 'मटका'), bi('A spoon', 'चम्मच')],
          answer: 0,
          why: bi('A spinning top (lattoo) is a wooden toy that spins on its tip.', 'लट्टू लकड़ी का खिलौना है जो अपनी नोक पर घूमता है।'),
          scene: picture(d => glyph(d, spinningTop, { at: [160, 110], size: 60 })),
        },
        {
          question: bi('Who lost its bottle in the book?', 'किताब में किसकी बोतल खो गई?'),
          options: [bi('A pencil', 'एक पेंसिल'), bi('A bottle cap', 'एक ढक्कन'), bi('A potter', 'एक कुम्हार')],
          answer: 1,
          why: bi('The bottle cap asks you to make a bottle for it.', 'ढक्कन तुमसे अपने लिए बोतल बनाने को कहता है।'),
          scene: picture(d => glyph(d, bottleCap, { at: [160, 110], size: 50 })),
        },
        {
          question: bi('Which of these three objects did the book trace first?', 'किताब ने इन तीन में से पहले किसकी रेखाकृति बनाई?'),
          options: [bi('Envelope', 'लिफ़ाफ़ा'), bi('Pencil', 'पेंसिल'), bi('Bowl', 'कटोरा')],
          answer: 2,
          why: bi('Object 1 is a bowl, object 2 an envelope, object 3 a pencil.', 'वस्तु 1 कटोरा, वस्तु 2 लिफ़ाफ़ा, वस्तु 3 पेंसिल है।'),
          scene: picture(d => {
            thing(d, 'bowl', { at: [60, 110], size: 34 });
            glyph(d, envelope, { at: [160, 110], size: 36 });
            thing(d, 'pencil', { at: [260, 110], size: 36, rotate: -45 });
          }),
        },
        {
          question: bi('This clay pot is played like a drum. What is it called?', 'मिट्टी का यह घड़ा ढोल की तरह बजता है। इसका नाम क्या है?'),
          options: [bi('Tabla', 'तबला'), bi('Ghatam', 'घटम'), bi('Diya', 'दीया')],
          answer: 1,
          why: bi('The clay pot played in Indian music is the ghatam.', 'भारतीय संगीत में बजने वाला मिट्टी का घड़ा घटम है।'),
          scene: picture(d => pot(d, [160, 190], 60, 140)),
        },
      ],
    },
  ],
};
