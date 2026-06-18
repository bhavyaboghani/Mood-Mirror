export const CHAPTER_1_SECTIONS = [
  {
    id: 'reveal',
    eyebrow: 'Chapter One',
    heading: 'That constellation you just created?',
    subheading: "It wasn't random.",
    body: `Every word carries an emotional weight. The constellation was drawing your feeling — in real time. Positive words pulled the dots outward into warm golden patterns. Negative words collapsed them into tight crimson clusters. Neutral words built clean silver lattices.\n\nThis is called Sentiment Analysis. And it's one of the most powerful ideas in all of modern computing.`,
  },
  {
    id: 'science',
    eyebrow: 'The Science',
    heading: 'Words are never just words.',
    body: `When you write "I love this," your words carry positive energy.\nWhen you write "This is terrible," they carry negative energy.\nWhen you write "The sky is blue," they carry almost none.\n\nComputers can measure this — with surprising accuracy — by looking at every single word you write and calculating its emotional charge.`,
    highlight: true,
  },
  {
    id: 'scale',
    eyebrow: 'Why It Matters',
    heading: 'The internet has feelings.',
    body: `Every day, 500 million tweets are posted. 4 million product reviews are written. 300 billion emails are sent.\n\nComputers use sentiment analysis to read all of them — to understand how humanity is feeling, at scale. It helps doctors detect depression in patient notes. It helps companies know when their customers are frustrated. It helped researchers track how the world felt during historic events.`,
    stat: '500M tweets/day',
  },
]

export const CHAPTER_2_EXAMPLES = [
  {
    id:        'positive',
    type:      'positive',
    color:     '#FFB830',
    label:     'Positive Sentiment',
    text:      'This restaurant was absolutely wonderful. The food was incredible and the staff made us feel so welcome. Best evening in years.',
    keywords:  ['wonderful', 'incredible', 'welcome', 'Best'],
    insight:   'Words like "wonderful," "incredible," and "Best" push the sentiment strongly positive. Each one adds to the emotional charge.',
  },
  {
    id:        'negative',
    type:      'negative',
    color:     '#E63946',
    label:     'Negative Sentiment',
    text:      'Worst experience ever. The service was rude, the food was cold, and we waited 45 minutes for nothing. Never coming back.',
    keywords:  ['Worst', 'rude', 'cold', 'nothing', 'Never'],
    insight:   '"Worst," "rude," and "Never" are powerful negative signals. Even one word like "worst" can anchor an entire sentence in negativity.',
  },
  {
    id:        'neutral',
    type:      'neutral',
    color:     '#A8B2D0',
    label:     'Neutral Sentiment',
    text:      'The company announced its quarterly results on Thursday. Revenue was reported at 2.3 billion dollars for the period.',
    keywords:  [],
    insight:   'No emotional language here — just facts. The constellation barely moves. Neutral text is the absence of emotional charge.',
  },
]

export const CHAPTER_3_WORDS = [
  { word: 'Amazing',    score:  0.93, category: 'Very Positive' },
  { word: 'Love',       score:  0.88, category: 'Very Positive' },
  { word: 'Great',      score:  0.73, category: 'Positive'      },
  { word: 'Good',       score:  0.48, category: 'Mildly Positive'},
  { word: 'Okay',       score:  0.22, category: 'Slightly Positive'},
  { word: 'Fine',       score:  0.10, category: 'Barely Positive'},
  { word: 'The',        score:  0.00, category: 'Neutral'       },
  { word: 'And',        score:  0.00, category: 'Neutral'       },
  { word: 'Boring',     score: -0.54, category: 'Negative'      },
  { word: 'Bad',        score: -0.63, category: 'Negative'      },
  { word: 'Terrible',   score: -0.78, category: 'Very Negative' },
  { word: 'Awful',      score: -0.82, category: 'Very Negative' },
  { word: 'Disgusting', score: -0.95, category: 'Very Negative' },
]

export const CHAPTER_3_EXERCISE = {
  text: 'The concert was absolutely fantastic! The music was beautiful and the crowd was enthusiastic. However, the parking situation was terrible and the tickets were overpriced. Overall, a wonderful but slightly frustrating evening.',
  words: [
    { word: 'fantastic',    score:  0.90, sentiment: 'positive' },
    { word: 'beautiful',    score:  0.80, sentiment: 'positive' },
    { word: 'enthusiastic', score:  0.65, sentiment: 'positive' },
    { word: 'terrible',     score: -0.78, sentiment: 'negative' },
    { word: 'overpriced',   score: -0.55, sentiment: 'negative' },
    { word: 'wonderful',    score:  0.85, sentiment: 'positive' },
    { word: 'frustrating',  score: -0.60, sentiment: 'negative' },
  ],
}

export const EPILOGUE_FACTS = [
  {
    icon:    '🏥',
    stat:    'Healthcare',
    detail:  'Doctors use sentiment analysis to detect early signs of depression in patient-written notes.',
  },
  {
    icon:    '📈',
    stat:    'Finance',
    detail:  'Hedge funds analyze news sentiment to predict stock market movements — milliseconds matter.',
  },
  {
    icon:    '🌍',
    stat:    'History',
    detail:  'Researchers mapped the emotional arc of World War II using sentiment analysis on wartime letters.',
  },
  {
    icon:    '🎬',
    stat:    'Entertainment',
    detail:  'Netflix and Spotify analyze review sentiment to decide which shows and songs to recommend next.',
  },
]

export const EXERCISE_2_SENTENCES = [
  {
    id: 'a',
    text: 'I absolutely loved the movie! It was breathtaking and unforgettable.',
    sentiment: 'positive',
    color: '#FFB830',
  },
  {
    id: 'b',
    text: 'The product broke after one day. Total waste of money. Very disappointed.',
    sentiment: 'negative',
    color: '#E63946',
  },
  {
    id: 'c',
    text: 'The meeting is scheduled for 3pm on Friday in conference room B.',
    sentiment: 'neutral',
    color: '#A8B2D0',
  },
  {
    id: 'd',
    text: 'The weather today is partly cloudy with a high of 72 degrees.',
    sentiment: 'neutral',
    color: '#A8B2D0',
  },
  {
    id: 'e',
    text: 'This is the worst customer service I have ever experienced. Absolutely horrible.',
    sentiment: 'negative',
    color: '#E63946',
  },
  {
    id: 'f',
    text: 'Just got promoted! Best day of my life. So grateful and excited!',
    sentiment: 'positive',
    color: '#FFB830',
  },
]
