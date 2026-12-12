/**
 * Chapter games for Class 6 Arts, chapter 15: Indian Dance (भारतीय नृत्य).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch15-`.
 * Test: __tests__/chapterGames/class6/arts/ch15.test.ts.
 */
import { fill, match, order, quiz, sort, trueFalse } from '@/chapterGames/class6/arts/ch15-18-kit';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing } from '@/lineart/gen/figures';
import { picture } from '@/chapterGames/build';

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 15,
  topicId: 'class6.arts.15',
  games: [
    quiz('arts-ch15-dance-quiz', ['Indian dance quiz', 'भारतीय नृत्य प्रश्नोत्तरी'], ['Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनें।'], [
      {
        q: ['Garba comes from which state?', 'गरबा किस राज्य का नृत्य है?'],
        o: [['Gujarat', 'गुजरात'], ['Kerala', 'केरल'], ['Odisha', 'ओडिशा']],
        a: 0,
        why: ['Garba is the dance of Gujarat.', 'गरबा गुजरात का नृत्य है।'],
      },
      {
        q: ['Which festival is Garba danced at?', 'गरबा किस त्योहार पर किया जाता है?'],
        o: [['Navratri', 'नवरात्रि'], ['Baisakhi', 'बैसाखी'], ['Eid', 'ईद']],
        a: 0,
        why: ['Garba is danced at Navratri, when Goddess Durga is worshipped.', 'नवरात्रि में देवी दुर्गा की पूजा होती है और गरबा होता है।'],
      },
      {
        q: ['How do Garba dancers stand?', 'गरबा के नर्तक कैसे खड़े होते हैं?'],
        o: [['In circles inside circles', 'घेरे के अंदर घेरे में'], ['In one straight line', 'एक सीधी पंक्ति में'], ['In two rows', 'दो कतारों में']],
        a: 0,
        why: ['Garba is danced in concentric circles.', 'गरबा में नर्तक संकेंद्रित घेरों में नाचते हैं।'],
      },
      {
        q: ['Which dance is from Kashmir?', 'कश्मीर का नृत्य कौन-सा है?'],
        o: [['Rouf', 'रौफ'], ['Saila', 'सैला'], ['Nongkrem', 'नोंगक्रेम']],
        a: 0,
        why: ['Rouf is danced by groups of women in Kashmir.', 'रौफ कश्मीर में महिलाओं के समूह का नृत्य है।'],
      },
      {
        q: ['Look at the picture. What gives the beat?', 'चित्र देखें। ताल कौन दे रहा है?'],
        o: [['Dhol', 'ढोल'], ['Flute', 'बाँसुरी'], ['Sitar', 'सितार']],
        a: 0,
        why: ['A dhol is a drum. It keeps the beat in Garba.', 'ढोल एक ड्रम है। गरबा में वह ताल देता है।'],
        scene: picture(d => {
          thing(d, 'drum', { at: [160, 110], size: 50 });
        }),
      },
      {
        q: ['Look at the picture. How many dancers clap?', 'चित्र देखें। कितने नर्तक ताली बजा रहे हैं?'],
        o: [['3', '3'], ['2', '2'], ['4', '4']],
        a: 0,
        why: ['Three dancers are clapping in rhythm.', 'तीन नर्तक लय में ताली बजा रहे हैं।'],
        scene: picture(d => {
          ground(d);
          [70, 160, 250].forEach((x, i) => front(d, { at: [x, 196], pose: 'clap', height: 100, start: i * 0.4 }));
        }),
      },
    ]),
    trueFalse('arts-ch15-true-false', ['True or false: dance', 'सही या गलत: नृत्य'], ['Is the sentence true or false?', 'वाक्य सही है या गलत?'], [
      { s: ['Garba is a dance of unity and community.', 'गरबा एकजुटता और सामुदायिक भावना का नृत्य है।'], t: true, why: ['It shows people together, and culture.', 'यह लोगों की एकजुटता और संस्कृति दिखाता है।'] },
      { s: ['Garba is danced only by men.', 'गरबा केवल पुरुष करते हैं।'], t: false, why: ['Women, in chaniya choli, dance Garba too.', 'महिलाएँ भी चनिया चोली पहनकर गरबा करती हैं।'] },
      { s: ['Saila is danced by tribal communities.', 'सैला आदिवासी समुदायों का नृत्य है।'], t: true, why: ['Saila is from Odisha.', 'सैला ओडिशा का नृत्य है।'] },
      { s: ['Kalbelia is from Meghalaya.', 'कालबेलिया मेघालय का नृत्य है।'], t: false, why: ['Kalbelia is from Rajasthan.', 'कालबेलिया राजस्थान का नृत्य है।'] },
      { s: ['Nongkrem is danced in the autumn season.', 'नोंगक्रेम शरद ऋतु में किया जाता है।'], t: true, why: ['It prays for a good harvest.', 'यह अच्छी फसल के लिए मनाया जाता है।'] },
      { s: ['Rouf dancers in Kashmir wear a phiran.', 'कश्मीर में रौफ के नर्तक फिरन पहनते हैं।'], t: true, why: ['A phiran is a loose Kashmiri garment.', 'फिरन कश्मीर का ढीला वस्त्र है।'] },
    ]),
    fill('arts-ch15-fill', ['Fill in the blank', 'खाली जगह भरो'], ['Pick the word that fits.', 'सही शब्द चुनें।'], [
      { s: ['Garba is danced at ___.', 'गरबा ___ पर किया जाता है।'], o: [['Navratri', 'नवरात्रि'], ['Holi', 'होली']], a: 0, why: ['Navratri is the Garba festival.', 'नवरात्रि गरबा का त्योहार है।'] },
      { s: ['Women in Garba wear a ___.', 'गरबा में महिलाएँ ___ पहनती हैं।'], o: [['chaniya choli', 'चनिया चोली'], ['phiran', 'फिरन'], ['mundu', 'मुंडु']], a: 0, why: ['Chaniya choli is the Garba dress for women.', 'चनिया चोली महिलाओं की गरबा वेशभूषा है।'] },
      { s: ['The dancers clap in ___.', 'नर्तक ___ में ताली बजाते हैं।'], o: [['rhythm', 'लय'], ['silence', 'मौन']], a: 0, why: ['Rhythmic clapping is a feature of Garba.', 'लयबद्ध ताली गरबा की विशेषता है।'] },
      { s: ['Kalbelia is from ___.', 'कालबेलिया ___ का नृत्य है।'], o: [['Rajasthan', 'राजस्थान'], ['Meghalaya', 'मेघालय'], ['Kerala', 'केरल']], a: 0, why: ['Kalbelia is a dance of Rajasthan.', 'कालबेलिया राजस्थान का नृत्य है।'] },
      { s: ['A chart helps us ___ dances.', 'सारणी से हम नृत्यों की ___ करते हैं।'], o: [['compare', 'तुलना'], ['hide', 'छिपाना']], a: 0, why: ['A chart puts facts side by side to compare.', 'सारणी तथ्य साथ-साथ रखकर तुलना में मदद करती है।'] },
    ]),
    match(
      'arts-ch15-match-state',
      ['Match the dance and the state', 'नृत्य और राज्य मिलाओ'],
      ['Join each dance to its state.', 'हर नृत्य को उसके राज्य से मिलाओ।'],
      [
        { pairs: [[['Garba', 'गरबा'], ['Gujarat', 'गुजरात']], [['Saila', 'सैला'], ['Odisha', 'ओडिशा']], [['Rouf', 'रौफ'], ['Kashmir', 'कश्मीर']]] },
        { pairs: [[['Thiruvathirakali', 'तिरूवथिरकली'], ['Kerala', 'केरल']], [['Kalbelia', 'कालबेलिया'], ['Rajasthan', 'राजस्थान']], [['Nongkrem', 'नोंगक्रेम'], ['Meghalaya', 'मेघालय']]] },
        { pairs: [[['Garba', 'गरबा'], ['Navratri', 'नवरात्रि']], [['Saila', 'सैला'], ['Chaitra Parv', 'चैत्र पर्व']], [['Thiruvathirakali', 'तिरूवथिरकली'], ['Onam', 'ओणम']]], p: ['Match the dance and its festival.', 'नृत्य और उसका अवसर मिलाओ।'] },
        { pairs: [[['Dhol', 'ढोल'], ['Drum', 'ड्रम']], [['Rabab', 'रबाब'], ['String instrument', 'तंत्री वाद्य']], [['Tangmuri', 'तंगमुरी'], ['Wind instrument', 'सुषिर वाद्य']]], p: ['Match the instrument and its kind.', 'वाद्य और उसका प्रकार मिलाओ।'] },
        { pairs: [[['Chaniya choli', 'चनिया चोली'], ['Gujarat', 'गुजरात']], [['Phiran', 'फिरन'], ['Kashmir', 'कश्मीर']], [['Mundu', 'मुंडु'], ['Kerala', 'केरल']]], p: ['Match the dress and the state.', 'वेशभूषा और राज्य मिलाओ।'] },
      ],
    ),
    sort('arts-ch15-sort', ['Sort the dances', 'नृत्यों को बाँटो'], ['Put each item in the right group.', 'हर चीज़ को सही समूह में रखो।'], [
      { p: ['Sort by state.', 'राज्य के अनुसार बाँटो।'], bins: [['Rajasthan', 'राजस्थान'], ['Meghalaya', 'मेघालय']], items: [[['Kalbelia', 'कालबेलिया'], 0], [['Pungi', 'पुंगी'], 0], [['Nongkrem', 'नोंगक्रेम'], 1], [['Tangmuri', 'तंगमुरी'], 1]] },
      { p: ['Sort by state.', 'राज्य के अनुसार बाँटो।'], bins: [['Gujarat', 'गुजरात'], ['Kashmir', 'कश्मीर']], items: [[['Garba', 'गरबा'], 0], [['Dandiya stick', 'डांडिया स्टिक'], 0], [['Rouf', 'रौफ'], 1], [['Rabab', 'रबाब'], 1]] },
      { p: ['Who wears it?', 'इसे कौन पहनता है?'], bins: [['Women', 'महिलाएँ'], ['Men', 'पुरुष']], items: [[['Chaniya choli', 'चनिया चोली'], 0], [['Kediyu-kafni', 'केड़यू-काफनी'], 1], [['Lehenga', 'लहंगा'], 0]] },
      { p: ['Sort by kind.', 'प्रकार के अनुसार बाँटो।'], bins: [['Drum', 'ड्रम'], ['String instrument', 'तंत्री वाद्य']], items: [[['Dhol', 'ढोल'], 0], [['Nagara', 'नगाड़ा'], 0], [['Rabab', 'रबाब'], 1]] },
      { p: ['Sort by state.', 'राज्य के अनुसार बाँटो।'], bins: [['Kerala', 'केरल'], ['Odisha', 'ओडिशा']], items: [[['Thiruvathirakali', 'तिरूवथिरकली'], 0], [['Onam', 'ओणम'], 0], [['Saila', 'सैला'], 1], [['Chaitra Parv', 'चैत्र पर्व'], 1]] },
    ]),
    order('arts-ch15-order', ['Put the steps in order', 'क्रम में लगाओ'], ['Arrange the steps of the dance project.', 'नृत्य परियोजना के चरण क्रम में लगाओ।'], [
      { p: ['Studying a regional dance.', 'क्षेत्रीय नृत्य का अध्ययन।'], items: [['List the dances of your region', 'अपने क्षेत्र के नृत्यों की सूची बनाएँ'], ['Choose one dance', 'एक नृत्य चुनें'], ['Watch local dancers or a video', 'कलाकारों या वीडियो को देखें'], ['Learn the poses and movements', 'मुद्राएँ और संचलन सीखें']] },
      { p: ['Making the dance chart.', 'नृत्य सारणी बनाना।'], items: [['Draw the chart with 5 columns', '5 स्तंभ वाली सारणी बनाएँ'], ['Write the state and the dance name', 'राज्य और नृत्य का नाम लिखें'], ['Write the music and the dress', 'संगीत और वेशभूषा लिखें'], ['Write the occasion', 'अवसर लिखें']] },
      { p: ['The dance project.', 'नृत्य परियोजना।'], items: [['Draw or paste pictures', 'चित्र बनाएँ या चिपकाएँ'], ['Write a folk song', 'एक लोकगीत लिखें'], ['Paste small jewellery models', 'गहनों के छोटे मॉडल चिपकाएँ'], ['Show it to friends and teachers', 'मित्रों और शिक्षकों को दिखाएँ']] },
      { p: ['Comparing two dances.', 'दो नृत्यों की तुलना।'], items: [['Pick two dances', 'दो नृत्य चुनें'], ['Find the state of each', 'हर एक का राज्य जानें'], ['Note the dress and music', 'वेशभूषा और संगीत लिखें'], ['Say what is the same and different', 'समानता और अंतर बताएँ']] },
      { p: ['The five activities of the chapter.', 'अध्याय की पाँच गतिविधियाँ।'], items: [['Find dances of my region', 'अपने क्षेत्र के नृत्य खोजें'], ['Explore other dances', 'अन्य नृत्य शैलियाँ खोजें'], ['Compare regional dances', 'क्षेत्रीय नृत्यों की तुलना करें'], ['Make a project', 'परियोजना बनाएँ'], ['Write about a famous dancer', 'प्रसिद्ध नर्तक पर लिखें']] },
    ]),
  ],
};
