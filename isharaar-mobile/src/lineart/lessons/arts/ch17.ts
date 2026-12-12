/**
 * Class 6 Arts, chapter 17: Let's Design (आइए, डिजाइन बनाएँ), stage craft 1. Book: Class_6_Books/Arts/fhkr117.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch17-`. Test: __tests__/lineart/arts/chapter17.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arrow, badge, c, face, lbl } from '@/lineart/gen/arts/ch15-18-kit';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Facts the book gives in this chapter (the chapter test checks them). */
export const FACTS = {
  makeupReasons: 5,
  makeupTypes: 5,
  costumeFactors: 6,
  costumeElements: 4,
  stageParts: 4,
  stageAreas: 9,
  storyParts: 3,
  /** Stage areas: abbreviation, English name. */
  areas: ['UR', 'UC', 'UL', 'CR', 'C', 'CL', 'DR', 'DC', 'DL'],
} as const;

const sections = [
  { id: 'makeup', title: c('Make-up', 'रूप-सज्जा'), ref: '17' },
  { id: 'costume', title: c('Costume', 'वस्त्र-विन्यास'), ref: '17' },
  { id: 'design', title: c('Let us design', 'आइए, अभिकल्पन करें'), ref: '17' },
  { id: 'stage', title: c('The stage', 'मंच'), ref: '17' },
  { id: 'script', title: c('Script writing', 'आलेख लिखना'), ref: '17' },
];

/** A numbered list of short lines on the left, optionally with a small icon drawn by `icon`. */
function list(d: Draw, items: Array<[Bi, Bi?]>, y0 = 44, gap = 52): void {
  items.forEach(([t, sub], i) => {
    const y = y0 + i * gap;
    badge(d, [44, y], i + 1, { at: i * 0.8 });
    d.text([66, y + 5], t, { size: 15, anchor: 'start', stroke: 3, at: 0.3 + i * 0.8 });
    if (sub) d.text([66, y + 24], sub, { size: 12, anchor: 'start', at: 0.6 + i * 0.8 });
  });
}

type Mk = 'plain' | 'old' | 'horns' | 'fantasy' | 'mime';

/** A face with make-up marks of one kind. */
function makeFace(d: Draw, at: Pt, r: number, kind: Mk, o: { at?: number } = {}): void {
  const [x, y] = at;
  const t = o.at ?? d.t;
  face(d, at, r, kind === 'mime' ? 'calm' : 'smile', { at: t });
  if (kind === 'old') {
    d.line([x - r * 0.6, y - r * 0.6], [x + r * 0.6, y - r * 0.6], { at: t + 0.3, dur: 0.3 });
    d.line([x - r * 0.5, y - r * 0.45], [x + r * 0.5, y - r * 0.45], { at: t + 0.4, dur: 0.3 });
    d.line([x - r * 0.9, y + r * 0.1], [x - r * 0.6, y + r * 0.3], { at: t + 0.5, dur: 0.3 });
  }
  if (kind === 'horns') {
    d.path([[x - r * 0.6, y - r * 0.8], [x - r * 0.9, y - r * 1.5], [x - r * 0.2, y - r * 0.95]], { at: t + 0.3, dur: 0.3, stroke: 3 });
    d.path([[x + r * 0.6, y - r * 0.8], [x + r * 0.9, y - r * 1.5], [x + r * 0.2, y - r * 0.95]], { at: t + 0.4, dur: 0.3, stroke: 3 });
  }
  if (kind === 'fantasy') {
    thing(d, 'star', { at: [x - r * 0.5, y + r * 0.35], size: r * 0.25, start: t + 0.3 });
    thing(d, 'star', { at: [x + r * 0.5, y + r * 0.35], size: r * 0.25, start: t + 0.4 });
    d.line([x - r * 0.3, y - r * 0.8], [x + r * 0.3, y - r * 0.8], { at: t + 0.5, dur: 0.3, dash: true });
  }
  if (kind === 'mime') {
    d.circle(at, r * 0.8, { dash: true, at: t + 0.3, dur: 0.4 });
  }
}

const makeupWhy: Lesson = {
  id: 'arts-ch17-makeup-why',
  section: 'makeup',
  title: c('Why actors wear make-up', 'अभिनेता रूप-सज्जा क्यों करते हैं'),
  steps: [
    step(
      'first',
      c('We notice a face first. So an actor on stage must first look believable. Make-up is planned for each role.', 'सबसे पहले हमारा ध्यान चेहरे पर जाता है। इसलिए अभिनेता को मंच पर विश्वसनीय दिखना चाहिए। रूप-सज्जा भूमिका के अनुसार होती है।'),
      d => {
        makeFace(d, [90, 100], 40, 'plain');
        arrow(d, [145, 100], [185, 100], { at: 1 });
        makeFace(d, [235, 100], 40, 'old', { at: 1.4 });
        lbl(d, [90, 170], 'actor', 'अभिनेता', { at: 0.6 });
        lbl(d, [235, 170], 'the role', 'भूमिका', { at: 1.8 });
      },
      ['actor', 'face', 'character', 'stage'],
    ),
    step(
      'reasons-a',
      c('Make-up helps in three ways. The audience sees feelings from far. The actor becomes a character. The eyes and face stand out.', 'रूप-सज्जा से तीन लाभ हैं। दर्शकों को दूर से भाव दिखते हैं। अभिनेता पात्र में ढलता है। आँखें और चेहरा उभरते हैं।'),
      d => {
        list(d, [
          [c('Seen from far', 'दूर से दृश्यता')],
          [c('Becomes the character', 'पात्र रूपांतरण')],
          [c('Shows face feelings', 'चेहरे के भाव उभरें')],
        ], 52, 50);
      },
      ['audience', 'actor', 'expression'],
    ),
    step(
      'reasons-b',
      c('Stage light is strong and can make skin look pale. Make-up balances it. Make-up also fits the style or period of a play.', 'मंच की तेज रोशनी चेहरा फीका कर सकती है। रूप-सज्जा संतुलन बनाती है। यह नाटक की शैली और काल के अनुरूप भी होती है।'),
      d => {
        thing(d, 'sun', { at: [90, 70], size: 20 });
        lbl(d, [90, 120], 'strong light', 'तेज रोशनी', { at: 0.6 });
        makeFace(d, [230, 80], 34, 'plain', { at: 1 });
        lbl(d, [230, 140], 'balance', 'संतुलन', { at: 1.6 });
        d.text([160, 192], c('5 reasons in all', 'कुल 5 कारण'), { size: 15, stroke: 3, at: 2.2 });
      },
      ['light', 'stage', 'actor'],
      {
        question: c('Why is make-up used under strong stage light?', 'तेज मंच-प्रकाश में रूप-सज्जा क्यों की जाती है?'),
        options: [c('To stop the face looking pale', 'चेहरे को फीका दिखने से बचाने के लिए'), c('To hide from the audience', 'दर्शकों से छिपने के लिए')],
        answer: 0,
        why: c('Strong light can wash out the natural skin colour.', 'तेज रोशनी त्वचा का प्राकृतिक रंग फीका कर सकती है।'),
      },
    ),
  ],
};

const makeupTypes: Lesson = {
  id: 'arts-ch17-makeup-types',
  section: 'makeup',
  title: c('Kinds of make-up', 'रूप-सज्जा के प्रकार'),
  steps: [
    step(
      'a',
      c('Straight make-up shows simple basic features. Character make-up shows age, job or nature. Special effects add things like scars or horns.', 'साधारण रूप-सज्जा सरल विशेषताएँ दिखाती है। चरित्र रूप-सज्जा आयु और पेशा। विशेष प्रभाव में घाव या सींग जैसी चीज़ें जुड़ती हैं।'),
      d => {
        const k: Array<[Mk, Bi]> = [['plain', c('simple', 'साधारण')], ['old', c('character', 'चरित्र')], ['horns', c('special effects', 'विशेष प्रभाव')]];
        k.forEach(([m, t], i) => {
          makeFace(d, [62 + i * 98, 100], 30, m, { at: i * 0.8 });
          d.text([62 + i * 98, 170], t, { size: 13, stroke: 2.5, at: 0.6 + i * 0.8 });
        });
      },
      ['face', 'actor', 'character'],
    ),
    step(
      'b',
      c('Fantasy make-up makes new strange characters with modern colours. Mime or pattern make-up is an attractive, plain face cover.', 'काल्पनिक रूप-सज्जा आधुनिक रंगों से अनोखे पात्र बनाती है। माइम या पैटर्न रूप-सज्जा एक आकर्षक, तटस्थ फेस कवर है।'),
      d => {
        const k: Array<[Mk, Bi]> = [['fantasy', c('fantasy', 'काल्पनिक')], ['mime', c('mime', 'माइम')]];
        k.forEach(([m, t], i) => {
          makeFace(d, [95 + i * 130, 100], 36, m, { at: i * 0.8 });
          d.text([95 + i * 130, 170], t, { size: 15, stroke: 3, at: 0.6 + i * 0.8 });
        });
      },
      ['face', 'actor'],
      {
        question: c('Which make-up adds scars or horns?', 'कौन-सी रूप-सज्जा घाव या सींग जोड़ती है?'),
        options: [c('Special effects', 'विशेष प्रभाव'), c('Simple make-up', 'साधारण रूप-सज्जा'), c('Mime make-up', 'माइम रूप-सज्जा')],
        answer: 0,
        why: c('Special effects add scars, marks or horns.', 'विशेष प्रभाव में घाव, धब्बे या सींग जुड़ते हैं।'),
      },
    ),
    step(
      'room',
      c('The make-up room is also called the green room. It should have good light and fresh air.', 'रूप-सज्जा कक्ष को ग्रीन कक्ष भी कहते हैं। उसमें अच्छी रोशनी और हवा होनी चाहिए।'),
      d => {
        d.rect([60, 50], [260, 190], { stroke: 3 });
        thing(d, 'sun', { at: [110, 100], size: 18, start: 0.6 });
        lbl(d, [110, 140], 'light', 'रोशनी', { at: 1 });
        d.rect([170, 80], [230, 130], { at: 1.2, stroke: 2.5 });
        lbl(d, [200, 150], 'window, air', 'खिड़की, हवा', { at: 1.6 });
        lbl(d, [160, 40], 'green room', 'ग्रीन कक्ष', { at: 0.2, size: 16 });
      },
      ['stage', 'light', 'actor'],
    ),
  ],
};

const costumeWhy: Lesson = {
  id: 'arts-ch17-costume-why',
  section: 'costume',
  title: c('Why costume matters', 'वस्त्र-विन्यास क्यों जरूरी है'),
  steps: [
    step(
      'places',
      c('We wear different clothes at different times: at home, at school, in the temple, and at night.', 'हम अलग अवसरों पर अलग कपड़े पहनते हैं: घर में, स्कूल में, मंदिर में और रात में।'),
      d => {
        const p: Bi[] = [c('home', 'घर'), c('school', 'स्कूल'), c('temple', 'मंदिर'), c('night', 'रात')];
        p.forEach((t, i) => {
          const x = 52 + i * 72;
          front(d, { at: [x, 160], pose: 'stand', height: 70, start: i * 0.6 });
          d.text([x, 192], t, { size: 14, at: 0.3 + i * 0.6 });
        });
      },
      ['cloth', 'school', 'festival'],
    ),
    step(
      'actor',
      c('An actor wears different clothes for different characters. This helps the audience understand and know the character.', 'अभिनेता हर पात्र के लिए अलग वस्त्र पहनता है। इससे दर्शकों को पात्र को समझने और पहचानने में मदद मिलती है।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', look: 'adult', height: 110 });
        lbl(d, [90, 44], 'king', 'राजा', { at: 0.6 });
        front(d, { at: [230, 196], pose: 'wave', look: 'girl', height: 90, start: 1 });
        lbl(d, [230, 70], 'child', 'बालक', { at: 1.6 });
      },
      ['actor', 'character', 'apparel garment'],
    ),
  ],
};

const factors: Lesson = {
  id: 'arts-ch17-costume-choose',
  section: 'costume',
  title: c('Choosing the costume', 'वस्त्र कैसे चुनें'),
  steps: [
    step(
      'a',
      c('A costume depends on the gender of the character, the age of the character, and the time of the play.', 'वस्त्र चरित्र के जेंडर, उसकी आयु और नाटक के समय पर निर्भर करते हैं।'),
      d => {
        list(d, [
          [c('Gender', 'जेंडर'), c('men and women dress differently', 'पुरुषों और महिलाओं के कपड़े अलग')],
          [c('Age', 'आयु'), c('different ages, different clothes', 'अलग आयु, अलग कपड़े')],
          [c('Time of the play', 'नाटक का समय'), c('no jeans in Shivaji\'s time', 'शिवाजी के समय जींस नहीं')],
        ], 52, 56);
      },
      ['character', 'apparel garment'],
    ),
    step(
      'b',
      c('It also depends on the place of the story, the job of the character, and the nature of the character.', 'यह कहानी के स्थान, पात्र के व्यवसाय और पात्र की विशेषताओं पर भी निर्भर करता है।'),
      d => {
        list(d, [
          [c('Place', 'भौगोलिक स्थान'), c('Karnataka dress is not Bengal dress', 'कर्नाटक और बंगाल का पहनावा अलग')],
          [c('Job', 'व्यवसाय'), c('police, lawyer, doctor', 'पुलिस, वकील, डॉक्टर')],
          [c('Nature', 'विशेषताएँ'), c('dirty or clean clothes', 'गंदे या स्वच्छ वस्त्र')],
        ], 52, 56);
      },
      ['character', 'place', 'apparel garment'],
      {
        question: c('How many things decide a costume in the book?', 'पुस्तक में वस्त्र तय करने वाली कितनी बातें हैं?'),
        options: [c(String(FACTS.costumeFactors), String(FACTS.costumeFactors)), c('2', '2'), c('10', '10')],
        answer: 0,
        why: c('Gender, age, time, place, job and nature: six.', 'जेंडर, आयु, समय, स्थान, व्यवसाय और विशेषता: छह।'),
      },
    ),
  ],
};

const elements: Lesson = {
  id: 'arts-ch17-costume-elements',
  section: 'costume',
  title: c('Cloth, colour, pattern and styling', 'कपड़ा, रंग, पैटर्न और स्टाइलिंग'),
  steps: [
    step(
      'cloth-colour',
      c('Cloth must suit the time and place. Colour shows time, meaning and culture: dark colours for bad characters, no red at a funeral.', 'वस्त्र समय और स्थान के अनुकूल हों। रंग समय, अर्थ और संस्कृति दिखाते हैं: नकारात्मक पात्रों के लिए गहरे रंग।'),
      d => {
        list(d, [
          [c('Cloth', 'वस्त्र या सामग्री'), c('match the time and place', 'समय और स्थान से मेल')],
          [c('Colour', 'रंग'), c('time, meaning, culture', 'काल, अर्थ, संस्कृति')],
        ], 70, 60);
        thing(d, 'palette', { at: [250, 100], size: 26, start: 1.6 });
      },
      ['cloth', 'paint', 'culture'],
    ),
    step(
      'pattern-style',
      c('Patterns can be royal, tribal or village. Styling is the extra things: jewellery, crown, dupatta, belt, bag, glasses.', 'पैटर्न राजसी, जनजातीय या ग्रामीण हो सकते हैं। स्टाइलिंग में आभूषण, मुकुट, दुपट्टा, बेल्ट, बैग, चश्मा आते हैं।'),
      d => {
        list(d, [
          [c('Pattern', 'विन्यास और पद्धति'), c('royal, tribal, village', 'राजसी, जनजातीय, ग्रामीण')],
          [c('Styling', 'स्टाइलिंग'), c('jewellery, crown, belt, bag', 'आभूषण, मुकुट, बेल्ट, बैग')],
        ], 70, 60);
        thing(d, 'bag', { at: [250, 100], size: 24, start: 1.6 });
      },
      ['decoration', 'traditional', 'actor'],
      {
        question: c('What is "styling" in costume?', 'वस्त्र-विन्यास में “स्टाइलिंग” क्या है?'),
        options: [c('Extra things like a crown or belt', 'मुकुट या बेल्ट जैसी अतिरिक्त चीज़ें'), c('The stage floor', 'मंच का फर्श')],
        answer: 0,
        why: c('Styling means jewellery, crown, dupatta, belt, bag, glasses.', 'स्टाइलिंग यानी आभूषण, मुकुट, दुपट्टा, बेल्ट, बैग, चश्मा।'),
      },
    ),
  ],
};

const design: Lesson = {
  id: 'arts-ch17-design',
  section: 'design',
  title: c('Design a character', 'पात्र का अभिकल्पन करें'),
  steps: [
    step(
      'plan',
      c('The first step of design is a plan, drawn as a sketch. Make a make-up plan: draw the hair, crown or headgear on a face.', 'डिजाइन का पहला चरण योजना है, जो रेखाचित्र से बनती है। रूप-सज्जा योजना: चेहरे पर बाल, मुकुट या सिर का पहनावा बनाएँ।'),
      d => {
        face(d, [100, 110], 42, 'calm');
        d.path([[62, 90], [70, 50], [100, 36], [130, 50], [138, 90]], { at: 1, stroke: 3 });
        lbl(d, [100, 40 - 12], 'hair, crown', 'बाल, मुकुट', { at: 1.6 });
        d.text([230, 100], c('real person:', 'असली व्यक्ति:'), { size: 14, at: 2 });
        d.text([230, 124], c('Gandhi ji, Subhash Bose', 'गांधी जी, सुभाष बोस'), { size: 12, at: 2.4 });
      },
      ['character', 'face', 'creative'],
    ),
    step(
      'costume',
      c('Next, plan the costume for the same character. Think of the time, the work and the colours. You can cut and paste cloth pieces.', 'अब उसी पात्र का वस्त्र-विन्यास बनाएँ। समय, कार्य और रंगों का ध्यान रखें। कपड़े के टुकड़े काटकर चिपका सकते हैं।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 120 });
        d.text([220, 100], c('time', 'समय'), { size: 14, at: 1 });
        d.text([220, 124], c('work', 'कार्य'), { size: 14, at: 1.4 });
        d.text([220, 148], c('colours', 'रंग'), { size: 14, at: 1.8 });
      },
      ['character', 'cloth', 'paint'],
    ),
  ],
};

const stage: Lesson = {
  id: 'arts-ch17-stage',
  section: 'stage',
  title: c('The stage', 'मंच'),
  steps: [
    step(
      'word',
      c('The stage is the place where you perform a play. The word "theatre" comes from the Greek place "theatron".', 'मंच वह स्थान है जहाँ नाटक प्रस्तुत होता है। रंगमंच शब्द ग्रीक स्थल “थिएट्रॉन” से बना है।'),
      d => {
        d.rect([60, 120], [260, 160], { stroke: 3 });
        front(d, { at: [160, 120], pose: 'armsUp', height: 56, start: 0.6 });
        lbl(d, [160, 190], 'stage', 'मंच', { at: 1, size: 16 });
        d.text([160, 38], c('theatre ← theatron', 'रंगमंच ← थिएट्रॉन'), { size: 15, stroke: 3, at: 1.4 });
      },
      ['stage', 'theatre', 'play'],
    ),
    step(
      'light',
      c('Long ago plays were in daylight or by oil lamps. Electric bulbs let us control light. Plays moved indoors: no hot sun, cold wind or rain.', 'पहले नाटक दिन की धूप या तेल के दीयों में होते थे। बिजली के बल्बों से प्रकाश नियंत्रित हुआ। नाटक भवन के भीतर होने लगे।'),
      d => {
        thing(d, 'diya', { at: [80, 100], size: 22 });
        lbl(d, [80, 150], 'oil lamp', 'तेल का दीया', { at: 0.6 });
        arrow(d, [125, 100], [175, 100], { at: 1 });
        thing(d, 'house', { at: [240, 130], size: 30, start: 1.6 });
        lbl(d, [240, 160], 'indoors', 'भवन के भीतर', { at: 2 });
      },
      ['light', 'stage', 'theatre'],
    ),
  ],
};

/** The stage seen from above: audience below. */
function plan(d: Draw, show: { wings?: number; apron?: number; pros?: number; cyc?: number }): void {
  d.rect([70, 54], [250, 150], { stroke: 3 });
  d.text([160, 200], c('audience', 'दर्शक'), { size: 14, at: 0.1 });
  if (show.wings !== undefined) {
    d.rect([30, 54], [70, 150], { at: show.wings, stroke: 2.5, dash: true });
    d.rect([250, 54], [290, 150], { at: show.wings + 0.3, stroke: 2.5, dash: true });
    d.text([50, 108], c('wing', 'विंग'), { size: 12, at: show.wings + 0.5 });
    d.text([270, 108], c('wing', 'विंग'), { size: 12, at: show.wings + 0.5 });
  }
  if (show.apron !== undefined) {
    d.path([[90, 150], [100, 172], [220, 172], [230, 150]], { at: show.apron, stroke: 3 });
    d.text([160, 167], c('apron', 'एप्रन'), { size: 12, at: show.apron + 0.4 });
  }
  if (show.pros !== undefined) {
    d.line([70, 150], [250, 150], { at: show.pros, stroke: 5 });
    d.text([160, 138], c('proscenium', 'प्रोसीनियम'), { size: 13, at: show.pros + 0.4 });
  }
  if (show.cyc !== undefined) {
    d.line([70, 54], [250, 54], { at: show.cyc, stroke: 5, dash: true });
    d.text([160, 42], c('cyclorama', 'साइक्लोरामा'), { size: 13, at: show.cyc + 0.4 });
  }
}

const parts: Lesson = {
  id: 'arts-ch17-stage-parts',
  section: 'stage',
  title: c('Parts of the stage', 'मंच के प्रमुख भाग'),
  steps: [
    step(
      'wings-apron',
      c('Side wings are on both sides of the stage. Actors go on and off through them. The apron is the curved part that comes out to the audience.', 'साइड विंग्स मंच के दोनों ओर होते हैं। कलाकार इनसे आते-जाते हैं। एप्रन मंच से आगे दर्शकों की ओर निकला घुमावदार भाग है।'),
      d => plan(d, { wings: 0.4, apron: 1.8 }),
      ['stage', 'actor', 'audience'],
    ),
    step(
      'pros-cyc',
      c('The proscenium is the frame at the front of the stage. The cyclorama is a big light cloth on the back wall. It shows sky or sunrise.', 'प्रोसीनियम मंच के आगे लगा फ्रेम है। साइक्लोरामा पिछली दीवार पर बड़ा हल्का कपड़ा है, जिस पर आकाश या सूर्योदय दिखता है।'),
      d => plan(d, { wings: 0, apron: 0, pros: 0.6, cyc: 1.8 }),
      ['stage', 'theatre'],
      {
        question: c('Where is the cyclorama?', 'साइक्लोरामा कहाँ होता है?'),
        options: [c('On the back wall', 'पिछली दीवार पर'), c('At the front edge', 'आगे के किनारे पर'), c('On the sides', 'दोनों ओर')],
        answer: 0,
        why: c('The cyclorama is a large cloth on the back wall of the stage.', 'साइक्लोरामा मंच की पिछली दीवार पर लगा बड़ा कपड़ा है।'),
      },
    ),
  ],
};

const areas: Lesson = {
  id: 'arts-ch17-stage-areas',
  section: 'stage',
  title: c('Areas of the stage', 'मंच के क्षेत्र'),
  steps: [
    step(
      'grid',
      c('The stage is divided into nine areas. Up is the back, down is near the audience. Right and left are the actor\'s own right and left.', 'मंच नौ भागों में बँटा है। अप (ऊपर) पीछे है, डाउन (नीचे) दर्शकों के पास। दायाँ-बायाँ कलाकार का अपना है।'),
      d => {
        const g = [['UR', 'UC', 'UL'], ['CR', 'C', 'CL'], ['DR', 'DC', 'DL']];
        g.forEach((row, r) =>
          row.forEach((t, k) => {
            const x = 60 + k * 66;
            const y = 36 + r * 48;
            d.rect([x, y], [x + 66, y + 48], { stroke: 2.5, at: (r * 3 + k) * 0.25 });
            d.text([x + 33, y + 30], t, { size: 16, stroke: 3, at: 0.2 + (r * 3 + k) * 0.25 });
          }),
        );
        d.text([160, 202], c('audience', 'दर्शक'), { size: 14, at: 2.6 });
        d.text([30, 60], c('back', 'पीछे'), { size: 12, at: 2.8, anchor: 'start' });
      },
      ['stage', 'actor', 'audience'],
    ),
    step(
      'names',
      c('C is centre. U is up, D is down. R is right, L is left. So DR means down right, and UL means up left.', 'सी का अर्थ सेंटर। यू अप, डी डाउन। आर राइट, एल लेफ्ट। तो डी. आर. डाउन राइट और यू. एल. अप लेफ्ट है।'),
      d => {
        list(d, [
          [c('C = centre', 'C = सेंटर')],
          [c('U = up (back)', 'U = अप (पीछे)')],
          [c('D = down (front)', 'D = डाउन (आगे)')],
          [c('R = right, L = left', 'R = राइट, L = लेफ्ट')],
        ], 44, 44);
      },
      ['stage', 'actor'],
      {
        question: c('What does DR mean?', 'डी. आर. (DR) का क्या अर्थ है?'),
        options: [c('Down right', 'डाउन राइट'), c('Up left', 'अप लेफ्ट'), c('Down left', 'डाउन लेफ्ट')],
        answer: 0,
        why: c('D is down and R is right: down right.', 'D डाउन और R राइट: डाउन राइट।'),
      },
    ),
  ],
};

const script: Lesson = {
  id: 'arts-ch17-script',
  section: 'script',
  title: c('Story, play and script', 'कहानी, नाटक और आलेख'),
  steps: [
    step(
      'circle',
      c('Story circle: sit in a circle. The teacher says the first line. Each child adds one line. Listen to the last line, then go on.', 'कहानी का घेरा: गोले में बैठें। शिक्षक पहला वाक्य बोलते हैं। हर बच्चा एक पंक्ति जोड़ता है। पिछला वाक्य सुनकर आगे बढ़ें।'),
      d => {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          d.circle([160 + 60 * Math.cos(a), 110 + 60 * Math.sin(a)], 11, { at: i * 0.4, dur: 0.3, stroke: 3 });
        }
        d.text([160, 116], c('one line each', 'एक-एक पंक्ति'), { size: 14, at: 2.6 });
      },
      ['narrative', 'play', 'child'],
    ),
    step(
      'story-talk',
      c('A story is written as a telling of events in order. A conversation is talk between two or more people. A play script is written as conversation.', 'कहानी घटनाओं का क्रमवार वर्णन है। वार्तालाप दो या अधिक लोगों की बातचीत है। नाटक का आलेख बातचीत के रूप में होता है।'),
      d => {
        thing(d, 'book', { at: [80, 100], size: 28 });
        lbl(d, [80, 150], 'story: a telling', 'कहानी: वर्णन', { at: 0.6 });
        person(d, { at: [190, 190], pose: 'say', look: 'adult', height: 80, start: 1 });
        person(d, { at: [270, 190], pose: 'say', look: 'woman', height: 80, facing: 'left', start: 1.4 });
        lbl(d, [230, 70], 'script: talk', 'आलेख: बातचीत', { at: 1.8 });
      },
      ['script', 'dialogue', 'narrative'],
      {
        question: c('A play script is written like what?', 'नाटक का आलेख किसके रूप में लिखा होता है?'),
        options: [c('A conversation', 'बातचीत'), c('A list of numbers', 'संख्याओं की सूची')],
        answer: 0,
        why: c('A script is conversation. A story is a telling.', 'आलेख बातचीत होता है। कहानी वर्णन होती है।'),
      },
    ),
    step(
      'shop',
      c('Write a simple talk between a shopkeeper and a customer. Each speaks in turn: Customer, Shopkeeper, Customer, Shopkeeper.', 'दुकानदार और ग्राहक की साधारण बातचीत लिखें। बारी-बारी से बोलें: ग्राहक, दुकानदार, ग्राहक, दुकानदार।'),
      d => {
        ['Customer', 'Shopkeeper', 'Customer', 'Shopkeeper'].forEach((n, i) => {
          const hi = i % 2 === 0 ? 'ग्राहक' : 'दुकानदार';
          const y = 40 + i * 40;
          d.text([30, y + 6], { en: n + ':', hi: hi + ':' }, { size: 14, anchor: 'start', stroke: 3, at: i * 0.7 });
          d.line([150, y + 10], [285, y + 10], { at: 0.3 + i * 0.7, dash: true });
        });
      },
      ['shopkeeper', 'customer', 'dialogue', 'script'],
    ),
    step(
      'parts',
      c('A story or script has three parts: beginning, middle and end. Conflict, a problem between characters, moves the story on.', 'कहानी या आलेख के तीन भाग हैं: आरंभ, मध्य और अंत। द्वंद्व, यानी पात्रों के बीच समस्या, कहानी को आगे ले जाता है।'),
      d => {
        const k: Array<[Bi, Bi]> = [
          [c('Beginning', 'आरंभ'), c('who, where, when', 'कौन, कहाँ, कब')],
          [c('Middle', 'मध्य'), c('the problem', 'समस्या')],
          [c('End', 'अंत'), c('is it solved?', 'हल हुई?')],
        ];
        k.forEach(([a, b], i) => {
          const x = 60 + i * 100;
          d.rect([x - 44, 60], [x + 44, 150], { stroke: 3, at: i * 0.8 });
          d.text([x, 100], a, { size: 15, stroke: 3, at: 0.3 + i * 0.8 });
          d.text([x, 124], b, { size: 12, at: 0.6 + i * 0.8 });
        });
        d.text([160, 190], c('conflict moves the story', 'द्वंद्व कहानी बढ़ाता है'), { size: 14, at: 2.8 });
      },
      ['conflict', 'problem', 'narrative', 'character'],
      {
        question: c('How many main parts does a story have?', 'कहानी के कितने प्रमुख भाग हैं?'),
        options: [c(String(FACTS.storyParts), String(FACTS.storyParts)), c('5', '5'), c('9', '9')],
        answer: 0,
        why: c('Beginning, middle and end.', 'आरंभ, मध्य और अंत।'),
      },
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  subject: 'arts',
  number: 17,
  topicId: 'class6.arts.17',
  title: { en: "Let's Design", hi: 'आइए, डिजाइन बनाएँ' },
  sections,
  lessons: [makeupWhy, makeupTypes, costumeWhy, factors, elements, design, stage, parts, areas, script],
};
