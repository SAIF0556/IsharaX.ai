/**
 * Class 6 Hindi, chapter 11: The Bravery of Chetak (चेतक की वीरता). Book: Class_6_Books/Hindi/fhml111.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch11-`. Test: __tests__/lineart/hindi/chapter11.test.ts.
 *
 * The poem is by श्यामनारायण पाण्डेय (from 'हल्दीघाटी', 1939). Only a line or two is quoted; the scenes are retold
 * in our own words and drawn from scratch.
 */
import { glyph, animal, ground, person, thing } from '@/lineart/gen/figures';
import { quiver, shield, spear, sword, wind } from '@/lineart/gen/hindi/ch11-arms';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const chk = (q: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question: q, options, answer, why });

/** Facts from the book that the test checks. */
export const FACTS = {
  poet: 'श्यामनारायण पाण्डेय',
  work: 'हल्दीघाटी',
  year: 1939,
  born: 1907,
  died: 1991,
  hero: 'राणा प्रताप',
  horse: 'चेतक',
  /** Words with the same meaning (समानार्थी) taught by the book. */
  horseWords: ['हय', 'अश्व', 'घोड़ा'],
  /** Rhyming (तुकांत) pairs from the first lines of the poem. */
  rhymes: [['निराला', 'पाला'], ['कोड़ा', 'घोड़ा']],
};

// ---------------------------------------------------------------------------------------------------
const meet: Lesson = {
  id: 'hindi-ch11-meet',
  section: 'poem',
  title: cap('Who is in the poem', 'कविता में कौन है'),
  steps: [
    step(
      'rana',
      cap('This poem is about King Rana Pratap. He was a brave king.', 'यह कविता राणा प्रताप के बारे में है। वे एक वीर राजा थे।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], pose: 'stand', look: 'adult', height: 120 });
        d.text([120, 218], cap('Rana Pratap', 'राणा प्रताप'), { size: 16, role: 'primary' });
      },
      ['king'],
    ),
    step(
      'chetak',
      cap('His horse was Chetak. The poem tells how brave and quick Chetak was.', 'उनके घोड़े का नाम चेतक था। कविता में चेतक की वीरता और फुर्ती है।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'stand', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [215, 196], scale: 1, facing: 'left', start: 0.6 });
        d.text([215, 220], cap('Chetak', 'चेतक'), { size: 16, role: 'primary', at: 1 });
      },
      ['horse'],
      chk(
        cap('Who is Chetak?', 'चेतक कौन है?'),
        [cap('The king', 'राजा'), cap('The horse', 'घोड़ा'), cap('The poet', 'कवि')],
        1,
        cap('Chetak is the horse of Rana Pratap.', 'चेतक राणा प्रताप का घोड़ा है।'),
      ),
    ),
    step(
      'battle',
      cap('The poem shows a battle. Rana Pratap rides Chetak against the enemy army.', 'कविता में युद्ध का दृश्य है। राणा प्रताप चेतक पर बैठकर शत्रु की सेना से लड़ते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 160], pose: 'hold', look: 'adult', height: 95 });
        animal(d, 'horse', { at: [90, 196], scale: 1, action: 'run' });
        for (let i = 0; i < 3; i++) {
          person(d, { at: [225 + i * 28, 196], pose: 'stand', look: 'boy', height: 70, facing: 'left', start: 0.5 + i * 0.2 });
        }
        d.text([255, 100], cap('Enemy', 'शत्रु'), { size: 16, role: 'accent', at: 1.4 });
      },
      ['battle', 'enemy', 'army'],
    ),
  ],
};

const speed: Lesson = {
  id: 'hindi-ch11-speed',
  section: 'poem',
  title: cap('Chetak is as quick as the wind', 'चेतक हवा जैसा तेज़'),
  steps: [
    step(
      'leaps',
      cap('Chetak leaps again and again in the battle. In the poem he becomes "निराला", special and unlike any other.', 'चेतक रण में बार-बार छलाँग लगाता है। कविता में वह "निराला" बन जाता है, यानी सबसे अलग।'),
      d => {
        ground(d);
        const xs = [70, 150, 230];
        xs.forEach((x, i) => {
          animal(d, 'horse', { at: [x, 196 - (i === 1 ? 30 : 0)], scale: 0.7, action: 'jump', start: i * 0.7 });
        });
        d.text([160, 40], cap('Leap, leap, leap', 'छलाँग पर छलाँग'), { size: 16, role: 'primary', at: 2 });
      },
      ['horse', 'bold'],
    ),
    step(
      'wind',
      cap('The poet says the wind lost to Chetak. Chetak ran faster than the wind.', 'कवि कहता है कि हवा को भी चेतक से हार माननी पड़ी। चेतक हवा से भी तेज़ दौड़ा।'),
      d => {
        glyph(d, wind, { at: [90, 130], size: 40, start: 0 });
        animal(d, 'horse', { at: [240, 196], scale: 1, action: 'run', move: { at: 0.6, dur: 1.2, translate: [-30, 0] }, start: 0.3, facing: 'left' });
        glyph(d, wind, { at: [95, 90], size: 25, start: 1 });
        d.text([90, 190], cap('Wind', 'हवा'), { size: 16, role: 'accent', at: 1.5 });
        d.text([240, 215], cap('Chetak wins', 'चेतक जीता'), { size: 16, role: 'primary', at: 1.8 });
      },
      ['race'],
      chk(
        cap('Who was faster in the poem?', 'कविता में कौन ज़्यादा तेज़ था?'),
        [cap('The wind', 'हवा'), cap('Chetak', 'चेतक')],
        1,
        cap('The poem says the wind lost to Chetak.', 'कविता कहती है कि हवा चेतक से हार गई।'),
      ),
    ),
    step(
      'whip',
      cap('Rana Pratap never needed to hit Chetak with his whip. Chetak ran by himself.', 'राणा प्रताप को चेतक पर कोड़ा चलाना नहीं पड़ता था। चेतक खुद दौड़ता था।'),
      d => {
        animal(d, 'horse', { at: [215, 196], scale: 1, action: 'run' });
        d.text([215, 225], cap('Chetak runs by himself', 'चेतक खुद दौड़ता है'), { size: 14, role: 'primary', at: 1.4 });
        d.path([[40, 70], [70, 55], [100, 80], [125, 62]], { role: 'accent', stroke: 4, at: 0.4 });
        d.line([35, 40], [135, 100], { role: 'ink', stroke: 3, dash: true, at: 0.9 });
        d.line([35, 100], [135, 40], { role: 'ink', stroke: 3, dash: true, at: 1.0 });
        d.text([85, 125], cap('whip: no', 'कोड़ा: नहीं'), { size: 16, role: 'accent', at: 1.2 });
        
      },
      [],
    ),
    step(
      'rein',
      cap('Chetak understood his master. If the rein moved a little, he flew ahead. Before Rana turned his eyes, Chetak had turned.', 'चेतक अपने स्वामी को समझता था। लगाम ज़रा हिलती और वह उड़ चलता। राणा की आँख मुड़ने से पहले चेतक मुड़ जाता।'),
      d => {
        ground(d);
        animal(d, 'horse', { at: [100, 196], scale: 1, action: 'run', start: 0 });
        person(d, { at: [95, 158], pose: 'hold', look: 'adult', height: 90, start: 0 });
        d.line([135, 122], [180, 125], { role: 'accent', stroke: 3, at: 0.8 });
        d.text([205, 148], cap('rein', 'लगाम'), { size: 16, role: 'accent', anchor: 'start', at: 1.0 });
        d.path([[190, 70], [230, 50], [250, 80]], { role: 'primary', stroke: 3, dash: true, at: 1.4, dur: 1 });
        d.text([225, 110], cap('He turns', 'वह मुड़ता है'), { size: 14, role: 'primary', at: 2.2 });
      },
      [],
      chk(
        cap('What does "सवार" mean in "लेकर सवार उड़ जाता था"?', '"लेकर सवार उड़ जाता था" में "सवार" कौन है?'),
        [cap('Chetak', 'चेतक'), cap('Rana Pratap', 'महाराणा प्रताप'), cap('The poet', 'कवि'), cap('The enemy', 'शत्रु')],
        1,
        cap('The rider on the horse is Rana Pratap.', 'घोड़े पर बैठा सवार राणा प्रताप है।'),
      ),
    ),
  ],
};

const weapons: Lesson = {
  id: 'hindi-ch11-weapons',
  section: 'poem',
  title: cap('Chetak in the battle', 'रण में चेतक'),
  steps: [
    step(
      'arms',
      cap('The poem names weapons: भाला (spear), ढाल (shield) and करवाल (sword). Chetak was not afraid of any of them.', 'कविता में हथियारों के नाम हैं: भाला, ढाल और करवाल (तलवार)। चेतक इनसे डरा नहीं।'),
      d => {
        glyph(d, spear, { at: [70, 100], size: 40, start: 0 });
        glyph(d, shield, { at: [160, 100], size: 38, start: 0.6 });
        glyph(d, sword, { at: [250, 100], size: 40, start: 1.2 });
        d.text([70, 170], cap('spear', 'भाला'), { size: 16, at: 0.4 });
        d.text([160, 170], cap('shield', 'ढाल'), { size: 16, at: 1.0 });
        d.text([250, 170], cap('sword', 'करवाल'), { size: 16, at: 1.6 });
      },
      ['army'],
      chk(
        cap('Which one is a "ढाल"?', '"ढाल" कौन-सी है?'),
        [cap('Spear', 'भाला'), cap('Shield', 'ढाल'), cap('Sword', 'तलवार')],
        1,
        cap('A ढाल is a shield. It protects a fighter.', 'ढाल बचाव के लिए होती है।'),
      ),
    ),
    step(
      'fearless',
      cap('"निर्भीक गया वह ढालों में" means Chetak went fearless among the shields. He ran fast even among swords.', '"निर्भीक गया वह ढालों में" का अर्थ है कि चेतक बिना डर के ढालों के बीच गया। तलवारों में भी वह सरपट दौड़ा।'),
      d => {
        ground(d);
        glyph(d, shield, { at: [190, 150], size: 25, start: 0 });
        glyph(d, sword, { at: [250, 130], size: 28, start: 0.2 });
        glyph(d, spear, { at: [225, 70], size: 30, start: 0.4 });
        animal(d, 'horse', { at: [90, 196], scale: 1, action: 'run', start: 0.8 });
        d.text([90, 70], cap('No fear', 'निर्भीक'), { size: 18, role: 'primary', at: 1.2 });
      },
      ['bold', 'सरपट'],
    ),
    step(
      'everywhere',
      cap('Chetak seemed to be everywhere. He was here, then there. There was no place he did not reach.', 'चेतक हर जगह दिखता था। अभी यहाँ, अभी वहाँ। ऐसी कोई जगह नहीं थी जहाँ वह न पहुँचा हो।'),
      d => {
        ground(d);
        const xs = [60, 150, 250];
        xs.forEach((x, i) => {
          animal(d, 'horse', { at: [x, 196], scale: 0.55, action: 'run', start: i * 0.8, dash: i < 2 });
        });
        d.text([60, 100], cap('here', 'यहाँ'), { size: 16, role: 'accent', at: 0.2 });
        d.text([150, 100], cap('there', 'वहाँ'), { size: 16, role: 'accent', at: 1.0 });
        d.text([250, 100], cap('everywhere', 'हर जगह'), { size: 16, role: 'accent', at: 1.8 });
      },
      [],
    ),
  ],
};

const flood: Lesson = {
  id: 'hindi-ch11-flood',
  section: 'poem',
  title: cap('Like a river and a cloud', 'नदी और बादल की तरह'),
  steps: [
    step(
      'river',
      cap('The poet says Chetak rose like a swelling river. Then he stopped for a moment.', 'कवि कहता है कि चेतक बढ़ती नदी की लहर जैसा उमड़ा। फिर वह पल भर को ठहर गया।'),
      d => {
        thing(d, 'river', { at: [100, 110], size: 60, start: 0 });
        animal(d, 'horse', { at: [250, 196], scale: 0.9, action: 'run', facing: 'left', start: 0.8 });
        d.text([100, 200], cap('river wave', 'नदी की लहर'), { size: 16, role: 'primary', at: 1 });
      },
      [],
    ),
    step(
      'cloud',
      cap('Then he crashed on the enemy army like a terrible, thundering cloud. This is a comparison, called उपमा.', 'फिर वह भयानक बादल की तरह शत्रु की सेना पर गरज पड़ा। यह तुलना है, इसे उपमा कहते हैं।'),
      d => {
        thing(d, 'cloud', { at: [110, 60], size: 40, start: 0 });
        d.line([100, 90], [90, 120], { role: 'accent', stroke: 4, at: 0.6 });
        d.line([90, 120], [110, 120], { role: 'accent', stroke: 4, at: 0.8 });
        d.line([110, 120], [95, 150], { role: 'accent', stroke: 4, at: 1.0 });
        d.text([110, 178], cap('like a cloud', 'बादल-सा'), { size: 16, role: 'primary', at: 1.2 });
        ground(d);
        for (let i = 0; i < 3; i++) {
          person(d, { at: [210 + i * 32, 196], pose: 'stand', look: 'boy', height: 60, facing: 'left', start: 1.4 + i * 0.1 });
        }
      },
      ['cloud', 'army'],
      chk(
        cap('Chetak is compared to what?', 'चेतक की तुलना किससे की गई है?'),
        [cap('A cloud', 'बादल'), cap('A mountain', 'पहाड़'), cap('A tree', 'पेड़')],
        0,
        cap('The line says "बादल-सा": like a cloud.', 'पंक्ति में "बादल-सा" है, यानी बादल जैसा।'),
      ),
    ),
    step(
      'stunned',
      cap('The spear fell and the quiver fell. The enemy was stunned by the horse\'s speed. "दंग" means amazed.', 'भाला गिर गया, तरकश गिर गया। शत्रु घोड़े का रंग देखकर दंग रह गया। "दंग" यानी हैरान।'),
      d => {
        ground(d);
        glyph(d, spear, { at: [110, 186], size: 35, rotate: 80, start: 0 });
        glyph(d, quiver, { at: [190, 175], size: 22, rotate: 80, start: 0.6 });
        person(d, { at: [260, 196], pose: 'armsUp', look: 'boy', height: 100, facing: 'left', start: 1.2 });
        d.text([250, 60], '!', { size: 28, role: 'accent', at: 1.6 });
        d.text([150, 60], cap('stunned', 'दंग'), { size: 18, role: 'primary', at: 1.8 });
      },
      ['enemy'],
    ),
  ],
};

const poet: Lesson = {
  id: 'hindi-ch11-poet',
  section: 'poem',
  title: cap('The poet and the title', 'कवि और शीर्षक'),
  steps: [
    step(
      'poet',
      cap(`The poet is ${FACTS.poet} (${FACTS.born} to ${FACTS.died}). His book "${FACTS.work}" came out in ${FACTS.year}.`, `कवि ${FACTS.poet} (${FACTS.born}–${FACTS.died}) हैं। उनकी पुस्तक "${FACTS.work}" सन ${FACTS.year} में छपी।`),
      d => {
        d.line([40, 110], [280, 110], { role: 'grid', at: 0 });
        ([[FACTS.born, 40], [FACTS.year, 130], [FACTS.died, 280]] as Array<[number, number]>).forEach(([yr, x], i) => {
          d.circle([x, 110], 6, { role: i === 1 ? 'accent' : 'primary', at: 0.3 + i * 0.4 });
          d.text([x, 90], String(yr), { size: 16, at: 0.4 + i * 0.4 });
        });
        d.text([40, 145], cap('born', 'जन्म'), { size: 14, at: 0.5 });
        d.text([130, 145], cap('book', 'पुस्तक'), { size: 14, role: 'accent', at: 0.9 });
        d.text([270, 145], cap('died', 'मृत्यु'), { size: 14, at: 1.3 });
      },
    ),
    step(
      'title',
      cap('This poem is one part of "हल्दीघाटी". The book gave it the name "चेतक की वीरता". You can think of your own title.', 'यह कविता "हल्दीघाटी" का एक अंश है। पुस्तक ने इसे "चेतक की वीरता" नाम दिया। आप अपना शीर्षक भी सोच सकते हैं।'),
      d => {
        d.rect([60, 50], [260, 150], { role: 'primary', at: 0 });
        d.text([160, 90], 'हल्दीघाटी', { size: 20, at: 0.4 });
        d.line([160, 110], [160, 140], { role: 'accent', stroke: 3, at: 0.8 });
        d.text([160, 170], cap('Chetak ki Veerta', 'चेतक की वीरता'), { size: 18, role: 'accent', at: 1.2 });
      },
    ),
  ],
};

const synonyms: Lesson = {
  id: 'hindi-ch11-synonyms',
  section: 'language',
  title: cap('Words with the same meaning', 'समानार्थी शब्द'),
  steps: [
    step(
      'horse',
      cap('Some words mean the same thing. They are समानार्थी शब्द. हय, अश्व and घोड़ा all mean horse.', 'कुछ शब्दों का अर्थ एक जैसा होता है। इन्हें समानार्थी शब्द कहते हैं। हय, अश्व और घोड़ा का अर्थ एक है।'),
      d => {
        animal(d, 'horse', { at: [160, 130], scale: 0.8 });
        FACTS.horseWords.forEach((w, i) => {
          const x = 70 + i * 90;
          d.line([x, 175], [160, 140], { role: 'grid', at: 0.4 + i * 0.3 });
          d.text([x, 200], w, { size: 20, role: 'primary', at: 0.5 + i * 0.3 });
        });
      },
      ['horse'],
      chk(
        cap('Which word does NOT mean horse?', 'कौन-सा शब्द घोड़े का अर्थ नहीं रखता?'),
        [cap('हय', 'हय'), cap('अश्व', 'अश्व'), cap('करवाल', 'करवाल')],
        2,
        cap('करवाल means sword.', 'करवाल का अर्थ तलवार है।'),
      ),
    ),
    step(
      'sets',
      cap('More sets from the book: हवा, पवन, बयार. रण, युद्ध, समर. आसमान, आकाश, गगन.', 'किताब से और शब्द: हवा, पवन, बयार। रण, युद्ध, समर। आसमान, आकाश, गगन।'),
      d => {
        const rows: Array<[string, string[], Parameters<typeof thing>[1]]> = [
          ['wind', ['हवा', 'पवन', 'बयार'], 'cloud'],
          ['war', ['रण', 'युद्ध', 'समर'], 'goal'],
          ['sky', ['आसमान', 'आकाश', 'गगन'], 'sun'],
        ];
        rows.forEach(([, ws, th], r) => {
          const y = 55 + r * 55;
          thing(d, th, { at: [45, y], size: 14, start: r * 0.8 });
          ws.forEach((w, i) => d.text([110 + i * 75, y + 6], w, { size: 18, role: i === 0 ? 'primary' : 'ink', at: r * 0.8 + 0.3 + i * 0.2 }));
        });
      },
      ['युद्ध', 'battle'],
    ),
    step(
      'odd',
      cap('Find the odd one out. In "रण, तुरंग, युद्ध, समर", तुरंग means horse. The other three mean war.', 'बेमेल शब्द खोजो। "रण, तुरंग, युद्ध, समर" में तुरंग का अर्थ घोड़ा है। बाकी तीन का अर्थ लड़ाई है।'),
      d => {
        const ws = ['रण', 'तुरंग', 'युद्ध', 'समर'];
        ws.forEach((w, i) => {
          const x = 55 + i * 70;
          d.rect([x - 30, 90], [x + 30, 130], { role: i === 1 ? 'accent' : 'primary', stroke: i === 1 ? 4 : 2, dash: i === 1, at: i * 0.3 });
          d.text([x, 118], w, { size: 18, at: i * 0.3 + 0.2 });
        });
        d.text([125, 165], cap('odd one', 'बेमेल'), { size: 16, role: 'accent', at: 1.6 });
        d.line([125, 150], [125, 135], { role: 'accent', stroke: 3, at: 1.6 });
      },
    ),
  ],
};

const rhyme: Lesson = {
  id: 'hindi-ch11-rhyme',
  section: 'language',
  title: cap('Rhyming words', 'तुकांत शब्द'),
  steps: [
    step(
      'tukant',
      cap('Words that end with the same sound are तुकांत. In this poem: निराला with पाला, and कोड़ा with घोड़ा.', 'जिन शब्दों के अंत की ध्वनि एक-सी हो, वे तुकांत हैं। इस कविता में: निराला-पाला, कोड़ा-घोड़ा।'),
      d => {
        FACTS.rhymes.forEach(([a = '', b = ''], i) => {
          const y = 70 + i * 70;
          d.text([85, y], a, { size: 22, at: i * 1 });
          d.text([235, y], b, { size: 22, at: i * 1 + 0.4 });
          d.line([130, y - 6], [190, y - 6], { role: 'primary', stroke: 3, dash: true, at: i * 1 + 0.7 });
        });
        d.text([160, 195], cap('same ending', 'अंत एक-सा'), { size: 16, role: 'accent', at: 2 });
      },
      [],
      chk(
        cap('Which word rhymes with "घोड़ा"?', '"घोड़ा" का तुकांत शब्द कौन-सा है?'),
        [cap('कोड़ा', 'कोड़ा'), cap('हवा', 'हवा'), cap('सवार', 'सवार')],
        0,
        cap('घोड़ा and कोड़ा both end in "ओड़ा".', 'घोड़ा और कोड़ा दोनों का अंत "ोड़ा" है।'),
      ),
    ),
    step(
      'inside',
      cap('Words hide inside words. Inside आसमान you can find आस, समान, मान, सम and आन.', 'शब्द के भीतर शब्द छिपे होते हैं। आसमान के भीतर आस, समान, मान, सम, आन मिलते हैं।'),
      d => {
        d.text([160, 60], 'आसमान', { size: 30, role: 'primary', at: 0 });
        ['आस', 'समान', 'मान', 'सम', 'आन'].forEach((w, i) => {
          const x = 45 + i * 57;
          d.line([160, 80], [x, 135], { role: 'grid', at: 0.5 + i * 0.3 });
          d.text([x, 160], w, { size: 18, at: 0.6 + i * 0.3 });
        });
      },
      [],
    ),
  ],
};

const meaning: Lesson = {
  id: 'hindi-ch11-meaning',
  section: 'language',
  title: cap('What the lines mean', 'पंक्तियों का भावार्थ'),
  steps: [
    step(
      'hawa-pala',
      cap('"पड़ गया हवा को पाला था" means the wind met its match in Chetak. It is as if the wind and Chetak were racing.', '"पड़ गया हवा को पाला था" का अर्थ है कि हवा को चेतक जैसा प्रतिद्वंदी मिल गया। मानो हवा और चेतक में दौड़ हो रही हो।'),
      d => {
        glyph(d, wind, { at: [100, 100], size: 40, start: 0 });
        animal(d, 'horse', { at: [250, 190], scale: 0.9, action: 'run', facing: 'left', start: 0.5 });
        d.text([160, 40], cap('A race', 'दौड़ की होड़'), { size: 18, role: 'primary', at: 1 });
      },
      ['race'],
    ),
    step(
      'aasman',
      cap('"या आसमान पर घोड़ा था" means Chetak ran so high and fast over the enemy that he seemed to run in the sky.', '"या आसमान पर घोड़ा था" का अर्थ है कि चेतक शत्रुओं के ऊपर से ऐसे दौड़ा जैसे आसमान में दौड़ रहा हो।'),
      d => {
        thing(d, 'cloud', { at: [70, 60], size: 24 });
        thing(d, 'cloud', { at: [260, 55], size: 24 });
        animal(d, 'horse', { at: [160, 120], scale: 0.9, action: 'jump', start: 0.4 });
        for (let i = 0; i < 4; i++) {
          person(d, { at: [80 + i * 55, 200], pose: 'stand', look: 'boy', height: 50, start: 1 + i * 0.1 });
        }
      },
      [],
      chk(
        cap('In the book, what does "आसमान पर घोड़ा" show?', 'पुस्तक में "आसमान पर घोड़ा" क्या दिखाता है?'),
        [cap('Chetak ran very fast and high', 'चेतक बहुत तेज़ और ऊँचा दौड़ा'), cap('Chetak fell from the sky', 'चेतक आसमान से गिरा')],
        0,
        cap('It is a way of showing his great speed.', 'यह उसकी बहुत तेज़ गति दिखाने का तरीका है।'),
      ),
    ),
    step(
      'message',
      cap('The poem praises loyalty and courage. Chetak understood his master and was never afraid.', 'कविता वफादारी और साहस की प्रशंसा करती है। चेतक अपने स्वामी को समझता था और कभी नहीं डरा।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'stand', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [215, 196], scale: 1, facing: 'left' });
        d.text([160, 50], cap('trust and courage', 'भरोसा और साहस'), { size: 16, role: 'primary', at: 1.2 });
      },
      ['bold'],
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  subject: 'hindi',
  number: 11,
  topicId: 'class6.hindi.11',
  title: { en: 'The Bravery of Chetak', hi: 'चेतक की वीरता' },
  sections: [
    { id: 'poem', title: cap('The poem in pictures', 'कविता चित्रों में'), ref: '11' },
    { id: 'language', title: cap('Words and meanings', 'शब्द और अर्थ'), ref: '11' },
  ],
  lessons: [meet, speed, weapons, flood, poet, synonyms, rhyme, meaning],
};
