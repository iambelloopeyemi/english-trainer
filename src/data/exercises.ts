import type { Exercise } from '../types';

export const WARMUP_POOL: Exercise[][] = [
  [
    { name: 'Lip Trills', desc: "Blow air through closed lips making a 'brrr' sound. 5 rounds × 5 seconds. Feel your lips vibrate evenly." },
    { name: 'Tongue Stretch', desc: 'Stick tongue out, stretch up/down/left/right. Hold 3s each direction × 3 rounds.' },
    { name: 'Jaw Loosener', desc: 'Open mouth wide, move jaw in slow circles — 5 clockwise, 5 counter-clockwise.' },
    { name: 'Humming Scale', desc: 'Hum up and down a scale (mmm-mmm-mmm) to warm up vocal cords. 2 rounds.' },
  ],
  [
    { name: 'Cheek Puffs', desc: 'Fill cheeks with air, hold 3s, release. Alternate puffing left cheek → right cheek → both. 5 rounds.' },
    { name: 'Tongue Rolls', desc: 'Roll tongue tip along the roof of your mouth front-to-back. 10 slow passes each direction.' },
    { name: 'Yawn-Sigh', desc: "Open mouth wide in an exaggerated yawn, then release a slow 'haaah' sigh. Repeat 5×. Relaxes the throat." },
    { name: 'Neck Rolls', desc: 'Drop chin to chest, roll head slowly right → back → left → front. 3 rounds each direction. Never force.' },
  ],
  [
    { name: 'Raspberry Buzzes', desc: 'Press lips together and buzz air (raspberry). Vary pitch: high → low → high. 5 rounds × 4 seconds.' },
    { name: 'Wide-Narrow Lips', desc: "Stretch lips wide (like saying 'eee'), then pucker small (like saying 'ooo'). Alternate 10×, hold each 2s." },
    { name: 'Silent Vowels', desc: 'Mouth A-E-I-O-U silently but with exaggerated jaw and lip movement. 3 rounds slowly. Great for articulation prep.' },
    { name: 'Breath Control', desc: 'Inhale for 4 counts, hold 4, exhale slowly for 8. Repeat 4×. Supports sustained speech.' },
  ],
  [
    { name: 'Tongue Push-Ups', desc: 'Push tongue firmly against the roof of your mouth, hold 3s, release. 10 reps. Strengthens tongue root.' },
    { name: 'Lip Massage', desc: 'Gently tap upper and lower lips with your fingertips for 20 seconds. Increases blood flow and sensitivity.' },
    { name: 'Straw Phonation', desc: 'Hum into a straw (or just purse lips like holding one). Feel the vibration in your face. 3 rounds × 10s.' },
    { name: 'Diaphragm Breath', desc: "Place hand on belly. Breathe so belly rises (not chest). Say 'ha-ha-ha' from the belly, not the throat. 10 reps." },
  ],
  [
    { name: 'Vowel Glides', desc: 'Glide slowly through A → E → I → O → U as one continuous sound. Feel your mouth shape changing. 5 rounds.' },
    { name: 'Lip Slaps', desc: "Lightly slap upper and lower lip together rapidly for 10 seconds. Like a very fast 'p-p-p-p'. Wakes them up." },
    { name: 'Growl to Falsetto', desc: 'Start with a low growl, glide up to your highest note, back down. 3 rounds. Covers your full vocal range.' },
    { name: 'Shake It Out', desc: 'Shake your hands loosely, roll your shoulders, let your jaw hang open and shake your head gently. 15 seconds total.' },
  ],
];

export const PRONUNCIATION_POOL: Exercise[][] = [
  [
    { name: 'Short vs Long Vowels — A', desc: '/æ/ (short): cat · hat · map · ran · glad\n/eɪ/ (long): cane · hate · mape · rain · blade\nSay each list 3×, then pair: cat→cane, hat→hate, map→cape' },
    { name: 'Short vs Long Vowels — I', desc: '/ɪ/ (short): bit · hit · ship · grin · fill\n/aɪ/ (long): bite · height · shine · grind · file\nMinimal pairs: bit→bite, hit→height, ship→shine' },
    { name: 'Short vs Long Vowels — O', desc: '/ɒ/ (short): hot · cot · mop · shop · lock\n/oʊ/ (long): hope · coat · mope · show · low\nAlternate: hot→hope, cot→coat, mop→mope' },
    { name: 'Vowel in Sentences', desc: "Say each sentence clearly:\n• 'He bit the bait.' (ɪ vs eɪ)\n• 'The ship shipped out.' (ɪ twice)\n• 'I hope the shop is hot.' (oʊ vs ɒ)" },
  ],
  [
    { name: 'V vs B Minimal Pairs', desc: 'vest / best · vat / bat · vine / bine · van / ban · veil / bail\nFor V: top teeth touch lower lip. For B: both lips close.\nSay each pair twice: slow → natural speed.' },
    { name: 'W vs V', desc: 'wine / vine · west / vest · wail / vail · wet / vet\nFor W: round lips, no teeth. For V: top teeth on lower lip.\nTrap: many speakers swap these — listen carefully to yourself.' },
    { name: 'TH Voiced (ð)', desc: "Words: the · this · that · those · there · them · though · breathe\nSentences: 'This is the one.' · 'Those are theirs.' · 'Breathe with them.'\nTongue tip touches back of upper teeth — let it vibrate." },
    { name: 'TH Unvoiced (θ)', desc: "Words: think · three · through · throw · thank · thin · math · breath\nSentences: 'I think three thoughts.' · 'Thank you for the truth.'\nSame position as ð but NO vibration — just air." },
  ],
  [
    { name: 'Word Stress Patterns', desc: 'Stress the CAPITALIZED syllable:\n• PHO-to-graph · pho-TOG-ra-phy · pho-to-GRAPH-ic\n• RE-cord (noun) · re-CORD (verb)\n• PRE-sent (noun) · pre-SENT (verb)\nThe stress shifts the meaning!' },
    { name: 'Sentence Stress', desc: "Stress the underlined word each time — notice the meaning shifts:\n'I didn't say she stole it.' (not me)\n'I didn't SAY she stole it.' (implied it)\n'I didn't say SHE stole it.' (someone else)\n'I didn't say she STOLE it.' (maybe borrowed)" },
    { name: 'Schwa /ə/ Reduction', desc: 'The most common English sound. Unstressed syllables become /ə/:\nabout · banana · support · cancel · lesson · station · today\nStress: a·BOUT, ba·NA·na, sup·PORT, can·CEL\nLet the unstressed parts go soft and quick.' },
    { name: 'Rhythm Clapping', desc: 'Clap on each stressed syllable:\n• EL-e-phant (clap-soft-soft)\n• to-MA-to (soft-clap-soft)\n• un-be-LIEV-a-ble (soft-soft-clap-soft-soft)\nSpeak while clapping 3× each word.' },
  ],
  [
    { name: 'The /ʊ/ vs /uː/ Sound', desc: '/ʊ/ (short, lax): book · cook · look · pull · full · could · wood\n/uː/ (long, tense): food · cool · fool · pool · rule · move · tune\nMinimal pairs: look→Luke, full→fool, pull→pool\nFor /ʊ/: lips less rounded, tongue lower.' },
    { name: 'The /ɜː/ Sound', desc: "bird · word · hurt · turn · burn · learn · girl · world · nurse\nThis sound has NO equivalent in many languages.\nLips slightly rounded, tongue mid-high. Don't add an R sound.\nSentence: 'The nurse heard a bird in the world.'" },
    { name: 'The /æ/ Trap Sound', desc: "Many speakers raise this sound too high (sounds like 'eh').\ncat · bad · mad · had · man · can · black · bag · flag\nFor true /æ/: mouth opens wide, jaw drops, tongue flat.\nExaggerate it: 'caaat' · 'baaad' · 'maaad'" },
    { name: 'Diphthongs', desc: 'A diphthong is two vowel sounds gliding together:\n/aɪ/ — my, fly, time, night, right\n/aʊ/ — now, out, loud, town, found\n/ɔɪ/ — boy, coin, noise, void, joy\nExaggerate the glide. Say each word stretching both vowel movements.' },
  ],
  [
    { name: "Don't Drop Final Consonants", desc: "English words end with sounds — don't swallow them!\nbig/bid/bit/bike · log/lot/lock · cab/cap · bed/bet/bell\nHold or release each final sound clearly.\nTest: 'I need a lift.' vs 'I need a live.' (t vs v matters!)" },
    { name: 'Linking — Consonant to Vowel', desc: "When a word ends in a consonant and the next starts with a vowel, link them:\n'pick it up' → 'pi-ki-tup'\n'turn it on' → 'tur-ni-ton'\n'shut it' → 'shu-tit'\nPractice slowly, then at natural speed." },
    { name: 'Linking — Same Consonants', desc: "Two identical sounds at a boundary: hold the first, release once:\n'black cat' → 'blak·at' (one K)\n'hot tea' → 'hot·ee'\n'big game' → 'big·ame'\nDon't say the consonant twice, just lengthen it slightly." },
    { name: 'Intrusive R', desc: "In many English accents, an /r/ appears between vowels:\n'law and order' → 'lawr and order'\n'idea of it' → 'idear of it'\n'vanilla ice cream' → 'vanillar ice cream'\nThis is natural in British English — practice to recognize it." },
  ],
  [
    { name: 'Rising vs Falling Intonation', desc: "Falling (↘) = statements & WH-questions:\n'I'm going home.' · 'Where are you going?'\nRising (↗) = yes/no questions & unfinished thoughts:\n'Are you coming?' · 'I was thinking...'\nPractice: say 'Really?' three ways — surprised, skeptical, interested." },
    { name: 'Question Tags', desc: "Say each with the correct intonation:\n'It's cold today, isn't it?' (falling = you're sure)\n'You've met her, haven't you?' (rising = you're checking)\n'He won't be late, will he?' (rising = worried)\nTone carries the meaning here." },
    { name: 'Contrastive Stress', desc: "Change which word you stress to shift the meaning:\n'I LOVE coffee.' (not just like)\n'I love COFFEE.' (not tea)\n'I love coffee.' (I do, whatever others say)\nPick a simple sentence and say it 5 ways with different stress." },
    { name: 'Pitch Range Practice', desc: "Monotone speech sounds robotic. Expand your range:\n• Say 'Really? No way! That's amazing!' with full emotion.\n• Read: 'The sun rose slowly, bathing the city in gold.'\nRecord yourself — compare a flat reading vs. an expressive one." },
  ],
  [
    { name: 'The American /r/', desc: 'The American R is retroflex — tongue curls back slightly.\nred · run · rain · right · write · road · river · around\nNever tap or trill the R. Curl tongue, don\'t touch the palate.\nSentence: \'The river runs right around the road.\'' },
    { name: '/l/ — Light vs Dark', desc: 'Light L (before vowel): light · love · lip · lake\nDark L (after vowel or end): full · ball · feel · world · help\nFor dark L: tongue tip rises but the back of tongue humps up.\nMinimal pairs: light/night · lake/ache · feel/fee' },
    { name: 'R vs L Minimal Pairs', desc: 'These confuse many learners:\nright/light · road/load · rock/lock · red/led · rain/lane · grass/glass\nSay each pair: R first (tongue curls back), L second (tongue tip touches gum ridge).' },
    { name: '/r/ in Clusters', desc: "R in consonant clusters:\npr–: pray · price · print · press · proud\nbr–: break · bright · bread · brown · brim\ngr–: great · green · grow · grab · grade\ntr–: train · trick · trust · true · travel\nDon't insert a vowel before the R!" },
  ],
  [
    { name: 'S vs Z', desc: "S is voiceless, Z is voiced (put hand on throat — feel the buzz):\nsip/zip · sue/zoo · bus/buzz · lace/laze · price/prize\nSentence: 'Zoos use these sizes of cages.'\nCommon mistake: saying 'S' at the end of voiced words (dogs, lives, runs)." },
    { name: 'SH vs CH', desc: 'SH /ʃ/: ship · shop · shine · cash · rush · nation\nCH /tʃ/: chip · chop · chin · catch · much · future\nSH is smooth air. CH starts with a stop (like T) then releases.\nMinimal pairs: ship→chip, shin→chin, wash→watch, cash→catch' },
    { name: 'ZH Sound /ʒ/', desc: "Rare but important: the sound in 'measure' and 'vision'.\nWords: measure · pleasure · treasure · vision · television · beige · garage\nIt's like SH but voiced (feel throat vibrate).\nSentence: 'The beige garage is a pleasure to measure.'" },
    { name: 'S Clusters', desc: "Don't add a vowel before S-clusters (a common error):\nsp–: speak · special · spell · sport · spring (NOT 'eespeak')\nst–: stop · start · still · stone · steam\nsc/sk–: school · skill · sky · scan · score\nRecord yourself and listen for any inserted vowels." },
  ],
];

export const ARTICULATION_POOL: Exercise[][] = [
  [
    { name: 'S & SH Twisters', desc: '• She sells seashells by the seashore.\n• Sally\'s selfish, sly, and silly.\nSay 3×: slow · medium · fast. Clarity before speed!' },
    { name: 'R & L Twisters', desc: '• Red lorry, yellow lorry, red lorry, yellow lorry.\n• Round the rugged rock the ragged rascal ran.\nFocus on distinguishing every R from every L.' },
    { name: 'P & B Twisters', desc: '• Peter Piper picked a peck of pickled peppers.\n• Betty Botter bought some butter, but the butter was bitter.\nFeel lips close fully for both P and B.' },
    { name: 'Connected Speech', desc: "Say these naturally as native speakers do:\n• 'I want to' → 'I wanna'\n• 'Going to' → 'gonna'\n• 'Did you eat?' → 'Didja eat?'\n• 'What are you doing?' → 'Whaddya doin?'\nPractice formal version first, then the natural version." },
  ],
  [
    { name: 'TH Twisters', desc: '• The thirty-three thieves thought they thrilled the throne.\n• Whether the weather be fine, or whether the weather be not.\nMix voiced (ð) and unvoiced (θ) TH — tongue tip to teeth!' },
    { name: 'W & V Twisters', desc: '• Whether the wether was wet, the weather was warm.\n• Vincent vowed vengeance very vehemently.\nW = rounded lips, no teeth. V = teeth on lower lip.' },
    { name: 'K & G Twisters', desc: '• How can a clam cram in a clean cream can?\n• Good blood, bad blood, good blood, bad blood. (×5)\nFeel the back of tongue rise to touch the soft palate.' },
    { name: 'Intonation Sentences', desc: "Say each sentence with full expressive intonation:\n• 'I can't believe you actually did that!'\n• 'Well, that's certainly one way to look at it.'\n• 'Are you absolutely sure about this?'\nRecord and play back — does it sound natural?" },
  ],
  [
    { name: 'F & V Twisters', desc: '• Five fresh fish fly freely.\n• Vincent van Gogh loved vivid, vibrant vistas.\nF = unvoiced (no vibration). V = voiced (feel throat buzz).' },
    { name: 'N & M Twisters', desc: '• Many merry men made merry music.\n• Nine nimble nuns nattered nonstop nightly.\nBoth are nasal sounds — feel air flow through your nose.' },
    { name: 'Consonant Cluster Drill', desc: 'Say each without inserting extra vowels:\n• Strengths (7 consonants in a row!)\n• Sixths · Twelfths · Texts · Asks · Wasps\nSlow → medium → fast. These are genuinely hard — be patient.' },
    { name: 'Thought Groups', desc: "English is spoken in phrases, not word by word.\nRead this with natural pausing:\n'When I got home / I realized / I'd left my keys / at the office.'\nPause at slashes, link words within each group." },
  ],
  [
    { name: 'D & T Twisters', desc: '• A Tudor who tooted a flute tried to tutor two tooters to toot.\n• Did Doug dig David\'s garden or did David dig Doug\'s garden?\nT = unvoiced stop. D = voiced stop. Tongue same position, voicing differs.' },
    { name: 'Mixed Voiced/Unvoiced', desc: '• The big black bug bled blue-black blood.\n• Six sleek swans swam swiftly southward.\nFocus on voicing transitions — your throat turns on and off rapidly.' },
    { name: 'Rhythm & Stress Sentences', desc: "Clap the stressed syllables as you speak:\n• 'EL-e-phants LIKE to SWIM in RIV-ers.'\n• 'She TOLD him NOT to WAIT for HER.'\n• 'The BEST thing a-BOUT sum-MER is the LIGHT.'" },
    { name: 'Spontaneous Articulation', desc: 'Pick ONE of these and say 3–4 sentences about it, focusing on clear articulation:\n• Your favorite food and why you love it\n• How to get to the nearest landmark from where you are\n• What you did before opening this app today' },
  ],
  [
    { name: 'Vowel Articulation Drill', desc: 'Say each row of words with careful, exaggerated mouth shapes:\nRow 1 /æ/: cat · bad · man · trap · slack\nRow 2 /ɛ/: bed · ten · said · yes · smell\nRow 3 /ɪ/: bit · him · thick · grip · fill\nRow 4 /ʌ/: cut · fun · much · luck · blood\nFeel the jaw position change with each row.' },
    { name: 'Minimal Triplets', desc: 'Three words, one vowel change:\nbit → bat → but\nhit → hat → hut\nlip → lap → luck\npin → pan → pun\nCan listeners hear the difference? Record and check.' },
    { name: 'Fluency Bridge', desc: "Read this passage aloud at a steady pace:\n'Every morning, I make a choice. I choose to practice. Some days the words come easily — other days I search for them. That's fine. The practice itself is the point.'\nFocus: no rushing, breathe at punctuation, stress key words." },
    { name: 'The Imitation Game', desc: "Think of a movie or TV character whose English accent you like.\nSpend 60 seconds imitating how they speak — their rhythm, pitch, and consonant crispness.\nThis is one of the best articulation tools there is." },
  ],
];

export const FLUENCY_POOL: Exercise[][] = [
  [
    { name: '2-Minute Free Talk', desc: 'Set a timer for 2 minutes. Speak aloud without stopping on ONE topic:\n• Describe your morning routine in detail.\n• Explain your job or studies to someone new.\n• Talk about a place you\'d love to visit and why.' },
    { name: 'Read Aloud (1 min)', desc: 'Open any article or book. Read one paragraph aloud — slowly and clearly. Pause at commas. Drop pitch at periods. Stress key words.' },
  ],
  [
    { name: 'Opinion Challenge', desc: "Pick one side and argue it aloud for 90 seconds — even if you disagree:\n• 'People should live in cities, not suburbs.'\n• 'Mornings are better than nights.'\n• 'Reading is more important than exercise.'\nUse phrases: 'In my view...', 'One reason is...', 'For example...'" },
    { name: 'Describe a Picture (1 min)', desc: 'Look up from the screen right now. Describe everything you see in front of you for 60 seconds in English. Colors, shapes, objects, textures. Keep talking even if you must slow down.' },
  ],
  [
    { name: 'Story Retelling', desc: "Retell the plot of a movie or book you know well — in 2 minutes.\nStart: 'So this story is about...'\nInclude: who, where, what happens, how it ends.\nChallenge: don't say 'um' or 'uh' — replace with silence or 'well...' / 'so...'" },
    { name: 'Vocabulary in Context', desc: 'Use each word in a spontaneous spoken sentence:\n• consequence · despite · whereas · simultaneously · relevant\nSpeak each sentence aloud — don\'t write first. It\'s okay to stumble.' },
  ],
  [
    { name: 'Explain It Simply', desc: "Choose one and explain it in plain English for 90 seconds, as if to a 10-year-old:\n• How Wi-Fi works\n• What inflation means\n• Why people dream\nSimple vocabulary, short sentences, lots of examples." },
    { name: 'Shadowing (1 min)', desc: "Find a 60-second clip of a native speaker (podcast, YouTube, film).\nPlay it and speak along — matching their rhythm, stress, and speed.\nDon't worry about every word — chase the melody of their speech." },
  ],
  [
    { name: 'Interview Yourself', desc: "Answer these questions aloud as if in a job interview (45s each):\n• 'Tell me about yourself.'\n• 'What's your greatest strength?'\n• 'Where do you see yourself in 5 years?'\nFull sentences. Professional tone. Posture upright." },
    { name: 'Compare & Contrast', desc: "Pick any two things and compare them aloud for 90 seconds:\n• Coffee vs. tea · City vs. countryside · Books vs. films\nUse: 'On one hand... on the other hand...' / 'Both share...' / 'However...'" },
  ],
  [
    { name: 'The News Anchor', desc: "Imagine you're reporting a story on the news. Make up a simple headline (e.g. 'Scientists discover new species of fish'). Report on it for 90 seconds — formal tone, clear diction, confident delivery." },
    { name: "Phrase of the Day — Used 3 Ways", desc: "Use this phrase naturally in 3 different spoken sentences:\n💬 'As far as I can tell...'\nEx: 'As far as I can tell, the meeting was a success.'\nNow make your own 3 sentences — different topics each time." },
  ],
  [
    { name: "Devil's Advocate", desc: "Think of something you strongly believe. Now argue AGAINST it aloud for 90 seconds. This forces you to search for vocabulary and sentence structures you don't usually use." },
    { name: 'Read & React (1 min)', desc: 'Read one paragraph from any article aloud — then spend 30 seconds giving your spoken opinion on it. No writing. Just read, then react in English.' },
  ],
];

export const WRITING_POOL: Exercise[][] = [
  [
    { name: 'Free Writing (3 min)', desc: 'Timer on. Write about anything — your day, a memory, a worry, a wish. Rule: the pen/cursor never stops. No editing, no deleting. Just flow.' },
    { name: 'One Perfect Sentence', desc: 'Write one sentence about something you observed today. Then rewrite it 3× — each version using different vocabulary or structure. Pick your favorite. Read all 4 aloud.' },
  ],
  [
    { name: 'Imitate a Style', desc: "Find one sentence you love from a book, article, or quote.\nCopy its STRUCTURE but write about a completely different topic.\nExample original: 'It was the best of times, it was the worst of times.'\nYour version: 'It was the quietest of mornings, it was the loudest of minds.'" },
    { name: 'Five Senses Paragraph', desc: "Pick a place (your kitchen, a park, a café). Write 5 sentences — one for each sense:\n• Sight · Sound · Smell · Taste · Touch\nNo sentence can start with 'I'." },
  ],
  [
    { name: 'Rewrite to Simplify', desc: "Take this complex sentence and rewrite it 3× — each version clearer and simpler than the last:\n'Despite the considerable degree of ambiguity surrounding the circumstances of the incident, the authorities were nonetheless able to ascertain the primary causal factors responsible for the outcome.'" },
    { name: 'Vocabulary Upgrade', desc: "Write 3 simple sentences about your day. Then rewrite each using more precise or varied vocabulary.\nEx: 'I ate breakfast.' → 'I grabbed a hasty bowl of oats before rushing out.'\nNo dictionaries — try from memory first." },
  ],
  [
    { name: 'Mini Argument (3 min)', desc: 'Write a 3-sentence argument on any topic:\n1. Your claim.\n2. One reason why.\n3. A real-world example.\nThen write a 1-sentence counter-argument to your own point.' },
    { name: 'Opening Lines', desc: "Write 3 different opening lines for the same story:\n'A woman finds a locked box under her floorboard.'\nTry: mysterious · humorous · dramatic\nFirst lines are everything — make each one pull the reader in." },
  ],
  [
    { name: 'Letter to Your Past Self', desc: "Write 5 sentences as a letter to yourself 5 years ago. What do you want them to know? What mistake could they avoid? Write it in proper letter format — 'Dear [name]...'" },
    { name: 'Transition Practice', desc: 'Write 4 sentences on any topic. The rule: each sentence MUST start with a different transition word:\n• However · Therefore · Meanwhile · As a result\nTransitions make writing flow — practice them consciously.' },
  ],
  [
    { name: 'Describe Without Naming', desc: "Describe an everyday object (a chair, a spoon, a phone) in 5 sentences — without ever saying its name. Use shape, function, material, size, sensation. Could a reader guess it?" },
    { name: 'Dialogue Writing', desc: 'Write a 6-line dialogue between two people in an awkward situation (e.g., two strangers stuck in an elevator). Each line max 15 words. Focus on natural, spoken rhythm — read it aloud when done.' },
  ],
  [
    { name: 'News Headline → Story', desc: 'Write a made-up news headline (any topic). Then write the opening 2 sentences of that news article — factual tone, clear who/what/where/when.' },
    { name: "Show, Don't Tell", desc: "Rewrite these 'telling' sentences as 'showing' sentences:\n• 'She was nervous.' → describe physical signs\n• 'He was very angry.' → describe his behavior\n• 'The room was messy.' → describe specific details\nShow = vivid, specific. Tell = vague, summary." },
  ],
];
