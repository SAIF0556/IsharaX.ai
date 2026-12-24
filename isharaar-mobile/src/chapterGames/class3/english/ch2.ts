/**
 * Chapter games for Class 3 English, chapter 2: Badal and Moti (बादल और मोती). Book: Santoor, cesa102.pdf.
 * English words stay English in both languages; titles, questions about meaning and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class3/english/kit';
import { ADD_ED, addEd, PAIRS, STORY_ORDER } from '@/lineart/lessons/class3/english/ch2';

const words = (list: readonly string[]) => list.map(x => same(x));

/** One thing, big, in the middle. */
const one = (word: string, size = 46) =>
  picture(d => {
    pic(d, word, [160, 120], size, 0);
  });

const puppyScene = picture(d => {
  ground(d);
  person(d, { at: [120, 196], pose: 'stand', look: 'boy', height: 120 });
  animal(d, 'dog', { at: [210, 196], scale: 0.7, action: 'sit', facing: 'left', start: 0.4 });
});

const pitScene = picture(d => {
  d.line([16, 140], [130, 140], { role: 'grid', stroke: 2 });
  d.line([210, 140], [304, 140], { role: 'grid', stroke: 2 });
  d.path([[130, 140], [130, 226], [210, 226], [210, 140]], { stroke: 3 });
  person(d, { at: [170, 222], pose: 'armsUp', look: 'boy', height: 80, start: 0.3 });
  animal(d, 'dog', { at: [80, 140], scale: 0.9, action: 'walk', start: 0.6 });
});

const pairRound = (thing: string, answer: string, wrong: [string, string]) => ({
  question: bi(`What goes with this ${thing}?`, `यह ${thing} किसके साथ जाता है?`),
  options: words([answer, ...wrong]),
  answer: 0,
  why: bi(`${thing} and ${answer} go together.`, `${thing} और ${answer} साथ-साथ चलते हैं।`),
  scene: one(thing),
});

const qs = (text: string, isQ: boolean) => ({ text: same(text), bin: isQ ? 0 : 1 });
const QBINS = [bi('Question ?', 'प्रश्न ?'), bi('Statement .', 'कथन .')];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 2,
  topicId: 'class3.english.2',
  games: [
    {
      id: 'c3-english-ch2-story-quiz',
      kind: 'quiz',
      title: bi('Badal and Moti: story quiz', 'बादल और मोती: कहानी प्रश्नोत्तरी'),
      intro: bi('Look at the picture. Choose one answer.', 'चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What did Badal find by the road?', 'बादल को सड़क किनारे क्या मिला?'), options: words(['a puppy', 'a bag', 'a kitten']), answer: 0, why: bi('A puppy was shivering in the cold.', 'एक पिल्ला ठंड में काँप रहा था।'), scene: puppyScene },
        { question: bi('Who did Badal live with?', 'बादल किसके साथ रहता था?'), options: words(['his mother', 'his grandmother', 'his uncle']), answer: 0, why: bi('Badal lived with his mother in a village.', 'बादल गाँव में अपनी माँ के साथ रहता था।') },
        { question: bi('What did Badal fall into?', 'बादल किसमें गिरा?'), options: words(['a deep pit', 'a pond', 'a river']), answer: 0, why: bi('He slipped on the mud and fell into a pit.', 'वह कीचड़ पर फिसलकर गड्ढे में गिरा।'), scene: pitScene },
        { question: bi('How did Moti find Badal?', 'मोती ने बादल को कैसे ढूँढा?'), options: words(['He followed his scent.', 'He saw his photo.', 'He read a note.']), answer: 0, why: bi('A dog can follow a smell, called a scent.', 'कुत्ता गंध (scent) के पीछे जा सकता है।'), scene: pitScene },
        { question: bi('What did Badal promise his mother?', 'बादल ने माँ से क्या वादा किया?'), options: words(['to take care of the puppy', 'to come home early', 'to clean the house']), answer: 0, why: bi('Maa said yes, if he looked after the puppy.', 'माँ ने कहा हाँ, अगर वह पिल्ले की देखभाल करे।'), scene: puppyScene },
      ],
    },
    {
      id: 'c3-english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi('Badal lived with his grandmother.', 'Badal lived with his grandmother. (बादल दादी के साथ रहता था।)'), isTrue: false, why: bi('He lived with his mother.', 'वह अपनी माँ के साथ रहता था।') },
        { statement: bi('Moti grew up and loved Badal.', 'Moti grew up and loved Badal. (मोती बड़ा होकर बादल से प्यार करने लगा।)'), isTrue: true, why: bi('They became best friends.', 'वे पक्के दोस्त बन गए।') },
        { statement: bi('Maa was worried when Badal was late.', 'Maa was worried when Badal was late. (बादल को देर हुई तो माँ को चिंता हुई।)'), isTrue: true, why: bi('Badal did not come home in time.', 'बादल समय पर घर नहीं आया।') },
        { statement: bi('Moti found Badal by looking at a photo.', 'Moti found Badal by a photo. (मोती ने फ़ोटो से ढूँढा।)'), isTrue: false, why: bi('Moti followed Badal’s scent, his smell.', 'मोती बादल की गंध के पीछे गया।') },
        { statement: bi('Badal hugged Moti and thanked him.', 'Badal hugged Moti and thanked him. (बादल ने मोती को गले लगाया।)'), isTrue: true, why: bi('Moti helped to save him.', 'मोती ने उसे बचाने में मदद की।') },
        { statement: bi('In the other story, the dove bites the hunter.', 'The dove bites the hunter. (कबूतर शिकारी को काटता है।)'), isTrue: false, why: bi('The ant bites the hunter. The dove flies away.', 'चींटी शिकारी को काटती है। कबूतर उड़ जाता है।') },
      ],
    },
    {
      id: 'c3-english-ch2-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी को क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Badal and Moti', 'बादल और मोती'), items: [...STORY_ORDER], why: bi('Puppy, name, pit, scent, hug.', 'पिल्ला, नाम, गड्ढा, गंध, गले लगाना।') },
        { prompt: bi('The dove and the ant', 'कबूतर और चींटी'), items: [bi('The ant falls in the stream', 'चींटी नदी-नाले में गिरती है'), bi('The dove drops a leaf', 'कबूतर पत्ता गिराता है'), bi('The ant is safe', 'चींटी बच जाती है'), bi('A hunter comes', 'शिकारी आता है'), bi('The ant bites him', 'चींटी उसे काटती है')], why: bi('First the dove helps the ant. Then the ant helps the dove.', 'पहले कबूतर चींटी की मदद करता है, फिर चींटी कबूतर की।') },
        { prompt: bi('The search for Badal', 'बादल की खोज'), items: [bi('Maa calls the neighbours', 'माँ पड़ोसियों को बुलाती है'), bi('Moti smells the scent', 'मोती गंध सूँघता है'), bi('Moti barks at the pit', 'मोती गड्ढे के पास भौंकता है'), bi('They pull Badal out', 'वे बादल को बाहर खींचते हैं')], why: bi('Search, smell, bark, rope.', 'खोज, सूँघना, भौंकना, रस्सी।') },
        { prompt: bi('My morning', 'मेरी सुबह'), items: [bi('I wake up', 'मैं उठता हूँ'), bi('I brush my teeth', 'मैं दाँत साफ़ करता हूँ'), bi('I take a bath', 'मैं नहाता हूँ'), bi('I eat breakfast', 'मैं नाश्ता करता हूँ'), bi('I go to school', 'मैं स्कूल जाता हूँ')], why: bi('First we wake up. School comes last.', 'पहले हम उठते हैं। स्कूल सबसे बाद में।') },
        { prompt: bi('Meeting a new friend', 'नए दोस्त से मिलना'), items: words(['Namaste!', 'I am Anandi.', 'What is your name?', 'See you tomorrow!']), why: bi('We greet first and say goodbye last.', 'पहले नमस्ते, आख़िर में विदा।') },
      ],
    },
    {
      id: 'c3-english-ch2-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Things that go together', 'साथ-साथ चलने वाली चीज़ें'), pairs: PAIRS.slice(0, 5).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('Each pair is used together.', 'हर जोड़ी साथ में काम आती है।') },
        { prompt: bi('Add ed', 'ed जोड़ो'), pairs: ADD_ED.slice(0, 4).map(x => ({ left: same(x), right: same(addEd(x)) })), why: bi('Add ed to show it already happened.', 'ed जोड़ने से पता चलता है कि काम हो चुका।') },
        { prompt: bi('Who did it?', 'किसने किया?'), pairs: [{ left: same('Badal'), right: same('fell into a pit') }, { left: same('Moti'), right: same('followed the scent') }, { left: same('Maa'), right: same('called the neighbours') }, { left: same('the neighbours'), right: same('pulled with a rope') }], why: bi('Each one did a part in the story.', 'कहानी में हर किसी ने अपना काम किया।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('scent'), right: bi('a smell', 'गंध') }, { left: same('pit'), right: bi('a deep hole', 'गहरा गड्ढा') }, { left: same('shivering'), right: bi('shaking with cold', 'ठंड से काँपना') }, { left: same('neighbours'), right: bi('people who live near us', 'पास रहने वाले लोग') }], why: bi('These words are in the story.', 'ये शब्द कहानी में आए हैं।') },
        { prompt: bi('The dove and the ant', 'कबूतर और चींटी'), pairs: [{ left: same('the dove'), right: same('dropped a leaf') }, { left: same('the ant'), right: same('bit the hunter') }, { left: same('the hunter'), right: same('came with a net') }], why: bi('The two friends helped each other.', 'दोनों दोस्तों ने एक-दूसरे की मदद की।') },
      ],
    },
    {
      id: 'c3-english-ch2-question-sort',
      kind: 'sort',
      title: bi('Question or statement?', 'प्रश्न या कथन?'),
      intro: bi('A question asks. A statement tells.', 'प्रश्न पूछता है। कथन बताता है।'),
      rounds: [
        { prompt: bi('Which mark comes at the end?', 'अंत में कौन-सा चिह्न आएगा?'), bins: QBINS, items: [qs('What is your name', true), qs('The sun rises in the east', false), qs('I like to eat mangoes', false), qs('Whose shoes are these', true)], why: bi('Questions ask something. They end with ?.', 'प्रश्न कुछ पूछते हैं। उनके अंत में ? लगता है।') },
        { prompt: bi('Which mark comes at the end?', 'अंत में कौन-सा चिह्न आएगा?'), bins: QBINS, items: [qs('May I borrow your book', true), qs('Brinda and Namrata are friends', false), qs('Where do you live', true), qs('Moti is a dog', false)], why: bi('"May I" and "Where" ask something.', '"May I" और "Where" से कुछ पूछा जाता है।') },
        { prompt: bi('Which mark comes at the end?', 'अंत में कौन-सा चिह्न आएगा?'), bins: QBINS, items: [qs('Can this puppy stay with us', true), qs('Badal fell into a pit', false), qs('Who found Badal', true), qs('Maa was worried', false)], why: bi('"Can" and "Who" begin a question here.', 'यहाँ "Can" और "Who" से प्रश्न शुरू होता है।') },
        { prompt: bi('Which mark comes at the end?', 'अंत में कौन-सा चिह्न आएगा?'), bins: QBINS, items: [qs('Which class are you in', true), qs('I am in class 3', false), qs('What is that', true), qs('I go to school', false)], why: bi('A reply tells. It ends with a full stop.', 'उत्तर कुछ बताता है। उसके अंत में . लगता है।') },
        { prompt: bi('Which mark comes at the end?', 'अंत में कौन-सा चिह्न आएगा?'), bins: QBINS, items: [qs('Do you have a pet', true), qs('The ant bit the hunter', false), qs('How did Moti find him', true), qs('The dove flew away', false), qs('I wake up at six', false)], why: bi('Telling sentences end with a full stop.', 'बताने वाले वाक्य के अंत में . लगता है।') },
      ],
    },
    {
      id: 'c3-english-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Use the words from the story.', 'कहानी के शब्दों से भरो।'),
      rounds: [
        { sentence: same('The dove sat on a ___ of a tree.'), options: words(['branch', 'stream', 'hunter']), answer: 0, why: bi('A branch is part of a tree.', 'branch (डाली) पेड़ का हिस्सा है।') },
        { sentence: same('The ant ___ into the stream.'), options: words(['fell', 'flew', 'climbed']), answer: 0, why: bi('The ant fell in the water and needed help.', 'चींटी पानी में गिर गई और उसे मदद चाहिए थी।') },
        { sentence: same('The dove dropped a ___ for the ant.'), options: words(['leaf', 'branch', 'stone']), answer: 0, why: bi('The ant climbed on the leaf.', 'चींटी पत्ते पर चढ़ गई।') },
        { sentence: same('The ant bit the hunter, and the dove ___ away.'), options: words(['flew', 'fell', 'climbed']), answer: 0, why: bi('Birds fly. The dove flew away safely.', 'पक्षी उड़ते हैं। कबूतर सुरक्षित उड़ गया।') },
        { sentence: same('Yesterday I ___ to school.'), options: words(['walked', 'walk', 'walking']), answer: 0, why: bi('Yesterday is past, so we add ed.', 'yesterday बीता हुआ कल है, इसलिए ed जोड़ते हैं।') },
        { sentence: same('Badal and Moti ___ together every day.'), options: words(['played', 'pit', 'scent']), answer: 0, why: bi('played is an action word with ed.', 'played एक action word है जिसमें ed है।') },
      ],
    },
    {
      id: 'c3-english-ch2-pairs-quiz',
      kind: 'quiz',
      title: bi('What goes with it?', 'इसके साथ क्या जाता है?'),
      intro: bi('Look at the picture. Find its partner.', 'चित्र देखो। इसकी जोड़ी ढूँढो।'),
      rounds: [
        pairRound('lock', 'key', ['ball', 'chair']),
        pairRound('needle', 'thread', ['pencil', 'idli']),
        pairRound('bat', 'ball', ['key', 'sambar']),
        pairRound('idli', 'sambar', ['thread', 'bat']),
        pairRound('chair', 'table', ['needle', 'lock']),
      ],
    },
  ],
};
