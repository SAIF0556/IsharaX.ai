/**
 * Chapter games for Class 4 English (Santoor), chapter 4: One Thing at a Time (एक समय में एक काम).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Times come from the lesson file's model routine, so the clocks in games and lessons agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class4/english/kit';
import { clock, MEANINGS, RHYMES, ROUTINE, SAID_L, SILENT_L, timeText } from '@/lineart/lessons/class4/english/ch4';

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 110], size);
  });

const at = (i: number) => ROUTINE[i] ?? ([6, 0, 'a.m.', '', 'rest'] as const);

const clockScene = (i: number) =>
  picture(d => {
    const [h, m] = at(i);
    clock(d, [160, 110], 70, h, m);
  });

const rhymeOf = (word: string) => RHYMES.find(([a]) => a === word)?.[1] ?? '';
const meaning = (word: string) => MEANINGS.find(([a]) => a === word)?.[1] ?? '';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 4,
  topicId: 'class4.english.4',
  games: [
    {
      id: 'c4-english-ch4-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: One Thing at a Time', 'कविता: One Thing at a Time'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('What should you do at work time?', 'काम के समय क्या करना चाहिए?'), options: [same('only work'), same('only play'), same('sleep')], answer: 0, why: bi('Work while you work.', 'काम के समय काम।') },
        { question: bi('How should you do each job?', 'हर काम कैसे करना चाहिए?'), options: [same('with all your might'), same('halfway'), same('very slowly')], answer: 0, why: bi('Use all your strength and effort.', 'पूरी ताक़त और मेहनत लगाओ।') },
        { question: bi('Work done by halves is…', 'आधा-अधूरा काम…'), options: [same('never right'), same('always right'), same('the best')], answer: 0, why: bi('Half-done work is not done right.', 'आधा काम ठीक नहीं होता।') },
        { question: bi('What is the very good rule?', 'बहुत अच्छा नियम क्या है?'), options: [same('one thing at a time'), same('many things at once'), same('no work at all')], answer: 0, why: bi('Do one thing, and do it well.', 'एक काम करो, अच्छे से करो।') },
        { question: bi('What should we not waste?', 'हमें क्या बर्बाद नहीं करना चाहिए?'), options: [same('moments'), same('games'), same('books')], answer: 0, why: bi('Moments of time do not come back.', 'बीते पल वापस नहीं आते।') },
        { question: bi('Following the poem makes us…', 'कविता मानने से हम बनते हैं…'), options: [same('useful and happy'), same('tired and sad'), same('late')], answer: 0, why: bi('Work and play at the right time make us useful and happy.', 'सही समय पर काम और खेल हमें उपयोगी और खुश बनाते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch4-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: MEANINGS.map(([w, m]) => ({ left: same(w), right: same(m) })), why: bi('might = strength; useful = helpful; moments = short times.', 'might = ताक़त; useful = मददगार; moments = छोटे पल।') },
        { prompt: bi('Rhyming pairs', 'तुकांत जोड़े'), pairs: [{ left: same('play'), right: same(rhymeOf('play')) }, { left: same('might'), right: same(rhymeOf('might')) }, { left: same('well'), right: same(rhymeOf('well')) }, { left: same('time'), right: same('rhyme') }], why: bi('Each pair ends the same way.', 'हर जोड़े का अंत एक जैसा है।') },
        { prompt: bi('Riddle and answer', 'पहेली और उत्तर'), pairs: [{ left: same('white horses on a red hill'), right: same('teeth') }, { left: same('shorter the longer she stands'), right: same('candle') }, { left: same('hard outside, soft inside'), right: same('coconut') }], why: bi('Teeth sit on red gums; a candle melts; a coconut is hard outside.', 'दाँत लाल मसूड़ों पर; मोमबत्ती पिघलती है; नारियल बाहर से सख़्त।') },
        { prompt: bi('Action word and its -ing form', 'काम वाला शब्द और उसका -ing रूप'), pairs: [{ left: same('read'), right: same('reading') }, { left: same('type'), right: same('typing') }, { left: same('dance'), right: same('dancing') }, { left: same('run'), right: same('running') }], why: bi('Add -ing. Drop a last e (type, typing). Run doubles the n.', '-ing जोड़ो। अंत का e हटाओ (type, typing)। run में n दो बार।') },
        { prompt: bi('Time and what Riya does', 'समय और रिया का काम'), pairs: [0, 2, 5, 6].map(i => ({ left: same(timeText(at(i)[0], at(i)[1], at(i)[2])), right: same(at(i)[3]) })), why: bi('This is Riya’s day.', 'यह रिया का दिन है।') },
      ],
    },
    {
      id: 'c4-english-ch4-is-are',
      kind: 'fill_blank',
      title: bi('is or are?', 'is या are?'),
      intro: bi('Choose is or are.', 'is या are चुनो।'),
      rounds: [
        { sentence: same('Two girls ___ going to school.'), options: [same('are'), same('is')], answer: 0, why: bi('Two girls: are.', 'दो लड़कियाँ: are।') },
        { sentence: same('A woman ___ typing on a computer.'), options: [same('is'), same('are')], answer: 0, why: bi('One woman: is.', 'एक औरत: is।') },
        { sentence: same('The boys ___ playing football.'), options: [same('are'), same('is')], answer: 0, why: bi('Boys: more than one, so are.', 'लड़के: कई, इसलिए are।') },
        { sentence: same('My father ___ cooking dinner.'), options: [same('is'), same('are')], answer: 0, why: bi('One person: is.', 'एक व्यक्ति: is।') },
        { sentence: same('A girl is ___ a book.'), options: [same('reading'), same('read'), same('reads')], answer: 0, why: bi('After is, use the -ing word.', 'is के बाद -ing वाला शब्द।') },
        { sentence: same('Three children are ___.'), options: [same('dancing'), same('dance'), same('danced')], answer: 0, why: bi('After are, use the -ing word.', 'are के बाद -ing वाला शब्द।') },
      ],
    },
    {
      id: 'c4-english-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Is the l said, or hidden?', 'l बोला जाता है या छिपा है?'), bins: [bi('hidden l', 'छिपा l'), bi('l is said', 'l बोला जाता')], items: [...SILENT_L.slice(0, 4).map(w => ({ text: same(w), bin: 0 })), ...SAID_L.slice(0, 4).map(w => ({ text: same(w), bin: 1 }))], why: bi('-alk, -alm and -alf words hide the l.', '-alk, -alm, -alf वाले शब्दों में l छिपा है।') },
        { prompt: bi('Is the l said, or hidden?', 'l बोला जाता है या छिपा है?'), bins: [bi('hidden l', 'छिपा l'), bi('l is said', 'l बोला जाता')], items: [...SILENT_L.slice(4).map(w => ({ text: same(w), bin: 0 })), ...SAID_L.slice(4).map(w => ({ text: same(w), bin: 1 }))], why: bi('talk and balm hide the l; shelf and silk do not.', 'talk, balm में l छिपा; shelf, silk में नहीं।') },
        { prompt: bi('Work or play?', 'काम या खेल?'), bins: [bi('work', 'काम'), bi('play', 'खेल')], items: [{ text: same('homework'), bin: 0 }, { text: same('football'), bin: 1 }, { text: same('sweeping the room'), bin: 0 }, { text: same('flying a kite'), bin: 1 }, { text: same('studying for a test'), bin: 0 }, { text: same('hide and seek'), bin: 1 }], why: bi('Jobs and study are work; games are play.', 'काम-काज और पढ़ाई काम हैं; खेल खेल है।') },
        { prompt: bi('a.m. or p.m.?', 'a.m. या p.m.?'), bins: [same('a.m.'), same('p.m.')], items: [{ text: same('waking up at 6'), bin: 0 }, { text: same('sleeping at 9 at night'), bin: 1 }, { text: same('school starts at 8'), bin: 0 }, { text: same('evening games at 5'), bin: 1 }, { text: same('breakfast at 7'), bin: 0 }], why: bi('Before noon is a.m.; after noon is p.m.', 'दोपहर से पहले a.m.; बाद में p.m.।') },
        { prompt: bi('Does it help you focus?', 'क्या इससे ध्यान लगता है?'), bins: [bi('helps focus', 'ध्यान बढ़ाता'), bi('breaks focus', 'ध्यान तोड़ता')], items: [{ text: same('one task at a time'), bin: 0 }, { text: same('phone while studying'), bin: 1 }, { text: same('slow breathing'), bin: 0 }, { text: same('many tasks at once'), bin: 1 }, { text: same('a quiet place'), bin: 0 }], why: bi('One task, calm breath and quiet help us focus.', 'एक काम, शांत साँस और शांति से ध्यान लगता है।') },
      ],
    },
    {
      id: 'c4-english-ch4-clock-quiz',
      kind: 'quiz',
      title: bi('Read the clock', 'घड़ी पढ़ो'),
      intro: bi('Look at the clock and Riya’s day.', 'घड़ी और रिया का दिन देखो।'),
      rounds: [
        { question: bi('Riya wakes up. What time is it?', 'रिया उठती है। कितने बजे हैं?'), options: [same('6:00 a.m.'), same('6:00 p.m.'), same('12:30 a.m.')], answer: 0, why: bi('Both hands make a straight line: 6 o’clock in the morning.', 'दोनों सुइयाँ सीधी रेखा में: सुबह 6 बजे।'), scene: clockScene(0) },
        { question: bi('She brushes her teeth. What time is it?', 'वह दाँत साफ़ करती है। कितने बजे हैं?'), options: [same('6:30 a.m.'), same('6:00 a.m.'), same('12:30 p.m.')], answer: 0, why: bi('The long hand is at 6: half past six.', 'बड़ी सुई 6 पर: साढ़े छह।'), scene: clockScene(1) },
        { question: bi('School starts. What time is it?', 'स्कूल शुरू होता है। कितने बजे?'), options: [same('8:00 a.m.'), same('8:00 p.m.'), same('4:00 a.m.')], answer: 0, why: bi('Short hand at 8, long hand at 12: 8 o’clock.', 'छोटी सुई 8 पर, बड़ी 12 पर: 8 बजे।'), scene: clockScene(2) },
        { question: bi('Riya plays football in the evening. What time?', 'रिया शाम को फ़ुटबॉल खेलती है। कितने बजे?'), options: [same('5:00 p.m.'), same('5:00 a.m.'), same('12:25 p.m.')], answer: 0, why: bi('Evening is after noon, so p.m.', 'शाम दोपहर के बाद है, इसलिए p.m.।'), scene: clockScene(5) },
        { question: bi('Riya goes to sleep at night. What time?', 'रिया रात को सोती है। कितने बजे?'), options: [same('9:00 p.m.'), same('9:00 a.m.'), same('3:00 p.m.')], answer: 0, why: bi('Short hand at 9 at night: 9 p.m.', 'रात में छोटी सुई 9 पर: 9 p.m.।'), scene: clockScene(7) },
      ],
    },
    {
      id: 'c4-english-ch4-riddles',
      kind: 'quiz',
      title: bi('Guess the riddle', 'पहेली बूझो'),
      intro: bi('Read the clue. Choose the answer.', 'संकेत पढ़ो। उत्तर चुनो।'),
      rounds: [
        { question: bi('White horses in a row on a red hill. They chew, then rest.', 'लाल पहाड़ी पर सफ़ेद घोड़ों की कतार। चबाते हैं, फिर रुकते हैं।'), options: [same('teeth'), same('clouds'), same('cows')], answer: 0, why: bi('Teeth are white and sit on red gums.', 'दाँत सफ़ेद हैं और लाल मसूड़ों पर हैं।'), scene: one('teeth', 60) },
        { question: bi('A tall lady in white with a yellow face. She gets shorter as she stands.', 'सफ़ेद कपड़ों में लंबी औरत, पीला चेहरा। खड़े-खड़े छोटी होती है।'), options: [same('a candle'), same('a tree'), same('a pencil')], answer: 0, why: bi('A candle burns and gets shorter.', 'मोमबत्ती जलकर छोटी होती है।'), scene: one('candle', 60) },
        { question: bi('Its shell is brown and hard. Inside, it is white and soft.', 'इसका खोल भूरा और सख़्त है। अंदर सफ़ेद और नरम।'), options: [same('a coconut'), same('a banana'), same('a stone')], answer: 0, why: bi('A coconut shell is hard; inside it is white.', 'नारियल का खोल सख़्त है; अंदर सफ़ेद।'), scene: one('coconutHalf', 50) },
        { question: bi('Which word rhymes with play?', 'play से कौन तुक मिलाता है?'), options: [same('way'), same('well'), same('might')], answer: 0, why: bi('play and way both end in -ay.', 'play और way दोनों -ay पर ख़त्म।') },
        { question: bi('What does might mean?', 'might का क्या मतलब है?'), options: [same(meaning('might')), same(meaning('useful')), same(meaning('moments'))], answer: 0, why: bi('With all your might = with all your strength.', 'पूरी might से = पूरी ताक़त से।') },
      ],
    },
    {
      id: 'c4-english-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The poem says to do many things at once.'), isTrue: false, why: bi('It says one thing at a time.', 'वह एक समय में एक काम कहती है।') },
        { statement: same('A half-done job is not done right.'), isTrue: true, why: bi('Things done by halves are never right.', 'आधा काम कभी ठीक नहीं होता।') },
        { statement: same('p.m. means the time after noon.'), isTrue: true, why: bi('Noon to midnight is p.m.', 'दोपहर से आधी रात तक p.m.।') },
        { statement: same('In the word chalk, the l is said.'), isTrue: false, why: bi('chalk has -alk: the l is hidden.', 'chalk में -alk: l छिपा है।') },
        { statement: same('We use are with one person.'), isTrue: false, why: bi('One person takes is.', 'एक व्यक्ति के साथ is।') },
        { statement: same('Yoga can help us stay calm and focused.'), isTrue: true, why: bi('Tree pose and slow breathing calm the mind.', 'वृक्षासन और धीमी साँस मन शांत करते हैं।') },
      ],
    },
  ],
};
