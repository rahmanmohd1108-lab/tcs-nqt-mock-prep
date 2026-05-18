import { Question } from '@/store/exam-store'

const V_TOPICS = {
  rc: 'Reading Comprehension',
  sc: 'Sentence Completion',
  sa: 'Synonyms & Antonyms',
  es: 'Error Spotting',
  pj: 'Para Jumbles',
  fb: 'Fill in the Blanks',
  ip: 'Idioms & Phrases',
}
const A_TOPICS = {
  pct: 'Percentages',
  pl: 'Profit & Loss',
  tw: 'Time & Work',
  tsd: 'Time, Speed & Distance',
  ns: 'Number System',
  avg: 'Averages',
  rp: 'Ratio & Proportion',
  si: 'Simple & Compound Interest',
  pc: 'Permutations & Combinations',
  prob: 'Probability',
  prog: 'Progressions',
  mens: 'Mensuration',
}
const R_TOPICS = {
  syl: 'Syllogisms',
  br: 'Blood Relations',
  cd: 'Coding-Decoding',
  sa: 'Seating Arrangement',
  ds: 'Direction Sense',
  nser: 'Number Series',
  lser: 'Letter Series',
  datsuf: 'Data Sufficiency',
  ana: 'Analogies',
  odd: 'Odd One Out',
  vd: 'Venn Diagrams',
}

type Q = Omit<Question, 'id'>

function q(year: number, section: Question['section'], topic: string, qData: Q): Question {
  return { ...qData, id: `${year}_${section}_${topic}_${Math.random().toString(36).slice(2, 8)}`, year, section, topic }
}

export const QUESTIONS_2023: Question[] = [
  // ==================== 2023 VERBAL (25) ====================

  // --- Reading Comprehension (5Q) ---
  q(2023, 'verbal', V_TOPICS.rc, {
    questionText:
      "Read the passage: 'Digital transformation has reshaped every industry from healthcare to agriculture. Organizations that once relied on paper records now use cloud-based systems, and manual processes have been replaced by automation. However, this rapid shift has also widened the digital divide — communities without access to high-speed internet or modern devices find themselves increasingly marginalized in an economy that rewards digital literacy.' According to the passage, what is an unintended consequence of digital transformation?",
    options: [
      'Cloud-based systems are unreliable',
      'Automation has reduced productivity',
      'The digital divide has widened, marginalizing certain communities',
      'Paper records are now preferred over digital ones',
    ],
    correctAnswer: 2,
    solution1:
      "The passage acknowledges that digital transformation has reshaped industries positively, but then introduces a contrast with 'However, this rapid shift has also widened the digital divide.' The key phrase is that communities without access 'find themselves increasingly marginalized.' This means the unintended consequence is the widening of the digital divide, which disproportionately affects those lacking digital resources. The other options either contradict the passage or are not mentioned at all.",
    solution2:
      "Look for the contrast marker 'However' — it signals the unintended negative consequence. The passage directly states the digital divide has widened and communities are marginalized. Answer: Option C.",
  }),

  q(2023, 'verbal', V_TOPICS.rc, {
    questionText:
      "Read the passage: 'India's space program has achieved remarkable milestones, from the Mars Orbiter Mission to the Chandrayaan lunar missions. The Chandrayaan-3 mission in 2023 made India the first country to land near the Moon's south pole, a region believed to contain water ice. This achievement not only demonstrated India's technical prowess but also opened new possibilities for future lunar exploration and resource utilization.' What is the significance of landing near the Moon's south pole according to the passage?",
    options: [
      'It proved India has the largest space program',
      'The region is believed to contain water ice, opening possibilities for exploration and resource use',
      'No other country had ever landed on the Moon before',
      'It made India the first country to reach Mars',
    ],
    correctAnswer: 1,
    solution1:
      "The passage specifically states that the south pole is 'a region believed to contain water ice' and that landing there 'opened new possibilities for future lunar exploration and resource utilization.' The significance is twofold: the presence of water ice and the resulting opportunities for exploration and resource use. Option A is not mentioned, Option C is factually wrong in context, and Option D confuses the Mars Orbiter Mission with the lunar landing.",
    solution2:
      "Key phrase: 'a region believed to contain water ice... opened new possibilities.' This directly matches Option B. The other options either distort facts or are not stated in the passage.",
  }),

  q(2023, 'verbal', V_TOPICS.rc, {
    questionText:
      "Read the passage: 'Genetic engineering, particularly CRISPR-Cas9 technology, has revolutionized biomedical research by allowing scientists to edit DNA with unprecedented precision. While this holds promise for curing genetic disorders, ethicists warn that germline editing — modifying DNA that can be inherited by future generations — raises profound moral questions about consent and the potential for designer babies.' What concern do ethicists specifically raise about germline editing?",
    options: [
      'CRISPR technology is too expensive to use',
      'It raises moral questions about consent and the potential for designer babies',
      'Genetic disorders cannot be cured with current technology',
      'DNA editing is imprecise and unreliable',
    ],
    correctAnswer: 1,
    solution1:
      "The passage states that ethicists warn that germline editing 'raises profound moral questions about consent and the potential for designer babies.' The two specific concerns are: (1) consent issues — future generations cannot consent to genetic modifications, and (2) designer babies — the possibility of selecting traits for non-medical reasons. Option A is not discussed, Option C contradicts the passage which says it holds promise for curing disorders, and Option D contradicts the 'unprecedented precision' mentioned earlier.",
    solution2:
      "Look for 'ethicists warn' in the passage — it directly mentions 'consent and the potential for designer babies.' Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.rc, {
    questionText:
      "Read the passage: 'Sustainable development requires balancing economic growth with environmental protection and social equity. The United Nations' Sustainable Development Goals (SDGs) provide a framework for countries to pursue this balance. Yet, many developing nations struggle to achieve these goals because they must prioritize immediate economic needs over long-term environmental investments, creating a tension between present survival and future sustainability.' What tension does the passage identify for developing nations?",
    options: [
      'Between the UN framework and national laws',
      'Between social equity and environmental protection',
      'Between immediate economic needs and long-term environmental investments',
      'Between developed and developing nations',
    ],
    correctAnswer: 2,
    solution1:
      "The passage explicitly states that developing nations 'must prioritize immediate economic needs over long-term environmental investments, creating a tension between present survival and future sustainability.' This tension is between addressing current economic challenges and investing in environmental sustainability for the future. Option A is not discussed, Option B misstates the tension, and Option D, while implied, is not the specific tension identified.",
    solution2:
      "The passage uses the word 'tension' directly: 'tension between present survival and future sustainability.' This corresponds to Option C — immediate needs vs. long-term environmental investments.",
  }),

  q(2023, 'verbal', V_TOPICS.rc, {
    questionText:
      "Read the passage: 'Cultural heritage is not merely a collection of artifacts in museums; it encompasses living traditions, languages, rituals, and knowledge systems passed down through generations. UNESCO's Intangible Cultural Heritage list recognizes these living practices, yet globalization poses a significant threat — as dominant cultures spread through media and commerce, indigenous languages and traditions risk extinction, erasing centuries of accumulated wisdom.' What does the passage imply about cultural heritage?",
    options: [
      'Only tangible artifacts in museums constitute cultural heritage',
      'Globalization helps preserve indigenous traditions',
      'Cultural heritage includes living traditions and knowledge systems that globalization threatens',
      'UNESCO has solved the problem of cultural extinction',
    ],
    correctAnswer: 2,
    solution1:
      "The passage begins by expanding the definition of cultural heritage beyond artifacts to include 'living traditions, languages, rituals, and knowledge systems.' It then states that 'globalization poses a significant threat' to these living practices, risking extinction of indigenous languages and traditions. This implies cultural heritage is broader than just artifacts and is threatened by globalization. Option A contradicts the passage, Option B is the opposite of what's stated, and Option D is unsupported since the passage says UNESCO merely 'recognizes' these practices.",
    solution2:
      "Two key ideas: heritage includes living traditions (not just artifacts) and globalization threatens them. Combined, this matches Option C. The 'not merely' at the start and 'yet globalization poses a significant threat' are the signal phrases.",
  }),

  // --- Sentence Completion (4Q) ---
  q(2023, 'verbal', V_TOPICS.sc, {
    questionText:
      "The _____ effects of prolonged screen time on children's eyesight have been documented in numerous studies, prompting pediatricians to recommend strict limits on digital device usage.",
    options: ['pernicious', 'salubrious', 'negligible', 'ambiguous'],
    correctAnswer: 0,
    solution1:
      "The sentence describes effects that 'prompted pediatricians to recommend strict limits,' indicating harmful effects. 'Pernicious' means having a harmful effect, especially in a gradual or subtle way, which perfectly fits. 'Salubrious' means health-giving (opposite of what's needed), 'negligible' means too small to matter, and 'ambiguous' means unclear — none match the context of harm requiring strict limits.",
    solution2:
      "Clue: 'prompting... strict limits' = effects are harmful. 'Pernicious' = harmful/destructive. Answer: Option A.",
  }),

  q(2023, 'verbal', V_TOPICS.sc, {
    questionText:
      "Smartphones have become so _____ in modern life that it is nearly impossible to imagine a day without checking notifications, sending messages, or browsing the internet.",
    options: ['ubiquitous', 'clandestine', 'sporadic', 'obsolete'],
    correctAnswer: 0,
    solution1:
      "The sentence describes smartphones as being everywhere in modern life, so much so that a day without them is 'nearly impossible to imagine.' 'Ubiquitous' means present, appearing, or found everywhere, which perfectly fits. 'Clandestine' means secret, 'sporadic' means occurring irregularly, and 'obsolete' means outdated — all contradict the idea of being omnipresent.",
    solution2:
      "Clue: 'nearly impossible to imagine a day without' = everywhere. 'Ubiquitous' = found everywhere. Answer: Option A.",
  }),

  q(2023, 'verbal', V_TOPICS.sc, {
    questionText:
      "The millionaire's _____ display of wealth — gold-plated fixtures, a fleet of luxury cars, and designer clothing — drew criticism from those who valued modesty over materialism.",
    options: ['ostentatious', 'clandestine', 'frugal', 'pragmatic'],
    correctAnswer: 0,
    solution1:
      "The sentence lists extravagant displays of wealth (gold-plated fixtures, luxury cars, designer clothing) that drew criticism. 'Ostentatious' means characterized by vulgar or pretentious display; designed to impress or attract notice, which perfectly fits. 'Clandestine' means secret, 'frugal' means economical, and 'pragmatic' means practical — none match the context of showy extravagance.",
    solution2:
      "Clue: gold-plated, luxury fleet, designer clothes, 'drew criticism' = showy display. 'Ostentatious' = showy/pretentious. Answer: Option A.",
  }),

  q(2023, 'verbal', V_TOPICS.sc, {
    questionText:
      "The intelligence agency conducted _____ operations in hostile territories, ensuring that their activities remained unknown even to their own government's oversight committees.",
    options: ['clandestine', 'transparent', 'ostentatious', 'negligent'],
    correctAnswer: 0,
    solution1:
      "The sentence describes operations that 'remained unknown even to their own government's oversight committees,' indicating secrecy. 'Clandestine' means kept secret or done secretively, which perfectly fits. 'Transparent' means open/visible (opposite), 'ostentatious' means showy, and 'negligent' means careless — none match the context of deliberate secrecy.",
    solution2:
      "Clue: 'remained unknown' = secret. 'Clandestine' = secret/covert. Answer: Option A.",
  }),

  // --- Synonyms & Antonyms (4Q) ---
  q(2023, 'verbal', V_TOPICS.sa, {
    questionText: "Choose the SYNONYM of 'ERUDITE':",
    options: ['Ignorant', 'Scholarly', 'Rash', 'Fickle'],
    correctAnswer: 1,
    solution1:
      "Erudite means having or showing great knowledge or learning. 'Scholarly' means involving or concerned with serious academic study, which is the closest synonym. 'Ignorant' is the antonym (lacking knowledge), 'rash' means acting without thinking, and 'fickle' means changing frequently — none relate to learning or knowledge.",
    solution2:
      "Erudite = learned/educated. Scholarly = academic/learned. Same meaning. Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.sa, {
    questionText: "Choose the ANTONYM of 'ACRIMONY':",
    options: ['Hostility', 'Bitterness', 'Amity', 'Rancor'],
    correctAnswer: 2,
    solution1:
      "Acrimony means bitterness or ill feeling, typically in speech or behavior. The antonym would be a word meaning friendliness or goodwill. 'Amity' means friendly relations, which is the direct antonym. 'Hostility,' 'bitterness,' and 'rancor' are all synonyms of acrimony, not antonyms.",
    solution2:
      "Acrimony = bitterness/hostility. Antonym = Amity (friendliness). The other three are synonyms. Answer: Option C.",
  }),

  q(2023, 'verbal', V_TOPICS.sa, {
    questionText: "Choose the SYNONYM of 'SYCOPHANT':",
    options: ['Rebel', 'Flatterer', 'Philanthropist', 'Cynic'],
    correctAnswer: 1,
    solution1:
      "A sycophant is a person who acts obsequiously toward someone important in order to gain advantage; a servile flatterer. 'Flatterer' is the closest synonym. A 'rebel' opposes authority, a 'philanthropist' is generous, and a 'cynic' distrusts others' motives — none match the meaning of someone who flatters for personal gain.",
    solution2:
      "Sycophant = someone who flatters to gain advantage. Flatterer is the direct synonym. Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.sa, {
    questionText: "Choose the ANTONYM of 'MAGNANIMOUS':",
    options: ['Generous', 'Petty', 'Benevolent', 'Altruistic'],
    correctAnswer: 1,
    solution1:
      "Magnanimous means very generous or forgiving, especially toward a rival or someone less powerful. The antonym would be 'petty,' meaning small-minded or mean. 'Generous,' 'benevolent,' and 'altruistic' are all synonyms of magnanimous, making petty the only antonym among the options.",
    solution2:
      "Magnanimous = generous/forgiving. Antonym = Petty (small-minded/mean). The other three are synonyms. Answer: Option B.",
  }),

  // --- Error Spotting (4Q) ---
  q(2023, 'verbal', V_TOPICS.es, {
    questionText:
      "Find the error: 'Walking through the park, the flowers smelled delightful.'",
    options: ['Walking through', 'the park', 'the flowers smelled', 'delightful'],
    correctAnswer: 2,
    solution1:
      "This sentence contains a dangling modifier. The participial phrase 'Walking through the park' should modify the subject of the main clause, but 'the flowers' cannot walk through a park — only a person can. The sentence should be rewritten as 'Walking through the park, I found the flowers delightful' or 'As I walked through the park, the flowers smelled delightful.' The error is in 'the flowers smelled' because it creates an illogical subject-modifier relationship.",
    solution2:
      "Dangling modifier: 'Walking through the park' must modify the subject of the main clause. Flowers can't walk. Error is in Option C — the subject 'flowers' is illogical with 'Walking.'",
  }),

  q(2023, 'verbal', V_TOPICS.es, {
    questionText:
      "Find the error: 'Two-thirds of the students has passed the examination.'",
    options: ['Two-thirds', 'of the students', 'has passed', 'the examination'],
    correctAnswer: 2,
    solution1:
      "When a fraction like 'two-thirds' refers to a plural countable noun ('students'), the verb must be plural. 'Two-thirds of the students' means the majority of multiple students, so the verb should be 'have passed,' not 'has passed.' The rule is: with fractions, the verb agrees with the noun after 'of.' Since 'students' is plural countable, the verb must be plural.",
    solution2:
      "Fraction + of + plural countable noun → plural verb. 'Students' is plural countable, so 'have' not 'has.' Error is in Option C.",
  }),

  q(2023, 'verbal', V_TOPICS.es, {
    questionText:
      "Find the error: 'The committee were divided in their opinions on the new policy.'",
    options: ['The committee', 'were divided', 'in their opinions', 'on the new policy'],
    correctAnswer: 1,
    solution1:
      "The word 'committee' is a collective noun. When a collective noun acts as a single unified body, it takes a singular verb in standard formal English. The correct form is 'The committee was divided in its opinions.' In Indian English exams, collective nouns like committee, team, and family are treated as singular. The error is 'were divided' which should be 'was divided.'",
    solution2:
      "Collective noun 'committee' = singular in formal English → 'was divided,' not 'were divided.' Error in Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.es, {
    questionText:
      "Find the error: 'She likes hiking, swimming, and to ride bicycles on weekends.'",
    options: ['She likes', 'hiking, swimming', 'and to ride', 'bicycles on weekends'],
    correctAnswer: 2,
    solution1:
      "This sentence violates the rule of parallelism. The list contains two gerunds ('hiking,' 'swimming') and one infinitive ('to ride'). All items in a list should use the same grammatical form. The correct version is: 'She likes hiking, swimming, and riding bicycles on weekends.' The error is in 'and to ride' because it breaks the parallel structure established by the gerunds.",
    solution2:
      "Parallelism error: 'hiking' (gerund), 'swimming' (gerund), 'to ride' (infinitive) — all should match. Change 'to ride' to 'riding.' Error in Option C.",
  }),

  // --- Para Jumbles (3Q) ---
  q(2023, 'verbal', V_TOPICS.pj, {
    questionText:
      "Arrange the sentences in logical order: P. This breakthrough laid the foundation for modern computing Q. In the 1940s, the first electronic computers were developed R. Today, quantum computing promises to revolutionize the field once again S. Over the following decades, transistors replaced vacuum tubes, making computers smaller and faster",
    options: ['QPSR', 'QSPR', 'PQRS', 'SQPR'],
    correctAnswer: 0,
    solution1:
      "The logical flow starts with the origin of computers in the 1940s (Q), then describes the significance of this development as a 'breakthrough' (P: 'This breakthrough laid the foundation'), then describes the evolution over decades (S: transistors replacing vacuum tubes), and finally the current state with quantum computing (R: 'Today, quantum computing'). Q→P→S→R gives a coherent chronological narrative from invention to significance to evolution to future.",
    solution2:
      "Chronological: Origin(Q: 1940s) → Significance(P: 'This breakthrough') → Evolution(S: following decades) → Future(R: Today, quantum). Answer: QPSR.",
  }),

  q(2023, 'verbal', V_TOPICS.pj, {
    questionText:
      "Arrange the sentences in logical order: P. The Silk Road was not a single route but a network of trade paths connecting East and West Q. Goods such as silk, spices, and precious metals traveled along these routes R. More importantly, the Silk Road facilitated the exchange of ideas, religions, and technologies S. This cultural exchange shaped civilizations from China to Rome",
    options: ['PQRS', 'PRQS', 'QPRS', 'PSQR'],
    correctAnswer: 0,
    solution1:
      "Start with defining what the Silk Road was (P: a network of trade paths), then describe what traveled on it (Q: goods like silk and spices), then introduce the more significant aspect (R: exchange of ideas, religions, technologies — 'More importantly' builds on Q), then conclude with the impact (S: 'This cultural exchange shaped civilizations' — 'This' refers back to R). P→Q→R→S creates a logical flow from definition to goods to ideas to impact.",
    solution2:
      "Definition(P) → Goods traded(Q) → Ideas exchanged(R: 'More importantly') → Impact(S: 'This cultural exchange'). Answer: PQRS.",
  }),

  q(2023, 'verbal', V_TOPICS.pj, {
    questionText:
      "Arrange the sentences in logical order: P. Coral bleaching occurs when ocean temperatures rise, causing corals to expel the algae living in their tissues Q. Without these algae, corals lose their color and their primary source of nutrition R. The Great Barrier Reef has experienced multiple mass bleaching events in recent years S. Scientists warn that if current warming trends continue, coral reefs worldwide could face extinction by 2050",
    options: ['PQRS', 'QPRS', 'PRQS', 'RPQS'],
    correctAnswer: 0,
    solution1:
      "Start with the definition/cause (P: what coral bleaching is and why it happens), then the consequence (Q: what happens without algae — 'Without these algae' directly follows from P), then a specific example (R: the Great Barrier Reef bleaching events), then the broader warning about the future (S: 'if current warming trends continue' projects forward from R). P→Q→R→S flows from cause to effect to example to future prediction.",
    solution2:
      "Cause(P: bleaching defined) → Effect(Q: 'Without these algae') → Example(R: Great Barrier Reef) → Warning(S: future extinction). Answer: PQRS.",
  }),

  // --- Fill in the Blanks (3Q) ---
  q(2023, 'verbal', V_TOPICS.fb, {
    questionText:
      "The company decided to _____ the controversial advertisement after receiving numerous complaints from consumers.",
    options: ['take off', 'take down', 'take after', 'take up'],
    correctAnswer: 1,
    solution1:
      "The context is about removing a controversial advertisement after complaints. 'Take down' means to remove something from a surface or from online publication, which perfectly fits. 'Take off' means to remove clothing or for a plane to depart, 'take after' means to resemble an ancestor, and 'take up' means to begin a hobby or pursue — none fit the context of removing an advertisement.",
    solution2:
      "'Take down' = remove from display/publication. Removing an ad after complaints → take down. Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.fb, {
    questionText:
      "She avoided _____ the controversial topic during the family gathering, fearing it would spark an argument.",
    options: ['to discuss', 'discussing', 'to discussing', 'discuss'],
    correctAnswer: 1,
    solution1:
      "The verb 'avoid' is always followed by a gerund (verb + ing), never by an infinitive. Therefore, 'avoided discussing' is grammatically correct. 'Avoided to discuss' is incorrect because 'avoid' does not take an infinitive. This is a standard rule in English grammar — certain verbs like avoid, enjoy, finish, and suggest are always followed by gerunds.",
    solution2:
      "'Avoid' + gerund (V-ing) is a fixed rule. 'Avoided discussing' is correct. 'Avoided to discuss' is always wrong. Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.fb, {
    questionText:
      "The author _____ novel won the Booker Prize last year has been invited to speak at the literary festival.",
    options: ['who', 'whose', 'whom', 'which'],
    correctAnswer: 1,
    solution1:
      "The blank introduces a relative clause modifying 'the author' and showing possession — the novel belongs to the author. 'Whose' is the possessive relative pronoun used for both people and things to show ownership. 'Who' is a subject pronoun, 'whom' is an object pronoun, and 'which' is used for things (not people). Since we need to show 'the author's novel,' we use 'whose.'",
    solution2:
      "Possessive relative pronoun needed: 'author's novel' → 'whose novel.' Who (subject), whom (object), whose (possessive). Answer: Option B.",
  }),

  // --- Idioms & Phrases (2Q) ---
  q(2023, 'verbal', V_TOPICS.ip, {
    questionText: "What does the idiom 'to bite the bullet' mean?",
    options: [
      'To literally chew on ammunition',
      'To bravely face a difficult or unpleasant situation',
      'To run away from danger',
      'To speak harshly to someone',
    ],
    correctAnswer: 1,
    solution1:
      "The idiom 'bite the bullet' originates from the historical practice of having soldiers bite on a bullet during surgery without anesthesia to endure the pain. In modern usage, it means to bravely face a difficult, unpleasant, or unavoidable situation without complaining. It has nothing to do with actual ammunition, running away, or speaking harshly.",
    solution2:
      "Origin: soldiers bit bullets during painful surgery. Meaning: endure something difficult bravely. Answer: Option B.",
  }),

  q(2023, 'verbal', V_TOPICS.ip, {
    questionText: "What does the idiom 'to cost an arm and a leg' mean?",
    options: [
      'To be extremely expensive',
      'To involve physical injury',
      'To require physical labor',
      'To be available at a discount',
    ],
    correctAnswer: 0,
    solution1:
      "The idiom 'cost an arm and a leg' is a hyperbolic expression meaning something is extremely expensive. The imagery suggests that the price is so high you would have to give up your limbs to afford it. It has nothing to do with actual physical injury, labor, or discounts. The phrase likely originated in the mid-20th century as a way to exaggerate the cost of something.",
    solution2:
      "'Arm and a leg' = very high price (hyperbole). Answer: Option A — extremely expensive.",
  }),

  // ==================== 2023 APTITUDE (20) ====================

  // --- Percentages (3Q) ---
  q(2023, 'aptitude', A_TOPICS.pct, {
    questionText:
      'A product is marked at Rs. 800. A tax of 18% GST is applied. If the customer pays Rs. 944, what is the effective tax rate including any additional surcharge?',
    options: ['18%', '20%', '22%', '16%'],
    correctAnswer: 0,
    solution1:
      "The marked price is Rs. 800. With 18% GST, the tax amount = 800 × 0.18 = Rs. 144. Total price = 800 + 144 = Rs. 944. Since the customer pays exactly Rs. 944, which equals the marked price plus 18% tax, there is no additional surcharge. The effective tax rate is exactly 18%. The calculation confirms: 800 × 1.18 = 944.",
    solution2:
      "Check: 800 × 1.18 = 944. This matches exactly, so the effective rate is 18% with no surcharge. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.pct, {
    questionText:
      'The unemployment rate increased from 6% to 8%. What is the percentage point increase and the percent increase in the unemployment rate?',
    options: ['2 percentage points and 25% increase', '2 percentage points and 33.33% increase', '2% increase and 33.33% increase', '8% increase and 2 percentage points'],
    correctAnswer: 1,
    solution1:
      "The percentage point increase is the simple arithmetic difference: 8% - 6% = 2 percentage points. The percent increase is calculated on the original value: (8 - 6)/6 × 100 = 2/6 × 100 = 33.33%. It is crucial to distinguish between 'percentage point change' (simple difference) and 'percent change' (relative to original). A common mistake is to confuse the two.",
    solution2:
      "Percentage points = 8 - 6 = 2. Percent increase = (2/6)×100 = 33.33%. Remember: points = difference, percent = relative to original. Answer: Option B.",
  }),

  q(2023, 'aptitude', A_TOPICS.pct, {
    questionText:
      'A car is purchased for Rs. 5,00,000. If it depreciates at 20% per year, what is its value after 2 years?',
    options: ['Rs. 3,20,000', 'Rs. 3,00,000', 'Rs. 3,40,000', 'Rs. 3,60,000'],
    correctAnswer: 0,
    solution1:
      "Depreciation is calculated on the reducing balance. After Year 1: Value = 5,00,000 × (1 - 0.20) = 5,00,000 × 0.80 = 4,00,000. After Year 2: Value = 4,00,000 × 0.80 = 3,20,000. Alternatively, use the formula: Value after n years = P × (1 - r)^n = 5,00,000 × (0.80)^2 = 5,00,000 × 0.64 = 3,20,000. Depreciation compounds on the reducing value, not the original price.",
    solution2:
      "Formula: P × (1-r)^n = 5,00,000 × 0.8² = 5,00,000 × 0.64 = 3,20,000. Answer: Option A.",
  }),

  // --- Profit & Loss (3Q) ---
  q(2023, 'aptitude', A_TOPICS.pl, {
    questionText:
      'A dishonest shopkeeper uses a weight of 900 grams instead of 1 kg. What is his gain percentage?',
    options: ['10%', '11.11%', '9%', '12.5%'],
    correctAnswer: 1,
    solution1:
      "The shopkeeper claims to sell 1000g but actually gives only 900g. His gain comes from the difference between what he claims and what he gives. Gain% = (True weight - False weight)/False weight × 100 = (1000 - 900)/900 × 100 = 100/900 × 100 = 11.11%. The key is that the gain is calculated on the false weight (what he actually gives), not the claimed weight.",
    solution2:
      "Gain% = (Difference/False weight) × 100 = (100/900) × 100 = 11.11%. Formula: (True - False)/False × 100. Answer: Option B.",
  }),

  q(2023, 'aptitude', A_TOPICS.pl, {
    questionText:
      'A trader sells an article at a profit of 20%. Had he bought it at 10% less and sold it for Rs. 12 more, he would have gained 40%. Find the original cost price.',
    options: ['Rs. 200', 'Rs. 300', 'Rs. 400', 'Rs. 500'],
    correctAnswer: 0,
    solution1:
      "Let CP = x. Original SP = 1.2x. New CP = 0.9x (10% less). New SP = 1.2x + 12 (Rs. 12 more). New profit% = 40%, so New SP = 1.4 × New CP = 1.4 × 0.9x = 1.26x. Setting up the equation: 1.2x + 12 = 1.26x, which gives 12 = 0.06x, so x = 200. Verification: CP=200, SP=240 (20% profit ✓), New CP=180, New SP=252, Profit=72, Profit%=72/180=40% ✓.",
    solution2:
      "Set up equation: 1.2x + 12 = 1.4(0.9x) → 1.2x + 12 = 1.26x → 12 = 0.06x → x = 200. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.pl, {
    questionText:
      "A and B invest in a business in the ratio 3:2. If after 4 months, A withdraws half his capital and B doubles his capital, and the total profit after a year is Rs. 48,000, find B's share.",
    options: ['Rs. 25,000', 'Rs. 30,000', 'Rs. 27,500', 'Rs. 22,000'],
    correctAnswer: 1,
    solution1:
      "Let A invest 3x and B invest 2x. For the first 4 months: A's capital-months = 3x × 4 = 12x; B's = 2x × 4 = 8x. After 4 months, A withdraws half: new capital = 1.5x for 8 months = 12x. B doubles: new capital = 4x for 8 months = 32x. Total: A = 12x + 12x = 24x; B = 8x + 32x = 40x. Ratio A:B = 24:40 = 3:5. B's share = (5/8) × 48,000 = Rs. 30,000.",
    solution2:
      "A's effective capital: 3x×4 + 1.5x×8 = 24x. B's effective: 2x×4 + 4x×8 = 40x. Ratio A:B = 3:5. B's share = (5/8) × 48,000 = Rs. 30,000. Answer: Option B.",
  }),

  // --- Time & Work (3Q) ---
  q(2023, 'aptitude', A_TOPICS.tw, {
    questionText:
      'Pipe A can fill a tank in 12 hours and Pipe B can fill it in 15 hours. However, a leak at the bottom can empty the full tank in 20 hours. If all three are opened simultaneously, in how many hours will the tank be filled?',
    options: ['10 hours', '8 hours', '12 hours', '9 hours'],
    correctAnswer: 0,
    solution1:
      "Pipe A fills 1/12 per hour, Pipe B fills 1/15 per hour, and the leak empties 1/20 per hour. Net fill rate = 1/12 + 1/15 - 1/20. LCM of 12, 15, 20 = 60. Net rate = 5/60 + 4/60 - 3/60 = 6/60 = 1/10 per hour. Therefore, the tank will be filled in 10 hours. The leak reduces the combined filling rate, so it takes longer than without the leak.",
    solution2:
      "Net rate = 1/12 + 1/15 - 1/20 = (5+4-3)/60 = 6/60 = 1/10. Time = 10 hours. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.tw, {
    questionText:
      'A can complete a work in 10 days and B can complete it in 15 days. They start working on alternate days with A starting first. In how many days will the work be completed?',
    options: ['12 days', '11 days', '10 days', '13 days'],
    correctAnswer: 0,
    solution1:
      "In 2 days (A+B working alternately), work done = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6. After 5 such pairs (10 days), work done = 5/6. Remaining work = 1/6. On day 11, A does 1/10, remaining = 1/6 - 1/10 = 1/15. On day 12, B does exactly 1/15. So work completes in 12 days.",
    solution2:
      "2-day work = 1/10 + 1/15 = 1/6. After 10 days (5 pairs) = 5/6 done. Day 11: A does 1/10, remaining 1/15. Day 12: B does 1/15 exactly. Total = 12 days. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.tw, {
    questionText:
      'A is 60% more efficient than B. If B can complete a work in 25 days, in how many days can A complete the same work alone?',
    options: ['15.625 days', '16 days', '15 days', '17 days'],
    correctAnswer: 0,
    solution1:
      "If A is 60% more efficient than B, then the ratio of their efficiencies is A:B = 160:100 = 8:5. Since time is inversely proportional to efficiency, the ratio of time taken is A:B = 5:8. B takes 25 days, so A takes (5/8) × 25 = 125/8 = 15.625 days. Alternatively, since A's efficiency is 1.6 times B's, A's time = 25/1.6 = 15.625 days.",
    solution2:
      "Efficiency ratio A:B = 160:100 = 8:5. Time ratio = 5:8 (inverse). A's time = (5/8)×25 = 15.625 days. Or: A's time = 25/1.6 = 15.625. Answer: Option A.",
  }),

  // --- Time, Speed & Distance (3Q) ---
  q(2023, 'aptitude', A_TOPICS.tsd, {
    questionText:
      'A train 150 m long running at 90 km/h crosses a man standing on the platform. How long does it take to cross him?',
    options: ['6 seconds', '5 seconds', '8 seconds', '7 seconds'],
    correctAnswer: 0,
    solution1:
      "When a train crosses a stationary person (a point object), the distance covered equals the length of the train. Distance = 150 m. Speed = 90 km/h = 90 × (5/18) m/s = 25 m/s. Time = Distance/Speed = 150/25 = 6 seconds. The key insight is that a person is treated as a point, so only the train's length matters, unlike a platform where both lengths are considered.",
    solution2:
      "Crossing a person = train length only. Speed = 90×5/18 = 25 m/s. Time = 150/25 = 6s. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.tsd, {
    questionText:
      'A person travels from point A to point B at 40 km/h and returns from B to A at 60 km/h. What is the average speed for the entire journey?',
    options: ['48 km/h', '50 km/h', '45 km/h', '52 km/h'],
    correctAnswer: 0,
    solution1:
      "Average speed for a round trip = 2×s1×s2/(s1+s2) = 2×40×60/(40+60) = 4800/100 = 48 km/h. Note: Average speed is NOT the arithmetic mean (50 km/h). This is because the person spends more time traveling at the slower speed. The harmonic mean formula applies specifically when equal distances are traveled at different speeds.",
    solution2:
      "Round trip average speed = 2×s1×s2/(s1+s2) = 2×40×60/100 = 48 km/h. Use harmonic mean, not arithmetic mean. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.tsd, {
    questionText:
      'A person walking up an escalator takes 30 seconds to reach the top. When the escalator is stationary, the person takes 90 seconds to climb it. How long would it take the escalator to carry the person to the top if the person stands still?',
    options: ['45 seconds', '50 seconds', '40 seconds', '60 seconds'],
    correctAnswer: 0,
    solution1:
      "Let the escalator's speed be E and the person's speed be P. Distance = D. When walking on a moving escalator: D = (P + E) × 30. When walking on a stationary escalator: D = P × 90. So P × 90 = (P + E) × 30, which gives 3P = P + E, so E = 2P. When standing on a moving escalator: D = E × t = 2P × t. Also D = P × 90. So 2P × t = 90P, therefore t = 45 seconds.",
    solution2:
      "D = (P+E)×30 = P×90. So P+E = 3P, giving E = 2P. Standing on moving escalator: t = D/E = (P×90)/(2P) = 45s. Answer: Option A.",
  }),

  // --- Number System (2Q) ---
  q(2023, 'aptitude', A_TOPICS.ns, {
    questionText: 'How many divisors does 360 have?',
    options: ['24', '28', '30', '36'],
    correctAnswer: 0,
    solution1:
      "Prime factorization of 360: 360 = 2³ × 3² × 5¹. Number of divisors = (3+1)(2+1)(1+1) = 4 × 3 × 2 = 24. The formula states that for a number expressed as p^a × q^b × r^c, the number of divisors is (a+1)(b+1)(c+1). Each divisor is formed by choosing a power of each prime from 0 to its maximum exponent.",
    solution2:
      "360 = 2³ × 3² × 5¹. Divisors = (3+1)(2+1)(1+1) = 4×3×2 = 24. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.ns, {
    questionText:
      'Find the greatest number that will divide 148, 274, and 463 leaving the same remainder in each case.',
    options: ['63', '57', '43', '67'],
    correctAnswer: 0,
    solution1:
      "If the same remainder r is left when dividing by the required number, then the differences between any two numbers must be divisible by it. Differences: 274-148=126, 463-274=189, 463-148=315. Find HCF of 126, 189, and 315. 126=2×3²×7, 189=3³×7, 315=3²×5×7. HCF=3²×7=63. The greatest number is 63.",
    solution2:
      "Find HCF of differences between the numbers. 126=2×63, 189=3×63, 315=5×63. HCF=63. Answer: Option A.",
  }),

  // --- Averages (2Q) ---
  q(2023, 'aptitude', A_TOPICS.avg, {
    questionText:
      "The average weight of 30 students in a class is 45 kg. If the teacher's weight of 63 kg is also included, what is the new average?",
    options: ['45.58 kg', '46 kg', '45.5 kg', '44.5 kg'],
    correctAnswer: 0,
    solution1:
      "Total weight of 30 students = 30 × 45 = 1350 kg. Adding teacher's weight: Total = 1350 + 63 = 1413 kg. Number of people now = 31. New average = 1413/31 = 45.58 kg (approximately). The average increases because the teacher's weight (63 kg) is above the original average (45 kg), pulling the average upward.",
    solution2:
      "New average = (n×avg + new value)/(n+1) = (30×45 + 63)/31 = 1413/31 ≈ 45.58 kg. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.avg, {
    questionText:
      'The average of 11 results is 50. If the average of the first 6 results is 49 and that of the last 6 results is 52, find the 6th result.',
    options: ['56', '54', '58', '52'],
    correctAnswer: 0,
    solution1:
      "Total of 11 results = 11 × 50 = 550. Total of first 6 = 6 × 49 = 294. Total of last 6 = 6 × 52 = 312. The 6th result is counted in both groups. Sum of first 6 + Sum of last 6 = 294 + 312 = 606. This equals total of 11 results + 6th result (since it's counted twice). So 550 + 6th result = 606. 6th result = 56.",
    solution2:
      "6th result = Sum(first 6) + Sum(last 6) - Sum(all 11) = 294+312-550 = 56. The 6th result is counted in both groups, so subtract once. Answer: Option A.",
  }),

  // --- Ratio & Proportion (2Q) ---
  q(2023, 'aptitude', A_TOPICS.rp, {
    questionText:
      "A, B, and C start a business. A invests Rs. 4000 for the whole year, B invests Rs. 6000 for 8 months, and C invests Rs. 8000 for 6 months. If the total profit is Rs. 9000, find A's share.",
    options: ['Rs. 3,000', 'Rs. 2,500', 'Rs. 3,600', 'Rs. 2,000'],
    correctAnswer: 0,
    solution1:
      "Calculate effective capital-months: A = 4000 × 12 = 48000; B = 6000 × 8 = 48000; C = 8000 × 6 = 48000. All three have equal effective contributions. Ratio A:B:C = 48000:48000:48000 = 1:1:1. Total parts = 3. A's share = (1/3) × 9000 = Rs. 3,000. Despite different investment amounts and durations, their effective contributions are equal.",
    solution2:
      "A: 4000×12=48000, B: 6000×8=48000, C: 8000×6=48000. Equal ratio 1:1:1. A's share = 9000/3 = Rs. 3,000. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.rp, {
    questionText:
      "A sum of money is to be divided among A, B, and C in the ratio 2:3:5. If B's share is Rs. 900, find the total sum.",
    options: ['Rs. 3,000', 'Rs. 2,700', 'Rs. 2,500', 'Rs. 3,600'],
    correctAnswer: 0,
    solution1:
      "The ratio is A:B:C = 2:3:5. B's share corresponds to 3 parts = Rs. 900. So 1 part = 900/3 = 300. Total parts = 2+3+5 = 10. Total sum = 10 × 300 = Rs. 3,000. A gets 2×300 = 600, B gets 3×300 = 900, C gets 5×300 = 1500, summing to 3000.",
    solution2:
      "B = 3 parts = 900 → 1 part = 300. Total = 10 parts × 300 = Rs. 3,000. Answer: Option A.",
  }),

  // --- Simple & Compound Interest (2Q) ---
  q(2023, 'aptitude', A_TOPICS.si, {
    questionText:
      'A sum of Rs. 10,000 is invested at 10% per annum compounded half-yearly. What is the amount after 1 year?',
    options: ['Rs. 11,025', 'Rs. 11,000', 'Rs. 10,500', 'Rs. 11,050'],
    correctAnswer: 0,
    solution1:
      "When interest is compounded half-yearly, the rate is halved and the time is doubled. Rate per half-year = 10%/2 = 5%. Number of half-years = 1×2 = 2. Amount = P(1 + R/100)^n = 10000(1 + 5/100)² = 10000 × 1.05² = 10000 × 1.1025 = Rs. 11,025. Half-yearly compounding yields more than annual compounding (which would give Rs. 11,000).",
    solution2:
      "Half-yearly: R=5%, n=2. Amount = 10000 × 1.05² = 10000 × 1.1025 = 11,025. Answer: Option A.",
  }),

  q(2023, 'aptitude', A_TOPICS.si, {
    questionText:
      'A certain sum becomes Rs. 14,000 in 2 years at 20% per annum simple interest. Find the sum.',
    options: ['Rs. 10,000', 'Rs. 10,285', 'Rs. 12,000', 'Rs. 9,000'],
    correctAnswer: 0,
    solution1:
      "Amount = Principal + SI. SI = PRT/100. So Amount = P + PRT/100 = P(1 + RT/100). Substituting: 14000 = P(1 + 20×2/100) = P(1 + 40/100) = P × 1.4. P = 14000/1.4 = 10,000. Verification: SI = 10000×20×2/100 = 4000. Amount = 10000+4000 = 14000. ✓",
    solution2:
      "P = Amount/(1+RT/100) = 14000/1.4 = 10,000. Or: SI = 40% of P, so Amount = 1.4P. P = 14000/1.4 = 10,000. Answer: Option A.",
  }),

  // --- Permutations & Combinations (1Q) ---
  q(2023, 'aptitude', A_TOPICS.pc, {
    questionText: 'In how many ways can 5 people be seated around a circular table?',
    options: ['120', '24', '60', '48'],
    correctAnswer: 1,
    solution1:
      "In circular arrangements, the number of ways to arrange n people is (n-1)! because one person can be fixed as a reference point to eliminate rotational equivalence. For 5 people: (5-1)! = 4! = 24. Unlike linear arrangements where it would be 5! = 120, circular arrangements have rotational symmetry, reducing the count by a factor of n.",
    solution2:
      "Circular permutation = (n-1)! = 4! = 24. Fix one person to eliminate rotations. Answer: Option B.",
  }),

  // --- Probability (1Q) ---
  q(2023, 'aptitude', A_TOPICS.prob, {
    questionText:
      'Two dice are thrown simultaneously. What is the probability that the sum of the numbers on the two dice is 8?',
    options: ['5/36', '1/6', '7/36', '1/9'],
    correctAnswer: 0,
    solution1:
      "Total outcomes when two dice are thrown = 6 × 6 = 36. Favorable outcomes for sum = 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 outcomes. Probability = 5/36. The pairs are: 2+6, 3+5, 4+4, 5+3, 6+2. Note that (3,5) and (5,3) are different outcomes since the dice are distinguishable, but (4,4) is only one outcome.",
    solution2:
      "Favorable for sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) = 5. Total = 36. P = 5/36. Answer: Option A.",
  }),

  // --- Progressions (1Q) ---
  q(2023, 'aptitude', A_TOPICS.prog, {
    questionText:
      'The 5th term of an AP is 22 and the 10th term is 37. Find the first term and common difference.',
    options: ['a=7, d=3', 'a=10, d=3', 'a=7, d=4', 'a=4, d=3'],
    correctAnswer: 1,
    solution1:
      "In an AP, the nth term = a + (n-1)d. 5th term: a + 4d = 22 ...(1). 10th term: a + 9d = 37 ...(2). Subtracting (1) from (2): 5d = 15 → d = 3. Substituting in (1): a + 4(3) = 22 → a + 12 = 22 → a = 10. Verification: 5th term = 10+12=22 ✓, 10th term = 10+27=37 ✓.",
    solution2:
      "Subtract: (a+9d)-(a+4d) = 37-22 → 5d = 15 → d=3. a+4(3)=22 → a=10. Answer: Option B.",
  }),

  // --- Mensuration (1Q) ---
  q(2023, 'aptitude', A_TOPICS.mens, {
    questionText:
      'A solid sphere of radius 7 cm is melted and recast into small spheres of radius 1.75 cm each. How many small spheres can be made?',
    options: ['64', '32', '16', '8'],
    correctAnswer: 0,
    solution1:
      "Volume of a sphere = (4/3)πr³. When melting and recasting, total volume remains the same. Number of small spheres = Volume of big sphere / Volume of small sphere = (4/3)π(7)³ / (4/3)π(1.75)³ = 7³/1.75³. Since 1.75 = 7/4, we get (7)³/(7/4)³ = 7³ × 4³/7³ = 4³ = 64. So 64 small spheres can be made.",
    solution2:
      "Ratio of radii = 7:1.75 = 4:1. Ratio of volumes = 4³:1³ = 64:1. So 64 small spheres. Answer: Option A.",
  }),

  // ==================== 2023 REASONING (20) ====================

  // --- Syllogisms (4Q) ---
  q(2023, 'reasoning', R_TOPICS.syl, {
    questionText:
      "Statements: All laptops are electronics. Some electronics are expensive. Conclusion I: Some laptops are expensive. Conclusion II: Some expensive things are electronics.",
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctAnswer: 1,
    solution1:
      "From 'All laptops are electronics' (All A are B) and 'Some electronics are expensive' (Some B are C), we cannot definitely conclude that Some laptops are expensive (Some A are C) because the 'some electronics' that are expensive may not include any laptops. So Conclusion I does not follow. However, 'Some electronics are expensive' implies 'Some expensive things are electronics' by conversion. So Conclusion II follows.",
    solution2:
      "All A→B + Some B→C does not give Some A→C (I doesn't follow). But Some B→C implies Some C→B by conversion (II follows). Answer: Only II follows.",
  }),

  q(2023, 'reasoning', R_TOPICS.syl, {
    questionText:
      "Statements: No pen is a book. Some books are papers. Conclusion I: Some papers are not pens. Conclusion II: No paper is a pen.",
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctAnswer: 0,
    solution1:
      "No pen is a book means no book is a pen. Some books are papers means there exist books that are papers. Since no book is a pen, those papers that are books cannot be pens. Therefore, some papers are not pens (I follows). However, we cannot conclude that no paper is a pen because there may be papers that are not books, and those papers could be pens. So Conclusion II does not follow.",
    solution2:
      "Some books are papers + No book is a pen → Those papers (that are books) are not pens. I follows. But other papers could be pens, so II doesn't follow. Answer: Only I.",
  }),

  q(2023, 'reasoning', R_TOPICS.syl, {
    questionText:
      "Statements: Only a few cats are dogs. All dogs are animals. Conclusion I: Some cats are not dogs. Conclusion II: Some cats are animals.",
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctAnswer: 2,
    solution1:
      "'Only a few cats are dogs' means some cats are dogs AND some cats are not dogs. So Conclusion I (Some cats are not dogs) directly follows from 'only a few.' From 'Some cats are dogs' and 'All dogs are animals,' by syllogism: Some cats are animals (Conclusion II follows). Since both conclusions follow independently, the answer is Both follow.",
    solution2:
      "'Only a few' = Some are + Some are not. I follows directly. Some cats→dogs + All dogs→animals = Some cats→animals. II follows. Answer: Both follow.",
  }),

  q(2023, 'reasoning', R_TOPICS.syl, {
    questionText:
      "Statements: Some doctors are teachers. All teachers are graduates. Conclusion I: Some graduates are doctors. Conclusion II: All doctors are graduates is a possibility.",
    options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
    correctAnswer: 2,
    solution1:
      "Some doctors are teachers + All teachers are graduates → Some doctors are graduates → Some graduates are doctors (I follows by conversion). For Conclusion II, since only 'some' doctors are teachers (and hence graduates), it's possible that all doctors could be graduates through another path — the statements don't exclude this possibility. So 'All doctors are graduates' is a possibility (II follows). Both conclusions follow.",
    solution2:
      "Some A→B + All B→C = Some A→C → Some C→A (I follows). 'All A are C' is not ruled out by the given statements = possibility (II follows). Answer: Both follow.",
  }),

  // --- Blood Relations (3Q) ---
  q(2023, 'reasoning', R_TOPICS.br, {
    questionText:
      "If 'A + B' means A is the father of B, 'A - B' means A is the wife of B, 'A × B' means A is the brother of B, and 'A ÷ B' means A is the daughter of B, then what does 'P ÷ Q + R - S' mean? How is P related to S?",
    options: [
      'P is the sister of S',
      'P is the daughter of S',
      'P is the niece of S',
      'P is the sister-in-law of S',
    ],
    correctAnswer: 3,
    solution1:
      "P ÷ Q means P is the daughter of Q. Q + R means Q is the father of R. So P and R are siblings (P is R's sister). R - S means R is the wife of S. So P is the sister of R, and S is R's husband. Therefore, P is the sister-in-law of S (wife's sister).",
    solution2:
      "P÷Q (P is Q's daughter) → Q+R (Q is R's father) → P and R are siblings. R-S (R is S's wife) → P is S's sister-in-law. Answer: Option D.",
  }),

  q(2023, 'reasoning', R_TOPICS.br, {
    questionText:
      "Pointing to a woman, Raj said, 'She is the only daughter of my father-in-law's wife.' How is the woman related to Raj?",
    options: ['Wife', 'Sister-in-law', 'Sister', 'Mother'],
    correctAnswer: 0,
    solution1:
      "Raj's father-in-law's wife is Raj's mother-in-law. The only daughter of Raj's mother-in-law would be Raj's wife (assuming his wife is the only daughter). Therefore, the woman Raj is pointing to is his wife. The phrase 'only daughter' confirms there's just one female child of the mother-in-law.",
    solution2:
      "Father-in-law's wife = mother-in-law. Only daughter of mother-in-law = Raj's wife. Answer: Option A.",
  }),

  q(2023, 'reasoning', R_TOPICS.br, {
    questionText:
      "A is the son of B. C is the father of D. B is the wife of C. E is the son of D. How is A related to E?",
    options: ['Brother', 'Uncle', 'Cousin', 'Father'],
    correctAnswer: 1,
    solution1:
      "B is the wife of C, and A is the son of B, so A is the son of B and C. C is the father of D, so D is also the child of C (and B). Therefore A and D are siblings. E is the son of D. Since A is D's brother, A is E's uncle (paternal uncle, specifically, as A is the brother of E's father/mother).",
    solution2:
      "A and D share the same parents (B and C). They are siblings. E is D's son. A is E's uncle (father's brother). Answer: Option B.",
  }),

  // --- Coding-Decoding (3Q) ---
  q(2023, 'reasoning', R_TOPICS.cd, {
    questionText:
      "In a certain code, 'CAT' is written as 24 (3+1+20) and 'DOG' is written as 26 (4+15+7). How is 'LION' written in that code?",
    options: ['47', '48', '50', '52'],
    correctAnswer: 2,
    solution1:
      "The code is the sum of the alphabetical positions of each letter. L=12, I=9, O=15, N=14. Sum = 12+9+15+14 = 50. This follows the same pattern as CAT (3+1+20=24) and DOG (4+15+7=26), where each letter's position number is added together to form the code.",
    solution2:
      "Sum of letter positions: L(12)+I(9)+O(15)+N(14) = 50. Answer: Option C.",
  }),

  q(2023, 'reasoning', R_TOPICS.cd, {
    questionText:
      "If 'SEND' is coded as '3254' and 'SEED' is coded as '3224', how is 'DENS' coded?",
    options: ['4325', '4235', '4523', '4253'],
    correctAnswer: 3,
    solution1:
      "Comparing SEND=3254 and SEED=3224: S appears first in both with code 3. E appears second with code 2. N appears only in SEND with code 5. D appears last in both with code 4. So the mapping is: S=3, E=2, N=5, D=4. For DENS: D=4, E=2, N=5, S=3. So DENS is coded as 4253.",
    solution2:
      "From SEND/SEED: S=3, E=2, N=5, D=4. DENS → D(4)E(2)N(5)S(3) = 4253. Answer: Option D.",
  }),

  q(2023, 'reasoning', R_TOPICS.cd, {
    questionText:
      "In a certain code, if 'APPLE' is written as 'ELPPA' and 'MANGO' is written as 'OGNAM', how is 'GRAPE' written?",
    options: ['EPARG', 'EPRAG', 'ERAPG', 'GEPRA'],
    correctAnswer: 0,
    solution1:
      "The code reverses the letters of the word. APPLE reversed is ELPPA and MANGO reversed is OGNAM. Therefore, GRAPE reversed is EPARG. This is a simple reversal cipher where the order of letters is completely reversed.",
    solution2:
      "Reverse the word: GRAPE → EPARG. Answer: Option A.",
  }),

  // --- Seating Arrangement (3Q) ---
  q(2023, 'reasoning', R_TOPICS.sa, {
    questionText:
      "Five people — P, Q, R, S, T — sit in a row facing North. S sits in the middle. R sits two places to the left of S. T sits to the immediate right of Q. Who sits at the extreme right end?",
    options: ['R', 'T', 'P', 'Q'],
    correctAnswer: 1,
    solution1:
      "S is in the middle (position 3 of 5). R is two places to the left of S, so R is at position 1. That leaves positions 2, 4, and 5 for P, Q, and T. T sits to the immediate right of Q, so Q and T must be adjacent: Q at position 4 and T at position 5 (Q cannot be at position 2 because T would need position 3, which is taken by S). P fills position 2. The arrangement from left to right is: R(1), P(2), S(3), Q(4), T(5). T sits at the extreme right end.",
    solution2:
      "Positions: R(1), P(2), S(3), Q(4), T(5). S in middle ✓, R two left of S ✓, T immediate right of Q ✓. Extreme right = T. Answer: Option B.",
  }),

  q(2023, 'reasoning', R_TOPICS.sa, {
    questionText:
      "Six people P, Q, R, S, T, U sit around a circular table facing the center. P sits second to the right of Q. R sits opposite P. S sits to the immediate left of R. T sits to the immediate right of P. Who sits to the immediate left of U?",
    options: ['Q', 'T', 'R', 'S'],
    correctAnswer: 0,
    solution1:
      "Arrange 6 people around a circular table (positions 1-6 clockwise). Place Q at position 1. P is 2nd to the right of Q → P at position 3. R is opposite P → with 6 seats, opposite means 3 apart → R at position 6. S is immediate left of R → when facing center, left = counterclockwise → S at position 5. T is immediate right of P → clockwise from P(3) → T at position 4. Remaining: U at position 2. The clockwise order is Q(1), U(2), P(3), T(4), S(5), R(6). U's immediate left (counterclockwise when facing center) = Q at position 1.",
    solution2:
      "Arrange clockwise: Q(1), U(2), P(3), T(4), S(5), R(6). U's immediate left (counterclockwise) = Q. Answer: Option A.",
  }),

  q(2023, 'reasoning', R_TOPICS.sa, {
    questionText:
      "In a class of 35 students, Ravi is 8th from the top and 28th from the bottom. How many students are between Ravi and Mohan who is 15th from the top?",
    options: ['6', '7', '8', '5'],
    correctAnswer: 0,
    solution1:
      "Total students = Position from top + Position from bottom - 1 = 8 + 28 - 1 = 35. ✓ Ravi is at position 8 from the top. Mohan is at position 15 from the top. Students between them = 15 - 8 - 1 = 6. The positions are 8 (Ravi) and 15 (Mohan), so positions 9, 10, 11, 12, 13, 14 are between them — that's 6 students.",
    solution2:
      "Ravi at 8th, Mohan at 15th from top. Between = 15-8-1 = 6. Answer: Option A.",
  }),

  // --- Direction Sense (2Q) ---
  q(2023, 'reasoning', R_TOPICS.ds, {
    questionText:
      "A person walks 10 m North, turns 45° clockwise, walks 10 m, then turns 90° anticlockwise and walks 10 m. What is the angle between his initial and final facing directions?",
    options: ['45°', '90°', '135°', '0°'],
    correctAnswer: 0,
    solution1:
      "The person starts facing North (0°). After turning 45° clockwise, he faces North-East (45° from North). After turning 90° anticlockwise from NE (45°), he faces 45° - 90° = -45° from North, which is equivalent to 315° or North-West (45° to the left of North). The angle between initial direction (North, 0°) and final direction (NW, 315°) is 45°.",
    solution2:
      "Start: North(0°). Turn 45° clockwise → NE(45°). Turn 90° anticlockwise → 45°-90° = -45° = NW(315°). Angle between North and NW = 45°. Answer: Option A.",
  }),

  q(2023, 'reasoning', R_TOPICS.ds, {
    questionText:
      "A man walks 30 m North, then 40 m West, then 30 m South. What is the shortest distance from his starting point to his current position?",
    options: ['40 m', '50 m', '30 m', '60 m'],
    correctAnswer: 0,
    solution1:
      "Starting at origin (0,0). Walk 30m North → (0, 30). Walk 40m West → (-40, 30). Walk 30m South → (-40, 0). The final position is (-40, 0). The shortest distance from origin = √((-40)² + 0²) = 40 m. The North and South walks cancel each other out (30m each), leaving only the Westward displacement of 40m.",
    solution2:
      "North and South cancel (30-30=0). Only 40m West remains. Shortest distance = 40m. Answer: Option A.",
  }),

  // --- Number Series (2Q) ---
  q(2023, 'reasoning', R_TOPICS.nser, {
    questionText: "Find the next number: 3, 6, 18, 72, 360, ?",
    options: ['1800', '2160', '1440', '720'],
    correctAnswer: 1,
    solution1:
      "Analyze the pattern: 3×2=6, 6×3=18, 18×4=72, 72×5=360. Each term is multiplied by an increasing integer (2, 3, 4, 5). The next multiplier is 6. So 360×6=2160. This is a product-based series where the multiplier increases by 1 each time.",
    solution2:
      "Multipliers: ×2, ×3, ×4, ×5, next ×6. 360×6 = 2160. Answer: Option B.",
  }),

  q(2023, 'reasoning', R_TOPICS.nser, {
    questionText: "Find the next number: 7, 11, 9, 13, 11, 15, ?",
    options: ['13', '17', '12', '14'],
    correctAnswer: 0,
    solution1:
      "This is an alternating series with two interleaved patterns. Odd-positioned terms (1st, 3rd, 5th, 7th): 7, 9, 11, ? → increasing by 2, so next is 13. Even-positioned terms (2nd, 4th, 6th): 11, 13, 15 → increasing by 2. The next term is at position 7 (odd), following the first pattern: 11+2=13. The overall pattern also works as: +4, -2, +4, -2, +4, -2.",
    solution2:
      "Alternating series: +4, -2, +4, -2, +4, -2. 15-2=13. Or two sub-series: 7,9,11,13 and 11,13,15. Answer: Option A.",
  }),

  // --- Letter Series (2Q) ---
  q(2023, 'reasoning', R_TOPICS.lser, {
    questionText: "Find the missing letters: AEI, BFJ, CGK, ?, EIM",
    options: ['DHL', 'DIM', 'DHN', 'DGL'],
    correctAnswer: 0,
    solution1:
      "First letters: A, B, C, ?, E → D (consecutive alphabet). Second letters: E, F, G, ?, I → H (consecutive alphabet). Third letters: I, J, K, ?, M → L (consecutive alphabet). So the answer is DHL. Each position in the triplet advances by one letter in the alphabet consistently across all three positions.",
    solution2:
      "Position 1: A→B→C→D→E. Position 2: E→F→G→H→I. Position 3: I→J→K→L→M. Answer: DHL (Option A).",
  }),

  q(2023, 'reasoning', R_TOPICS.lser, {
    questionText: "Find the missing term: BDF, CFI, DHL, ?",
    options: ['EJP', 'EJO', 'EKO', 'EIN'],
    correctAnswer: 1,
    solution1:
      "First letters: B, C, D, ? → E (+1 each time). Second letters: D, F, H, ? → J (+2 each time). Third letters: F, I, L, ? → O (+3 each time). The increments for each position are +1, +2, and +3 respectively. Verifying: B(2)→C(3)→D(4)→E(5), D(4)→F(6)→H(8)→J(10), F(6)→I(9)→L(12)→O(15). The answer is EJO.",
    solution2:
      "Position increments: +1, +2, +3. First: B→C→D→E. Second: D→F→H→J. Third: F→I→L→O. Answer: EJO (Option B).",
  }),

  // --- Data Sufficiency (2Q) ---
  q(2023, 'reasoning', R_TOPICS.datsuf, {
    questionText:
      "Is the number x greater than 50? Statement I: x² > 2500. Statement II: x³ > 125000.",
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both statements together are needed',
      'Neither statement is sufficient',
    ],
    correctAnswer: 1,
    solution1:
      "Statement I: x² > 2500 means |x| > 50, so x > 50 or x < -50. Since x could be -60, Statement I is not sufficient. Statement II: x³ > 125000. Since 50³ = 125000, we need x³ > 125000. For negative x, x³ is negative, which is less than 125000. So x must be positive. For positive x, since the cube function is strictly increasing, x³ > 125000 means x > 50. Statement II alone is sufficient.",
    solution2:
      "Statement I: x² > 2500 → x > 50 or x < -50 (not sufficient). Statement II: x³ > 125000 → x > 50 (cube root preserves sign for positive numbers). II alone is sufficient. Answer: Option B.",
  }),

  q(2023, 'reasoning', R_TOPICS.datsuf, {
    questionText:
      "In which direction is Rahul facing? Statement I: If Rahul turns 90° to his right, he faces West. Statement II: If Rahul turns 45° to his left, he faces South-West.",
    options: [
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Each statement alone is sufficient',
      'Neither statement is sufficient',
    ],
    correctAnswer: 2,
    solution1:
      "Statement I: After turning 90° right, Rahul faces West. Turning right from South leads to West (South → right = West). So Rahul faces South. Statement II: After turning 45° left, he faces South-West. If he faces South, turning 45° left (counterclockwise) gives South-West ✓. So Statement II also gives South as the answer. Each statement independently determines that Rahul faces South.",
    solution2:
      "Statement I: Right of South = West. So original = South. Statement II: 45° left of South = SW ✓. So original = South. Each alone is sufficient. Answer: Option C.",
  }),

  // --- Analogies (2Q) ---
  q(2023, 'reasoning', R_TOPICS.ana, {
    questionText: "Carpenter : Furniture :: Chef : ?",
    options: ['Kitchen', 'Recipe', 'Dish', 'Restaurant'],
    correctAnswer: 2,
    solution1:
      "The relationship is Worker : Product. A carpenter creates furniture as their output. Similarly, a chef creates a dish as their output. Kitchen is the workplace (not product), recipe is the method (not product), and restaurant is the establishment (not product). The analogy tests the understanding of who produces what.",
    solution2:
      "Worker:Product pattern. Carpenter produces Furniture. Chef produces Dish. Answer: Option C.",
  }),

  q(2023, 'reasoning', R_TOPICS.ana, {
    questionText: "Photosynthesis : Oxygen :: Combustion : ?",
    options: ['Fuel', 'Heat', 'Carbon Dioxide', 'Light'],
    correctAnswer: 2,
    solution1:
      "The relationship is Process : Byproduct/Output. Photosynthesis is a process that produces oxygen as a byproduct. Similarly, combustion is a process that produces carbon dioxide as a byproduct. While combustion also produces heat, the more precise analogy is with the chemical byproduct (CO₂), just as photosynthesis's key byproduct is O₂. Fuel is an input to combustion, not an output.",
    solution2:
      "Process:Output. Photosynthesis produces Oxygen. Combustion produces Carbon Dioxide. Answer: Option C.",
  }),

  // --- Odd One Out (1Q) ---
  q(2023, 'reasoning', R_TOPICS.odd, {
    questionText: "Find the odd one out: 17, 29, 43, 57, 79",
    options: ['17', '29', '43', '57'],
    correctAnswer: 3,
    solution1:
      "Check for primality: 17 is prime, 29 is prime, 43 is prime, 57 = 3 × 19 (NOT prime), 79 is prime. All numbers except 57 are prime numbers. 57 is a composite number (3 × 19), making it the odd one out. This is a common pattern in number-based odd-one-out questions where one number breaks the primality rule.",
    solution2:
      "17, 29, 43, 79 are all prime. 57 = 3×19 is composite. Odd one out: 57. Answer: Option D.",
  }),

  // --- Venn Diagrams (1Q) ---
  q(2023, 'reasoning', R_TOPICS.vd, {
    questionText:
      "In a class of 50 students, 30 play Cricket, 25 play Football, and 15 play both. How many students play neither Cricket nor Football?",
    options: ['10', '15', '5', '20'],
    correctAnswer: 0,
    solution1:
      "Using the inclusion-exclusion principle: Students playing at least one sport = Cricket + Football - Both = 30 + 25 - 15 = 40. Students playing neither = Total - At least one = 50 - 40 = 10. The key formula is n(A∪B) = n(A) + n(B) - n(A∩B). The 15 who play both are counted in both 30 and 25, so we subtract once to avoid double counting.",
    solution2:
      "Neither = Total - (Cricket + Football - Both) = 50 - (30+25-15) = 50-40 = 10. Answer: Option A.",
  }),
]
