/**
 * Chapter games for Class 4 English (Santoor), chapter 9: Hekko.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class4/english/kit';
import { BLENDS, ED_VERBS, HEKKO, IRREGULAR, pastEd, SOUNDS } from '@/lineart/lessons/class4/english/ch9';

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 90], size);
  });

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 9,
  topicId: 'class4.english.9',
  games: [
    {
      id: 'c4-english-ch9-hekko-quiz',
      kind: 'quiz',
      title: bi('The game of Hekko', 'हेक्को का खेल'),
      intro: bi('Think about how Hekko is played.', 'सोचो, हेक्को कैसे खेलते हैं।'),
      rounds: [
        { question: bi('What does Hekko mean?', 'Hekko का क्या मतलब है?'), options: [same('challenging the tiger'), same('running in a circle'), same('the strong man')], answer: 0, why: bi('Hek = challenge, ko = tiger.', 'Hek = चुनौती, ko = बाघ।'), scene: one('man', 40) },
        { question: bi('Where is Hekko played?', 'हेक्को कहाँ खेला जाता है?'), options: [same('Mokokchung, Nagaland'), same('Sundarpur village'), same('Jaipur, Rajasthan')], answer: 0, why: bi('It comes from Mokokchung district.', 'यह मोकोकचुंग ज़िले से है।') },
        { question: bi('What are the two teams called?', 'दोनों टीमों के नाम क्या हैं?'), options: [same('Aami and Aakho'), same('Tigers and Warriors'), same('Joko and Hekko')], answer: 0, why: bi('Aami is the man; Aakho is the tiger.', 'आमी = इंसान; आखो = बाघ।') },
        { question: bi('Where does the Aami team stay?', 'आमी टीम कहाँ रहती है?'), options: [same('inside the circle, in a chain'), same('outside the circle'), same('on a tree')], answer: 0, why: bi('They hold hands in a chain inside.', 'वे अंदर हाथ पकड़कर चेन बनाते हैं।') },
        { question: bi('What does Joko mean?', 'Joko का क्या मतलब है?'), options: [same(HEKKO.joko), same('hurry'), same('well done')], answer: 0, why: bi('A caught Aakho player says it to give up.', 'पकड़ा गया आखो हार मानने के लिए कहता है।') },
        { question: bi('Who gets the title Khotiba?', '“खोतिबा” किसे मिलता है?'), options: [same('the strongest Aakho'), same('the fastest Aami'), same('the youngest player')], answer: 0, why: bi('Khotiba is for strength; Khozuba is for speed.', 'खोतिबा ताक़त के लिए; खोज़ुबा रफ़्तार के लिए।'), scene: one('medal', 40) },
      ],
    },
    {
      id: 'c4-english-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Each Hekko team has 11 players.'), isTrue: true, why: bi('Both teams have 11 players.', 'दोनों टीमों में 11 खिलाड़ी।') },
        { statement: same('A toss decides which team is Aami.'), isTrue: true, why: bi('The toss gives the team names.', 'टॉस से नाम तय होते हैं।') },
        { statement: same('An Aami player pushed out can come back in.'), isTrue: false, why: bi('Once out, the player cannot enter again.', 'बाहर गया खिलाड़ी फिर नहीं आता।') },
        { statement: same('The game can end when the time runs out.'), isTrue: true, why: bi('That is one of the three endings.', 'यह तीन अंतों में से एक है।') },
        { statement: same('"Their" and "there" mean the same.'), isTrue: false, why: bi('They sound alike but mean different things.', 'आवाज़ एक, मतलब अलग।') },
        { statement: same('The past of "decide" is "decided".'), isTrue: true, why: bi('It ends in e, so add only d.', 'आख़िर में e है, बस d जोड़ो।') },
      ],
    },
    {
      id: 'c4-english-ch9-fill',
      kind: 'fill_blank',
      title: bi('Words that sound alike', 'एक जैसी आवाज़ वाले शब्द'),
      intro: bi('Choose the right spelling.', 'सही वर्तनी चुनो।'),
      rounds: [
        { sentence: same('The children took ___ bags.'), options: [same('their'), same('there')], answer: 0, why: bi('their = belonging to them.', 'their = उनका।') },
        { sentence: same('I have ___ hands.'), options: [same('two'), same('too')], answer: 0, why: bi('two is the number 2.', 'two = 2।') },
        { sentence: same('The train went ___ a tunnel.'), options: [same('through'), same('threw')], answer: 0, why: bi('through = from one side to the other.', 'through = आर-पार।') },
        { sentence: same('The goalkeeper ___ the ball.'), options: [same('caught'), same('cot')], answer: 0, why: bi('caught = held it.', 'caught = पकड़ा।') },
        { sentence: same('Please ___ your name.'), options: [same('write'), same('right')], answer: 0, why: bi('write = put words on paper.', 'write = लिखना।') },
        { sentence: same('Last week, we ___ the park.'), options: [same(pastEd('visit')), same('visit'), same('visiting')], answer: 0, why: bi('Last week is the past: add -ed.', 'पिछला हफ़्ता = भूतकाल: -ed।') },
      ],
    },
    {
      id: 'c4-english-ch9-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Animal and its sound', 'जानवर और आवाज़'), pairs: SOUNDS.slice(0, 4).map(([a, s]) => ({ left: same(a), right: same(s) })), why: bi('Each animal has its own sound word.', 'हर जानवर की आवाज़ का शब्द।') },
        { prompt: bi('More animal sounds', 'और आवाज़ें'), pairs: SOUNDS.slice(2).map(([a, s]) => ({ left: same(a), right: same(s) })), why: bi('Elephant trumpets, dove coos, goat bleats, monkey whoops.', 'हाथी, कबूतर, बकरी, बंदर।') },
        { prompt: bi('Verb and its past', 'क्रिया और भूतकाल'), pairs: IRREGULAR.map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('These change instead of taking -ed.', 'ये -ed नहीं लेते, बदल जाते हैं।') },
        { prompt: bi('Hekko word and meaning', 'हेक्को शब्द और मतलब'), pairs: [{ left: same('Hek'), right: same('challenge') }, { left: same('ko'), right: same('tiger') }, { left: same('Aami'), right: same('the man') }, { left: same('Joko'), right: same('surrender') }], why: bi('These words come from the Naga story.', 'ये नागा कहानी के शब्द हैं।') },
        { prompt: bi('Past with -ed', '-ed वाला भूतकाल'), pairs: ['jump', 'spot', 'notice', 'enjoy'].map(v => ({ left: same(v), right: same(pastEd(v)) })), why: bi('Add ed, d, or double the last letter.', 'ed, d, या आख़िरी अक्षर दोहराओ।') },
      ],
    },
    {
      id: 'c4-english-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Which letters does it start with?', 'किन अक्षरों से शुरू?'), bins: [bi('st', 'st'), bi('ch', 'ch'), bi('gl', 'gl')], items: [...BLENDS.st.slice(0, 2).map(t => ({ text: same(t), bin: 0 })), ...BLENDS.ch.slice(0, 2).map(t => ({ text: same(t), bin: 1 })), ...BLENDS.gl.slice(0, 2).map(t => ({ text: same(t), bin: 2 }))], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Aami or Aakho?', 'आमी या आखो?'), bins: [bi('Aami', 'आमी'), bi('Aakho', 'आखो')], items: [{ text: same('stays inside the circle'), bin: 0 }, { text: same('waits outside'), bin: 1 }, { text: same('makes a human chain'), bin: 0 }, { text: same('says Joko when caught'), bin: 1 }, { text: same('fastest gets Khozuba'), bin: 0 }, { text: same('strongest gets Khotiba'), bin: 1 }], why: bi('Aami defends the circle; Aakho attacks.', 'आमी घेरा बचाते हैं; आखो हमला करते हैं।') },
        { prompt: bi('Adds -ed or changes?', '-ed लगता है या बदलता है?'), bins: [bi('adds -ed', '-ed लगता'), bi('changes', 'बदलता')], items: [...ED_VERBS.slice(0, 3).map(t => ({ text: same(t), bin: 0 })), ...IRREGULAR.slice(0, 3).map(([t]) => ({ text: same(t), bin: 1 }))], why: bi('come, drink and drive change: came, drank, drove.', 'come, drink, drive बदल जाते हैं।') },
        { prompt: bi('How does it end?', 'अंत कैसा?'), bins: [bi('add only d', 'बस d'), bi('double, then ed', 'दोहराओ, फिर ed')], items: [{ text: same('decide'), bin: 0 }, { text: same('spot'), bin: 1 }, { text: same('notice'), bin: 0 }, { text: same('hop'), bin: 1 }, { text: same('smile'), bin: 0 }, { text: same('stop'), bin: 1 }], why: bi('Ends in e: add d. Short like spot: double.', 'e पर ख़त्म: d। spot जैसा: दोहराओ।') },
        { prompt: bi('Does it end the game?', 'क्या खेल ख़त्म होता है?'), bins: [bi('game ends', 'खेल ख़त्म'), bi('game goes on', 'खेल जारी')], items: [{ text: same('all Aakho are caught'), bin: 0 }, { text: same('one Aami is pushed out'), bin: 1 }, { text: same('the time runs out'), bin: 0 }, { text: same('an Aakho player enters'), bin: 1 }], why: bi('Only the three endings stop the game.', 'सिर्फ़ तीन अंत खेल रोकते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('A game of Hekko', 'हेक्को का खेल'), items: [same('A toss decides the teams.'), same('A circle is drawn.'), same('Aami make a chain inside.'), same('Two Aakho players enter.'), same('The team with more points wins.')], why: bi('This is how a game goes.', 'खेल ऐसे चलता है।') },
        { prompt: bi('When an Aakho is caught', 'जब आखो पकड़ा जाए'), items: [same('Aami surround him.'), same('He says "Joko".'), same('Aami get a point.'), same('The next Aakho enters.')], why: bi('Catch, surrender, point, next player.', 'पकड़ो, हार, अंक, अगला खिलाड़ी।') },
        { prompt: bi('The folk story', 'लोककथा'), items: [same('People and animals lived together.'), same('They argued who was greater.'), same('People challenged the tiger.'), same('The game got its name.')], why: bi('The story explains the name Hekko.', 'कहानी हेक्को नाम समझाती है।') },
        { prompt: bi('Make the past', 'भूतकाल बनाओ'), items: [same('Take the verb: jump.'), same('Add -ed.'), same('Read it: jumped.')], why: bi('jump + ed = jumped.', 'jump + ed = jumped।') },
        { prompt: bi('Plan a new game', 'नया खेल बनाओ'), items: [same('Give it a name.'), same('Decide the players.'), same('Write the rules.'), same('Write the fouls.')], why: bi('Name, players, rules, fouls.', 'नाम, खिलाड़ी, नियम, फ़ाउल।') },
      ],
    },
  ],
};
