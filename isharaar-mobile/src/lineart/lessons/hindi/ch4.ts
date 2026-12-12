/**
 * Class 6 Hindi, chapter 4: Victory in Defeat (हार की जीत). Book: Class_6_Books/Hindi/fhml104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch4-`. Test: __tests__/lineart/hindi/chapter4.test.ts.
 * A story by Sudarshan: the pictures retell it in our own words (at most a line is quoted).
 */
import { animal, front, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, face, heart, lab } from '@/lineart/gen/hindi/ch1-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** A spinning top (lattu): a cone with a stem. */
const top: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0, 0.9]], 'ink', 3, true);
  p.line([[0, -0.3], [0, -0.9]], 'ink', 3);
};

/** A snake line (for "saanp lotna"). */
const snake: Glyph = p => {
  p.line([[-1, 0.3], [-0.6, -0.3], [-0.2, 0.3], [0.2, -0.3], [0.6, 0.3], [1, -0.3]], 'accent', 4);
};

const people: Lesson = {
  id: 'hindi-ch4-characters',
  section: 'story',
  title: b('Who is in the story?', 'कहानी के पात्र'),
  steps: [
    step(
      'author',
      b(
        'The story was written by Sudarshan. He wrote his first story when he was in class 6.',
        'यह कहानी सुदर्शन ने लिखी है। उन्होंने पहली कहानी छठी कक्षा में पढ़ते समय लिखी थी।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 115, holding: 'book' });
        d.after(0.6);
        card(d, [225, 80], 130, 44, b('Haar ki Jeet', 'हार की जीत'), { size: 19 });
        lab(d, [225, 130], b('Sudarshan', 'सुदर्शन'), { size: 15 });
        ground(d);
      },
    ),
    step(
      'three',
      b(
        'Three main characters: Baba Bharati, the dacoit Khadag Singh, and the horse Sultan.',
        'तीन मुख्य पात्र हैं: बाबा भारती, डाकू खड्गसिंह और घोड़ा सुलतान।',
      ),
      d => {
        person(d, { at: [60, 190], pose: 'stand', look: 'adult', height: 100 });
        person(d, { at: [140, 190], pose: 'stand', look: 'adult', height: 100 });
        animal(d, 'horse', { at: [250, 190], scale: 0.9, facing: 'left' });
        d.after(0.5);
        lab(d, [60, 55], b('Baba Bharati', 'बाबा भारती'), { size: 14 });
        lab(d, [140, 40], b('Khadag Singh', 'खड्गसिंह'), { size: 14 });
        lab(d, [140, 58], b('(dacoit)', '(डाकू)'), { size: 12 });
        lab(d, [250, 80], b('Sultan', 'सुलतान'), { size: 14 });
        ground(d);
      },
      ['horse', 'bandit'],
      {
        question: b('Who is Sultan?', 'सुलतान कौन है?'),
        options: [b('a horse', 'एक घोड़ा'), b('a dacoit', 'एक डाकू'), b('a temple priest', 'मंदिर का पुजारी')],
        answer: 0,
        why: b('Sultan is Baba Bharati\'s horse.', 'सुलतान बाबा भारती का घोड़ा है।'),
      },
    ),
  ],
};

const baba: Lesson = {
  id: 'hindi-ch4-baba-sultan',
  section: 'story',
  title: b('Baba Bharati and Sultan', 'बाबा भारती और सुलतान'),
  steps: [
    step(
      'temple',
      b(
        'Baba Bharati gave up money and land. He lived in a small temple outside the village and prayed.',
        'बाबा भारती ने धन और ज़मीन छोड़ दी थी। वे गाँव के बाहर छोटे मंदिर में रहकर भजन करते थे।',
      ),
      d => {
        thing(d, 'house', { at: [210, 190], size: 36 });
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 110 });
        d.after(0.5);
        lab(d, [215, 120], b('small temple', 'छोटा मंदिर'), { size: 13 });
        lab(d, [100, 52], b('Baba Bharati', 'बाबा भारती'), { size: 14 });
        ground(d);
      },
    ),
    step(
      'love',
      b(
        'He loved his strong, beautiful horse. He fed him and brushed him with his own hands.',
        'उन्हें अपना सुंदर, बलवान घोड़ा बहुत प्रिय था। वे उसे अपने हाथ से दाना खिलाते और खरहरा करते थे।',
      ),
      d => {
        person(d, { at: [90, 196], pose: 'hold', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [220, 196], scale: 1, facing: 'left' });
        d.after(0.6);
        heart(d, [155, 60], 16, { role: 'accent', stroke: 2.5 });
        lab(d, [220, 70], b('Sultan', 'सुलतान'), { size: 14 });
        ground(d);
      },
      ['horse'],
      {
        question: b('How did Baba Bharati spend the time left after prayer?', 'भजन से बचा समय बाबा भारती कैसे बिताते थे?'),
        options: [b('with his horse', 'अपने घोड़े के साथ'), b('in the market', 'बाज़ार में'), b('sleeping', 'सोकर')],
        answer: 0,
        why: b('The story says that time went to the horse.', 'कहानी में है कि वह समय घोड़े को अर्पण हो जाता था।'),
      },
    ),
    step(
      'ride',
      b(
        'Every evening he rode Sultan eight or ten miles. He said the horse walks like a peacock dancing for the clouds.',
        'हर शाम वे सुलतान पर आठ-दस मील घूमते थे। वे कहते थे कि वह बादल देखकर नाचते मोर की तरह चलता है।',
      ),
      d => {
        animal(d, 'horse', { at: [160, 196], scale: 1, action: 'walk' });
        person(d, { at: [158, 148], pose: 'sit', look: 'adult', height: 80 });
        thing(d, 'sun', { at: [270, 50], size: 16 });
        thing(d, 'cloud', { at: [70, 60], size: 24 });
        ground(d);
      },
    ),
  ],
};

const khadag: Lesson = {
  id: 'hindi-ch4-khadag-visit',
  section: 'story',
  title: b('Khadag Singh comes', 'खड्गसिंह का आना'),
  steps: [
    step(
      'dacoit',
      b(
        'Khadag Singh was a famous dacoit. People trembled at his name. He heard about Sultan and wanted to see him.',
        'खड्गसिंह प्रसिद्ध डाकू था। लोग उसका नाम सुनकर काँपते थे। उसने सुलतान के बारे में सुना और उसे देखना चाहा।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 115 });
        face(d, [230, 100], 28, -1);
        lab(d, [230, 150], b('people tremble', 'लोग काँपते हैं'), { size: 14 });
        lab(d, [100, 50], b('Khadag Singh', 'खड्गसिंह'), { size: 14 });
        ground(d);
      },
      ['bandit'],
    ),
    step(
      'meet',
      b(
        'One noon he came to Baba Bharati. He bowed and said, "The wish to see Sultan brought me."',
        'एक दिन दोपहर वह बाबा भारती के पास आया। उसने नमस्कार किया और बोला, "सुलतान की चाह खींच लाई।"',
      ),
      d => {
        person(d, { at: [90, 196], pose: 'stand', look: 'adult', height: 110 });
        front(d, { at: [210, 196], pose: 'namaste', height: 110 });
        bubble(d, [215, 40], 190, 30, b('Sultan brought me.', 'सुलतान की चाह खींच लाई।'), [212, 78]);
        ground(d);
      },
    ),
    step(
      'stable',
      b(
        'Baba showed the horse with pride. Khadag Singh looked at it with surprise.',
        'बाबा ने घोड़ा घमंड से दिखाया। खड्गसिंह ने उसे आश्चर्य से देखा।',
      ),
      d => {
        person(d, { at: [70, 196], pose: 'point', look: 'adult', height: 105 });
        animal(d, 'horse', { at: [170, 196], scale: 0.9, facing: 'left' });
        person(d, { at: [270, 196], pose: 'stand', look: 'adult', height: 105, facing: 'left' });
        d.after(0.6);
        lab(d, [70, 50], b('pride', 'घमंड'), { size: 15, role: 'accent' });
        lab(d, [270, 50], b('surprise', 'आश्चर्य'), { size: 15, role: 'primary' });
        ground(d);
      },
      ['surprise'],
      {
        question: b('How did Khadag Singh look at the horse?', 'खड्गसिंह ने घोड़े को कैसे देखा?'),
        options: [b('with surprise', 'आश्चर्य से'), b('with pride', 'घमंड से'), b('with sleep', 'नींद से')],
        answer: 0,
        why: b('Baba showed it with pride, the dacoit looked in surprise.', 'बाबा ने घमंड से दिखाया, डाकू ने आश्चर्य से देखा।'),
      },
    ),
    step(
      'threat',
      b(
        'Baba rode Sultan fast. Khadag Singh burned with envy and said he would not let the horse stay with Baba.',
        'बाबा ने सुलतान दौड़ाया। खड्गसिंह जल उठा और बोला कि घोड़ा आपके पास न रहने दूँगा।',
      ),
      d => {
        animal(d, 'horse', { at: [100, 196], scale: 0.9, action: 'run' });
        person(d, { at: [250, 196], pose: 'say', look: 'adult', height: 105, facing: 'left' });
        bubble(d, [220, 40], 190, 30, b('I will take the horse!', 'घोड़ा न रहने दूँगा!'), [248, 80]);
        ground(d);
      },
    ),
  ],
};

const fear: Lesson = {
  id: 'hindi-ch4-fear',
  section: 'story',
  title: b('Baba is afraid', 'बाबा का भय'),
  steps: [
    step(
      'guard',
      b(
        'Baba could not sleep. He guarded the stable all night, afraid of Khadag Singh.',
        'बाबा को नींद नहीं आती थी। वे खड्गसिंह के डर से सारी रात अस्तबल की रखवाली करते थे।',
      ),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 16 });
        thing(d, 'star', { at: [110, 40], size: 8 });
        person(d, { at: [110, 196], pose: 'hold', look: 'adult', height: 110 });
        d.line([140, 130], [140, 196], { role: 'ink', stroke: 4 });
        animal(d, 'horse', { at: [250, 196], scale: 0.9, facing: 'left' });
        ground(d);
      },
      ['fear'],
    ),
    step(
      'months',
      b(
        'Many months passed and Khadag Singh did not come. Baba became careless and thought the fear was a dream.',
        'कई मास बीत गए, खड्गसिंह नहीं आया। बाबा असावधान हो गए और उस भय को स्वप्न जैसा झूठा समझने लगे।',
      ),
      d => {
        [50, 120, 190, 260].forEach((x, i) => {
          card(d, [x, 90], 56, 40, b(`month ${i + 1}`, `मास ${i + 1}`), { size: 13, at: i * 0.5 });
        });
        d.after(2.2);
        lab(d, [160, 160], b('he does not come', 'वह नहीं आया'), { size: 15, role: 'accent' });
        lab(d, [160, 195], b('Baba becomes careless', 'बाबा असावधान'), { size: 15, role: 'primary' });
      },
      [],
      {
        question: b('Why did Baba become careless?', 'बाबा असावधान क्यों हो गए?'),
        options: [b('many months passed, he did not come', 'कई मास बीते, वह नहीं आया'), b('he sold the horse', 'उन्होंने घोड़ा बेच दिया'), b('he went far away', 'वे दूर चले गए')],
        answer: 0,
        why: b('Time passed and nothing happened.', 'समय बीता और कुछ नहीं हुआ।'),
      },
    ),
  ],
};

const trick: Lesson = {
  id: 'hindi-ch4-trick',
  section: 'story',
  title: b('The trick', 'धोखा'),
  steps: [
    step(
      'voice',
      b(
        'One evening Baba was riding Sultan. A voice called, "O Baba, listen to this poor man!"',
        'एक शाम बाबा सुलतान पर जा रहे थे। आवाज़ आई, "ओ बाबा, इस कंगले की सुनते जाना।"',
      ),
      d => {
        animal(d, 'horse', { at: [90, 196], scale: 0.9, action: 'walk' });
        person(d, { at: [88, 150], pose: 'sit', look: 'adult', height: 75 });
        thing(d, 'tree', { at: [250, 196], size: 36 });
        person(d, { at: [225, 196], pose: 'sit', look: 'adult', height: 60, facing: 'left' });
        bubble(d, [200, 36], 200, 30, b('Listen, Baba!', 'ओ बाबा, सुनते जाना!'), [225, 140]);
        ground(d);
      },
    ),
    step(
      'lift',
      b(
        'The man said he was lame and needed to go to Ramavala. Baba got down and put him on the horse.',
        'वह अपाहिज बोला कि उसे रामावाला जाना है। बाबा उतरे और उसे घोड़े पर बिठा दिया।',
      ),
      d => {
        animal(d, 'horse', { at: [170, 196], scale: 0.9, facing: 'right' });
        person(d, { at: [172, 150], pose: 'sit', look: 'adult', height: 75 });
        person(d, { at: [80, 196], pose: 'walk', look: 'adult', height: 110 });
        d.after(0.6);
        lab(d, [80, 50], b('Baba walks', 'बाबा पैदल'), { size: 14 });
        lab(d, [220, 100], b('"lame" man', '"अपाहिज"'), { size: 14, role: 'accent' });
        ground(d);
      },
      ['prayer'],
    ),
    step(
      'gallop',
      b(
        'Suddenly the reins slipped. The "lame" man sat tall and galloped away. He was Khadag Singh!',
        'अचानक लगाम छूट गई। "अपाहिज" तनकर बैठा और घोड़ा दौड़ा ले गया। वह खड्गसिंह था!',
      ),
      d => {
        person(d, { at: [60, 196], pose: 'armsUp', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [100, 196], scale: 0.9, action: 'run', move: { at: 0.8, dur: 2, translate: [45, 0] } });
        d.after(0.5);
        lab(d, [60, 50], b('shock!', 'चीख!'), { size: 16, role: 'accent' });
        ground(d);
      },
      ['bandit'],
      {
        question: b('Who was the "lame" man?', 'वह "अपाहिज" असल में कौन था?'),
        options: [b('Khadag Singh', 'खड्गसिंह'), b('Durga Dutt', 'दुर्गादत्त'), b('a poor traveller', 'एक गरीब यात्री')],
        answer: 0,
        why: b('The dacoit pretended to be lame.', 'डाकू ने अपाहिज होने का नाटक किया था।'),
      },
    ),
  ],
};

const request: Lesson = {
  id: 'hindi-ch4-request',
  section: 'story',
  title: b('Baba\'s request', 'बाबा की प्रार्थना'),
  steps: [
    step(
      'stop',
      b(
        'Baba shouted, "Wait a moment!" Khadag Singh stopped the horse.',
        'बाबा पूरे बल से चिल्लाए, "ज़रा ठहर जाओ।" खड्गसिंह ने घोड़ा रोक लिया।',
      ),
      d => {
        person(d, { at: [70, 196], pose: 'say', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [230, 196], scale: 0.9, facing: 'left' });
        person(d, { at: [230, 150], pose: 'sit', look: 'adult', height: 75 });
        bubble(d, [120, 36], 150, 28, b('Wait a moment!', 'ज़रा ठहर जाओ!'), [75, 80]);
        ground(d);
      },
    ),
    step(
      'promise',
      b(
        'Baba said, "The horse is yours. Only do not tell anyone how you got it."',
        'बाबा ने कहा, "घोड़ा अब तुम्हारा है। बस यह घटना किसी के सामने प्रकट न करना।"',
      ),
      d => {
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 110 });
        person(d, { at: [230, 196], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        card(d, [160, 60], 150, 36, b('tell no one', 'किसी को न बताना'), { size: 15, role: 'accent' });
        d.line([135, 120], [185, 120], { role: 'accent', stroke: 4 });
        ground(d);
      },
      [],
      {
        question: b('What did Baba ask Khadag Singh?', 'बाबा ने खड्गसिंह से क्या माँगा?'),
        options: [b('to tell no one about it', 'किसी को यह घटना न बताना'), b('to return the horse', 'घोड़ा लौटाना'), b('to pay money', 'पैसे देना')],
        answer: 0,
        why: b('He gave the horse and asked only for silence.', 'उन्होंने घोड़ा दे दिया और केवल मौन माँगा।'),
      },
    ),
    step(
      'trust',
      b(
        'Baba feared that people would stop trusting the poor if they heard. "The world will lose trust."',
        'बाबा को डर था कि लोग गरीबों पर विश्वास करना छोड़ देंगे। "दुनिया से विश्वास उठ जाएगा।"',
      ),
      d => {
        person(d, { at: [80, 196], pose: 'stand', look: 'adult', height: 100 });
        person(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 85, facing: 'left' });
        thing(d, 'bowl', { at: [200, 190], size: 12 });
        heart(d, [250, 110], 22, { role: 'accent', stroke: 2.5 });
        lab(d, [250, 150], b('trust', 'विश्वास'), { size: 15 });
        ground(d);
      },
      ['belief'],
    ),
  ],
};

const ending: Lesson = {
  id: 'hindi-ch4-ending',
  section: 'story',
  title: b('Sultan comes home', 'सुलतान लौट आया'),
  steps: [
    step(
      'night',
      b(
        'That night Khadag Singh brought Sultan back. He tied him in the stable, closed the gate, and cried with regret.',
        'उसी रात खड्गसिंह सुलतान को लौटा लाया। उसने उसे अस्तबल में बाँधा, फाटक बंद किया और पश्चाताप से रोया।',
      ),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 16 });
        animal(d, 'horse', { at: [90, 196], scale: 0.9, facing: 'right' });
        thing(d, 'house', { at: [100, 120], size: 0 });
        d.line([160, 90], [160, 196], { role: 'ink', stroke: 4 });
        d.line([185, 90], [185, 196], { role: 'ink', stroke: 4 });
        person(d, { at: [255, 196], pose: 'stand', look: 'adult', height: 105, facing: 'left' });
        face(d, [255, 60], 0.01, 0);
        lab(d, [255, 42], b('tears of regret', 'पश्चाताप के आँसू'), { size: 13, role: 'accent' });
        ground(d);
      },
      ['tear'],
    ),
    step(
      'morning',
      b(
        'At dawn Baba came to the stable. Sultan neighed. Baba hugged him and wept with joy.',
        'भोर में बाबा अस्तबल पहुँचे। सुलतान हिनहिनाया। बाबा उससे लिपटकर खुशी से रोने लगे।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 110 });
        animal(d, 'horse', { at: [215, 196], scale: 0.95, facing: 'left' });
        heart(d, [160, 70], 16, { role: 'accent', stroke: 2.5 });
        lab(d, [215, 66], b('neigh!', 'हिनहिन!'), { size: 15 });
        ground(d);
      },
      ['horse'],
    ),
    step(
      'tears',
      b(
        'The tears of the Baba and of Khadag Singh fell on the same spot of earth and mixed.',
        'बाबा और खड्गसिंह के आँसू उसी जगह की मिट्टी पर गिरे और आपस में मिल गए।',
      ),
      d => {
        d.line([30, 170], [290, 170], { role: 'ink', stroke: 3 });
        person(d, { at: [70, 170], pose: 'stand', look: 'adult', height: 80 });
        person(d, { at: [250, 170], pose: 'stand', look: 'adult', height: 80, facing: 'left' });
        d.at(0.5);
        d.path([[110, 100], [140, 166]], { role: 'primary', dash: true, stroke: 2.5, dur: 1 });
        d.path([[210, 100], [180, 166]], { role: 'accent', dash: true, stroke: 2.5, dur: 1 });
        d.circle([160, 172], 10, { role: 'primary', fill: 'tint', at: 1.6 });
        lab(d, [160, 210], b('tears mix on the soil', 'मिट्टी पर आँसुओं का मेल'), { size: 14 });
      },
      [],
      {
        question: b('Whose tears mixed on the soil?', 'मिट्टी पर किन-किन के आँसू मिले?'),
        options: [b('Baba Bharati and Khadag Singh', 'बाबा भारती और खड्गसिंह'), b('Sultan and the cow', 'सुलतान और गाय'), b('two villagers', 'दो गाँववाले')],
        answer: 0,
        why: b('Both cried at the same place.', 'दोनों उसी स्थान पर रोए थे।'),
      },
    ),
    step(
      'title',
      b(
        'Baba lost the horse (haar) but won the dacoit\'s heart (jeet). That is why the story is "Haar ki Jeet".',
        'बाबा ने घोड़ा खोया (हार), पर डाकू का हृदय जीत लिया (जीत)। इसलिए कहानी का नाम "हार की जीत" है।',
      ),
      d => {
        card(d, [90, 80], 110, 40, b('haar: horse lost', 'हार: घोड़ा गया'), { size: 15 });
        card(d, [230, 80], 110, 40, b('jeet: heart won', 'जीत: हृदय जीता'), { size: 15, role: 'primary' });
        arrow(d, [150, 80], [170, 80], { role: 'accent', stroke: 3 });
        heart(d, [160, 160], 26, { role: 'accent', stroke: 3 });
      },
    ),
  ],
};

const feelings: Lesson = {
  id: 'hindi-ch4-feelings',
  section: 'language',
  title: b('Feelings in the story', 'मन के भाव'),
  steps: [
    step(
      'surprise',
      b(
        'Khadag Singh felt chakit (amazed) when he saw Sultan. He was adheer (restless) to see the horse run.',
        'सुलतान को देखकर खड्गसिंह चकित हुआ। वह उसकी चाल देखने को अधीर था।',
      ),
      d => {
        face(d, [90, 100], 38, 2);
        face(d, [230, 100], 38, 0);
        lab(d, [90, 170], b('chakit (amazed)', 'चकित'), { size: 16 });
        lab(d, [230, 170], b('adheer (restless)', 'अधीर'), { size: 16 });
        lab(d, [90, 195], b('Khadag Singh', 'खड्गसिंह'), { size: 12 });
        lab(d, [230, 195], b('Khadag Singh', 'खड्गसिंह'), { size: 12 });
      },
      ['surprise'],
    ),
    step(
      'joy-fear',
      b(
        'Baba felt prasannata (joy) on his ride. After the threat he felt dar (fear).',
        'सवारी में बाबा को प्रसन्नता हुई। धमकी के बाद उन्हें डर लगा।',
      ),
      d => {
        face(d, [90, 100], 38, 1);
        face(d, [230, 100], 38, -1);
        lab(d, [90, 170], b('prasannata (joy)', 'प्रसन्नता'), { size: 16 });
        lab(d, [230, 170], b('dar (fear)', 'डर'), { size: 16 });
        lab(d, [90, 195], b('Baba, on the ride', 'बाबा, सवारी में'), { size: 12 });
        lab(d, [230, 195], b('Baba, after the threat', 'बाबा, धमकी के बाद'), { size: 12 });
      },
      ['fear'],
    ),
    step(
      'pity-despair',
      b(
        'The "lame" man\'s voice had karuna (pity). When Sultan was gone, Baba felt nirasha (despair).',
        '"अपाहिज" की आवाज़ में करुणा थी। सुलतान जाने पर बाबा को निराशा हुई।',
      ),
      d => {
        face(d, [90, 100], 38, 0);
        face(d, [230, 100], 38, -1);
        lab(d, [90, 170], b('karuna (pity)', 'करुणा'), { size: 16 });
        lab(d, [230, 170], b('nirasha (despair)', 'निराशा'), { size: 16 });
        lab(d, [90, 195], b('in the voice', 'आवाज़ में'), { size: 12 });
        lab(d, [230, 195], b('Baba, horse gone', 'बाबा, घोड़ा गया'), { size: 12 });
      },
      ['despair'],
      {
        question: b('Which feeling did Khadag Singh have on seeing Sultan?', 'सुलतान को देखकर खड्गसिंह को क्या भाव हुआ?'),
        options: [b('chakit (amazed)', 'चकित'), b('nirasha (despair)', 'निराशा'), b('karuna (pity)', 'करुणा')],
        answer: 0,
        why: b('He looked at the horse with surprise.', 'उसने घोड़े को आश्चर्य से देखा।'),
      },
    ),
  ],
};

const adjectives: Lesson = {
  id: 'hindi-ch4-adjectives',
  section: 'language',
  title: b('Words that describe: visheshan', 'गुण बताने वाले शब्द: विशेषण'),
  steps: [
    step(
      'three',
      b(
        'Baba Bharati is dayalu (kind). Khadag Singh is bahubali (strong-armed). Sultan is sundar (beautiful).',
        'बाबा भारती दयालु हैं। खड्गसिंह बाहुबली है। सुलतान सुंदर है।',
      ),
      d => {
        person(d, { at: [60, 180], pose: 'stand', look: 'adult', height: 90 });
        person(d, { at: [150, 180], pose: 'stand', look: 'adult', height: 90 });
        animal(d, 'horse', { at: [250, 180], scale: 0.8, facing: 'left' });
        d.after(0.5);
        card(d, [60, 52], 80, 28, b('dayalu', 'दयालु'), { size: 15, role: 'primary' });
        card(d, [150, 52], 80, 28, b('bahubali', 'बाहुबली'), { size: 15, role: 'primary' });
        card(d, [250, 52], 80, 28, b('sundar', 'सुंदर'), { size: 15, role: 'primary' });
        ground(d, 184);
      },
    ),
    step(
      'meaning',
      b(
        'Words that tell the quality or nature of someone are called visheshan (adjectives).',
        'किसी की विशेषता, गुण या स्वभाव बताने वाले शब्दों को विशेषण कहते हैं।',
      ),
      d => {
        card(d, [160, 50], 130, 34, b('visheshan', 'विशेषण'), { size: 20, role: 'accent' });
        d.after(0.5);
        card(d, [60, 140], 80, 30, b('dayalu', 'दयालु'), { size: 15 });
        card(d, [160, 140], 80, 30, b('bahubali', 'बाहुबली'), { size: 15 });
        card(d, [260, 140], 80, 30, b('sundar', 'सुंदर'), { size: 15 });
        arrow(d, [70, 125], [140, 70], { role: 'primary', stroke: 2.5 });
        arrow(d, [160, 125], [160, 70], { role: 'primary', stroke: 2.5 });
        arrow(d, [250, 125], [180, 70], { role: 'primary', stroke: 2.5 });
        lab(d, [160, 200], b('quality words', 'गुण बताने वाले शब्द'), { size: 14 });
      },
      [],
      {
        question: b('Which of these is a visheshan?', 'इनमें से विशेषण कौन-सा है?'),
        options: [b('sundar (beautiful)', 'सुंदर'), b('Sultan', 'सुलतान'), b('ghoda (horse)', 'घोड़ा')],
        answer: 0,
        why: b('"Sundar" tells the quality of the horse.', '"सुंदर" घोड़े का गुण बताता है।'),
      },
    ),
  ],
};

const idiomA: Lesson = {
  id: 'hindi-ch4-idioms-1',
  section: 'language',
  title: b('Idioms from the story (1)', 'कहानी से मुहावरे (1)'),
  steps: [
    step(
      'lattu',
      b(
        '"Lattu hona" means to be very fond of something. Baba was lattu on Sultan\'s walk.',
        '"लट्टू होना" का अर्थ है किसी पर मोहित होना। बाबा सुलतान की चाल पर लट्टू थे।',
      ),
      d => {
        glyph(d, top, { at: [90, 110], size: 34 });
        d.after(0.5);
        heart(d, [200, 90], 22, { role: 'accent', stroke: 2.5 });
        animal(d, 'horse', { at: [250, 190], scale: 0.7, facing: 'left' });
        card(d, [160, 40], 130, 30, b('lattu hona', 'लट्टू होना'), { size: 17, role: 'accent' });
        lab(d, [160, 210], b('very fond of', 'बहुत मोहित होना'), { size: 14 });
      },
    ),
    step(
      'saanp',
      b(
        '"Hriday par saanp lotna" means to burn with envy. Khadag Singh felt this when he saw Sultan.',
        '"हृदय पर साँप लोटना" का अर्थ है जलन होना। सुलतान को देखकर खड्गसिंह को ऐसा हुआ।',
      ),
      d => {
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 115 });
        glyph(d, snake, { at: [112, 120], size: 20 });
        card(d, [215, 80], 170, 40, b('saanp lotna', 'साँप लोटना'), { size: 17, role: 'accent' });
        lab(d, [215, 130], b('envy, jealousy', 'जलन, ईर्ष्या'), { size: 15 });
        ground(d);
      },
      [],
      {
        question: b('"Hriday par saanp lotna" means:', '"हृदय पर साँप लोटना" का अर्थ है:'),
        options: [b('to feel envy', 'जलन होना'), b('to feel sleepy', 'नींद आना'), b('to feel cold', 'ठंड लगना')],
        answer: 0,
        why: b('The dacoit was jealous of Baba\'s horse.', 'डाकू को बाबा के घोड़े से जलन हुई।'),
      },
    ),
    step(
      'phoole',
      b(
        '"Phoole na samana" means to be extremely happy. Baba could not hold his joy on Sultan.',
        '"फूले न समाना" का अर्थ है बहुत खुश होना। सुलतान पर सवार बाबा खुशी से फूले न समाते थे।',
      ),
      d => {
        front(d, { at: [110, 196], pose: 'armsUp', height: 115 });
        thing(d, 'star', { at: [60, 70], size: 10 });
        thing(d, 'star', { at: [160, 60], size: 10 });
        card(d, [235, 90], 140, 40, b('phoole na samana', 'फूले न समाना'), { size: 15, role: 'accent' });
        lab(d, [235, 140], b('very happy', 'बहुत खुश'), { size: 15 });
        ground(d);
      },
    ),
  ],
};

const idiomB: Lesson = {
  id: 'hindi-ch4-idioms-2',
  section: 'language',
  title: b('Idioms from the story (2)', 'कहानी से मुहावरे (2)'),
  steps: [
    step(
      'munh-modna',
      b(
        '"Munh mod lena" means to turn away. Baba turned away from Sultan as if he had no link with him.',
        '"मुँह मोड़ लेना" का अर्थ है संबंध तोड़ लेना। बाबा ने सुलतान से ऐसे मुँह मोड़ा जैसे कोई संबंध ही न हो।',
      ),
      d => {
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        animal(d, 'horse', { at: [230, 196], scale: 0.9, facing: 'right' });
        card(d, [160, 40], 150, 30, b('munh mod lena', 'मुँह मोड़ लेना'), { size: 16, role: 'accent' });
        lab(d, [160, 215], b('turn away', 'मुँह फेर लेना'), { size: 14 });
        ground(d);
      },
    ),
    step(
      'mukh-khilna',
      b(
        '"Mukh khil jana" means the face lights up with joy. Sultan made Baba\'s face bloom like a flower.',
        '"मुख खिल जाना" का अर्थ है चेहरा खुशी से चमक उठना। सुलतान को देखकर बाबा का मुख फूल जैसा खिल जाता था।',
      ),
      d => {
        face(d, [100, 110], 42, 1);
        thing(d, 'flower', { at: [220, 120], size: 24 });
        card(d, [160, 40], 150, 30, b('mukh khil jana', 'मुख खिल जाना'), { size: 16, role: 'accent' });
        lab(d, [160, 195], b('face lights up', 'चेहरा खिल उठना'), { size: 14 });
      },
      [],
      {
        question: b('"Mukh khil jana" means:', '"मुख खिल जाना" का अर्थ है:'),
        options: [b('the face lights up with joy', 'चेहरा खुशी से चमकना'), b('the face turns pale', 'चेहरा पीला पड़ना'), b('to wash the face', 'मुँह धोना')],
        answer: 0,
        why: b('A flower blooms; a happy face blooms too.', 'फूल खिलता है, खुश चेहरा भी खिलता है।'),
      },
    ),
    step(
      'nyochhavar',
      b(
        '"Nyochhavar kar dena" means to give up everything for someone. Baba gave his love and horse for trust.',
        '"न्योछावर कर देना" का अर्थ है किसी के लिए सब कुछ त्याग देना। बाबा ने विश्वास के लिए अपना प्रिय घोड़ा दे दिया।',
      ),
      d => {
        person(d, { at: [90, 196], pose: 'hold', look: 'adult', height: 110 });
        arrow(d, [130, 130], [190, 130], { role: 'accent', stroke: 3 });
        heart(d, [250, 130], 24, { role: 'accent', stroke: 2.5 });
        card(d, [160, 40], 160, 30, b('nyochhavar kar dena', 'न्योछावर कर देना'), { size: 15, role: 'accent' });
        lab(d, [250, 175], b('trust', 'विश्वास'), { size: 14 });
        ground(d);
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'hindi',
  number: 4,
  topicId: 'class6.hindi.4',
  title: { en: 'Victory in Defeat', hi: 'हार की जीत' },
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '4' },
    { id: 'language', title: b('Language', 'भाषा की बातें'), ref: '4' },
  ],
  lessons: [people, baba, khadag, fear, trick, request, ending, feelings, adjectives, idiomA, idiomB],
};
