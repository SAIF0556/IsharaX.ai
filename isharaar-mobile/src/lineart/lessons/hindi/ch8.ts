/**
 * Class 6 Hindi, chapter 8: Sattriya and Bihu Dances (सत्रिया और बिहू नृत्य). Book: Class_6_Books/Hindi/fhml108.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch8-`. Test: __tests__/lineart/hindi/chapter8.test.ts.
 *
 * The chapter is a travel essay (Jaya Mehta): Angela and her family go from London to Assam, see Bihu in a
 * village, then Sattriya at a satra. The lessons follow the essay's order, then its language pages.
 */
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, b, card, lab, plane } from '@/lineart/gen/hindi/ch8-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Facts of the essay that the pictures, the checks and the test share. */
export const FACTS = {
  /** Angela's route (the book: London to New Delhi to Guwahati). */
  route: ['London', 'New Delhi', 'Guwahati'],
  /** The mother had one month for the film, and the school added one week to the spring holiday. */
  filmMonths: 1,
  extraWeeks: 1,
  /** Bihu is held three times a year; the month of each, as the book gives them. */
  bihu: [
    { name: b('Rongali or Bohag', 'रोंगाली या बोहाग'), month: b('April', 'अप्रैल') },
    { name: b('Bhogali or Magh', 'भोगाली या माघ'), month: b('January', 'जनवरी') },
    { name: b('Kongali or Kati', 'कोंगाली या काटी'), month: b('October', 'अक्तूबर') },
  ],
  /** The girls are both ten years old. */
  age: 10,
  /** The north-east has Assam and seven other states. */
  northEastStates: 8,
  /** A Muga saree lasts about 50 years. */
  mugaYears: 50,
};

const SEC = {
  journey: { id: 'journey', title: b('Angela goes to Assam', 'एंजेला का असम जाना'), ref: '8' },
  bihu: { id: 'bihu', title: b('Bihu in the village', 'गाँव में बिहू'), ref: '8' },
  sattriya: { id: 'sattriya', title: b('Sattriya at the satra', 'सत्र में सत्रिया'), ref: '8' },
  essay: { id: 'essay', title: b('How the essay is made', 'निबंध की रचना'), ref: '8' },
  words: { id: 'words', title: b('Word power', 'शब्दों की बात'), ref: '8' },
  muga: { id: 'muga', title: b('Muga silk', 'झरोखे से: मूँगा सिल्क'), ref: '8' },
};

const angelaHome: Lesson = {
  id: 'hindi-ch8-angela-london',
  section: 'journey',
  title: b('Angela in London', 'लंदन में एंजेला'),
  steps: [
    step(
      'angela',
      b('Angela lives in London. Her school is near home. She has no brother or sister.', 'एंजेला लंदन में रहती है। उसका स्कूल घर के पास है। उसका कोई भाई-बहन नहीं है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [215, 196], size: 42 });
        person(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 100 });
        lab(d, [90, 224], b('Angela', 'एंजेला'));
        lab(d, [215, 224], b('London', 'लंदन'));
      },
      [],
    ),
    step(
      'friends',
      b('She plays imagining games with her friends James and Kiara. They like stories of far places.', 'वह अपने दोस्तों जेम्स और कीरा के साथ काल्पनिक खेल खेलती है। उन्हें दूर देशों की कहानियाँ पसंद हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'wave', look: 'girl', height: 100 });
        person(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [250, 196], pose: 'wave', look: 'girl', height: 100 });
        lab(d, [70, 224], b('Angela', 'एंजेला'));
        lab(d, [160, 224], b('James', 'जेम्स'));
        lab(d, [250, 224], b('Kiara', 'कीरा'));
      },
      ['friend'],
    ),
    step(
      'dream',
      b('Angela loves a story where she travels to the Taj Mahal, the Eiffel Tower or the Colosseum.', 'एंजेला को ऐसी कहानी पसंद है जिसमें वह ताजमहल, एफिल टॉवर या कोलोजियम की यात्रा पर जाए।'),
      d => {
        thing(d, 'globe', { at: [160, 105], size: 40 });
        lab(d, [70, 55], b('Taj Mahal', 'ताजमहल'));
        lab(d, [160, 40], b('Eiffel Tower', 'एफिल टॉवर'));
        lab(d, [255, 55], b('Colosseum', 'कोलोजियम'));
        arrow(d, [90, 62], [130, 90], { dash: true });
        arrow(d, [160, 46], [160, 62], { dash: true });
        arrow(d, [230, 62], [192, 90], { dash: true });
        thing(d, 'book', { at: [160, 195], size: 20 });
      },
      [],
      {
        question: b('Where did Angela live?', 'एंजेला कहाँ रहती थी?'),
        options: [b('London', 'लंदन'), b('Guwahati', 'गुवाहाटी'), b('New Delhi', 'नई दिल्ली')],
        answer: 0,
        why: b('The essay begins in London.', 'निबंध लंदन से शुरू होता है।'),
      },
    ),
  ],
};

const filmTrip: Lesson = {
  id: 'hindi-ch8-film-trip',
  section: 'journey',
  title: b('The film and the trip', 'फ़िल्म और यात्रा'),
  steps: [
    step(
      'mother',
      b('Angela’s mother Alessandra makes documentary films. She will make a film on the dances of Assam.', 'एंजेला की माँ एलेसेंड्रा डॉक्यूमेंट्री फ़िल्में बनाती हैं। वे असम के नृत्यों पर फ़िल्म बनाएँगी।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'hold', look: 'woman', height: 105 });
        card(d, [215, 120], 110, 70, b('Film: dances of Assam', 'फ़िल्म: असम के नृत्य'), { size: 13 });
        lab(d, [100, 224], b('Mother', 'माँ'));
      },
      ['mother'],
    ),
    step(
      'month',
      b('She had only one month. The school gave Angela one more week of spring holidays. So all three could go.', 'उनके पास सिर्फ़ एक महीना था। स्कूल ने एंजेला की बसंत की छुट्टियाँ एक हफ़्ता बढ़ा दीं। इसलिए सब जा सके।'),
      d => {
        ground(d, 190);
        person(d, { at: [70, 190], pose: 'stand', look: 'woman', height: 95 });
        person(d, { at: [115, 190], pose: 'stand', look: 'adult', height: 100 });
        person(d, { at: [160, 190], pose: 'stand', look: 'girl', height: 75 });
        card(d, [245, 100], 100, 36, b('1 month', '1 महीना'), { size: 16 });
        card(d, [245, 150], 100, 36, b('+ 1 week', '+ 1 हफ़्ता'), { size: 16, dash: true });
        lab(d, [115, 220], b('Mother, Father, Angela', 'माँ, पिता, एंजेला'), { size: 13 });
      },
      ['spring'],
    ),
    step(
      'flight',
      b('They flew from London to New Delhi, and then to Guwahati.', 'वे लंदन से नई दिल्ली गए और फिर गुवाहाटी पहुँचे।'),
      d => {
        const [a, c, e] = [[50, 150], [160, 90], [270, 150]] as const;
        d.circle(a, 7, { role: 'primary', stroke: 3 });
        d.circle(c, 7, { role: 'primary', stroke: 3 });
        d.circle(e, 7, { role: 'primary', stroke: 3 });
        lab(d, [a[0], a[1] + 28], b(FACTS.route[0] ?? '', 'लंदन'));
        lab(d, [c[0], c[1] - 18], b(FACTS.route[1] ?? '', 'नई दिल्ली'));
        lab(d, [e[0], e[1] + 28], b(FACTS.route[2] ?? '', 'गुवाहाटी'));
        d.line([a[0] + 10, a[1] - 4], [c[0] - 10, c[1] + 4], { dash: true, at: 0.3, dur: 1 });
        d.line([c[0] + 10, c[1] + 4], [e[0] - 10, e[1] - 4], { dash: true, at: 1.3, dur: 1 });
        glyph(d, plane, { at: [62, 135], size: 14, start: 0, dur: 0.3, move: { at: 0.3, dur: 1, translate: [90, -45] } });
        glyph(d, plane, { at: [172, 100], size: 14, start: 1.3, dur: 0.3, move: { at: 1.3, dur: 1, translate: [90, 45] } });
      },
      ['journey'],
      {
        question: b('Which city came in the middle of the flight?', 'उड़ान में बीच में कौन-सा शहर आया?'),
        options: [b('New Delhi', 'नई दिल्ली'), b('Guwahati', 'गुवाहाटी'), b('London', 'लंदन')],
        answer: 0,
        why: b('London, then New Delhi, then Guwahati.', 'पहले लंदन, फिर नई दिल्ली, फिर गुवाहाटी।'),
      },
    ),
  ],
};

const assamLand: Lesson = {
  id: 'hindi-ch8-assam',
  section: 'journey',
  title: b('Assam', 'असम'),
  steps: [
    step(
      'place',
      b('Assam is in the north-east of India. It is known for wildlife, silk and tea gardens.', 'असम भारत के उत्तर-पूर्वी क्षेत्र में है। वह वन्य-जीवन, रेशम और चाय के बागानों के लिए जाना जाता है।'),
      d => {
        d.rect([60, 40], [260, 175], { role: 'grid', stroke: 2 });
        lab(d, [160, 62], b('North-east India', 'पूर्वोत्तर भारत'), { size: 14 });
        d.circle([170, 120], 30, { role: 'primary', stroke: 3, dash: true });
        lab(d, [170, 125], b('Assam', 'असम'), { size: 16 });
      },
      ['assam', 'north-east'],
    ),
    step(
      'known',
      b('Look at three things: wildlife (elephant), tea gardens (leaf) and silk (cloth).', 'तीन बातें देखो: वन्य-जीवन (हाथी), चाय के बागान (पत्ती) और रेशम (कपड़ा)।'),
      d => {
        ground(d, 180);
        animal(d, 'elephant', { at: [70, 180], scale: 1.2 });
        thing(d, 'leaf', { at: [165, 130], size: 26 });
        d.path([[225, 100], [250, 90], [275, 105], [275, 150], [250, 140], [225, 150], [225, 100]], { role: 'accent', stroke: 3 });
        lab(d, [70, 212], b('Wildlife', 'वन्य-जीवन'), { size: 13 });
        lab(d, [165, 212], b('Tea', 'चाय'), { size: 13 });
        lab(d, [250, 212], b('Silk', 'रेशम'), { size: 13 });
      },
      ['silk'],
      {
        question: b('Where is Assam?', 'असम कहाँ है?'),
        options: [b('North-east India', 'पूर्वोत्तर भारत'), b('South India', 'दक्षिण भारत'), b('London', 'लंदन')],
        answer: 0,
        why: b('The book says Assam is in the north-east.', 'पाठ में असम पूर्वोत्तर क्षेत्र में बताया गया है।'),
      },
    ),
  ],
};

const bihuFestival: Lesson = {
  id: 'hindi-ch8-bihu-festival',
  section: 'bihu',
  title: b('Bihu: the spring festival', 'बिहू: बसंत का त्योहार'),
  steps: [
    step(
      'april',
      b('It was April, the new year time in Assam. People celebrate the coming of spring with a festival called Bihu.', 'अप्रैल का महीना था। असम में यह नए साल का समय होता है। बसंत के आने की खुशी में लोग बिहू त्योहार मनाते हैं।'),
      d => {
        card(d, [90, 100], 100, 60, b('April', 'अप्रैल'), { size: 20 });
        thing(d, 'sun', { at: [215, 60], size: 20 });
        thing(d, 'flower', { at: [215, 140], size: 22 });
        thing(d, 'plant', { at: [270, 150], size: 22 });
        lab(d, [90, 170], b('New year', 'नया साल'));
        lab(d, [240, 195], b('Spring', 'बसंत'));
      },
      ['festival', 'spring', 'april'],
    ),
    step(
      'village',
      b('That evening they went to a village named Malang. A big stage stood under a banyan tree.', 'उसी शाम वे मलंग नाम के गाँव गए। वहाँ बरगद के बड़े पेड़ के नीचे मंच बना था।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [85, 196], size: 48 });
        d.rect([150, 166], [285, 196], { role: 'accent', stroke: 3 });
        lab(d, [217, 187], b('Stage', 'मंच'), { size: 14 });
        lab(d, [85, 224], b('Banyan tree', 'बरगद का पेड़'));
      },
      ['banyan'],
      {
        question: b('Where was the stage built?', 'मंच कहाँ बना था?'),
        options: [b('Under a banyan tree', 'बरगद के पेड़ के नीचे'), b('In a school', 'स्कूल में'), b('On a river', 'नदी पर')],
        answer: 0,
        why: b('The stage was under a big banyan tree.', 'मंच बरगद के बड़े पेड़ के नीचे बना था।'),
      },
    ),
    step(
      'dancers',
      b('Boys played instruments. Girls wore red and light-brown dresses. Angela watched, charmed.', 'लड़कों के हाथ में वाद्ययंत्र थे। लड़कियों की पोशाक लाल और बादामी थी। एंजेला मंत्रमुग्ध होकर देख रही थी।'),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'armsOut', height: 100 });
        thing(d, 'drum', { at: [120, 160], size: 16 });
        front(d, { at: [190, 196], pose: 'armsUp', look: 'girl', height: 100 });
        front(d, { at: [255, 196], pose: 'star', look: 'girl', height: 100 });
        lab(d, [90, 224], b('Boys: music', 'लड़के: संगीत'), { size: 13 });
        lab(d, [225, 224], b('Girls: dance', 'लड़कियाँ: नृत्य'), { size: 13 });
      },
      ['dance'],
    ),
  ],
};

const threeBihu: Lesson = {
  id: 'hindi-ch8-three-bihu',
  section: 'bihu',
  title: b('Three Bihu in a year', 'साल में तीन बिहू'),
  steps: [
    step(
      'farm',
      b('Bihu is a festival of farming. Many people in India are farmers. In Assam it is held three times a year.', 'बिहू खेती से जुड़ा त्योहार है। भारत में बहुत लोग किसान हैं। असम में बिहू साल में तीन बार मनाया जाता है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'dig', look: 'adult', height: 100 });
        thing(d, 'plant', { at: [190, 175], size: 22 });
        thing(d, 'seed', { at: [250, 185], size: 10 });
        lab(d, [160, 224], b('Bihu and farming', 'बिहू और खेती'));
      },
      ['farmer'],
    ),
    step(
      'three',
      b('The three Bihu: Rongali (April), Bhogali (January) and Kongali (October).', 'तीन बिहू: रोंगाली या बोहाग (अप्रैल), भोगाली या माघ (जनवरी) और कोंगाली या काटी (अक्तूबर)।'),
      d => {
        FACTS.bihu.forEach((x, i) => {
          const y = 55 + i * 55;
          card(d, [105, y], 170, 40, x.name, { size: 14, at: i * 0.6 });
          card(d, [250, y], 80, 40, x.month, { size: 14, role: 'accent', at: i * 0.6 });
        });
      },
      ['festival'],
      {
        question: b('How many times is Bihu held in a year?', 'बिहू साल में कितनी बार मनाया जाता है?'),
        options: [b('1', '1'), b('2', '2'), b('3', '3'), b('4', '4')],
        answer: 2,
        why: b('Rongali, Bhogali and Kongali: three times.', 'रोंगाली, भोगाली और कोंगाली: तीन बार।'),
      },
    ),
    step(
      'both',
      b('“Bihu” is the name of the festival and also of the dance. Angela liked that.', '‘बिहू’ त्योहार का भी नाम है और नृत्य का भी। एंजेला को यह अच्छा लगा।'),
      d => {
        card(d, [90, 100], 100, 50, b('Festival', 'त्योहार'), { size: 16 });
        card(d, [230, 100], 100, 50, b('Dance', 'नृत्य'), { size: 16 });
        lab(d, [160, 106], b('=', '='), { size: 24 });
        lab(d, [160, 170], b('Both are “Bihu”', 'दोनों ‘बिहू’ हैं'), { size: 16 });
      },
      ['dance'],
    ),
    step(
      'feelings',
      b('Mother said: in every culture people show feelings through dance and music. In India this is very common.', 'माँ ने कहा: हर संस्कृति के लोग नृत्य और संगीत से भावनाएँ व्यक्त करते हैं। भारत में ऐसा बहुत होता है।'),
      d => {
        thing(d, 'drum', { at: [80, 110], size: 28 });
        front(d, { at: [190, 190], pose: 'armsUp', height: 110 });
        lab(d, [80, 165], b('Music', 'संगीत'), { size: 14 });
        lab(d, [255, 110], b('Joy', 'खुशी'), { size: 16 });
      },
      ['dance'],
    ),
  ],
};

const satraVisit: Lesson = {
  id: 'hindi-ch8-satra-visit',
  section: 'sattriya',
  title: b('The satra and a new friend', 'सत्र और नई सहेली'),
  steps: [
    step(
      'satras',
      b('Next day they went to north Assam, where the satras are. Satras are monasteries, more than 500 of them. Sattriya dance began there.', 'अगले दिन वे उत्तरी असम गए, जहाँ सत्र हैं। सत्र मठ हैं और 500 से भी ज़्यादा हैं। सत्रिया नृत्य इन्हीं में शुरू हुआ।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [100, 196], size: 45 });
        thing(d, 'house', { at: [215, 196], size: 36 });
        lab(d, [160, 224], b('Satra = monastery', 'सत्र = मठ'), { size: 15 });
        lab(d, [160, 62], b('500+', '500 से अधिक'), { size: 16 });
      },
      ['temple'],
      {
        question: b('What is a satra?', 'सत्र क्या है?'),
        options: [b('A monastery in Assam', 'असम का मठ'), b('A festival', 'एक त्योहार'), b('A kind of silk', 'एक तरह का रेशम')],
        answer: 0,
        why: b('Satras are monasteries; Sattriya began there.', 'सत्र मठ हैं; सत्रिया नृत्य वहीं शुरू हुआ।'),
      },
    ),
    step(
      'anu',
      b('At Dakshinapath Satra they met writer Reena Sen. Her daughter Anu and Angela were both 10. They spoke in English.', 'दक्षिणापथ सत्र में उनकी मुलाकात लेखिका रीना सेन से हुई। उनकी बिटिया अनु और एंजेला दोनों 10 साल की थीं। वे अंग्रेज़ी में बोलीं।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 100 });
        person(d, { at: [230, 196], pose: 'wave', look: 'girl', height: 100, facing: 'left' });
        lab(d, [90, 224], b('Angela', 'एंजेला'));
        lab(d, [230, 224], b('Anu', 'अनु'));
        lab(d, [160, 60], b('Both are 10', 'दोनों 10 साल की'), { size: 15 });
      },
      ['friend', 'daughter'],
    ),
    step(
      'toys',
      b('Anu showed her toys: dolls, wooden toys and a house made of coconut fibre. Angela had never seen such toys.', 'अनु ने अपने खिलौने दिखाए: गुड़िया, लकड़ी के खिलौने और नारियल की जटा से बना घर। एंजेला ने ऐसे खिलौने कभी नहीं देखे थे।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [80, 196], size: 30 });
        thing(d, 'ball', { at: [160, 180], size: 16 });
        thing(d, 'arrow', { at: [240, 160], size: 30 });
        lab(d, [80, 224], b('Coconut-fibre house', 'जटा का घर'), { size: 12 });
        lab(d, [160, 224], b('Wooden toy', 'लकड़ी का खिलौना'), { size: 12 });
        lab(d, [250, 224], b('Bow and arrow', 'तीर-कमान'), { size: 12 });
      },
      [],
    ),
    step(
      'ramravan',
      b('Anu loved her wooden bow and arrow and played Ram. Angela played the mighty Ravan. They played together.', 'अनु को लकड़ी का तीर-कमान पसंद था और वह राम बनी। एंजेला शक्तिशाली रावण बनी। वे साथ खेलीं।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'point', look: 'girl', height: 100 });
        person(d, { at: [235, 196], pose: 'armsUp', look: 'girl', height: 100, facing: 'left' });
        lab(d, [95, 224], b('Anu = Ram', 'अनु = राम'));
        lab(d, [235, 224], b('Angela = Ravan', 'एंजेला = रावण'), { size: 13 });
      },
      [],
      {
        question: b('Who played Ram?', 'राम कौन बनी?'),
        options: [b('Anu', 'अनु'), b('Angela', 'एंजेला'), b('Kiara', 'कीरा')],
        answer: 0,
        why: b('Anu was Ram and Angela was Ravan.', 'अनु राम बनी और एंजेला रावण।'),
      },
    ),
  ],
};

const sattriyaHistory: Lesson = {
  id: 'hindi-ch8-sattriya-history',
  section: 'sattriya',
  title: b('Sattriya through time', 'समय के साथ सत्रिया'),
  steps: [
    step(
      'monks',
      b('The girls saw young monks dance in the hall of the monastery. They wondered: is Sattriya only for boys and men?', 'लड़कियों ने मठ के सभागार में युवा साधुओं को नृत्य करते देखा। वे सोचने लगीं: क्या सत्रिया सिर्फ़ लड़कों और पुरुषों के लिए है?'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'armsOut', height: 105 });
        front(d, { at: [170, 196], pose: 'armsOut', height: 105 });
        lab(d, [115, 224], b('Young monks dance', 'युवा साधु नृत्य करते हैं'), { size: 13 });
        lab(d, [250, 110], b('?', '?'), { size: 40 });
      },
      ['dance'],
    ),
    step(
      'change',
      b('In the middle of the 20th century some monks came out and taught men and women. First they were sent away. Now women dance on stage too.', 'बीसवीं सदी के मध्य में कुछ साधुओं ने बाहर आकर स्त्री-पुरुषों को सिखाया। पहले उन्हें निकाल दिया गया। अब महिलाएँ भी मंच पर नाचती हैं।'),
      d => {
        card(d, [160, 50], 220, 34, b('Before: only monks', 'पहले: सिर्फ़ साधु'), { size: 14 });
        card(d, [160, 110], 220, 34, b('Mid 1900s: taught everyone', 'फिर: सबको सिखाया गया'), { size: 14, at: 0.8 });
        card(d, [160, 170], 220, 34, b('Now: women on stage', 'अब: मंच पर महिलाएँ'), { size: 14, at: 1.6 });
        arrow(d, [160, 70], [160, 90], { at: 0.8 });
        arrow(d, [160, 130], [160, 150], { at: 1.6 });
      },
      [],
      {
        question: b('Who dance Sattriya on stage today?', 'आज मंच पर सत्रिया कौन करते हैं?'),
        options: [b('Women also', 'महिलाएँ भी'), b('Only monks', 'सिर्फ़ साधु'), b('Nobody', 'कोई नहीं')],
        answer: 0,
        why: b('Women Sattriya artists on stage are common now.', 'अब मंच पर महिला सत्रिया कलाकार आम बात हैं।'),
      },
    ),
  ],
};

const jayVijay: Lesson = {
  id: 'hindi-ch8-jay-vijay',
  section: 'sattriya',
  title: b('The story of Jay and Vijay', 'जय-विजय की कहानी'),
  steps: [
    step(
      'gate',
      b('That night the girls saw a Sattriya play. Two women acted Jay and Vijay, the two gatekeepers of Lord Vishnu.', 'उस रात लड़कियों ने सत्रिया नाटक देखा। दो महिलाएँ भगवान विष्णु के द्वारपाल जय और विजय बनी थीं।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'armsOut', height: 105 });
        front(d, { at: [210, 196], pose: 'armsOut', height: 105 });
        lab(d, [110, 224], b('Jay', 'जय'));
        lab(d, [210, 224], b('Vijay', 'विजय'));
        d.line([160, 90], [160, 196], { dash: true, stroke: 3 });
        lab(d, [160, 76], b('Gate', 'द्वार'), { size: 13 });
      },
      ['dance'],
    ),
    step(
      'sleep',
      b('Vishnu was asleep. Jay and Vijay did not let the great sages in to meet him.', 'भगवान विष्णु सो रहे थे। जय-विजय ने बड़े ऋषियों को उनसे मिलने नहीं दिया।'),
      d => {
        ground(d);
        person(d, { at: [295, 186], pose: 'stand', look: 'adult', height: 100, rotate: -90 });
        lab(d, [245, 224], b('Vishnu sleeps', 'विष्णु सो रहे हैं'), { size: 13 });
        person(d, { at: [130, 196], pose: 'push', look: 'adult', height: 100, facing: 'left' });
        person(d, { at: [50, 196], pose: 'stand', look: 'adult', height: 100 });
        lab(d, [130, 224], b('Gatekeeper', 'द्वारपाल'), { size: 13 });
        lab(d, [50, 224], b('Sage', 'ऋषि'), { size: 13 });
      },
      [],
    ),
    step(
      'curse',
      b('The sages were angry. They cursed Jay and Vijay to become asuras.', 'ऋषि नाराज़ हो गए। उन्होंने जय-विजय को असुर बनने का श्राप दे दिया।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'point', look: 'adult', height: 100 });
        person(d, { at: [230, 196], pose: 'sit', look: 'adult', height: 100, facing: 'left' });
        lab(d, [80, 224], b('Angry sage', 'क्रोधित ऋषि'), { size: 13 });
        lab(d, [230, 224], b('Curse: asura', 'श्राप: असुर'), { size: 13 });
      },
      [],
    ),
    step(
      'save',
      b('Vishnu woke up and came to save them. He promised to free them from the curse. Later Jay and Vijay became his gatekeepers again.', 'विष्णु की नींद टूटी तो वे आए। उन्होंने वचन दिया कि श्राप से बचा लेंगे। बाद में जय-विजय फिर उनके द्वारपाल बने।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'wave', look: 'adult', height: 105 });
        front(d, { at: [200, 196], pose: 'stand', height: 100 });
        front(d, { at: [260, 196], pose: 'stand', height: 100 });
        lab(d, [90, 224], b('Vishnu', 'विष्णु'), { size: 13 });
        lab(d, [230, 224], b('Gatekeepers again', 'फिर द्वारपाल'), { size: 13 });
      },
      [],
      {
        question: b('Why were the sages angry?', 'ऋषि नाराज़ क्यों हुए?'),
        options: [
          b('They were not let in to meet Vishnu', 'उन्हें विष्णु से मिलने नहीं दिया गया'),
          b('They had no food', 'उन्हें खाना नहीं मिला'),
          b('They lost their way', 'वे रास्ता भूल गए'),
        ],
        answer: 0,
        why: b('Jay and Vijay stopped them at the gate.', 'जय-विजय ने उन्हें द्वार पर रोक दिया था।'),
      },
    ),
  ],
};

const afterTrip: Lesson = {
  id: 'hindi-ch8-after-trip',
  section: 'sattriya',
  title: b('Learning and sharing', 'सीखना और दिखाना'),
  steps: [
    step(
      'teachers',
      b('Dancers Priya and Reeta taught the girls some lovely mudras of Sattriya and Bihu.', 'नृत्यांगनाओं प्रिया और रीता ने लड़कियों को सत्रिया और बिहू की कुछ सुंदर मुद्राएँ सिखाईं।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'armsUp', look: 'woman', height: 110 });
        front(d, { at: [150, 196], pose: 'armsUp', look: 'woman', height: 110 });
        front(d, { at: [240, 196], pose: 'wave', look: 'girl', height: 85 });
        lab(d, [115, 224], b('Priya, Reeta', 'प्रिया, रीता'), { size: 13 });
        lab(d, [240, 224], b('Angela', 'एंजेला'), { size: 13 });
      },
      ['dance'],
    ),
    step(
      'london',
      b('Back in London Angela kept watching the recordings. In class she danced and showed her video. Everyone liked it.', 'लंदन लौटकर एंजेला रिकॉर्डिंग देखती रही। कक्षा में उसने नृत्य और वीडियो दिखाया। सबको पसंद आया।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'armsOut', look: 'girl', height: 100 });
        card(d, [225, 105], 120, 80, b('Video of the dance', 'नृत्य का वीडियो'), { size: 13 });
        lab(d, [90, 224], b('Class in London', 'लंदन की कक्षा'), { size: 13 });
      },
      [],
      {
        question: b('How did Angela share what she learnt?', 'एंजेला ने जो सीखा उसे कैसे दिखाया?'),
        options: [b('Danced and showed a video', 'नृत्य किया और वीडियो दिखाया'), b('Wrote a song', 'गीत लिखा'), b('Drew a map', 'नक्शा बनाया')],
        answer: 0,
        why: b('She danced in class and showed the video.', 'उसने कक्षा में नृत्य किया और वीडियो दिखाया।'),
      },
    ),
  ],
};

const essayShape: Lesson = {
  id: 'hindi-ch8-essay-shape',
  section: 'essay',
  title: b('A travel essay', 'यात्रा का निबंध'),
  steps: [
    step(
      'kind',
      b('This essay describes things, events and places the writer saw. It says what happened, in order, in simple words.', 'इस निबंध में देखी हुई वस्तुओं, घटनाओं और स्थानों का वर्णन है। इसमें घटनाएँ क्रम से और सरल भाषा में हैं।'),
      d => {
        card(d, [160, 60], 220, 36, b('1. What the writer saw', '1. लेखिका ने क्या देखा'), { size: 14 });
        card(d, [160, 110], 220, 36, b('2. Events in order', '2. घटनाएँ क्रम से'), { size: 14, at: 0.6 });
        card(d, [160, 160], 220, 36, b('3. Simple language', '3. सरल भाषा'), { size: 14, at: 1.2 });
      },
      [],
    ),
    step(
      'order',
      b('Here the order is the journey: London, New Delhi, Guwahati, the village, the satra, and back to London.', 'यहाँ क्रम यात्रा का है: लंदन, नई दिल्ली, गुवाहाटी, गाँव, सत्र और फिर लंदन।'),
      d => {
        const names: Array<[string, string]> = [['London', 'लंदन'], ['Delhi', 'दिल्ली'], ['Guwahati', 'गुवाहाटी'], ['Village', 'गाँव'], ['Satra', 'सत्र'], ['London', 'लंदन']];
        names.forEach(([en, hi], i) => {
          const x = 55 + (i % 3) * 105;
          const y = i < 3 ? 70 : 150;
          card(d, [x, y], 90, 36, b(en, hi), { size: 14, at: i * 0.5 });
          lab(d, [x, y - 28], b(String(i + 1), String(i + 1)), { size: 13, at: i * 0.5 });
        });
      },
      [],
      {
        question: b('What kind of essay is this?', 'यह किस तरह का निबंध है?'),
        options: [b('It describes what was seen', 'इसमें देखी हुई बातों का वर्णन है'), b('It is a poem', 'यह कविता है'), b('It is a riddle', 'यह पहेली है')],
        answer: 0,
        why: b('It describes places and events the writer saw.', 'इसमें लेखिका की देखी जगहों और घटनाओं का वर्णन है।'),
      },
    ),
  ],
};

const wordPower: Lesson = {
  id: 'hindi-ch8-word-power',
  section: 'words',
  title: b('Words and ideas', 'शब्द और विचार'),
  steps: [
    step(
      'bitiya',
      b('“Bitiya” means “beti”, a daughter. We say it with love. “Bitto” is another loving word.', '‘बिटिया’ का अर्थ है ‘बेटी’। प्यार जताने के लिए यह शब्द बोलते हैं। ‘बिट्टो’ भी ऐसा ही शब्द है।'),
      d => {
        ground(d);
        person(d, { at: [200, 196], pose: 'wave', look: 'girl', height: 100 });
        card(d, [90, 90], 100, 36, b('Bitiya', 'बिटिया'), { size: 16 });
        card(d, [90, 140], 100, 36, b('= Beti', '= बेटी'), { size: 16, role: 'accent' });
      },
      ['daughter'],
    ),
    step(
      'machine',
      b('A time machine is an imagined machine. You could sit in it and reach the past or the future. It has not been built.', 'टाइम-मशीन कल्पना की मशीन है। उसमें बैठकर बीते या आने वाले समय में पहुँच सकते हैं। वह अभी बनी नहीं है।'),
      d => {
        d.circle([160, 105], 34, { stroke: 3 });
        d.line([160, 105], [160, 82], { stroke: 3 });
        d.line([160, 105], [178, 112], { stroke: 3 });
        arrow(d, [100, 190], [60, 190]);
        arrow(d, [220, 190], [260, 190]);
        lab(d, [50, 170], b('Past', 'बीता समय'), { size: 13 });
        lab(d, [270, 170], b('Future', 'आगे का समय'), { size: 13 });
        lab(d, [160, 40], b('Time machine', 'टाइम-मशीन'), { size: 15 });
      },
      ['machine'],
    ),
    step(
      'northeast',
      b('Assam is in the north-east. The north-east has seven other states too: eight states in all.', 'असम पूर्वोत्तर में है। पूर्वोत्तर में सात और राज्य हैं: कुल आठ राज्य।'),
      d => {
        const states: Array<[string, string]> = [
          ['Assam', 'असम'],
          ['Arunachal Pradesh', 'अरुणाचल प्रदेश'],
          ['Sikkim', 'सिक्किम'],
          ['Mizoram', 'मिज़ोरम'],
          ['Meghalaya', 'मेघालय'],
          ['Tripura', 'त्रिपुरा'],
          ['Nagaland', 'नागालैंड'],
          ['Manipur', 'मणिपुर'],
        ];
        states.forEach(([en, hi], i) => {
          const x = 90 + (i % 2) * 140;
          const y = 45 + Math.floor(i / 2) * 38;
          card(d, [x, y], 132, 30, b(en, hi), { size: 12, at: i * 0.3, role: i === 0 ? 'accent' : 'tint' });
        });
      },
      ['north-east'],
      {
        question: b('How many states are in the north-east?', 'पूर्वोत्तर में कुल कितने राज्य हैं?'),
        options: [b('8', '8'), b('5', '5'), b('1', '1')],
        answer: 0,
        why: b('Assam and seven others make eight.', 'असम और सात अन्य राज्य मिलकर आठ हैं।'),
      },
    ),
  ],
};

const mugaSilk: Lesson = {
  id: 'hindi-ch8-muga-silk',
  section: 'muga',
  title: b('Muga silk of Assam', 'असम का मूँगा सिल्क'),
  steps: [
    step(
      'colour',
      b('Muga silk looks brown and golden and shines. The word “muga” means yellow or dark brown in Assamese.', 'मूँगा सिल्क भूरा-सुनहरा और चमकीला होता है। असमिया में ‘मूँगा’ का अर्थ है पीला या गहरा भूरा।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'stand', look: 'woman', height: 115 });
        card(d, [230, 100], 110, 50, b('Muga = golden-brown', 'मूँगा = भूरा-सुनहरा'), { size: 12 });
        d.line([220, 130], [250, 130], { role: 'accent', stroke: 4 });
      },
      ['silk'],
    ),
    step(
      'only',
      b('It is the most costly silk. In the whole world it is made only in Assam and the north-east.', 'यह सबसे महँगा रेशम है। पूरी दुनिया में यह केवल असम और पूर्वोत्तर में बनता है।'),
      d => {
        thing(d, 'globe', { at: [110, 115], size: 45 });
        d.circle([135, 100], 12, { role: 'accent', stroke: 3, dash: true });
        lab(d, [250, 85], b('Only here:', 'सिर्फ़ यहाँ:'), { size: 14 });
        lab(d, [250, 110], b('Assam and', 'असम और'), { size: 14 });
        lab(d, [250, 135], b('north-east', 'पूर्वोत्तर'), { size: 14 });
      },
      ['silk', 'assam'],
      {
        question: b('Where is Muga silk made?', 'मूँगा सिल्क कहाँ बनता है?'),
        options: [b('Only in Assam and the north-east', 'केवल असम और पूर्वोत्तर में'), b('Everywhere in the world', 'पूरी दुनिया में'), b('Only in London', 'केवल लंदन में')],
        answer: 0,
        why: b('It is made only in Assam and the north-east.', 'यह केवल असम और पूर्वोत्तर राज्यों में बनता है।'),
      },
    ),
    step(
      'care',
      b(`Wash it at home; it shines more each wash. A saree lasts about ${FACTS.mugaYears} years. Wear it in summer or winter.`, `इसे घर पर धो सकते हैं; हर धुलाई पर चमक बढ़ती है। साड़ी लगभग ${FACTS.mugaYears} साल चलती है। गर्मी-सर्दी दोनों में पहनो।`),
      d => {
        thing(d, 'bucket', { at: [90, 130], size: 30 });
        thing(d, 'water', { at: [90, 175], size: 25 });
        card(d, [230, 90], 110, 44, b(`${FACTS.mugaYears} years`, `${FACTS.mugaYears} साल`), { size: 18 });
        thing(d, 'sun', { at: [200, 160], size: 14 });
        thing(d, 'cloud', { at: [260, 160], size: 18 });
      },
      [],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  subject: 'hindi',
  number: 8,
  topicId: 'class6.hindi.8',
  title: { en: 'Sattriya and Bihu Dances', hi: 'सत्रिया और बिहू नृत्य' },
  sections: [SEC.journey, SEC.bihu, SEC.sattriya, SEC.essay, SEC.words, SEC.muga],
  lessons: [angelaHome, filmTrip, assamLand, bihuFestival, threeBihu, satraVisit, sattriyaHistory, jayVijay, afterTrip, essayShape, wordPower, mugaSilk],
};
