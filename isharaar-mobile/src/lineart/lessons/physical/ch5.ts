/**
 * Class 6 Physical Education, chapter 5: Yoga for Wellbeing (समग्र स्वास्थ्य के लिए योग). Book: Class_6_Books/Physical/fhky105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `physical-ch5-`. Test: __tests__/lineart/physical/chapter5.test.ts.
 */
import { animal, front, frontPose, ground, person, thing } from '@/lineart/gen/figures';
import { arrowTo, badge, cross, lab, lying, mat, polar, prone, ring, skel, tick } from '@/lineart/gen/physical/ch5-yoga';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });
const chk = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const pass = (id: string, en: string, hi: string) => ({ id: `physical-ch5-${id}`, title: b(en, hi) });

const lessons: Lesson[] = [
  {
    ...pass('prayer', 'Starting and ending a yoga session', 'योग सत्र की शुरुआत और समापन'),
    section: 'session',
    steps: [
      step(
        'sit',
        b('Start with a prayer. Sit in Sukhasana. Keep your back straight, eyes closed and a small smile. Hands in Chin mudra.', 'प्रार्थना से शुरू करें। सुखासन में बैठें। पीठ सीधी, आँखें बंद, चेहरे पर मुस्कान। हाथ चिन मुद्रा में।'),
        d => {
          mat(d, [160, 196], 130);
          front(d, { at: [160, 196], pose: 'sitCrossed', look: 'girl', height: 130 });
          lab(d, [160, 214], 'Sukhasana', 'सुखासन', { at: 0.6 });
          arrowTo(d, [226, 150], [226, 74], { role: 'accent', at: 1 });
          lab(d, [248, 112], 'straight', 'सीधी', { at: 1.4, size: 12 });
        },
        ['yoga', 'back', 'exercise mat'],
      ),
      step(
        'namaste',
        b('Breathe deep. Say Om as you breathe out. Then join your hands in Namaste and say the prayer.', 'गहरी श्वास लें। श्वास छोड़ते हुए ओम बोलें। फिर हाथ नमस्कार मुद्रा में जोड़ें और प्रार्थना बोलें।'),
        d => {
          mat(d, [160, 196], 130);
          front(d, { at: [160, 196], pose: { ...frontPose('sitCrossed'), arms: [[25, -110], [25, -110]] }, look: 'boy', height: 130 });
          lab(d, [160, 52], 'Om', 'ॐ', { size: 22, at: 0.8 });
          ring(d, [160, 62], 22, { at: 1 });
          lab(d, [160, 214], 'Namaste', 'नमस्कार', { at: 0.6 });
        },
        ['yoga', 'hand'],
        chk(
          b('How do you begin every yoga session?', 'हर योग सत्र कैसे शुरू करते हैं?'),
          [b('With a prayer', 'प्रार्थना से'), b('With a race', 'दौड़ से'), b('With a snack', 'नाश्ते से')],
          0,
          b('The book says to begin each session with a prayer.', 'पुस्तक के अनुसार हर सत्र प्रार्थना से शुरू होता है।'),
        ),
      ),
      step(
        'palms',
        b('At the end, rub your palms slowly. Make a cup and rest it gently on your closed eyes. Feel the change.', 'अंत में हथेलियाँ धीरे-धीरे रगड़ें। उनका कटोरा बनाकर बंद आँखों पर हल्के से रखें। बदलाव को महसूस करें।'),
        d => {
          front(d, { at: [160, 196], pose: 'sitCrossed', look: 'girl', height: 130 });
          [-8, 8].forEach((x, i) => d.path([[142 + x + i * 36, 80], [150 + i * 20, 66], [160 + i * 4, 70]], { role: 'accent', stroke: 4, at: 0.8 }));
          lab(d, [160, 214], 'palms on eyes', 'हथेलियाँ आँखों पर', { at: 0.4 });
        },
        ['palm', 'eye'],
      ),
    ],
  },
  {
    ...pass('daily', 'Yoga in daily life', 'दैनिक जीवन में योग'),
    section: 'daily-life',
    steps: [
      step(
        'busy',
        b('A student has class work, homework and projects. Yoga keeps the mind calm and focused.', 'विद्यार्थी के पास कक्षा कार्य, गृहकार्य और परियोजनाएँ होती हैं। योग मन को शांत और एकाग्र रखता है।'),
        d => {
          thing(d, 'book', { at: [70, 110], size: 26 });
          thing(d, 'bag', { at: [70, 170], size: 22, start: 0.4 });
          front(d, { at: [200, 196], pose: 'sitCrossed', look: 'girl', height: 110, start: 0.8 });
          lab(d, [70, 60], 'work', 'काम', { at: 0.2 });
          lab(d, [200, 60], 'calm', 'शांत', { at: 1.2, role: 'primary' });
        },
        ['yoga', 'health'],
      ),
      step(
        'gain',
        b('Yoga makes the body healthy and strong. It helps you focus on class work and play sports.', 'योग शरीर को स्वस्थ और मज़बूत बनाता है। यह कक्षा कार्य में ध्यान लगाने और खेलने में मदद करता है।'),
        d => {
          front(d, { at: [60, 196], pose: 'tree', look: 'girl', height: 100 });
          front(d, { at: [160, 196], pose: 'sitCrossed', look: 'boy', height: 100, start: 0.6 });
          front(d, { at: [260, 196], pose: 'armsUp', look: 'girl', height: 100, start: 1.2 });
          lab(d, [60, 214], 'strong', 'मज़बूत', { at: 0.4 });
          lab(d, [160, 214], 'focus', 'ध्यान', { at: 1 });
          lab(d, [260, 214], 'energy', 'ऊर्जा', { at: 1.6 });
        },
        ['yoga', 'fit', 'health'],
        chk(
          b('Which is a gain from yoga?', 'योग से क्या लाभ होता है?'),
          [b('Calm mind and strong body', 'शांत मन और मज़बूत शरीर'), b('More stress', 'अधिक तनाव'), b('Less sleep', 'कम नींद')],
          0,
          b('Yoga keeps the mind calm and the body healthy.', 'योग मन को शांत और शरीर को स्वस्थ रखता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('meaning', 'What is yoga? A short history', 'योग क्या है? थोड़ा इतिहास'),
    section: 'meaning',
    steps: [
      step(
        'yuj',
        b('The word yoga comes from the Sanskrit word yuj. It means to join. Yoga joins body, mind and inner self.', 'योग शब्द संस्कृत के युज धातु से बना है। इसका अर्थ है जुड़ना। योग शरीर, मन और आंतरिक स्व को जोड़ता है।'),
        d => {
          [['body', 'शरीर', 60], ['mind', 'मन', 160], ['self', 'स्व', 260]].forEach(([en, hi, x], i) => {
            d.circle([x as number, 100], 34, { role: i === 1 ? 'accent' : 'primary', at: i * 0.4 });
            lab(d, [x as number, 105], en as string, hi as string, { at: i * 0.4 + 0.2 });
          });
          d.line([94, 100], [126, 100], { role: 'ink', stroke: 4, at: 1.4 });
          d.line([194, 100], [226, 100], { role: 'ink', stroke: 4, at: 1.6 });
          lab(d, [160, 180], 'yuj = join', 'युज = जुड़ना', { size: 18, at: 2 });
        },
        ['yoga', 'body', 'health'],
        chk(
          b('What does yuj mean?', 'युज का अर्थ क्या है?'),
          [b('To join', 'जुड़ना'), b('To run', 'दौड़ना'), b('To sleep', 'सोना')],
          0,
          b('Yoga means joining body, mind and inner self.', 'योग का अर्थ है शरीर, मन और स्व का जुड़ना।'),
        ),
      ),
      step(
        'history',
        b('Yoga is very old. About 2000 years ago, Maharshi Patanjali wrote 196 sutras on yoga. He described 8 steps.', 'योग बहुत प्राचीन है। 2000 वर्ष से भी पहले महर्षि पतंजलि ने 196 योगसूत्र संकलित किए। उन्होंने 8 चरण बताए।'),
        d => {
          d.line([30, 150], [290, 150], { role: 'grid', stroke: 3 });
          [['Vedas', 'वेद', 60], ['2000 yrs ago', '2000 वर्ष पूर्व', 160], ['today', 'आज', 260]].forEach(([en, hi, x], i) => {
            d.circle([x as number, 150], 7, { role: 'primary', fill: 'primary', fillOpacity: 0.5, at: i * 0.6 });
            lab(d, [x as number, 176], en as string, hi as string, { at: i * 0.6, size: 12 });
          });
          front(d, { at: [160, 130], pose: 'sitCrossed', look: 'boy', height: 80, start: 1.4 });
          lab(d, [160, 56], '196 sutras', '196 योगसूत्र', { at: 1.8 });
        },
        ['yoga'],
      ),
      step(
        'today',
        b('Today people all over the world do yoga. 21 June is International Yoga Day in more than 190 countries.', 'आज पूरे विश्व में लोग योग करते हैं। 21 जून को 190 से अधिक देशों में अंतर्राष्ट्रीय योग दिवस मनाते हैं।'),
        d => {
          thing(d, 'globe', { at: [160, 100], size: 44 });
          front(d, { at: [160, 100], pose: 'tree', look: 'girl', height: 60, start: 0.8 });
          lab(d, [160, 176], '21 June', '21 जून', { size: 20, at: 1.2 });
          lab(d, [160, 204], 'Yoga Day', 'योग दिवस', { at: 1.6 });
        },
        ['yoga', 'health'],
      ),
    ],
  },
  {
    ...pass('eight', 'The eight limbs of Ashtanga yoga', 'अष्टांग योग के आठ अंग'),
    section: 'eight-limbs',
    steps: [
      step(
        'ladder',
        b('Ashtanga yoga has eight steps: Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, Samadhi.', 'अष्टांग योग के आठ चरण हैं: यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि।'),
        d => {
          const en = ['Yama', 'Niyama', 'Asana', 'Pranayama', 'Pratyahara', 'Dharana', 'Dhyana', 'Samadhi'];
          const hi = ['यम', 'नियम', 'आसन', 'प्राणायाम', 'प्रत्याहार', 'धारणा', 'ध्यान', 'समाधि'];
          en.forEach((_, i) => {
            const x = 32 + i * 33;
            const y = 170 - i * 17;
            d.rect([x, y], [x + 31, 200], { role: i === 7 ? 'accent' : 'primary', at: i * 0.35, fill: i === 7 ? 'accent' : 'primary', fillOpacity: 0.18 });
            badge(d, [x + 15, 186], i + 1, { at: i * 0.35 });
            lab(d, [x + 16, y - 5], hi[i]!, hi[i]!, { size: 11, at: i * 0.35 });
          });
        },
        ['yoga'],
        chk(
          b('Which is the third step of Ashtanga yoga?', 'अष्टांग योग का तीसरा चरण कौन-सा है?'),
          [b('Asana', 'आसन'), b('Yama', 'यम'), b('Dhyana', 'ध्यान')],
          0,
          b('The order is Yama, Niyama, Asana, then Pranayama.', 'क्रम है यम, नियम, आसन, फिर प्राणायाम।'),
        ),
      ),
      step(
        'first4',
        b('Yama is how we behave with others. Niyama is how we care for ourselves. Asana is the body pose. Pranayama is control of breath.', 'यम दूसरों के प्रति व्यवहार है। नियम स्वयं की देखरेख है। आसन शरीर की मुद्रा है। प्राणायाम श्वास पर नियंत्रण है।'),
        d => {
          front(d, { at: [50, 190], pose: 'handsOnHips', look: 'girl', height: 90 });
          front(d, { at: [118, 190], pose: 'wave', look: 'boy', height: 90, start: 0.5 });
          front(d, { at: [200, 190], pose: 'tree', look: 'girl', height: 90, start: 1 });
          front(d, { at: [268, 190], pose: 'sitCrossed', look: 'boy', height: 90, start: 1.5 });
          [['Yama', 'यम', 50], ['Niyama', 'नियम', 118], ['Asana', 'आसन', 200], ['Pranayama', 'प्राणायाम', 268]].forEach(([e, h, x], i) => lab(d, [x as number, 212], e as string, h as string, { size: 12, at: i * 0.5 }));
        },
        ['yoga', 'body'],
      ),
      step(
        'last4',
        b('Pratyahara: control of the senses. Dharana: keeping the mind steady. Dhyana: meditation. Samadhi: deep peace and joy, the goal of yoga.', 'प्रत्याहार: इंद्रियों पर नियंत्रण। धारणा: मन को स्थिर रखना। ध्यान: मनन। समाधि: गहरी शांति और आनंद, योग का लक्ष्य।'),
        d => {
          [['Pratyahara', 'प्रत्याहार', 'senses', 'इंद्रियाँ'], ['Dharana', 'धारणा', 'steady', 'स्थिर'], ['Dhyana', 'ध्यान', 'meditate', 'मनन'], ['Samadhi', 'समाधि', 'peace', 'शांति']].forEach(([e, h, e2, h2], i) => {
            const x = 50 + i * 74;
            badge(d, [x, 70], i + 5, { at: i * 0.7 });
            lab(d, [x, 110], e as string, h as string, { size: 12, at: i * 0.7 });
            lab(d, [x, 140], e2 as string, h2 as string, { size: 12, role: 'accent', at: i * 0.7 + 0.3 });
          });
          thing(d, 'sun', { at: [284, 180], size: 14, start: 3 });
        },
        ['yoga'],
      ),
    ],
  },
  {
    ...pass('yama', 'Yama: five rules for living with others', 'यम: दूसरों के साथ रहने के पाँच नियम'),
    section: 'yama',
    steps: [
      step(
        'three',
        b('Ahimsa: be kind and never hurt any living thing. Satya: always speak the truth. Asteya: do not take what is not yours.', 'अहिंसा: दयालु रहें, किसी प्राणी को कष्ट न दें। सत्य: सदा सच बोलें। अस्तेय: जो आपका नहीं है, उसे न लें।'),
        d => {
          ground(d);
          person(d, { at: [50, 196], pose: 'hold', look: 'girl', height: 90 });
          lab(d, [50, 214], 'Ahimsa', 'अहिंसा', { size: 12, at: 0.4 });
          person(d, { at: [160, 196], pose: 'say', look: 'boy', height: 90, start: 0.8 });
          lab(d, [160, 214], 'Satya', 'सत्य', { size: 12, at: 1.2 });
          person(d, { at: [260, 196], pose: 'stand', look: 'girl', height: 90, start: 1.6 });
          cross(d, [232, 120], { at: 2 });
          lab(d, [260, 214], 'Asteya', 'अस्तेय', { size: 12, at: 2 });
        },
        ['yoga'],
        chk(
          b('You break something at home. Mother asks. You tell the truth. Which yama is this?', 'घर में कुछ टूट गया। माँ पूछती हैं। आप सच बताते हैं। यह कौन-सा यम है?'),
          [b('Satya', 'सत्य'), b('Ahimsa', 'अहिंसा'), b('Asteya', 'अस्तेय')],
          0,
          b('Telling the truth is satya.', 'सच बोलना सत्य है।'),
        ),
      ),
      step(
        'two',
        b('Brahmacharya: use your energy wisely and keep self-control. Aparigraha: do not be greedy; be happy with what you have.', 'ब्रह्मचर्य: ऊर्जा का बुद्धिमानी से उपयोग और आत्म-नियंत्रण। अपरिग्रह: लालच न करें, जो है उसी में प्रसन्न रहें।'),
        d => {
          ground(d);
          person(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 100 });
          thing(d, 'book', { at: [140, 178], size: 14, start: 0.6 });
          lab(d, [100, 214], 'Brahmacharya', 'ब्रह्मचर्य', { size: 12, at: 0.4 });
          person(d, { at: [230, 196], pose: 'hold', look: 'girl', height: 100, start: 1.2 });
          lab(d, [240, 214], 'Aparigraha', 'अपरिग्रह', { size: 12, at: 1.4 });
        },
        ['yoga'],
        chk(
          b('Which yama means not being greedy?', 'किस यम का अर्थ लालच न करना है?'),
          [b('Aparigraha', 'अपरिग्रह'), b('Satya', 'सत्य'), b('Ahimsa', 'अहिंसा')],
          0,
          b('Aparigraha is being happy with what you have.', 'अपरिग्रह है जो है उसमें प्रसन्न रहना।'),
        ),
      ),
    ],
  },
  {
    ...pass('shastri', 'Story: Lal Bahadur Shastri and the saree', 'कहानी: लाल बहादुर शास्त्री और साड़ी'),
    section: 'aparigraha',
    steps: [
      step(
        'shop',
        b('Lal Bahadur Shastri, India\'s second Prime Minister, went to buy a saree for his wife. The sarees were too costly for him.', 'भारत के दूसरे प्रधानमंत्री लाल बहादुर शास्त्री पत्नी के लिए साड़ी लेने गए। साड़ियाँ उन्हें बहुत महँगी लगीं।'),
        d => {
          ground(d);
          d.rect([180, 100], [290, 196], { role: 'grid', stroke: 3 });
          lab(d, [235, 90], 'shop', 'दुकान', { at: 0.2 });
          person(d, { at: [90, 196], pose: 'point', look: 'boy', height: 104 });
          lab(d, [235, 150], '₹ ₹ ₹', '₹ ₹ ₹', { size: 20, role: 'accent', at: 0.8 });
          lab(d, [90, 214], 'Shastri ji', 'शास्त्री जी', { at: 0.4 });
        },
        ['hand'],
      ),
      step(
        'gift',
        b('The shopkeeper offered a gift. Shastri ji smiled and said no. He bought only what he could pay for.', 'दुकानदार ने उपहार देना चाहा। शास्त्री जी ने मुस्कुराकर मना किया। उन्होंने केवल अपनी सीमा में साड़ी खरीदी।'),
        d => {
          ground(d);
          person(d, { at: [90, 196], pose: 'stand', look: 'boy', height: 104 });
          person(d, { at: [230, 196], pose: 'hold', facing: 'left', look: 'boy', height: 104, start: 0.4 });
          cross(d, [160, 110], { at: 1 });
          lab(d, [160, 76], 'no gift', 'उपहार नहीं', { at: 1.2 });
        },
        ['yoga'],
        chk(
          b('What did Shastri ji teach by this story?', 'इस कहानी से शास्त्री जी ने क्या सिखाया?'),
          [b('Be happy with what you have', 'जो है उसमें संतुष्ट रहो'), b('Take every gift', 'हर उपहार ले लो'), b('Buy the costliest thing', 'सबसे महँगी चीज़ खरीदो')],
          0,
          b('The story shows aparigraha: no greed.', 'कहानी अपरिग्रह दिखाती है: लालच नहीं।'),
        ),
      ),
    ],
  },
  {
    ...pass('niyama', 'Niyama: five habits for yourself', 'नियम: अपने लिए पाँच आदतें'),
    section: 'niyama',
    steps: [
      step(
        'habits',
        b('Shaucha: keep body, mind and surroundings clean. Santosha: what I have is enough. Tapa: self-discipline for goals.', 'शौच: शरीर, मन और आस-पास को साफ रखना। संतोष: जितना प्राप्त है पर्याप्त है। तप: लक्ष्य के लिए आत्म-अनुशासन।'),
        d => {
          ground(d);
          person(d, { at: [50, 196], pose: 'wave', look: 'girl', height: 90 });
          thing(d, 'water', { at: [92, 160], size: 14, start: 0.4 });
          lab(d, [60, 214], 'Shaucha', 'शौच', { size: 12, at: 0.4 });
          front(d, { at: [160, 196], pose: 'namaste', look: 'boy', height: 90, start: 0.8 });
          lab(d, [160, 214], 'Santosha', 'संतोष', { size: 12, at: 1 });
          person(d, { at: [255, 196], pose: 'run', look: 'girl', height: 90, start: 1.4 });
          lab(d, [255, 214], 'Tapa', 'तप', { size: 12, at: 1.6 });
        },
        ['hygiene', 'yoga'],
      ),
      step(
        'more',
        b('Svadhyaya: study yourself and read good books. Ishvara pranidhana: trust a power greater than yourself.', 'स्वाध्याय: आत्म-अध्ययन और अच्छी पुस्तकें पढ़ना। ईश्वर प्रणिधान: अपने से बड़े तत्व पर विश्वास करना।'),
        d => {
          thing(d, 'book', { at: [90, 110], size: 34 });
          lab(d, [90, 176], 'Svadhyaya', 'स्वाध्याय', { size: 12, at: 0.4 });
          thing(d, 'sun', { at: [230, 100], size: 28, start: 0.8 });
          lab(d, [230, 176], 'Ishvara pranidhana', 'ईश्वर प्रणिधान', { size: 12, at: 1 });
        },
        ['yoga'],
        chk(
          b('Keeping body, mind and surroundings clean is called', 'शरीर, मन और आस-पास को साफ रखना कहलाता है'),
          [b('Shaucha', 'शौच'), b('Tapa', 'तप'), b('Satya', 'सत्य')],
          0,
          b('Shaucha means cleanliness and purity.', 'शौच का अर्थ स्वच्छता और शुद्धता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('tapa', 'Tapa: small steps every day', 'तप: रोज़ छोटे-छोटे कदम'),
    section: 'tapa',
    steps: [
      step(
        'daily',
        b('Do a little every day, even when you do not feel like it. Study a bit daily instead of waiting for the last moment.', 'हर दिन थोड़ा करें, मन न होने पर भी। अंतिम क्षण की प्रतीक्षा करने के बजाय रोज़ थोड़ा पढ़ें।'),
        d => {
          for (let i = 0; i < 6; i++) {
            d.rect([40 + i * 40, 90], [72 + i * 40, 122], { role: 'primary', at: i * 0.5 });
            tick(d, [56 + i * 40, 106], { at: i * 0.5 + 0.2 });
          }
          lab(d, [160, 160], 'a little every day', 'रोज़ थोड़ा-थोड़ा', { size: 16, at: 3.2 });
        },
        ['exercise', 'health'],
        chk(
          b('What is tapa?', 'तप क्या है?'),
          [b('Steady effort toward a goal', 'लक्ष्य के लिए लगातार प्रयास'), b('Resting all day', 'दिन भर आराम'), b('Taking gifts', 'उपहार लेना')],
          0,
          b('Tapa is self-discipline and steady effort.', 'तप है आत्म-अनुशासन और निरंतर प्रयास।'),
        ),
      ),
      step(
        'mountain',
        b('Malli Mastan Babu loved climbing. He trained hard and did yoga. He climbed the highest peaks of seven continents in 172 days.', 'मल्ली मस्तान बाबू को पर्वतारोहण पसंद था। उन्होंने कड़ा अभ्यास और योग किया। उन्होंने 172 दिनों में सात महाद्वीपों की सबसे ऊँची चोटियाँ चढ़ीं।'),
        d => {
          thing(d, 'mountain', { at: [110, 150], size: 80 });
          thing(d, 'mountain', { at: [220, 160], size: 60, start: 0.4 });
          person(d, { at: [128, 78], pose: 'armsUp', look: 'boy', height: 40, start: 1 });
          lab(d, [160, 214], '7 peaks, 172 days', '7 चोटियाँ, 172 दिन', { at: 1.4 });
        },
        ['fit', 'exercise'],
      ),
    ],
  },
  {
    ...pass('senses', 'Pratyahara: control of the senses', 'प्रत्याहार: इंद्रियों पर नियंत्रण'),
    section: 'pratyahara',
    steps: [
      step(
        'noise',
        b('You are in a noisy room but you must do homework. Pratyahara means not being pulled away by what you see, hear, smell, taste or touch.', 'आप शोर वाले कमरे में हैं और गृहकार्य करना है। प्रत्याहार: देखी, सुनी, सूँघी, चखी या छुई चीज़ों से विचलित न होना।'),
        d => {
          ground(d);
          person(d, { at: [160, 196], pose: 'sit', look: 'girl', height: 100 });
          thing(d, 'book', { at: [190, 186], size: 12, start: 0.4 });
          [[60, 80], [260, 90], [70, 150], [255, 150]].forEach(([x, y], i) => {
            d.text([x!, y!], '~ ~', { size: 20, role: 'accent', at: 0.6 + i * 0.2 });
          });
          lab(d, [160, 60], 'noise', 'शोर', { at: 0.6, role: 'accent' });
        },
        ['eye', 'health'],
      ),
      step(
        'five',
        b('We know the world with five senses: sight, hearing, smell, taste and touch. Pratyahara teaches us to turn attention inside.', 'हम पाँच इंद्रियों से दुनिया जानते हैं: दृष्टि, श्रवण, गंध, स्वाद और स्पर्श। प्रत्याहार ध्यान को भीतर मोड़ना सिखाता है।'),
        d => {
          const items: [string, string, string][] = [['eye', 'आँख', 'eye'], ['ear', 'कान', 'ear'], ['nose', 'नाक', 'nose'], ['mouth', 'मुँह', 'mouth'], ['hand', 'हाथ', 'hand']];
          items.forEach(([e, h], i) => {
            const x = 44 + i * 58;
            d.circle([x, 100], 22, { role: 'primary', at: i * 0.5 });
            badge(d, [x, 100], i + 1, { at: i * 0.5 });
            lab(d, [x, 150], e, h, { size: 12, at: i * 0.5 });
          });
          arrowTo(d, [160, 196], [160, 168], { role: 'accent', at: 3 });
        },
        ['eye', 'nose', 'mouth', 'hand'],
        chk(
          b('How many senses do we use to know the world?', 'दुनिया को जानने के लिए हम कितनी इंद्रियों का उपयोग करते हैं?'),
          [b('5', '5'), b('3', '3'), b('8', '8')],
          0,
          b('Sight, hearing, smell, taste and touch: five.', 'दृष्टि, श्रवण, गंध, स्वाद और स्पर्श: पाँच।'),
        ),
      ),
      step(
        'habit',
        b('Practise: sit quietly with no phone or TV. Eat slowly and notice the taste. Sit quietly for a few minutes before sleep.', 'अभ्यास: फ़ोन या टीवी के बिना शांत बैठें। धीरे खाएँ और स्वाद पर ध्यान दें। सोने से पहले कुछ मिनट शांत बैठें।'),
        d => {
          thing(d, 'food', { at: [80, 130], size: 30 });
          lab(d, [80, 184], 'eat slowly', 'धीरे खाएँ', { size: 12, at: 0.4 });
          thing(d, 'bed', { at: [230, 130], size: 34, start: 0.8 });
          lab(d, [230, 184], 'sit quiet', 'शांत बैठें', { size: 12, at: 1 });
          d.line([142, 110], [178, 150], { role: 'accent', stroke: 5, at: 1.6 });
          d.line([178, 110], [142, 150], { role: 'accent', stroke: 5, at: 1.8 });
          lab(d, [160, 94], 'no phone', 'फ़ोन नहीं', { size: 12, at: 1.6 });
        },
        ['health', 'diet'],
      ),
    ],
  },
  {
    ...pass('food', 'Healthy eating habits', 'स्वस्थ भोजन की आदतें'),
    section: 'food',
    steps: [
      step(
        'three',
        b('Ayurveda gives three food habits. Hitbhuk: eat healthy, nourishing food. Mitbhuk: eat a moderate amount. Ritubhuk: eat food right for the season.', 'आयुर्वेद के अनुसार तीन आदतें: हितभुक्: स्वस्थ व पौष्टिक भोजन। मितभुक्: मध्यम मात्रा में भोजन। ॠतभुक्: ऋतु के अनुसार भोजन।'),
        d => {
          thing(d, 'apple', { at: [60, 110], size: 24 });
          thing(d, 'bowl', { at: [160, 110], size: 24, start: 0.6 });
          thing(d, 'sun', { at: [260, 100], size: 20, start: 1.2 });
          lab(d, [60, 170], 'Hitbhuk', 'हितभुक्', { size: 12, at: 0.4 });
          lab(d, [160, 170], 'Mitbhuk', 'मितभुक्', { size: 12, at: 1 });
          lab(d, [260, 170], 'Ritubhuk', 'ॠतभुक्', { size: 12, at: 1.6 });
        },
        ['diet', 'health', 'hygiene'],
        chk(
          b('Mitbhuk means', 'मितभुक् का अर्थ है'),
          [b('Eat a moderate amount', 'मध्यम मात्रा में खाना'), b('Eat only sweets', 'केवल मिठाई खाना'), b('Skip meals', 'भोजन छोड़ना')],
          0,
          b('Mit means moderate: not too much, not too little.', 'मित का अर्थ मध्यम: न बहुत अधिक, न बहुत कम।'),
        ),
      ),
    ],
  },
  {
    ...pass('rules', 'Rules before yoga practice', 'योग अभ्यास से पहले के नियम'),
    section: 'prepare',
    steps: [
      step(
        'breath',
        b('Breathe normally while doing asanas. Do not force a deep breath or hold it. Always breathe through the nose.', 'आसन करते समय सामान्य श्वास लें। गहरी श्वास लेने या रोकने के लिए स्वयं को बाध्य न करें। श्वास सदा नाक से लें।'),
        d => {
          front(d, { at: [130, 196], pose: 'stand', look: 'girl', height: 120 });
          arrowTo(d, [200, 70], [168, 70], { role: 'accent', at: 0.6 });
          lab(d, [236, 74], 'nose', 'नाक', { at: 0.6 });
        },
        ['nose', 'yoga'],
      ),
      step(
        'shoes',
        b('Do not wear shoes or socks. Watch your teacher and follow the instructions. Stay alert.', 'जूते या मोज़े न पहनें। शिक्षक को ध्यान से देखें और निर्देश मानें। सतर्क रहें।'),
        d => {
          front(d, { at: [110, 196], pose: 'stand', look: 'boy', height: 110 });
          d.poly([[190, 170], [236, 170], [236, 190], [190, 190]], { role: 'accent', stroke: 3 });
          d.line([186, 160], [242, 200], { role: 'accent', stroke: 5, at: 0.8 });
          d.line([242, 160], [186, 200], { role: 'accent', stroke: 5, at: 1 });
          lab(d, [214, 150], 'no shoes', 'जूते नहीं', { at: 0.8 });
        },
        ['foot', 'yoga'],
      ),
      step(
        'unwell',
        b('If you feel unwell, have a cold, cough, headache, stomach ache or a twisted ankle, ask your teacher first. Never practise anything that hurts.', 'बीमार लगे, सर्दी, खाँसी, सिरदर्द, पेट दर्द या टखने में मोच हो तो पहले शिक्षक से पूछें। जिससे दर्द हो, वह न करें।'),
        d => {
          person(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 110 });
          person(d, { at: [230, 196], pose: 'say', facing: 'left', look: 'boy', height: 110, start: 0.6 });
          lab(d, [90, 214], 'unwell', 'अस्वस्थ', { size: 12, at: 0.2 });
          lab(d, [230, 214], 'teacher', 'शिक्षक', { size: 12, at: 0.8 });
          arrowTo(d, [120, 120], [196, 120], { role: 'accent', at: 1 });
        },
        ['health', 'head', 'stomach', 'ankle'],
        chk(
          b('You have a headache before yoga. What do you do?', 'योग से पहले सिरदर्द है। आप क्या करेंगे?'),
          [b('Ask the teacher first', 'पहले शिक्षक से पूछेंगे'), b('Do all asanas anyway', 'फिर भी सब आसन करेंगे'), b('Hide it', 'छिपाएँगे')],
          0,
          b('When unwell, take your teacher\'s advice.', 'अस्वस्थ होने पर शिक्षक की सलाह लें।'),
        ),
      ),
    ],
  },
  {
    ...pass('breathing', 'Breathing practice: rabbit and dog breath', 'श्वसन अभ्यास: शशांक और श्वान श्वास'),
    section: 'breathing',
    steps: [
      step(
        'rabbit',
        b('Shashank breathing: sit in Vajrasana. Bend forward, elbows on knees. Put out half the tongue and breathe fast in and out, 10 to 30 times.', 'शशांक श्वसन: वज्रासन में बैठें। आगे झुककर कोहनियाँ घुटनों से जोड़ें। आधी जीभ बाहर निकालें, 10 से 30 बार जल्दी श्वास लें-छोड़ें।'),
        d => {
          mat(d, [160, 196], 160);
          skel(d, { head: [190, 134], torso: [[130, 172], [178, 146]], limbs: [[[130, 172], [176, 190], [112, 190]]] });
          d.path([[178, 146], [186, 170], [176, 188]], { stroke: 4 });
          arrowTo(d, [230, 120], [230, 90], { role: 'accent', at: 0.6 });
          arrowTo(d, [250, 90], [250, 120], { role: 'accent', at: 1 });
          lab(d, [240, 74], 'fast', 'तेज़', { at: 0.6 });
          lab(d, [90, 150], '10 to 30', '10 से 30', { at: 1.2 });
        },
        ['nose', 'abdomen'],
      ),
      step(
        'dog',
        b('Shvan (dog) breathing: palms on the floor near the knees. Put the tongue fully out. Breathe so fast that the belly moves in and out. Start with 10 to 20.', 'श्वान श्वसन: हथेलियाँ घुटनों के पास भूमि पर। जीभ पूरी बाहर निकालें। इतनी तेज़ श्वास लें कि पेट अंदर-बाहर हो। शुरू में 10 से 20 बार।'),
        d => {
          mat(d, [160, 196], 160);
          skel(d, { head: [182, 128], torso: [[130, 172], [170, 142]], limbs: [[[130, 172], [176, 190], [112, 190]]] });
          d.path([[170, 142], [176, 166], [180, 190]], { stroke: 4 });
          d.circle([168, 168], 14, { role: 'accent', at: 0.6 });
          d.circle([168, 168], 20, { role: 'accent', dash: true, at: 1.2 });
          lab(d, [240, 150], 'belly moves', 'पेट चलता है', { size: 12, at: 0.8 });
        },
        ['abdomen', 'exercise'],
        chk(
          b('Who should avoid fast breathing practice?', 'तेज़ श्वसन अभ्यास से किसे बचना चाहिए?'),
          [b('A person with epilepsy', 'मिर्गी से पीड़ित व्यक्ति'), b('Everyone', 'सभी'), b('Nobody', 'कोई नहीं')],
          0,
          b('The book says people with epilepsy should avoid it.', 'पुस्तक कहती है मिर्गी वाले इससे बचें।'),
        ),
      ),
    ],
  },
  {
    ...pass('neck', 'Micro exercise: neck movements', 'सूक्ष्म व्यायाम: ग्रीवा की गतियाँ'),
    section: 'micro',
    steps: [
      step(
        'updown',
        b('Sit in Vajrasana, hands on thighs. Breathe in, tilt the neck back. Breathe out, bring the chin down to the chest.', 'वज्रासन में बैठें, हाथ जाँघों पर। श्वास लेते हुए गर्दन पीछे झुकाएँ। श्वास छोड़ते हुए ठोड़ी छाती तक लाएँ।'),
        d => {
          front(d, { at: [100, 196], pose: 'sitCrossed', look: 'girl', height: 110 });
          front(d, { at: [220, 196], pose: 'sitCrossed', look: 'boy', height: 110, start: 1 });
          arrowTo(d, [100, 70], [100, 50], { role: 'accent', at: 0.6 });
          arrowTo(d, [220, 60], [220, 86], { role: 'accent', at: 1.4 });
          lab(d, [100, 40], 'back, in', 'पीछे, श्वास लें', { size: 12, at: 0.6 });
          lab(d, [220, 46], 'down, out', 'नीचे, श्वास छोड़ें', { size: 12, at: 1.4 });
        },
        ['neck', 'head'],
      ),
      step(
        'sides',
        b('Turn the head right and left. Tilt the ear to the right shoulder and then the left. Move slowly with your breath.', 'सिर को दाएँ और बाएँ घुमाएँ। कान को दाएँ कंधे की ओर और फिर बाएँ झुकाएँ। श्वास के साथ धीरे चलें।'),
        d => {
          front(d, { at: [100, 196], pose: 'sitCrossed', look: 'girl', height: 110 });
          front(d, { at: [220, 196], pose: 'sitCrossed', look: 'boy', height: 110 });
          d.path([[70, 66], [100, 52], [130, 66]], { role: 'accent', stroke: 4, at: 0.6 });
          lab(d, [100, 40], 'turn', 'घुमाएँ', { size: 12, at: 0.6 });
          d.path([[190, 70], [196, 56], [214, 50]], { role: 'accent', stroke: 4, at: 1.2 });
          lab(d, [220, 40], 'tilt', 'झुकाएँ', { size: 12, at: 1.2 });
        },
        ['neck', 'shoulder'],
        chk(
          b('In neck exercise, how do you move the head sideways?', 'ग्रीवा व्यायाम में सिर को बगल में कैसे घुमाते हैं?'),
          [b('Slowly with the breath', 'श्वास के साथ धीरे'), b('Very fast', 'बहुत तेज़'), b('With a jerk', 'झटके से')],
          0,
          b('Every move goes with the breath, slowly.', 'हर गति श्वास के साथ और धीमी होती है।'),
        ),
      ),
      step(
        'circle',
        b('Roll the neck in a circle: clockwise 5 times, then anticlockwise 5 times. Then rest in Shithil Dandasana.', 'गर्दन को गोल घुमाएँ: दक्षिणावर्त 5 बार, फिर वामावर्त 5 बार। फिर शिथिल दंडासन में विश्राम करें।'),
        d => {
          front(d, { at: [160, 196], pose: 'sitCrossed', look: 'girl', height: 130 });
          ring(d, [160, 62], 26, { role: 'accent', at: 0.6 });
          arrowTo(d, [186, 62], [186, 74], { role: 'accent', at: 1 });
          lab(d, [160, 214], '5 + 5', '5 + 5', { at: 1.4 });
        },
        ['neck'],
      ),
    ],
  },
  {
    ...pass('pawan', 'Pawanmuktasana kriya', 'पवनमुक्तासन क्रिया'),
    section: 'micro',
    steps: [
      step(
        'lie',
        b('Lie on your back. Breathe in and raise the right leg to 45 degrees. Breathe in again and raise it to 90 degrees.', 'पीठ के बल लेटें। श्वास लेते हुए दाएँ पैर को 45° तक उठाएँ। फिर श्वास लें और 90° तक उठाएँ।'),
        d => {
          lying(d, [40, 188], { legs: [45, 45], oneLeg: true });
          lying(d, [40, 188], { legs: [90, 90], oneLeg: true }, { role: 'accent', at: 1.2 });
          lab(d, [180, 130], '45°', '45°', { at: 0.4 });
          lab(d, [114, 70], '90°', '90°', { at: 1.4 });
          lab(d, [160, 214], 'breathe in', 'श्वास लें', { size: 12, at: 0.4 });
        },
        ['exercise', 'back'],
      ),
      step(
        'knee',
        b('Breathe out. Bend the knee and hold it with both hands. Pull it toward the chest. Lift the head and bring chin near the knee.', 'श्वास छोड़ें। घुटने को मोड़कर दोनों हाथों से पकड़ें और छाती की ओर खींचें। सिर उठाएँ, ठोड़ी घुटने के पास लाएँ।'),
        d => {
          lying(d, [40, 188], { legs: [95, 150], arms: 'knees', headUp: true, oneLeg: true });
          lab(d, [160, 214], 'breathe out', 'श्वास छोड़ें', { size: 12, at: 0.6 });
          arrowTo(d, [150, 90], [122, 120], { role: 'accent', at: 0.8 });
        },
        ['knee', 'thigh'],
        chk(
          b('In Pawanmuktasana, what do you do with the knee?', 'पवनमुक्तासन में घुटने के साथ क्या करते हैं?'),
          [b('Pull it toward the chest', 'छाती की ओर खींचते हैं'), b('Keep it stiff', 'अकड़ा रखते हैं'), b('Hit it on the floor', 'फर्श पर मारते हैं')],
          0,
          b('The knee is held with both hands and pulled to the chest.', 'घुटने को दोनों हाथों से पकड़कर छाती की ओर खींचते हैं।'),
        ),
      ),
      step(
        'rest',
        b('Rest in Shavasana after the practice. It can reduce belly fat, help digestion and prevent constipation.', 'अभ्यास के बाद शवासन में विश्राम करें। इससे पेट की वसा घटती है, पाचन सुधरता है और कब्ज़ से बचाव होता है।'),
        d => {
          lying(d, [50, 188], {});
          lab(d, [160, 150], 'Shavasana', 'शवासन', { at: 0.4 });
          lab(d, [160, 214], 'good for digestion', 'पाचन के लिए अच्छा', { size: 12, at: 1 });
        },
        ['abdomen', 'health'],
      ),
    ],
  },
  {
    ...pass('surya', 'Surya Namaskar: the starting steps', 'सूर्य नमस्कार: प्रारंभिक चरण'),
    section: 'surya',
    steps: [
      step(
        'twelve',
        b('Surya Namaskar is a chain of 12 asanas done in a sequence, with the breath. It energises the body in the morning.', 'सूर्य नमस्कार 12 आसनों की श्रृंखला है, जो क्रम से श्वास के साथ की जाती है। यह सुबह शरीर को ऊर्जा देती है।'),
        d => {
          thing(d, 'sun', { at: [160, 130], size: 16 });
          for (let i = 0; i < 12; i++) {
            const a = polar([160, 140], 68, 90 - i * 30);
            badge(d, a, i + 1, { at: 0.3 + i * 0.25 });
          }
        },
        ['exercise', 'health'],
      ),
      step(
        'pair1',
        b('Pair 1: breathe in, Ardhachakrasana, the arms and body bend back. Breathe out, Padahastasana, hands come down to the feet.', 'जोड़ी 1: श्वास लेते हुए अर्धचक्रासन, भुजाएँ और धड़ पीछे। श्वास छोड़ते हुए पादहस्तासन, हाथ पैरों तक।'),
        d => {
          ground(d);
          person(d, { at: [90, 196], pose: 'armsUp', look: 'girl', height: 110 });
          person(d, { at: [230, 196], pose: 'bend', look: 'girl', height: 110, start: 1 });
          arrowTo(d, [130, 120], [196, 120], { role: 'accent', at: 0.8 });
          lab(d, [90, 214], 'in', 'श्वास लें', { size: 12, at: 0.4 });
          lab(d, [230, 214], 'out', 'श्वास छोड़ें', { size: 12, at: 1 });
        },
        ['exercise'],
      ),
      step(
        'pair2',
        b('Next: from Dandasana breathe out to Shashankasana. Or lie down in Sashtang Namaskar. Then Urdhvamukha Shvanasana to Adhomukha Shvanasana.', 'आगे: दंडासन से श्वास छोड़ते हुए शशांकासन, या साष्टांग नमस्कार। फिर ऊर्ध्वमुख श्वानासन से अधोमुख श्वानासन।'),
        d => {
          mat(d, [160, 196], 280);
          prone(d, [150, 186], { chest: 40, arms: 'press' });
          skel(d, { head: [206, 166], torso: [[214, 174], [248, 130]], limbs: [[[214, 174], [208, 192]], [[248, 130], [284, 192]]] }, { role: 'accent', at: 1.2 });
          lab(d, [100, 70], 'Urdhvamukha', 'ऊर्ध्वमुख', { size: 12, at: 0.4 });
          lab(d, [240, 70], 'Adhomukha', 'अधोमुख', { size: 12, at: 1.2 });
        },
        ['exercise', 'back'],
        chk(
          b('How many asanas are in Surya Namaskar?', 'सूर्य नमस्कार में कितने आसन होते हैं?'),
          [b('12', '12'), b('5', '5'), b('20', '20')],
          0,
          b('It is a chain of 12 powerful asanas.', 'यह 12 शक्तिशाली आसनों की श्रृंखला है।'),
        ),
      ),
    ],
  },
  {
    ...pass('asana-rules', 'Guidelines for asanas', 'आसनों के अभ्यास के दिशानिर्देश'),
    section: 'asana',
    steps: [
      step(
        'place',
        b('Practise in a clean, airy place. Use a mat. Wear loose, comfortable clothes. Remove spectacles, watches and jewellery.', 'स्वच्छ और हवादार स्थान पर अभ्यास करें। चटाई लें। ढीले, आरामदायक कपड़े पहनें। चश्मा, घड़ी और आभूषण उतारें।'),
        d => {
          mat(d, [110, 196], 150);
          front(d, { at: [110, 196], pose: 'star', look: 'girl', height: 110 });
          thing(d, 'sun', { at: [250, 70], size: 18 });
          lab(d, [250, 120], 'clean, airy', 'स्वच्छ, हवादार', { size: 12, at: 0.8 });
          lab(d, [110, 214], 'mat', 'चटाई', { size: 12, at: 0.4 });
        },
        ['exercise mat', 'yoga', 'hygiene'],
      ),
      step(
        'empty',
        b('Do asanas on an empty stomach. After a meal, wait at least four hours. Morning before school is best. Rest after asanas.', 'आसन खाली पेट करें। भोजन के बाद कम से कम चार घंटे रुकें। स्कूल से पहले सुबह सबसे अच्छी है। आसन के बाद आराम करें।'),
        d => {
          d.circle([80, 120], 34, { role: 'primary' });
          d.line([80, 120], [80, 98], { role: 'primary', stroke: 3 });
          d.line([80, 120], [98, 128], { role: 'primary', stroke: 3 });
          lab(d, [80, 176], '4 hours', '4 घंटे', { at: 0.4 });
          thing(d, 'food', { at: [180, 120], size: 22, start: 0.6 });
          d.line([156, 96], [204, 144], { role: 'accent', stroke: 5, at: 1 });
          lab(d, [180, 176], 'wait', 'रुकें', { at: 1 });
          thing(d, 'sun', { at: [262, 100], size: 18, start: 1.6 });
          lab(d, [262, 150], 'morning', 'सुबह', { at: 1.6, size: 12 });
        },
        ['stomach', 'diet'],
        chk(
          b('When should you do asanas?', 'आसन कब करने चाहिए?'),
          [b('On an empty stomach', 'खाली पेट'), b('Right after lunch', 'दोपहर के भोजन के तुरंत बाद'), b('After a big dinner', 'भारी रात्रि-भोजन के बाद')],
          0,
          b('Wait at least four hours after a meal.', 'भोजन के बाद कम से कम चार घंटे रुकें।'),
        ),
      ),
      step(
        'teacher',
        b('Follow the steps for each asana. Keep the body relaxed and breathe normally. Do all asanas under your teacher\'s guidance.', 'हर आसन के चरणों का पालन करें। शरीर ढीला रखें और सामान्य श्वास लें। सभी आसन शिक्षक के मार्गदर्शन में करें।'),
        d => {
          front(d, { at: [100, 196], pose: 'tree', look: 'girl', height: 110 });
          person(d, { at: [230, 196], pose: 'point', facing: 'left', look: 'boy', height: 110, start: 0.6 });
          lab(d, [230, 214], 'teacher', 'शिक्षक', { size: 12, at: 0.6 });
        },
        ['yoga', 'body'],
      ),
    ],
  },
  {
    ...pass('ardha', 'Ardha-Katichakrasana: standing side bend', 'अर्द्ध-कटिचक्रासन'),
    section: 'asana',
    steps: [
      step(
        'steps',
        b('Stand in Tadasana. Breathe in, raise the right arm up to the ear. Breathe out and bend the body to the left side.', 'ताड़ासन में खड़े हों। श्वास लेते हुए दायाँ हाथ कान के पास ऊपर उठाएँ। श्वास छोड़ते हुए धड़ बाईं ओर झुकाएँ।'),
        d => {
          front(d, { at: [90, 196], pose: 'armsUp', look: 'girl', height: 120 });
          front(d, { at: [220, 196], pose: 'sideBend', look: 'girl', height: 120, start: 1 });
          badge(d, [90, 40], 1, { at: 0.4 });
          badge(d, [220, 40], 2, { at: 1.2 });
          arrowTo(d, [120, 60], [190, 60], { role: 'accent', at: 1 });
        },
        ['yoga', 'waist', 'back'],
        chk(
          b('In this asana the body bends', 'इस आसन में शरीर किस ओर झुकता है'),
          [b('To the side', 'बगल में'), b('Forward', 'आगे'), b('Backward', 'पीछे')],
          0,
          b('Do not bend forward or back; bend to the side.', 'आगे या पीछे नहीं, बगल में झुकें।'),
        ),
      ),
      step(
        'benefit',
        b('Benefits: reduces fat around the waist, keeps the spine flexible and strengthens thighs and calves. Bend sideways, not forward.', 'लाभ: कमर के आस-पास की वसा घटती है, रीढ़ लचीली रहती है, जाँघें और पिंडलियाँ मज़बूत होती हैं। आगे-पीछे नहीं, बगल में झुकें।'),
        d => {
          front(d, { at: [160, 196], pose: 'sideBend', look: 'boy', height: 130 });
          lab(d, [60, 120], 'waist', 'कमर', { at: 0.6 });
          arrowTo(d, [86, 126], [130, 134], { role: 'accent', at: 0.8 });
          lab(d, [260, 150], 'strong legs', 'मज़बूत पैर', { size: 12, at: 1.2 });
        },
        ['waist', 'thigh', 'calf'],
      ),
    ],
  },
  {
    ...pass('padma', 'Padmasana: the lotus pose', 'पद्मासन (कमल मुद्रा)'),
    section: 'asana',
    steps: [
      step(
        'fold',
        b('Sit in Dandasana. Breathe in; bend the right leg and put the foot on the left thigh. Breathe out; put the left foot on the right thigh.', 'दंडासन में बैठें। श्वास लेते हुए दायाँ पैर बाईं जाँघ पर रखें। श्वास छोड़ते हुए बायाँ पैर दाईं जाँघ पर रखें।'),
        d => {
          d.path([[50, 180], [140, 180]], { stroke: 5 });
          d.circle([46, 140], 9, { stroke: 3 });
          d.path([[50, 150], [60, 180]], { stroke: 5 });
          d.path([[60, 180], [150, 182], [190, 182]], { stroke: 4 });
          lab(d, [100, 130], 'Dandasana', 'दंडासन', { size: 12, at: 0.4 });
          front(d, { at: [248, 196], pose: 'sitCrossed', look: 'girl', height: 100, start: 1 });
          arrowTo(d, [190, 150], [214, 150], { role: 'accent', at: 1 });
          lab(d, [248, 214], 'Padmasana', 'पद्मासन', { size: 12, at: 1.2 });
        },
        ['thigh', 'foot', 'yoga'],
      ),
      step(
        'sit',
        b('Keep the back straight, neck free, face smiling. Stay for a few minutes. Then open the left leg and then the right. People with knee or ankle pain should avoid it.', 'पीठ सीधी, गर्दन मुक्त, चेहरे पर मुस्कान। कुछ मिनट रुकें। फिर बायाँ और दायाँ पैर खोलें। घुटने या एड़ी में दर्द वाले न करें।'),
        d => {
          mat(d, [160, 196], 140);
          front(d, { at: [160, 196], pose: { ...frontPose('sitCrossed'), arms: [[40, -60], [40, -60]] }, look: 'boy', height: 130 });
          lab(d, [260, 150], 'back straight', 'पीठ सीधी', { size: 12, at: 0.8 });
          arrowTo(d, [250, 140], [200, 110], { role: 'accent', at: 1 });
        },
        ['knee', 'ankle', 'back'],
        chk(
          b('Who should avoid Padmasana?', 'पद्मासन से किसे बचना चाहिए?'),
          [b('Those with knee or ankle pain', 'घुटने या एड़ी के दर्द वाले'), b('Nobody', 'कोई नहीं'), b('Only teachers', 'केवल शिक्षक')],
          0,
          b('The book says to avoid it if knee or ankle hurts.', 'पुस्तक के अनुसार घुटने या एड़ी में कष्ट हो तो न करें।'),
        ),
      ),
    ],
  },
  {
    ...pass('bhujanga', 'Bhujangasana: the cobra pose', 'भुजंगासन (सर्पासन)'),
    section: 'asana',
    steps: [
      step(
        'lie',
        b('Lie on your belly. Put the palms beside the chest, fingers forward and forehead on the floor. Breathe in and lift the body until the arms are straight.', 'पेट के बल लेटें। हथेलियाँ छाती के बगल में, माथा भूमि पर। श्वास लेते हुए शरीर को तब तक उठाएँ जब तक भुजाएँ सीधी हों।'),
        d => {
          mat(d, [160, 196], 280);
          prone(d, [100, 186], { chest: 0, arms: 'press' });
          prone(d, [220, 186], { chest: 38, arms: 'press' }, { role: 'accent', at: 1 });
          arrowTo(d, [160, 150], [190, 150], { role: 'accent', at: 1 });
          lab(d, [100, 130], '1', '1', { at: 0.4, size: 16 });
          lab(d, [220, 100], '2', '2', { at: 1.2, size: 16 });
        },
        ['back', 'yoga'],
      ),
      step(
        'down',
        b('Breathe out and slowly come down. Rest in Makarasana. Keep the navel on the floor. Benefits: flexible spine, less belly fat.', 'श्वास छोड़ते हुए धीरे नीचे आएँ। मकरासन में विश्राम करें। नाभि भूमि पर रहे। लाभ: लचीली रीढ़, कम पेट की वसा।'),
        d => {
          mat(d, [160, 196], 280);
          prone(d, [160, 186], { chest: 0, arms: 'under' });
          lab(d, [160, 130], 'Makarasana', 'मकरासन', { at: 0.4 });
          lab(d, [160, 100], 'navel on floor', 'नाभि भूमि पर', { size: 12, at: 1 });
        },
        ['abdomen', 'back'],
        chk(
          b('Which part must touch the floor in Bhujangasana?', 'भुजंगासन में कौन-सा भाग भूमि को छूता रहे?'),
          [b('Below the navel', 'नाभि के नीचे का भाग'), b('Only the nose', 'केवल नाक'), b('Both feet in the air', 'दोनों पैर हवा में')],
          0,
          b('The body below the navel stays on the floor.', 'नाभि के नीचे शरीर भूमि पर रहता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('shalabha', 'Shalabhasana: the locust pose', 'शलभासन (टिड्डी आसन)'),
    section: 'asana',
    steps: [
      step(
        'lift',
        b('Lie on the belly. Make fists and put them under the thighs. Breathe in and lift both legs up without bending the knees.', 'पेट के बल लेटें। मुट्ठियाँ जाँघों के नीचे रखें। श्वास लेते हुए दोनों पैरों को बिना घुटने मोड़े ऊपर उठाएँ।'),
        d => {
          mat(d, [160, 196], 280);
          prone(d, [110, 186], { legs: 0, arms: 'rest' });
          prone(d, [230, 186], { legs: 35, arms: 'rest' }, { role: 'accent', at: 1 });
          lab(d, [110, 120], '1', '1', { at: 0.4, size: 16 });
          lab(d, [230, 100], '2', '2', { at: 1.2, size: 16 });
        },
        ['thigh', 'exercise'],
      ),
      step(
        'down',
        b('Hold with eyes closed. Breathe out and bring the legs down. Rest in Makarasana. People with heart disease or diabetes should not do it.', 'आँखें बंद रखकर रुकें। श्वास छोड़कर पैर नीचे लाएँ। मकरासन में विश्राम करें। हृदय रोग या मधुमेह वाले न करें।'),
        d => {
          mat(d, [160, 196], 280);
          prone(d, [160, 186], { legs: 35, arms: 'rest' });
          lab(d, [160, 100], 'knees straight', 'घुटने सीधे', { size: 12, at: 0.6 });
        },
        ['back', 'health'],
        chk(
          b('In Shalabhasana the knees are', 'शलभासन में घुटने'),
          [b('Straight', 'सीधे रहते हैं'), b('Bent', 'मुड़े रहते हैं'), b('Crossed', 'क्रॉस रहते हैं')],
          0,
          b('Legs go up without bending the knees.', 'पैर बिना घुटने मोड़े ऊपर उठते हैं।'),
        ),
      ),
    ],
  },
  {
    ...pass('uttana', 'Uttanapadasana: raised legs', 'उत्तानपादासन'),
    section: 'asana',
    steps: [
      step(
        'raise',
        b('Lie on your back. Breathe in and raise both legs to 45 degrees. Then breathe deeper and raise them to 90 degrees. Hold. Breathing is normal.', 'पीठ के बल लेटें। श्वास लेते हुए दोनों पैर 45° पर उठाएँ। फिर गहरी श्वास लेकर 90° पर उठाएँ। रुकें, श्वास सामान्य रखें।'),
        d => {
          lying(d, [40, 188], { legs: [45, 45] });
          lying(d, [40, 188], { legs: [90, 90] }, { role: 'accent', at: 1.2 });
          lab(d, [190, 130], '45°', '45°', { at: 0.4 });
          lab(d, [120, 60], '90°', '90°', { at: 1.4 });
        },
        ['thigh', 'back'],
      ),
      step(
        'down',
        b('Breathe out and bring the legs back to 45 degrees. Then lower them to the mat and rest in Shavasana. Avoid it with low back pain.', 'श्वास छोड़ते हुए पैर वापस 45° पर लाएँ। फिर चटाई पर रखें और शवासन में विश्राम करें। पीठ के निचले दर्द में न करें।'),
        d => {
          lying(d, [40, 188], { legs: [45, 45] });
          arrowTo(d, [170, 110], [190, 150], { role: 'accent', at: 0.6 });
          lab(d, [160, 214], 'breathe out', 'श्वास छोड़ें', { size: 12, at: 0.6 });
        },
        ['back', 'abdomen'],
        chk(
          b('Which asana is done lying on the back with both legs raised?', 'पीठ के बल दोनों पैर उठाकर कौन-सा आसन होता है?'),
          [b('Uttanapadasana', 'उत्तानपादासन'), b('Bhujangasana', 'भुजंगासन'), b('Padmasana', 'पद्मासन')],
          0,
          b('Uttanapadasana means raised-feet pose.', 'उत्तानपादासन में पैर ऊपर उठाए जाते हैं।'),
        ),
      ),
    ],
  },
  {
    ...pass('relax', 'Shavasana and relaxation', 'शवासन और विश्रांति'),
    section: 'asana',
    steps: [
      step(
        'rest',
        b('After asanas, rest on your back. Keep your hands a little apart from the body, palms up. Let the whole body loose.', 'आसनों के बाद पीठ के बल विश्राम करें। हाथ शरीर से थोड़ा दूर, हथेलियाँ ऊपर। पूरा शरीर ढीला छोड़ें।'),
        d => {
          lying(d, [50, 188], { arms: 'side' });
          lab(d, [160, 130], 'Shavasana', 'शवासन', { at: 0.4 });
          lab(d, [160, 214], 'loose body', 'ढीला शरीर', { size: 12, at: 1 });
        },
        ['body', 'palm'],
      ),
      step(
        'belly',
        b('Watch the belly. It rises when you breathe in and falls when you breathe out. One in and one out is one cycle. Watch for five cycles.', 'पेट को देखें। श्वास लेने पर वह ऊपर उठता है, छोड़ने पर नीचे जाता है। एक श्वास अंदर-बाहर एक चक्र है। पाँच चक्र देखें।'),
        d => {
          lying(d, [50, 188], {});
          d.path([[110, 178], [130, 164], [150, 178]], { role: 'accent', stroke: 4, at: 0.6 });
          arrowTo(d, [130, 150], [130, 128], { role: 'accent', at: 0.8 });
          lab(d, [130, 112], 'in', 'श्वास लें', { size: 12, at: 0.8 });
          lab(d, [230, 150], '5 cycles', '5 चक्र', { at: 1.4 });
        },
        ['abdomen', 'nose'],
        chk(
          b('When you breathe in, the belly', 'श्वास लेने पर पेट'),
          [b('Rises', 'ऊपर उठता है'), b('Falls', 'नीचे जाता है'), b('Does not move', 'नहीं हिलता')],
          0,
          b('The belly rises as you breathe in and falls as you breathe out.', 'श्वास लेते समय पेट उठता है, छोड़ते समय गिरता है।'),
        ),
      ),
    ],
  },
  {
    ...pass('prana', 'Pranayama: control of breath', 'प्राणायाम'),
    section: 'pranayama',
    steps: [
      step(
        'three',
        b('Pranayama has three parts. Puraka: breathing in. Rechaka: breathing out. Kumbhaka: holding the breath.', 'प्राणायाम के तीन भाग हैं। पूरक: श्वास लेना। रेचक: श्वास छोड़ना। कुंभक: श्वास रोकना।'),
        d => {
          [['Puraka', 'पूरक', 'in', 'लेना'], ['Kumbhaka', 'कुंभक', 'hold', 'रोकना'], ['Rechaka', 'रेचक', 'out', 'छोड़ना']].forEach(([e, h, e2, h2], i) => {
            const x = 56 + i * 104;
            d.circle([x, 100], 34, { role: i === 1 ? 'accent' : 'primary', at: i * 0.6 });
            lab(d, [x, 106], e as string, h as string, { size: 12, at: i * 0.6 });
            lab(d, [x, 164], e2 as string, h2 as string, { size: 14, at: i * 0.6 + 0.3 });
          });
          arrowTo(d, [92, 100], [116, 100], { at: 1.6 });
          arrowTo(d, [196, 100], [220, 100], { at: 1.8 });
        },
        ['nose', 'abdomen'],
        chk(
          b('Kumbhaka means', 'कुंभक का अर्थ है'),
          [b('Holding the breath', 'श्वास रोकना'), b('Breathing in', 'श्वास लेना'), b('Breathing out', 'श्वास छोड़ना')],
          0,
          b('Puraka is in, rechaka is out and kumbhaka is hold.', 'पूरक अंदर, रेचक बाहर और कुंभक रोकना है।'),
        ),
      ),
      step(
        'parts',
        b('Sectional breathing: belly breath (low), chest breath (middle) and collarbone breath (upper). Put a hand there and feel it move. Do 5 cycles.', 'अनुभागीय श्वसन: उदर (निम्न), वक्ष (मध्य) और हँसली (ऊपरी) श्वास। वहाँ हाथ रखकर गति महसूस करें। 5 चक्र करें।'),
        d => {
          front(d, { at: [160, 196], pose: 'sitCrossed', look: 'girl', height: 140 });
          [[160, 142, 'belly', 'उदर'], [160, 118, 'chest', 'वक्ष'], [160, 98, 'collarbone', 'हँसली']].forEach(([x, y, e, h], i) => {
            d.circle([x as number, y as number], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.5, at: i * 0.7 });
            d.line([(x as number) + 10, y as number], [220, y as number], { role: 'accent', stroke: 2, at: i * 0.7 });
            lab(d, [262, (y as number) + 4], e as string, h as string, { size: 12, at: i * 0.7 });
          });
        },
        ['abdomen', 'nose', 'body'],
      ),
    ],
  },
  {
    ...pass('nadi', 'Nadishuddhi: alternate nostril breathing', 'नाड़ीशुद्धि प्राणायाम'),
    section: 'pranayama',
    steps: [
      step(
        'sit',
        b('Sit straight in Padmasana, Vajrasana or Sukhasana. Left hand in Chin mudra on the left thigh. Right hand makes the nose mudra.', 'पद्मासन, वज्रासन या सुखासन में सीधे बैठें। बायाँ हाथ चिन मुद्रा में बाईं जाँघ पर। दायाँ हाथ नासिका मुद्रा में।'),
        d => {
          mat(d, [160, 196], 130);
          front(d, { at: [160, 196], pose: { ...frontPose('sitCrossed'), arms: [[30, -20], [25, -120]] }, look: 'girl', height: 140 });
          lab(d, [260, 90], 'nose mudra', 'नासिका मुद्रा', { size: 12, at: 0.8 });
          arrowTo(d, [240, 92], [180, 86], { role: 'accent', at: 1 });
        },
        ['nose', 'hand', 'yoga'],
      ),
      step(
        'turns',
        b('Close the right nostril and breathe in through the left. Close the left and breathe out through the right. Breathe in right, out left. That is one round. Do 3 to 5 rounds.', 'दाईं नासिका बंद कर बाईं से श्वास लें। बाईं बंद कर दाईं से छोड़ें। दाईं से लें, बाईं से छोड़ें। यह एक चक्र है। 3 से 5 चक्र करें।'),
        d => {
          [['in L', 'बाएँ से लें', 1], ['out R', 'दाएँ से छोड़ें', 2], ['in R', 'दाएँ से लें', 3], ['out L', 'बाएँ से छोड़ें', 4]].forEach(([e, h, n], i) => {
            const x = 50 + i * 74;
            badge(d, [x, 80], n as number, { at: i * 0.7 });
            lab(d, [x, 130], e as string, h as string, { size: 12, at: i * 0.7 });
          });
          lab(d, [160, 190], '1 round', '1 चक्र', { at: 3.2 });
        },
        ['nose'],
        chk(
          b('In Nadishuddhi you breathe', 'नाड़ीशुद्धि में श्वास'),
          [b('Through one nostril at a time', 'एक बार में एक नासिका से'), b('Through the mouth', 'मुँह से'), b('Only fast', 'केवल तेज़')],
          0,
          b('The nostrils take turns. The breath is slow and calm.', 'नासिकाएँ बारी-बारी काम करती हैं। श्वास धीमी और शांत रहती है।'),
        ),
      ),
    ],
  },
  {
    ...pass('bhramari', 'Bhramari: the humming bee breath', 'भ्रामरी प्राणायाम'),
    section: 'pranayama',
    steps: [
      step(
        'hum',
        b('Bhramari copies the humming of a bee. Sit in Sukhasana with eyes closed. Breathe in deep. Breathe out with a soft, long hum.', 'भ्रामरी मधुमक्खी की गुनगुनाहट की नकल है। सुखासन में आँखें बंद कर बैठें। गहरी श्वास लें। श्वास छोड़ते समय धीमी, लंबी गुनगुनाहट करें।'),
        d => {
          mat(d, [110, 196], 130);
          front(d, { at: [110, 196], pose: 'sitCrossed', look: 'boy', height: 130 });
          thing(d, 'flower', { at: [250, 150], size: 18 });
          animal(d, 'butterfly', { at: [250, 96], scale: 0.7, start: 0.8 });
          lab(d, [110, 52], 'mmmm', 'म्म्म्म्म', { size: 16, at: 0.8 });
        },
        ['yoga', 'nose'],
        chk(
          b('Bhramari copies the sound of', 'भ्रामरी किसकी ध्वनि की नकल है'),
          [b('A bee', 'मधुमक्खी'), b('A drum', 'ढोल'), b('A train', 'रेलगाड़ी')],
          0,
          b('Bhramari means female bee.', 'भ्रामरी का अर्थ मादा मधुमक्खी है।'),
        ),
      ),
      step(
        'gain',
        b('Bhramari calms stress, helps memory and focus, and improves sleep. Repeat it five times.', 'भ्रामरी तनाव घटाती है, स्मृति और एकाग्रता बढ़ाती है, नींद अच्छी करती है। इसे पाँच बार दोहराएँ।'),
        d => {
          thing(d, 'moon', { at: [100, 100], size: 24 });
          lab(d, [100, 160], 'sleep', 'नींद', { size: 12, at: 0.4 });
          thing(d, 'plant', { at: [220, 100], size: 24, start: 0.8 });
          lab(d, [220, 160], 'calm', 'शांति', { size: 12, at: 1 });
          lab(d, [160, 200], 'x 5', '5 बार', { at: 1.6 });
        },
        ['health', 'head'],
      ),
    ],
  },
  {
    ...pass('focus', 'Dharana: Jatru Tratak', 'धारणा: जत्रु त्राटक'),
    section: 'dharana',
    steps: [
      step(
        'thumb',
        b('Dharana is keeping the mind on one point. Sit in Vajrasana. Raise the right fist to shoulder height with the thumb up. Look at the thumb tip.', 'धारणा मन को एक बिंदु पर रखना है। वज्रासन में बैठें। दाईं मुट्ठी कंधे की ऊँचाई पर, अँगूठा ऊपर। अँगूठे की नोक देखें।'),
        d => {
          front(d, { at: [120, 196], pose: { ...frontPose('sitCrossed'), arms: [[30, -20], [90, 0]] }, look: 'girl', height: 130 });
          d.circle([40, 94], 4, { role: 'accent', fill: 'accent', at: 0.6 });
          d.line([130, 84], [60, 94], { role: 'accent', dash: true, at: 0.8 });
          lab(d, [240, 110], 'look at thumb', 'अँगूठे को देखें', { size: 12, at: 1 });
        },
        ['eye', 'hand', 'shoulder'],
      ),
      step(
        'move',
        b('Move the hand up and down. Only the eyes move, not the head. Then do it to the right and left. After that, warm the palms and cover the eyes.', 'हाथ को ऊपर-नीचे चलाएँ। केवल आँखें चलें, सिर नहीं। फिर दाएँ-बाएँ करें। अंत में हथेलियाँ गर्म कर आँखों पर रखें।'),
        d => {
          front(d, { at: [100, 196], pose: 'sitCrossed', look: 'girl', height: 110 });
          arrowTo(d, [190, 150], [190, 70], { role: 'accent', at: 0.6 });
          arrowTo(d, [210, 70], [210, 150], { role: 'accent', at: 1 });
          lab(d, [250, 110], 'eyes only', 'केवल आँखें', { size: 12, at: 1.4 });
        },
        ['eye', 'head'],
        chk(
          b('In Jatru Tratak, what moves?', 'जत्रु त्राटक में क्या हिलता है?'),
          [b('Only the eyes follow the thumb', 'केवल आँखें अँगूठे के साथ'), b('The head', 'सिर'), b('The whole body', 'पूरा शरीर')],
          0,
          b('The head stays still; only the gaze moves.', 'सिर स्थिर रहता है, केवल दृष्टि चलती है।'),
        ),
      ),
    ],
  },
  {
    ...pass('dhyana', 'Dhyana, Nadanusandhan and Samadhi', 'ध्यान, नादानुसंधान और समाधि'),
    section: 'dhyana',
    steps: [
      step(
        'dhyana',
        b('Dhyana is meditation: the mind flows steadily on one thing, like a stream. Sit straight, close your eyes and watch the breath. Be regular.', 'ध्यान: मन एक ही वस्तु पर धारा की तरह निरंतर बहता है। सीधे बैठें, आँखें बंद कर श्वास देखें। रोज़ अभ्यास करें।'),
        d => {
          mat(d, [100, 196], 130);
          front(d, { at: [100, 196], pose: 'sitCrossed', look: 'girl', height: 130 });
          d.path([[170, 120], [200, 100], [230, 120], [260, 100], [290, 120]], { role: 'accent', stroke: 4, at: 0.8 });
          lab(d, [230, 160], 'steady flow', 'निरंतर धारा', { size: 12, at: 1 });
        },
        ['yoga', 'head'],
      ),
      step(
        'nada',
        b('Nadanusandhan: say A, U, M and Om slowly. Feel the sound shake inside the body. Do each 3 to 5 times.', 'नादानुसंधान: अ, उ, म और ओम धीरे बोलें। शरीर में ध्वनि का कंपन महसूस करें। हर एक 3 से 5 बार करें।'),
        d => {
          ['अ', 'उ', 'म', 'ॐ'].forEach((c, i) => {
            const x = 50 + i * 74;
            d.circle([x, 110], 24, { role: i === 3 ? 'accent' : 'primary', at: i * 0.6 });
            lab(d, [x, 118], ['A', 'U', 'M', 'Om'][i]!, c, { size: 20, at: i * 0.6 });
            ring(d, [x, 110], 32, { at: i * 0.6 + 0.3 });
          });
          lab(d, [160, 190], '3 to 5 times', '3 से 5 बार', { at: 3 });
        },
        ['body', 'head'],
        chk(
          b('Samadhi is', 'समाधि है'),
          [b('Deep peace and joy, the goal of yoga', 'गहरी शांति और आनंद, योग का लक्ष्य'), b('A kind of sport', 'एक प्रकार का खेल'), b('A pose lying down', 'लेटकर की जाने वाली मुद्रा')],
          0,
          b('Samadhi is the last step of Ashtanga yoga.', 'समाधि अष्टांग योग का अंतिम चरण है।'),
        ),
      ),
    ],
  },
  {
    ...pass('kreeda', 'Kreeda yoga: Panchabhoot game', 'क्रीड़ा योग: पंचभूत खेल'),
    section: 'kreeda',
    steps: [
      step(
        'about',
        b('Kreeda means play. Kreeda yoga teaches yoga ideas through games, so learning is fun. It reduces stress.', 'क्रीड़ा का अर्थ खेलना है। क्रीड़ा योग खेल-खेल में योग सिखाता है, इसलिए सीखना आनंददायक है। यह तनाव घटाता है।'),
        d => {
          front(d, { at: [70, 196], pose: 'clap', look: 'girl', height: 100 });
          front(d, { at: [160, 196], pose: 'star', look: 'boy', height: 100, start: 0.4 });
          front(d, { at: [250, 196], pose: 'wave', look: 'girl', height: 100, start: 0.8 });
          lab(d, [160, 60], 'play + yoga', 'खेल + योग', { size: 18, at: 1.2 });
        },
        ['yoga', 'exercise'],
      ),
      step(
        'five',
        b('Panchabhoot: the teacher calls an element and everyone does its action. Earth: squat. Water: gurgle sound. Fire: open fingers. Air: arms swing. Sky: arms up, look up.', 'पंचभूत: शिक्षक तत्व का नाम बोलते हैं, सब उसकी क्रिया करते हैं। पृथ्वी: उकड़ू बैठना। आप: पानी की ध्वनि। अग्नि: अँगुलियाँ खोलना। वायु: हाथ घुमाना। आकाश: हाथ ऊपर, ऊपर देखना।'),
        d => {
          const e = [['Earth', 'पृथ्वी'], ['Water', 'आप'], ['Fire', 'अग्नि'], ['Air', 'वायु'], ['Sky', 'आकाश']];
          const poses = ['squat', 'stand', 'star', 'armsOut', 'armsUp'] as const;
          e.forEach(([en, hi], i) => {
            const x = 50 + i * 55;
            front(d, { at: [x, 176], pose: poses[i]!, look: i % 2 ? 'boy' : 'girl', height: 78, start: i * 0.5 });
            lab(d, [x, 200], en!, hi!, { size: 12, at: i * 0.5 });
          });
        },
        ['yoga', 'exercise'],
        chk(
          b('In Panchabhoot, what do you do for Earth (Prithvi)?', 'पंचभूत में पृथ्वी के लिए क्या करते हैं?'),
          [b('Squat on the floor', 'उकड़ू बैठते हैं'), b('Raise arms and look up', 'हाथ ऊपर कर ऊपर देखते हैं'), b('Make water sounds', 'पानी की ध्वनि निकालते हैं')],
          0,
          b('Earth: the student squats. Sky is arms up.', 'पृथ्वी: उकड़ू बैठना। आकाश में हाथ ऊपर।'),
        ),
      ),
    ],
  },
];

export const CHAPTER_5: Chapter = {
  subject: 'physical',
  number: 5,
  topicId: 'class6.physical.5',
  title: { en: 'Yoga for Wellbeing', hi: 'समग्र स्वास्थ्य के लिए योग' },
  sections: [
    { id: 'session', title: b('Yoga session', 'योग सत्र संरचना'), ref: '5' },
    { id: 'daily-life', title: b('Yoga in daily life', 'दैनिक जीवन में योग'), ref: '5.1' },
    { id: 'meaning', title: b('What is yoga', 'योग क्या है'), ref: '5.1' },
    { id: 'eight-limbs', title: b('Eight limbs', 'अष्टांग योग'), ref: '5.1' },
    { id: 'yama', title: b('Yama', 'यम'), ref: '5.1' },
    { id: 'aparigraha', title: b('Aparigraha story', 'अपरिग्रह की कहानी'), ref: '5.1' },
    { id: 'niyama', title: b('Niyama', 'नियम'), ref: '5.1' },
    { id: 'tapa', title: b('Tapa', 'तप'), ref: '5.1' },
    { id: 'pratyahara', title: b('Pratyahara', 'प्रत्याहार'), ref: '5.1' },
    { id: 'food', title: b('Healthy food', 'स्वस्थ भोजन'), ref: '5.1' },
    { id: 'prepare', title: b('Preparing for practice', 'यौगिक अभ्यासों की तैयारी'), ref: '5.2' },
    { id: 'breathing', title: b('Breathing practice', 'श्वसन अभ्यास'), ref: '5.2' },
    { id: 'micro', title: b('Micro exercises', 'सूक्ष्म व्यायाम'), ref: '5.2' },
    { id: 'surya', title: b('Surya Namaskar', 'सूर्य नमस्कार'), ref: '5.2' },
    { id: 'asana', title: b('Asanas', 'आसन'), ref: '5.3' },
    { id: 'pranayama', title: b('Pranayama', 'प्राणायाम'), ref: '5.4' },
    { id: 'dharana', title: b('Dharana', 'धारणा'), ref: '5.5' },
    { id: 'dhyana', title: b('Dhyana and Samadhi', 'ध्यान और समाधि'), ref: '5.5' },
    { id: 'kreeda', title: b('Kreeda yoga', 'क्रीड़ा योग'), ref: '5.6' },
  ],
  lessons,
};
