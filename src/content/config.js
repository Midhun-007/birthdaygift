/**
 * ============================================================================
 * CENTRAL CONTENT CONFIGURATION (src/content/config.js)
 * ============================================================================
 * Replace ALL dummy values in this file with your real content before gifting!
 * Everything in the app reads from this single file.
 */

export const SITE_CONFIG = {
  // Replace with her name / pet name
  recipientName: 'Dr. Scoobe',

  // Secret phrase for the Gate screen (checked case-insensitively)
  secretPhrase: 'baby',

  // Wrong phrase caption on Gate screen
  gateWrongCaption: 'Hmm, not that one.',

  // 3-line cinematic intro shown after unlocking the Gate
  gateIntroLines: [
    '17 days of little heartbeats across the miles...',
    'Every shift, every late-night call, every quiet wish...',
    'Leading to December 29 — your day, Dr. Scoobe.',
  ],

  // Target calendar dates (month is 1-indexed: 12 = December)
  dates: {
    year: 2026, // Change if gifting in a different year
    month: 12,
    startDay: 12, // Dec 12 = Puzzle #1
    endDay: 28,   // Dec 28 = Puzzle #17
    birthdayDay: 29, // Dec 29 = Birthday Unlock
  },

  // Code #18 earned from the Scratch Card mini-game on Dec 29
  scratchCardCode: '2911',

  // TODO: Later: replace the hard-coded chest code with real encryption of the gift payload.
  chestCode: 'SCOOBE143',
};

/**
 * 17 DAILY QUESTIONS (Dec 12 to Dec 28)
 * - type: 'mcq' | 'ecg'
 * - code: 4-digit dummy code saved to Codebook on correct answer
 * - Replace personal trivia (Days 4, 9, 13) and codes with your real ones!
 */
export const DAILY_QUESTIONS = [
  {
    id: 1,
    day: 12,
    dateLabel: 'Dec 12',
    type: 'ecg',
    question: 'Which rhythm matches her pulse when you are with me?',
    hint: 'Look for fast, regular narrow complexes preceded by upright P waves.',
    options: [
      {
        id: 'opt-1',
        label: 'Strip A',
        rhythmType: 'sinus_bradycardia',
        rate: 45,
        irregularity: 0,
        hasPWave: true,
      },
      {
        id: 'opt-2',
        label: 'Strip B',
        rhythmType: 'normal_sinus',
        rate: 70,
        irregularity: 0,
        hasPWave: true,
      },
      {
        id: 'opt-3',
        label: 'Strip C',
        rhythmType: 'sinus_tachycardia',
        rate: 110,
        irregularity: 0,
        hasPWave: true,
      },
      {
        id: 'opt-4',
        label: 'Strip D',
        rhythmType: 'atrial_fibrillation',
        rate: 95,
        irregularity: 0.45,
        hasPWave: false,
      },
    ],
    correctIndex: 2,
    explanation: 'Heart rate above 100 bpm with normal P waves — sinus tachycardia!',
    code: '2911',
  },
  {
    id: 2,
    day: 13,
    dateLabel: 'Dec 13',
    type: 'mcq',
    question: 'When did we first meet?',
    hint: 'A date that will always be special to us ❤️',
    options: ['November 8', 'November 9', 'November 10', 'November 11'],
    correctIndex: 0,
    explanation: 'November 8 ❤️ The day our story began.',
    code: '2026',
  },
  {
    id: 3,
    day: 14,
    dateLabel: 'Dec 14',
    type: 'mcq',
    question: 'What is the one thing I like most about you?',
    hint: 'Do I really have to choose just one? 🥹',
    options: [
      'Your character',
      'The fact that you are pretty',
      'How smart you are',
      'All of the above',
    ],
    correctIndex: 3,
    explanation: 'All of the above! Your heart, your beauty, and your brains. How am I supposed to choose? ❤️',
    code: '2912',
  },
  {
    id: 4,
    day: 15,
    dateLabel: 'Dec 15',
    type: 'mcq',
    question: 'What will you do if you see me in Trichy?',
    hint: 'No awkward hellos. Just pure excitement!',
    options: [
      'Wave at you from a distance',
      'Act cool and pretend nothing happened',
      'Run towards me and hug me',
      'Wait for me to come to you',
    ],
    correctIndex: 2,
    explanation: 'Run towards me and hug me! No wasting even a second. 🫂❤️',
    code: '2006',
  },
  {
    id: 5,
    day: 16,
    dateLabel: 'Dec 16',
    type: 'mcq',
    question: 'Who proposed first?',
    hint: 'Someone had to make the first move 👀',
    options: [
      'You',
      'Me',
      'We proposed at the same time',
      'Neither of us remembers',
    ],
    correctIndex: 1,
    explanation: 'ME! And look where that one decision brought us. ❤️',
    code: '0143',
  },
  {
    id: 6,
    day: 17,
    dateLabel: 'Dec 17',
    type: 'mcq',
    question: 'Which hormone rises after a long, stressful day?',
    hint: 'Released from the adrenal cortex during prolonged stress.',
    options: ['Cortisol', 'Oxytocin', 'Insulin', 'Glucagon'],
    correctIndex: 0,
    explanation: 'Cortisol spikes on tough shifts — which is why you deserve extra pampering.',
    code: '1036',
  },
  {
    id: 7,
    day: 18,
    dateLabel: 'Dec 18',
    type: 'mcq',
    question: "Which neurotransmitter is the star of the brain's reward pathway?",
    hint: 'Mesolimbic pathway — every notification from you spikes it.',
    options: ['Dopamine', 'GABA', 'Acetylcholine', 'Serotonin'],
    correctIndex: 0,
    explanation: 'Dopamine drives reward, motivation, and smiling at your texts.',
    code: '4679',
  },
  {
    id: 8,
    day: 19,
    dateLabel: 'Dec 19',
    type: 'mcq',
    question: 'Which heart chamber is the strongest, like my support for you?',
    hint: 'It pumps oxygenated blood to the entire body.',
    options: [
      'Right atrium',
      'Left atrium',
      'Right ventricle',
      'Left ventricle',
    ],
    correctIndex: 3,
    explanation: 'The left ventricle has the thickest myocardium to power everything.',
    code: '7799',
  },
  {
    id: 9,
    day: 20,
    dateLabel: 'Dec 20',
    type: 'mcq',
    question: 'Oxytocin, the love hormone, is released from the:',
    hint: 'Made in the hypothalamus, stored and released from the back lobe.',
    options: [
      'Posterior pituitary',
      'Anterior pituitary',
      'Adrenal cortex',
      'Thyroid',
    ],
    correctIndex: 0,
    explanation: 'The posterior pituitary releases oxytocin to bond us even from afar.',
    code: '0007',
  },
  {
    id: 10,
    day: 21,
    dateLabel: 'Dec 21',
    type: 'mcq',
    question: 'Which gland releases melatonin, the hormone behind our late-night calls?',
    hint: 'Tiny pine-cone shaped gland deep in the brain.',
    options: ['Pineal', 'Pituitary', 'Thyroid', 'Adrenal'],
    correctIndex: 0,
    explanation: 'The pineal gland secretes melatonin in darkness when we refuse to hang up.',
    code: '5831',
  },
  {
    id: 11,
    day: 22,
    dateLabel: 'Dec 22',
    type: 'mcq',
    question: 'What is the normal adult resting heart rate?',
    hint: 'Standard textbook vital sign range in bpm.',
    options: [
      '30 to 50 bpm',
      '60 to 100 bpm',
      '110 to 140 bpm',
      '150 to 180 bpm',
    ],
    correctIndex: 1,
    explanation: '60 to 100 bpm is normal sinus rhythm at rest.',
    code: '8264',
  },
  {
    id: 12,
    day: 23,
    dateLabel: 'Dec 23',
    type: 'mcq',
    question: 'In the ABCDE approach, what comes right after Airway?',
    hint: 'A is Airway, B is...',
    options: ['Breathing', 'Circulation', 'Disability', 'Exposure'],
    correctIndex: 0,
    explanation: 'Breathing follows Airway in every primary trauma & emergency survey.',
    code: '3947',
  },
  {
    id: 13,
    day: 24,
    dateLabel: 'Dec 24',
    type: 'mcq',
    question: 'What is the prognosis of our relationship?',
    hint: 'Look at the very first screen you unlocked.',
    options: ['Good', 'Excellent', 'Lifelong', 'Okaish'],
    correctIndex: 2,
    explanation: 'Lifelong — our love is meant to last a lifetime. ❤️',
    code: '7152',
  },
  {
    id: 14,
    day: 25,
    dateLabel: 'Dec 25',
    type: 'mcq',
    question: "It's Christmas today! In a few years, we'll be celebrating it together every year in America. What should we do on Christmas? 🎄",
    hint: 'Something that definitely doesnt need a Christmas playlist...',
    options: [
      'Go out for a romantic dinner',
      'Exchange gifts under the Christmas tree',
      'Makeout in our apartment ❤️',
      'Watch Christmas movies all night',
    ],
    correctIndex: 2,
    explanation: "Makeout in our apartment, obviously! Our own little Christmas tradition. Can't wait for those days with you. ❤️🎄",
    code: '2609',
  },
  {
    id: 15,
    day: 26,
    dateLabel: 'Dec 26',
    type: 'mcq',
    question: 'What is the maximum Glasgow Coma Scale score? (also my rating for you)',
    hint: 'Eye (4) + Verbal (5) + Motor (6).',
    options: ['10', '12', '15', '20'],
    correctIndex: 2,
    explanation: '15 out of 15 — fully awake, brilliant, and 100% my favorite.',
    code: '9482',
  },
  {
    id: 16,
    day: 27,
    dateLabel: 'Dec 27',
    type: 'ecg',
    question:
      'Which rhythm is irregularly irregular, like my heart not knowing when we will meet?',
    hint: 'No distinct P waves and uneven R-R intervals.',
    options: [
      {
        id: 'opt-1',
        label: 'Strip A',
        rhythmType: 'atrial_fibrillation',
        rate: 95,
        irregularity: 0.45,
        hasPWave: false,
      },
      {
        id: 'opt-2',
        label: 'Strip B',
        rhythmType: 'sinus_tachycardia',
        rate: 110,
        irregularity: 0,
        hasPWave: true,
      },
      {
        id: 'opt-3',
        label: 'Strip C',
        rhythmType: 'sinus_bradycardia',
        rate: 45,
        irregularity: 0,
        hasPWave: true,
      },
      {
        id: 'opt-4',
        label: 'Strip D',
        rhythmType: 'normal_sinus',
        rate: 70,
        irregularity: 0,
        hasPWave: true,
      },
    ],
    correctIndex: 0,
    explanation: 'Atrial fibrillation: irregularly irregular R-R intervals with absent P waves.',
    code: '6834',
  },
  {
    id: 17,
    day: 28,
    dateLabel: 'Dec 28',
    type: 'mcq',
    question: 'What is the right prescription for long distance?',
    hint: 'Latin "statim" — needed right away.',
    options: ['Paracetamol', 'Rest', 'Hug, and kiss', 'Antibiotics'],
    correctIndex: 2,
    explanation: '"',
    code: '9012',
  },
];

/**
 * VOICE NOTE CAPTIONS & AUDIO KEYS
 * Put matching .m4a files in /public/audio/<key>.m4a (e.g. /public/audio/wrong1.m4a).
 * If a file is missing, the app plays a soft WebAudio chime and shows these captions.
 */
export const VOICE_CAPTIONS = {
  // Wrong answer pool (6)
  wrong1: 'No, that is not it baby',
  wrong2: 'Almost,Baby! Try checking the chart again.',
  wrong3: 'Paging Baby — wrong dose, try one more time!',
  wrong4: 'Not quite that one, love. I believe in your brain!',
  wrong5: 'Nope! Take a deep breath and give it another tap.',
  wrong6: 'Close, but my heart says try another option.',

  // Correct answer pool (6)
  correct1: "Yeah, it's correct baby",
  correct2: 'Spot on, Doctor! Look at that clinical brilliance.',
  correct3: '10/10 diagnosis, my love!',
  correct4: 'You nailed it! Saving this key just for you.',
  correct5: 'Smartest doctor in the room — correct!',
  correct6: 'Gold star and a virtual forehead kiss for that one!',

  // Special event voice notes
  welcome: 'Welcome to your birthday quest,  Baby.',
  cipherWrong: 'That key belongs to a different slot, baby.',
  cipherSuccess: 'All 18 keys aligned... listen to our heart.',
  chestWrong: 'Hmm, that code did not unlock the chest, try again.',
  chestOpen: 'Happy Birthday, my love! Open your gifts.',
};

/**
 * 12 POLAROID MEMORIES (Dec 29 Collage & Match-Up Game)
 * Replace `url` with your real photos (e.g. '/photos/01.jpg' in public/photos/)
 * and update `caption` and `dateLabel`.
 */
export const MEMORIES_PHOTOS = [
  {
    id: 1,
    url: '/public/photo/9.jpeg',
    caption: 'Our very first train jouney together — the start of every adventure.',
    dateLabel: 'Chapter 01',
    fallbackGradient: '/home/midhun/Downloads/dr-baby-birthday-quest/public/photo/1.jpeg',
  },
  {
    id: 2,
    url: '/public/photo/4.jpeg',
    caption: 'Post-duty coffee face — still the cutest human on earth.',
    dateLabel: 'Chapter 02',
    fallbackGradient: 'from-indigo-900/80 via-purple-950 to-midnight',
  },
  {
    id: 3,
    url: '/public/photo/8.jpeg',
    caption: 'The day i got crush on you — and never looked back.',
    dateLabel: 'Chapter 03',
    fallbackGradient: 'from-pink-900/80 via-plum to-midnight',
  },
  {
    id: 4,
    url: '/public/photo/7.jpeg',
    caption: 'Still im crushing on you.',
    dateLabel: 'Chapter 04',
    fallbackGradient: 'from-amber-900/60 via-plum to-midnight',
  },
  {
    id: 5,
    url: '/public/photo/3.jpeg',
    caption: 'Our first official date — the one that made me fall for you even more.',
    dateLabel: 'Chapter 05',
    fallbackGradient: 'from-fuchsia-900/70 via-plum to-midnight',
  },
  {
    id: 6,
    url: '/public/photo/2.jpeg',
    caption: 'Moements before the first kiss — my heart was racing faster than any ECG.',
    dateLabel: 'Chapter 06',
    fallbackGradient: 'from-rose-950 via-purple-900/70 to-midnight',
  },
  {
    id: 7,
    url: '/public/photo/1.jpeg',
    caption: 'Love you soo much baby....Your mine forever. Happy birthday my love..',
    dateLabel: 'Chapter 07',
    fallbackGradient: 'from-violet-900/70 via-plum to-midnight',
  }
];

/**
 * BIRTHDAY REWARDS, MINI-GAME MESSAGES & LOVE LETTER (Dec 29)
 * Replace all dummy text, gift card code, video URL/poster, and letter lines.
 */
export const BIRTHDAY_CONTENT = {
  scratchCardMessage:
    'You uncovered your final key! Save 2911 to your Codebook for the Love Cipher.',
  matchupMessage:
    'Every pair matched — just like us, no matter how far apart we are. Happy Birthday, Dr. Scoobe!',

  // Video Reward Card (replace posterUrl or add videoUrl for a real <video>)
  videoReward: {
    title: 'Happy Birthday Baby',
    subtitle: 'A little video message recorded just for you',
    posterUrl: '/video/2.jpeg', // Put 2.jpeg inside public/video/
    videoUrl: '', // Optional: put '/video/birthday.mp4' (file inside public/video/)
    duration: '02:14',
    dummyTranscript:
      'Hey Dr. Scoobe, happy birthday! Even from miles away, you make every single day brighter...',
  },

  // Gift Card Reward
  giftCard: {
    title: 'Unlimited Kisses, Hugs & Sweet Moments ❤️',
    brand: 'A Lifetime of Love Voucher',
    code: 'FOREVER-YOURS-143',
    note: 'Redeemable for unlimited kisses, endless hugs, stolen cuddles, forehead kisses, and countless little moments of happiness. No expiry date. Valid for a lifetime. ❤️',
  },

  // Love Letter (types out line by line in handwriting font)
  letter: {
    greeting: 'My dearest Dr. Scoobe,',
    lines: [
      'Hi Subhiksha! ❤️',
      '(Yes, the exact same line I started with when I first told you I had a crush on you 😂😁)',
      "It's been only a short while since that day, but somehow, the connection we share feels like something that's been there for years. It's crazy how much we have in common (honestly, a little creepy, but I'll take it 🥰). Everything about us still feels a little magical to me, and I genuinely hope it never stops feeling that way.",
      "I love you, baby. I love that little voice you make when you're trying to be cute. I love the way your eyes look when you're trying to stare at me and flex your jawline 😂. I love listening to you explain things, even when I have absolutely no idea what you're talking about. I love your excitement, your expressions, your craziness, and even those little arguments we have and the way we find our way back to each other.",
      "And baby, this is our first birthday together! Just the first of what I hope will be countless birthdays we'll celebrate side by side. We're only at the beginning of our story, and I have so many chapters planned with you. So buckle up, because I intend to annoy you, pamper you, make you laugh, steal your kisses, and love you for a very, very long time. ❤️",
      'I want us to study hard, chase our dreams, and make it to the US together. I imagine us building a little world of our own there — exploring new places, travelling around the world, trying new things, making terrible decisions about what to eat, and coming home to each other after long days.',
      'And someday, I want all those dreams to become our reality. I want to marry you, watch you walk towards me, hold your hands and promise you forever. I want a home filled with laughter, silly arguments, random adventures, and little versions of us running around. And I secretly hope our kids inherit your extroverted, naughty personality (God help me if they do 😂).',
      "I know we still have so much to learn about each other, so many dreams to chase, and a whole future waiting for us. But if there's one thing I'm certain about, it's that I want to experience all of it with you.",
      'Happy 20th birthday, my love! 💕💕',
      "Here's to our first birthday together, our countless future birthdays, and a lifetime of being each other's favourite headache.",
      'I love you, Subhiksha. More than these words can ever explain. ❤️',
    ],
    signOff: 'Forever yours, ♥',
  },

  // Final teaser card
  teaser: {
    title: 'To be continued...',
    line: 'Part 2 opens when we meet.',
  },
};