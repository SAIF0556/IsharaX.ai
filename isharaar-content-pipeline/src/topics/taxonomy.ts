// Topic tree for the ISL video library. A node with `keywords` claims every video whose headword
// contains one of them as a whole word (plural forms match too). Nodes without keywords are
// groups. Edit this file to fix or extend the sorting, then re-run `topics:build`.
//
// Keywords are English; `hi` is the label shown in the app. Order matters only for the primary
// topic: when a video matches several nodes, the earliest node in this file is its primary one,
// and the video is still listed under every other node it matched.

export interface TopicNode {
  id: string;
  en: string;
  hi: string;
  /** Comma-separated in the source for readability; split by `kw()`. */
  keywords?: readonly string[];
  children?: readonly TopicNode[];
}

const kw = (list: string): readonly string[] =>
  list
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

const leaf = (id: string, en: string, hi: string, keywords: string): TopicNode => ({
  id,
  en,
  hi,
  keywords: kw(keywords),
});

const group = (id: string, en: string, hi: string, children: readonly TopicNode[]): TopicNode => ({
  id,
  en,
  hi,
  children,
});

export const TAXONOMY: readonly TopicNode[] = [
  group('numbers', 'Numbers', 'संख्याएँ', [
    leaf(
      'numbers.counting',
      'Counting',
      'गिनती',
      'zero, one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, hundred, thousand, lakh, crore, million, billion, first, second, third, fourth, fifth',
    ),
  ]),

  group('science', 'Science', 'विज्ञान', [
    group('science.biology', 'Biology', 'जीव विज्ञान', [
      leaf(
        'science.biology.plants',
        'Plants',
        'पौधे',
        'plant, tree, leaf, root, stem, flower, seed, fruit, photosynthesis, chlorophyll, germination, pollination, pollen, petal, sepal, stamen, pistil, shrub, herb, creeper, climber, bark, branch, bud, sapling, forest, vegetation, algae, fungi, fungus, moss, fern, mushroom, cactus, bamboo, wood, timber',
      ),
      leaf(
        'science.biology.human_body',
        'Human body systems',
        'मानव शरीर',
        'heart, lung, liver, kidney, stomach, intestine, brain, nerve, muscle, bone, skeleton, skull, rib, spine, blood, artery, vein, digestion, digestive, respiration, respiratory, circulation, circulatory, excretion, excretory, nervous, reproductive, organ, tissue, saliva, bile, oesophagus, esophagus, pancreas, bladder, joint, tendon, ligament, hormone, gland, pulse, skin',
      ),
      leaf(
        'science.biology.cells',
        'Cells and micro-organisms',
        'कोशिका और सूक्ष्मजीव',
        'cell, nucleus, cytoplasm, membrane, chromosome, gene, dna, rna, bacteria, bacterium, virus, microbe, micro-organism, microorganism, microscope, protozoa, germ, vaccine, antibody, immunity, organism, species, evolution, mitosis, enzyme, protein, vitamin, carbohydrate, fat, nutrient, nutrition',
      ),
      leaf(
        'science.biology.ecology',
        'Environment and ecology',
        'पर्यावरण',
        'ecosystem, ecology, habitat, environment, pollution, biodegradable, biosphere, biodiversity, food chain, food web, producer, consumer, decomposer, conservation, wildlife, sanctuary, reserve, afforestation, deforestation, extinct, endangered, poaching, recycle, waste, compost, adaptation, migration, global warming, greenhouse, ozone, climate change',
      ),
      leaf(
        'science.biology.agriculture',
        'Agriculture',
        'कृषि',
        'crop, crops, farm, farming, farmer, agriculture, harvest, sowing, irrigation, fertilizer, fertiliser, manure, pesticide, weed, weeds, weeding, plough, tractor, thresh, winnowing, soil, paddy, wheat, rice, millet, maize, sugarcane, cotton, jute, tea, coffee, rabi, kharif, cash crop, orchard, livestock, dairy, poultry, fishery, horticulture, granary',
      ),
    ]),
    group('science.chemistry', 'Chemistry', 'रसायन विज्ञान', [
      leaf(
        'science.chemistry.materials',
        'Materials and their properties',
        'पदार्थ',
        'material, matter, solid, liquid, gas, plastic, rubber, glass, metal, non-metal, alloy, fibre, fiber, cotton, wool, silk, nylon, polyester, wood, paper, leather, ceramic, transparent, opaque, translucent, soluble, insoluble, solution, mixture, filtration, evaporation, condensation, sublimation, melting, boiling, freezing, density, hard, soft, rough, smooth, lustre',
      ),
      leaf(
        'science.chemistry.elements',
        'Elements and compounds',
        'तत्व और यौगिक',
        'element, compound, atom, molecule, ion, oxygen, hydrogen, nitrogen, carbon, helium, sodium, potassium, calcium, iron, copper, zinc, aluminium, aluminum, gold, silver, mercury, lead, tin, sulphur, sulfur, phosphorus, chlorine, neon, argon, uranium, periodic, valency, isotope, electron, proton, neutron, formula, equation, reaction, rust, corrosion, oxidation, combustion, catalyst, polymer',
      ),
      leaf(
        'science.chemistry.acids',
        'Acids, bases and salts',
        'अम्ल और क्षार',
        'acid, base, alkali, salt, ph, indicator, litmus, neutralisation, neutralization, vinegar, lemon juice, soap, detergent, baking soda, antacid',
      ),
    ]),
    group('science.physics', 'Physics', 'भौतिकी', [
      leaf(
        'science.physics.motion',
        'Motion and force',
        'गति और बल',
        'motion, force, speed, velocity, acceleration, distance, displacement, friction, gravity, gravitation, pressure, weight, mass, momentum, inertia, lever, pulley, gear, wedge, screw, machine, work, power, newton, pendulum, oscillation, rotation, revolution, orbit, vibration, balance, tension, thrust, buoyancy, float, sink',
      ),
      leaf(
        'science.physics.light_sound',
        'Light and sound',
        'प्रकाश और ध्वनि',
        'light, shadow, reflection, refraction, mirror, lens, ray, prism, rainbow, spectrum, laser, luminous, eclipse, sound, echo, pitch, noise, frequency, wave, amplitude, ultrasound, loudspeaker, microphone, vibration, eardrum, decibel, telescope, periscope, camera, torch, lamp, bulb, tube light',
      ),
      leaf(
        'science.physics.heat_energy',
        'Heat and energy',
        'ऊष्मा और ऊर्जा',
        'heat, temperature, thermometer, energy, fuel, solar, wind, hydro, nuclear, coal, petroleum, diesel, petrol, kerosene, lpg, biogas, fossil, renewable, battery, conduction, convection, radiation, insulator, conductor, thermal, calorie, joule, steam, engine, turbine, generator',
      ),
      leaf(
        'science.physics.electricity',
        'Electricity and magnets',
        'विद्युत और चुंबक',
        'electricity, electric, current, circuit, switch, wire, cell, battery, voltage, volt, ampere, resistance, resistor, fuse, magnet, magnetic, compass, pole, charge, static, conductor, insulator, transformer, inverter, socket, plug, bulb, dynamo, motor, solenoid, electrode, circuit breaker',
      ),
    ]),
    group('science.earth_space', 'Earth and space', 'पृथ्वी और अंतरिक्ष', [
      leaf(
        'science.earth_space.space',
        'Space and sky',
        'अंतरिक्ष',
        'space, planet, star, sun, moon, earth, mars, venus, jupiter, saturn, mercury, uranus, neptune, pluto, galaxy, universe, solar system, comet, asteroid, meteor, meteorite, satellite, constellation, celestial, orbit, astronaut, rocket, telescope, eclipse, cosmos, big bang, black hole, milky way, sky',
      ),
    ]),
  ]),

  group('maths', 'Mathematics', 'गणित', [
    leaf(
      'maths.geometry',
      'Geometry and shapes',
      'ज्यामिति',
      'angle, triangle, square, rectangle, circle, polygon, pentagon, hexagon, octagon, rhombus, parallelogram, trapezium, cube, cuboid, cylinder, cone, sphere, pyramid, prism, line, ray, segment, point, plane, parallel, perpendicular, radius, diameter, circumference, chord, arc, tangent, vertex, edge, face, symmetry, reflection, rotation, acute, obtuse, right angle, straight angle, reflex, bisector, compass, protractor, geometry, shape, curve, oval',
    ),
    leaf(
      'maths.operations',
      'Arithmetic and operations',
      'अंकगणित',
      'add, addition, subtract, subtraction, multiply, multiplication, divide, division, sum, difference, product, quotient, remainder, factor, multiple, prime, composite, even, odd, lcm, hcf, gcd, square root, cube root, power, exponent, equal, equation, plus, minus, times, percent, percentage, ratio, proportion, average, mean, median, mode, integer, whole number, natural number, negative, positive, decimal, fraction, numerator, denominator, mixed fraction, rounding, estimate, profit, loss, discount, interest, simple interest, compound interest',
    ),
    leaf(
      'maths.measurement',
      'Measurement',
      'मापन',
      'length, width, height, breadth, area, perimeter, volume, capacity, weight, mass, metre, meter, centimetre, centimeter, millimetre, kilometre, kilometer, litre, liter, millilitre, gram, kilogram, tonne, ton, inch, foot, feet, yard, mile, hectare, acre, scale, ruler, measure, tape, balance, clock, calendar, unit, degree, celsius, fahrenheit',
    ),
    leaf(
      'maths.algebra_data',
      'Algebra and data',
      'बीजगणित और आँकड़े',
      'algebra, variable, expression, term, coefficient, constant, formula, pattern, sequence, graph, chart, bar graph, pie chart, pictograph, tally, data, frequency, table, probability, statistics, coordinate, axis, origin, histogram',
    ),
  ]),

  group('social', 'Social Science', 'सामाजिक विज्ञान', [
    group('social.history', 'History', 'इतिहास', [
      leaf(
        'social.history.ancient',
        'Ancient and medieval India',
        'प्राचीन और मध्यकालीन भारत',
        'ancient, medieval, history, historian, archaeology, archaeologist, archive, chronicle, inscription, manuscript, coin, empire, kingdom, dynasty, emperor, king, queen, raja, maharaja, prince, mughal, maurya, gupta, chola, chalukya, pallava, ahom, rajput, sultanate, harappa, harappan, indus, vedic, veda, upanishad, mahajanapada, ashoka, akbar, babur, shah jahan, aurangzeb, shivaji, buddha, buddhism, jain, jainism, monastery, stupa, temple, fort, palace, tomb, mosque, baoli, stepwell, clan, tribe, settlement, stone age, bronze age, iron age, hunter, gatherer, barter, caste, guild, sangam, tamil, empire, battle, war, invasion, colony, colonial, british, freedom, independence, revolt, mutiny, swaraj, gandhi, nehru',
      ),
    ]),
    group('social.geography', 'Geography', 'भूगोल', [
      leaf(
        'social.geography.earth',
        'Earth, maps and landforms',
        'पृथ्वी, मानचित्र और भू-आकृतियाँ',
        'earth, globe, map, atlas, latitude, longitude, equator, hemisphere, tropic, pole, continent, ocean, sea, lake, river, island, peninsula, plateau, mountain, hill, valley, plain, desert, glacier, volcano, earthquake, tsunami, delta, coast, canal, dam, waterfall, gulf, bay, strait, cape, altitude, contour, relief, scale, direction, north, south, east, west, compass, atmosphere, lithosphere, hydrosphere, crust, mantle, core, rock, igneous, sedimentary, metamorphic, mineral, ore, erosion, weathering, landform, biosphere, celestial',
      ),
      leaf(
        'social.geography.climate',
        'Weather and climate',
        'मौसम और जलवायु',
        'weather, climate, rain, rainfall, monsoon, season, summer, winter, autumn, spring, humid, humidity, cloud, fog, mist, storm, cyclone, hurricane, typhoon, tornado, flood, drought, thunder, lightning, snow, hail, wind, breeze, temperature, air pressure, barometer, rain gauge, evaporation, precipitation, dew, frost',
      ),
      leaf(
        'social.geography.resources',
        'Natural resources',
        'प्राकृतिक संसाधन',
        'resource, natural resource, mining, mine, coal, iron ore, petroleum, natural gas, water resource, land use, forest resource, community land, arable, irrigation, reservoir, groundwater, rainwater harvesting, conservation, sustainable, renewable',
      ),
    ]),
    group('social.civics', 'Civics and government', 'नागरिक शास्त्र', [
      leaf(
        'social.civics.government',
        'Government and democracy',
        'सरकार और लोकतंत्र',
        'government, democracy, democratic, republic, constitution, parliament, lok sabha, rajya sabha, assembly, minister, prime minister, president, governor, chief minister, mp, mla, election, vote, voter, ballot, candidate, party, political, politics, panchayat, municipality, corporation, village, district, state, nation, national, citizen, citizenship, rights, duty, duties, right to, equality, liberty, fraternity, justice, secular, federal, union, authority, administration, official, bureaucrat, policy, scheme',
      ),
      leaf(
        'social.civics.law',
        'Law and courts',
        'कानून और न्यायालय',
        'law, legal, court, judge, justice, advocate, lawyer, magistrate, jury, trial, verdict, judgment, judgement, bail, arrest, police, crime, criminal, offence, offense, penalty, fine, prison, jail, sentence, evidence, witness, section, ipc, crpc, act, bill, amendment, clause, article, statute, petition, appeal, fir, warrant, summons, plaintiff, defendant, accused, contract, deed, will, property, tenant, landlord, notary, affidavit, copyright, patent, trademark, consumer, tribunal, litigation, legislation, ordinance',
      ),
    ]),
    group('social.economics', 'Money and economy', 'धन और अर्थव्यवस्था', [
      leaf(
        'social.economics.money',
        'Money, banking and business',
        'धन, बैंक और व्यापार',
        'money, bank, banking, account, loan, credit, debit, deposit, withdraw, cheque, check, atm, interest, saving, savings, investment, share, stock, market, trade, trader, business, company, profit, loss, price, cost, tax, gst, income, salary, wage, budget, finance, financial, economy, economic, export, import, currency, rupee, dollar, coin, note, insurance, pension, audit, balance sheet, invoice, receipt, bill, shop, shopkeeper, customer, retail, wholesale, merchant, industry, factory, production, goods, services, demand, supply, inflation, poverty, employment, unemployment, capital',
      ),
    ]),
  ]),

  group('language', 'Language', 'भाषा', [
    leaf(
      'language.grammar',
      'Grammar and language',
      'व्याकरण',
      'noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection, article, tense, sentence, phrase, clause, subject, object, grammar, vocabulary, alphabet, letter, vowel, consonant, syllable, word, spelling, punctuation, comma, full stop, question mark, apostrophe, paragraph, essay, poem, story, prose, synonym, antonym, plural, singular, gender, masculine, feminine, idiom, proverb, language, english, hindi, sanskrit, urdu, sign language, braille, dictionary, translation, interpreter',
    ),
  ]),

  group('health', 'Health and medicine', 'स्वास्थ्य और चिकित्सा', [
    leaf(
      'health.mental',
      'Mental health',
      'मानसिक स्वास्थ्य',
      'mental, anxiety, depression, stress, trauma, therapy, therapist, counselling, counseling, psychiatrist, psychologist, psychiatry, disorder, autism, adhd, bipolar, schizophrenia, panic, phobia, ptsd, anorexia, bulimia, dementia, alzheimer, addiction, dependence, suicide, self harm, mood, emotion, behaviour, behavior, cognitive, assessment, wellbeing, well-being, agitated, apathy, annoyed, lonely, alone, attention seeking, mindfulness, support group, rehabilitation, relapse, recovery',
    ),
    leaf(
      'health.diseases',
      'Diseases and symptoms',
      'रोग और लक्षण',
      'disease, illness, sick, fever, cold, cough, flu, cancer, tumour, tumor, diabetes, asthma, malaria, dengue, typhoid, cholera, tuberculosis, tb, covid, corona, polio, measles, mumps, chickenpox, jaundice, hepatitis, hiv, aids, allergy, infection, inflammation, rash, pain, ache, headache, vomit, diarrhoea, diarrhea, fracture, wound, injury, bleeding, burn, stroke, epilepsy, seizure, blindness, deafness, disability, disabled, impairment, paralysis, cerebral palsy, symptom, diagnosis, epidemic, pandemic, contagious',
    ),
    leaf(
      'health.medical',
      'Doctors, hospital and treatment',
      'डॉक्टर और अस्पताल',
      'doctor, nurse, hospital, clinic, ambulance, surgeon, surgery, operation, patient, medicine, medical, tablet, capsule, syrup, injection, vaccine, vaccination, prescription, pharmacy, pharmacist, dentist, dental, ent, audiologist, hearing aid, cochlear, x-ray, scan, mri, ecg, test, blood test, thermometer, stethoscope, bandage, first aid, ward, icu, treatment, therapy, health, hygiene, sanitation, vitamin, nutrition, diet, exercise, yoga',
    ),
  ]),

  group('tech', 'Technology and computers', 'तकनीक और कंप्यूटर', [
    leaf(
      'tech.computer',
      'Computers and internet',
      'कंप्यूटर और इंटरनेट',
      'computer, laptop, keyboard, mouse, monitor, screen, printer, scanner, software, hardware, program, programming, code, coding, algorithm, data, database, file, folder, download, upload, internet, website, web, browser, email, e-mail, password, network, wifi, wi-fi, server, cloud, app, application, mobile, smartphone, phone, tablet, android, whatsapp, facebook, youtube, instagram, snapchat, google, online, offline, virtual, digital, cyber, robot, ai, artificial intelligence, chip, processor, memory, usb, cd, disk, drive, chromebook, 3g, 4g, 5g, bluetooth, camera, video, audio, pixel, graphic, design, font, template, bleed, trim',
    ),
    leaf(
      'tech.machines',
      'Machines and tools',
      'मशीन और औज़ार',
      'machine, tool, hammer, saw, drill, screwdriver, spanner, wrench, pliers, nail, bolt, nut, axe, chisel, file, ladder, crane, bulldozer, excavator, lathe, welding, engine, motor, pump, propeller, gear, valve, pipe, tank, boiler, furnace, conveyor, factory, mill, assembly, mechanic, engineer, engineering, construction, bridge, tunnel, road, railway, airport, harbour, port',
    ),
  ]),

  group('daily', 'Daily life', 'दैनिक जीवन', [
    group('daily.food', 'Food and drink', 'खाना और पेय', [
      leaf(
        'daily.food.vegetables',
        'Vegetables',
        'सब्ज़ियाँ',
        'vegetable, tomato, potato, onion, garlic, ginger, carrot, radish, beetroot, cabbage, cauliflower, broccoli, spinach, lettuce, brinjal, eggplant, okra, lady finger, ladyfinger, cucumber, pumpkin, gourd, bottle gourd, bitter gourd, ridge gourd, pea, peas, beans, capsicum, chilli, chili, pepper, corn, sweet potato, turnip, mushroom, drumstick, coriander, mint, curry leaf, fenugreek, celery, leek, zucchini, yam, jackfruit, raw banana',
      ),
      leaf(
        'daily.food.fruits',
        'Fruits',
        'फल',
        'fruit, apple, banana, mango, orange, grape, grapes, papaya, guava, pineapple, pomegranate, watermelon, melon, muskmelon, lemon, lime, coconut, cherry, strawberry, blueberry, raspberry, plum, peach, pear, apricot, fig, date, dates, kiwi, litchi, lychee, custard apple, jamun, tamarind, mulberry, avocado, berry, citrus, dry fruit, almond, cashew, walnut, pistachio, raisin, peanut, nut',
      ),
      leaf(
        'daily.food.meals',
        'Meals, grains and dishes',
        'भोजन और व्यंजन',
        'food, meal, breakfast, lunch, dinner, snack, rice, wheat, flour, bread, roti, chapati, paratha, naan, dal, dhal, lentil, pulse, grain, cereal, oats, noodles, pasta, pizza, burger, sandwich, biryani, pulao, khichdi, idli, dosa, sambar, samosa, pakora, chaat, paneer, cheese, butter, ghee, curd, yogurt, milk, cream, egg, meat, chicken, mutton, fish, soup, salad, pickle, chutney, jam, honey, sugar, jaggery, salt, oil, spice, masala, turmeric, cumin, cardamom, clove, cinnamon, sweet, ladoo, jalebi, halwa, kheer, barfi, gulab jamun, cake, biscuit, cookie, chocolate, ice cream, candy, toffee',
      ),
      leaf(
        'daily.food.drinks',
        'Drinks',
        'पेय पदार्थ',
        'drink, water, tea, coffee, juice, lassi, buttermilk, soda, cola, beer, wine, whisky, whiskey, alcohol, liquor, shake, smoothie, coconut water, sherbet',
      ),
    ]),
    group('daily.nature', 'Animals and nature', 'जानवर और प्रकृति', [
      leaf(
        'daily.nature.animals',
        'Animals',
        'जानवर',
        'animal, dog, cat, cow, buffalo, goat, sheep, horse, donkey, camel, elephant, lion, tiger, leopard, cheetah, bear, wolf, fox, jackal, deer, monkey, ape, gorilla, rabbit, squirrel, rat, mouse, bat, pig, boar, zebra, giraffe, rhino, rhinoceros, hippo, kangaroo, panda, dolphin, whale, shark, fish, crab, octopus, frog, toad, snake, lizard, crocodile, turtle, tortoise, bird, parrot, crow, sparrow, pigeon, peacock, eagle, owl, hen, cock, rooster, duck, goose, swan, crane, kingfisher, insect, ant, bee, butterfly, moth, mosquito, fly, spider, scorpion, cockroach, grasshopper, worm, snail, caterpillar, pet, wild, zoo, mammal, reptile, amphibian, bird, nest, egg, hoof, horn, tail, wing, feather, beak, fur, paw, tusk',
      ),
      leaf(
        'daily.nature.nature',
        'Nature and outdoors',
        'प्रकृति',
        'nature, garden, park, field, jungle, forest, grass, pond, beach, cave, sunrise, sunset, rainbow, star, night, day, morning, evening, noon, midnight, dawn, dusk, spring, hill, stone, sand, mud, rock',
      ),
    ]),
    group('daily.people', 'People and body', 'लोग और शरीर', [
      leaf(
        'daily.people.family',
        'Family and relations',
        'परिवार',
        'family, mother, father, mom, dad, parent, brother, sister, son, daughter, grandmother, grandfather, grandparent, uncle, aunt, cousin, nephew, niece, husband, wife, spouse, baby, child, children, boy, girl, man, woman, adult, teenager, elder, friend, neighbour, neighbor, relative, in-law, marriage, wedding, bride, groom, birth, birthday, twin, orphan, widow',
      ),
      leaf(
        'daily.people.body',
        'Body parts',
        'शरीर के अंग',
        'body, head, hair, face, eye, ear, nose, mouth, lip, tooth, teeth, tongue, chin, cheek, forehead, eyebrow, eyelash, neck, throat, shoulder, arm, elbow, wrist, hand, palm, finger, thumb, nail, chest, back, waist, stomach, belly, hip, leg, thigh, knee, ankle, foot, toe, heel, beard, moustache, mustache',
      ),
      leaf(
        'daily.people.feelings',
        'Feelings and behaviour',
        'भावनाएँ',
        'happy, sad, angry, anger, afraid, fear, scared, surprise, surprised, shy, proud, jealous, worried, tired, bored, excited, lonely, love, hate, like, dislike, kind, cruel, brave, lazy, honest, polite, rude, friendly, calm, nervous, confident, ashamed, guilty, sorry, grateful, hope, joy, cry, laugh, smile, sulk, emotion, feeling, mood, behaviour',
      ),
      leaf(
        'daily.people.jobs',
        'Jobs and professions',
        'व्यवसाय',
        'teacher, doctor, nurse, engineer, lawyer, judge, police, soldier, farmer, driver, pilot, carpenter, plumber, electrician, mechanic, tailor, cobbler, barber, cook, chef, baker, butcher, shopkeeper, vendor, postman, clerk, manager, officer, accountant, banker, scientist, artist, painter, singer, dancer, actor, writer, author, poet, journalist, reporter, photographer, guard, watchman, sweeper, labourer, laborer, worker, servant, maid, priest, monk, nun, interpreter, profession, occupation, job, career, employee, employer, boss',
      ),
    ]),
    group('daily.home', 'Home and things', 'घर और चीज़ें', [
      leaf(
        'daily.home.home',
        'Home and furniture',
        'घर और फ़र्नीचर',
        'house, home, room, kitchen, bedroom, bathroom, toilet, door, window, wall, roof, floor, ceiling, stairs, balcony, garden, gate, fence, table, chair, bed, sofa, cupboard, almirah, shelf, drawer, mirror, curtain, carpet, mat, pillow, blanket, mattress, fan, cooler, ac, heater, fridge, refrigerator, oven, stove, gas, lamp, candle, clock, broom, bucket, tap, sink, soap, towel, brush, comb, key, lock, box, bag, basket, rope, sling',
      ),
      leaf(
        'daily.home.kitchen',
        'Kitchen and utensils',
        'रसोई और बर्तन',
        'spoon, fork, knife, plate, bowl, glass, cup, mug, jug, bottle, pot, pan, kettle, cooker, ladle, tongs, tray, lid, container, jar, tin, flask, tiffin, rolling pin, grater, peeler, sieve, strainer, utensil, cutlery, crockery, kitchenware, gas stove, microwave, mixer, grinder, blender, toaster',
      ),
      leaf(
        'daily.home.clothes',
        'Clothes and accessories',
        'कपड़े',
        'clothes, cloth, dress, shirt, trousers, pants, jeans, skirt, frock, saree, sari, kurta, pyjama, salwar, lehenga, dupatta, sweater, jacket, coat, uniform, cap, hat, turban, scarf, shawl, gloves, socks, shoes, sandals, slippers, boots, belt, tie, bag, purse, wallet, umbrella, watch, ring, necklace, bracelet, earring, bangle, jewellery, jewelry, spectacles, glasses, sunglasses, button, zip, pocket, collar, sleeve, stitch, thread, needle, fabric, textile',
      ),
      leaf(
        'daily.home.colours',
        'Colours',
        'रंग',
        'colour, color, red, blue, green, yellow, orange, purple, pink, brown, black, white, grey, gray, golden, silver, violet, indigo, maroon, navy, cream, beige, turquoise, saffron, dark, light, bright, pale',
      ),
    ]),
    group('daily.places', 'Places and travel', 'स्थान और यात्रा', [
      leaf(
        'daily.places.transport',
        'Transport',
        'परिवहन',
        'transport, vehicle, car, bus, truck, lorry, van, jeep, taxi, auto, rickshaw, bike, bicycle, cycle, scooter, motorcycle, train, metro, tram, railway, station, platform, ticket, aeroplane, airplane, plane, aircraft, helicopter, airport, ship, boat, steamer, ferry, submarine, rocket, road, highway, bridge, signal, traffic, zebra crossing, footpath, petrol pump, driver, passenger, journey, travel, trip, tour, tourism, tourist, passport, visa, luggage, map',
      ),
      leaf(
        'daily.places.places',
        'Places and buildings',
        'स्थान और इमारतें',
        'school, college, university, class, classroom, library, office, hospital, market, shop, mall, bank, post office, police station, fire station, temple, mosque, church, gurudwara, museum, zoo, cinema, theatre, theater, stadium, park, hotel, restaurant, canteen, hostel, factory, farm, village, town, city, capital, country, building, tower, monument, memorial, palace, fort, tomb, airport, bus stand, bus stop, parking, street, lane, colony, society, area, locality, address',
      ),
      leaf(
        'daily.places.countries',
        'Countries and states',
        'देश और राज्य',
        'india, indian, china, chinese, japan, japanese, america, american, usa, uk, england, britain, russia, nepal, bhutan, pakistan, bangladesh, sri lanka, afghanistan, germany, france, italy, spain, canada, australia, africa, europe, asia, brazil, mexico, egypt, kenya, nigeria, lithuania, latvia, estonia, delhi, mumbai, kolkata, chennai, bangalore, hyderabad, punjab, gujarat, maharashtra, kerala, bengal, assam, bihar, rajasthan, tamil nadu, karnataka, odisha, goa, kashmir, himachal, uttarakhand, jharkhand, chhattisgarh, haryana, sikkim, manipur, mizoram, nagaland, tripura, meghalaya, arunachal',
      ),
    ]),
    group('daily.school', 'School, play and arts', 'स्कूल, खेल और कला', [
      leaf(
        'daily.school.school',
        'School and study',
        'स्कूल और पढ़ाई',
        'school, class, classroom, teacher, student, pupil, principal, lesson, homework, exam, test, marks, grade, result, pass, fail, syllabus, subject, chapter, book, notebook, copy, pen, pencil, eraser, rubber, sharpener, ruler, scale, bag, board, blackboard, chalk, duster, bell, uniform, assembly, library, laboratory, lab, practical, project, certificate, degree, diploma, admission, scholarship, education, learn, study, read, write, teach, attendance, holiday, vacation, timetable, period, course, curriculum',
      ),
      leaf(
        'daily.school.sports',
        'Sports and games',
        'खेल',
        'sport, game, play, cricket, football, hockey, tennis, badminton, volleyball, basketball, kabaddi, kho kho, chess, carrom, ludo, race, run, running, jump, swim, swimming, wrestling, boxing, archery, shooting, cycling, skating, skate, skiing, golf, baseball, rugby, athletics, marathon, gymnastics, yoga, exercise, gym, ball, bat, racket, net, goal, score, team, player, referee, coach, match, tournament, medal, trophy, olympic, paralympic, champion, winner, bowler, batsman, wicket, stadium',
      ),
      leaf(
        'daily.school.arts',
        'Music, dance and art',
        'संगीत, नृत्य और कला',
        'music, song, singer, dance, dancer, drum, tabla, flute, guitar, piano, violin, harmonium, sitar, instrument, rhythm, melody, art, artist, painting, paint, drawing, draw, sketch, colour, brush, canvas, sculpture, craft, pottery, clay, rangoli, mehndi, photograph, photo, film, movie, cinema, drama, theatre, theater, actor, actress, stage, costume, mask, puppet, festival, fair',
      ),
      leaf(
        'daily.school.festivals',
        'Festivals and religion',
        'त्योहार और धर्म',
        'festival, diwali, holi, eid, christmas, easter, dussehra, navratri, ganesh, durga, raksha bandhan, rakhi, pongal, onam, baisakhi, lohri, gurpurab, guru nanak, mahavir, buddha purnima, independence day, republic day, gandhi jayanti, teachers day, childrens day, religion, god, goddess, prayer, pray, worship, puja, temple, mosque, church, gurudwara, priest, monk, bible, quran, gita, ramayana, mahabharata, hindu, muslim, christian, sikh, buddhist, jain, parsi',
      ),
    ]),
    group('daily.time', 'Time and days', 'समय और दिन', [
      leaf(
        'daily.time.calendar',
        'Days, months and time',
        'दिन, महीने और समय',
        'time, second, minute, hour, day, week, month, year, decade, century, today, tomorrow, yesterday, now, later, early, late, soon, always, never, sometimes, daily, weekly, monthly, yearly, morning, afternoon, evening, night, monday, tuesday, wednesday, thursday, friday, saturday, sunday, weekend, january, february, march, april, may, june, july, august, september, october, november, december, calendar, date, birthday, holiday, season, past, present, future, before, after, clock, watch',
      ),
    ]),
  ]),

  group('work', 'Work, business and professions', 'काम, व्यापार और पेशे', [
    leaf(
      'work.business',
      'Business and management',
      'व्यापार और प्रबंधन',
      'management, manager, marketing, sales, client, customer service, human resources, hr, recruitment, interview, resume, appointment, meeting, agenda, minutes, report, proposal, strategy, stakeholder, startup, entrepreneur, partnership, franchise, supply chain, logistics, warehouse, inventory, quality control, brand, advertising, publicity',
    ),
    leaf(
      'work.engineering',
      'Engineering and manufacturing',
      'अभियांत्रिकी और निर्माण',
      'engineering, civil, mechanical, electrical, electronic, architecture, architect, blueprint, cad, drawing, welding, casting, forging, milling, drilling, grinding, turning, lathe, cnc, fabrication, assembly, plant, workshop, hvac, plumbing, wiring, concrete, cement, brick, steel, scaffold',
    ),
  ]),

  group('general', 'General vocabulary', 'सामान्य शब्द', [
    leaf(
      'general.ideas',
      'Ideas and qualities',
      'विचार और गुण',
      'idea, quality, value, truth, belief, opinion, reason, cause, effect, result, purpose, meaning, difference, similarity, importance, necessity, possibility, ability, freedom, equality, respect, peace, honesty, courage, patience, wisdom, knowledge, intelligence, experience, success, failure, problem, solution',
    ),
    leaf(
      'general.phrases',
      'Phrases and expressions',
      'वाक्यांश और मुहावरे',
      'good morning, good night, thank you, how are you, nice to meet you, excuse me, never mind, of course, by the way, as soon as, up to, out of, in front of, according to, a lot of',
    ),
  ]),

  group('verbs', 'Everyday actions', 'रोज़मर्रा की क्रियाएँ', [
    leaf(
      'verbs.actions',
      'Actions and verbs',
      'क्रियाएँ',
      'walk, run, jump, sit, stand, sleep, wake, eat, drink, cook, wash, clean, sweep, bathe, brush, dress, wear, open, close, push, pull, lift, carry, throw, catch, kick, hit, cut, break, tear, fold, tie, untie, pour, fill, give, take, bring, send, buy, sell, pay, borrow, lend, steal, find, lose, look, see, watch, hear, listen, speak, talk, say, tell, ask, answer, call, shout, whisper, think, know, understand, remember, forget, learn, teach, write, read, draw, paint, sing, dance, play, laugh, cry, smile, help, share, hide, search, wait, stop, start, begin, finish, come, go, enter, leave, arrive, return, follow, lead, meet, visit, invite, thank, welcome, sorry, please, agree, refuse, allow, forbid, choose, decide, try, win, lose, fight, scold, praise, punish, forgive, love, hate, fear, trust, doubt, wish, want, need, like, dislike, hope',
    ),
  ]),
];

// ---------------------------------------------------------------------------------------------
// NCERT textbook subjects (Classes 1-10, both media). The folder name is the Drive subject folder.
// The `id` is part of the topic id contract the mobile app depends on
// (`class{N}.{id}.{chapter}`), so existing ids must never change.
// ---------------------------------------------------------------------------------------------

export interface SubjectDef {
  /** Subject folder name on Drive. */
  folder: string;
  /** Topic id segment, e.g. "maths". */
  id: string;
  en: string;
  hi: string;
}

export const SUBJECT_DEFS: readonly SubjectDef[] = [
  { folder: 'Science', id: 'science', en: 'Science', hi: 'विज्ञान' },
  { folder: 'Social Science', id: 'social', en: 'Social Science', hi: 'सामाजिक विज्ञान' },
  { folder: 'Mathematics', id: 'maths', en: 'Mathematics', hi: 'गणित' },
  { folder: 'English', id: 'english', en: 'English', hi: 'अंग्रेज़ी' },
  { folder: 'Hindi', id: 'hindi', en: 'Hindi', hi: 'हिन्दी' },
  { folder: 'Sanskrit', id: 'sanskrit', en: 'Sanskrit', hi: 'संस्कृत' },
  // Kriti (Classes 6-8), Bansuri (3-5), and the Class 9 arts book.
  { folder: 'Arts', id: 'arts', en: 'Arts', hi: 'कला' },
  {
    folder: 'Physical Education and Well Being',
    id: 'physical',
    en: 'Physical Education and Well-being',
    hi: 'शारीरिक शिक्षा और कल्याण',
  },
  {
    folder: 'Health and Physical Education',
    id: 'physical',
    en: 'Health and Physical Education',
    hi: 'स्वास्थ्य और शारीरिक शिक्षा',
  },
  { folder: 'Skill Education', id: 'skill', en: 'Skill Education', hi: 'कौशल शिक्षा' },
  { folder: 'The World Around Us', id: 'world', en: 'The World Around Us', hi: 'हमारे आसपास की दुनिया' },
  { folder: 'Vocational Education', id: 'vocational', en: 'Vocational Education', hi: 'व्यावसायिक शिक्षा' },
];

/** Looks a Drive subject folder up; an unknown folder gets a slug id so nothing is silently dropped. */
export function subjectForFolder(folder: string): SubjectDef {
  const known = SUBJECT_DEFS.find((s) => s.folder.toLowerCase() === folder.trim().toLowerCase());
  if (known) return known;
  const id = folder.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'other';
  return { folder, id, en: folder, hi: folder };
}

export const classTopic = (klass: number) => ({
  id: `class${klass}`,
  en: `Class ${klass} textbooks`,
  hi: `कक्षा ${klass} की पुस्तकें`,
});
