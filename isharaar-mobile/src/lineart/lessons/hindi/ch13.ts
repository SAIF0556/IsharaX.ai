/**
 * Class 6 Hindi, chapter 13: The Tree Speaks (पेड़ की बात). Book: Class_6_Books/Hindi/fhml113.pdf.
 * An essay by जगदीशचंद्र बसु (translated from Bangla by शंकर सेन). Picture lessons for this chapter.
 * Guide: docs/line-art-authoring.md (section 6). Lesson ids start with `hindi-ch13-`.
 * Test: __tests__/lineart/hindi/chapter13.test.ts. Ideas are retold in our own words and drawn from scratch.
 */
import { bee, moth, mouth, seedling, windowPane } from '@/lineart/gen/hindi/ch13-art';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { animal } from '@/lineart/gen/figures';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const chk = (q: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question: q, options, answer, why });

/** Facts printed in the chapter. */
export const FACTS = {
  author: 'जगदीशचंद्र बसु',
  born: 1858,
  died: 1937,
  translator: 'शंकर सेन',
  seasons: ['सर्दी', 'वसंत', 'वर्षा'],
  parts: { down: 'जड़', up: 'तना' },
  /** The chain of sunlight: sun, plant, animal, person. */
  chain: ['सूर्य', 'पेड़-पौधे', 'पशु', 'हम'],
  meaningPairs: 6,
};

const SOIL = 150;
const soil = (d: Parameters<typeof ground>[0], y = SOIL) => d.line([30, y], [290, y], { role: 'accent', stroke: 3, at: 0 });

// ---------------------------------------------------------------------------------------------------
const seedSleep: Lesson = {
  id: 'hindi-ch13-seed-sleep',
  section: 'seed',
  title: cap('The seed waits', 'बीज इंतज़ार करता है'),
  steps: [
    step(
      'under',
      cap('For many days the seeds lay under the soil. Month after month went by.', 'बहुत दिनों तक बीज मिट्टी के नीचे पड़े रहे। महीना-दर-महीना बीतता गया।'),
      d => {
        soil(d);
        [80, 130, 190, 240].forEach((x, i) => d.circle([x, 185], 7, { role: 'primary', stroke: 3, at: i * 0.3 }));
        d.text([160, 120], cap('seeds under the soil', 'मिट्टी के नीचे बीज'), { size: 18, at: 1.2 });
      },
      ['seed', 'soil'],
    ),
    step(
      'seasons',
      cap('After winter came spring. Then the rains began, and it rained for a day or two.', 'सर्दियों के बाद वसंत आया। फिर वर्षा की शुरुआत हुई और दो-एक दिन पानी बरसा।'),
      d => {
        FACTS.seasons.forEach((s, i) => {
          const x = 60 + i * 100;
          d.rect([x - 40, 70], [x + 40, 110], { role: i === 2 ? 'accent' : 'primary', stroke: i === 2 ? 4 : 2, at: i * 0.6 });
          d.text([x, 98], s, { size: 18, at: i * 0.6 + 0.2 });
          if (i < 2) {
            d.line([x + 44, 90], [x + 56, 90], { role: 'ink', stroke: 3, at: i * 0.6 + 0.4 });
          }
        });
        thing(d, 'rain', { at: [260, 160], size: 30, start: 1.8 });
      },
      ['cloud'],
      chk(
        cap('Which season comes after winter?', 'सर्दियों के बाद कौन-सा मौसम आया?'),
        [cap('Spring', 'वसंत'), cap('Rainy season', 'वर्षा'), cap('Summer', 'गर्मी')],
        0,
        cap('First spring came, then the rains.', 'पहले वसंत आया, फिर वर्षा।'),
      ),
    ),
    step(
      'call',
      cap('It was as if someone called the baby seed: "Do not sleep. Rise up and see the light of the sun!"', 'मानो कोई शिशु को पुकार रहा हो: "सोए मत रहो, ऊपर उठो, सूरज की रोशनी देखो!"'),
      d => {
        soil(d);
        d.circle([160, 182], 8, { role: 'primary', stroke: 3, at: 0 });
        thing(d, 'sun', { at: [160, 50], size: 20, start: 0.4 });
        d.line([160, 80], [160, 125], { role: 'accent', stroke: 3, dash: true, at: 0.9 });
        d.text([240, 100], cap('Rise up!', 'ऊपर उठो!'), { size: 18, role: 'accent', at: 1.2 });
      },
      ['light'],
    ),
  ],
};

const sprout: Lesson = {
  id: 'hindi-ch13-sprout',
  section: 'seed',
  title: cap('The seed sprouts', 'अंकुर फूटता है'),
  steps: [
    step(
      'crack',
      cap('Slowly the lid of the seed cracked. Between two soft leaves the sprout (अंकुर) came out.', 'धीरे-धीरे बीज का ढक्कन दरक गया। दो कोमल पत्तियों के बीच से अंकुर बाहर निकला।'),
      d => {
        d.path([[110, 120], [100, 150], [130, 175]], { role: 'primary', stroke: 3, at: 0 });
        d.path([[210, 120], [220, 150], [190, 175]], { role: 'primary', stroke: 3, at: 0.2 });
        d.line([160, 160], [160, 105], { role: 'accent', stroke: 4, at: 0.8 });
        d.path([[160, 105], [135, 90], [150, 112]], { role: 'primary', stroke: 3, at: 1.2 });
        d.path([[160, 105], [185, 90], [170, 112]], { role: 'primary', stroke: 3, at: 1.4 });
        d.text([160, 205], cap('the seed splits', 'बीज फट गया'), { size: 16, at: 1.6 });
      },
      ['seed', 'leaf'],
    ),
    step(
      'root-stem',
      cap('One part of the sprout goes down into the soil. It is the जड़ (root). The part that rises up is the तना (stem).', 'अंकुर का जो भाग मिट्टी में जाता है, वह जड़ है। जो भाग ऊपर बढ़ता है, वह तना है।'),
      d => {
        soil(d, 130);
        seedling(d, 160, 130, 60);
        d.text([95, 100], cap('stem', 'तना'), { size: 18, role: 'primary', at: 1 });
        d.text([95, 170], cap('root', 'जड़'), { size: 18, role: 'accent', at: 1.2 });
        d.line([125, 100], [155, 100], { role: 'primary', dash: true, at: 1.1 });
        d.line([125, 168], [158, 160], { role: 'accent', dash: true, at: 1.3 });
      },
      ['seed', 'branch'],
      chk(
        cap('Which part grows down into the soil?', 'कौन-सा भाग मिट्टी में नीचे जाता है?'),
        [cap('Root (जड़)', 'जड़'), cap('Stem (तना)', 'तना')],
        0,
        cap('The root goes down. The stem goes up.', 'जड़ नीचे जाती है, तना ऊपर।'),
      ),
    ),
    step(
      'baby',
      cap('The rising sprout looks like a baby lifting its tiny head to see the new world in wonder.', 'ऊपर उठता अंकुर ऐसा लगता है जैसे शिशु अपना नन्हा सिर उठाकर आश्चर्य से नई दुनिया देख रहा हो।'),
      d => {
        soil(d, 160);
        seedling(d, 110, 160, 50);
        person(d, { at: [230, 196], pose: 'stand', look: 'boy', height: 70, start: 0.6 });
        d.path([[135, 100], [175, 85], [215, 110]], { role: 'accent', dash: true, at: 1.2 });
        d.text([160, 60], cap('wonder', 'आश्चर्य'), { size: 18, role: 'accent', at: 1.6 });
      },
      [],
    ),
  ],
};

const upside: Lesson = {
  id: 'hindi-ch13-upside-down',
  section: 'seed',
  title: cap('Root down, stem up', 'जड़ नीचे, तना ऊपर'),
  steps: [
    step(
      'always',
      cap('Every plant has a root and a stem. However you keep it, the root goes down and the stem goes up.', 'सभी पेड़-पौधों में जड़ और तना होते हैं। उन्हें जैसे भी रखो, जड़ नीचे जाती है और तना ऊपर।'),
      d => {
        soil(d, 130);
        seedling(d, 110, 130, 60);
        seedling(d, 210, 130, 45);
        d.text([110, 205], cap('root: down', 'जड़: नीचे'), { size: 16, role: 'accent', at: 1 });
        d.text([210, 205], cap('stem: up', 'तना: ऊपर'), { size: 16, role: 'primary', at: 1.2 });
      },
      ['earth'],
    ),
    step(
      'pot',
      cap('A plant was in a pot. The writer hung the pot upside down for some days. The plant hung with its head down and the roots up.', 'एक गमले में पौधा था। लेखक ने कुछ दिन गमले को औंधा लटका दिया। पौधे का सिर नीचे और जड़ ऊपर रही।'),
      d => {
        d.line([160, 30], [160, 60], { role: 'ink', stroke: 3, at: 0 });
        thing(d, 'pot', { at: [160, 105], size: 30, start: 0.2, rotate: 180 });
        d.line([160, 125], [160, 175], { role: 'primary', stroke: 4, at: 0.8 });
        d.path([[160, 175], [140, 190], [158, 183]], { role: 'primary', stroke: 3, at: 1 });
        d.path([[160, 175], [180, 190], [162, 183]], { role: 'primary', stroke: 3, at: 1.1 });
        d.text([250, 150], cap('upside down', 'औंधा'), { size: 16, role: 'accent', at: 1.3 });
      },
      [],
    ),
    step(
      'turn',
      cap('After a day or two the leaves and branches bent and rose upward. The root turned and hung downward. It was as if the plant knew the secret.', 'दो-एक दिन बाद पत्तियाँ और डालियाँ टेढ़ी होकर ऊपर उठ आईं। जड़ घूमकर नीचे लटक गई। जैसे पौधे को भेद पता चल गया।'),
      d => {
        d.line([160, 30], [160, 60], { role: 'ink', stroke: 3, at: 0 });
        thing(d, 'pot', { at: [160, 105], size: 30, start: 0, rotate: 180 });
        d.path([[160, 125], [160, 150], [125, 175], [125, 200]], { role: 'primary', stroke: 4, at: 0.4, dur: 1 });
        d.path([[125, 200], [112, 188]], { role: 'primary', stroke: 3, at: 1.4 });
        d.path([[125, 200], [138, 188]], { role: 'primary', stroke: 3, at: 1.5 });
        d.path([[160, 125], [180, 150], [200, 190]], { role: 'accent', stroke: 3, at: 1.6 });
        d.text([250, 160], cap('leaves rise up', 'पत्तियाँ ऊपर'), { size: 14, role: 'primary', at: 1.8 });
      },
      [ 'leaf'],
      chk(
        cap('What did the plant "know"?', 'पौधे को कौन-सा भेद पता चल गया?'),
        [cap('Light comes from above', 'प्रकाश ऊपर से आ रहा है'), cap('Someone punished it', 'किसी ने उसे सज़ा दी है')],
        0,
        cap('The book says the plant finds the light above, so it turns up.', 'पौधा प्रकाश की ओर ऊपर मुड़ता है।'),
      ),
    ),
  ],
};

const eat: Lesson = {
  id: 'hindi-ch13-food',
  section: 'food',
  title: cap('How plants eat', 'पौधे भोजन कैसे करते हैं'),
  steps: [
    step(
      'teeth',
      cap('We have teeth and can eat hard food. Small babies have no teeth and can only drink milk. Plants have no teeth either.', 'हमारे दाँत हैं, हम कठोर चीज़ खा सकते हैं। नन्हें बच्चों के दाँत नहीं होते, वे केवल दूध पीते हैं। पेड़-पौधों के भी दाँत नहीं होते।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'eat', look: 'adult', height: 100 });
        d.text([80, 70], cap('teeth: hard food', 'दाँत: कठोर भोजन'), { size: 14, at: 0.6 });
        thing(d, 'bottle', { at: [170, 170], size: 12, start: 1 });
        d.text([170, 120], cap('baby: milk', 'शिशु: दूध'), { size: 14, at: 1.2 });
        thing(d, 'plant', { at: [255, 196], size: 24, start: 1.6 });
        d.text([255, 120], cap('plant: liquid', 'पौधा: तरल'), { size: 14, role: 'primary', at: 1.8 });
      },
      ['tooth', 'fluid'],
    ),
    step(
      'sugar',
      cap('When water is added to sugar, the sugar melts. When water is added to soil, many things in the soil melt too.', 'चीनी में पानी डालने पर चीनी गल जाती है। माटी में पानी डालने पर उसके बहुत-से द्रव्य गल जाते हैं।'),
      d => {
        d.rect([50, 80], [120, 150], { role: 'ink', at: 0 });
        d.rect([60, 130], [70, 140], { role: 'accent', at: 0.4, hideAt: 1.5 });
        d.rect([75, 133], [85, 143], { role: 'accent', at: 0.4, hideAt: 1.5 });
        d.line([52, 100], [118, 100], { role: 'primary', stroke: 3, at: 0.8 });
        d.text([85, 175], cap('sugar melts', 'चीनी गल गई'), { size: 14, at: 1.6 });
        d.line([130, 115], [185, 115], { role: 'ink', stroke: 3, at: 1.8 });
        soil(d, 130);
        d.line([200, 130], [270, 130], { role: 'accent', stroke: 3, at: 1.8 });
        d.circle([220, 150], 3, { role: 'primary', at: 2.2 });
        d.circle([240, 160], 3, { role: 'primary', at: 2.3 });
        d.text([240, 190], cap('soil in water', 'माटी में पानी'), { size: 14, at: 2.4 });
      },
      ['soil'],
    ),
    step(
      'roots',
      cap('Plants drink this liquid through their roots. If the roots get no water, the plant gets no food and dies.', 'पेड़-पौधे जड़ से यह रस पीते हैं। जड़ों को पानी न मिले तो पेड़ का भोजन बंद हो जाता है और वह मर जाता है।'),
      d => {
        soil(d, 120);
        seedling(d, 110, 120, 55);
        [-1, 0, 1].forEach((k, i) => {
          d.line([110 + k * 12, 175 - i * 3], [110 + k * 8, 150], { role: 'primary', stroke: 2, dash: true, at: 0.6 + i * 0.3 });
        });
        d.text([110, 205], cap('roots drink', 'जड़ें रस पीती हैं'), { size: 14, role: 'primary', at: 1.5 });
        d.path([[240, 120], [240, 85], [225, 70]], { role: 'ink', stroke: 4, dash: true, at: 1.2 });
        soil(d, 120);
        d.text([240, 160], cap('no water: dies', 'पानी नहीं: मरा'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['soil'],
      chk(
        cap('What happens if the roots get no water?', 'जड़ों को पानी न मिले तो क्या होता है?'),
        [cap('The plant dies', 'पेड़ मर जाता है'), cap('It grows faster', 'तेज़ बढ़ता है'), cap('Nothing', 'कुछ नहीं')],
        0,
        cap('Roots carry the liquid food, so no water means no food.', 'जड़ें तरल भोजन पहुँचाती हैं, पानी बिना भोजन बंद।'),
      ),
    ),
    step(
      'tubes',
      cap('With a microscope we can see thousands of tiny tubes in a branch or root. The sap goes up the plant through them.', 'सूक्ष्मदर्शी से देखने पर पेड़ की डाल या जड़ में हज़ारों नल दिखते हैं। इन्हीं से रस पेड़ के शरीर में पहुँचता है।'),
      d => {
        d.circle([160, 110], 62, { at: 0 });
        d.text([160, 38], cap('under the microscope', 'सूक्ष्मदर्शी में'), { size: 14, at: 0.2 });
        [-30, -15, 0, 15, 30].forEach((x, i) => {
          d.line([160 + x, 150], [160 + x, 70], { role: 'primary', stroke: 3, at: 0.4 + i * 0.15 });
          d.path([[160 + x - 4, 82], [160 + x, 72], [160 + x + 4, 82]], { role: 'accent', stroke: 2, at: 1.2 });
        });
        d.text([160, 195], cap('tubes carry sap up', 'नल रस ऊपर पहुँचाते हैं'), { size: 14, role: 'primary', at: 1.5 });
      },
      ['machine'],
    ),
  ],
};

const air: Lesson = {
  id: 'hindi-ch13-air',
  section: 'food',
  title: cap('Leaves and the air', 'पत्ते और हवा'),
  steps: [
    step(
      'mouths',
      cap('Leaves take food from the air. A leaf has countless tiny mouths. Their two lips close when no food is needed.', 'पत्ते हवा से आहार लेते हैं। पत्तों में अनगिनत छोटे मुँह होते हैं। आहार न चाहिए तो दोनों होंठ बंद हो जाते हैं।'),
      d => {
        thing(d, 'leaf', { at: [80, 120], size: 45, start: 0 });
        d.circle([220, 110], 50, { at: 0.6 });
        mouth(d, [195, 90], 12, true, { at: 1 });
        mouth(d, [240, 100], 12, true, { at: 1.2 });
        mouth(d, [210, 135], 12, false, { at: 1.4 });
        d.text([195, 70], cap('open', 'खुला'), { size: 12, at: 1.6 });
        d.text([210, 165], cap('closed', 'बंद'), { size: 12, at: 1.6 });
        d.text([220, 190], cap('tiny mouths', 'छोटे मुँह'), { size: 14, role: 'primary', at: 1.8 });
      },
      ['leaf'],
    ),
    step(
      'breath',
      cap('When we breathe out, a poisonous air comes out. The book calls it "अंगारक" air (carbon dioxide). Too much of it would harm every living thing.', 'साँस छोड़ने पर विषैली वायु निकलती है। पुस्तक इसे "अंगारक" वायु (कार्बन डाईऑक्साइड) कहती है। यह बहुत जमा हो तो सब जीव नष्ट हो सकते हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'adult', height: 100 });
        d.path([[110, 120], [150, 110], [180, 120]], { role: 'accent', stroke: 4, dash: true, at: 0.6 });
        d.text([150, 90], cap('poisonous air', 'ज़हरीली हवा'), { size: 14, role: 'accent', at: 1 });
        thing(d, 'tree', { at: [250, 196], size: 30, start: 1.4 });
      },
      ['toxic'],
    ),
    step(
      'clean',
      cap('Plants take in this air and make it pure. In sunlight the leaves use sun energy for this. What is poison to animals is food for plants.', 'पेड़-पौधे उसी वायु को लेकर उसे शुद्ध कर देते हैं। धूप में पत्ते सूर्य-ऊर्जा की मदद से यह करते हैं। जो जीवों के लिए ज़हर है, पौधों के लिए भोजन है।'),
      d => {
        thing(d, 'sun', { at: [60, 50], size: 18 });
        thing(d, 'tree', { at: [170, 190], size: 40, start: 0.3 });
        d.path([[60, 150], [110, 140], [140, 120]], { role: 'accent', stroke: 4, dash: true, at: 0.8 });
        d.text([60, 175], cap('poison in', 'ज़हर अंदर'), { size: 14, role: 'accent', at: 1 });
        d.path([[215, 110], [250, 100], [285, 110]], { role: 'primary', stroke: 4, at: 1.6 });
        d.text([255, 135], cap('pure air out', 'शुद्ध हवा बाहर'), { size: 14, role: 'primary', at: 1.8 });
      },
      ['energy', 'toxic'],
      chk(
        cap('How are plants friends of living things?', 'पेड़-पौधे जीव-जंतुओं के मित्र कैसे हैं?'),
        [cap('They make the air pure', 'वे हवा को शुद्ध करते हैं'), cap('They breathe like us', 'वे हमारी तरह साँस लेते हैं'), cap('They were born with us', 'वे हमारे साथ जन्मे')],
        0,
        cap('They take in the poison air and clean it.', 'वे ज़हरीली हवा लेकर उसे शुद्ध करते हैं।'),
      ),
    ),
  ],
};

const light: Lesson = {
  id: 'hindi-ch13-light',
  section: 'light',
  title: cap('Plants look for light', 'पौधे प्रकाश खोजते हैं'),
  steps: [
    step(
      'window',
      cap('Put a plant in a pot near a window. All its leaves and branches turn away from the dark and grow toward the light.', 'खिड़की के पास गमले में पौधा रखो। उसकी सारी पत्तियाँ और डालियाँ अंधकार से बचकर प्रकाश की ओर बढ़ती हैं।'),
      d => {
        glyph(d, windowPane, { at: [240, 110], size: 55, start: 0 });
        d.line([210, 60], [180, 90], { role: 'accent', stroke: 3, dash: true, at: 0.4 });
        d.line([212, 100], [175, 112], { role: 'accent', stroke: 3, dash: true, at: 0.5 });
        d.path([[85, 190], [85, 150], [110, 120], [140, 105]], { role: 'primary', stroke: 4, at: 0.8, dur: 1 });
        d.path([[140, 105], [125, 92], [128, 112]], { role: 'primary', stroke: 3, at: 1.8 });
        thing(d, 'pot', { at: [85, 205], size: 22, start: 0 });
        d.text([240, 200], cap('light', 'प्रकाश'), { size: 16, role: 'accent', at: 1.2 });
      },
      ['light', 'dark'],
    ),
    step(
      'forest',
      cap('In a forest all the trees race to lift their heads and catch the light first. Creepers lie in the shade, so they climb up the trees.', 'वन में सारे पेड़ होड़ में हैं कि कौन पहले सिर उठाकर प्रकाश पाए। बेलें छाया में मर जाएँगी, इसलिए पेड़ों से लिपटकर ऊपर चढ़ती हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [275, 45], size: 16 });
        thing(d, 'tree', { at: [90, 196], size: 40, start: 0 });
        thing(d, 'tree', { at: [170, 196], size: 55, start: 0.3 });
        d.path([[215, 196], [205, 160], [225, 130], [205, 100], [220, 75]], { role: 'primary', stroke: 4, at: 1, dur: 1.2 });
        d.line([220, 196], [220, 76], { role: 'ink', stroke: 5, at: 0.6 });
        d.text([130, 40], cap('who reaches light first?', 'प्रकाश कौन पहले पाए?'), { size: 14, role: 'accent', at: 1.8 });
      },
      ['tree', 'light'],
    ),
    step(
      'life',
      cap('Light is the main secret of life. Plants hold sun energy. Animals eat plants, and we eat grain and vegetables. So we too live on light.', 'प्रकाश ही जीवन का मूलमंत्र है। पौधों में सूर्य की ऊर्जा है। पशु पौधे खाते हैं, हम अनाज-सब्ज़ी खाते हैं। हम भी प्रकाश की खुराक पर जीते हैं।'),
      d => {
        thing(d, 'sun', { at: [40, 100], size: 16 });
        thing(d, 'plant', { at: [110, 130], size: 20, start: 0.4 });
        animal(d, 'cow', { at: [190, 130], scale: 0.9, start: 0.8 });
        person(d, { at: [265, 140], pose: 'eat', look: 'girl', height: 70, start: 1.2 });
        [[62, 100, 90, 100], [135, 110, 160, 110], [220, 110, 240, 110]].forEach(([a = 0, b = 0, c = 0, e = 0], i) => {
          d.line([a, b], [c, e], { role: 'accent', stroke: 3, at: 0.5 + i * 0.5 });
          d.path([[c - 6, e - 5], [c, e], [c - 6, e + 5]], { role: 'accent', stroke: 3, at: 0.6 + i * 0.5 });
        });
        FACTS.chain.forEach((w, i) => d.text([[40, 110, 190, 265][i]!, 190], w, { size: 14, at: 1.8 + i * 0.2 }));
      },
      ['energy', 'light'],
      chk(
        cap('Where does the energy in our food first come from?', 'हमारे भोजन की ऊर्जा सबसे पहले कहाँ से आती है?'),
        [cap('The sun', 'सूर्य'), cap('The soil', 'मिट्टी'), cap('The wind', 'हवा')],
        0,
        cap('Plants store sun energy, and we eat plants.', 'पौधे सूर्य की ऊर्जा रखते हैं, हम पौधे खाते हैं।'),
      ),
    ),
  ],
};

const flower: Lesson = {
  id: 'hindi-ch13-flower',
  section: 'flower',
  title: cap('Flowers and seeds', 'फूल और बीज'),
  steps: [
    step(
      'children',
      cap('Some plants die after one year. Before dying, every plant wants to leave children behind. Seeds are its children.', 'कोई-कोई पेड़ एक वर्ष बाद मर जाते हैं। मरने से पहले हर पेड़ संतान छोड़ना चाहता है। बीज ही उसकी संतान है।'),
      d => {
        thing(d, 'plant', { at: [100, 190], size: 40 });
        thing(d, 'seed', { at: [230, 150], size: 14, start: 0.8 });
        thing(d, 'seed', { at: [260, 160], size: 14, start: 1 });
        d.text([245, 120], cap('seeds: children', 'बीज: संतान'), { size: 16, role: 'primary', at: 1.4 });
      },
      ['seed', 'descendant'],
    ),
    step(
      'home',
      cap('To keep the seed safe, the plant makes a small home of petals around it. This is the flower.', 'बीज की सुरक्षा के लिए पेड़ पंखुड़ियों से घिरा एक छोटा-सा घर बनाता है। यही फूल है।'),
      d => {
        thing(d, 'flower', { at: [160, 130], size: 50 });
        d.circle([160, 118], 6, { role: 'accent', stroke: 3, at: 1 });
        d.text([160, 60], cap('seed inside', 'भीतर बीज'), { size: 16, role: 'accent', at: 1.2 });
        d.text([160, 205], cap('a home of petals', 'पंखुड़ियों का घर'), { size: 16, role: 'primary', at: 1.5 });
      },
      ['flower'],
      chk(
        cap('What does the flower protect?', 'फूल किसकी रक्षा करता है?'),
        [cap('The seed', 'बीज की'), cap('The soil', 'मिट्टी की'), cap('The bee', 'मधुमक्खी की')],
        0,
        cap('The petals make a home for the seed.', 'पंखुड़ियाँ बीज का घर बनाती हैं।'),
      ),
    ),
    step(
      'invite',
      cap('When the flowers bloom, the tree seems to call its relatives. The bright petals are the signs that show the way to its home.', 'फूल खिलने पर पेड़ मानो अपने बंधुओं को बुलाता है। रंग-बिरंगी पंखुड़ियाँ उसके घर का निशान हैं।'),
      d => {
        thing(d, 'tree', { at: [100, 190], size: 50 });
        thing(d, 'flower', { at: [70, 120], size: 12, start: 0.5 });
        thing(d, 'flower', { at: [130, 110], size: 12, start: 0.7 });
        glyph(d, bee, { at: [230, 90], size: 16, start: 1, move: { at: 1.4, dur: 1.2, translate: [-80, 20] } });
        thing(d, 'butterfly' as never, { at: [250, 150], size: 16, start: 1.2 });
      },
      ['flower', 'tree'],
    ),
  ],
};

const guests: Lesson = {
  id: 'hindi-ch13-guests',
  section: 'flower',
  title: cap('Bees, moths and pollen', 'मधुमक्खी, पतंगे और पराग'),
  steps: [
    step(
      'moth',
      cap('Some moths cannot come out by day, as birds eat them. They hide until dark. At evening the flowers spread their scent to call them.', 'कुछ पतंगे दिन में पक्षियों के डर से बाहर नहीं निकलते। वे अँधेरे तक छिपे रहते हैं। शाम होते ही फूल सुगंध फैलाकर उन्हें बुलाते हैं।'),
      d => {
        thing(d, 'moon', { at: [270, 45], size: 16 });
        thing(d, 'flower', { at: [110, 160], size: 40 });
        glyph(d, moth, { at: [230, 130], size: 20, start: 0.5, move: { at: 1, dur: 1.5, translate: [-85, 5] } });
        d.text([110, 205], cap('scent in the evening', 'शाम को सुगंध'), { size: 14, role: 'primary', at: 1.2 });
      },
      ['dark', 'flower'],
    ),
    step(
      'honey',
      cap('The tree keeps honey in its flowers. Bees and butterflies drink it happily. The visit of the bee also helps the tree.', 'वृक्ष अपने फूलों में शहद रखता है। मधुमक्खी और तितली उसे चाव से पीती हैं। मधुमक्खी के आने से वृक्ष का भी उपकार होता है।'),
      d => {
        thing(d, 'flower', { at: [150, 150], size: 45 });
        glyph(d, bee, { at: [260, 80], size: 18, start: 0.3, move: { at: 0.8, dur: 1.2, translate: [-100, 45] } });
        d.text([160, 205], cap('honey for the bee', 'मधुमक्खी के लिए शहद'), { size: 16, role: 'accent', at: 1.6 });
      },
      ['flower'],
    ),
    step(
      'pollen',
      cap('Bees carry pollen from one flower to another. Without pollen the seed cannot ripen. So the seed ripens inside the flower.', 'मधुमक्खियाँ एक फूल का पराग दूसरे फूल तक ले जाती हैं। पराग के बिना बीज पक नहीं सकता। इस तरह फूल में बीज पकता है।'),
      d => {
        thing(d, 'flower', { at: [70, 150], size: 35 });
        thing(d, 'flower', { at: [250, 150], size: 35 });
        glyph(d, bee, { at: [80, 80], size: 16, start: 0.3, move: { at: 0.8, dur: 1.5, translate: [160, 0] } });
        d.circle([75, 108], 3, { role: 'accent', stroke: 3, at: 0.4, hideAt: 1.0 });
        d.circle([240, 108], 3, { role: 'accent', stroke: 3, at: 2.3 });
        d.text([160, 40], cap('pollen travels', 'पराग का सफ़र'), { size: 16, role: 'accent', at: 1.2 });
      },
      ['flower'],
      chk(
        cap('Who carries the pollen from flower to flower?', 'फूल से फूल तक पराग कौन ले जाता है?'),
        [cap('Bees', 'मधुमक्खियाँ'), cap('Birds', 'पक्षी'), cap('Rain', 'वर्षा')],
        0,
        cap('Bees carry pollen, and then the seed can ripen.', 'मधुमक्खियाँ पराग ले जाती हैं, तब बीज पकता है।'),
      ),
    ),
  ],
};

const ending: Lesson = {
  id: 'hindi-ch13-ending',
  section: 'flower',
  title: cap('The tree gives everything', 'पेड़ सब कुछ दे देता है'),
  steps: [
    step(
      'give',
      cap('The tree feeds the seeds with its own sap. For its children it gives away everything.', 'पेड़ अपने शरीर का रस पिलाकर बीजों का पोषण करता है। संतान की खातिर वह सब कुछ लुटा देता है।'),
      d => {
        thing(d, 'tree', { at: [110, 190], size: 55 });
        [[200, 140], [235, 120], [265, 150]].forEach(([x, y], i) => {
          thing(d, 'seed', { at: [x!, y!], size: 12, start: 0.6 + i * 0.3 });
          d.line([150, 120 + i * 10], [x! - 14, y!], { role: 'accent', dash: true, at: 0.8 + i * 0.3 });
        });
        d.text([240, 195], cap('gives all', 'सब देता है'), { size: 16, role: 'accent', at: 1.8 });
      },
      ['sacrifice', 'seed'],
    ),
    step(
      'dry',
      cap('The body that was green becomes dry. The tree shakes in the wind. One by one the branches fall. At last the tree falls with its roots.', 'जो शरीर हरा-भरा था, वह सूख गया। पेड़ हवा में काँपता है। एक-एक करके डालियाँ टूटती हैं। अंत में पेड़ जड़ सहित गिर पड़ता है।'),
      d => {
        ground(d);
        d.line([100, 196], [100, 100], { role: 'ink', stroke: 5, at: 0 });
        d.line([100, 140], [75, 115], { role: 'ink', stroke: 3, at: 0.2 });
        d.line([100, 120], [130, 95], { role: 'ink', stroke: 3, at: 0.3 });
        d.line([100, 196], [100, 100], { role: 'ink', stroke: 5, at: 1.2, move: { at: 1.2, dur: 1.2, rotate: { c: [100, 196], deg: 80 } } });
        d.text([160, 60], cap('the tree falls', 'पेड़ गिर पड़ा'), { size: 16, role: 'accent', at: 2 });
      },
      ['branch'],
      chk(
        cap('Why does the tree give everything away?', 'पेड़ सब कुछ क्यों दे देता है?'),
        [cap('For its children, the seeds', 'अपनी संतान, बीजों के लिए'), cap('Because it is angry', 'क्योंकि वह नाराज़ है')],
        0,
        cap('The tree gives its life for the seeds.', 'पेड़ बीजों के लिए अपना जीवन देता है।'),
      ),
    ),
  ],
};

const phrases: Lesson = {
  id: 'hindi-ch13-phrases',
  section: 'language',
  title: cap('What the phrases mean', 'वाक्यांशों का अर्थ'),
  steps: [
    step(
      'lid',
      cap('"बीज का ढक्कन दरक गया" means the two halves of the seed cracked or split open.', '"बीज का ढक्कन दरक गया" का अर्थ है कि बीज के दोनों दलों में दरार आ गई, वे फट गए।'),
      d => {
        d.circle([110, 115], 28, { role: 'primary', stroke: 3, at: 0 });
        d.line([110, 87], [110, 143], { role: 'ink', at: 0.2 });
        d.line([150, 115], [190, 115], { role: 'accent', stroke: 3, at: 0.6 });
        d.path([[215, 110], [205, 140], [225, 150]], { role: 'primary', stroke: 3, at: 1 });
        d.path([[245, 110], [255, 140], [235, 150]], { role: 'primary', stroke: 3, at: 1.1 });
        d.text([160, 190], cap('cracked', 'दरक गया'), { size: 18, at: 1.4 });
      },
      ['seed'],
    ),
    step(
      'mantra',
      cap('"प्रकाश ही जीवन का मूलमंत्र है" means sunlight is the base and the most important thing for life.', '"प्रकाश ही जीवन का मूलमंत्र है" का अर्थ है कि जीवन के लिए सूर्य का प्रकाश आधार और सबसे महत्वपूर्ण है।'),
      d => {
        thing(d, 'sun', { at: [90, 100], size: 28 });
        thing(d, 'plant', { at: [230, 140], size: 32, start: 0.6 });
        d.line([125, 100], [190, 110], { role: 'accent', stroke: 3, at: 0.8 });
        d.text([160, 190], cap('light is life', 'प्रकाश ही जीवन'), { size: 18, role: 'primary', at: 1.4 });
      },
      ['light', 'energy'],
      chk(
        cap('What does "मूलमंत्र" mean here?', '"मूलमंत्र" का यहाँ क्या अर्थ है?'),
        [cap('The most important base', 'सबसे ज़रूरी आधार'), cap('A song', 'एक गीत')],
        0,
        cap('Light is the most important base of life.', 'प्रकाश जीवन का सबसे ज़रूरी आधार है।'),
      ),
    ),
    step(
      'laugh',
      cap('"जैसे फूल-फूल के बहाने वह स्वयं हँस रहा हो" means the tree is happy and satisfied with its children to come.', '"जैसे फूल-फूल के बहाने वह स्वयं हँस रहा हो" का अर्थ है कि पेड़ अपनी भावी पीढ़ी से प्रसन्न और संतुष्ट है।'),
      d => {
        thing(d, 'tree', { at: [160, 190], size: 55 });
        [[110, 90], [160, 70], [210, 90]].forEach(([x, y], i) => thing(d, 'flower', { at: [x!, y!], size: 12, start: 0.5 + i * 0.3 }));
        d.text([160, 210], cap('smiling in flowers', 'फूलों में मुस्कान'), { size: 16, role: 'primary', at: 1.6 });
      },
      ['flower', 'beautiful'],
    ),
    step(
      'mother',
      cap('The writer says: a mother\'s love is the touchstone. When love is poured on the children, mud and poison air turn into beautiful flowers.', 'लेखक कहते हैं: माँ की ममता ही स्पर्शमणि है। संतान पर स्नेह उमड़ते ही माटी और ज़हरीली हवा सुंदर फूल बन जाती है।'),
      d => {
        d.rect([50, 90], [110, 130], { role: 'accent', at: 0 });
        d.text([80, 116], cap('mud', 'माटी'), { size: 14, at: 0.2 });
        d.line([120, 110], [200, 110], { role: 'ink', stroke: 3, at: 0.6 });
        d.text([160, 90], cap('love', 'ममता'), { size: 16, role: 'accent', at: 0.8 });
        thing(d, 'flower', { at: [250, 130], size: 30, start: 1.2 });
      },
      ['flower', 'love'],
    ),
  ],
};

const author: Lesson = {
  id: 'hindi-ch13-author',
  section: 'language',
  title: cap('The writer and his way', 'लेखक और उनका तरीका'),
  steps: [
    step(
      'bose',
      cap(`${FACTS.author} (${FACTS.born}–${FACTS.died}) was a scientist. He showed that plants are alive like any other living thing. ${FACTS.translator} translated the essay.`, `वैज्ञानिक ${FACTS.author} (${FACTS.born}–${FACTS.died}) ने सिद्ध किया कि पौधे भी अन्य जीवों जैसे जीवित हैं। इस लेख का अनुवाद ${FACTS.translator} ने किया।`),
      d => {
        d.line([40, 110], [280, 110], { role: 'grid', at: 0 });
        ([[FACTS.born, 55], [FACTS.died, 265]] as Array<[number, number]>).forEach(([yr, x], i) => {
          d.circle([x, 110], 6, { role: 'primary', at: 0.3 + i * 0.4 });
          d.text([x, 90], String(yr), { size: 16, at: 0.4 + i * 0.4 });
        });
        thing(d, 'plant', { at: [160, 105], size: 20, start: 1.2 });
        d.text([160, 160], cap('plants are alive', 'पौधे भी जीवित हैं'), { size: 16, role: 'accent', at: 1.6 });
      },
      ['article'],
    ),
    step(
      'method',
      cap('The writer explains with examples: the pot hung upside down, and a radish cut and sown. He ties facts to what we can see.', 'लेखक उदाहरण देकर समझाते हैं: औंधा लटका गमला और काटकर बोई मूली। वे तथ्य को देखी हुई बातों से जोड़ते हैं।'),
      d => {
        thing(d, 'pot', { at: [90, 100], size: 25, rotate: 180 });
        d.text([90, 155], cap('upside-down pot', 'औंधा गमला'), { size: 14, at: 0.5 });
        thing(d, 'carrot', { at: [230, 100], size: 25, start: 0.8 });
        d.text([230, 155], cap('cut radish sown', 'काटकर बोई मूली'), { size: 14, at: 1.2 });
        d.text([160, 205], cap('example, then idea', 'पहले उदाहरण, फिर बात'), { size: 16, role: 'primary', at: 1.6 });
      },
      [],
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  subject: 'hindi',
  number: 13,
  topicId: 'class6.hindi.13',
  title: { en: 'The Tree Speaks', hi: 'पेड़ की बात' },
  sections: [
    { id: 'seed', title: cap('From seed to sprout', 'बीज से अंकुर तक'), ref: '13' },
    { id: 'food', title: cap('How plants feed', 'पौधों का भोजन'), ref: '13' },
    { id: 'light', title: cap('Light and life', 'प्रकाश और जीवन'), ref: '13' },
    { id: 'flower', title: cap('Flowers and the end', 'फूल और अंत'), ref: '13' },
    { id: 'language', title: cap('Meanings and the writer', 'अर्थ और लेखक'), ref: '13' },
  ],
  lessons: [seedSleep, sprout, upside, eat, air, light, flower, guests, ending, phrases, author],
};
