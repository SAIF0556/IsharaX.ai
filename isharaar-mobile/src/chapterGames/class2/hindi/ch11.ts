/**
 * Chapter games for Class 2 Hindi, chapter 11: Purple Jojo (बैंगनी जोजो). Book: Sarangi, bhsr111.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch11-`. Test: __tests__/chapterGames/class2/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { crow, dogLying, jamunFruit } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { ASKED, colourOf, CULPRIT, JOJO, STORY_WORDS } from '@/lineart/lessons/class2/hindi/ch11';

const words = (list: readonly string[]) => list.map(hi);
const COLOUR = 0;
const OTHER = 1;
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const colourBins = [bi('Colour word', 'रंग का नाम'), bi('Other word', 'दूसरा शब्द')];

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class2.hindi.11',
  games: [
    {
      id: 'c2-hindi-ch11-story-quiz',
      kind: 'quiz',
      title: bi('बैंगनी जोजो: quiz', 'बैंगनी जोजो: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What colour is जोजो?', 'जोजो किस रंग का कुत्ता है?'),
          options: words([JOJO.colour, 'काला', 'भूरा']),
          answer: 0,
          why: bi(`जोजो is a ${JOJO.colour} dog.`, `जोजो ${JOJO.colour} कुत्ता है।`),
          scene: picture(d => {
            animal(d, 'dog', { at: [160, 190], scale: 2 });
          }),
        },
        {
          question: bi('Where was जोजो sleeping?', 'जोजो कहाँ सो रहा था?'),
          options: [bi('Under a tree', 'पेड़ के नीचे'), bi('On a roof', 'छत पर'), bi('In a car', 'गाड़ी में')],
          answer: 0,
          why: bi('He slept under a tree.', 'वह एक पेड़ के नीचे सोया था।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [110, 196], size: 60 });
            glyph(d, dogLying, { at: [200, 196], size: 44, standing: true });
          }),
        },
        {
          question: bi('Whom did जोजो ask first?', 'जोजो ने सबसे पहले किससे पूछा?'),
          options: words([ASKED[0].who, ASKED[4].who, ASKED[3].who]),
          answer: 0,
          why: bi(`First he asked the ${ASKED[0].who} in the sky.`, `सबसे पहले उसने आकाश के ${ASKED[0].who} से पूछा।`),
        },
        {
          question: bi('Who said, “I am काला”?', '“मैं तो काला हूँ” किसने कहा?'),
          options: words(['कौआ', 'सूरज', 'घास']),
          answer: 0,
          why: bi(`The crow is ${colourOf('कौआ')}.`, `कौआ ${colourOf('कौआ')} है।`),
          scene: picture(d => {
            glyph(d, crow, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What colour did the sun say it is?', 'सूरज ने अपना कौन-सा रंग बताया?'),
          options: words([colourOf('सूरज'), colourOf('गुब्बारा'), JOJO.spots]),
          answer: 0,
          why: bi(`The sun said, “I am ${colourOf('सूरज')}.”`, `सूरज बोला: मैं तो ${colourOf('सूरज')} हूँ।`),
        },
        {
          question: bi('Who really gave the purple spots?', 'बैंगनी धब्बे असल में किसने दिए?'),
          options: words([CULPRIT, 'गुब्बारा', 'बादल']),
          answer: 0,
          why: bi('Jamun fruits fell on him: टप, टप, टप.', 'जामुन उस पर गिरे थे: टप, टप, टप।'),
          scene: picture(d => {
            glyph(d, jamunFruit, { at: [120, 110], size: 30 });
            glyph(d, jamunFruit, { at: [200, 130], size: 26 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('जोजो is a white dog.', 'जोजो एक सफ़ेद कुत्ता है।'), isTrue: true, why: bi('The story begins: जोजो is white.', 'कहानी बताती है कि जोजो सफ़ेद है।') },
        { statement: bi('The cloud gave जोजो the spots.', 'बादल ने जोजो को धब्बे दिए।'), isTrue: false, why: bi(`The cloud said, “I am ${colourOf('बादल')}.”`, `बादल बोला: मैं तो ${colourOf('बादल')} हूँ।`) },
        { statement: bi(`The balloon says it is ${colourOf('गुब्बारा')}.`, `गुब्बारा कहता है कि वह ${colourOf('गुब्बारा')} है।`), isTrue: true, why: bi(`The balloon is ${colourOf('गुब्बारा')}.`, `गुब्बारा ${colourOf('गुब्बारा')} है।`) },
        { statement: bi('The grass says it is पीली.', 'घास कहती है कि वह पीली है।'), isTrue: false, why: bi(`The grass says it is ${colourOf('घास')}.`, `घास कहती है: मैं तो ${colourOf('घास')} हूँ।`) },
        { statement: bi('Jamun fruits fell on जोजो.', 'जोजो पर जामुन गिरे।'), isTrue: true, why: bi('टप, टप, टप: the jamuns fell.', 'टप, टप, टप: जामुन गिरे।') },
        { statement: bi('जोजो laughed when nobody had done it.', 'किसी ने धब्बे नहीं दिए, तो जोजो हँसा।'), isTrue: false, why: bi('Poor जोजो cried: ऊँ, ऊँ, ऊँ!', 'बेचारा जोजो रोने लगा: ऊँ, ऊँ, ऊँ!') },
      ],
    },
    {
      id: 'c2-hindi-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Whom did जोजो ask? First to fourth.', 'जोजो किस-किस के पास गया? पहले से चौथे तक।'), items: words(ASKED.slice(0, 4).map(a => a.who)), why: bi('बादल, सूरज, कौआ, then गुब्बारा.', 'बादल, सूरज, कौआ, फिर गुब्बारा।') },
        { prompt: bi('And the last three he asked?', 'और आखिर के तीन?'), items: words(ASKED.slice(2).map(a => a.who)), why: bi('The grass was the last one he asked.', 'घास से उसने सबसे आखिर में पूछा।') },
        {
          prompt: bi('What happened first?', 'पहले क्या हुआ?'),
          items: [bi('जोजो sleeps', 'जोजो सोया'), bi('He sees spots', 'धब्बे दिखे'), bi('He asks everyone', 'सबसे पूछा'), bi('Jamuns fall', 'जामुन गिरे')],
          why: bi('He slept, woke with spots, asked around, then the jamuns fell.', 'वह सोया, धब्बे दिखे, सबसे पूछा, फिर जामुन गिरे।'),
        },
        { prompt: bi('Make the word बैंगनी.', 'शब्द बनाओ: बैंगनी'), items: words(akshars('बैंगनी')), why: bi('बैं + ग + नी = बैंगनी.', 'बैं + ग + नी = बैंगनी।') },
        { prompt: bi('Make the word गुब्बारा.', 'शब्द बनाओ: गुब्बारा'), items: words(akshars('गुब्बारा')), why: bi('गु + ब्बा + रा = गुब्बारा.', 'गु + ब्बा + रा = गुब्बारा।') },
        { prompt: bi('Make the crow’s answer.', 'कौए का उत्तर बनाओ।'), items: words(['मैं', 'तो', 'काला', 'हूँ']), why: bi('मैं तो काला हूँ.', 'मैं तो काला हूँ।') },
      ],
    },
    {
      id: 'c2-hindi-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('What colour did each one say it is?', 'किसने अपना कौन-सा रंग बताया?'),
          pairs: ASKED.slice(0, 4).map(a => ({ left: hi(a.who), right: hi(a.colour) })),
          why: bi('Each one named its own colour, so none of them made purple spots.', 'हर एक ने अपना रंग बताया, बैंगनी किसी का नहीं था।'),
        },
        {
          prompt: bi('What does the word show?', 'यह शब्द क्या दिखाता है?'),
          pairs: STORY_WORDS.map(s => ({ left: hi(s.word), right: s.shows })),
        },
        {
          prompt: bi('Which thing has this colour?', 'किस चीज़ का यह रंग है?'),
          pairs: [
            { left: hi('काला'), right: hi('कौआ') },
            { left: hi('सफ़ेद'), right: hi('दूध') },
            { left: hi('लाल'), right: hi('टमाटर') },
            { left: hi('हरा'), right: hi('तोता') },
          ],
        },
        {
          prompt: bi('Join the two forms of the colour word.', 'रंग के शब्द के दो रूप मिलाओ।'),
          pairs: [
            { left: bi('पत्ता हरा', 'पत्ता हरा'), right: hi('घास हरी') },
            { left: hi('कौआ काला'), right: hi('चिड़िया काली') },
            { left: hi('केला पीला'), right: hi('दाल पीली') },
          ],
          why: bi('घास is feminine, so we write हरी, not हरा.', 'घास स्त्रीलिंग है, इसलिए हरी लिखते हैं।'),
        },
        {
          prompt: bi('What does the word mean?', 'शब्द का अर्थ क्या है?'),
          pairs: [
            { left: hi('धब्बे'), right: bi('spots (निशान)', 'निशान') },
            { left: hi('बेचारा'), right: bi('poor, sad (दुखी)', 'दुखी') },
            { left: hi('आकाश'), right: bi('sky (आसमान)', 'आसमान') },
            { left: hi('धीरे-धीरे'), right: bi('slowly', 'आराम से') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch11-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('कौआ बोला, “मैं तो ___ हूँ।”', 'कौआ बोला, “मैं तो ___ हूँ।”'), options: words([colourOf('कौआ'), colourOf('सूरज'), colourOf('बादल')]), answer: 0, why: bi('A crow is black: काला.', 'कौआ काला होता है।') },
        { sentence: bi('सूरज बोला, “मैं तो ___ हूँ।”', 'सूरज बोला, “मैं तो ___ हूँ।”'), options: words([colourOf('सूरज'), colourOf('कौआ'), JOJO.spots]), answer: 0, why: bi('The sun said it is पीला.', 'सूरज ने कहा कि वह पीला है।') },
        { sentence: bi('घास बोली, “मैं तो ___ हूँ।”', 'घास बोली, “मैं तो ___ हूँ।”'), options: words([colourOf('घास'), 'हरा', 'हरे']), answer: 0, why: bi('घास is feminine: हरी.', 'घास स्त्रीलिंग है: हरी।') },
        { sentence: bi('जोजो पेड़ के ___ सो रहा था।', 'जोजो पेड़ के ___ सो रहा था।'), options: words(['नीचे', 'ऊपर', 'अंदर']), answer: 0, why: bi('He slept under (नीचे) the tree.', 'वह पेड़ के नीचे सोया था।') },
        { sentence: bi('टप! टप! पेड़ से ___ गिरे।', 'टप! टप! पेड़ से ___ गिरे।'), options: words(['जामुन', 'गुब्बारे', 'बादल']), answer: 0, why: bi('It was a jamun tree.', 'वह जामुन का पेड़ था।') },
        { sentence: bi(`जोजो पर ___ धब्बे थे।`, `जोजो पर ___ धब्बे थे।`), options: words([JOJO.spots, 'काले', 'हरे']), answer: 0, why: bi(`Jamun juice made ${JOJO.spots} spots.`, `जामुन के रस से ${JOJO.spots} धब्बे बने।`) },
      ],
    },
    {
      id: 'c2-hindi-ch11-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('Is it the name of a colour?', 'क्या यह रंग का नाम है?'), bins: colourBins, items: sorted([['लाल', COLOUR], ['बादल', OTHER], ['काला', COLOUR], ['घास', OTHER], ['गुलाबी', COLOUR]]) },
        { prompt: bi('Is it the name of a colour?', 'क्या यह रंग का नाम है?'), bins: colourBins, items: sorted([['सफ़ेद', COLOUR], ['सूरज', OTHER], ['बैंगनी', COLOUR], ['कुत्ता', OTHER]]) },
        { prompt: bi('Is it the name of a colour?', 'क्या यह रंग का नाम है?'), bins: colourBins, items: sorted([['नीला', COLOUR], ['पेड़', OTHER], ['पीला', COLOUR], ['जामुन', OTHER], ['हरा', COLOUR], ['कौआ', OTHER]]) },
        {
          prompt: bi('Did जोजो go to ask it?', 'क्या जोजो इससे पूछने गया?'),
          bins: [bi('He asked it', 'पूछा'), bi('He did not', 'नहीं पूछा')],
          items: sorted([['बादल', 0], ['भालू', 1], ['घास', 0], ['ऊँट', 1], ['कौआ', 0]]),
          why: bi('He asked the cloud, sun, crow, balloon and grass.', 'उसने बादल, सूरज, कौए, गुब्बारे और घास से पूछा।'),
        },
        {
          prompt: bi('Is it up in the sky or down below?', 'यह ऊपर आकाश में है या नीचे?'),
          bins: [bi('Up in the sky', 'ऊपर आकाश में'), bi('Down below', 'नीचे धरती पर')],
          items: sorted([['बादल', 0], ['घास', 1], ['सूरज', 0], ['कुत्ता', 1]]),
        },
      ],
    },
  ],
};
