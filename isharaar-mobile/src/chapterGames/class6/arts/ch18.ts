/**
 * Chapter games for Class 6 Arts, chapter 18: In the 'Company Theatre' ('कंपनी थिएटर' में).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch18-`.
 * Test: __tests__/chapterGames/class6/arts/ch18.test.ts.
 */
import { fill, match, order, quiz, sort, trueFalse } from '@/chapterGames/class6/arts/ch15-18-kit';
import type { ChapterGames } from '@/chapterGames/types';

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 18,
  topicId: 'class6.arts.18',
  games: [
    quiz('arts-ch18-company-quiz', ['Company theatre quiz', 'कंपनी थिएटर प्रश्नोत्तरी'], ['Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनें।'], [
      {
        q: ['Which was the first travelling company theatre?', 'यात्रा करने वाला सबसे पहला कंपनी थिएटर कौन-सा था?'],
        o: [['Parsi theatre of Mumbai', 'मुंबई का पारसी थिएटर'], ['Surabhi Theatre', 'सुरभि थिएटर'], ['Gubbi Company', 'गुब्बी कंपनी']],
        a: 0,
        why: ['Parsi companies of Mumbai travelled all over India from 1850.', 'मुंबई की पारसी कंपनियाँ 1850 से पूरे भारत में घूमीं।'],
      },
      {
        q: ['In which year did the first Parsi company begin?', 'पहली पारसी कंपनी किस वर्ष शुरू हुई?'],
        o: [['1853', '1853'], ['1874', '1874'], ['1885', '1885']],
        a: 0,
        why: ['"Parsi Natak Mandali" began in 1853.', '“पारसी नाटक मंडली” 1853 में शुरू हुई।'],
      },
      {
        q: ['Which company was formed in Andhra Pradesh in 1885?', 'आंध्र प्रदेश में 1885 में कौन-सी कंपनी बनी?'],
        o: [['Surabhi Theatre', 'सुरभि थिएटर'], ['Halasangi Mandali', 'हलासंगी मंडली'], ['Parsi Natak Mandali', 'पारसी नाटक मंडली']],
        a: 0,
        why: ['Surabhi was formed in 1885. Its first play was "Kichaka Vadha".', 'सुरभि 1885 में बनी। उसका पहला नाटक “कीचक वध” था।'],
      },
      {
        q: ['Where was the Karnataka Natak Mandali set up?', 'कर्नाटक नाटक मंडली कहाँ बनी?'],
        o: [['Gadag', 'गडग'], ['Mumbai', 'मुंबई'], ['Bijapur', 'बीजापुर']],
        a: 0,
        why: ['It was set up in Gadag in 1874.', 'यह 1874 में गडग में बनी।'],
      },
      {
        q: ['Which company first allowed women to act?', 'किस कंपनी ने पहले महिलाओं को अभिनय की अनुमति दी?'],
        o: [['Gubbi Company', 'गुब्बी कंपनी'], ['Surabhi Theatre', 'सुरभि थिएटर'], ['Parsi Mandali', 'पारसी मंडली']],
        a: 0,
        why: ['The Gubbi Company was the first to let women act.', 'गुब्बी कंपनी ने सबसे पहले महिलाओं को अभिनय दिया।'],
      },
    ]),
    trueFalse('arts-ch18-true-false', ['True or false: company theatre', 'सही या गलत: कंपनी थिएटर'], ['Is the sentence true or false?', 'वाक्य सही है या गलत?'], [
      { s: ['Company theatre artists lived and travelled together.', 'कंपनी थिएटर के कलाकार साथ रहते और यात्रा करते थे।'], t: true, why: ['They ate, slept and travelled as one group.', 'वे साथ खाते, सोते और यात्रा करते थे।'] },
      { s: ['A company had only actors.', 'कंपनी में केवल अभिनेता होते थे।'], t: false, why: ['It also had tailors, painters, cooks, managers and more.', 'उसमें दर्जी, चित्रकार, रसोइया, प्रबंधक भी होते थे।'] },
      { s: ['Surabhi Theatre has played for 138 years.', 'सुरभि थिएटर 138 वर्षों से प्रस्तुतियाँ दे रही है।'], t: true, why: ['It began in 1885 and still plays.', 'यह 1885 में शुरू हुई और आज भी चल रही है।'] },
      { s: ['Cinema helped company theatre grow.', 'सिनेमा ने कंपनी थिएटर को बढ़ाने में मदद की।'], t: false, why: ['Cinema became a strong rival.', 'सिनेमा एक सशक्त प्रतिद्वंद्वी बना।'] },
      { s: ['Parsi theatre inspired plays all over India.', 'पारसी रंगमंच ने पूरे भारत के नाटकों को प्रेरित किया।'], t: true, why: ['Its proscenium style spread to many states.', 'उसकी प्रोसीनियम शैली कई राज्यों में फैली।'] },
      { s: ['Company theatre is still the main theatre today.', 'आज भी कंपनी थिएटर मुख्य रंगमंच है।'], t: false, why: ['It has declined. Only a few troupes are left.', 'वह घट गया है। कुछ ही मंडलियाँ बची हैं।'] },
    ]),
    fill('arts-ch18-fill', ['Fill in the blank', 'खाली जगह भरो'], ['Pick the word that fits.', 'सही शब्द चुनें।'], [
      { s: ['The first Parsi company played in ___.', 'पहली पारसी कंपनी ___ की थी।'], o: [['Mumbai', 'मुंबई'], ['Gadag', 'गडग']], a: 0, why: ['Parsi theatre began in Mumbai.', 'पारसी रंगमंच मुंबई में शुरू हुआ।'] },
      { s: ['Surabhi Theatre is a ___ theatre company.', 'सुरभि थिएटर एक ___ थिएटर कंपनी है।'], o: [['family', 'पारिवारिक'], ['school', 'विद्यालय']], a: 0, why: ['Families work in Surabhi Theatre.', 'सुरभि में परिवार मिलकर काम करते हैं।'] },
      { s: ['The Gubbi Company let ___ act.', 'गुब्बी कंपनी ने ___ को अभिनय की अनुमति दी।'], o: [['women', 'महिलाओं'], ['animals', 'पशुओं']], a: 0, why: ['It was the first to allow women to act.', 'यह महिलाओं को अनुमति देने वाली पहली कंपनी थी।'] },
      { s: ['Halasangi Mandali was supported by the Maharajas of ___.', 'हलासंगी मंडली को ___ के महाराजाओं का संरक्षण मिला।'], o: [['Mysore', 'मैसूर'], ['Delhi', 'दिल्ली'], ['Patna', 'पटना']], a: 0, why: ['The Maharajas of Mysore gave support and gifts.', 'मैसूर के महाराजाओं ने सहायता और दान दिया।'] },
      { s: ['After Independence company theatre slowly ___.', 'स्वतंत्रता के बाद कंपनी थिएटर धीरे-धीरे ___।'], o: [['faded', 'समाप्त होने लगे'], ['grew', 'बढ़ने लगे']], a: 0, why: ['Money, cinema and other reasons caused the fall.', 'धन, सिनेमा और अन्य कारणों से गिरावट आई।'] },
    ]),
    match(
      'arts-ch18-match-company',
      ['Match the company and its place', 'कंपनी और स्थान मिलाओ'],
      ['Join each company to its place.', 'हर कंपनी को उसके स्थान से मिलाओ।'],
      [
        { pairs: [[['Parsi Natak Mandali', 'पारसी नाटक मंडली'], ['Mumbai', 'मुंबई']], [['Surabhi Theatre', 'सुरभि थिएटर'], ['Andhra Pradesh', 'आंध्र प्रदेश']], [['Karnataka Natak Mandali', 'कर्नाटक नाटक मंडली'], ['Gadag', 'गडग']]] },
        { p: ['Match the company and its year.', 'कंपनी और वर्ष मिलाओ।'], pairs: [[['Parsi Natak Mandali', 'पारसी नाटक मंडली'], ['1853', '1853']], [['Karnataka Natak Mandali', 'कर्नाटक नाटक मंडली'], ['1874', '1874']], [['Surabhi Theatre', 'सुरभि थिएटर'], ['1885', '1885']]] },
        { p: ['Match the play and its story.', 'नाटक और उसकी कथा मिलाओ।'], pairs: [[['Bhakta Prahlada', 'भक्त प्रह्लाद'], ['A boy devoted to Vishnu', 'विष्णु-भक्त बालक']], [['Sri Krishna Leelalu', 'श्री कृष्ण लीलालु'], ['Krishna as a child', 'कृष्ण की बाल-लीला']], [['Balanagamma', 'बालानागम्मा'], ['A wicked magician', 'एक दुष्ट जादूगर']]] },
        { p: ['Match the person and the company.', 'व्यक्ति और कंपनी मिलाओ।'], pairs: [[['Sakkari Balacharya', 'सक्करी बालाचार्य'], ['Set up the Gadag company', 'गडग मंडली के संस्थापक']], [['Dr Rajkumar', 'डॉ. राजकुमार'], ['Famous Kannada actor', 'प्रसिद्ध कन्नड़ अभिनेता']], [['B. V. Karanth', 'बी.वी. कारंत'], ['Famous theatre director', 'प्रसिद्ध रंगमंच निर्देशक']]], why: ['Both Rajkumar and Karanth began at the Gubbi Company.', 'राजकुमार और कारंत दोनों ने गुब्बी कंपनी से आरंभ किया।'] },
        { p: ['Match the worker and the job.', 'कार्यकर्ता और काम मिलाओ।'], pairs: [[['Tailor', 'दर्जी'], ['Sews costumes', 'वस्त्र सिलता है']], [['Painter', 'चित्रकार'], ['Paints scenery', 'दृश्य चित्र बनाता है']], [['Manager', 'प्रबंधक'], ['Runs the company', 'कंपनी चलाता है']]] },
      ],
    ),
    sort('arts-ch18-sort', ['Sort the ideas', 'विचारों को बाँटो'], ['Put each item in the right group.', 'हर चीज़ को सही समूह में रखो।'], [
      { p: ['Sort by state.', 'राज्य के अनुसार बाँटो।'], bins: [['Karnataka', 'कर्नाटक'], ['Andhra Pradesh', 'आंध्र प्रदेश']], items: [[['Gubbi Company', 'गुब्बी कंपनी'], 0], [['Halasangi', 'हलासंगी'], 0], [['Surabhi Theatre', 'सुरभि थिएटर'], 1], [['Kichaka Vadha', 'कीचक वध'], 1]] },
      { p: ['Why it declined or how it lives on.', 'घटने के कारण या आज की स्थिति।'], bins: [['Why it declined', 'घटने का कारण'], ['Theatre today', 'आज का रंगमंच']], items: [[['Cinema', 'सिनेमा'], 0], [['Weak management', 'कमजोर प्रबंधन'], 0], [['Better technology', 'उन्नत तकनीक'], 1], [['Professional plays', 'व्यावसायी नाटक'], 1]] },
      { p: ['Who is in the company?', 'कंपनी में कौन-कौन है?'], bins: [['On the stage', 'मंच पर'], ['Behind the stage', 'मंच के पीछे']], items: [[['Actor', 'अभिनेता'], 0], [['Dancer', 'नर्तक'], 0], [['Cook', 'रसोइया'], 1], [['Tailor', 'दर्जी'], 1], [['Light worker', 'प्रकाश तकनीशियन'], 1]] },
      { p: ['Which company?', 'कौन-सी कंपनी?'], bins: [['Surabhi', 'सुरभि'], ['Gubbi', 'गुब्बी']], items: [[['Magic scenes and VFX', 'मायावी दृश्य और वी.एफ.एक्स.'], 0], [['Maya Bazaar', 'माया बाजार'], 0], [['First to let women act', 'महिलाओं को पहले अनुमति'], 1], [['Dr Rajkumar started here', 'डॉ. राजकुमार की शुरुआत'], 1]] },
      { p: ['Then or now?', 'पहले या अब?'], bins: [['Company theatre days', 'कंपनी थिएटर के दिन'], ['Today', 'आज']], items: [[['Troupes travel together', 'मंडलियाँ साथ यात्रा करती थीं'], 0], [['Whole families join', 'पूरे परिवार जुड़ते थे'], 0], [['Only a few troupes remain', 'कुछ ही मंडलियाँ बची हैं'], 1], [['Cinema is strong', 'सिनेमा सशक्त है'], 1]] },
    ]),
    order('arts-ch18-order', ['Put the events in order', 'घटनाओं को क्रम में लगाओ'], ['Arrange from earliest to latest.', 'पहले से बाद के क्रम में लगाओ।'], [
      { p: ['Order by year.', 'वर्ष के क्रम में लगाओ।'], items: [['Parsi Natak Mandali (1853)', 'पारसी नाटक मंडली (1853)'], ['Karnataka Natak Mandali (1874)', 'कर्नाटक नाटक मंडली (1874)'], ['Surabhi Theatre (1885)', 'सुरभि थिएटर (1885)']] },
      { p: ['The rise and fall.', 'उत्थान और पतन।'], items: [['Parsi companies start in Mumbai', 'मुंबई में पारसी कंपनियाँ शुरू'], ['Over 20 Parsi companies by 1860', '1860 तक 20 से अधिक पारसी कंपनियाँ'], ['Company theatre spreads to states', 'कंपनी थिएटर राज्यों में फैला'], ['After Independence it fades', 'स्वतंत्रता के बाद घटने लगा']] },
      { p: ['A day in a company.', 'कंपनी का एक दिन।'], items: [['Practise', 'अभ्यास करें'], ['Wear costumes', 'वेशभूषा पहनें'], ['Do make-up', 'रूप-सज्जा करें'], ['Perform the play', 'नाटक प्रस्तुत करें']] },
      { p: ['Mumbai companies.', 'मुंबई की कंपनियाँ।'], items: [['First play: Rustam Zabili and Sohrab', 'पहला नाटक: रुस्तम जबीली और सोहराब'], ['Then Raja Afrasiyab', 'फिर राजा अफरासियाब'], ['Then Rustam Pahalwan', 'फिर रुस्तम पहलवान'], ['Then Padshah Faridun', 'फिर पादशाह फरेदुन']] },
      { p: ['Karnataka companies.', 'कर्नाटक की मंडलियाँ।'], items: [['Gadag Mandali set up (1874)', 'गडग मंडली बनी (1874)'], ['Halasangi Mandali begins', 'हलासंगी मंडली शुरू'], ['Gubbi Company becomes famous', 'गुब्बी कंपनी प्रसिद्ध हुई']] },
    ]),
  ],
};
