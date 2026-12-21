// data.js — the game's text and numbers (tables). Web-only project: edit this file directly.
// Rules that use these tables live in web/engine.js. After changing numbers, run `node tools/websim.js 2000`
// and check the printed distributions (lifespans, marriage, births, admissions) still match their targets.
window.KLS_DATA = {
 "STAT_INFO": [
  [
   "money",
   "Money",
   "#e8b04a"
  ],
  [
   "happiness",
   "Happiness",
   "#f27a9b"
  ],
  [
   "health",
   "Health",
   "#6cc58a"
  ],
  [
   "relationships",
   "Relationships",
   "#6aa9f2"
  ],
  [
   "career",
   "Career",
   "#b48ae8"
  ],
  [
   "network",
   "Network",
   "#5fc9c0"
  ],
  [
   "fame",
   "Fame",
   "#e0a0e8"
  ]
 ],
 "ATTR_CATEGORIES": [
  [
   "physical",
   "Physical",
   [
    [
     "looks",
     "Looks"
    ],
    [
     "height",
     "Height"
    ],
    [
     "physique",
     "Physique"
    ],
    [
     "stamina",
     "Stamina"
    ],
    [
     "athleticism",
     "Athleticism"
    ],
    [
     "constitution",
     "Constitution"
    ]
   ]
  ],
  [
   "artistic",
   "Artistic",
   [
    [
     "singing",
     "Singing"
    ],
    [
     "dance",
     "Dance"
    ],
    [
     "musicality",
     "Musicality"
    ],
    [
     "acting",
     "Acting"
    ],
    [
     "expressiveness",
     "Expressiveness"
    ],
    [
     "creativity",
     "Creativity"
    ]
   ]
  ],
  [
   "intellect",
   "Intellect",
   [
    [
     "intelligence",
     "Intelligence"
    ],
    [
     "reasoning",
     "Reasoning"
    ],
    [
     "math_science",
     "Math & Science"
    ],
    [
     "language",
     "Language"
    ],
    [
     "memory",
     "Memory"
    ],
    [
     "learning",
     "Learning Speed"
    ]
   ]
  ],
  [
   "mental",
   "Mental",
   [
    [
     "courage",
     "Courage"
    ],
    [
     "resilience",
     "Mental Toughness"
    ],
    [
     "willpower",
     "Willpower"
    ],
    [
     "sensitivity",
     "Sensitivity"
    ]
   ]
  ],
  [
   "social",
   "Social",
   [
    [
     "extraversion",
     "Extraversion"
    ],
    [
     "charisma",
     "Charisma"
    ],
    [
     "communication",
     "Communication"
    ],
    [
     "leadership",
     "Leadership"
    ]
   ]
  ],
  [
   "practical",
   "Practical",
   [
    [
     "strategy",
     "Strategy"
    ],
    [
     "planning",
     "Planning"
    ],
    [
     "execution",
     "Execution"
    ],
    [
     "adaptability",
     "Adaptability"
    ]
   ]
  ]
 ],
 "POTENTIAL_MEAN": 72,
 "TRAIN_TAU": 45,
 "DEFAULT_BASE": 0.6,
 "ATTR_BASE": {
  "height": 0.92,
  "looks": 0.75,
  "constitution": 0.7
 },
 "PHYSICAL_KEYS": [
  "looks",
  "height",
  "physique",
  "stamina",
  "athleticism",
  "constitution"
 ],
 "UNGRADED": [
  "height",
  "extraversion"
 ],
 "TYPICAL_TRAIN_PER_BAND": 7,
 "AGING_BODY": [
  "stamina",
  "athleticism",
  "physique",
  "looks",
  "constitution"
 ],
 "TARGET_AGES": [
  0,
  3,
  7,
  10,
  13,
  16,
  19
 ],
 "AGE_TARGETS": {
  "looks": [
   1,
   5,
   15,
   25,
   40,
   60,
   75
  ],
  "height": [
   20,
   35,
   50,
   62,
   75,
   90,
   95
  ],
  "physique": [
   1,
   5,
   15,
   28,
   45,
   65,
   80
  ],
  "stamina": [
   1,
   5,
   15,
   30,
   45,
   65,
   80
  ],
  "athleticism": [
   1,
   5,
   15,
   30,
   48,
   68,
   82
  ],
  "constitution": [
   10,
   20,
   30,
   40,
   50,
   65,
   80
  ],
  "singing": [
   1,
   3,
   10,
   25,
   45,
   65,
   85
  ],
  "dance": [
   1,
   3,
   10,
   25,
   45,
   65,
   85
  ],
  "musicality": [
   1,
   3,
   10,
   25,
   45,
   65,
   85
  ],
  "acting": [
   1,
   3,
   10,
   22,
   40,
   60,
   80
  ],
  "expressiveness": [
   1,
   5,
   15,
   30,
   48,
   68,
   82
  ],
  "creativity": [
   1,
   7,
   20,
   35,
   50,
   65,
   80
  ],
  "intelligence": [
   1,
   7,
   20,
   35,
   50,
   70,
   85
  ],
  "reasoning": [
   1,
   3,
   10,
   25,
   45,
   65,
   85
  ],
  "math_science": [
   1,
   3,
   10,
   25,
   45,
   68,
   85
  ],
  "language": [
   1,
   6,
   18,
   32,
   50,
   70,
   85
  ],
  "memory": [
   1,
   7,
   20,
   35,
   52,
   70,
   85
  ],
  "learning": [
   1,
   6,
   18,
   33,
   50,
   68,
   85
  ],
  "courage": [
   1,
   5,
   15,
   25,
   45,
   65,
   80
  ],
  "resilience": [
   1,
   3,
   10,
   25,
   45,
   65,
   85
  ],
  "willpower": [
   1,
   3,
   10,
   25,
   45,
   65,
   82
  ],
  "sensitivity": [
   1,
   7,
   20,
   32,
   48,
   65,
   80
  ],
  "extraversion": [
   1,
   7,
   20,
   32,
   45,
   60,
   75
  ],
  "charisma": [
   1,
   5,
   15,
   25,
   40,
   60,
   78
  ],
  "communication": [
   1,
   5,
   15,
   30,
   50,
   70,
   85
  ],
  "leadership": [
   1,
   2,
   5,
   20,
   40,
   60,
   80
  ],
  "strategy": [
   1,
   2,
   5,
   20,
   40,
   65,
   85
  ],
  "planning": [
   1,
   2,
   5,
   20,
   40,
   62,
   82
  ],
  "execution": [
   1,
   5,
   15,
   30,
   50,
   70,
   90
  ],
  "adaptability": [
   1,
   5,
   15,
   28,
   45,
   62,
   80
  ]
 },
 "STATUS_LABELS": {
  "exceeds": "Exceeds target",
  "on_track": "On track",
  "developing": "Developing",
  "behind": "Needs work",
  "ungraded": "Not graded"
 },
 "STATUS_COLORS": {
  "exceeds": "#f2c14e",
  "on_track": "#7ee08f",
  "developing": "#d8dee6",
  "behind": "#e88a7a",
  "ungraded": "#9fb0c4"
 },
 "BAND_INFO": {
  "A": [
   0,
   3,
   7,
   "Ages 3–7 · play and experience"
  ],
  "B": [
   1,
   8,
   10,
   "Ages 8–10 · basics and variety"
  ],
  "C": [
   2,
   11,
   13,
   "Ages 11–13 · foundations and depth"
  ],
  "D": [
   3,
   14,
   16,
   "Ages 14–16 · specialist skills and application"
  ],
  "E": [
   4,
   17,
   19,
   "Ages 17–19 · expertise and independence"
  ]
 },
 "COMMON_TRAINING": {
  "A": {
   "physical": 8,
   "artistic": 6,
   "intellect": 5,
   "mental": 5,
   "social": 7,
   "practical": 4
  },
  "B": {
   "physical": 6,
   "artistic": 5,
   "intellect": 8,
   "mental": 5,
   "social": 6,
   "practical": 5
  },
  "C": {
   "physical": 5,
   "artistic": 4,
   "intellect": 9,
   "mental": 6,
   "social": 6,
   "practical": 6
  },
  "D": {
   "physical": 4,
   "artistic": 3,
   "intellect": 10,
   "mental": 6,
   "social": 6,
   "practical": 7
  },
  "E": {
   "physical": 3,
   "artistic": 3,
   "intellect": 10,
   "mental": 7,
   "social": 6,
   "practical": 8
  }
 },
 "ADULT_TRAINING": {
  "university": {
   "physical": 1,
   "artistic": 1,
   "intellect": 4,
   "mental": 2,
   "social": 3,
   "practical": 3
  },
  "leave": {
   "physical": 1,
   "artistic": 1,
   "intellect": 1,
   "mental": 2,
   "social": 3,
   "practical": 3
  },
  "military": {
   "physical": 4,
   "artistic": 0,
   "intellect": 0,
   "mental": 3,
   "social": 2,
   "practical": 2
  },
  "working": {
   "physical": 0,
   "artistic": 0,
   "intellect": 1,
   "mental": 2,
   "social": 2,
   "practical": 3
  },
  "dropout": {
   "physical": 1,
   "artistic": 1,
   "intellect": 1,
   "mental": 1,
   "social": 2,
   "practical": 2
  },
  "retired": {
   "physical": 1,
   "artistic": 1,
   "intellect": 1,
   "mental": 1,
   "social": 1,
   "practical": 0
  },
  "jobless": {
   "physical": 1,
   "artistic": 1,
   "intellect": 1,
   "mental": 1,
   "social": 1,
   "practical": 1
  },
  "business": {
   "physical": 0,
   "artistic": 0,
   "intellect": 1,
   "mental": 3,
   "social": 2,
   "practical": 4
  }
 },
 "FOCUS_SLOTS": 3,
 "FOCUS_POINTS": 16,
 "LESSON_COST": -2,
 "PAID_FOCUS_CATS": [
  "physical",
  "artistic"
 ],
 "CURRICULUM": {
  "looks": [
   "Not changing your face — building hygiene, self-care, style and confidence.",
   [
    "Hygiene habits: washing, brushing teeth, tidying hair, dressing yourself.",
    "Personal hygiene, basic skin and hair care, looking after clothes, finding colours and styles that suit you.",
    "Understanding puberty, skin and hair care, good posture, clothing style and self-image.",
    "Personal style, outfits, hairstyles, expression and posture, presenting yourself in photos and video.",
    "Building a personal image, dressing for the occasion, professional grooming, personal branding."
   ]
  ],
  "height": [
   "Healthy growth and development — height itself isn't something you train.",
   [
    "Balanced meals, plenty of sleep, outdoor play, basic physical development.",
    "Regular exercise, nutrition for growth, good posture and daily habits.",
    "Understanding growth spurts, a balanced diet, sleep, spine and posture care.",
    "Health during growth, balancing exercise and nutrition, telling growth myths from facts.",
    "Understanding your own body, healthy weight, posture habits, preparing for adult health."
   ]
  ],
  "physique": [
   "A healthy build, balance, muscle development and body control.",
   [
    "Running, jumping, crawling, stretching, all kinds of movement play.",
    "Basic gymnastics, flexibility, balance, learning to use your muscles.",
    "Core work, basic strength training, flexibility, balance and posture.",
    "A personal exercise program, strength and flexibility, correct form, how training shapes the body.",
    "Strength and cardio programs matched to your level, planning workouts, long-term body care."
   ]
  ],
  "stamina": [
   "Strength, endurance, cardio fitness and overall physical capacity.",
   [
    "Running, jumping, ball games, tag.",
    "Running basics, jump rope, swimming, cycling, basic strength and endurance.",
    "Cardio endurance, basic strength, flexibility, whole-body conditioning.",
    "Interval and aerobic training, bodyweight strength, measuring and logging fitness.",
    "Designing your own fitness program, specialized strength and endurance, analysing results."
   ]
  ],
  "athleticism": [
   "Agility, explosiveness, reaction speed, balance and coordination.",
   [
    "Throwing and catching, standing on one leg, obstacle play, balance games.",
    "Jump rope, ball games, running, rhythm exercises, trying many sports.",
    "Agility drills, changing direction, reaction training, hand-eye coordination.",
    "Sport-specific skills, explosive power, advanced balance, game strategy.",
    "Specialist sports skills, reading the game, complex movement, competing under pressure."
   ]
  ],
  "constitution": [
   "Disease prevention, hygiene, nutrition, sleep and recovery.",
   [
    "Hand-washing, brushing teeth, bathing, regular meals and sleep.",
    "Understanding nutrients, hygiene, choosing healthy snacks, basic first response.",
    "Puberty health, immunity and nutrition, sleep habits, understanding body changes.",
    "How stress affects health, recovery from exercise, eating habits, basic first aid.",
    "Managing your own health, understanding check-ups, prevention, nutrition and lifestyle."
   ]
  ],
  "singing": [
   "Pitch, rhythm, vocal technique, breathing, tone and expression.",
   [
    "Children's songs, hearing pitch, following rhythms, singing along to music.",
    "Basic vocal technique, diaphragm breathing, pitch and rhythm training, songs in many styles.",
    "Deeper vocal basics, knowing your range, accurate pitch, delivering lyrics, choir and solo.",
    "Genre techniques, high and low register control, breath control, emotion, recording and feedback.",
    "Professional vocal training, interpreting songs, live stage singing, developing your own tone."
   ]
  ],
  "dance": [
   "Rhythm, coordination, learning choreography, precision and expression.",
   [
    "Moving to music, rhythm games, simple routines, expressing with the body.",
    "Basic steps, counting beats, learning simple choreography, stretching.",
    "Trying K-pop, hip-hop, jazz and other styles, precise movement.",
    "Professional choreography, freestyle basics, waves and isolations, group and solo performance.",
    "Creating choreography, genre-specific technique, stage blocking, improvisation, directing dance."
   ]
  ],
  "musicality": [
   "Understanding music, playing instruments, composing and arranging.",
   [
    "Telling instrument sounds apart, rhythm play, copying melodies, listening to music.",
    "First instruments like piano or recorder, note names, reading music, basic theory.",
    "Deeper instrument practice, chords, music genres, simple composing.",
    "Specialist instrument training, composing and arranging, DAW basics, analysis, ensembles.",
    "Advanced composition, arranging, producing, audio engineering, releasing your own work."
   ]
  ],
  "acting": [
   "Emotional expression, line delivery, character analysis and immersion.",
   [
    "Pretend play, acting out story characters, role-play, emotion games.",
    "Fairy-tale plays, memorizing lines, facial expression practice, first time on stage.",
    "Voice and pronunciation, script reading, basic character analysis, emotional scenes.",
    "Scene work, improvisation, acting for camera, analysing motives and psychology.",
    "Professional acting training, script analysis, staging scenes, audition practice, stage and screen."
   ]
  ],
  "expressiveness": [
   "Communicating thoughts and feelings through words, face, gesture and art.",
   [
    "Naming emotions, copying expressions, drawing, telling stories.",
    "Presenting, telling stories aloud, expressing feelings, sharing ideas in pictures and writing.",
    "Presentation skills, storytelling, non-verbal expression, conveying emotion.",
    "Presentations, speeches, expressing yourself on video, persuasive delivery.",
    "Professional presenting, talks, interviews, speaking to crowds, finding your own style."
   ]
  ],
  "creativity": [
   "Original ideas, imagination, new approaches and making things.",
   [
    "Free drawing, building blocks, making up stories, pretend play.",
    "Crafts, invention games, writing stories, finding many solutions to one problem.",
    "Idea-generation techniques, design thinking, creative projects, original problem solving.",
    "Making creative work, planning and design, content creation, combining fields.",
    "Finishing original works and projects, startup ideas, building a portfolio."
   ]
  ],
  "intelligence": [
   "Understanding, reasoning, information processing and abstract thinking.",
   [
    "Shapes, numbers, colours, sizes, spotting patterns, simple rules.",
    "Logic puzzles, mathematical thinking, cause and effect, sorting information.",
    "Abstract thinking, complex problem solving, relationships between ideas.",
    "Higher-order reasoning, logical analysis, multi-step problems, connecting subjects.",
    "Analysing complex problems on your own, linking disciplines, using expert knowledge."
   ]
  ],
  "reasoning": [
   "Logical and critical thinking, inference, judgement and problem solving.",
   [
    "Asking why, comparing, finding causes and effects.",
    "Putting things in order, finding rules, logic puzzles, explaining how you solved something.",
    "Deductive and inductive thinking, telling claims from evidence, comparing viewpoints.",
    "Critical thinking, argument, debate, forming and testing hypotheses.",
    "Complex logical analysis, strategic judgement, philosophical thinking, independent decisions."
   ]
  ],
  "math_science": [
   "Mathematical understanding, quantitative reasoning and scientific inquiry.",
   [
    "Counting, number sense, shapes, comparing sizes, observing nature.",
    "The four operations, first fractions, geometry, measurement, simple experiments.",
    "Ratios, first equations, geometry, statistics, basic physics, chemistry and biology.",
    "Algebra, functions, advanced geometry, physics, chemistry, life science, experiments and data.",
    "Calculus and statistics, specialist sciences, research projects, mathematical modelling."
   ]
  ],
  "language": [
   "Vocabulary, reading, writing, communication and foreign languages.",
   [
    "Speaking, listening, picture books, growing vocabulary, simple sentences.",
    "Reading habits, keeping a diary, spelling, sentence building, a first foreign language.",
    "Reading longer texts, logical writing, presenting, grammar, foreign-language conversation.",
    "Non-fiction reading, essays, critiques, debate, reading and writing in a foreign language.",
    "Academic writing, professional presenting, critical reading, advanced foreign language."
   ]
  ],
  "memory": [
   "Storing, keeping and recalling information.",
   [
    "Picture memory, memorizing songs, remembering story order, matching-card games.",
    "Memorizing words and numbers, ordering events, association tricks.",
    "Mind maps, chunking, repetition, summarizing and recalling key points.",
    "Long-term memory strategies, spaced repetition, remembering complex material, linking concepts.",
    "Organizing specialist knowledge, structuring large amounts of information, building knowledge over years."
   ]
  ],
  "learning": [
   "Picking up new knowledge and skills fast — and improving how you learn.",
   [
    "Curiosity, learning through play, picking up new rules and skills.",
    "Reading habits, basic study habits, finishing homework, reviewing lessons.",
    "Self-directed study, making study plans, analysing mistakes, efficient methods.",
    "Deeper study, subject-specific strategies, self-assessment, long-term study plans.",
    "Designing your own learning, exploring majors, university-style study, research and projects."
   ]
  ],
  "courage": [
   "Facing fear, confidence in new challenges, calm in risky moments.",
   [
    "New places, doing things alone, trying new games.",
    "Presenting, making new friends, taking on challenges, accepting failure.",
    "Speaking in front of groups, hard tasks, voicing your view in a conflict.",
    "Handling competition, bouncing back from failure, decisions under uncertainty.",
    "Big challenges, important choices and their consequences, staying calm in a crisis."
   ]
  ],
  "resilience": [
   "Handling stress, focus under pressure, recovery and emotional stability.",
   [
    "Recognizing and expressing feelings, waiting, trying again after failing.",
    "Getting over setbacks, managing emotions, regular routines, finishing hard tasks.",
    "Recognizing stress, comforting yourself, coping with tests and competition, recovery habits.",
    "Holding long-term goals, handling pressure, psychological resilience, managing focus.",
    "Managing heavy responsibility and stress, crisis response, recovery strategies, staying steady."
   ]
  ],
  "willpower": [
   "Setting goals and sticking to them through temptation and difficulty.",
   [
    "Keeping small promises, tidying up toys, waiting your turn.",
    "Doing daily tasks, exercise and reading habits, reaching small goals.",
    "Weekly goals, long assignments, self-control, living to a plan.",
    "Finishing long projects, steady training, resisting temptation, tracking goals.",
    "Managing long-term goals, running your own life, continuous self-improvement, finishing hard things."
   ]
  ],
  "sensitivity": [
   "Sensitivity, empathy, emotional understanding and expression.",
   [
    "Naming joy, sadness and anger, caring for animals and people.",
    "Understanding others' feelings, characters' emotions in stories, empathetic conversation.",
    "Why emotions happen, seeing from others' viewpoints, expressing feelings.",
    "The psychology of relationships, empathetic conversation, growing through art and literature.",
    "Understanding complex human psychology, emotional maturity, deep empathy, balanced expression."
   ]
  ],
  "extraversion": [
   "Engaging with others and new settings. High or low isn't better or worse — introverts can have every social skill they need.",
   [
    "Playing with other kids, greeting people, talking to a friend first.",
    "Group activities, making friends, cooperative games, new environments.",
    "Joining clubs, group activities, mixing with different friends.",
    "School events, running a club, outside activities, new social settings.",
    "Extracurriculars, networking, meeting people of all ages and jobs, community involvement."
   ]
  ],
  "charisma": [
   "Likeability, presence, personality and confidence.",
   [
    "A bright face, greeting habits, natural self-expression, respecting others.",
    "Confidence, manners, kindness, positive communication.",
    "Finding your personality, self-expression, respecting others, first impressions and attitude.",
    "Your own style, charisma, conversational attitude, presence on stage.",
    "Building a personal brand, a persuasive image, social trust, public presence."
   ]
  ],
  "communication": [
   "Listening, speaking, persuasion, negotiation and resolving conflict.",
   [
    "Saying what you need, listening, expressing feelings and thoughts.",
    "Conversation manners, asking questions, listening, explaining your opinion.",
    "Debate, presenting, logical conversation, working out disagreements.",
    "Persuasion and negotiation, formal communication, mediating conflict, advanced debate.",
    "Professional communication, negotiation, interviews, running meetings, managing relationships."
   ]
  ],
  "leadership": [
   "Leading a group, understanding people, reaching shared goals.",
   [
    "Deciding turns in games, sharing roles with friends, simple shared goals.",
    "Group work, taking a role in a small team, cooperation and responsibility.",
    "Class activities, team projects, dividing roles, resolving conflict.",
    "Club officer, project lead, running an organization, motivating a team.",
    "Running big projects, managing organizations, strategy, decisions, team results."
   ]
  ],
  "strategy": [
   "Turning ideas into concrete goals, strategies and plans of action.",
   [
    "Planning play, building block structures, setting up role-play.",
    "Making things, planning a trip, preparing a small event, pitching ideas.",
    "Planning projects, research and gathering material, setting goals, ordering steps.",
    "Planning businesses, content and events, project design, strategic thinking.",
    "Professional project planning, business plans, production plans, product and service design."
   ]
  ],
  "planning": [
   "Goals, time, schedules and resources.",
   [
    "Understanding the daily routine, tidying up, deciding the order of play.",
    "Homework schedules, packing your bag, making a daily plan.",
    "Weekly and monthly plans, exam schedules, study plans.",
    "Long-term goals, study and career plans, managing time and resources.",
    "University plans, project schedules, money plans, designing your life."
   ]
  ],
  "execution": [
   "Turning plans into action, pushing through and finishing.",
   [
    "Finishing simple tasks, putting toys away, dressing yourself.",
    "Finishing homework and craft projects, keeping exercise and reading habits.",
    "Completing projects, following plans, reaching study goals, checking results.",
    "Long projects, entering competitions, making creative work, real-world tasks.",
    "Completing independent projects, producing research or creative work, real results."
   ]
  ],
  "adaptability": [
   "Handling new places, change, surprises and different people.",
   [
    "New games, getting used to unfamiliar places, adjusting to changes in routine.",
    "New friends and places, adapting to rule changes, trying many activities.",
    "New ways of learning, different relationships, changing your approach to a problem.",
    "Fitting into new groups, handling the unexpected, revising plans as things change.",
    "Preparing for university and work, living independently, new skills, complex crises."
   ]
  ]
 },
 "EXPERIENCE_TEXT": {
  "physical": "You win a medal at a city youth sports meet.",
  "artistic": "You're picked for a solo at a school performance, and the audience won't stop clapping.",
  "intellect": "You win a prize at a regional math and science contest.",
  "mental": "You finish a hard challenge everyone expected you to quit.",
  "social": "Your classmates elect you class president.",
  "practical": "A project you planned and ran wins first place at the school fair."
 },
 "OBSERVE_AGE": {
  "constitution": 0,
  "height": 0,
  "language": 3,
  "athleticism": 3,
  "extraversion": 3,
  "math_science": 7,
  "learning": 7,
  "memory": 7,
  "stamina": 7,
  "singing": 7,
  "dance": 7,
  "creativity": 7,
  "expressiveness": 7,
  "sensitivity": 7,
  "musicality": 10,
  "intelligence": 10,
  "reasoning": 10,
  "physique": 10,
  "communication": 10,
  "willpower": 10,
  "courage": 10,
  "acting": 10,
  "looks": 13,
  "resilience": 13,
  "charisma": 13,
  "leadership": 13,
  "planning": 13,
  "adaptability": 13,
  "strategy": 16,
  "execution": 16
 },
 "OBS_TEXT": {
  "constitution": [
   "You rarely catch the colds going around.",
   "You catch every cold going around."
  ],
  "height": [
   "You're tall for your age — back row in every class photo.",
   "You're small for your age — always in the front row of photos."
  ],
  "language": [
   "You started talking early and haven't stopped since — full sentences before most kids your age.",
   "You were slower to start talking. The words come, just at their own pace."
  ],
  "athleticism": [
   "You walked early and climb anything you can reach.",
   "You're a careful mover; you'd rather watch the climbing frame than conquer it."
  ],
  "extraversion": [
   "You walk up to any kid on the playground and start playing.",
   "You're shy with new people and love a quiet corner — which is perfectly fine."
  ],
  "math_science": [
   "You add numbers in your head and are already asking how division works.",
   "Numbers are slow going; counting on your fingers takes a while."
  ],
  "learning": [
   "You pick up English words and new games faster than the other kids.",
   "New things take you a few extra tries before they click."
  ],
  "memory": [
   "You remember every word of every picture book, and correct anyone who skips a page.",
   "You often forget where you left things."
  ],
  "stamina": [
   "You run around the playground all afternoon and still want more.",
   "You tire out faster than the other kids on field trips."
  ],
  "singing": [
   "You sing on pitch, and the music teacher notices.",
   "You love singing, but the notes don't always land where you aim."
  ],
  "dance": [
   "You learn the recital dance faster than anyone in your class.",
   "Dance routines are a puzzle; you're usually a beat behind."
  ],
  "creativity": [
   "Your drawings are full of things nobody else thought of.",
   "You prefer clear instructions to a blank page."
  ],
  "expressiveness": [
   "You tell stories with your whole face and body.",
   "You keep your feelings to yourself; people find you hard to read."
  ],
  "sensitivity": [
   "You notice when a friend is sad and quietly sit next to them.",
   "Other people's moods sometimes go right past you."
  ],
  "musicality": [
   "You can pick out tunes on a keyboard by ear.",
   "Rhythm and melody leave you a little lost."
  ],
  "intelligence": [
   "Teachers notice how quickly you grasp new ideas.",
   "New ideas take a bit longer to click — but they stick when they do."
  ],
  "reasoning": [
   "You ask 'why?' constantly, and spot when an answer doesn't add up.",
   "Puzzles with lots of steps frustrate you."
  ],
  "physique": [
   "You're sturdy and well-balanced for your age.",
   "You're on the slight side and get winded on the hill home."
  ],
  "communication": [
   "You're good at explaining things — and even better at listening.",
   "You sometimes struggle to put what you mean into words."
  ],
  "willpower": [
   "Once you start something, you finish it, however long it takes.",
   "You start lots of things; finishing them is harder."
  ],
  "courage": [
   "You're the first to raise your hand or try the high dive.",
   "New situations make you hang back and watch first."
  ],
  "acting": [
   "In the class play, you steal the show.",
   "On stage you freeze a little; you'd rather be backstage."
  ],
  "looks": [
   "You've found a look that suits you, and people notice.",
   "Mirrors and outfits aren't really your thing."
  ],
  "resilience": [
   "When things go wrong, you shake it off and try again.",
   "Setbacks hit you hard; a bad day can last a while."
  ],
  "charisma": [
   "Other kids naturally gather around you.",
   "You tend to blend into the crowd."
  ],
  "leadership": [
   "In group projects, everyone ends up looking to you.",
   "You're happier following than leading, for now."
  ],
  "planning": [
   "Your planner is colour-coded and you never miss a deadline.",
   "Deadlines have a way of sneaking up on you."
  ],
  "adaptability": [
   "New class, new rules, new people — you settle in fast.",
   "Change unsettles you; you like things the way they were."
  ],
  "strategy": [
   "You come up with plans nobody else would think of.",
   "You'd rather figure things out as you go."
  ],
  "execution": [
   "When you say you'll do something, it gets done.",
   "Plans pile up faster than you act on them."
  ]
 },
 "NORMS": {
  "acting": [
   [
    0,
    43.6,
    7.3
   ],
   [
    7,
    49.3,
    9.2
   ],
   [
    10,
    53.1,
    10.1
   ],
   [
    13,
    56.2,
    11.1
   ],
   [
    16,
    58.3,
    11.8
   ],
   [
    19,
    60,
    12.4
   ]
  ],
  "adaptability": [
   [
    0,
    43.5,
    7.2
   ],
   [
    7,
    49.8,
    9.6
   ],
   [
    10,
    55.4,
    11
   ],
   [
    13,
    59.6,
    11.8
   ],
   [
    16,
    63.2,
    12.2
   ],
   [
    19,
    66,
    12.4
   ]
  ],
  "athleticism": [
   [
    0,
    43.5,
    7.3
   ],
   [
    7,
    53.1,
    11
   ],
   [
    10,
    58.3,
    12.3
   ],
   [
    13,
    61.6,
    12.9
   ],
   [
    16,
    63.1,
    13.2
   ],
   [
    19,
    64.2,
    13.4
   ]
  ],
  "charisma": [
   [
    0,
    43.5,
    7.5
   ],
   [
    7,
    49.8,
    9.4
   ],
   [
    10,
    54.1,
    10.5
   ],
   [
    13,
    57.5,
    11.2
   ],
   [
    16,
    60.5,
    11.9
   ],
   [
    19,
    62.8,
    12.4
   ]
  ],
  "communication": [
   [
    0,
    43.5,
    7.4
   ],
   [
    7,
    51.1,
    9.8
   ],
   [
    10,
    55.7,
    10.8
   ],
   [
    13,
    59.6,
    11.8
   ],
   [
    16,
    62.6,
    12.4
   ],
   [
    19,
    64.8,
    12.7
   ]
  ],
  "constitution": [
   [
    0,
    50.8,
    8.4
   ],
   [
    7,
    57.1,
    10.7
   ],
   [
    10,
    60.9,
    11.7
   ],
   [
    13,
    63.3,
    12.3
   ],
   [
    16,
    64.9,
    12.5
   ],
   [
    19,
    66,
    12.7
   ]
  ],
  "courage": [
   [
    0,
    43.7,
    7.4
   ],
   [
    7,
    49.2,
    9.3
   ],
   [
    10,
    54,
    10.5
   ],
   [
    13,
    58.8,
    11.7
   ],
   [
    16,
    61.8,
    12.2
   ],
   [
    19,
    64.4,
    12.6
   ]
  ],
  "creativity": [
   [
    0,
    43.5,
    7.3
   ],
   [
    7,
    51.6,
    10.2
   ],
   [
    10,
    56.7,
    11.7
   ],
   [
    13,
    60.2,
    12.5
   ],
   [
    16,
    62,
    12.9
   ],
   [
    19,
    63.3,
    13.1
   ]
  ],
  "dance": [
   [
    0,
    43.4,
    7.4
   ],
   [
    7,
    49.2,
    9.5
   ],
   [
    10,
    53.3,
    11
   ],
   [
    13,
    56.7,
    12.2
   ],
   [
    16,
    58.8,
    12.9
   ],
   [
    19,
    60.6,
    13.4
   ]
  ],
  "execution": [
   [
    0,
    43.3,
    7.2
   ],
   [
    7,
    47.5,
    8.8
   ],
   [
    10,
    51.4,
    9.8
   ],
   [
    13,
    55,
    10.7
   ],
   [
    16,
    58.4,
    11.4
   ],
   [
    19,
    61.9,
    12.2
   ]
  ],
  "expressiveness": [
   [
    0,
    43.7,
    7.3
   ],
   [
    7,
    49.8,
    9.2
   ],
   [
    10,
    54.9,
    11
   ],
   [
    13,
    58.5,
    12.1
   ],
   [
    16,
    60.5,
    12.6
   ],
   [
    19,
    62.2,
    13
   ]
  ],
  "extraversion": [
   [
    0,
    43.3,
    7.5
   ],
   [
    7,
    51.7,
    10.6
   ],
   [
    10,
    56.9,
    12.1
   ],
   [
    13,
    60.5,
    12.8
   ],
   [
    16,
    63,
    13.1
   ],
   [
    19,
    65,
    13.3
   ]
  ],
  "height": [
   [
    0,
    66.6,
    11.1
   ],
   [
    7,
    68.1,
    11.6
   ],
   [
    10,
    69,
    11.9
   ],
   [
    13,
    69.6,
    12
   ],
   [
    16,
    70,
    12.1
   ],
   [
    19,
    70.3,
    12.2
   ]
  ],
  "intelligence": [
   [
    0,
    43.4,
    7.4
   ],
   [
    7,
    48.3,
    9.1
   ],
   [
    10,
    54,
    10.4
   ],
   [
    13,
    59,
    11.6
   ],
   [
    16,
    62.9,
    12.2
   ],
   [
    19,
    65.6,
    12.6
   ]
  ],
  "language": [
   [
    0,
    43.7,
    7.6
   ],
   [
    7,
    53.2,
    11.5
   ],
   [
    10,
    59.9,
    12.8
   ],
   [
    13,
    64.6,
    13.3
   ],
   [
    16,
    67.3,
    13.4
   ],
   [
    19,
    69.2,
    13.3
   ]
  ],
  "leadership": [
   [
    0,
    43.3,
    7.3
   ],
   [
    7,
    49.6,
    9.3
   ],
   [
    10,
    54.1,
    10.4
   ],
   [
    13,
    57.6,
    11.1
   ],
   [
    16,
    60.7,
    11.8
   ],
   [
    19,
    63,
    12.3
   ]
  ],
  "learning": [
   [
    0,
    43.4,
    7.5
   ],
   [
    7,
    50.4,
    10
   ],
   [
    10,
    57.7,
    12
   ],
   [
    13,
    62.4,
    12.8
   ],
   [
    16,
    65.6,
    13.1
   ],
   [
    19,
    67.7,
    13.2
   ]
  ],
  "looks": [
   [
    0,
    54.3,
    9.1
   ],
   [
    7,
    58.8,
    10.3
   ],
   [
    10,
    61.4,
    11
   ],
   [
    13,
    63.2,
    11.3
   ],
   [
    16,
    65.1,
    11.9
   ],
   [
    19,
    66.3,
    12.2
   ]
  ],
  "math_science": [
   [
    0,
    43.4,
    7.4
   ],
   [
    7,
    49.5,
    9.9
   ],
   [
    10,
    56.5,
    11.7
   ],
   [
    13,
    61.4,
    12.7
   ],
   [
    16,
    64.6,
    13
   ],
   [
    19,
    66.9,
    13.1
   ]
  ],
  "memory": [
   [
    0,
    43.4,
    7.4
   ],
   [
    7,
    49.7,
    9.4
   ],
   [
    10,
    56.1,
    11.3
   ],
   [
    13,
    61.3,
    12.3
   ],
   [
    16,
    64.7,
    12.7
   ],
   [
    19,
    66.9,
    12.8
   ]
  ],
  "musicality": [
   [
    0,
    43.5,
    7.4
   ],
   [
    7,
    50.5,
    10
   ],
   [
    10,
    54.9,
    11.1
   ],
   [
    13,
    58.7,
    12.2
   ],
   [
    16,
    60.5,
    12.7
   ],
   [
    19,
    62,
    13
   ]
  ],
  "physique": [
   [
    0,
    43.3,
    7.4
   ],
   [
    7,
    50.3,
    9.5
   ],
   [
    10,
    54.7,
    10.5
   ],
   [
    13,
    57.8,
    11.5
   ],
   [
    16,
    60.1,
    12.1
   ],
   [
    19,
    61.6,
    12.6
   ]
  ],
  "planning": [
   [
    0,
    43.4,
    7.3
   ],
   [
    7,
    47.6,
    8.9
   ],
   [
    10,
    51.6,
    9.9
   ],
   [
    13,
    55.7,
    10.8
   ],
   [
    16,
    59.7,
    11.8
   ],
   [
    19,
    63.2,
    12.4
   ]
  ],
  "reasoning": [
   [
    0,
    43.6,
    7.4
   ],
   [
    7,
    49.3,
    9.4
   ],
   [
    10,
    56.2,
    11
   ],
   [
    13,
    61.7,
    12.2
   ],
   [
    16,
    65.4,
    12.7
   ],
   [
    19,
    67.8,
    12.9
   ]
  ],
  "resilience": [
   [
    0,
    43.6,
    7.4
   ],
   [
    7,
    49.3,
    9.3
   ],
   [
    10,
    54.1,
    10.5
   ],
   [
    13,
    58.6,
    11.4
   ],
   [
    16,
    62.4,
    12.2
   ],
   [
    19,
    65.3,
    12.6
   ]
  ],
  "sensitivity": [
   [
    0,
    43.8,
    7.4
   ],
   [
    7,
    50.6,
    9.7
   ],
   [
    10,
    55.5,
    11.2
   ],
   [
    13,
    60.4,
    12.2
   ],
   [
    16,
    63.6,
    12.7
   ],
   [
    19,
    66.1,
    12.9
   ]
  ],
  "singing": [
   [
    0,
    43.7,
    7.5
   ],
   [
    7,
    49.5,
    9.4
   ],
   [
    10,
    53.8,
    11.1
   ],
   [
    13,
    57.2,
    12.2
   ],
   [
    16,
    59.2,
    12.8
   ],
   [
    19,
    61,
    13.3
   ]
  ],
  "stamina": [
   [
    0,
    43.3,
    7.4
   ],
   [
    7,
    52.5,
    10.2
   ],
   [
    10,
    58.4,
    11.8
   ],
   [
    13,
    62.3,
    12.6
   ],
   [
    16,
    64.2,
    12.9
   ],
   [
    19,
    65.4,
    13.1
   ]
  ],
  "strategy": [
   [
    0,
    43.3,
    7.3
   ],
   [
    7,
    47.5,
    8.8
   ],
   [
    10,
    52.1,
    10.1
   ],
   [
    13,
    56.2,
    11.1
   ],
   [
    16,
    59.8,
    11.7
   ],
   [
    19,
    63.1,
    12.2
   ]
  ],
  "willpower": [
   [
    0,
    43.7,
    7.5
   ],
   [
    7,
    49.4,
    9.2
   ],
   [
    10,
    53.4,
    10.4
   ],
   [
    13,
    57.9,
    11.7
   ],
   [
    16,
    60.6,
    12.4
   ],
   [
    19,
    62.9,
    12.8
   ]
  ]
 },
 "MILESTONES": {
  "before_elementary": [
   "Before elementary school (age 7)",
   [
    [
     "Basic physical activity and motor skills",
     [
      "stamina",
      "athleticism"
     ],
     "avg"
    ],
    [
     "Self-care and daily habits",
     [
      "constitution",
      "looks",
      "execution"
     ],
     "avg"
    ],
    [
     "Understanding language and expressing yourself",
     [
      "language",
      "expressiveness"
     ],
     "avg"
    ],
    [
     "Numbers, shapes, colours and basic concepts",
     [
      "math_science",
      "intelligence"
     ],
     "avg"
    ],
    [
     "Recognizing feelings and playing with friends",
     [
      "sensitivity",
      "communication"
     ],
     "avg"
    ],
    [
     "Following simple rules and self-control",
     [
      "willpower"
     ],
     "avg"
    ],
    [
     "Varied experience in music, art and movement",
     [
      "musicality",
      "creativity",
      "dance"
     ],
     "avg"
    ]
   ]
  ],
  "before_middle": [
   "Before middle school (age 13)",
   [
    [
     "Basic fitness and body control",
     [
      "stamina",
      "athleticism"
     ],
     "avg"
    ],
    [
     "Exploring a talent in singing, dance, music or art",
     [
      "singing",
      "dance",
      "musicality",
      "acting",
      "creativity"
     ],
     "best"
    ],
    [
     "Solid elementary math and language",
     [
      "math_science",
      "language"
     ],
     "avg"
    ],
    [
     "Logical thinking and problem solving",
     [
      "reasoning",
      "intelligence"
     ],
     "avg"
    ],
    [
     "Foundations of self-directed learning",
     [
      "learning",
      "willpower"
     ],
     "avg"
    ],
    [
     "Friendships and social communication",
     [
      "communication",
      "sensitivity"
     ],
     "avg"
    ],
    [
     "Managing emotions and coping with stress",
     [
      "resilience"
     ],
     "avg"
    ],
    [
     "Time management and basic self-care",
     [
      "planning",
      "constitution"
     ],
     "avg"
    ]
   ]
  ],
  "before_high": [
   "Before high school (age 16)",
   [
    [
     "Physical ability and health habits",
     [
      "stamina",
      "constitution"
     ],
     "avg"
    ],
    [
     "Aptitude in the arts or a specialist field",
     [
      "looks",
      "height",
      "physique",
      "stamina",
      "athleticism",
      "constitution",
      "singing",
      "dance",
      "musicality",
      "acting",
      "expressiveness",
      "creativity",
      "intelligence",
      "reasoning",
      "math_science",
      "language",
      "memory",
      "learning",
      "courage",
      "resilience",
      "willpower",
      "sensitivity",
      "extraversion",
      "charisma",
      "communication",
      "leadership",
      "strategy",
      "planning",
      "execution",
      "adaptability"
     ],
     "best"
    ],
    [
     "Core middle-school subjects",
     [
      "math_science",
      "language",
      "memory"
     ],
     "avg"
    ],
    [
     "Logical and critical thinking",
     [
      "reasoning"
     ],
     "avg"
    ],
    [
     "Self-directed and advanced learning",
     [
      "learning",
      "willpower"
     ],
     "avg"
    ],
    [
     "Relationships and communication",
     [
      "communication"
     ],
     "avg"
    ],
    [
     "Leadership and teamwork",
     [
      "leadership"
     ],
     "avg"
    ],
    [
     "Setting long-term goals and following through",
     [
      "planning",
      "execution"
     ],
     "avg"
    ],
    [
     "Exploring careers and aptitudes",
     [
      "strategy",
      "adaptability"
     ],
     "avg"
    ]
   ]
  ],
  "before_university": [
   "Before university (age 19)",
   [
    [
     "Managing your own health and fitness",
     [
      "constitution",
      "stamina"
     ],
     "avg"
    ],
    [
     "Expertise in the arts, sports or academics",
     [
      "looks",
      "height",
      "physique",
      "stamina",
      "athleticism",
      "constitution",
      "singing",
      "dance",
      "musicality",
      "acting",
      "expressiveness",
      "creativity",
      "intelligence",
      "reasoning",
      "math_science",
      "language",
      "memory",
      "learning",
      "courage",
      "resilience",
      "willpower",
      "sensitivity",
      "extraversion",
      "charisma",
      "communication",
      "leadership",
      "strategy",
      "planning",
      "execution",
      "adaptability"
     ],
     "best"
    ],
    [
     "Core high-school subjects",
     [
      "math_science",
      "language",
      "memory"
     ],
     "avg"
    ],
    [
     "Research skills for university-level study",
     [
      "reasoning",
      "learning"
     ],
     "avg"
    ],
    [
     "A portfolio or real achievements in a field",
     [],
     "award"
    ],
    [
     "Social communication and working in organizations",
     [
      "communication",
      "leadership"
     ],
     "avg"
    ],
    [
     "Money sense and managing daily life",
     [
      "planning"
     ],
     "avg"
    ],
    [
     "Making decisions on your own",
     [
      "willpower",
      "courage"
     ],
     "avg"
    ],
    [
     "A plan for university and work",
     [
      "strategy",
      "planning"
     ],
     "avg"
    ]
   ]
  ]
 },
 "STAGES": [
  "kinder",
  "elementary",
  "middle",
  "high",
  "university"
 ],
 "STAGE_LABELS": {
  "kinder": "Kindergarten",
  "elementary": "Elementary",
  "middle": "Middle school",
  "high": "High school",
  "university": "University"
 },
 "STAGE_TITLES": {
  "kinder": "Where do you spend your days before school?",
  "elementary": "Which elementary school?",
  "middle": "Which middle school?",
  "high": "Which high school?"
 },
 "ADMISSION_LABELS": {
  "open": "Open admission",
  "assigned": "Assigned",
  "lottery": "Lottery",
  "selective": "Selective",
  "audition": "Audition / tryout"
 },
 "ARTS_KEYS": [
  "singing",
  "dance",
  "musicality",
  "acting",
  "creativity"
 ],
 "SCHOOLS": [
  {
   "key": "kg_english",
   "stage": "kinder",
   "name": "English kindergarten",
   "kind": "Private English academy (yeong-yu)",
   "desc": "Native-speaker teachers and an all-English day. Monthly fees that many parents compare to university tuition.",
   "arrive": "Every morning a van takes you to a building where only English is allowed. By five, you sing songs your parents can't follow.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 60,
   "cost": -15,
   "effects": {
    "language": 7,
    "learning": 2,
    "happiness": -3
   },
   "flags": [
    "english_kg"
   ],
   "outcomes": false,
   "acad": 1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "kg_public",
   "stage": "kinder",
   "name": "Public kindergarten",
   "kind": "Public",
   "desc": "Low fees and well-trained teachers, so popular ones fill up by lottery.",
   "arrive": "Your name is drawn. You get a name tag and a cubby with a duck sticker on it.",
   "admission": "lottery",
   "chance": 0.4,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -1,
   "effects": {
    "communication": 3,
    "extraversion": 2,
    "happiness": 3
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "kg_private",
   "stage": "kinder",
   "name": "Private kindergarten",
   "kind": "Private",
   "desc": "The most common choice: a neighbourhood kindergarten with a bus, a uniform and a busy calendar of events.",
   "arrive": "A yellow bus, a tiny uniform, and a recital every season that your parents film from the back row.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -5,
   "effects": {
    "communication": 2,
    "creativity": 2,
    "happiness": 3
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "kg_daycare",
   "stage": "kinder",
   "name": "Daycare centre (eorinijip)",
   "kind": "Daycare",
   "desc": "Long hours that fit working parents' schedules.",
   "arrive": "You're often the last one picked up, so you and the teacher become good friends.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "relationships": 2,
    "extraversion": 3,
    "adaptability": 2
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "kg_home",
   "stage": "kinder",
   "name": "Stay home with grandparents",
   "kind": "Family care",
   "desc": "No fees, lots of snacks, and someone who tells you stories from the old days.",
   "arrive": "Your grandmother takes you to the market every morning. Every vendor knows your name.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 6,
    "sensitivity": 3,
    "happiness": 2,
    "extraversion": -2
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "kg_tiny",
   "stage": "kinder",
   "name": "Tiny local kindergarten",
   "kind": "Shrinking neighbourhood",
   "desc": "One class, six children, and a teacher who knows everyone's grandmother. Each year there are fewer new faces.",
   "arrive": "Six kids, one room, one teacher. When one of you is sick, the whole class notices.",
   "admission": "open",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -1,
   "effects": {
    "relationships": 4,
    "happiness": 4,
    "sensitivity": 2,
    "extraversion": -1
   },
   "flags": [
    "tiny_kg"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "el_public",
   "stage": "elementary",
   "name": "Neighbourhood public elementary",
   "kind": "Public · assigned by address",
   "desc": "Where almost everyone goes: the school your address assigns you to, a short walk from home.",
   "arrive": "On the first school day in March, you walk in with a backpack bigger than you are.",
   "admission": "assigned",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 3,
    "career": 2,
    "extraversion": 1
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "el_private",
   "stage": "elementary",
   "name": "Private elementary school",
   "kind": "Private · lottery",
   "desc": "Only a few exist, and they're expensive: English every day, school buses, long after-school programs. Places are drawn by lottery.",
   "arrive": "Your name is drawn. A blazer, a school bus, and English class every single morning.",
   "admission": "lottery",
   "chance": 0.3,
   "visible": false,
   "requires": false,
   "min_money": 60,
   "cost": -12,
   "effects": {
    "language": 4,
    "career": 4,
    "learning": 2
   },
   "flags": [
    "private_elem"
   ],
   "outcomes": false,
   "acad": 1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "el_hakgun",
   "stage": "elementary",
   "name": "Move to a school-district neighbourhood",
   "kind": "Public · hakgun area",
   "desc": "Your parents move to an area known for its schools and academies (hakgun). Rent is higher; so is the pressure.",
   "arrive": "New apartment, new school, and more academy signs on one street than you can count.",
   "admission": "assigned",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 50,
   "cost": -10,
   "effects": {
    "career": 4,
    "learning": 2,
    "happiness": -2,
    "relationships": -1
   },
   "flags": [
    "hakgun"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "el_small",
   "stage": "elementary",
   "name": "Small school at risk of closure",
   "kind": "Public · shrinking neighbourhood",
   "desc": "Fewer than ten children per grade. Classes mix ages, teachers know you by name, and the school's future is uncertain.",
   "arrive": "Your whole grade fits around two tables. The teacher has time for every question you ask.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 4,
    "happiness": 4,
    "learning": 3,
    "extraversion": -2
   },
   "flags": [
    "small_school"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "el_alternative",
   "stage": "elementary",
   "name": "Alternative school",
   "kind": "Private · alternative",
   "desc": "Project-based learning, gardening, long walks. Some alternative schools aren't officially accredited, so students may need a qualification exam later.",
   "arrive": "You learn fractions by cooking and science in the school garden.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 35,
   "cost": -8,
   "effects": {
    "creativity": 5,
    "happiness": 5,
    "adaptability": 3,
    "career": -3
   },
   "flags": [
    "alt_school"
   ],
   "outcomes": false,
   "acad": -1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_lottery",
   "stage": "middle",
   "name": "Neighbourhood middle school",
   "kind": "Assigned by lottery",
   "desc": "You don't get to pick: a lottery assigns you to a school near home. It could be public or private, co-ed or single-sex.",
   "arrive": "",
   "admission": "assigned",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {},
   "flags": [],
   "outcomes": true,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_public",
   "stage": "middle",
   "name": "Public middle school",
   "kind": "Assigned by lottery",
   "desc": "",
   "arrive": "The lottery sends you to a public co-ed school ten minutes from home. Familiar faces from elementary, plus a few hundred new ones.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 2,
    "career": 2
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_private_rep",
   "stage": "middle",
   "name": "Private middle school with a strong reputation",
   "kind": "Assigned by lottery",
   "desc": "",
   "arrive": "The lottery sends you to an old private single-sex school with strict uniform rules and a strong academic record. Neighbours congratulate your parents.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "career": 4,
    "willpower": 2,
    "happiness": -1
   },
   "flags": [
    "single_sex"
   ],
   "outcomes": false,
   "acad": 1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_small",
   "stage": "middle",
   "name": "Small middle school",
   "kind": "Assigned by lottery",
   "desc": "",
   "arrive": "The lottery sends you to a small school up the hill: two classes per grade, and everyone knows everyone.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 4,
    "happiness": 2,
    "learning": 1
   },
   "flags": [],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_girls",
   "stage": "middle",
   "name": "Girls' middle school",
   "kind": "Lottery preference · single-sex",
   "desc": "You can put a single-sex school first on the lottery form; nearby ones usually have room. No boys in class.",
   "arrive": "A girls' middle school: no boys in the hallways, fierce friendships, and very loud sports days.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 2,
    "career": 2
   },
   "flags": [
    "single_sex"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_boys",
   "stage": "middle",
   "name": "Boys' middle school",
   "kind": "Lottery preference · single-sex",
   "desc": "You can put a single-sex school first on the lottery form; nearby ones usually have room. No girls in class.",
   "arrive": "A boys' middle school: football at every break, a lot of noise, and friendships built on teasing.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "relationships": 2,
    "career": 2
   },
   "flags": [
    "single_sex"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_international",
   "stage": "middle",
   "name": "International middle school",
   "kind": "Selective · documents + lottery",
   "desc": "Only a handful exist nationwide. Some classes in English, students from all over the city.",
   "arrive": "Half your classes are in English, and your classmates come from every corner of the city.",
   "admission": "lottery",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 40,
   "cost": -6,
   "effects": {
    "language": 6,
    "communication": 3,
    "career": 5,
    "happiness": -1
   },
   "flags": [
    "intl_middle"
   ],
   "outcomes": false,
   "acad": 2,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_arts",
   "stage": "middle",
   "name": "Arts middle school",
   "kind": "Audition",
   "desc": "Music, dance or fine art from day one. Private lessons on top of tuition make it one of the most expensive paths.",
   "arrive": "You pass the audition. Mornings are regular classes; afternoons belong to the practice room.",
   "admission": "audition",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 55,
   "cost": -14,
   "effects": "fn",
   "flags": [
    "arts_middle"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 0,
   "sci": 0,
   "arts": 5,
   "ath": 0
  },
  {
   "key": "mid_athlete",
   "stage": "middle",
   "name": "Student-athlete on a school team",
   "kind": "Tryout",
   "desc": "A regular middle school, but your afternoons belong to a school sports team. You're still expected to keep up in class.",
   "arrive": "You make the team. Morning drills, afternoon training, tournaments on weekends.",
   "admission": "audition",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -3,
   "effects": {
    "athleticism": 5,
    "stamina": 6,
    "physique": 3,
    "willpower": 2,
    "career": -3
   },
   "flags": [
    "student_athlete"
   ],
   "outcomes": false,
   "acad": -2,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 5
  },
  {
   "key": "mid_abroad",
   "stage": "middle",
   "name": "Early study abroad",
   "kind": "Family decision",
   "desc": "You move abroad with one parent for English-language schooling while the other stays in Korea to pay for it — a so-called 'wild goose family'.",
   "arrive": "Three years in a new country. By the time you come back for high school, English comes easier than some Korean exam words.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 70,
   "cost": -20,
   "effects": {
    "language": 10,
    "adaptability": 5,
    "extraversion": 2,
    "relationships": -7,
    "happiness": -2
   },
   "flags": [
    "early_abroad"
   ],
   "outcomes": false,
   "acad": 1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "mid_alternative",
   "stage": "middle",
   "name": "Alternative school",
   "kind": "Private · alternative",
   "desc": "Small classes, projects instead of exams, and a lot of time outdoors.",
   "arrive": "You build a boat with your class and actually sail it, badly.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 35,
   "cost": -8,
   "effects": {
    "creativity": 4,
    "happiness": 4,
    "communication": 2,
    "career": -3
   },
   "flags": [
    "alt_school"
   ],
   "outcomes": false,
   "acad": -1,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_gifted",
   "stage": "high",
   "name": "Science academy for the gifted",
   "kind": "Special-purpose · multi-stage selection",
   "desc": "Only a handful exist, each recruiting nationwide. Research projects instead of exam drills, and many graduates go on to science & technology institutes.",
   "arrive": "You're in. Your new classmates solved olympiad problems for fun in middle school. So did you.",
   "admission": "selective",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "math_science": 8,
    "reasoning": 6,
    "learning": 3,
    "career": 10,
    "happiness": -3
   },
   "flags": [
    "gifted_school"
   ],
   "outcomes": false,
   "acad": 6,
   "record": -5,
   "sci": 10,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_science",
   "stage": "high",
   "name": "Science high school",
   "kind": "Special-purpose · interview",
   "desc": "Advanced math and science, dorm life, and many students heading for science & technology institutes.",
   "arrive": "Dorm curfew at midnight, lab reports until one. You've never felt more at home.",
   "admission": "selective",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -3,
   "effects": {
    "math_science": 6,
    "reasoning": 4,
    "career": 8,
    "happiness": -3
   },
   "flags": [
    "science_hs"
   ],
   "outcomes": false,
   "acad": 5,
   "record": -4,
   "sci": 6,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_language",
   "stage": "high",
   "name": "Foreign language / international high school",
   "kind": "Special-purpose · English grade + interview",
   "desc": "Language majors, debate clubs, and a reputation for sending students to top universities.",
   "arrive": "Your homeroom switches between three languages before lunch.",
   "admission": "selective",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 40,
   "cost": -9,
   "effects": {
    "language": 7,
    "communication": 3,
    "career": 7,
    "happiness": -3
   },
   "flags": [
    "language_hs"
   ],
   "outcomes": false,
   "acad": 4,
   "record": -3,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_jasago",
   "stage": "high",
   "name": "Autonomous private high school (jasago)",
   "kind": "Private · interview",
   "desc": "Private schools with their own curriculum and much higher tuition than a general high school.",
   "arrive": "Uniform blazer, self-study hall until ten at night, and classmates who already planned their university applications.",
   "admission": "selective",
   "chance": "fn",
   "visible": false,
   "requires": false,
   "min_money": 55,
   "cost": -12,
   "effects": {
    "career": 8,
    "willpower": 3,
    "happiness": -4
   },
   "flags": [
    "jasago"
   ],
   "outcomes": false,
   "acad": 4,
   "record": -3,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_arts",
   "stage": "high",
   "name": "Arts high school",
   "kind": "Special-purpose · audition",
   "desc": "Music, dance, fine art, acting or film. Practice rooms open until late.",
   "arrive": "You pass the audition. Your locker is next to someone who's already been on TV.",
   "admission": "audition",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 45,
   "cost": -10,
   "effects": "fn",
   "flags": [
    "arts_hs"
   ],
   "outcomes": false,
   "acad": -2,
   "record": 0,
   "sci": 0,
   "arts": 6,
   "ath": 0
  },
  {
   "key": "hs_sports",
   "stage": "high",
   "name": "Sports high school",
   "kind": "Special-purpose · tryout",
   "desc": "Training twice a day, competitions on weekends, and a path toward pro teams or sports programs at university.",
   "arrive": "You make the cut. Your alarm is set for 5:30 for the next three years.",
   "admission": "audition",
   "chance": "fn",
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -3,
   "effects": {
    "athleticism": 6,
    "stamina": 6,
    "physique": 4,
    "courage": 2,
    "career": 2
   },
   "flags": [
    "sports_hs"
   ],
   "outcomes": false,
   "acad": -5,
   "record": 0,
   "sci": 0,
   "arts": 0,
   "ath": 6
  },
  {
   "key": "hs_meister",
   "stage": "high",
   "name": "Meister high school",
   "kind": "Special-purpose · interview",
   "desc": "Tuition-free schools tied to specific industries — shipbuilding, machinery, software — with company partnerships for jobs after graduation.",
   "arrive": "Safety boots, a workshop the size of a gym, and a company visit in your first month.",
   "admission": "selective",
   "chance": "fn",
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "execution": 5,
    "planning": 3,
    "math_science": 2,
    "career": 7
   },
   "flags": [
    "meister"
   ],
   "outcomes": false,
   "acad": -6,
   "record": 2,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_vocational",
   "stage": "high",
   "name": "Specialized vocational high school",
   "kind": "Specialized · open",
   "desc": "What used to be called 'vocational' (silupgye) schools: business, design, cooking, IT and more, with certifications and job placement.",
   "arrive": "You pick a major at sixteen and earn your first certificate by the end of the year.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -1,
   "effects": {
    "execution": 3,
    "adaptability": 3,
    "career": 4,
    "happiness": 2
   },
   "flags": [
    "vocational"
   ],
   "outcomes": false,
   "acad": -6,
   "record": 4,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_general",
   "stage": "high",
   "name": "General high school",
   "kind": "Academic track · assigned by lottery",
   "desc": "The academic track most students take. You rank several schools you'd like; a computer lottery decides.",
   "arrive": "The lottery gives you your second choice. Self-study hall, mock exams every few months, and three years pointed at one test.",
   "admission": "assigned",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "career": 3
   },
   "flags": [
    "general_hs"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 2,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_girls",
   "stage": "high",
   "name": "Girls' high school",
   "kind": "Academic track · single-sex · lottery",
   "desc": "A general high school for girls only: the same curriculum and self-study hall, no boys in class.",
   "arrive": "A girls' high school. Self-study hall until ten, snacks passed down the rows, and a class group chat that never sleeps.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "career": 3
   },
   "flags": [
    "general_hs",
    "single_sex"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 2,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_boys",
   "stage": "high",
   "name": "Boys' high school",
   "kind": "Academic track · single-sex · lottery",
   "desc": "A general high school for boys only: the same curriculum and self-study hall, no girls in class.",
   "arrive": "A boys' high school. Self-study hall until ten, football at lunch, and a lot of instant noodles.",
   "admission": "assigned",
   "chance": null,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "career": 3
   },
   "flags": [
    "general_hs",
    "single_sex"
   ],
   "outcomes": false,
   "acad": 0,
   "record": 2,
   "sci": 0,
   "arts": 0,
   "ath": 0
  },
  {
   "key": "hs_leave",
   "stage": "high",
   "name": "Leave school, take the qualification exam",
   "kind": "Out of school",
   "desc": "Study on your own — or work, or train — and take the geomjeong-gosi exam to earn a high school diploma.",
   "arrive": "No bell, no uniform. Some days that's freedom; some days it's very quiet.",
   "admission": "open",
   "chance": null,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "happiness": 3,
    "adaptability": 4,
    "execution": 2,
    "career": -6,
    "relationships": -3
   },
   "flags": [
    "out_of_school"
   ],
   "outcomes": false,
   "acad": -2,
   "record": -10,
   "sci": 0,
   "arts": 0,
   "ath": 0
  }
 ],
 "UNIVERSITIES": [
  {
   "key": "uni_seoul_national",
   "name": "Top national university",
   "kind": "National · Seoul",
   "desc": "The country's best-known national university. Tuition is low; Seoul rent is not.",
   "score": "academic",
   "cutoff": 90,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -7,
   "effects": {
    "career": 14,
    "happiness": 2
   },
   "flags": [
    "went_to_seoul",
    "left_home",
    "top_uni"
   ]
  },
  {
   "key": "uni_medical",
   "name": "Medical school",
   "kind": "Medicine · six years",
   "desc": "The most competitive admissions in the country. Six years of study, then internship and residency.",
   "score": "academic",
   "cutoff": 97,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -10,
   "effects": {
    "career": 16,
    "happiness": -3,
    "health": -2
   },
   "flags": [
    "medical",
    "left_home"
   ]
  },
  {
   "key": "uni_medical_local",
   "name": "Regional medical school (local-student track)",
   "kind": "Medicine · home region",
   "desc": "Regional medical schools reserve part of their places for students who went to high school in the region.",
   "score": "academic",
   "cutoff": 95,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -8,
   "effects": {
    "career": 16,
    "happiness": -3,
    "health": -2
   },
   "flags": [
    "medical",
    "stayed_home"
   ]
  },
  {
   "key": "uni_institute",
   "name": "Science & technology institute (gwagiwon)",
   "kind": "Science & engineering",
   "desc": "Research-focused institutes with generous scholarships, lots of classes in English, and labs that never close.",
   "score": "science",
   "cutoff": 85,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "math_science": 5,
    "reasoning": 4,
    "career": 12,
    "happiness": -2
   },
   "flags": [
    "institute",
    "left_home"
   ]
  },
  {
   "key": "uni_seoul_top",
   "name": "Top private university in Seoul",
   "kind": "Private · Seoul",
   "desc": "Famous names, huge alumni networks, high tuition — plus Seoul rent.",
   "score": "academic",
   "cutoff": 82,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -14,
   "effects": {
    "career": 12,
    "relationships": 2
   },
   "flags": [
    "went_to_seoul",
    "left_home"
   ]
  },
  {
   "key": "uni_seoul_mid",
   "name": "Private university in Seoul",
   "kind": "Private · Seoul",
   "desc": "Not the most famous names, but it's Seoul — where many big companies are based.",
   "score": "academic",
   "cutoff": 68,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -13,
   "effects": {
    "career": 9
   },
   "flags": [
    "went_to_seoul",
    "left_home"
   ]
  },
  {
   "key": "uni_womens_top",
   "name": "Top women's university in Seoul",
   "kind": "Private · Seoul · women only",
   "desc": "One of the oldest and most selective women's universities in the country, with alumni everywhere from finance to government.",
   "score": "academic",
   "cutoff": 74,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -14,
   "effects": {
    "career": 10,
    "leadership": 3
   },
   "flags": [
    "went_to_seoul",
    "left_home",
    "womens_uni"
   ]
  },
  {
   "key": "uni_womens",
   "name": "Women's university in Seoul (lower cutoff)",
   "kind": "Private · Seoul · women only",
   "desc": "One of Seoul's smaller women's universities: easier to get into, still a Seoul degree, close classes and a loyal alumni network.",
   "score": "academic",
   "cutoff": 55,
   "visible": true,
   "requires": false,
   "min_money": 0,
   "cost": -12,
   "effects": {
    "career": 7,
    "leadership": 2
   },
   "flags": [
    "went_to_seoul",
    "left_home",
    "womens_uni"
   ]
  },
  {
   "key": "uni_education",
   "name": "National university of education (gyodae)",
   "kind": "Teacher training · home region",
   "desc": "Trains elementary school teachers. A stable path — if you pass the teacher employment exam afterward.",
   "score": "teacher",
   "cutoff": 73,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -4,
   "effects": {
    "communication": 3,
    "sensitivity": 2,
    "career": 8
   },
   "flags": [
    "gyodae",
    "stayed_home"
   ]
  },
  {
   "key": "uni_military",
   "name": "Military academy",
   "kind": "Officer training",
   "desc": "No tuition, with room and board covered — in exchange for years of service as an officer after graduation.",
   "score": "military",
   "cutoff": 77,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": 0,
   "effects": {
    "stamina": 5,
    "willpower": 4,
    "leadership": 5,
    "career": 8,
    "happiness": -2
   },
   "flags": [
    "military_academy",
    "left_home"
   ]
  },
  {
   "key": "uni_flagship",
   "name": "Regional flagship national university",
   "kind": "National · home region",
   "desc": "The region's leading public university: low tuition, a strong local reputation, and you can live at home.",
   "score": "academic",
   "cutoff": 65,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -3,
   "effects": {
    "career": 8
   },
   "flags": [
    "regional_national",
    "stayed_home"
   ]
  },
  {
   "key": "uni_capital",
   "name": "Private university in the capital area",
   "kind": "Private · Gyeonggi / Incheon",
   "desc": "Close enough to Seoul for internships, a bit cheaper to live near.",
   "score": "academic",
   "cutoff": 54,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -12,
   "effects": {
    "career": 6
   },
   "flags": [
    "capital_area",
    "left_home"
   ]
  },
  {
   "key": "uni_regional_private",
   "name": "Regional private university",
   "kind": "Private · home region",
   "desc": "Many majors to choose from, and growing worries about falling enrolment.",
   "score": "academic",
   "cutoff": 40,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -9,
   "effects": {
    "career": 4
   },
   "flags": [
    "regional_private",
    "stayed_home"
   ]
  },
  {
   "key": "uni_junior",
   "name": "Junior college",
   "kind": "Two to three years · home region",
   "desc": "Hands-on programs — cooking, mechanics, beauty, IT, early childhood education — built to get you working fast.",
   "score": "academic",
   "cutoff": 22,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -6,
   "effects": {
    "execution": 4,
    "career": 5
   },
   "flags": [
    "junior_college",
    "stayed_home"
   ]
  },
  {
   "key": "uni_arts_national",
   "name": "National arts university",
   "kind": "National · Seoul · audition",
   "desc": "The country's most selective arts school: music, theatre, film, dance and fine art, decided almost entirely by auditions and portfolios. Low tuition.",
   "score": "arts",
   "cutoff": 90,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -6,
   "effects": "fn",
   "flags": [
    "arts_uni",
    "arts_national",
    "went_to_seoul",
    "left_home"
   ]
  },
  {
   "key": "uni_music",
   "name": "Music college in Seoul",
   "kind": "Private · Seoul · audition",
   "desc": "Piano, strings, voice and composition at a Seoul university. Years of private lessons, then one audition.",
   "score": "arts",
   "cutoff": 71,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -18,
   "effects": "fn",
   "flags": [
    "arts_uni",
    "went_to_seoul",
    "left_home"
   ],
   "arts_keys": [
    "musicality",
    "singing"
   ]
  },
  {
   "key": "uni_fine_art",
   "name": "Art college in Seoul (fine art and design)",
   "kind": "Private · Seoul · practical exam",
   "desc": "Painting, sculpture and design at a Seoul university, decided by a timed drawing exam and your portfolio.",
   "score": "arts",
   "cutoff": 69,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -16,
   "effects": "fn",
   "flags": [
    "arts_uni",
    "went_to_seoul",
    "left_home"
   ],
   "arts_keys": [
    "creativity",
    "expressiveness"
   ]
  },
  {
   "key": "uni_performing",
   "name": "Theatre, film and dance in Seoul",
   "kind": "Private · Seoul · audition",
   "desc": "Acting, film-making and dance at a Seoul university: monologues, choreography and a camera test.",
   "score": "arts",
   "cutoff": 69,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -16,
   "effects": "fn",
   "flags": [
    "arts_uni",
    "went_to_seoul",
    "left_home"
   ],
   "arts_keys": [
    "acting",
    "dance",
    "expressiveness"
   ]
  },
  {
   "key": "uni_arts",
   "name": "Arts college outside Seoul",
   "kind": "Audition · outside Seoul",
   "desc": "Music, fine art, theatre or dance at a regional university, decided mostly by a practical exam.",
   "score": "arts",
   "cutoff": 56,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -12,
   "effects": "fn",
   "flags": [
    "arts_uni",
    "left_home"
   ]
  },
  {
   "key": "uni_sports",
   "name": "National sports university",
   "kind": "Athlete admission",
   "desc": "Where the country's competitive athletes study: decided mostly by your competition record and a practical test.",
   "score": "athletic",
   "cutoff": 68,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -9,
   "effects": {
    "athleticism": 3,
    "stamina": 3,
    "career": 6
   },
   "flags": [
    "sports_uni"
   ]
  },
  {
   "key": "uni_sports_seoul",
   "name": "Sports science in Seoul",
   "kind": "Practical test · Seoul",
   "desc": "Physical education and sports science at a Seoul university. Regular students get in through a fitness test — most prepare at a sports-entrance academy — plus their grades.",
   "score": "athletic",
   "cutoff": 74,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -12,
   "effects": {
    "athleticism": 3,
    "stamina": 3,
    "career": 6
   },
   "flags": [
    "sports_uni",
    "went_to_seoul",
    "left_home"
   ]
  },
  {
   "key": "uni_sports_regional",
   "name": "Sports science outside Seoul",
   "kind": "Practical test · outside Seoul",
   "desc": "Sports science, coaching and leisure sports at a regional university. A fitness test and modest grades get you in.",
   "score": "athletic",
   "cutoff": 58,
   "visible": false,
   "requires": true,
   "min_money": 0,
   "cost": -9,
   "effects": {
    "athleticism": 3,
    "stamina": 3,
    "career": 4
   },
   "flags": [
    "sports_uni"
   ]
  },
  {
   "key": "uni_abroad",
   "name": "University abroad",
   "kind": "Overseas",
   "desc": "A different system, a different language, and a very large bill.",
   "score": "academic",
   "cutoff": 66,
   "visible": false,
   "requires": true,
   "min_money": 75,
   "cost": -25,
   "effects": {
    "language": 8,
    "adaptability": 6,
    "career": 9,
    "relationships": -4
   },
   "flags": [
    "studied_abroad",
    "left_home"
   ]
  },
  {
   "key": "uni_open",
   "name": "Open / online university",
   "kind": "Open admission",
   "desc": "Study online or on weekends, at your own pace — often while working.",
   "score": "open",
   "cutoff": 0,
   "visible": false,
   "requires": false,
   "min_money": 0,
   "cost": -2,
   "effects": {
    "career": 3,
    "execution": 2
   },
   "flags": [
    "open_uni",
    "stayed_home"
   ]
  }
 ],
 "UNI_LUCK_SD": 4,
 "UNI_NOISE_SD": 2,
 "UNI_LIMITS": {
  "susi": 6,
  "jeongsi": 3
 },
 "OTHER_PATH_NAMES": {
  "work": "Went straight to work"
 },
 "TRAIT_INFO": [
  [
   "lucky",
   "Lucky",
   "fate",
   5
  ],
  [
   "unlucky",
   "Unlucky",
   "fate",
   5
  ],
  [
   "benefactor",
   "Helping hands",
   "fate",
   8
  ],
  [
   "people_luck",
   "Good people around you",
   "fate",
   10
  ],
  [
   "opportunist",
   "Eye for opportunity",
   "fate",
   15
  ],
  [
   "risk_dodge",
   "Close-call luck",
   "fate",
   15
  ],
  [
   "intuition",
   "Intuition",
   "fate",
   12
  ],
  [
   "clutch",
   "Clutch luck",
   "fate",
   8
  ],
  [
   "wealth_luck",
   "Money luck",
   "fate",
   8
  ],
  [
   "love_luck",
   "Love luck",
   "fate",
   10
  ],
  [
   "positivity",
   "Positivity",
   "mind",
   20
  ],
  [
   "pessimism",
   "Pessimism",
   "mind",
   20
  ],
  [
   "bounce_back",
   "Bounce-back",
   "mind",
   25
  ],
  [
   "self_efficacy",
   "Self-belief",
   "mind",
   25
  ],
  [
   "self_control",
   "Self-control",
   "mind",
   25
  ],
  [
   "competitive",
   "Competitive streak",
   "mind",
   15
  ],
  [
   "curiosity",
   "Curiosity",
   "mind",
   15
  ],
  [
   "perfectionism",
   "Perfectionism",
   "mind",
   15
  ],
  [
   "grit",
   "Grit",
   "mind",
   20
  ],
  [
   "adventurous",
   "Adventurousness",
   "mind",
   15
  ]
 ],
 "TRAIT_ROLL": {
  "lucky": [
   45,
   15
  ],
  "unlucky": [
   40,
   15
  ],
  "benefactor": [
   45,
   15
  ],
  "people_luck": [
   50,
   15
  ],
  "opportunist": [
   45,
   15
  ],
  "risk_dodge": [
   45,
   15
  ],
  "intuition": [
   50,
   15
  ],
  "clutch": [
   50,
   15
  ],
  "wealth_luck": [
   45,
   15
  ],
  "love_luck": [
   50,
   15
  ],
  "positivity": [
   55,
   15
  ],
  "bounce_back": [
   50,
   15
  ],
  "self_efficacy": [
   50,
   12
  ],
  "self_control": [
   50,
   15
  ],
  "competitive": [
   50,
   15
  ],
  "curiosity": [
   55,
   15
  ],
  "perfectionism": [
   45,
   15
  ],
  "grit": [
   50,
   15
  ],
  "adventurous": [
   50,
   15
  ]
 },
 "TRAIT_OBSERVE_AGE": {
  "curiosity": 3,
  "adventurous": 7,
  "competitive": 7,
  "grit": 10,
  "self_control": 10,
  "perfectionism": 10,
  "positivity": 13,
  "pessimism": 13,
  "bounce_back": 13,
  "self_efficacy": 13
 },
 "TRAIT_TEXT": {
  "lucky": [
   "Things keep working out for you, more often than they should. People have started calling you lucky.",
   null
  ],
  "unlucky": [
   "If something can go wrong, it seems to go wrong for you. You've started to expect it.",
   null
  ],
  "benefactor": [
   "Whenever you're stuck, someone seems to show up and help.",
   null
  ],
  "people_luck": [
   "You keep ending up surrounded by good people.",
   null
  ],
  "opportunist": [
   "You have a knack for spotting chances other people walk right past.",
   null
  ],
  "risk_dodge": [
   "You've had more close calls than anyone you know, and walked away from all of them.",
   null
  ],
  "intuition": [
   "Your gut feeling about how things will turn out is usually right.",
   null
  ],
  "clutch": [
   "When it really counts — exams, tryouts, finals — you find something extra.",
   null
  ],
  "wealth_luck": [
   "Money has a way of finding you: raffles, prizes, the right timing.",
   null
  ],
  "love_luck": [
   "People notice you. In that way.",
   null
  ],
  "positivity": [
   "You look on the bright side, even when it's dim.",
   "You rarely expect things to go well."
  ],
  "pessimism": [
   "You brace for the worst, every time.",
   "Worry doesn't stick to you."
  ],
  "bounce_back": [
   "Knock you down and you're up again before anyone expects.",
   "Setbacks stay with you for a long time."
  ],
  "self_efficacy": [
   "You believe you can do hard things — so you try them.",
   "You doubt yourself before you even start."
  ],
  "self_control": [
   "You can say no to what you want now for what you want more.",
   "Temptation usually wins."
  ],
  "competitive": [
   "You hate losing more than you love winning.",
   "Competition just doesn't move you."
  ],
  "curiosity": [
   "You want to know how everything works, and you ask.",
   "You're content with what you already know."
  ],
  "perfectionism": [
   "Nothing you make is ever quite finished in your eyes.",
   "Good enough is good enough for you."
  ],
  "grit": [
   "You keep going long after others have quit.",
   "When it gets boring, you move on."
  ],
  "adventurous": [
   "The riskier the plan, the more you want in.",
   "You prefer the safe road."
  ]
 },
 "ACT_CATS": [
  [
   "body",
   "Body"
  ],
  [
   "arts",
   "Arts"
  ],
  [
   "mind",
   "Mind"
  ],
  [
   "social",
   "Clubs & people"
  ],
  [
   "digital",
   "Online"
  ],
  [
   "work",
   "Work & money"
  ]
 ],
 "BAND_TIME": {
  "A": 4,
  "B": 5,
  "C": 5,
  "D": 4,
  "E": 4
 },
 "HEAVY_SCHOOL_FLAGS": [
  "gifted_school",
  "science_hs",
  "jasago",
  "language_hs",
  "arts_hs",
  "sports_hs",
  "student_athlete"
 ],
 "TIER_MULT": {
  "great": 1.4,
  "ok": 1,
  "poor": 0.6
 },
 "MAX_EVENTS_PER_BAND": 3,
 "ACTIVITIES": [
  {
   "key": "swim",
   "name": "Swimming lessons",
   "desc": "Most kids learn at a sports centre pool. Builds the whole body; takes time.",
   "cat": "body",
   "min_age": 3,
   "max_age": 12,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": 0,
   "train": {
    "stamina": 4,
    "athleticism": 3,
    "constitution": 3
   },
   "other": {},
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "taekwondo",
   "name": "Taekwondo dojang",
   "desc": "A neighbourhood classic: belts, discipline, a van that picks you up. Bumps and bruises included.",
   "cat": "body",
   "min_age": 4,
   "max_age": 15,
   "time": 2,
   "cost": -1,
   "fatigue": 2,
   "stress": 0,
   "train": {
    "athleticism": 4,
    "stamina": 3,
    "courage": 3,
    "willpower": 2
   },
   "other": {},
   "main": "athleticism",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "outdoor_play",
   "name": "Lots of outdoor play",
   "desc": "Free, loud and muddy. Great for body and friends; nothing to show on paper.",
   "cat": "body",
   "min_age": 3,
   "max_age": 10,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "athleticism": 3,
    "stamina": 3,
    "extraversion": 3,
    "adaptability": 2,
    "creativity": 2
   },
   "other": {
    "happiness": 2
   },
   "main": "athleticism",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "sports_club",
   "name": "Sports club",
   "desc": "Football, basketball, badminton. Teammates become friends. Injuries happen.",
   "cat": "body",
   "min_age": 8,
   "max_age": 19,
   "time": 2,
   "cost": -1,
   "fatigue": 2,
   "stress": 0,
   "train": {
    "stamina": 4,
    "athleticism": 4,
    "physique": 3,
    "communication": 2
   },
   "other": {
    "network": 3
   },
   "main": "stamina",
   "tags": [
    "sport",
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "marathon",
   "name": "Long-distance running",
   "desc": "Lonely miles that build lungs and stubbornness. Hard on the knees if you overdo it.",
   "cat": "body",
   "min_age": 14,
   "max_age": 70,
   "time": 1,
   "cost": 0,
   "fatigue": 2,
   "stress": 0,
   "train": {
    "stamina": 5,
    "willpower": 3,
    "resilience": 3,
    "looks": 2
   },
   "other": {
    "grit": 1
   },
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "gym",
   "name": "Gym membership",
   "desc": "Health, strength, a better build — it shows in the mirror. Push too hard and you get hurt.",
   "cat": "body",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": -2,
   "fatigue": 2,
   "stress": -1,
   "train": {
    "stamina": 3,
    "physique": 3,
    "constitution": 2,
    "looks": 3
   },
   "other": {
    "self_efficacy": 1
   },
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "personal_training",
   "name": "Personal training",
   "desc": "Fast results with a coach. Expensive.",
   "cat": "body",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": -6,
   "fatigue": 2,
   "stress": 0,
   "train": {
    "physique": 4,
    "stamina": 3,
    "athleticism": 2,
    "looks": 4
   },
   "other": {},
   "main": "physique",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "yoga",
   "name": "Pilates or yoga",
   "desc": "Calmer body, calmer mind. Classes cost money.",
   "cat": "body",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": -3,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "physique": 2,
    "constitution": 2,
    "resilience": 2,
    "looks": 2
   },
   "other": {},
   "main": "physique",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "jogging",
   "name": "Morning runs",
   "desc": "Out the door before the city wakes up. Free, good for body and mood; shin splints if you overdo it.",
   "cat": "body",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "stamina": 3,
    "constitution": 2,
    "looks": 2
   },
   "other": {
    "happiness": 1
   },
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "hiking",
   "name": "Weekend hiking",
   "desc": "Korea's favourite pastime: a mountain, a thermos, a crowd of hikers in matching jackets.",
   "cat": "body",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "stamina": 3,
    "constitution": 2,
    "resilience": 1
   },
   "other": {
    "happiness": 2
   },
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "swim_adult",
   "name": "Swimming at the public pool",
   "desc": "Laps before work or after. Easy on the joints, good for the whole body.",
   "cat": "body",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": -2,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "stamina": 3,
    "physique": 2,
    "constitution": 2,
    "looks": 1
   },
   "other": {},
   "main": "stamina",
   "tags": [
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "cooking",
   "name": "Cooking for yourself",
   "desc": "Fewer delivery apps, more vegetables. Cheaper and healthier, once you get the hang of it.",
   "cat": "body",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": 1,
   "fatigue": 0,
   "stress": -1,
   "train": {
    "constitution": 2,
    "planning": 1,
    "creativity": 1
   },
   "other": {
    "health": 2
   },
   "main": "constitution",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "library",
   "name": "Library days",
   "desc": "Free books, free air conditioning, and a quiet desk. A year of reading adds up.",
   "cat": "mind",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": -1,
   "train": {
    "language": 3,
    "reasoning": 2,
    "memory": 1
   },
   "other": {
    "curiosity": 1
   },
   "main": "language",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "online_course",
   "name": "Online courses",
   "desc": "Coding, design, a new language — learn whatever you missed, at your own pace.",
   "cat": "mind",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": -1,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "learning": 2,
    "reasoning": 2,
    "execution": 1
   },
   "other": {
    "career": 1
   },
   "main": "learning",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "skincare",
   "name": "Skin care",
   "desc": "A routine that helps you feel put-together. Easy to overspend.",
   "cat": "body",
   "min_age": 16,
   "max_age": 80,
   "time": 0,
   "cost": -2,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "looks": 3
   },
   "other": {
    "self_efficacy": 1
   },
   "main": "looks",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "piano",
   "name": "Piano academy",
   "desc": "Hours on the bench. Builds an ear and patience; costs money every month.",
   "cat": "arts",
   "min_age": 4,
   "max_age": 16,
   "time": 2,
   "cost": -2,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "musicality": 6,
    "memory": 2,
    "willpower": 2
   },
   "other": {},
   "main": "musicality",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "art",
   "name": "Art academy",
   "desc": "Drawing, painting, clay. Imagination grows; parents ask what it's 'for'.",
   "cat": "arts",
   "min_age": 4,
   "max_age": 16,
   "time": 1,
   "cost": -2,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "creativity": 6,
    "expressiveness": 2,
    "sensitivity": 2
   },
   "other": {},
   "main": "creativity",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "music_club",
   "name": "School band or choir",
   "desc": "Concerts, rehearsals, friends. A bad performance stings.",
   "cat": "arts",
   "min_age": 11,
   "max_age": 19,
   "time": 2,
   "cost": -1,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "musicality": 4,
    "singing": 4,
    "expressiveness": 2
   },
   "other": {
    "network": 2
   },
   "main": "fn",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "dance_crew",
   "name": "Dance crew",
   "desc": "Practice rooms, mirrors, sore ankles, and the best feeling on stage.",
   "cat": "arts",
   "min_age": 11,
   "max_age": 19,
   "time": 2,
   "cost": -1,
   "fatigue": 2,
   "stress": 1,
   "train": {
    "dance": 6,
    "stamina": 2,
    "expressiveness": 2
   },
   "other": {
    "network": 2,
    "self_efficacy": 1
   },
   "main": "dance",
   "tags": [
    "club",
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "drama_club",
   "name": "Drama club",
   "desc": "Lines to learn, nerves to beat. Stage fright is real.",
   "cat": "arts",
   "min_age": 11,
   "max_age": 19,
   "time": 2,
   "cost": 0,
   "fatigue": 1,
   "stress": 1,
   "train": {
    "acting": 6,
    "expressiveness": 3,
    "courage": 2
   },
   "other": {
    "network": 2
   },
   "main": "acting",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "photography",
   "name": "Photography",
   "desc": "A camera teaches you to look. Gear isn't cheap.",
   "cat": "arts",
   "min_age": 11,
   "max_age": 80,
   "time": 1,
   "cost": -2,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "creativity": 3,
    "expressiveness": 2,
    "looks": 2
   },
   "other": {},
   "main": "creativity",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "idol_audition",
   "name": "K-pop auditions",
   "desc": "Open auditions at agencies. Thousands try; very few get a call. Rejection is the norm.",
   "cat": "arts",
   "min_age": 12,
   "max_age": 17,
   "time": 2,
   "cost": -2,
   "fatigue": 2,
   "stress": 3,
   "train": {
    "singing": 3,
    "dance": 3,
    "expressiveness": 2,
    "courage": 2
   },
   "other": {},
   "main": "fn",
   "tags": [
    "competition",
    "risky"
   ],
   "requires": true,
   "req_text": "Needs singing or dance well above others your age.",
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "picture_books",
   "name": "Bedtime picture books",
   "desc": "A parent, a book, every night. Words and closeness.",
   "cat": "mind",
   "min_age": 3,
   "max_age": 7,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "language": 5,
    "memory": 2,
    "sensitivity": 2
   },
   "other": {
    "relationships": 2
   },
   "main": "language",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "worksheets",
   "name": "Daily learning worksheets (hakseupji)",
   "desc": "A teacher visits weekly, the worksheets come daily. Steady gains, some grumbling.",
   "cat": "mind",
   "min_age": 4,
   "max_age": 10,
   "time": 1,
   "cost": -1,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "math_science": 4,
    "learning": 3,
    "language": 2
   },
   "other": {
    "self_control": 1,
    "happiness": -1
   },
   "main": "math_science",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "early_english",
   "name": "Extra English lessons",
   "desc": "An early start on English. Costly, and some kids burn out on it.",
   "cat": "mind",
   "min_age": 4,
   "max_age": 12,
   "time": 1,
   "cost": -3,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "language": 5,
    "learning": 2
   },
   "other": {},
   "main": "language",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "coding",
   "name": "Coding class",
   "desc": "Blocks, then Python. Logic and making things; screen time too.",
   "cat": "mind",
   "min_age": 8,
   "max_age": 16,
   "time": 1,
   "cost": -2,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "reasoning": 4,
    "math_science": 3,
    "strategy": 2
   },
   "other": {
    "curiosity": 1
   },
   "main": "reasoning",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "olympiad",
   "name": "Math and science olympiad prep",
   "desc": "Hard problems, harder competition. Brilliant for some, crushing for others.",
   "cat": "mind",
   "min_age": 10,
   "max_age": 17,
   "time": 2,
   "cost": -2,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "math_science": 7,
    "reasoning": 3
   },
   "other": {},
   "main": "math_science",
   "tags": [
    "competition"
   ],
   "requires": false,
   "req_text": null,
   "unlock": "olympiad_done",
   "min_money": 0,
   "side": null
  },
  {
   "key": "book_club",
   "name": "Book club",
   "desc": "Reading together and arguing about it. Opens the door to debate.",
   "cat": "mind",
   "min_age": 11,
   "max_age": 19,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "reasoning": 3,
    "sensitivity": 3,
    "language": 3
   },
   "other": {
    "network": 2
   },
   "main": "reasoning",
   "tags": [
    "club"
   ],
   "requires": true,
   "req_text": "Unlocks after a daily reading habit.",
   "unlock": "book_club_done",
   "min_money": 0,
   "side": null
  },
  {
   "key": "debate",
   "name": "Debate and essay team",
   "desc": "Arguments, research, tournaments. Sharpens you; sometimes sharpens tempers too.",
   "cat": "mind",
   "min_age": 11,
   "max_age": 19,
   "time": 2,
   "cost": 0,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "reasoning": 5,
    "language": 3,
    "communication": 3,
    "courage": 2
   },
   "other": {},
   "main": "reasoning",
   "tags": [
    "club",
    "competition"
   ],
   "requires": true,
   "req_text": "Unlocks after Book club.",
   "unlock": "debate_done",
   "min_money": 0,
   "side": null
  },
  {
   "key": "academic_contest",
   "name": "Academic competitions",
   "desc": "Science fairs, essay contests, research presentations. A win opens doors.",
   "cat": "mind",
   "min_age": 13,
   "max_age": 19,
   "time": 2,
   "cost": -1,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "reasoning": 4,
    "strategy": 2,
    "execution": 2
   },
   "other": {},
   "main": "fn",
   "tags": [
    "competition"
   ],
   "requires": true,
   "req_text": "Unlocks after Debate team or Olympiad prep.",
   "unlock": "contest_done",
   "min_money": 0,
   "side": null
  },
  {
   "key": "hackathon",
   "name": "Youth hackathons",
   "desc": "A weekend, a team, a working prototype. Sleep optional.",
   "cat": "mind",
   "min_age": 14,
   "max_age": 30,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "reasoning": 3,
    "execution": 4,
    "strategy": 3
   },
   "other": {
    "network": 2
   },
   "main": "execution",
   "tags": [
    "competition"
   ],
   "requires": true,
   "req_text": "Unlocks after Coding class.",
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "self_study",
   "name": "Late-night self-study hall",
   "desc": "The Korean high school classic: desks, silence, until ten at night.",
   "cat": "mind",
   "min_age": 14,
   "max_age": 19,
   "time": 2,
   "cost": 0,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "memory": 4,
    "math_science": 3,
    "language": 3,
    "willpower": 3
   },
   "other": {
    "happiness": -3
   },
   "main": "memory",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "cram_school",
   "name": "Suneung cram school",
   "desc": "Star instructors, mock exams, very expensive.",
   "cat": "mind",
   "min_age": 16,
   "max_age": 19,
   "time": 2,
   "cost": -4,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "math_science": 4,
    "language": 4,
    "memory": 3
   },
   "other": {
    "happiness": -2
   },
   "main": "math_science",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "investing_study",
   "name": "Study investing",
   "desc": "Books, newsletters, spreadsheets. Easy to drown in information.",
   "cat": "mind",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "reasoning": 3,
    "strategy": 2
   },
   "other": {},
   "main": "reasoning",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "certificates",
   "name": "Certification exams",
   "desc": "Korea runs on certificates. Months of prep; failing hurts.",
   "cat": "mind",
   "min_age": 18,
   "max_age": 80,
   "time": 1,
   "cost": -2,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "memory": 3,
    "willpower": 2
   },
   "other": {
    "career": 3
   },
   "main": "memory",
   "tags": [
    "competition"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "family_trips",
   "name": "Family trips",
   "desc": "Jeju, Gyeongju, maybe abroad. Memories and adaptability. Not cheap.",
   "cat": "social",
   "min_age": 3,
   "max_age": 19,
   "time": 1,
   "cost": -3,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "adaptability": 3,
    "sensitivity": 2
   },
   "other": {
    "relationships": 3,
    "curiosity": 1,
    "happiness": 2
   },
   "main": "adaptability",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "scouts",
   "name": "Scouts and youth camps",
   "desc": "Tents, knots, new friends. Homesickness for some.",
   "cat": "social",
   "min_age": 8,
   "max_age": 15,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": 0,
   "train": {
    "adaptability": 4,
    "leadership": 2,
    "courage": 2,
    "stamina": 2
   },
   "other": {
    "network": 2,
    "adventurous": 1
   },
   "main": "adaptability",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "speech_class",
   "name": "Speech and presentation class",
   "desc": "Standing up and talking until it stops being scary.",
   "cat": "social",
   "min_age": 8,
   "max_age": 80,
   "time": 1,
   "cost": -2,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "expressiveness": 4,
    "courage": 3,
    "communication": 3
   },
   "other": {
    "self_efficacy": 1
   },
   "main": "expressiveness",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "volunteer",
   "name": "Volunteer work",
   "desc": "Helping out at care homes, libraries, beaches. Meaningful, sometimes draining.",
   "cat": "social",
   "min_age": 11,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": 0,
   "train": {
    "sensitivity": 4,
    "communication": 3
   },
   "other": {
    "network": 2,
    "happiness": 1
   },
   "main": "sensitivity",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "student_council",
   "name": "Student council",
   "desc": "Meetings, events, responsibility. Looks good, takes a lot.",
   "cat": "social",
   "min_age": 11,
   "max_age": 19,
   "time": 2,
   "cost": 0,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "leadership": 6,
    "communication": 3,
    "planning": 3
   },
   "other": {
    "network": 4
   },
   "main": "leadership",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "club_leader",
   "name": "Run a club",
   "desc": "You're in charge now: schedules, budgets, people who don't show up.",
   "cat": "social",
   "min_age": 14,
   "max_age": 30,
   "time": 2,
   "cost": 0,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "leadership": 5,
    "execution": 3,
    "strategy": 3
   },
   "other": {
    "network": 3
   },
   "main": "leadership",
   "tags": [
    "club"
   ],
   "requires": true,
   "req_text": "Unlocks after time in any club.",
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "tutoring",
   "name": "Tutor younger kids",
   "desc": "Explaining things makes you understand them. A little pocket money.",
   "cat": "social",
   "min_age": 14,
   "max_age": 80,
   "time": 1,
   "cost": 1,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "communication": 3,
    "leadership": 2,
    "sensitivity": 2
   },
   "other": {},
   "main": "communication",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "exchange",
   "name": "Overseas exchange program",
   "desc": "A semester abroad. Language and independence; expensive and lonely at first.",
   "cat": "social",
   "min_age": 14,
   "max_age": 30,
   "time": 2,
   "cost": -8,
   "fatigue": 1,
   "stress": 1,
   "train": {
    "language": 6,
    "adaptability": 5
   },
   "other": {
    "network": 3,
    "adventurous": 1
   },
   "main": "language",
   "tags": [
    "risky"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 60,
   "side": null
  },
  {
   "key": "networking",
   "name": "Networking events",
   "desc": "Name tags and small talk. Tiring, sometimes life-changing.",
   "cat": "social",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": 1,
   "train": {
    "communication": 2,
    "charisma": 2
   },
   "other": {
    "network": 4
   },
   "main": "communication",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "travel_abroad",
   "name": "Backpacking abroad",
   "desc": "Hostels, trains, getting lost. Costs money, gives perspective.",
   "cat": "social",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": -6,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "adaptability": 4,
    "language": 2
   },
   "other": {
    "curiosity": 1,
    "happiness": 3
   },
   "main": "adaptability",
   "tags": [
    "risky"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "content",
   "name": "Make videos and online content",
   "desc": "Plan, film, edit, upload, repeat. Some creators break out; most don't. Comments can be cruel.",
   "cat": "digital",
   "min_age": 11,
   "max_age": 80,
   "time": 2,
   "cost": -1,
   "fatigue": 1,
   "stress": 1,
   "train": {
    "creativity": 4,
    "strategy": 3,
    "planning": 2,
    "expressiveness": 3
   },
   "other": {
    "network": 2
   },
   "main": "creativity",
   "tags": [
    "content"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "online_gaming",
   "name": "Online games, a lot",
   "desc": "Fun, friends, quick reflexes — and hours that disappear.",
   "cat": "digital",
   "min_age": 8,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "strategy": 2,
    "athleticism": 1,
    "execution": -2,
    "willpower": -2
   },
   "other": {
    "happiness": 3,
    "self_control": -1,
    "network": 1
   },
   "main": "strategy",
   "tags": [
    "screen"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "blog",
   "name": "Run a blog",
   "desc": "Writing in public. Slow to grow; discouraging if nobody reads.",
   "cat": "digital",
   "min_age": 16,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "language": 3,
    "strategy": 2
   },
   "other": {
    "network": 1
   },
   "main": "language",
   "tags": [
    "content"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "part_time",
   "name": "Part-time job (alba)",
   "desc": "Convenience store, café, delivery. Money and grit; less time to study.",
   "cat": "work",
   "min_age": 18,
   "max_age": 80,
   "time": 2,
   "cost": 5,
   "fatigue": 2,
   "stress": 1,
   "train": {
    "execution": 3,
    "communication": 3,
    "adaptability": 2
   },
   "other": {
    "happiness": -1
   },
   "main": "execution",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "portfolio",
   "name": "Build a portfolio",
   "desc": "Collect and polish what you've made. Shows what you can do.",
   "cat": "work",
   "min_age": 16,
   "max_age": 80,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 1,
   "train": {
    "strategy": 3,
    "execution": 4
   },
   "other": {},
   "main": "execution",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": "portfolio",
   "min_money": 0,
   "side": null
  },
  {
   "key": "internship",
   "name": "Internship",
   "desc": "A real office. Experience and contacts; workplace stress.",
   "cat": "work",
   "min_age": 20,
   "max_age": 35,
   "time": 2,
   "cost": 2,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "execution": 3,
    "communication": 2,
    "strategy": 2
   },
   "other": {
    "career": 4,
    "network": 3
   },
   "main": "execution",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "freelance",
   "name": "Freelance work",
   "desc": "Your own clients. Freedom, and an unpredictable income.",
   "cat": "work",
   "min_age": 20,
   "max_age": 80,
   "time": 2,
   "cost": 3,
   "fatigue": 1,
   "stress": 2,
   "train": {
    "execution": 3,
    "adaptability": 3
   },
   "other": {
    "career": 2
   },
   "main": "execution",
   "tags": [
    "risky"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "investing",
   "name": "Invest real money",
   "desc": "Stocks, funds, maybe crypto. Gains are possible; so are losses.",
   "cat": "work",
   "min_age": 20,
   "max_age": 80,
   "time": 1,
   "cost": -5,
   "fatigue": 0,
   "stress": 2,
   "train": {
    "reasoning": 1
   },
   "other": {},
   "main": "reasoning",
   "tags": [
    "risky"
   ],
   "requires": true,
   "req_text": "Unlocks after studying investing.",
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "startup",
   "name": "Start a business",
   "desc": "Your idea, your money, your sleepless nights. Most fail; some don't.",
   "cat": "work",
   "min_age": 22,
   "max_age": 70,
   "time": 3,
   "cost": -10,
   "fatigue": 2,
   "stress": 3,
   "train": {
    "strategy": 5,
    "execution": 5,
    "adaptability": 3
   },
   "other": {},
   "main": "strategy",
   "tags": [
    "risky"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "extreme_sports",
   "name": "Extreme sports",
   "desc": "Skydiving, paragliding, motorbikes, big-wall climbing. Pure joy — and a tiny chance it ends very badly.",
   "cat": "body",
   "min_age": 18,
   "max_age": 70,
   "time": 1,
   "cost": -4,
   "fatigue": 2,
   "stress": -2,
   "train": {
    "athleticism": 3,
    "courage": 4,
    "resilience": 2
   },
   "other": {
    "happiness": 4,
    "adventurous": 2
   },
   "main": "courage",
   "tags": [
    "sport",
    "risky"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "hobby_club",
   "name": "A hobby club (donghohoe)",
   "desc": "Weekend football, cycling or badminton with the same crowd every week — and drinks after.",
   "cat": "social",
   "min_age": 20,
   "max_age": 75,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "athleticism": 2,
    "communication": 3
   },
   "other": {
    "relationships": 3,
    "network": 2,
    "happiness": 2
   },
   "main": "communication",
   "tags": [
    "club",
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "band",
   "name": "An amateur band",
   "desc": "Rehearsals in a basement studio, one gig a year at a small bar.",
   "cat": "arts",
   "min_age": 18,
   "max_age": 70,
   "time": 1,
   "cost": -2,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "musicality": 4,
    "singing": 2,
    "expressiveness": 2
   },
   "other": {
    "relationships": 2,
    "happiness": 3
   },
   "main": "musicality",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "golf",
   "name": "Golf with clients",
   "desc": "Early tee times, long lunches and a lot of networking. Expensive.",
   "cat": "social",
   "min_age": 30,
   "max_age": 80,
   "time": 1,
   "cost": -5,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "communication": 2,
    "charisma": 2
   },
   "other": {
    "network": 4,
    "career": 1
   },
   "main": "communication",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "fishing",
   "name": "Fishing trips",
   "desc": "Reservoirs at dawn, a folding chair, a thermos — and hours of quiet.",
   "cat": "body",
   "min_age": 20,
   "max_age": 85,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -3,
   "train": {
    "resilience": 2,
    "sensitivity": 2
   },
   "other": {
    "happiness": 3
   },
   "main": "resilience",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "family_trip",
   "name": "Family trips",
   "desc": "Weekends away together: the sea, the mountains, a cramped car and a lot of snacks.",
   "cat": "social",
   "min_age": 25,
   "max_age": 85,
   "time": 1,
   "cost": -3,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "communication": 2,
    "sensitivity": 2
   },
   "other": {
    "relationships": 4,
    "happiness": 3
   },
   "main": "communication",
   "tags": [],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "hiking_club",
   "name": "A hiking club (sanak-hoe)",
   "desc": "The same faces every Saturday: a mountain, matching jackets, and makgeolli at the bottom.",
   "cat": "social",
   "min_age": 50,
   "max_age": 85,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "stamina": 2,
    "constitution": 2,
    "communication": 1
   },
   "other": {
    "relationships": 2,
    "happiness": 2
   },
   "main": "stamina",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "baduk_club",
   "name": "A baduk club",
   "desc": "Go (baduk) at the community centre: long silences, sharp moves, and post-game arguments over tea.",
   "cat": "mind",
   "min_age": 50,
   "max_age": 95,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": -2,
   "train": {
    "strategy": 3,
    "reasoning": 2,
    "memory": 2
   },
   "other": {
    "relationships": 2,
    "happiness": 1
   },
   "main": "strategy",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "gateball",
   "name": "Gateball in the park",
   "desc": "A mallet game for older people, played every morning on a dirt court — fiercely competitive.",
   "cat": "body",
   "min_age": 60,
   "max_age": 90,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": -1,
   "train": {
    "athleticism": 1,
    "constitution": 1,
    "communication": 2
   },
   "other": {
    "relationships": 2,
    "happiness": 2
   },
   "main": "constitution",
   "tags": [
    "club",
    "senior",
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "dance_sports",
   "name": "Dance classes",
   "desc": "Ballroom and line dancing at the community centre. Your feet remember more than you thought.",
   "cat": "arts",
   "min_age": 50,
   "max_age": 85,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "dance": 3,
    "stamina": 1,
    "expressiveness": 1
   },
   "other": {
    "relationships": 2,
    "happiness": 3
   },
   "main": "dance",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "senior_choir",
   "name": "A senior choir",
   "desc": "Rehearsals on Wednesdays, concerts at care homes and festivals.",
   "cat": "arts",
   "min_age": 55,
   "max_age": 90,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": -2,
   "train": {
    "singing": 3,
    "musicality": 2
   },
   "other": {
    "relationships": 2,
    "happiness": 3
   },
   "main": "singing",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "garden_plot",
   "name": "A weekend vegetable plot",
   "desc": "A rented plot on the edge of town: peppers, lettuce, and neighbours trading seedlings.",
   "cat": "body",
   "min_age": 45,
   "max_age": 90,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": -3,
   "train": {
    "constitution": 1,
    "planning": 2,
    "sensitivity": 1
   },
   "other": {
    "happiness": 3,
    "health": 1
   },
   "main": "planning",
   "tags": [
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "senior_university",
   "name": "Senior university (noin daehak)",
   "desc": "Weekly classes for older people at a church, temple or community centre: history, health, English, trips.",
   "cat": "mind",
   "min_age": 60,
   "max_age": 90,
   "time": 1,
   "cost": -1,
   "fatigue": 0,
   "stress": -1,
   "train": {
    "learning": 2,
    "memory": 2,
    "communication": 1
   },
   "other": {
    "relationships": 2,
    "happiness": 2
   },
   "main": "learning",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "smartphone_class",
   "name": "A smartphone class",
   "desc": "Video calls, banking apps, and finally understanding the family group chat.",
   "cat": "digital",
   "min_age": 60,
   "max_age": 90,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": 0,
   "train": {
    "learning": 2,
    "adaptability": 2
   },
   "other": {
    "relationships": 1
   },
   "main": "learning",
   "tags": [
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "senior_job",
   "name": "Public jobs for older people",
   "desc": "Part-time public work for seniors: park cleanup, school crossings, checking in on neighbours. Small pay, a reason to go out.",
   "cat": "work",
   "min_age": 65,
   "max_age": 85,
   "time": 1,
   "cost": 1,
   "fatigue": 1,
   "stress": 0,
   "train": {
    "execution": 1,
    "communication": 1
   },
   "other": {
    "relationships": 1,
    "happiness": 1
   },
   "main": "execution",
   "tags": [
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "senior_center",
   "name": "The local senior centre (gyeongnodang)",
   "desc": "Lunch together, card games, TV, gossip — and someone notices if you don't come.",
   "cat": "social",
   "min_age": 65,
   "max_age": 99,
   "time": 1,
   "cost": 0,
   "fatigue": 0,
   "stress": -2,
   "train": {
    "communication": 2
   },
   "other": {
    "relationships": 3,
    "happiness": 2
   },
   "main": "communication",
   "tags": [
    "club",
    "senior"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "faith_group",
   "name": "A church or temple community",
   "desc": "Services, shared meals and people who visit when you're sick.",
   "cat": "social",
   "min_age": 18,
   "max_age": 99,
   "time": 1,
   "cost": -1,
   "fatigue": 0,
   "stress": -2,
   "train": {
    "sensitivity": 2,
    "resilience": 1
   },
   "other": {
    "relationships": 2,
    "happiness": 2
   },
   "main": "sensitivity",
   "tags": [
    "club"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "walking_group",
   "name": "A morning walking group",
   "desc": "Six a.m., the river path, the same five people, and the same jokes.",
   "cat": "body",
   "min_age": 55,
   "max_age": 95,
   "time": 1,
   "cost": 0,
   "fatigue": 1,
   "stress": -2,
   "train": {
    "stamina": 1,
    "constitution": 1
   },
   "other": {
    "relationships": 1,
    "happiness": 1,
    "health": 1
   },
   "main": "constitution",
   "tags": [
    "club",
    "senior",
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "art_prep",
   "name": "Art-entrance academy (ipsi misul)",
   "desc": "Evenings and weekends of timed drawing practice for art-college entrance exams. Charcoal on your sleeves, critiques on every wall.",
   "cat": "arts",
   "min_age": 14,
   "max_age": 19,
   "time": 2,
   "cost": -3,
   "fatigue": 2,
   "stress": 2,
   "train": {
    "creativity": 4,
    "expressiveness": 3,
    "willpower": 1
   },
   "other": {
    "happiness": -1
   },
   "main": "creativity",
   "tags": [
    "prep"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "music_prep",
   "name": "Music-entrance lessons",
   "desc": "Private lessons with a professor's student, practice rooms rented by the hour, and the audition piece until you hear it in your sleep.",
   "cat": "arts",
   "min_age": 14,
   "max_age": 19,
   "time": 2,
   "cost": -4,
   "fatigue": 2,
   "stress": 2,
   "train": {
    "musicality": 4,
    "singing": 2,
    "willpower": 2
   },
   "other": {
    "happiness": -1
   },
   "main": "musicality",
   "tags": [
    "prep"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "acting_prep",
   "name": "Acting and dance-entrance academy",
   "desc": "Monologues, choreography and camera tests, practised in a basement studio until late.",
   "cat": "arts",
   "min_age": 14,
   "max_age": 19,
   "time": 2,
   "cost": -3,
   "fatigue": 2,
   "stress": 2,
   "train": {
    "acting": 4,
    "dance": 3,
    "expressiveness": 2
   },
   "other": {
    "happiness": -1
   },
   "main": "acting",
   "tags": [
    "prep"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "sports_prep",
   "name": "Sports-entrance academy (chedae ipsi)",
   "desc": "After-school training for the fitness tests that sports-science departments use: sprints, standing long jumps, medicine-ball throws.",
   "cat": "body",
   "min_age": 15,
   "max_age": 19,
   "time": 2,
   "cost": -3,
   "fatigue": 3,
   "stress": 1,
   "train": {
    "athleticism": 4,
    "stamina": 3,
    "physique": 2
   },
   "other": {
    "health": 1
   },
   "main": "athleticism",
   "tags": [
    "prep",
    "sport"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  },
  {
   "key": "job_study",
   "name": "A job-interview study group (chwiup seuteodi)",
   "desc": "Mock interviews, aptitude-test drills and group discussion practice with other job seekers, twice a week in a rented study room.",
   "cat": "social",
   "min_age": 20,
   "max_age": 35,
   "time": 1,
   "cost": -1,
   "fatigue": 1,
   "stress": 1,
   "train": {
    "communication": 3,
    "charisma": 2,
    "resilience": 2
   },
   "other": {
    "career": 2,
    "network": 1
   },
   "main": "communication",
   "tags": [
    "career"
   ],
   "requires": false,
   "req_text": null,
   "unlock": null,
   "min_money": 0,
   "side": null
  }
 ],
 "HABITS": [
  {
   "key": "reading_daily",
   "name": "30 minutes of reading a day",
   "desc": "Thinking, words and learning speed. Costs time.",
   "good": true,
   "min_age": 6,
   "max_age": 99,
   "time": 1,
   "fatigue": 0,
   "effects": {
    "reasoning": 3,
    "language": 4,
    "learning": 3,
    "curiosity": 1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "exercise_daily",
   "name": "30 minutes of exercise a day",
   "desc": "Health, stamina, willpower — and it shows in how you look. Overdo it and you're tired.",
   "good": true,
   "min_age": 8,
   "max_age": 99,
   "time": 1,
   "fatigue": 1,
   "effects": {
    "stamina": 3,
    "constitution": 3,
    "willpower": 2,
    "health": 3,
    "looks": 1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "journal",
   "name": "Keeping a diary",
   "desc": "Every Korean kid's homework at some point. Self-understanding — or brooding.",
   "good": true,
   "min_age": 8,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "sensitivity": 2,
    "language": 2,
    "resilience": 2
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "planner",
   "name": "Daily planner",
   "desc": "Planning and follow-through. Can tip into obsession.",
   "good": true,
   "min_age": 11,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "planning": 4,
    "execution": 2,
    "perfectionism": 1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "early_riser",
   "name": "Getting up early",
   "desc": "Discipline and a head start. Without enough sleep, it costs health.",
   "good": true,
   "min_age": 11,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "execution": 2,
    "self_control": 2
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "regular_sleep",
   "name": "Regular sleep",
   "desc": "Health, memory, steadier moods. Fewer late nights out.",
   "good": true,
   "min_age": 3,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "health": 3,
    "memory": 2,
    "resilience": 2
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "saving",
   "name": "Saving your allowance",
   "desc": "Money and self-control. Too much and you miss out.",
   "good": true,
   "min_age": 8,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "money": 2,
    "happiness": -1,
    "self_control": 2
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "gratitude",
   "name": "Writing down three good things",
   "desc": "Positivity and bounce-back. Hollow if you just go through the motions.",
   "good": true,
   "min_age": 11,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "positivity": 2,
    "bounce_back": 1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "new_people",
   "name": "Talking to new people",
   "desc": "Extraversion, communication, network. Socially tiring.",
   "good": true,
   "min_age": 11,
   "max_age": 99,
   "time": 1,
   "fatigue": 1,
   "effects": {
    "extraversion": 3,
    "communication": 2,
    "network": 3
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "explore",
   "name": "Exploring new places",
   "desc": "Adaptability and curiosity. Costs a little money and energy.",
   "good": true,
   "min_age": 8,
   "max_age": 99,
   "time": 1,
   "fatigue": 1,
   "effects": {
    "adaptability": 3,
    "curiosity": 1,
    "money": -1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "digital_detox",
   "name": "Phone-free evenings",
   "desc": "Self-control and calm. Boring and anxious at first.",
   "good": true,
   "min_age": 11,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "self_control": 2,
    "resilience": 1,
    "happiness": -1
   },
   "drift": 0,
   "drift_mod": false
  },
  {
   "key": "screen_time",
   "name": "Hours of tablets and YouTube",
   "desc": "Quiet kids, busy parents. Less play, less talk.",
   "good": false,
   "min_age": 3,
   "max_age": 10,
   "time": 1,
   "fatigue": 0,
   "effects": {
    "language": -1,
    "athleticism": -2,
    "willpower": -2,
    "happiness": 1,
    "self_control": -1
   },
   "drift": 0.35,
   "drift_mod": true
  },
  {
   "key": "sns_scroll",
   "name": "3+ hours of social media a day",
   "desc": "A little news, a lot of comparison. Sleep, focus and self-belief suffer.",
   "good": false,
   "min_age": 11,
   "max_age": 99,
   "time": 1,
   "fatigue": 0,
   "effects": {
    "willpower": -3,
    "execution": -2,
    "happiness": 1,
    "health": -1,
    "self_control": -2,
    "self_efficacy": -1,
    "positivity": -1
   },
   "drift": 0.3,
   "drift_mod": true
  },
  {
   "key": "shorts_binge",
   "name": "Endless short videos",
   "desc": "Instant fun; attention span pays the price.",
   "good": false,
   "min_age": 11,
   "max_age": 99,
   "time": 1,
   "fatigue": 0,
   "effects": {
    "learning": -2,
    "execution": -2,
    "memory": -1,
    "health": -1,
    "self_control": -1
   },
   "drift": 0.25,
   "drift_mod": true
  },
  {
   "key": "all_nighter",
   "name": "Staying up all night",
   "desc": "More done tonight, less of you tomorrow.",
   "good": false,
   "min_age": 14,
   "max_age": 99,
   "time": 0,
   "fatigue": 1,
   "effects": {
    "execution": 1,
    "memory": -3,
    "health": -4
   },
   "drift": 0.2,
   "drift_mod": true
  },
  {
   "key": "overspending",
   "name": "Impulse spending",
   "desc": "Feels great at checkout.",
   "good": false,
   "min_age": 13,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "money": -4,
    "happiness": 2,
    "self_control": -1
   },
   "drift": 0.15,
   "drift_mod": true
  },
  {
   "key": "procrastination",
   "name": "Putting things off",
   "desc": "Avoids stress today, multiplies it tomorrow.",
   "good": false,
   "min_age": 8,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "execution": -3,
    "willpower": -2,
    "self_efficacy": -1
   },
   "drift": 0.3,
   "drift_mod": true
  },
  {
   "key": "avoid_challenges",
   "name": "Avoiding anything you might fail at",
   "desc": "No failures — and no chances.",
   "good": false,
   "min_age": 8,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "adventurous": -2,
    "self_efficacy": -1,
    "opportunist": -1
   },
   "drift": 0.15,
   "drift_mod": true
  },
  {
   "key": "late_gaming",
   "name": "Gaming until 3 a.m.",
   "desc": "One more match. Then one more.",
   "good": false,
   "min_age": 11,
   "max_age": 99,
   "time": 1,
   "fatigue": 1,
   "effects": {
    "health": -3,
    "happiness": 2,
    "memory": -2,
    "self_control": -1
   },
   "drift": 0.45,
   "drift_mod": true
  },
  {
   "key": "drinking",
   "name": "Drinking too much",
   "desc": "Korean work and student life run on drinking nights. Social glue; hard on the body.",
   "good": false,
   "min_age": 20,
   "max_age": 99,
   "time": 0,
   "fatigue": 1,
   "effects": {
    "health": -3,
    "network": 2,
    "execution": -1,
    "resilience": -1
   },
   "drift": 0.2,
   "drift_mod": true
  },
  {
   "key": "smoking",
   "name": "Smoking",
   "desc": "Feels like a break. Costs lungs and stamina over years.",
   "good": false,
   "min_age": 20,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "health": -4,
    "stamina": -2,
    "money": -1
   },
   "drift": 0.08,
   "drift_mod": true
  },
  {
   "key": "checkups",
   "name": "Regular health check-ups",
   "desc": "Korea's national health screening, every year or two. Catches problems early.",
   "good": true,
   "min_age": 20,
   "max_age": 99,
   "time": 0,
   "fatigue": 0,
   "effects": {
    "health": 1,
    "money": -1
   },
   "drift": 0,
   "drift_mod": false
  }
 ],
 "HAPPENINGS": [
  {
   "key": "teacher_mentor",
   "title": "A teacher took you under their wing",
   "kind": "good",
   "text": "A teacher takes you under their wing: extra books, honest advice, and a recommendation when it counts.",
   "min_age": 8,
   "max_age": 19,
   "p": 0.15,
   "effects": {
    "learning": 4,
    "career": 3,
    "network": 2
   },
   "requires": false,
   "weights": {
    "benefactor": 1
   },
   "sign": "benefactor",
   "unlock": "mentor",
   "once": true
  },
  {
   "key": "good_friend",
   "title": "Met a lifelong friend",
   "kind": "good",
   "text": "You meet a friend who'll still be in your life decades from now.",
   "min_age": 7,
   "max_age": 19,
   "p": 0.25,
   "effects": {
    "relationships": 6,
    "happiness": 3,
    "communication": 2
   },
   "requires": false,
   "weights": {
    "people_luck": 1
   },
   "sign": "people_luck",
   "unlock": null,
   "once": true
  },
  {
   "key": "found_money",
   "title": "Won a lucky draw",
   "kind": "good",
   "text": "You win the lucky draw at the neighbourhood festival. A new bike!",
   "min_age": 7,
   "max_age": 19,
   "p": 0.08,
   "effects": {
    "money": 3,
    "happiness": 3
   },
   "requires": false,
   "weights": {
    "wealth_luck": 1
   },
   "sign": "wealth_luck",
   "unlock": null,
   "once": true
  },
  {
   "key": "scholarship",
   "title": "Won a scholarship",
   "kind": "good",
   "text": "You're awarded a scholarship. Your parents frame the letter.",
   "min_age": 13,
   "max_age": 19,
   "p": 0.15,
   "effects": {
    "money": 6,
    "self_efficacy": 2,
    "career": 2
   },
   "requires": true,
   "weights": {
    "clutch": 1
   },
   "sign": "clutch",
   "unlock": null,
   "once": true
  },
  {
   "key": "crush",
   "title": "First crush",
   "kind": "mixed",
   "text": "Someone in your class starts saving you a seat. Your heart does something new — and your grades notice.",
   "min_age": 13,
   "max_age": 19,
   "p": 0.35,
   "effects": {
    "happiness": 4,
    "sensitivity": 3,
    "career": -1
   },
   "requires": false,
   "weights": {
    "love_luck": 1
   },
   "sign": "love_luck",
   "unlock": "first_love",
   "once": true
  },
  {
   "key": "research_invite",
   "title": "Invited to a university research program",
   "kind": "good",
   "text": "A university lab invites you to its summer research program after seeing your competition entry.",
   "min_age": 15,
   "max_age": 19,
   "p": 0.5,
   "effects": {
    "reasoning": 5,
    "math_science": 3,
    "network": 3,
    "career": 4
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "opportunist",
   "unlock": "research_track",
   "once": true
  },
  {
   "key": "collab_offer",
   "title": "Collaboration offer",
   "kind": "good",
   "text": "Another creator asks to collaborate. Your audience doubles overnight.",
   "min_age": 12,
   "max_age": 80,
   "p": 0.35,
   "effects": {
    "network": 4,
    "strategy": 3,
    "fame": 2
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "opportunist",
   "unlock": null,
   "once": true
  },
  {
   "key": "scouted",
   "title": "Scouted by an agency",
   "kind": "good",
   "text": "Someone from an entertainment agency saw you perform and hands you a business card.",
   "min_age": 12,
   "max_age": 19,
   "p": 0.3,
   "effects": {
    "fame": 4,
    "network": 4
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "lucky",
   "unlock": "scouted",
   "once": true
  },
  {
   "key": "model_scout",
   "title": "Stopped by a photographer",
   "kind": "good",
   "text": "A photographer stops you on the street downtown and hands you a card. 'Ever thought about modelling?'",
   "min_age": 14,
   "max_age": 19,
   "p": 0.2,
   "effects": {
    "fame": 3,
    "network": 3,
    "self_efficacy": 2
   },
   "requires": true,
   "weights": {},
   "sign": "lucky",
   "unlock": "model_offer",
   "once": true
  },
  {
   "key": "injury",
   "title": "Sports injury",
   "kind": "bad",
   "text": "You land wrong and something in your ankle pops. Weeks on crutches.",
   "min_age": 5,
   "max_age": 80,
   "p": 0.2,
   "effects": {
    "health": -6,
    "athleticism": -3,
    "happiness": -2
   },
   "requires": true,
   "weights": {
    "adventurous": 1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "accident",
   "title": "Hit by a delivery scooter",
   "kind": "bad",
   "text": "A delivery scooter clips you on a crosswalk. Nothing broken, but you're shaken for months.",
   "min_age": 6,
   "max_age": 80,
   "p": 0.02,
   "effects": {
    "health": -8,
    "stamina": -3,
    "happiness": -3
   },
   "requires": false,
   "weights": {},
   "sign": "unlucky",
   "unlock": null,
   "once": true
  },
  {
   "key": "club_conflict",
   "title": "Falling-out in a club",
   "kind": "bad",
   "text": "A fight in your club splits everyone into sides. You end up on the smaller one.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.2,
   "effects": {
    "relationships": -3,
    "network": -2,
    "happiness": -2
   },
   "requires": true,
   "weights": {
    "people_luck": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "friend_breakup",
   "title": "Lost a close friend",
   "kind": "bad",
   "text": "Your closest friend stops talking to you. You never find out exactly why.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.15,
   "effects": {
    "relationships": -5,
    "happiness": -5
   },
   "requires": false,
   "weights": {
    "people_luck": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "cyberbullying",
   "title": "Targeted by online hate",
   "kind": "bad",
   "text": "A comment thread about you turns ugly. People you don't know pile on.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.2,
   "effects": {
    "happiness": -6,
    "self_efficacy": -3
   },
   "requires": true,
   "weights": {},
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "scam",
   "title": "Scammed online",
   "kind": "bad",
   "text": "You pay an online seller for concert tickets. The tickets never arrive, and neither does a refund.",
   "min_age": 13,
   "max_age": 80,
   "p": 0.05,
   "effects": {
    "money": -3,
    "risk_dodge": -1
   },
   "requires": false,
   "weights": {
    "risk_dodge": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "burnout",
   "title": "Burned out",
   "kind": "bad",
   "text": "One morning you just can't get out of bed. Everything you were carrying lands at once.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.5,
   "effects": {
    "health": -5,
    "happiness": -6,
    "willpower": -3
   },
   "requires": true,
   "weights": {
    "bounce_back": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "family_conflict",
   "title": "Trouble at home",
   "kind": "bad",
   "text": "Things at home get tense: arguments at dinner, doors closing hard.",
   "min_age": 10,
   "max_age": 80,
   "p": 0.12,
   "effects": {
    "happiness": -4,
    "relationships": -3
   },
   "requires": false,
   "weights": {},
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "comparison",
   "title": "Lost in comparison",
   "kind": "bad",
   "text": "Everyone online seems prettier, richer, happier. You start measuring yourself against all of them.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.4,
   "effects": {
    "self_efficacy": -2,
    "positivity": -1,
    "happiness": -3
   },
   "requires": true,
   "weights": {},
   "sign": null,
   "unlock": "comparison",
   "once": true
  },
  {
   "key": "missed_chance",
   "title": "Missed a big chance",
   "kind": "bad",
   "text": "The application deadline passes while you were 'about to start'. Someone else gets the spot.",
   "min_age": 11,
   "max_age": 80,
   "p": 0.35,
   "effects": {
    "career": -3,
    "self_efficacy": -2
   },
   "requires": true,
   "weights": {
    "opportunist": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "rumor",
   "title": "A rumour about you",
   "kind": "bad",
   "text": "A rumour about you goes around school. It isn't true, but that doesn't seem to matter.",
   "min_age": 13,
   "max_age": 80,
   "p": 0.08,
   "effects": {
    "network": -3,
    "happiness": -3
   },
   "requires": false,
   "weights": {
    "people_luck": -1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "went_viral",
   "title": "A video went viral",
   "kind": "mixed",
   "text": "One of your videos blows up overnight. Thousands of new followers — and thousands of comments, not all kind.",
   "min_age": 12,
   "max_age": 80,
   "p": "fn",
   "effects": {
    "network": 6,
    "fame": 12,
    "happiness": 2,
    "self_efficacy": 1
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "lucky",
   "unlock": "viral",
   "once": true
  },
  {
   "key": "sponsorship",
   "title": "First sponsorship",
   "kind": "mixed",
   "text": "A brand offers to sponsor your channel. Real money — and now every upload has to perform.",
   "min_age": 13,
   "max_age": 80,
   "p": 0.5,
   "effects": {
    "money": 5,
    "fame": 6,
    "career": 3,
    "happiness": -1
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "opportunist",
   "unlock": "sponsored",
   "once": true
  },
  {
   "key": "popular_club",
   "title": "Joined the popular crowd",
   "kind": "mixed",
   "text": "Your club becomes the one everyone wants to be in. Weekends fill up; homework doesn't get done.",
   "min_age": 11,
   "max_age": 19,
   "p": 0.25,
   "effects": {
    "network": 4,
    "extraversion": 3,
    "happiness": 2,
    "career": -2
   },
   "requires": true,
   "weights": {
    "people_luck": 1
   },
   "sign": null,
   "unlock": null,
   "once": true
  },
  {
   "key": "trainee_offer",
   "title": "Offered a trainee contract",
   "kind": "mixed",
   "text": "An agency offers you a trainee contract: lessons every day after school, monthly evaluations, no guarantee of debut.",
   "min_age": 12,
   "max_age": 18,
   "p": 0.6,
   "effects": {
    "singing": 6,
    "dance": 6,
    "fame": 2,
    "career": -3,
    "happiness": 2
   },
   "requires": true,
   "weights": {},
   "sign": null,
   "unlock": "trainee",
   "once": true
  },
  {
   "key": "invest_win",
   "title": "A good investment",
   "kind": "good",
   "text": "An investment you made pays off nicely.",
   "min_age": 20,
   "max_age": 80,
   "p": 0.35,
   "effects": {
    "money": 8,
    "self_efficacy": 1
   },
   "requires": true,
   "weights": {
    "wealth_luck": 1
   },
   "sign": "wealth_luck",
   "unlock": null,
   "once": false
  },
  {
   "key": "invest_loss",
   "title": "An investment went bad",
   "kind": "bad",
   "text": "The stock you were sure about halves in a month.",
   "min_age": 20,
   "max_age": 80,
   "p": 0.35,
   "effects": {
    "money": -8,
    "happiness": -3
   },
   "requires": true,
   "weights": {
    "wealth_luck": -1
   },
   "sign": null,
   "unlock": null,
   "once": false
  },
  {
   "key": "startup_hit",
   "title": "Your business took off",
   "kind": "mixed",
   "text": "Your business finds customers faster than you can serve them. Money comes in; sleep goes out.",
   "min_age": 22,
   "max_age": 80,
   "p": 0.25,
   "effects": {
    "money": 10,
    "self_efficacy": 3,
    "career": 5,
    "health": -2
   },
   "requires": true,
   "weights": {
    "opportunist": 1
   },
   "sign": "opportunist",
   "unlock": null,
   "once": true
  },
  {
   "key": "startup_fail",
   "title": "Your business failed",
   "kind": "bad",
   "text": "The money runs out before the customers arrive. You close the doors.",
   "min_age": 22,
   "max_age": 80,
   "p": 0.45,
   "effects": {
    "money": -8,
    "self_efficacy": -3,
    "happiness": -4
   },
   "requires": true,
   "weights": {},
   "sign": null,
   "unlock": null,
   "once": true
  }
 ],
 "BIRTH_AREAS": [
  [
   "d",
   "a city neighbourhood",
   "an apartment in a big complex, twenty floors up, with a convenience store and three academies at the gate"
  ],
  [
   "e",
   "a small town",
   "a low-rise building near the town market, where everyone knows which family runs which shop"
  ],
  [
   "m",
   "a farming township",
   "a farmhouse at the edge of the rice fields, where the bus comes four times a day"
  ]
 ],
 "AREA_NAMES": {
  "d": "a city neighbourhood",
  "e": "a small town",
  "m": "a farming township"
 },
 "PLACE_DECLINE": {
  "d": 0.12,
  "e": 0.45,
  "m": 0.75
 },
 "FAMILY_MEANS": [
  [
   "comfortable",
   "Your parents are comfortable. Money isn't something anyone at home worries about out loud.",
   70
  ],
  [
   "ordinary",
   "Your parents both work. There's enough, as long as everyone is careful.",
   50
  ],
  [
   "tight",
   "Money is tight. Your parents work long hours, and your grandmother helps raise you.",
   30
  ]
 ],
 "DOLJABI_ITEMS": [
  [
   "pencil",
   "a pencil",
   "\"A scholar!\" your grandfather announces.",
   {
    "career": 4
   }
  ],
  [
   "money",
   "a folded banknote",
   "\"Rich someday!\" Everyone laughs.",
   {
    "money": 4
   }
  ],
  [
   "thread",
   "a skein of thread",
   "\"A long, healthy life,\" your grandmother says, satisfied.",
   {
    "health": 4
   }
  ],
  [
   "mic",
   "a toy microphone",
   "\"An entertainer!\" Your aunt is already filming.",
   {
    "happiness": 4
   }
  ]
 ],
 "NEWBORN_TEXT": {
  "robust": "Strong lungs, a strong grip, and every check-up result normal. The doctor calls you 'textbook healthy.'",
  "healthy": "Ten fingers, ten toes, and every check-up normal. A healthy baby.",
  "early": "You arrive a few weeks early and a little small. Your first days are spent in an incubator, but by the time you go home you're gaining weight steadily.",
  "murmur": "The doctor hears a faint heart murmur and orders a follow-up. A few months later: nothing to worry about. Your mother still remembers that week."
 },
 "NEWBORN_EFFECTS": {
  "robust": {
   "health": 4
  },
  "healthy": {},
  "early": {
   "health": -6,
   "money": -2
  },
  "murmur": {
   "happiness": -1
  }
 },
 "LIFE_EXPECTANCY": {
  "male": 80.8,
  "female": 86.6
 },
 "LIFESPAN_WINDOW": 20,
 "NATURAL_OFFSET": {
  "male": 6.6,
  "female": 4.2
 },
 "CAUSES": {
  "cancer": [
   "cancer",
   "The cancer is found too late. You spend your last months surrounded by family.",
   "A check-up finds cancer. Surgery, months of treatment — and you come through it."
  ],
  "cardio": [
   "a heart attack",
   "Your heart gives out without warning.",
   "A heart attack. Fast work by the paramedics saves you; your doctor has a long talk with you about your habits."
  ],
  "traffic": [
   "a traffic accident",
   "A car runs a red light. You never see it coming.",
   "A serious traffic accident. Months in hospital, but you walk again."
  ],
  "rare": [
   "a rare disease",
   "A rare illness that doctors struggle to name takes you quickly.",
   "A rare illness puts you in hospital for a long time. You recover, slowly."
  ],
  "extreme": [
   "an accident while doing what you loved",
   "Something goes wrong in the air, on the rock, at speed. It's over in a moment.",
   "A bad fall during a jump. You survive, with scars and a new respect for risk."
  ],
  "natural": [
   "old age",
   "You die peacefully, at home, with the people you love nearby.",
   ""
  ]
 },
 "SURVIVAL": {
  "cancer": 0.55,
  "cardio": 0.6,
  "traffic": 0.75,
  "rare": 0.5,
  "extreme": 0.5
 },
 "SERIOUS_HIT": {
  "health": -15,
  "happiness": -8,
  "money": -6
 },
 "MILITARY_SEMESTERS": 3,
 "DEFER_LIMIT_AGE": 24,
 "MAJORS": {
  "humanities": [
   "Humanities",
   [
    "language",
    "sensitivity",
    "reasoning"
   ]
  ],
  "social_science": [
   "Social sciences",
   [
    "reasoning",
    "communication",
    "language"
   ]
  ],
  "business": [
   "Business",
   [
    "strategy",
    "communication",
    "planning"
   ]
  ],
  "natural_science": [
   "Natural sciences",
   [
    "math_science",
    "reasoning",
    "intelligence"
   ]
  ],
  "engineering": [
   "Engineering",
   [
    "math_science",
    "execution",
    "reasoning"
   ]
  ],
  "computer_science": [
   "Computer science",
   [
    "reasoning",
    "math_science",
    "strategy"
   ]
  ],
  "medicine": [
   "Medicine",
   [
    "math_science",
    "memory",
    "willpower"
   ]
  ],
  "education": [
   "Education",
   [
    "communication",
    "sensitivity",
    "language"
   ]
  ],
  "arts": [
   "Arts",
   [
    "creativity",
    "expressiveness",
    "musicality"
   ]
  ],
  "sports": [
   "Sports science",
   [
    "athleticism",
    "stamina",
    "willpower"
   ]
  ],
  "military_science": [
   "Military science",
   [
    "leadership",
    "stamina",
    "willpower"
   ]
  ],
  "vocational": [
   "Applied vocational studies",
   [
    "execution",
    "adaptability",
    "communication"
   ]
  ],
  "nursing": [
   "Nursing",
   [
    "sensitivity",
    "stamina",
    "memory"
   ]
  ],
  "pharmacy": [
   "Pharmacy",
   [
    "memory",
    "math_science",
    "sensitivity"
   ]
  ],
  "music": [
   "Music",
   [
    "musicality",
    "singing",
    "expressiveness"
   ]
  ],
  "fine_arts": [
   "Fine art and design",
   [
    "creativity",
    "expressiveness",
    "planning"
   ]
  ],
  "performing_arts": [
   "Theatre, film and dance",
   [
    "acting",
    "dance",
    "expressiveness"
   ]
  ]
 },
 "GENERAL_MAJORS": [
  "humanities",
  "social_science",
  "business",
  "natural_science",
  "engineering",
  "computer_science",
  "nursing",
  "pharmacy",
  "education"
 ],
 "UNI_MAJORS": {
  "uni_medical": [
   "medicine"
  ],
  "uni_medical_local": [
   "medicine"
  ],
  "uni_education": [
   "education"
  ],
  "uni_arts": [
   "music",
   "fine_arts",
   "performing_arts"
  ],
  "uni_sports": [
   "sports"
  ],
  "uni_institute": [
   "natural_science",
   "engineering",
   "computer_science"
  ],
  "uni_military": [
   "military_science"
  ],
  "uni_junior": [
   "vocational",
   "business",
   "computer_science",
   "arts"
  ],
  "uni_arts_national": [
   "music",
   "fine_arts",
   "performing_arts"
  ],
  "uni_music": [
   "music"
  ],
  "uni_fine_art": [
   "fine_arts"
  ],
  "uni_performing": [
   "performing_arts"
  ],
  "uni_sports_seoul": [
   "sports"
  ],
  "uni_sports_regional": [
   "sports"
  ]
 },
 "TRANSFER_LADDER": [
  "uni_junior",
  "uni_regional_private",
  "uni_capital",
  "uni_flagship",
  "uni_seoul_mid",
  "uni_seoul_top",
  "uni_seoul_national"
 ],
 "SOCIAL_HABITS": [
  "new_people",
  "explore"
 ],
 "RETIRE_AGE": 62,
 "CAREER_FIRST_DECISION": 3,
 "CAREER_DECISION_EVERY": 5,
 "BUSINESS_LOAN": 30,
 "DEBT_PAYMENT": 3,
 "BUSINESS_SUCCESS_Q": 1.2,
 "BUSINESS_FAIL_Q": 0.42,
 "LEAVES": {
  "working_holiday": [
   "Working holiday abroad (one year)",
   {
    "language": 4,
    "adaptability": 3,
    "money": 1,
    "happiness": 2,
    "network": 1
   }
  ],
  "travel": [
   "Travel the world (one year)",
   {
    "adaptability": 3,
    "sensitivity": 2,
    "curiosity": 1,
    "money": -4,
    "happiness": 4
   }
  ],
  "part_time": [
   "Work part-time full-time (one year)",
   {
    "execution": 2,
    "communication": 1,
    "money": 4,
    "happiness": -1
   }
  ],
  "business": [
   "Start a business (one year)",
   {
    "strategy": 3,
    "execution": 3,
    "adaptability": 2,
    "money": -4
   }
  ],
  "exam_prep": [
   "Prepare for the civil service exam (one year)",
   {
    "memory": 3,
    "willpower": 3,
    "happiness": -3
   }
  ],
  "rest": [
   "Take a break to rest (one year)",
   {
    "happiness": 4,
    "health": 3,
    "money": -1
   }
  ]
 },
 "ACAD_MU": 49,
 "ACAD_SD": 17,
 "RECORD_SHIFT": 5.5,
 "NAESIN_MU": 49.3,
 "NAESIN_SD": 12.3,
 "ESSAY_MU": 49.8,
 "ESSAY_SD": 21.1,
 "NAESIN_POINTS": [
  [
   0,
   1
  ],
  [
   0.1,
   1.5
  ],
  [
   0.34,
   2.3
  ],
  [
   0.66,
   3.2
  ],
  [
   0.9,
   4.1
  ],
  [
   1,
   5
  ]
 ],
 "SUNEUNG_CUM": [
  0.04,
  0.11,
  0.23,
  0.4,
  0.6,
  0.77,
  0.89,
  0.96
 ],
 "SUNEUNG_AREAS": [
  [
   "korean",
   "Korean",
   {
    "language": 0.5,
    "reasoning": 0.3,
    "memory": 0.2
   }
  ],
  [
   "math",
   "Math",
   {
    "math_science": 0.6,
    "reasoning": 0.4
   }
  ],
  [
   "english",
   "English",
   {
    "language": 0.6,
    "learning": 0.4
   }
  ],
  [
   "inquiry",
   "Inquiry",
   {
    "memory": 0.4,
    "math_science": 0.3,
    "reasoning": 0.3
   }
  ]
 ],
 "AREA_NOISE_SD": 4,
 "ADMISSION_TRACKS": {
  "record": [
   "School record",
   "Mostly your naesin grades."
  ],
  "review": [
   "Comprehensive review",
   "Your record, activities and an interview, read as a whole."
  ],
  "essay": [
   "Essay",
   "A written exam on the day. Your grades matter little; competition is fierce."
  ],
  "practical": [
   "Practical exam",
   "An audition or physical test decides most of it."
  ],
  "academy": [
   "Academy exam",
   "The academy's own written exam, fitness test and interview."
  ],
  "overseas": [
   "Overseas application",
   "Applied directly abroad: grades, language tests and essays."
  ],
  "regular": [
   "Regular admission",
   "Your Suneung score."
  ]
 },
 "NO_JEONGSI": [
  "uni_institute",
  "uni_military",
  "uni_abroad",
  "uni_arts_national"
 ],
 "OPEN_DOOR": {
  "uni_junior": 0.55,
  "uni_regional_private": 0.3
 },
 "MAJOR_CUT": {
  "computer_science": 3,
  "business": 2,
  "engineering": 1,
  "humanities": -2,
  "vocational": -1,
  "nursing": 5,
  "pharmacy": 14,
  "education": 3
 },
 "COSMETIC_OPTIONS": {
  "skin": [
   "Skin and minor procedures",
   "Laser treatments, fillers, a dermatologist on speed dial. Small changes, quick recovery.",
   4,
   2,
   0.05,
   0
  ],
  "eyelid": [
   "Double eyelid surgery",
   "A crease in the upper eyelid. A common, quick procedure; the swelling takes a few weeks.",
   5,
   4,
   0.1,
   1
  ],
  "nose": [
   "Nose job",
   "Reshaping the nose. Weeks of splints and swelling.",
   12,
   5,
   0.15,
   2
  ],
  "contour": [
   "Facial contouring",
   "Jaw and cheekbone surgery. A big operation, months to settle, and real risks.",
   20,
   8,
   0.25,
   5
  ]
 },
 "COSMETIC_ORDER": [
  "skin",
  "eyelid",
  "nose",
  "contour"
 ],
 "COSMETIC_RESERVE": 10,
 "ATTR_HELP": {
  "looks": "How you present yourself: grooming, style, posture and confidence on top of the face you were born with. Exercise builds it too: the gym, personal training, running, swimming, yoga and daily exercise all show in the mirror, as does skin care. Weighs heavily on your chances of meeting a soulmate, and helps with modelling scouts. Training improves it only up to your natural potential; cosmetic surgery is the one thing that can go past it. Fades slowly after 30.",
  "height": "Mostly decided by genes and childhood health. You can't train it, and it isn't graded against targets. It matters for some sports and modelling.",
  "physique": "Your build, balance and body control. Part of the athlete score for sports schools, and helps with modelling scouts. Fades slowly after 30, more slowly if you exercise every day.",
  "stamina": "Endurance and physical capacity. Raises how much fatigue you can carry in a busy plan before you wear down. Counts for sports schools and the military academy. Fades after 30, more slowly if you exercise every day.",
  "athleticism": "Speed, agility, reactions and coordination. The core of the athlete score: sports middle and high schools, sports science programmes and competitions.",
  "constitution": "How robust your body is: illness, recovery, sleep. A strong constitution adds years to your natural lifespan and lowers the risk of serious illness; a very weak one can mean alternative military service.",
  "singing": "Voice, pitch and breath. Counts toward arts schools and auditions (your best arts skill is the one that counts), and toward idol auditions.",
  "dance": "Rhythm, choreography and precision. Counts toward arts schools and auditions, and dance crews.",
  "musicality": "Understanding and making music: instruments, composing. Counts toward arts schools and auditions.",
  "acting": "Expressing emotion and becoming a character. Counts toward arts schools and auditions.",
  "expressiveness": "Getting thoughts and feelings across, in words, face or art. Part of every arts admission, and helps in performances.",
  "creativity": "Original ideas and making things. Part of every arts admission; helps in content creation and some activities.",
  "intelligence": "Understanding and abstract thinking. The biggest single part of the academic score that decides special high schools, the Suneung and most universities. Also weighs heavily on your chances of meeting a soulmate, and on essay exams.",
  "reasoning": "Logic and problem solving. Part of the academic, science and essay scores; helps in debates and contests, and in most majors.",
  "math_science": "Numbers and science. Part of the academic score, the core of science high schools and science institutes, and the Math and Inquiry areas of the Suneung.",
  "language": "Reading, writing and foreign languages. Part of the academic score, the Korean and English areas of the Suneung, essays, language schools, studying abroad and transfer exams.",
  "memory": "Storing and recalling information. Part of the academic score and the Korean and Inquiry areas of the Suneung; key for medicine and the civil service exam. Declines a little after 60.",
  "learning": "How fast you pick things up. Makes all your training count for more, and is part of the academic score and the English area of the Suneung.",
  "courage": "Facing fear and new challenges. Part of the military academy score. Activities that need nerve (auditions, debate, competitive sport) build it and go better with it.",
  "resilience": "Holding up under pressure. Part of the academic score, and lifts your Suneung score on the day.",
  "willpower": "Sticking to goals. Part of the academic score and your school record, lifts your university GPA, and matters for athletes, the military and the civil service exam.",
  "sensitivity": "Empathy and emotional understanding. Counts for teacher training (education universities) and the humanities.",
  "extraversion": "How much you're drawn to people and new settings. Neither high nor low is better, and it isn't graded.",
  "charisma": "Presence and likeability. Raises your chances of meeting a soulmate.",
  "communication": "Listening, speaking and persuading. Counts for teacher training (education universities) and fits the social sciences, business and education.",
  "leadership": "Leading a group to a goal. Helps in clubs, student council and the military; fits military science.",
  "strategy": "Turning ideas into plans. Fits business and computer science, and decides whether a business you start during a leave of absence succeeds.",
  "planning": "Time, schedules and resources. Part of your school record (naesin) and of the vocational and meister-school score.",
  "execution": "Getting things done. Part of the vocational and meister-school score, and of whether a business you start succeeds.",
  "adaptability": "Coping with change and new places. Fits applied vocational studies. Grows through moves, studying abroad, military service and working holidays."
 },
 "TRAIT_HELP": {
  "lucky": "Good things find you. Makes good happenings more likely, nudges your activities toward better results, and helps in lotteries for school places. Shows itself only after it has visibly tipped events a couple of times.",
  "unlucky": "Things go wrong more often. Makes bad happenings more likely and slightly raises the risk of serious illness and accidents. You only find out by living with it.",
  "benefactor": "Someone steps in when you're in trouble. In bad events, there's a chance a helper halves the damage; it also improves your odds of surviving a serious illness or accident.",
  "people_luck": "You end up surrounded by good people. Good friendships and teachers come more often; betrayals, gossip and toxic groups less often.",
  "opportunist": "You notice chances others miss. Makes mixed happenings (opportunities with a cost) more likely to come your way.",
  "risk_dodge": "Close calls go your way. A chance to escape bad happenings entirely, and lower risk of traffic and extreme-sports accidents.",
  "intuition": "A good gut. When it's high, you see a rough percentage next to your admission odds.",
  "clutch": "You perform when it counts. Better luck on the Suneung and other exam days, in competitions, admissions and transfer exams.",
  "wealth_luck": "Money tends to come your way: windfalls more often, investment losses less often.",
  "love_luck": "Raises your chances of meeting a soulmate. Shows itself when love finds you.",
  "positivity": "You look on the bright side. Setbacks hit a little softer, and you're more likely to grow from them.",
  "pessimism": "You expect the worst. Setbacks hit a little harder, and you're less likely to grow from them.",
  "bounce_back": "How fast you recover. Softens bad events and stress, and makes growing from a setback more likely.",
  "self_efficacy": "Believing you can do it. Better results in activities; low self-belief invites the habit of avoiding challenges. Changes with your successes and failures.",
  "self_control": "Resisting temptation. Low self-control lets bad habits like endless scrolling, overspending, drinking and smoking creep in, and makes them harder to quit.",
  "competitive": "You hate to lose. Better in competitions, but extra stress when you enter them.",
  "curiosity": "You want to know. Makes it more likely that trying something new reveals a hidden talent.",
  "perfectionism": "Nothing is ever good enough. Slightly better results, but more stress in every period.",
  "grit": "You keep going. Repeating an activity pays off more, procrastination is less likely, and quitting bad habits is easier.",
  "adventurous": "You go toward risk. Risky activities swing wider (great or bad), and the risk of accidents goes up."
 },
 "TRAITS_GENERAL_HELP": "Traits are hidden. Mind traits (how you think and feel) show themselves as you grow up — usually in your teens — if they're clearly high or low. Fate traits (luck) show only after they have visibly tipped events a couple of times, so some may stay a mystery your whole life. Everything is revealed at the end. Traits move a little with what happens to you, but never far from what you were born with.",
 "HOWTO": {
  "focus": [
   "Choosing a focus",
   [
    "Everyone gets the common curriculum for their age. Your focus areas (up to 3) get extra training on top.",
    "Focusing on something also shows its potential (the stars) sooner, and makes an ability you haven't noticed yet appear.",
    "Numbers are your current ability. Their colour compares you with others your age: gold is exceptional, green strong, grey average or behind.",
    "Stars are potential: how far the ability can go. Three stars is average; each star is about 14 points of potential. Faded stars mean it's still uncertain. See 'What do the stars mean?' for the full scale.",
    "Some areas (arts and sports) need paid lessons and cost money.",
    "Tap (i) on any ability to see what it changes in the game: which schools, exams, events and jobs it counts for.",
    "Tip: play to your strengths for selective schools, or shore up a weakness that's holding you back. Choosing no focus is allowed."
   ]
  ],
  "stars": [
   "What the stars mean",
   [
    "Stars show potential: the highest an ability can grow by adulthood. The number next to them is where you are now.",
    "★ 1 star — potential 30–50. About 4 in 100 abilities.",
    "★★ 2 stars — potential 51–64. About 22 in 100.",
    "★★★ 3 stars — potential 65–78. About 43 in 100. This is the average: most people have three stars in most things.",
    "★★★★ 4 stars — potential 79–92. About 25 in 100. A real strength.",
    "★★★★★ 5 stars — potential 93–99. About 6 in 100. A rare gift.",
    "Each star is about 14 points of potential. With ordinary schooling people reach about 86% of their potential by adulthood, and about 95% with lots of focused training — so one star is worth roughly 12 points of adult ability.",
    "Example: a 3-star ability (potential about 72) usually ends up around 62; a 5-star one (about 95) around 82, or 90 if you train it hard.",
    "Potential is hidden at first. '?????' means not known yet. Faded stars mean a range: three bright and one faded means 'three or four'. Focusing on an ability, trying activities and growing up all narrow it down; by 19 everything is known.",
    "Stars compare you with everyone; the colour of the number compares you with people your age right now."
   ]
  ],
  "planner": [
   "Planning your time",
   [
    "Each period you have a time budget for activities. A fresh handful is offered each time, and you start from an empty plan.",
    "Fatigue: too much and you get worn down (health and happiness drop). Stamina raises how much you can take.",
    "Stress: high stress costs happiness. Bounce-back softens it.",
    "Money: some activities cost money every period; a part-time job earns it.",
    "Activities build the abilities listed under 'Builds'. How well it goes depends on your ability, your traits and luck.",
    "Some activities unlock others (a club leads to running a club, books to debate).",
    "Habits, good and bad, aren't planned: they take root and fade on their own, depending on your traits.",
    "Between jobs you have far more free time (7 instead of 3 while working): a good moment to build a routine. Certificates, internships and online courses help the job hunt."
   ]
  ],
  "school": [
   "Choosing a school",
   [
    "'Guaranteed' schools always take you. 'Lottery' is pure chance. Selective schools and auditions depend on your abilities.",
    "Safe, Match, Reach and Long shot describe your odds. Greyed-out options show what you're missing.",
    "If a selective school turns you down, you choose again."
   ]
  ],
  "susi": [
   "How early admission works",
   [
    "Each application is a university and a major. Popular majors like computer science or business need a little more.",
    "You can send up to six early applications. Science institutes, military academies, junior colleges and applications abroad don't count toward the six.",
    "School record: decided mainly by your naesin (school grades, 1 is best, 5 is lowest). The card shows the typical cut and your grade.",
    "Comprehensive review: your record plus activities, awards and an interview.",
    "Essay: a written exam. Your grades matter little, but competition is fierce and the result is very uncertain. Essays count toward the six.",
    "Practical exam: auditions and physical tests for arts and sports programmes.",
    "Suneung minimum: many top programmes also require minimum Suneung grades, e.g. 'best 3 areas total 7 or lower'. Pass the track but miss the minimum and you're out.",
    "If any early application accepts you, you go to one of them (or give them all up). You can't apply in regular admission.",
    "You can also skip early admission and wait for the Suneung."
   ]
  ],
  "jeongsi": [
   "How regular admission works",
   [
    "You apply after the Suneung, knowing your scores. Up to three applications.",
    "Decided mainly by your Suneung score. Arts and sports programmes add a practical exam.",
    "Each application is a university and a major; popular majors need a little more.",
    "Open universities take anyone."
   ]
  ]
 },
 "ATTR_EPITHET": {
  "looks": "The face everyone remembers",
  "height": "The tallest in every photo",
  "physique": "Built like an athlete",
  "stamina": "Still running at the finish",
  "athleticism": "Fastest on the block",
  "constitution": "Never catches a cold",
  "singing": "A voice made for the stage",
  "dance": "Born on the beat",
  "musicality": "Hears music everywhere",
  "acting": "A different person on stage",
  "expressiveness": "A mesmerizing storyteller",
  "creativity": "Full of ideas nobody had",
  "intelligence": "The sharpest mind in class",
  "reasoning": "Always asks why",
  "math_science": "Numbers come easy",
  "language": "Has a way with words",
  "memory": "Never forgets a thing",
  "learning": "Picks it up in a day",
  "courage": "First to jump in",
  "resilience": "Keeps calm under pressure",
  "willpower": "Never gives up",
  "sensitivity": "Notices how everyone feels",
  "extraversion": "Friends with everyone",
  "charisma": "Lights up the room",
  "communication": "Talks anyone round",
  "leadership": "Everyone follows",
  "strategy": "Always three moves ahead",
  "planning": "Colour-coded planner",
  "execution": "Gets it done",
  "adaptability": "At home anywhere"
 },
 "EPITHET_NEWBORN": "A whole life ahead",
 "BIRTH_ORDER": [
  [
   1,
   62.4
  ],
  [
   2,
   30.6
  ],
  [
   3,
   6
  ],
  [
   4,
   1
  ]
 ],
 "RELIGIONS": [
  [
   "none",
   "No religion",
   56.1
  ],
  [
   "protestant",
   "Protestant",
   19.7
  ],
  [
   "buddhist",
   "Buddhist",
   15.5
  ],
  [
   "catholic",
   "Catholic",
   7.9
  ]
 ],
 "HOUSEHOLDS": [
  [
   "both",
   "Mother and father",
   95
  ],
  [
   "mother",
   "Mother only",
   5
  ]
 ],
 "GRANDPARENTS_AT_HOME": {
  "d": 0.04,
  "e": 0.08,
  "m": 0.15
 },
 "HOME_TENURE": [
  [
   "own",
   "Owned"
  ],
  [
   "jeonse",
   "Jeonse (lump-sum lease)"
  ],
  [
   "monthly",
   "Monthly rent"
  ]
 ],
 "TENURE_WEIGHTS": {
  "comfortable": [
   75,
   20,
   5
  ],
  "ordinary": [
   52,
   30,
   18
  ],
  "tight": [
   25,
   30,
   45
  ]
 },
 "HOME_TYPES": [
  [
   "apartment",
   "Apartment",
   "an apartment in a big complex, with a convenience store and three academies at the gate"
  ],
  [
   "villa",
   "Low-rise villa (multi-unit house)",
   "a flat in a four-storey villa on a narrow street, where parking is a daily negotiation"
  ],
  [
   "house",
   "Detached house",
   "a detached house with a small yard and a persimmon tree"
  ],
  [
   "officetel",
   "Officetel",
   "an officetel studio above a row of shops: one room, one kitchen corner, lots of light"
  ],
  [
   "oneroom",
   "One-room studio",
   "a one-room studio where the crib takes up half the floor"
  ],
  [
   "banjiha",
   "Semi-basement (banjiha)",
   "a semi-basement flat whose window looks out at the feet of people walking by"
  ],
  [
   "farmhouse",
   "Farmhouse",
   "a farmhouse at the edge of the rice fields, where the bus comes four times a day"
  ]
 ],
 "HOME_TYPE_WEIGHTS": {
  "d": {
   "comfortable": {
    "apartment": 88,
    "house": 8,
    "villa": 4
   },
   "ordinary": {
    "apartment": 70,
    "villa": 18,
    "house": 5,
    "officetel": 5,
    "oneroom": 2
   },
   "tight": {
    "apartment": 42,
    "villa": 30,
    "oneroom": 12,
    "officetel": 6,
    "house": 4,
    "banjiha": 6
   }
  },
  "e": {
   "comfortable": {
    "apartment": 70,
    "house": 30
   },
   "ordinary": {
    "apartment": 60,
    "house": 25,
    "villa": 15
   },
   "tight": {
    "apartment": 40,
    "house": 30,
    "villa": 25,
    "oneroom": 5
   }
  },
  "m": {
   "comfortable": {
    "house": 60,
    "farmhouse": 25,
    "apartment": 15
   },
   "ordinary": {
    "farmhouse": 45,
    "house": 40,
    "apartment": 15
   },
   "tight": {
    "farmhouse": 55,
    "house": 40,
    "villa": 5
   }
  }
 },
 "PARENT_JOBS": {
  "comfortable": [
   "Doctor",
   "Lawyer",
   "Engineer at a big company",
   "Civil servant",
   "Professor",
   "Business owner",
   "Pharmacist",
   "Office worker at a large firm",
   "Homemaker"
  ],
  "ordinary": [
   "Office worker",
   "Teacher",
   "Nurse",
   "Civil servant",
   "Shop owner",
   "Engineer",
   "Accountant",
   "Police officer",
   "Daycare teacher",
   "Bank clerk"
  ],
  "tight": [
   "Factory worker",
   "Delivery driver",
   "Construction worker",
   "Care worker",
   "Restaurant worker",
   "Cleaner",
   "Security guard",
   "Convenience store clerk",
   "Taxi driver",
   "Part-time worker"
  ]
 },
 "RURAL_JOBS": [
  "Farmer",
  "Rice farmer",
  "Greenhouse farmer"
 ],
 "COASTAL_JOBS": [
  "Fisher",
  "Fish market trader"
 ],
 "GRDP_NATIONAL": 4948,
 "REGION_GRDP": {
  "서울특별시": 6122,
  "부산광역시": 3708,
  "대구광역시": 3137,
  "인천광역시": 4119,
  "대전광역시": 3822,
  "울산광역시": 8519,
  "세종특별자치시": 4461,
  "경기도": 4700,
  "강원특별자치도": 4256,
  "충청북도": 5633,
  "충청남도": 6776,
  "전북특별자치도": 3798,
  "경상북도": 5230,
  "경상남도": 4655,
  "제주특별자치도": 3991,
  "전남광주통합특별시": 4971
 },
 "REGION_BIRTHS": {
  "서울특별시": 45516,
  "부산광역시": 14010,
  "대구광역시": 10819,
  "인천광역시": 16581,
  "대전광역시": 7673,
  "울산광역시": 5574,
  "세종특별자치시": 2954,
  "경기도": 76309,
  "강원특별자치도": 6677,
  "충청북도": 8229,
  "충청남도": 10242,
  "전북특별자치도": 7045,
  "전남광주통합특별시": 15214,
  "경상북도": 10417,
  "경상남도": 13802,
  "제주특별자치도": 3279
 },
 "BIRTHS_PER_YEAR": 254341,
 "LIFE_TABLE_YEAR": 2024,
 "PLAYTIME_MINUTES": 35,
 "EMPLOYERS": {
  "large": [
   "Large company",
   "company",
   [
    "documents",
    "test",
    "interview1",
    "interview2"
   ],
   3,
   true,
   5,
   2,
   0,
   0,
   "The best pay and benefits, long hours. Most only consider 4-year graduates, and recruiting takes a whole quarter."
  ],
  "mid": [
   "Mid-size company",
   "company",
   [
    "documents",
    "interview1",
    "interview2"
   ],
   2,
   false,
   4,
   1,
   0,
   0,
   "Decent pay, steadier hours. A 4-year degree helps a lot on paper."
  ],
  "small": [
   "Small business",
   "company",
   [
    "documents",
    "interview"
   ],
   1,
   false,
   3,
   1,
   0,
   0,
   "Easier to get into and you learn everything; lower pay, and some places are shaky."
  ],
  "pt_field": [
   "Field work (construction, logistics)",
   "parttime",
   [
    "interview"
   ],
   0,
   false,
   3,
   0,
   0.06,
   2,
   "The best hourly pay of any part-time job. Hard on the body: tiring, and injuries happen."
  ],
  "pt_delivery": [
   "Delivery rider",
   "parttime",
   [
    "interview"
   ],
   0,
   false,
   3,
   0,
   0.04,
   1,
   "Good pay when it's busy. Rain, traffic and long hours on the road."
  ],
  "pt_cafe": [
   "Café",
   "parttime",
   [
    "interview"
   ],
   0,
   false,
   1,
   0,
   0,
   0,
   "Minimum wage, friendly regulars, busy mornings."
  ],
  "pt_store": [
   "Convenience store",
   "parttime",
   [
    "interview"
   ],
   0,
   false,
   1,
   0,
   0,
   0,
   "Easy work at minimum wage — so everyone wants it, and most applicants are turned away."
  ],
  "public": [
   "Public sector or licensed profession",
   "route",
   [],
   0,
   false,
   4,
   1,
   0,
   0,
   ""
  ],
  "own": [
   "Your own business",
   "route",
   [],
   0,
   false,
   7,
   1,
   0,
   0,
   ""
  ],
  "police": [
   "Police officer",
   "route",
   [],
   0,
   false,
   4,
   1,
   0.03,
   1,
   "Shifts, patrols and paperwork. A steady public salary and a pension."
  ],
  "firefighter": [
   "Firefighter",
   "route",
   [],
   0,
   false,
   4,
   1,
   0.05,
   1,
   "Fires, rescues and ambulance calls. Hard on the body, deeply respected."
  ],
  "soldier": [
   "Career soldier",
   "route",
   [],
   0,
   false,
   4,
   1,
   0.02,
   1,
   "An officer or non-commissioned officer: frequent moves, housing on base, a military pension."
  ],
  "civil": [
   "Civil servant",
   "route",
   [],
   0,
   false,
   4,
   1,
   0,
   0,
   "A desk at a district office or ministry. Modest pay, rarely laid off, home on time most days."
  ],
  "teacher": [
   "Teacher",
   "route",
   [],
   0,
   false,
   4,
   1,
   0,
   0,
   "A public school teacher: classes, homeroom, school trips, and long holidays."
  ],
  "doctor": [
   "Doctor",
   "route",
   [],
   0,
   false,
   8,
   2,
   0,
   1,
   "Licensed physician. Brutal hours in the first years, then one of the best-paid careers in the country."
  ],
  "lawyer": [
   "Lawyer",
   "route",
   [],
   0,
   false,
   7,
   2,
   0,
   1,
   "Contracts, cases and clients. Long hours at a firm, or your own practice later."
  ],
  "cpa": [
   "Certified public accountant",
   "route",
   [],
   0,
   false,
   6,
   2,
   0,
   1,
   "Audits and tax at an accounting firm. Busy season is very busy."
  ],
  "patent": [
   "Patent attorney",
   "route",
   [],
   0,
   false,
   7,
   2,
   0,
   0,
   "Patents and trademarks for inventors and companies. Science background, legal work."
  ],
  "developer": [
   "Software developer",
   "company",
   [
    "documents",
    "test",
    "interview1"
   ],
   2,
   false,
   5,
   2,
   0,
   0,
   "Code, deadlines and stand-up meetings. Pay grows fast if you're good."
  ],
  "public_corp": [
   "Public corporation",
   "company",
   [
    "documents",
    "test",
    "interview1",
    "interview2"
   ],
   2,
   true,
   4,
   1,
   0,
   0,
   "A state-owned company: steady hours and almost no layoffs — but less pay than a big private company."
  ],
  "nurse": [
   "Nurse",
   "route",
   [],
   0,
   false,
   4,
   1,
   0.01,
   2,
   "Shifts on a hospital ward: nights, weekends, and patients who remember you."
  ],
  "pilot": [
   "Airline pilot",
   "company",
   [
    "documents",
    "test",
    "physical",
    "interview1"
   ],
   3,
   true,
   7,
   2,
   0,
   1,
   "An airline cadet program: years of flight training first, then the right-hand seat and, later, your own command."
  ],
  "attendant": [
   "Flight attendant",
   "company",
   [
    "documents",
    "interview1",
    "interview2"
   ],
   2,
   false,
   4,
   1,
   0,
   1,
   "Long-haul flights, jet lag and a different city every week. Recruiting is famously selective."
  ],
  "chef": [
   "Chef",
   "company",
   [
    "documents",
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.03,
   1,
   "A restaurant kitchen: burns, rushes and a head chef who shouts. Good chefs move up fast."
  ],
  "researcher": [
   "Researcher",
   "company",
   [
    "documents",
    "test",
    "interview1"
   ],
   2,
   true,
   5,
   2,
   0,
   0,
   "A research lab at a company or institute: experiments, papers and patents."
  ],
  "mechanic": [
   "Car mechanic",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.03,
   1,
   "Engines, lifts and greasy hands. Certificates and experience count more than degrees."
  ],
  "driver": [
   "Bus driver",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   0,
   0.01,
   1,
   "A city bus route: early starts, the same stops every day, and a steady wage."
  ],
  "judge": [
   "Judge",
   "route",
   [],
   0,
   false,
   7,
   2,
   0,
   1,
   "A judge at a district court: hearings, rulings, and a stack of case files that never shrinks."
  ],
  "prosecutor": [
   "Prosecutor",
   "route",
   [],
   0,
   false,
   7,
   2,
   0,
   1,
   "Investigations and indictments at a prosecutors' office. Prestige, long nights, frequent transfers."
  ],
  "pharmacist": [
   "Pharmacist",
   "route",
   [],
   0,
   false,
   6,
   1,
   0,
   0,
   "A pharmacy counter: prescriptions, advice and regulars who trust you. Later, perhaps your own pharmacy."
  ],
  "pd": [
   "TV producer (PD)",
   "company",
   [
    "documents",
    "test",
    "interview1",
    "interview2"
   ],
   3,
   true,
   5,
   2,
   0,
   1,
   "Broadcast shows, impossible schedules and edit rooms at 3 a.m. One of the most competitive hires there is."
  ],
  "reporter": [
   "Reporter",
   "company",
   [
    "documents",
    "test",
    "interview1"
   ],
   2,
   true,
   4,
   2,
   0,
   1,
   "Chasing stories, deadlines every day, and a byline with your name on it."
  ],
  "marketer": [
   "Marketer",
   "company",
   [
    "documents",
    "interview1",
    "interview2"
   ],
   2,
   true,
   4,
   2,
   0,
   0,
   "Campaigns, brands and slide decks. Half data, half instinct."
  ],
  "architect": [
   "Architect",
   "company",
   [
    "documents",
    "interview1"
   ],
   2,
   true,
   4,
   2,
   0,
   1,
   "Drawings, models and site visits. Long apprenticeship, buildings that outlive you."
  ],
  "designer": [
   "Designer",
   "company",
   [
    "documents",
    "interview1"
   ],
   1,
   false,
   3,
   2,
   0,
   0,
   "Logos, layouts, apps and products. Your portfolio matters more than anything else."
  ],
  "librarian": [
   "Librarian",
   "company",
   [
    "documents",
    "interview"
   ],
   1,
   true,
   3,
   1,
   0,
   0,
   "Quiet stacks, school visits and book clubs. A calm, steady job."
  ],
  "photographer": [
   "Photographer",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0,
   0,
   "Weddings, products and portraits. Freelance work: busy seasons and quiet ones."
  ],
  "writer": [
   "Writer",
   "company",
   [
    "interview"
   ],
   1,
   false,
   2,
   1,
   0,
   0,
   "Novels, web fiction or scripts. Most earn little; a few become famous."
  ],
  "idol": [
   "Idol trainee",
   "company",
   [
    "documents",
    "interview1",
    "interview2"
   ],
   2,
   false,
   4,
   2,
   0.02,
   2,
   "Agency auditions, years of training, and a debut that may or may not come."
  ],
  "athlete": [
   "Professional athlete",
   "company",
   [
    "documents",
    "physical",
    "interview"
   ],
   2,
   false,
   5,
   2,
   0.08,
   2,
   "A pro team contract. Training camps, injuries, and a career that ends early."
  ],
  "trainer": [
   "Fitness trainer",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.02,
   0,
   "Personal training at a gym. Your own body is your business card."
  ],
  "hairdresser": [
   "Hairdresser",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0,
   1,
   "Years as an assistant, then your own chair, and maybe your own salon."
  ],
  "florist": [
   "Florist",
   "company",
   [
    "interview"
   ],
   1,
   false,
   2,
   1,
   0,
   0,
   "Early markets, wedding orders and a shop that smells of roses."
  ],
  "bartender": [
   "Bartender",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0,
   1,
   "Night shifts, cocktails and stories from the other side of the bar."
  ],
  "guard": [
   "Security guard",
   "company",
   [
    "interview"
   ],
   1,
   false,
   2,
   0,
   0,
   1,
   "Apartment complexes and office lobbies: long shifts, quiet nights."
  ],
  "farmer": [
   "Farmer",
   "company",
   [
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.03,
   1,
   "Rice paddies, greenhouses and the weather as your boss. Back in the countryside where you were born."
  ],
  "musician": [
   "Musician",
   "company",
   [
    "interview1"
   ],
   1,
   false,
   2,
   1,
   0,
   0,
   "Orchestra seats, church choirs, session work, bands and teaching on the side — usually several at once. An audition counts more than a degree."
  ],
  "actor": [
   "Actor or dancer",
   "company",
   [
    "interview1",
    "interview2"
   ],
   1,
   false,
   2,
   1,
   0.02,
   1,
   "Auditions, small theatres, ensemble roles and the occasional TV part. Most hold a second job."
  ],
  "arts_teacher": [
   "Music or art academy teacher",
   "company",
   [
    "documents",
    "interview1"
   ],
   1,
   true,
   2,
   1,
   0,
   0,
   "Teaching children piano, drawing or ballet at a neighbourhood academy. Steady, modest, and some students stay with you for years."
  ],
  "curator": [
   "Exhibition and performance planner",
   "company",
   [
    "documents",
    "interview1",
    "interview2"
   ],
   2,
   true,
   3,
   2,
   0,
   0,
   "Planning exhibitions, concerts and festivals for a gallery, arts centre or agency. Long hours around opening nights."
  ],
  "sports_instructor": [
   "Sports instructor",
   "company",
   [
    "physical",
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.02,
   0,
   "Teaching swimming, taekwondo or football to children and adults at a sports centre."
  ],
  "banker": [
   "Bank clerk",
   "company",
   [
    "documents",
    "test",
    "interview1"
   ],
   2,
   true,
   4,
   2,
   0,
   0,
   "Counters, loans and customers who want it done yesterday. Steady pay, careful work, and a suit every day."
  ],
  "factory": [
   "Factory worker",
   "company",
   [
    "physical",
    "interview"
   ],
   1,
   false,
   3,
   1,
   0.04,
   1,
   "Shifts on a production line: machines, overtime in busy months, and a team that covers for each other."
  ]
 },
 "APPLY_ORDER": [
  "large",
  "public_corp",
  "banker",
  "developer",
  "researcher",
  "pilot",
  "attendant",
  "mid",
  "pd",
  "reporter",
  "marketer",
  "architect",
  "designer",
  "librarian",
  "athlete",
  "idol",
  "small",
  "factory",
  "driver",
  "mechanic",
  "chef",
  "musician",
  "actor",
  "curator",
  "arts_teacher",
  "sports_instructor",
  "photographer",
  "writer",
  "trainer",
  "hairdresser",
  "florist",
  "bartender",
  "guard",
  "farmer",
  "pt_field",
  "pt_delivery",
  "pt_cafe",
  "pt_store"
 ],
 "JOB_RANK": [
  "pharmacist",
  "judge",
  "prosecutor",
  "cpa",
  "patent",
  "lawyer",
  "doctor",
  "large",
  "public_corp",
  "banker",
  "soldier",
  "firefighter",
  "police",
  "civil",
  "teacher",
  "developer",
  "public",
  "own",
  "pd",
  "athlete",
  "idol",
  "reporter",
  "marketer",
  "architect",
  "mid",
  "pilot",
  "researcher",
  "attendant",
  "nurse",
  "small",
  "factory",
  "chef",
  "mechanic",
  "driver",
  "designer",
  "librarian",
  "musician",
  "actor",
  "curator",
  "arts_teacher",
  "sports_instructor",
  "photographer",
  "trainer",
  "hairdresser",
  "florist",
  "bartender",
  "writer",
  "farmer",
  "guard",
  "pt_field",
  "pt_delivery",
  "pt_cafe",
  "pt_store"
 ],
 "STAGE_NAMES": {
  "documents": "Documents",
  "test": "Aptitude test",
  "interview1": "First interview",
  "interview2": "Final interview",
  "interview": "Interview",
  "written": "Written exam",
  "physical": "Fitness test",
  "first": "First round",
  "second": "Second round",
  "demo": "Essay and demonstration lesson"
 },
 "DOC_BAR": {
  "large": 70,
  "mid": 54,
  "small": 40,
  "developer": 56,
  "public_corp": 70,
  "pilot": 70,
  "attendant": 52,
  "chef": 48,
  "researcher": 64,
  "mechanic": 46,
  "driver": 44,
  "pd": 68,
  "reporter": 68,
  "marketer": 64,
  "architect": 58,
  "designer": 50,
  "librarian": 52,
  "idol": 50,
  "athlete": 50,
  "arts_teacher": 45,
  "curator": 58,
  "banker": 70
 },
 "INTERVIEW_BAR": {
  "large": 54,
  "mid": 50,
  "small": 44,
  "developer": 50,
  "public_corp": 55,
  "pilot": 52,
  "attendant": 62,
  "chef": 52,
  "researcher": 50,
  "mechanic": 50,
  "driver": 48,
  "pd": 60,
  "reporter": 62,
  "marketer": 60,
  "architect": 50,
  "designer": 56,
  "librarian": 46,
  "photographer": 54,
  "writer": 64,
  "idol": 76,
  "athlete": 58,
  "trainer": 56,
  "hairdresser": 52,
  "florist": 50,
  "bartender": 48,
  "guard": 40,
  "farmer": 44,
  "musician": 54,
  "actor": 55,
  "arts_teacher": 52,
  "curator": 60,
  "sports_instructor": 52,
  "banker": 58,
  "factory": 44
 },
 "PARTTIME_BASE": {
  "pt_field": 0.85,
  "pt_delivery": 0.75,
  "pt_cafe": 0.5,
  "pt_store": 0.3
 },
 "UNI_CAREER": {
  "uni_seoul_national": [
   22,
   "After graduating: big companies and research labs open their doors; the name carries weight everywhere."
  ],
  "uni_medical": [
   0,
   "After graduating: a licensed doctor after internship and residency — a secure, well-paid career, but a long road."
  ],
  "uni_medical_local": [
   0,
   "After graduating: a licensed doctor, usually working in your home region."
  ],
  "uni_institute": [
   18,
   "After graduating: research jobs and tech companies recruit here directly."
  ],
  "uni_seoul_top": [
   16,
   "After graduating: a strong name for big companies, plus a huge alumni network."
  ],
  "uni_seoul_mid": [
   9,
   "After graduating: a 4-year Seoul degree clears most document screens; big companies are possible."
  ],
  "uni_womens": [
   7,
   "After graduating: a 4-year Seoul degree and a loyal alumni network, especially in teaching, public offices and mid-sized companies."
  ],
  "uni_education": [
   0,
   "After graduating: elementary school teacher after the teacher exam — stable, but a narrow path."
  ],
  "uni_military": [
   0,
   "After graduating: years of service as an officer; a guaranteed job, little choice."
  ],
  "uni_flagship": [
   7,
   "After graduating: respected in its region; good for public corporations and local employers."
  ],
  "uni_capital": [
   3,
   "After graduating: a 4-year degree near Seoul; internships are within reach."
  ],
  "uni_regional_private": [
   0,
   "After graduating: a 4-year degree opens most applications, but big companies rarely pick from here."
  ],
  "uni_junior": [
   -6,
   "After graduating: you can start work two years earlier, with hands-on certificates — but many large companies only accept 4-year degrees."
  ],
  "uni_arts": [
   1,
   "After graduating: arts careers are built on your portfolio more than your degree; steady jobs are scarce."
  ],
  "uni_sports": [
   0,
   "After graduating: pro teams, national team coaching and sports jobs; outside sports it counts as a 4-year degree."
  ],
  "uni_abroad": [
   10,
   "After graduating: language skills stand out; some Korean employers value it, some don't know the school."
  ],
  "uni_open": [
   -4,
   "After graduating: a 4-year degree you can earn while working; employers rank it below campus degrees."
  ],
  "uni_womens_top": [
   10,
   "After graduating: a top Seoul degree and one of the strongest alumni networks in the country."
  ],
  "uni_arts_national": [
   5,
   "After graduating: the most respected arts degree in the country; orchestras, theatres and studios know the name."
  ],
  "uni_music": [
   2,
   "After graduating: orchestras, church choirs, music academies and lessons; steady jobs are scarce."
  ],
  "uni_fine_art": [
   3,
   "After graduating: design studios, agencies, galleries and teaching; your portfolio matters more than your degree."
  ],
  "uni_performing": [
   2,
   "After graduating: auditions, small theatres, film sets and dance companies; most actors also hold a second job."
  ],
  "uni_sports_seoul": [
   4,
   "After graduating: coaching, fitness, sports companies and the PE teaching exam; outside sports it counts as a Seoul 4-year degree."
  ],
  "uni_sports_regional": [
   1,
   "After graduating: coaching, gyms, leisure and sports centres."
  ]
 },
 "FIRST_MARRIAGE_AGE": {
  "male": 33.9,
  "female": 31.6
 },
 "MOTHER_AGE_AT_BIRTH": 33.7,
 "MULTIPLE_BIRTH_PCT": 5.7,
 "ART_BIRTH_PCT": 15.1,
 "PARTNER_NAMES": {
  "male": [
   "Junho",
   "Minseok",
   "Hyunwoo",
   "Jaewon",
   "Taeyang",
   "Sungmin",
   "Donghyun",
   "Woojin",
   "Jihoon",
   "Seungwoo",
   "Yoonho",
   "Kyungmin"
  ],
  "female": [
   "Soyeon",
   "Minji",
   "Yerin",
   "Jiwon",
   "Dahye",
   "Eunji",
   "Sujin",
   "Hyerin",
   "Nayeon",
   "Seulgi",
   "Yujin",
   "Harin"
  ]
 },
 "PARTNER_SURNAMES": [
  "Kim",
  "Lee",
  "Park",
  "Choi",
  "Jung",
  "Kang",
  "Cho",
  "Yoon",
  "Jang",
  "Lim",
  "Han",
  "Oh",
  "Seo",
  "Shin"
 ],
 "MEET_LINES": {
  "class": "%s sits two rows ahead of you. One day you realise you've been watching the back of their head for a whole lesson.",
  "academy": "%s goes to the same hagwon. You start taking the same late bus home, on purpose.",
  "church": "%s is in your church youth group. The retreat ends; the group chat doesn't.",
  "friend": "A friend introduces you to %s from the school down the road. You text until two in the morning.",
  "campus": "%s is in your major. A group project turns into late-night ramyeon, then into something more.",
  "club": "%s is in your club. At every after-party you somehow end up at the same end of the table.",
  "blind": "A friend sets you up on a blind date (sogaeting) with %s. It goes better than either of you expected.",
  "work": "%s works on another team. Lunch together turns into dinner together.",
  "app": "You match with %s on a dating app. The first date runs three hours over.",
  "hobby": "You meet %s at a weekend running club. Soon you're finishing every course side by side.",
  "wedding": "You meet %s at a friend's wedding. You keep talking long after the buffet closes."
 },
 "DATING_BAN_SCHOOLS": [
  "hs_gifted",
  "hs_science",
  "hs_language",
  "hs_jasago",
  "mid_private_rep"
 ],
 "SINGLE_SEX_SCHOOLS": [
  "mid_girls",
  "mid_boys",
  "mid_private_rep",
  "hs_girls",
  "hs_boys"
 ],
 "FRIEND_GROUPS": {
  "study": [
   "The study group",
   "Top of the class: shared notes, mock-exam scores and the same study café every night.",
   {
    "career": 3,
    "learning": 2,
    "memory": 2,
    "happiness": -1
   }
  ],
  "artsy": [
   "The arts & sports crowd",
   "Dance practice, the band room, the field after school — always busy, always loud.",
   {
    "happiness": 3,
    "athleticism": 2,
    "expressiveness": 2,
    "career": -1
   }
  ],
  "social": [
   "The popular crowd",
   "Everyone knows them. Group photos, birthday parties, a little drama every week.",
   {
    "relationships": 4,
    "extraversion": 2,
    "charisma": 2,
    "career": -2
   }
  ],
  "close": [
   "One or two close friends",
   "Games, comics and long talks. Small, but it lasts.",
   {
    "happiness": 2,
    "sensitivity": 2,
    "communication": 1
   }
  ]
 },
 "FRIEND_GROUP_ROMANCE": {
  "study": 0.8,
  "artsy": 1.2,
  "social": 1.4,
  "close": 0.8
 },
 "MARRY_HAZARD": [
  [
   25,
   0.02
  ],
  [
   28,
   0.09
  ],
  [
   31,
   0.24
  ],
  [
   34,
   0.34
  ],
  [
   37,
   0.3
  ],
  [
   41,
   0.17
  ],
  [
   46,
   0.07
  ],
  [
   55,
   0.02
  ],
  [
   99,
   0.0
  ]
 ],
 "NATURAL_FERTILITY": [
  [
   29,
   0.93
  ],
  [
   34,
   0.8
  ],
  [
   37,
   0.62
  ],
  [
   40,
   0.42
  ],
  [
   43,
   0.15
  ],
  [
   99,
   0.03
  ]
 ],
 "IVF_SUCCESS": [
  [
   34,
   0.38
  ],
  [
   37,
   0.31
  ],
  [
   40,
   0.21
  ],
  [
   42,
   0.11
  ],
  [
   99,
   0.04
  ]
 ],
 "IVF_CYCLES_PER_YEAR": 2,
 "IVF_TWINS": 0.14,
 "IVF_TRIPLETS": 0.01,
 "NATURAL_TWINS": 0.012,
 "INFERTILE_BASE": 0.05,
 "INFERTILE_PER_YEAR": 0.015,
 "DATING_BAN_CAUGHT": 0.35,
 "STRICT_PRIVATE_HS": 0.3,
 "MALE_MARRIAGE_SHIFT": 4.1,
 "CHILD_FAMILY_EVENTS": [
  [
   "chuseok",
   "Chuseok at your grandparents': three generations, a mountain of jeon, and cousins comparing report cards.",
   {
    "relationships": 2,
    "happiness": 2
   },
   30
  ],
  [
   "grandparent",
   "Your grandmother passes away in the spring. At the funeral hall the adults talk late into the night, and you learn how to bow properly.",
   {
    "happiness": -5,
    "sensitivity": 3,
    "resilience": 2
   },
   15
  ],
  [
   "job_loss",
   "One of your parents loses their job when the company cuts staff. For a while the house is very quiet, and dinner is very simple.",
   {
    "money": -6,
    "happiness": -3,
    "resilience": 2
   },
   10
  ],
  [
   "divorce",
   "Your parents divorce. They both tell you it isn't your fault — separately, more than once.",
   {
    "happiness": -8,
    "relationships": -3,
    "resilience": 3,
    "adaptability": 2
   },
   6
  ],
  [
   "trip",
   "A family trip to Jeju: tangerines, wind, and your parents laughing more than you've seen in years.",
   {
    "happiness": 5,
    "relationships": 2,
    "money": -2
   },
   20
  ],
  [
   "pet",
   "Your family adopts a dog from a shelter. It sleeps on your bed, and nobody pretends otherwise.",
   {
    "happiness": 5,
    "sensitivity": 2
   },
   8
  ],
  [
   "pet_cat",
   "A stray kitten follows your mother home from the apartment parking lot. A week later it has a name, a bed it never uses, and the best spot on the sofa.",
   {
    "happiness": 5,
    "sensitivity": 2
   },
   4
  ]
 ],
 "LIFE_LENGTHS": [
  30,
  60,
  90
 ],
 "YEARLY_UNTIL": {
  "30": 30,
  "60": 60,
  "90": 200
 },
 "PACE_FACTOR": {
  "30": 0.7,
  "60": 1.2,
  "90": 2.6
 },
 "DECISIONS": {
  "crush": {
   "first": [
    "You can't stop thinking about %s. What do you do?",
    [
     [
      "Tell them how you feel",
      "confess"
     ],
     [
      "Keep it to yourself",
      "secret"
     ]
    ]
   ],
   "rejected": [
    "It's happening again: %s. Last time you said it out loud, it didn't go well.",
    [
     [
      "Say it anyway — braver this time",
      "brave"
     ],
     [
      "Write a letter instead",
      "letter"
     ],
     [
      "Keep it to yourself this time",
      "secret"
     ]
    ]
   ],
   "secret": [
    "%s — and this time you don't want to regret saying nothing.",
    [
     [
      "Tell them how you feel",
      "brave"
     ],
     [
      "Ask a friend to find out first",
      "ask_friend"
     ],
     [
      "Keep it to yourself",
      "secret"
     ]
    ]
   ],
   "after": [
    "After %s, you weren't sure you'd feel this way again. Then: %s.",
    [
     [
      "Ask them out",
      "confess"
     ],
     [
      "Become friends first, take it slow",
      "slow"
     ],
     [
      "Not ready yet",
      "secret"
     ]
    ]
   ]
  },
  "caught": {
   "first": [
    "Do you keep seeing each other?",
    [
     [
      "Keep seeing each other — more carefully",
      "keep"
     ],
     [
      "Break up",
      "break"
     ]
    ]
   ],
   "again": [
    "Caught again. This time you're both called into the office, and your parents come in.",
    [
     [
      "Only outside school from now on",
      "keep"
     ],
     [
      "Break up for real",
      "break"
     ]
    ]
   ]
  },
  "cheated": {
   "first": [
    "You find out %s has been seeing someone else.",
    [
     [
      "Forgive them",
      "forgive"
     ],
     [
      "Leave",
      "leave"
     ]
    ]
   ],
   "again": [
    "%s has been seeing someone else — again. You forgave them once.",
    [
     [
      "One last chance",
      "forgive"
     ],
     [
      "Leave for good",
      "leave"
     ]
    ]
   ]
  },
  "doubts": {
   "first": [
    "Things with %s haven't felt right for a while.",
    [
     [
      "Stay and work on it",
      "stay"
     ],
     [
      "Break up",
      "leave"
     ]
    ]
   ],
   "again": [
    "It's back: things with %s still don't feel right, even after your last talk.",
    [
     [
      "Try couples counselling",
      "counsel"
     ],
     [
      "Take a break for a while",
      "pause"
     ],
     [
      "Break up",
      "leave"
     ]
    ]
   ]
  },
  "proposal": {
   "first": [
    "You and %s have started talking about marriage.",
    [
     [
      "Get married",
      "marry"
     ],
     [
      "Not yet",
      "wait"
     ]
    ]
   ],
   "again": [
    "%s brings up marriage again — and this time wants a real answer.",
    [
     [
      "Get married",
      "marry"
     ],
     [
      "Ask for one more year",
      "wait"
     ],
     [
      "Say you don't want to marry",
      "never"
     ]
    ]
   ]
  },
  "divorce": {
   "first": [
    "You and %s barely speak any more.",
    [
     [
      "Try counselling",
      "try"
     ],
     [
      "Divorce",
      "divorce"
     ]
    ]
   ],
   "again": [
    "Counselling didn't fix it. You and %s are strangers at the same table.",
    [
     [
      "Live apart for a while",
      "apart"
     ],
     [
      "Divorce",
      "divorce"
     ]
    ]
   ]
  },
  "kids_plan": {
   "first": [
    "Do you want children?",
    [
     [
      "Yes, let's try",
      "yes"
     ],
     [
      "Not yet",
      "later"
     ],
     [
      "No children",
      "no"
     ]
    ]
   ],
   "again": [
    "Two years on, the question comes back: children?",
    [
     [
      "Yes, let's try now",
      "yes"
     ],
     [
      "Not yet — after we buy a home",
      "later"
     ],
     [
      "We've decided: no children",
      "no"
     ]
    ]
   ]
  },
  "ivf": {
   "first": [
    "A year of trying, and still no pregnancy. The doctor talks about infertility (nanim) and IVF (siheomgwan).",
    [
     [
      "Start IVF",
      "ivf"
     ],
     [
      "Keep trying naturally",
      "natural"
     ],
     [
      "Stop trying",
      "stop"
     ]
    ]
   ],
   "again": [
    "Another year without a pregnancy. You've been through %s IVF cycles so far.",
    [
     [
      "Another round at the same clinic",
      "ivf"
     ],
     [
      "Move to a bigger clinic in Seoul (costs more, slightly better odds)",
      "ivf_plus"
     ],
     [
      "Take a year off from treatment",
      "natural"
     ],
     [
      "Stop trying",
      "stop"
     ]
    ]
   ]
  },
  "more_kids": {
   "second": [
    "Another child?",
    [
     [
      "Yes",
      "yes"
     ],
     [
      "No, we're complete",
      "no"
     ]
    ]
   ],
   "third": [
    "A third child? Strangers already call you brave.",
    [
     [
      "Yes — a big family",
      "yes"
     ],
     [
      "No, we're complete",
      "no"
     ]
    ]
   ]
  },
  "lend": {
   "first": [
    "An old friend asks to borrow money. They swear it's only for a month.",
    [
     [
      "Lend it",
      "lend"
     ],
     [
      "Say no",
      "refuse"
     ]
    ]
   ],
   "burned": [
    "Another friend asks to borrow money. You remember the last time.",
    [
     [
      "Lend only what you can afford to lose",
      "small"
     ],
     [
      "Help another way — a job lead, a cheaper room",
      "help"
     ],
     [
      "Say no",
      "refuse"
     ]
    ]
   ],
   "repaid": [
    "A friend asks to borrow money. Last time it came back with dinner on top.",
    [
     [
      "Lend it",
      "lend"
     ],
     [
      "Lend half",
      "small"
     ],
     [
      "Say no",
      "refuse"
     ]
    ]
   ]
  },
  "military": {
   "first": [
    "Your military service is still ahead of you. Enlist this year?",
    [
     [
      "Enlist now",
      "yes"
     ],
     [
      "Not yet",
      "no"
     ]
    ]
   ],
   "again": [
    "Another year. Friends are posting photos from basic training.",
    [
     [
      "Enlist now — get it over with",
      "yes"
     ],
     [
      "Enlist with a friend on the buddy program",
      "buddy"
     ],
     [
      "Wait one more year",
      "no"
     ]
    ]
   ],
   "last": [
    "You're close to the deferral limit (%s). The army won't wait much longer.",
    [
     [
      "Enlist now",
      "yes"
     ],
     [
      "Enlist with a friend on the buddy program",
      "buddy"
     ],
     [
      "Use the last year",
      "no"
     ]
    ]
   ]
  },
  "parttime": {
   "first": [
    "You're working part-time. Apply for full-time jobs this year?",
    [
     [
      "Apply",
      "apply"
     ],
     [
      "Not this year",
      "no"
     ]
    ]
   ],
   "again": [
    "Another year of part-time work. Your manager offers you more shifts.",
    [
     [
      "Apply for full-time jobs",
      "apply"
     ],
     [
      "Take the extra shifts",
      "shifts"
     ],
     [
      "Study for a certificate first",
      "cert"
     ]
    ]
   ],
   "failed": [
    "Last year's applications didn't work out. Try again?",
    [
     [
      "Apply again — rewrite the résumé first",
      "apply"
     ],
     [
      "Study for a certificate first",
      "cert"
     ],
     [
      "Not this year",
      "no"
     ]
    ]
   ]
  },
  "cosmetic_go": {
   "first": [
    "You've saved enough for it: %s. Go ahead?",
    [
     [
      "Go ahead",
      "yes"
     ],
     [
      "Not yet",
      "wait"
     ],
     [
      "Drop the idea",
      "drop"
     ]
    ]
   ],
   "again": [
    "The money for the %s has been sitting there a year. Still want it?",
    [
     [
      "Book it now",
      "yes"
     ],
     [
      "Spend it on a trip instead",
      "trip"
     ],
     [
      "Drop the idea",
      "drop"
     ]
    ]
   ]
  },
  "home": {
   "first": [
    "Your first full-time paycheck. Where do you live now?",
    [
     [
      "Stay with your parents and save",
      "parents"
     ],
     [
      "Rent a studio: a deposit, then monthly rent (wolse)",
      "wolse"
     ],
     [
      "A jeonse lease: one big deposit on a bank loan, no monthly rent",
      "jeonse"
     ]
    ]
   ],
   "married": [
    "Married life needs a home. Where do you two live?",
    [
     [
      "Rent together: a deposit and monthly rent (wolse)",
      "wolse"
     ],
     [
      "A jeonse lease on a bank loan",
      "jeonse"
     ],
     [
      "Move in with your parents for now",
      "parents"
     ],
     [
      "Stay where you are",
      "keep"
     ]
    ]
   ],
   "buy": [
    "You've saved enough for a down payment. Buy a home?",
    [
     [
      "Buy an apartment on a mortgage",
      "buy"
     ],
     [
      "Keep renting for now",
      "keep"
     ]
    ]
   ]
  },
  "insurance": {
   "first": [
    "HR asks: do you want private health insurance on top of the national health plan?",
    [
     [
      "Sign up — a small premium every month",
      "yes"
     ],
     [
      "No, the national plan is enough",
      "no"
     ]
    ]
   ]
  },
  "invest": {
   "first": [
    "You have some savings now. Where does the spare money go?",
    [
     [
      "A savings account: safe and slow",
      "savings"
     ],
     [
      "An index fund: up and down, up over time",
      "index"
     ],
     [
      "A leveraged ETF: double the swings, both ways",
      "leveraged"
     ],
     [
      "Crypto: could be anything",
      "crypto"
     ],
     [
      "Leave it in the bank as it is",
      "keep"
     ]
    ]
   ],
   "again": [
    "Your money is in: %s. Change anything?",
    [
     [
      "Keep them as they are",
      "keep"
     ],
     [
      "Move to a savings account",
      "savings"
     ],
     [
      "Move to an index fund",
      "index"
     ],
     [
      "Go bigger: a leveraged ETF",
      "leveraged"
     ],
     [
      "Go all in on crypto",
      "crypto"
     ],
     [
      "Cash out",
      "none"
     ]
    ]
   ]
  },
  "parental_leave": {
   "first": [
    "A new baby, and a job to go back to. Parental leave?",
    [
     [
      "Take a year of parental leave",
      "year"
     ],
     [
      "Take a few months",
      "months"
     ],
     [
      "Go straight back to work",
      "none"
     ]
    ]
   ],
   "again": [
    "Another baby. You took leave last time — and this time?",
    [
     [
      "A year of parental leave again",
      "year"
     ],
     [
      "A few months",
      "months"
     ],
     [
      "Straight back to work",
      "none"
     ]
    ]
   ]
  },
  "residency": {
   "first": [
    "You're a licensed doctor. Do a residency to become a specialist?",
    [
     [
      "Yes — years of residency, then a specialty",
      "yes"
     ],
     [
      "No — work at a local clinic as a general practitioner",
      "no"
     ]
    ]
   ]
  },
  "bench": {
   "first": [
    "%s years at the firm. Some colleagues are applying to become judges and prosecutors.",
    [
     [
      "Apply to become a judge",
      "judge"
     ],
     [
      "Apply to become a prosecutor",
      "prosecutor"
     ],
     [
      "Stay a lawyer",
      "stay"
     ]
    ]
   ]
  },
  "retire_money": {
   "own_kids": [
    "Your savings won't last at this rate. What do you do?",
    [
     [
      "Sell the apartment and move somewhere smaller",
      "downsize"
     ],
     [
      "Take a part-time job again",
      "work"
     ],
     [
      "Accept help from your children",
      "kids"
     ],
     [
      "Cut back on everything",
      "frugal"
     ]
    ]
   ],
   "own": [
    "Your savings won't last at this rate. What do you do?",
    [
     [
      "Sell the apartment and move somewhere smaller",
      "downsize"
     ],
     [
      "Take a part-time job again",
      "work"
     ],
     [
      "Cut back on everything",
      "frugal"
     ]
    ]
   ],
   "kids": [
    "Your savings won't last at this rate. What do you do?",
    [
     [
      "Move somewhere cheaper",
      "cheaper"
     ],
     [
      "Take a part-time job again",
      "work"
     ],
     [
      "Accept help from your children",
      "kids"
     ],
     [
      "Cut back on everything",
      "frugal"
     ]
    ]
   ],
   "none": [
    "Your savings won't last at this rate. What do you do?",
    [
     [
      "Move somewhere cheaper",
      "cheaper"
     ],
     [
      "Take a part-time job again",
      "work"
     ],
     [
      "Cut back on everything",
      "frugal"
     ]
    ]
   ]
  },
  "headhunt": {
   "first": [
    "A headhunter calls: a bigger company wants you, with a better title and salary.",
    [
     [
      "Take the offer",
      "take"
     ],
     [
      "Stay where you are",
      "stay"
     ]
    ]
   ],
   "again": [
    "Another headhunter, another offer. You've moved before — do it again?",
    [
     [
      "Move again",
      "take"
     ],
     [
      "Stay put this time",
      "stay"
     ]
    ]
   ]
  },
  "burnout": {
   "first": [
    "Months of overwork. You can't sleep, and your chest feels tight in the mornings.",
    [
     [
      "Take sick leave and recover",
      "rest"
     ],
     [
      "Push through",
      "push"
     ]
    ]
   ]
  },
  "extend": {
   "first": [
    "Retirement is next year. HR offers to keep you on as a contract worker for a few more years, at lower pay.",
    [
     [
      "Stay on a few more years",
      "yes"
     ],
     [
      "Retire as planned",
      "no"
     ]
    ]
   ]
  },
  "care": {
   "kids": [
    "You can't manage on your own any more. What now?",
    [
     [
      "A carer at home",
      "home"
     ],
     [
      "A nursing home",
      "facility"
     ],
     [
      "Move in with your children",
      "kids"
     ]
    ]
   ],
   "none": [
    "You can't manage on your own any more. What now?",
    [
     [
      "A carer at home",
      "home"
     ],
     [
      "A nursing home",
      "facility"
     ]
    ]
   ]
  },
  "sibling_loan": {
   "first": [
    "One of your siblings is starting a business and asks you for a loan.",
    [
     [
      "Lend the money",
      "lend"
     ],
     [
      "Say no, gently",
      "no"
     ]
    ]
   ]
  },
  "parent_care": {
   "sibs": [
    "Your parents can't live on their own any more. What does the family do?",
    [
     [
      "Move them in with you",
      "home"
     ],
     [
      "A care home — you pay",
      "facility"
     ],
     [
      "Share the care and the cost with your siblings",
      "share"
     ],
     [
      "Leave it to your siblings",
      "leave"
     ]
    ]
   ],
   "alone": [
    "Your parents can't live on their own any more, and you're the only child. What do you do?",
    [
     [
      "Move them in with you",
      "home"
     ],
     [
      "A care home — you pay",
      "facility"
     ]
    ]
   ]
  },
  "holiday": {
   "first": [
    "The holidays again: whose family do you visit first?",
    [
     [
      "Your parents first",
      "mine"
     ],
     [
      "Your in-laws first",
      "inlaws"
     ],
     [
      "Split the days fairly",
      "split"
     ],
     [
      "Skip it this year and travel",
      "travel"
     ]
    ]
   ]
  },
  "child_study": {
   "first": [
    "%s is ten. The other parents are comparing academy schedules. What about %s?",
    [
     [
      "Academies every evening, like everyone else",
      "heavy"
     ],
     [
      "A couple of academies, and free time",
      "some"
     ],
     [
      "No academies: let them play",
      "play"
     ]
    ]
   ]
  },
  "child_abroad": {
   "first": [
    "%s's teacher mentions that some classmates are going to study abroad. Should %s?",
    [
     [
      "Stay here",
      "stay"
     ],
     [
      "Boarding school abroad",
      "alone"
     ],
     [
      "Go abroad with one parent, the other stays and works",
      "with"
     ]
    ]
   ]
  },
  "child_path": {
   "art": [
    "%s wants to go to art school instead of a regular university.",
    [
     [
      "Support it",
      "support"
     ],
     [
      "Insist on a regular university",
      "push"
     ],
     [
      "Let them decide alone",
      "leave"
     ]
    ]
   ],
   "sports": [
    "%s wants to try to play sports professionally.",
    [
     [
      "Support it",
      "support"
     ],
     [
      "Insist on a regular university",
      "push"
     ],
     [
      "Let them decide alone",
      "leave"
     ]
    ]
   ],
   "work": [
    "%s wants to skip university and start working, learning a trade.",
    [
     [
      "Support it",
      "support"
     ],
     [
      "Insist on a regular university",
      "push"
     ],
     [
      "Let them decide alone",
      "leave"
     ]
    ]
   ]
  },
  "grandkid_care": {
   "first": [
    "%s is going back to work and asks if you can look after the baby on weekdays.",
    [
     [
      "Yes, every weekday",
      "yes"
     ],
     [
      "Some days a week",
      "some"
     ],
     [
      "No — you have your own life now",
      "no"
     ]
    ]
   ]
  },
  "retire_life": {
   "first": [
    "You're retired. Your days are your own for the first time in decades. How do you fill them?",
    [
     [
      "Volunteer: a food bank, a library, a school crossing",
      "volunteer"
     ],
     [
      "Classes at the community centre: calligraphy, singing, computers",
      "classes"
     ],
     [
      "A hiking club",
      "hiking"
     ],
     [
      "A baduk club",
      "baduk"
     ],
     [
      "Dance classes",
      "dance"
     ],
     [
      "Gateball with the neighbours",
      "gateball"
     ],
     [
      "Join the community choir",
      "choir"
     ],
     [
      "A walking group by the river",
      "walking"
     ],
     [
      "A vegetable plot",
      "garden"
     ],
     [
      "Public jobs for older people",
      "senior_job"
     ],
     [
      "Move back to your hometown",
      "hometown"
     ],
     [
      "Move to the countryside and farm (gwinong)",
      "farm"
     ],
     [
      "Rest. You've earned it",
      "rest"
     ]
    ]
   ],
   "again": [
    "A few years into retirement. Is your routine still working for you?",
    [
     [
      "Keep it as it is",
      "keep"
     ],
     [
      "Volunteer",
      "volunteer"
     ],
     [
      "Classes at the community centre",
      "classes"
     ],
     [
      "A hiking club",
      "hiking"
     ],
     [
      "A baduk club",
      "baduk"
     ],
     [
      "Dance classes",
      "dance"
     ],
     [
      "A vegetable plot",
      "garden"
     ],
     [
      "Public jobs for older people",
      "senior_job"
     ],
     [
      "Move back to your hometown",
      "hometown"
     ],
     [
      "Move to the countryside and farm (gwinong)",
      "farm"
     ],
     [
      "Slow down and rest",
      "rest"
     ]
    ]
   ]
  },
  "lonely": {
   "lonely": [
    "The days are long. Some weeks, the only voice you hear is the TV. What do you do?",
    [
     [
      "Start going to the senior centre (gyeongnodang)",
      "center"
     ],
     [
      "Sign up for check-in calls and home visits",
      "checkin"
     ],
     [
      "Adopt a dog",
      "pet"
     ],
     [
      "Move in with your children",
      "kids"
     ],
     [
      "Leave it — you're used to it",
      "none"
     ]
    ]
   ],
   "lonely_nokids": [
    "The days are long. Some weeks, the only voice you hear is the TV. What do you do?",
    [
     [
      "Start going to the senior centre (gyeongnodang)",
      "center"
     ],
     [
      "Sign up for check-in calls and home visits",
      "checkin"
     ],
     [
      "Adopt a dog",
      "pet"
     ],
     [
      "Leave it — you're used to it",
      "none"
     ]
    ]
   ],
   "depressed": [
    "You've stopped wanting to go out. You sleep badly, eat little, and nothing feels worth the effort. Your doctor asks how you've been, really.",
    [
     [
      "Tell the truth and start treatment",
      "treat"
     ],
     [
      "Start going to the senior centre (gyeongnodang)",
      "center"
     ],
     [
      "Sign up for check-in calls and home visits",
      "checkin"
     ],
     [
      "Say you're fine",
      "none"
     ]
    ]
   ],
   "lonely_dog": [
    "The days are long. Some weeks, the only voice you hear is the TV. What do you do?",
    [
     [
      "Start going to the senior centre (gyeongnodang)",
      "center"
     ],
     [
      "Sign up for check-in calls and home visits",
      "checkin"
     ],
     [
      "Move in with your children",
      "kids"
     ],
     [
      "Leave it — you're used to it",
      "none"
     ]
    ]
   ],
   "lonely_nokids_dog": [
    "The days are long. Some weeks, the only voice you hear is the TV. What do you do?",
    [
     [
      "Start going to the senior centre (gyeongnodang)",
      "center"
     ],
     [
      "Sign up for check-in calls and home visits",
      "checkin"
     ],
     [
      "Leave it — you're used to it",
      "none"
     ]
    ]
   ]
  },
  "pyebaek": {
   "first": [
    "The wedding is over. Do you hold a pyebaek — the traditional bow to the family, in hanbok — after the ceremony?",
    [
     [
      "Yes, a traditional pyebaek for the groom's family",
      "groom"
     ],
     [
      "Yes, but with both families together",
      "both"
     ],
     [
      "Skip it: just photos and the reception",
      "skip"
     ]
    ]
   ]
  },
  "pet_adopt": {
   "first": [
    "Your own paycheck at last. A shelter near work posts photos every week: dogs and cats waiting for a home. One of them keeps catching your eye.",
    [
     [
      "Adopt a dog from the shelter",
      "adopt"
     ],
     [
      "Adopt a cat from the shelter",
      "adopt_cat"
     ],
     [
      "Not now",
      "no"
     ]
    ]
   ],
   "after": [
    "It's been a while since you said goodbye to %s. The house is tidier, and much too quiet. Another pet?",
    [
     [
      "Adopt a dog from the shelter",
      "adopt"
     ],
     [
      "Adopt a cat from the shelter",
      "adopt_cat"
     ],
     [
      "Not yet",
      "no"
     ]
    ]
   ]
  },
  "junior_transfer": {
   "first": [
    "You have your junior college diploma — and the grades and English to try for a 4-year university, starting in third year. Do you?",
    [
     [
      "Take a private university's transfer exam (mostly English)",
      "private"
     ],
     [
      "Take a regional national university's transfer exam (English, your major and your GPA)",
      "national"
     ],
     [
      "Start looking for work",
      "work"
     ]
    ]
   ]
  }
 },
 "FRIEND_FOLLOWUPS": {
  "study": [
   "High school. Your old study group mostly ended up here too — same notes, higher stakes. How do you spend your breaks?",
   [
    [
     "stay",
     "Stick with the study group: shared notes, mock-exam rankings, the same study café",
     "study",
     "You stay with the study group. Everyone knows everyone's mock-exam score.",
     {
      "career": 3,
      "memory": 2,
      "happiness": -2
     }
    ],
    [
     "lead",
     "Start a study group of your own",
     "study",
     "You start your own study group. Organising six people's notes turns out to be its own subject.",
     {
      "leadership": 3,
      "planning": 2,
      "career": 2
     }
    ],
    [
     "club",
     "Take a break from rankings: join the school band or a sports club",
     "artsy",
     "You join a club. It's the first time in years nobody asks for your score.",
     {
      "happiness": 4,
      "expressiveness": 2,
      "career": -1
     }
    ]
   ]
  ],
  "artsy": [
   "High school. Your old crowd from the band room and the field is spread across different schools. How do you spend your breaks?",
   [
    [
     "stay",
     "Find the same kind of crowd: the dance club, the band, the team",
     "artsy",
     "You find your people again: the practice room is louder here, and so are you.",
     {
      "happiness": 3,
      "athleticism": 2,
      "expressiveness": 2
     }
    ],
    [
     "serious",
     "Get serious: practise every break for a competition",
     "artsy",
     "You spend every break practising for the next competition. Your friends bring you snacks.",
     {
      "willpower": 3,
      "stamina": 2,
      "expressiveness": 2,
      "happiness": -1
     }
    ],
    [
     "switch",
     "Try the study group — exam season is coming",
     "study",
     "You swap the band room for the study café. Your old friends say you've changed. You have, a little.",
     {
      "career": 3,
      "learning": 2,
      "happiness": -2
     }
    ]
   ]
  ],
  "social": [
   "High school. Your popular crowd from middle school is already planning the first group photo. How do you spend your breaks?",
   [
    [
     "stay",
     "Stay at the centre: parties, group chats, birthday events",
     "social",
     "You stay at the centre of things. Your phone never stops buzzing.",
     {
      "relationships": 3,
      "charisma": 2,
      "career": -2
     }
    ],
    [
     "president",
     "Run for class president",
     "social",
     "You run for class president. The speech goes better than the posters.",
     {
      "leadership": 4,
      "communication": 2,
      "career": 2
     }
    ],
    [
     "quiet",
     "Step back from the drama: just a couple of real friends",
     "close",
     "You step back from the crowd. Fewer messages, more real conversations.",
     {
      "happiness": 3,
      "sensitivity": 2,
      "relationships": -1
     }
    ]
   ]
  ],
  "close": [
   "High school. Your close friend from middle school is in a different class now. How do you spend your breaks?",
   [
    [
     "stay",
     "Keep your small circle — lunch together every day",
     "close",
     "You keep your small circle. Lunch together every day, whatever happens.",
     {
      "happiness": 2,
      "communication": 2
     }
    ],
    [
     "project",
     "Start something together: a webcomic, a game, a video channel",
     "close",
     "You and your friend start a webcomic. Twelve readers, all loyal.",
     {
      "creativity": 4,
      "execution": 2
     }
    ],
    [
     "open",
     "Push yourself: say yes to every invitation for a term",
     "social",
     "You say yes to every invitation for a whole term. Exhausting — and there are a lot more names in your phone.",
     {
      "extraversion": 3,
      "relationships": 3,
      "happiness": -1
     }
    ]
   ]
  ]
 },
 "CAREER_PROMPTS": {
  "first": "%s years of experience. You count as an experienced hire (gyeongnyeok) now. What next?",
  "mid": "%s years in. Recruiters call now and then, and your juniors ask you for advice. What next?",
  "senior": "%s years of experience. Fewer people your age get hired elsewhere — and more get pushed out. What next?"
 },
 "UNI_TRACKS": {
  "uni_seoul_national": {
   "record": [
    3,
    7
   ],
   "review": null
  },
  "uni_medical": {
   "record": [
    4,
    5
   ],
   "review": [
    3,
    4
   ],
   "essay": [
    4,
    5
   ]
  },
  "uni_medical_local": {
   "record": [
    3,
    4
   ],
   "review": [
    3,
    5
   ]
  },
  "uni_institute": {
   "review": null
  },
  "uni_seoul_top": {
   "record": [
    3,
    7
   ],
   "review": null,
   "essay": [
    3,
    6
   ]
  },
  "uni_seoul_mid": {
   "record": [
    2,
    5
   ],
   "review": null,
   "essay": [
    2,
    6
   ]
  },
  "uni_womens": {
   "record": [
    2,
    6
   ],
   "review": null,
   "essay": [
    2,
    6
   ]
  },
  "uni_education": {
   "record": [
    3,
    9
   ],
   "review": [
    3,
    9
   ]
  },
  "uni_military": {
   "academy": null
  },
  "uni_flagship": {
   "record": [
    2,
    7
   ],
   "review": null
  },
  "uni_capital": {
   "record": null,
   "review": null,
   "essay": null
  },
  "uni_regional_private": {
   "record": null,
   "review": null
  },
  "uni_junior": {
   "record": null
  },
  "uni_arts": {
   "practical": null
  },
  "uni_sports": {
   "practical": null
  },
  "uni_abroad": {
   "overseas": null
  },
  "uni_open": {},
  "uni_womens_top": {
   "record": [
    2,
    6
   ],
   "review": null,
   "essay": [
    2,
    6
   ]
  },
  "uni_arts_national": {
   "practical": null
  },
  "uni_music": {
   "practical": null
  },
  "uni_fine_art": {
   "practical": null
  },
  "uni_performing": {
   "practical": null
  },
  "uni_sports_seoul": {
   "practical": null
  },
  "uni_sports_regional": {
   "practical": null
  }
 },
 "JOB_MAJORS": {
  "developer": [
   [
    "computer_science",
    "engineering"
   ],
   "Needs a computer science or engineering degree."
  ],
  "researcher": [
   [
    "natural_science",
    "engineering",
    "computer_science",
    "medicine"
   ],
   "Needs a science, engineering or medicine degree."
  ],
  "architect": [
   [
    "engineering"
   ],
   "Needs an engineering degree."
  ],
  "designer": [
   [
    "arts",
    "computer_science",
    "humanities",
    "fine_arts"
   ],
   "Needs a design, arts or related degree."
  ],
  "arts_teacher": [
   [
    "music",
    "fine_arts",
    "performing_arts",
    "arts"
   ],
   "Needs a music, art or dance degree."
  ],
  "curator": [
   [
    "fine_arts",
    "music",
    "performing_arts",
    "arts",
    "humanities"
   ],
   "Needs an arts or humanities degree."
  ],
  "banker": [
   [
    "business",
    "social_science",
    "natural_science",
    "engineering",
    "humanities"
   ],
   "Needs a 4-year degree, usually in business or economics."
  ]
 },
 "EXAMS": {
  "civil": {
   "name": "Civil service exam",
   "job": "civil",
   "max_age": 59,
   "desc": "A written exam, then an interview. Far more people sit it than there are openings.",
   "stages": [
    [
     "written",
     [
      "memory",
      "willpower",
      "language"
     ],
     66
    ],
    [
     "interview",
     [
      "communication",
      "resilience"
     ],
     40
    ]
   ]
  },
  "police": {
   "name": "Police officer exam",
   "job": "police",
   "max_age": 40,
   "desc": "A written exam, a fitness test and an interview.",
   "stages": [
    [
     "written",
     [
      "memory",
      "willpower",
      "language"
     ],
     65
    ],
    [
     "physical",
     [
      "stamina",
      "athleticism",
      "physique"
     ],
     46
    ],
    [
     "interview",
     [
      "communication",
      "courage"
     ],
     42
    ]
   ]
  },
  "fire": {
   "name": "Firefighter exam",
   "job": "firefighter",
   "max_age": 40,
   "desc": "A written exam, a demanding fitness test and an interview.",
   "stages": [
    [
     "written",
     [
      "memory",
      "willpower",
      "math_science"
     ],
     66
    ],
    [
     "physical",
     [
      "stamina",
      "athleticism",
      "physique"
     ],
     50
    ],
    [
     "interview",
     [
      "communication",
      "courage"
     ],
     42
    ]
   ]
  },
  "soldier": {
   "name": "Career soldier selection",
   "job": "soldier",
   "max_age": 29,
   "desc": "Officer or non-commissioned officer selection: a written test, a fitness test and an interview.",
   "stages": [
    [
     "written",
     [
      "reasoning",
      "willpower",
      "language"
     ],
     52
    ],
    [
     "physical",
     [
      "stamina",
      "athleticism",
      "physique"
     ],
     46
    ],
    [
     "interview",
     [
      "leadership",
      "courage"
     ],
     42
    ]
   ]
  },
  "teacher": {
   "name": "Teacher employment exam",
   "job": "teacher",
   "needs_major": [
    "education"
   ],
   "desc": "For education graduates: a written first round, then an essay, an interview and a demonstration lesson.",
   "stages": [
    [
     "written",
     [
      "memory",
      "language",
      "reasoning"
     ],
     54
    ],
    [
     "demo",
     [
      "communication",
      "expressiveness",
      "leadership"
     ],
     46
    ]
   ]
  },
  "cpa": {
   "name": "CPA exam",
   "job": "cpa",
   "needs_degree": true,
   "desc": "Two rounds of accounting, tax, business and law. You need university business credits and an English test score to sit it.",
   "stages": [
    [
     "first",
     [
      "math_science",
      "reasoning",
      "memory"
     ],
     75
    ],
    [
     "second",
     [
      "math_science",
      "reasoning",
      "willpower"
     ],
     64
    ]
   ],
   "elite": true
  },
  "patent": {
   "name": "Patent attorney exam",
   "job": "patent",
   "needs_degree": true,
   "desc": "Two rounds of patent law and science. Most who pass studied science or engineering.",
   "stages": [
    [
     "first",
     [
      "reasoning",
      "memory",
      "language"
     ],
     78
    ],
    [
     "second",
     [
      "math_science",
      "reasoning",
      "willpower"
     ],
     69
    ]
   ],
   "elite": true
  },
  "bar": {
   "name": "Bar exam",
   "job": "lawyer",
   "needs_flag": "law_school_done",
   "max_tries": 5,
   "desc": "For law school graduates: several days of written exams. The number of attempts is limited.",
   "stages": [
    [
     "written",
     [
      "reasoning",
      "language",
      "memory"
     ],
     52
    ]
   ]
  },
  "medical": {
   "name": "Medical licensing exam",
   "job": "doctor",
   "needs_major": [
    "medicine"
   ],
   "desc": "For medical school graduates: a practical exam and a written exam.",
   "stages": [
    [
     "written",
     [
      "memory",
      "intelligence"
     ],
     30
    ]
   ]
  },
  "nurse": {
   "name": "Nursing licensing exam",
   "job": "nurse",
   "needs_major": [
    "nursing"
   ],
   "desc": "For nursing graduates: a written national licensing exam.",
   "stages": [
    [
     "written",
     [
      "memory",
      "sensitivity"
     ],
     32
    ]
   ]
  },
  "pharm": {
   "name": "Pharmacist licensing exam",
   "job": "pharmacist",
   "needs_major": [
    "pharmacy"
   ],
   "desc": "For pharmacy graduates: a written national licensing exam.",
   "stages": [
    [
     "written",
     [
      "memory",
      "math_science"
     ],
     34
    ]
   ]
  },
  "pe_teacher": {
   "name": "PE teaching exam",
   "job": "teacher",
   "needs_major": [
    "education",
    "sports"
   ],
   "desc": "For sports-science and education graduates: a written first round, then a practical skills test, an interview and a demonstration lesson.",
   "stages": [
    [
     "written",
     [
      "memory",
      "language",
      "reasoning"
     ],
     50
    ],
    [
     "physical",
     [
      "athleticism",
      "stamina",
      "physique"
     ],
     52
    ],
    [
     "demo",
     [
      "communication",
      "leadership",
      "expressiveness"
     ],
     46
    ]
   ]
  }
 },
 "EXAM_ORDER": [
  "civil",
  "police",
  "fire",
  "soldier",
  "teacher",
  "pe_teacher",
  "cpa",
  "patent",
  "bar",
  "medical",
  "nurse",
  "pharm"
 ],
 "EXAM_PREP_BONUS": 6,
 "LAW_SCHOOL_YEARS": 3,
 "LAW_SCHOOL_BAR": 58,
 "SALARY": {
  "large": 300,
  "public_corp": 270,
  "mid": 250,
  "small": 210,
  "developer": 290,
  "civil": 200,
  "police": 220,
  "firefighter": 220,
  "soldier": 220,
  "teacher": 230,
  "public": 230,
  "doctor": 600,
  "lawyer": 480,
  "cpa": 380,
  "patent": 430,
  "own": 400,
  "business_struggling": 150,
  "pt_field": 230,
  "pt_delivery": 240,
  "pt_cafe": 150,
  "pt_store": 140,
  "nurse": 270,
  "pilot": 450,
  "attendant": 270,
  "chef": 220,
  "researcher": 320,
  "mechanic": 230,
  "driver": 260,
  "judge": 520,
  "prosecutor": 500,
  "pharmacist": 450,
  "pd": 330,
  "reporter": 280,
  "marketer": 290,
  "architect": 270,
  "designer": 240,
  "librarian": 230,
  "photographer": 220,
  "writer": 170,
  "idol": 300,
  "athlete": 380,
  "trainer": 230,
  "hairdresser": 220,
  "florist": 200,
  "bartender": 220,
  "guard": 210,
  "farmer": 210,
  "musician": 220,
  "actor": 190,
  "arts_teacher": 210,
  "curator": 260,
  "sports_instructor": 220,
  "banker": 290,
  "factory": 240
 },
 "PAY_GROWTH": 0.03,
 "PARTNER_PAY": 170,
 "HOUSING_MONTHLY": {
  "parents": 0,
  "wolse": 60,
  "jeonse": 45,
  "own": 15
 },
 "MORTGAGE_MONTHLY": 140,
 "LIVING_AT_HOME": 70,
 "LIVING_ALONE": 185,
 "LIVING_PARTNER": 135,
 "CHILD_MONTHLY": 110,
 "INSURANCE_MONTHLY": 12,
 "LEAVE_PAY_SHARE": 0.5,
 "HOME_GROWTH": 0.02,
 "INVEST_RETURN": {
  "savings": [
   0.03,
   0.005,
   0
  ],
  "index": [
   0.06,
   0.16,
   -0.5
  ],
  "leveraged": [
   0.05,
   0.5,
   -0.95
  ],
  "crypto": [
   0.08,
   0.8,
   -0.9
  ]
 },
 "INVEST_NAMES": {
  "savings": "Savings account",
  "index": "Index fund",
  "leveraged": "Leveraged ETF",
  "crypto": "Crypto"
 },
 "INVEST_SHARE": {
  "savings": 0.7,
  "index": 0.5,
  "leveraged": 0.4,
  "crypto": 0.3
 },
 "INVEST_MIN": 500,
 "JEONSE_FRAUD": 0.006,
 "WOLSE_DEPOSIT": 1000,
 "JEONSE_DEPOSIT": 20000,
 "HOME_PRICE": 45000,
 "HOME_DOWN": 22000,
 "MORTGAGE_YEARS": 25,
 "INSURANCE_PAYOUT": {
  "hospital": 300,
  "cancer": 1500,
  "injury": 150
 },
 "PUBLIC_PENSION_RATE": 0.017,
 "NATIONAL_PENSION_RATE": 0.01,
 "NATIONAL_PENSION_CAP": 500,
 "ELITE_PEER": 67,
 "PAY_GROWTH_YEARS": 20,
 "INTERVIEW_ATTRS": {
  "attendant": [
   "communication",
   "charisma",
   "looks",
   "height"
  ],
  "chef": [
   "creativity",
   "execution",
   "stamina"
  ],
  "mechanic": [
   "execution",
   "stamina",
   "math_science"
  ],
  "driver": [
   "resilience",
   "stamina"
  ],
  "pd": [
   "creativity",
   "communication",
   "leadership"
  ],
  "reporter": [
   "communication",
   "language",
   "courage"
  ],
  "designer": [
   "creativity",
   "expressiveness"
  ],
  "photographer": [
   "creativity",
   "expressiveness"
  ],
  "writer": [
   "language",
   "creativity"
  ],
  "idol": [
   "looks",
   "singing",
   "dance",
   "charisma"
  ],
  "athlete": [
   "athleticism",
   "stamina",
   "physique"
  ],
  "trainer": [
   "athleticism",
   "communication"
  ],
  "hairdresser": [
   "creativity",
   "communication"
  ],
  "florist": [
   "creativity",
   "sensitivity"
  ],
  "bartender": [
   "charisma",
   "communication"
  ],
  "guard": [
   "stamina",
   "resilience"
  ],
  "farmer": [
   "stamina",
   "execution"
  ],
  "musician": [
   "musicality",
   "singing",
   "expressiveness"
  ],
  "actor": [
   "acting",
   "dance",
   "expressiveness",
   "charisma"
  ],
  "arts_teacher": [
   "communication",
   "expressiveness",
   "musicality"
  ],
  "curator": [
   "planning",
   "creativity",
   "communication"
  ],
  "sports_instructor": [
   "athleticism",
   "communication"
  ],
  "banker": [
   "communication",
   "planning",
   "resilience"
  ],
  "factory": [
   "execution",
   "stamina"
  ]
 },
 "PHYS_BAR": {
  "pilot": 54,
  "athlete": 64,
  "sports_instructor": 58,
  "factory": 48
 },
 "JOB_MIN_AGE": {
  "driver": 25,
  "guard": 30,
  "bartender": 20
 },
 "RANKS": {
  "company": [
   "Staff",
   "Assistant manager",
   "Manager",
   "Deputy general manager",
   "General manager",
   "Executive"
  ],
  "civil": [
   "Grade 9",
   "Grade 8",
   "Grade 7",
   "Grade 6",
   "Grade 5",
   "Grade 4"
  ]
 },
 "RANK_YEARS": [
  3,
  4,
  5,
  5,
  6
 ],
 "RANK_PAY": 0.06,
 "EXEC_BONUS": 0.3,
 "RAISE_STEP": 0.05,
 "RESIDENT_PAY": 0.55,
 "SPECIALIST_PAY": 1.4,
 "RESIDENCY_YEARS": 4,
 "BENCH_YEARS": 5,
 "RATE_START": 3.5,
 "RATE_SD": 0.6,
 "HOME_CRASH": 0.025,
 "HOME_BOOM": 0.04,
 "PARENT_SUPPORT": 30,
 "PARENT_SUPPORT_AGE": 45,
 "INHERITANCE": {
  "comfortable": 25000,
  "ordinary": 5000,
  "tight": 0
 },
 "SENIOR_JOB_PAY": 100,
 "KID_HELP": 30,
 "IMF_LAYOFF": 0.3,
 "HISTORY": [
  [
   1945,
   "liberation",
   "%s: liberation — Japanese colonial rule over Korea ends. You're %s, and people pour into the streets waving flags.",
   {
    "happiness": 5
   }
  ],
  [
   1950,
   "war",
   "%s: the Korean War breaks out. You're %s. Families flee south with whatever they can carry, and for three years nowhere feels safe.",
   {
    "happiness": -8,
    "health": -4,
    "money": -6,
    "resilience": 4
   }
  ],
  [
   1953,
   "armistice",
   "%s: an armistice stops the fighting. You're %s. Cities lie in ruins, and families are split by a border no one can cross.",
   {
    "happiness": 2
   }
  ],
  [
   1970,
   "expressway",
   "%s: the expressway between Seoul and Busan opens. You're %s. A trip that used to take most of a day now takes a few hours.",
   {
    "happiness": 1
   }
  ],
  [
   1974,
   "subway",
   "%s: Seoul's first subway line opens. You're %s, and riding it is an event in itself.",
   {
    "happiness": 1
   }
  ],
  [
   1983,
   "reunion_tv",
   "%s: a TV broadcast to reunite families separated by the Korean War runs for months. You're %s. The whole country watches strangers find their brothers, sisters and parents, and cries with them.",
   {
    "sensitivity": 2,
    "relationships": 1
   }
  ],
  [
   1986,
   "asiangames",
   "%s: Seoul hosts the Asian Games. You're %s.",
   {
    "happiness": 1
   }
  ],
  [
   1988,
   "olympics",
   "%s: Seoul hosts the Summer Olympics. You're %s, and the whole country is glued to the TV.",
   {
    "happiness": 2
   }
  ],
  [
   1997,
   "imf",
   "%s: the Asian financial crisis hits Korea, and the government turns to the IMF for a bailout. You're %s. Companies collapse, layoffs are everywhere, and people line up to donate their gold to help pay the country's debts.",
   {
    "money": -5,
    "happiness": -4
   }
  ],
  [
   2002,
   "worldcup",
   "%s: Korea co-hosts the World Cup and makes it to the semi-finals. You're %s, out in the streets in red with millions of others.",
   {
    "happiness": 4,
    "relationships": 2
   }
  ],
  [
   2008,
   "gfc",
   "%s: the global financial crisis reaches Korea. Stocks plunge, the won falls, and hiring freezes. You're %s.",
   {
    "money": -3,
    "happiness": -2
   }
  ],
  [
   2018,
   "pyeongchang",
   "%s: PyeongChang hosts the Winter Olympics. You're %s.",
   {
    "happiness": 1
   }
  ],
  [
   2020,
   "covid",
   "%s: COVID-19 arrives. You're %s. Masks everywhere, schools that start the year online, shops that never reopen.",
   {
    "happiness": -3,
    "relationships": -2
   }
  ]
 ],
 "PAST_YEARS": [
  1930,
  1940,
  1950,
  1960,
  1970,
  1985,
  2000
 ],
 "PRICE_INDEX": {
  "1960": 1.48,
  "1961": 1.6,
  "1962": 1.7,
  "1963": 2.06,
  "1964": 2.66,
  "1965": 3.02,
  "1966": 3.36,
  "1967": 3.73,
  "1968": 4.13,
  "1969": 4.64,
  "1970": 5.38,
  "1971": 6.11,
  "1972": 6.82,
  "1973": 7.04,
  "1974": 8.76,
  "1975": 10.97,
  "1976": 12.65,
  "1977": 13.93,
  "1978": 15.94,
  "1979": 18.86,
  "1980": 24.27,
  "1981": 29.46,
  "1982": 31.57,
  "1983": 32.65,
  "1984": 33.4,
  "1985": 34.22,
  "1986": 35.16,
  "1987": 36.23,
  "1988": 38.82,
  "1989": 41.03,
  "1990": 44.55,
  "1991": 48.71,
  "1992": 51.74,
  "1993": 54.22,
  "1994": 57.62,
  "1995": 60.2,
  "1996": 63.16,
  "1997": 65.97,
  "1998": 70.92,
  "1999": 71.5,
  "2000": 73.11,
  "2001": 76.09,
  "2002": 78.19,
  "2003": 80.94,
  "2004": 83.84,
  "2005": 86.15,
  "2006": 88.08,
  "2007": 90.32,
  "2008": 94.54,
  "2009": 97.14,
  "2010": 100,
  "2011": 104.03,
  "2012": 106.3,
  "2013": 107.68,
  "2014": 109.06,
  "2015": 109.83,
  "2016": 110.89,
  "2017": 113.05,
  "2018": 114.72,
  "2019": 115.16,
  "2020": 115.78,
  "2021": 118.67,
  "2022": 124.71,
  "2023": 129.2,
  "2024": 132.2,
  "2025": 135.0
 },
 "WAGE_INDEX": {
  "1960": 15543,
  "1961": 18222,
  "1962": 21486,
  "1963": 29623,
  "1964": 41183,
  "1965": 45188,
  "1966": 56541,
  "1967": 68122,
  "1968": 85756,
  "1969": 109654,
  "1970": 135646,
  "1971": 163728,
  "1972": 199769,
  "1973": 254687,
  "1974": 358926,
  "1975": 470501,
  "1976": 635600,
  "1977": 804886,
  "1978": 1071995,
  "1979": 1360854,
  "1980": 1643563,
  "1981": 2025153,
  "1982": 2303009,
  "1983": 2700194,
  "1984": 3084164,
  "1985": 3429298,
  "1986": 3977094,
  "1987": 4663706,
  "1988": 5542900,
  "1989": 6233565,
  "1990": 7474294,
  "1991": 8665352,
  "1992": 9817909,
  "1993": 11106386,
  "1994": 12462685,
  "1995": 14618795,
  "1996": 16353611,
  "1997": 16987043,
  "1998": 17866020,
  "1999": 18556666,
  "2000": 19582666,
  "2001": 21149158,
  "2002": 22588741,
  "2003": 24199653,
  "2004": 25550128,
  "2005": 26969727,
  "2006": 27796258,
  "2007": 28946669,
  "2008": 30182266,
  "2009": 31029358,
  "2010": 32434447,
  "2011": 34055111,
  "2012": 34209259,
  "2013": 35381897,
  "2014": 35902853,
  "2015": 37174841,
  "2016": 38720109,
  "2017": 40303915,
  "2018": 42267411,
  "2019": 44011689,
  "2020": 45444347,
  "2021": 46928576,
  "2022": 48076479,
  "2023": 50184136,
  "2024": 52642946,
  "2025": 53915741
 },
 "REAL_RATE": 2.0,
 "JOB_MAX_AGE": {
  "idol": 24,
  "athlete": 33
 },
 "JOB_REQ": {
  "athlete": "sports",
  "farmer": "rural"
 },
 "WORK_EVENT_P": 0.3,
 "LATE_DIVORCE": 0.0015,
 "LATE_ROMANCE": 0.02,
 "DEMENTIA_P": 0.01,
 "HEADHUNT_RAISE": 0.1,
 "EXTEND_YEARS": 3,
 "EXTEND_PAY": 0.7,
 "CARE_HOME": 150,
 "CARE_FACILITY": 200,
 "EXAM_LIFETIME_YEARS": 8,
 "PHARMACY_UNIS": [
  "uni_seoul_national",
  "uni_seoul_top",
  "uni_flagship",
  "uni_womens_top"
 ],
 "EXAM_READY_PREP": 2,
 "EXAM_FAST_MARGIN": 8,
 "EXAM_MID_MARGIN": 3,
 "ADMIT_SURE": 0.5,
 "ROUTE_LINES": {
  "record": "Through early admission on your school record",
  "review": "Through a comprehensive review of your record and activities",
  "essay": "Through the essay exam",
  "practical": "Through the practical exam",
  "academy": "Through the academy's own selection",
  "overseas": "Through an overseas application",
  "regular": "With your Suneung scores, in regular admission"
 },
 "TEST_BAR": 52,
 "ERA_NOTES": [
  [
   1938,
   1945,
   7,
   13,
   "school_japanese",
   "At school, lessons are taught in Japanese, and speaking Korean in class can get you punished. At home, your family speaks Korean.",
   false
  ],
  [
   1950,
   1953,
   17,
   35,
   "war_service",
   "You're called up into the army. You come back — thinner, quieter, and older than your years.",
   true
  ],
  [
   1946,
   1968,
   12,
   12,
   "middle_exam",
   "In your time, middle school places are won by entrance exam, and the competition is fierce.",
   false
  ],
  [
   1946,
   1973,
   15,
   15,
   "high_exam",
   "In your time, each high school picks its students with its own entrance exam.",
   false
  ]
 ],
 "ERA_EFFECTS": {
  "war_service": {
   "health": -5,
   "resilience": 4,
   "courage": 3,
   "happiness": -4
  }
 },
 "SIBLING_MARRY_P": 0.12,
 "SIBLING_BIZ_P": 0.03,
 "SIBLING_LOAN": 2000,
 "PARENT_CARE_AGE": 78,
 "PARENT_CARE_COST": 80,
 "HOLIDAY_P": 0.1,
 "DOC_HINT": "Your degree, GPA, certificates and experience",
 "ELITE_LABEL": "Top 3% only",
 "MIN_GRADES_SHORT": "Your Suneung grades miss the minimum for every route",
 "TRACK_ATTRS": {
  "record": [
   "intelligence",
   "math_science",
   "language"
  ],
  "review": [
   "intelligence",
   "math_science",
   "language"
  ],
  "regular": [
   "intelligence",
   "math_science",
   "language"
  ],
  "essay": [
   "language",
   "reasoning",
   "intelligence"
  ],
  "practical": {
   "arts": [
    "expressiveness",
    "creativity"
   ],
   "athletic": [
    "athleticism",
    "stamina",
    "physique"
   ],
   "other": [
    "athleticism",
    "stamina"
   ]
  },
  "academy": [
   "intelligence",
   "stamina",
   "courage"
  ],
  "overseas": [
   "language",
   "communication"
  ]
 },
 "LAW_ATTRS": [
  "reasoning",
  "language",
  "memory"
 ],
 "SCORE_SPREAD": 2.6,
 "MEDICAL_UNIS": [
  "uni_medical",
  "uni_medical_local"
 ],
 "GOAL_MEDICAL_LABEL": "Medical school",
 "GOALS": {
  "doctor": [
   "Become a doctor",
   "medical",
   null,
   "doctor"
  ],
  "lawyer": [
   "Become a lawyer",
   "law",
   null,
   "lawyer"
  ],
  "civil": [
   "Become a civil servant",
   "exam",
   "civil",
   "civil"
  ],
  "police": [
   "Become a police officer",
   "exam",
   "police",
   "police"
  ],
  "fire": [
   "Become a firefighter",
   "exam",
   "fire",
   "firefighter"
  ],
  "teacher": [
   "Become a teacher",
   "exam",
   "teacher",
   "teacher"
  ],
  "cpa": [
   "Become an accountant",
   "exam",
   "cpa",
   "cpa"
  ],
  "large": [
   "Work at a large company",
   "job",
   "large",
   "large"
  ],
  "public_corp": [
   "Work at a public corporation",
   "job",
   "public_corp",
   "public_corp"
  ],
  "developer": [
   "Become a software developer",
   "job",
   "developer",
   "developer"
  ],
  "pilot": [
   "Become a pilot",
   "job",
   "pilot",
   "pilot"
  ],
  "chef": [
   "Become a chef",
   "job",
   "chef",
   "chef"
  ],
  "athlete": [
   "Become a professional athlete",
   "job",
   "athlete",
   "athlete"
  ],
  "idol": [
   "Become an idol",
   "job",
   "idol",
   "idol"
  ],
  "musician": [
   "Become a musician",
   "job",
   "musician",
   "musician"
  ],
  "actor": [
   "Become an actor",
   "job",
   "actor",
   "actor"
  ],
  "designer": [
   "Become a designer",
   "job",
   "designer",
   "designer"
  ],
  "pe_teacher": [
   "Become a PE teacher",
   "exam",
   "pe_teacher",
   "teacher"
  ]
 },
 "CHILD_WISHES": [
  "uni",
  "uni",
  "uni",
  "uni",
  "art",
  "sports",
  "work"
 ],
 "CHILD_PATH_JOBS": {
  "art": [
   "designer",
   "photographer",
   "writer",
   "musician",
   "actor"
  ],
  "sports": [
   "athlete",
   "trainer"
  ],
  "work": [
   "mechanic",
   "chef",
   "small"
  ]
 },
 "CHILD_EDU_BONUS": 6,
 "CHILD_HAGWON_MONTHLY": [
  -20,
  0,
  50
 ],
 "CHILD_ABROAD_COST": 9000,
 "CHILD_PATH_COST": 1500,
 "FEMALE_MARRIAGE_SHIFT": 1.1,
 "ARMY_MONTHS_BY_YEAR": [
  [
   1959,
   36
  ],
  [
   1962,
   33
  ],
  [
   1968,
   30
  ],
  [
   1977,
   36
  ],
  [
   1984,
   33
  ],
  [
   1993,
   30
  ],
  [
   2003,
   26
  ],
  [
   2011,
   24
  ],
  [
   2020,
   21
  ]
 ],
 "JOB_EVENTS": {
  "doctor": [
   [
    "A night shift in the emergency room: a car crash, a heart attack, a child with a fever, and coffee at five in the morning.",
    {
     "health": -2,
     "career": 3,
     "resilience": 2
    }
   ],
   [
    "A patient you treated months ago comes back just to say thank you, with a box of tangerines.",
    {
     "happiness": 4,
     "self_efficacy": 2
    }
   ],
   [
    "A diagnosis you made is questioned by the family. You go over the chart three times; you were right, but you don't sleep well.",
    {
     "happiness": -3,
     "resilience": 2
    }
   ]
  ],
  "nurse": [
   [
    "Three-shift rotation: nights this week, days next week. Your body stops knowing what time it is.",
    {
     "health": -2,
     "stamina": 1
    }
   ],
   [
    "A new nurse is assigned to you to train. You remember how scared you were in your first year.",
    {
     "leadership": 2,
     "relationships": 1
    }
   ],
   [
    "An elderly patient holds your hand and calls you by their daughter's name. You let them.",
    {
     "sensitivity": 2,
     "happiness": 1
    }
   ]
  ],
  "pharmacist": [
   [
    "Flu season: the queue at the counter reaches the door all week.",
    {
     "health": -1,
     "career": 2
    }
   ],
   [
    "You catch a dangerous mix of medicines on a prescription and call the clinic. They thank you, a little embarrassed.",
    {
     "self_efficacy": 3,
     "career": 2
    }
   ]
  ],
  "teacher": [
   [
    "Your homeroom class wins the school sports day. Thirty teenagers chant your name, briefly.",
    {
     "happiness": 4,
     "relationships": 2
    }
   ],
   [
    "Two students in your class get into a fight, and both sets of parents want a meeting — with you.",
    {
     "happiness": -3,
     "communication": 2,
     "resilience": 2
    }
   ],
   [
    "A former student emails you from university: you're the reason they kept studying.",
    {
     "happiness": 5,
     "self_efficacy": 2
    }
   ]
  ],
  "police": [
   [
    "A night patrol call: a drunk fight outside a convenience store. Nobody's badly hurt, including you.",
    {
     "health": -1,
     "courage": 2,
     "career": 1
    }
   ],
   [
    "You find a missing grandfather with dementia two neighbourhoods away and walk him home.",
    {
     "happiness": 4,
     "self_efficacy": 2
    }
   ],
   [
    "A complaint is filed against you. The camera footage clears you, but the month of paperwork is long.",
    {
     "happiness": -3,
     "resilience": 2
    }
   ]
  ],
  "firefighter": [
   [
    "A night call to a burning apartment block. Everyone gets out. You smell smoke in your hair for days.",
    {
     "health": -2,
     "courage": 3,
     "self_efficacy": 3
    }
   ],
   [
    "Most of your calls aren't fires: a door lock, a cat on a roof, a beehive under a balcony.",
    {
     "happiness": 1,
     "adaptability": 1
    }
   ],
   [
    "A rescue goes wrong, and you can't stop replaying it. The station sends you to counselling.",
    {
     "happiness": -5,
     "resilience": 2
    }
   ]
  ],
  "soldier": [
   [
    "A winter field exercise: three nights in a tent in the snow, and a unit that finally works as one.",
    {
     "health": -2,
     "leadership": 2,
     "stamina": 2
    }
   ],
   [
    "You're transferred to a new base in another province. Again.",
    {
     "relationships": -2,
     "adaptability": 2
    }
   ]
  ],
  "civil": [
   [
    "A complaint from a citizen takes three weeks and four departments to resolve. You resolve it.",
    {
     "resilience": 2,
     "career": 2
    }
   ],
   [
    "Budget season: everyone in the office stays late, and the vending machine runs out of coffee.",
    {
     "health": -1,
     "execution": 2
    }
   ],
   [
    "You're rotated to a new department. A whole new set of rules to learn.",
    {
     "adaptability": 2,
     "happiness": -1
    }
   ]
  ],
  "lawyer": [
   [
    "A trial runs late into the night. You win, and the client doesn't call to say thanks.",
    {
     "career": 3,
     "happiness": -1
    }
   ],
   [
    "A pro bono case for a worker who wasn't paid. You get the wages back.",
    {
     "happiness": 4,
     "self_efficacy": 2
    }
   ]
  ],
  "judge": [
   [
    "A hard case: the law points one way and your conscience the other. You write the ruling three times.",
    {
     "happiness": -2,
     "reasoning": 2,
     "career": 2
    }
   ]
  ],
  "prosecutor": [
   [
    "A big investigation takes over your year: late nights, boxes of documents and reporters at the door.",
    {
     "health": -2,
     "career": 4
    }
   ]
  ],
  "cpa": [
   [
    "Audit season: January to March, you live at the client's office.",
    {
     "health": -2,
     "career": 3
    }
   ],
   [
    "You find a number that doesn't add up, and it turns out to matter. A lot.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ]
  ],
  "patent": [
   [
    "An inventor brings you a prototype held together with tape. It's brilliant. You file the patent.",
    {
     "happiness": 3,
     "career": 2
    }
   ]
  ],
  "pilot": [
   [
    "A storm diverts your flight to another airport. You land smoothly, and the cabin applauds.",
    {
     "self_efficacy": 3,
     "career": 2
    }
   ],
   [
    "Jet lag again: three time zones in a week, and breakfast at what your body thinks is midnight.",
    {
     "health": -2
    }
   ]
  ],
  "attendant": [
   [
    "A passenger faints mid-flight. Your training kicks in, and they're fine by landing.",
    {
     "self_efficacy": 3,
     "courage": 2
    }
   ],
   [
    "A long-haul flight with a passenger who complains about everything. You smile for eleven hours.",
    {
     "happiness": -2,
     "resilience": 2
    }
   ]
  ],
  "chef": [
   [
    "A food critic eats at your restaurant. The review calls one of your dishes unforgettable.",
    {
     "fame": 2,
     "happiness": 4,
     "career": 2
    }
   ],
   [
    "A burn on your forearm from the grill — a cook's tattoo, the head chef says.",
    {
     "health": -1,
     "stamina": 1
    }
   ]
  ],
  "developer": [
   [
    "The service goes down at two in the morning. You fix it by four and go to work at nine.",
    {
     "health": -2,
     "career": 2,
     "resilience": 1
    }
   ],
   [
    "A side project of yours gets thousands of users online. Your boss pretends not to know.",
    {
     "fame": 1,
     "self_efficacy": 2,
     "creativity": 2
    }
   ]
  ],
  "researcher": [
   [
    "Your experiment fails for the eleventh time. On the twelfth, something interesting happens.",
    {
     "self_efficacy": 3,
     "career": 2
    }
   ],
   [
    "Your paper is accepted at an international conference. You give the talk in English, nervously.",
    {
     "career": 3,
     "fame": 1,
     "language": 1
    }
   ]
  ],
  "mechanic": [
   [
    "A car nobody else could fix comes in. You find the problem in an hour.",
    {
     "self_efficacy": 3,
     "career": 2
    }
   ],
   [
    "Your back complains after a week under trucks.",
    {
     "health": -2
    }
   ]
  ],
  "driver": [
   [
    "A passenger leaves a bag of cash on your bus. You turn it in, and it's on the local news.",
    {
     "fame": 1,
     "happiness": 3
    }
   ],
   [
    "Rush hour in the rain, an hour late, and everyone blames you.",
    {
     "happiness": -2,
     "resilience": 1
    }
   ]
  ],
  "reporter": [
   [
    "Your story makes the front page. The phone doesn't stop ringing.",
    {
     "fame": 2,
     "career": 3
    }
   ],
   [
    "A source stops answering your calls the night before a deadline.",
    {
     "happiness": -2,
     "resilience": 2
    }
   ]
  ],
  "pd": [
   [
    "Your show's ratings jump after one episode goes viral.",
    {
     "fame": 2,
     "career": 3
    }
   ],
   [
    "An all-night edit before broadcast, eating instant noodles over the keyboard.",
    {
     "health": -2
    }
   ]
  ],
  "idol": [
   [
    "A comeback stage: months of practice for four minutes under the lights.",
    {
     "fame": 3,
     "health": -2,
     "dance": 2
    }
   ],
   [
    "Fans wait outside the building at dawn with a birthday cake for you.",
    {
     "happiness": 4,
     "fame": 1
    }
   ]
  ],
  "athlete": [
   [
    "You score in a big match, and your name trends for a day.",
    {
     "fame": 3,
     "happiness": 4
    }
   ],
   [
    "An injury keeps you on the bench for half a season.",
    {
     "health": -4,
     "happiness": -3,
     "resilience": 2
    }
   ]
  ],
  "designer": [
   [
    "A client rejects the design you love and picks the one you made in ten minutes.",
    {
     "happiness": -1,
     "adaptability": 2
    }
   ]
  ],
  "architect": [
   [
    "A building you designed opens. You stand across the street for a long time, just looking.",
    {
     "happiness": 5,
     "self_efficacy": 2
    }
   ]
  ],
  "farmer": [
   [
    "A late frost hits the orchard in April. Half the blossoms are gone.",
    {
     "money": -2,
     "happiness": -3,
     "resilience": 2
    }
   ],
   [
    "A good harvest, and the wholesale price holds. You treat the whole village to dinner.",
    {
     "money": 2,
     "happiness": 3,
     "relationships": 2
    }
   ]
  ],
  "hairdresser": [
   [
    "A regular brings her daughter in for her wedding hair. You both cry a little.",
    {
     "happiness": 3,
     "relationships": 1
    }
   ]
  ],
  "librarian": [
   [
    "A shy kid asks for 'a book like the last one' every week. This week you have one ready.",
    {
     "happiness": 3
    }
   ]
  ],
  "large": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "mid": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "small": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "public_corp": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "public": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "marketer": [
   [
    "A quarterly report due on Monday. You spend Sunday in an empty office with the lights half on.",
    {
     "career": 2,
     "happiness": -2
    }
   ],
   [
    "Your idea makes it into the team's plan for next year, with your name on it.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ],
   [
    "A new manager arrives and reorganises everything you just finished organising.",
    {
     "happiness": -2,
     "adaptability": 2
    }
   ]
  ],
  "musician": [
   [
    "Your orchestra plays a sold-out concert. For two hours, nothing else exists.",
    {
     "happiness": 4,
     "musicality": 1
    }
   ],
   [
    "Twelve piano lessons in a row on Saturday. Your hands know the scales; your patience is less sure.",
    {
     "happiness": -1,
     "money": 1
    }
   ]
  ],
  "actor": [
   [
    "You get a speaking part in a TV drama: four lines, and your mother tells the whole neighbourhood.",
    {
     "happiness": 4,
     "fame": 1
    }
   ],
   [
    "Another audition, another 'we'll call you'. You go back to your café shift.",
    {
     "happiness": -2,
     "resilience": 2
    }
   ]
  ],
  "arts_teacher": [
   [
    "A student you've taught since she was six wins a children's competition. Her mother brings you rice cakes.",
    {
     "happiness": 4
    }
   ],
   [
    "Recital season: forty children, forty pieces, one very long Saturday.",
    {
     "health": -1,
     "relationships": 1
    }
   ]
  ],
  "curator": [
   [
    "Opening night. The artist is late, a light is broken, and the reviews call it the show of the year.",
    {
     "career": 3,
     "happiness": 3,
     "health": -1
    }
   ]
  ],
  "sports_instructor": [
   [
    "A seventy-year-old in your swimming class swims her first full length. Everyone in the pool claps.",
    {
     "happiness": 4
    }
   ]
  ],
  "banker": [
   [
    "Quarter-end: loan files stacked to the ceiling and a branch manager who checks every number twice.",
    {
     "career": 2,
     "health": -1
    }
   ],
   [
    "An elderly customer comes every month just to chat while you update her bankbook. You don't mind.",
    {
     "happiness": 2,
     "relationships": 1
    }
   ]
  ],
  "factory": [
   [
    "A big order comes in: night shifts for a month, and a bonus at the end of it.",
    {
     "money": 2,
     "health": -2
    }
   ],
   [
    "You suggest a small change to the line. It saves an hour a day, and the foreman puts your name up.",
    {
     "career": 3,
     "self_efficacy": 2
    }
   ]
  ]
 },
 "RETIRE_DAYS": {
  "volunteer": [
   "Twice a week you sort donations at the food bank. The younger volunteers call you by your first name.",
   {
    "happiness": 3,
    "relationships": 2
   }
  ],
  "classes": [
   "Calligraphy on Tuesdays, singing on Thursdays. Your teacher at the community centre is half your age and very strict.",
   {
    "happiness": 3,
    "relationships": 1,
    "memory": 1
   }
  ],
  "hiking": [
   "Your hiking club does a mountain every Saturday, in matching jackets, with makgeolli at the bottom.",
   {
    "health": 1,
    "happiness": 2,
    "relationships": 1
   }
  ],
  "rest": [
   "Slow mornings, the radio, a walk to the market. Some days are a little too quiet.",
   {
    "happiness": 1
   }
  ],
  "baduk": [
   "The baduk room at the community centre: same opponents, same table, a rivalry that has lasted years.",
   {
    "happiness": 2,
    "relationships": 1,
    "strategy": 1
   }
  ],
  "garden": [
   "Your vegetable plot gives more lettuce than you can eat. The neighbours get the rest.",
   {
    "happiness": 3,
    "relationships": 1
   }
  ],
  "senior_job": [
   "Three mornings a week you watch the school crossing. The children wave; one brings you a drawing.",
   {
    "happiness": 2,
    "relationships": 1,
    "money": 1
   }
  ],
  "dance": [
   "Line dancing on Mondays, ballroom on Thursdays. Your partner steps on your feet; you step on theirs.",
   {
    "happiness": 3,
    "relationships": 2
   }
  ],
  "hometown": [
   "Mornings at the market, afternoons at the senior centre with people who knew your parents.",
   {
    "happiness": 2,
    "relationships": 2
   }
  ],
  "farm": [
   "Up at five for the field. Your back aches, the tomatoes are ridiculous, and you sleep like a stone.",
   {
    "health": 1,
    "happiness": 2,
    "stamina": 1
   }
  ],
  "gateball": [
   "Gateball at the park every morning at seven. The rules are simple; the rivalries are not.",
   {
    "happiness": 3,
    "health": 2,
    "relationships": 2
   }
  ],
  "choir": [
   "The community choir rehearses on Wednesdays. You haven't sung in front of anyone in forty years, and now you have a solo line.",
   {
    "happiness": 4,
    "relationships": 2
   }
  ],
  "walking": [
   "A walking group along the river path: ten thousand steps, a stop for coffee, and everyone's news on the way back.",
   {
    "happiness": 2,
    "health": 3,
    "relationships": 2
   }
  ]
 },
 "OLD_COUPLE": [
  [
   0,
   "You and %s walk along the river every evening now. Most of the time you don't even talk.",
   {
    "happiness": 3
   }
  ],
  [
   0,
   "%s is in hospital for two weeks. You sleep in the chair by the bed and bring porridge from home.",
   {
    "health": -1,
    "relationships": 2,
    "happiness": -1
   }
  ],
  [
   0,
   "You and %s take the trip you kept postponing for thirty years.",
   {
    "happiness": 4,
    "money": -2
   }
  ],
  [
   0,
   "An argument with %s over the remote control lasts three days. Neither of you remembers how it started.",
   {
    "happiness": -1
   }
  ],
  [
   30,
   "Your children throw a party for your thirtieth wedding anniversary with %s. Someone finds the old wedding video.",
   {
    "happiness": 4,
    "relationships": 2
   }
  ],
  [
   40,
   "Forty years married to %s. You still don't agree about how to fold towels.",
   {
    "happiness": 3
   }
  ]
 ],
 "SOCIAL_SENIOR": [
  "hiking_club",
  "baduk_club",
  "gateball",
  "dance_sports",
  "senior_choir",
  "senior_university",
  "senior_center",
  "faith_group",
  "walking_group",
  "volunteer",
  "hobby_club",
  "senior_job"
 ],
 "RETIRE_SOCIAL": [
  "volunteer",
  "classes",
  "hiking",
  "baduk",
  "senior_job",
  "dance",
  "hometown"
 ],
 "LONELY_AGE": 65,
 "LONELY_LINES": [
  "A whole weekend passes without a single phone call.",
  "You eat dinner in front of the TV again. Rice, kimchi, the evening news.",
  "The apartment is quiet enough to hear the fridge hum.",
  "You walk to the market just to talk to the vegetable seller."
 ],
 "AGE_PRESSURE_AGE": 23,
 "AGE_PRESSURE_CLOSED_AGE": 26,
 "AGE_PRESSURE_WARN": "age pressure: your friends back from the army are already job hunting",
 "AGE_PRESSURE_CLOSED": "After military service, there's no time left before job hunting.",
 "ABROAD_LEAVES": [
  "working_holiday",
  "travel"
 ],
 "BREAK_TRIPS": [
  "A month of backpacking in the winter break: night trains, hostels, and a photo for every country.",
  "Summer break in Southeast Asia with two friends: beaches, street food and one very bad bus ride.",
  "A short language course abroad in the summer break. Your notebook fills with words and addresses."
 ],
 "ARMY_FEED_LINES": [
  "On your phone during a break: friends from your year posting from exchange semesters in Europe. You have night guard duty.",
  "A classmate's working holiday photos: a farm in the sun, a beach after work. You're cleaning rifles.",
  "Your group chat back on campus is planning a trip for the winter break. You'll be on winter field training."
 ],
 "FARM_YEARS": [
  [
   "A typhoon flattens half the peppers in August. The village helps each other clear up.",
   {
    "happiness": -2,
    "relationships": 2,
    "money": -1
   }
  ],
  [
   "Your first proper harvest: sweet potatoes in sacks, sent by parcel to every child and grandchild.",
   {
    "happiness": 4
   }
  ],
  [
   "The wild boars find your corn before you do.",
   {
    "happiness": -1
   }
  ],
  [
   "You learn more from the eighty-year-old next door than from any farming course.",
   {
    "relationships": 2,
    "learning": 1
   }
  ]
 ],
 "EMPTY_NEST_LINES": [
  [
   "Chuseok: the house is full for three days — grandchildren, noise, too much food. Then the cars leave, and it's quiet again.",
   {
    "happiness": 2
   }
  ],
  [
   "Your children call on Sundays. Seollal and Chuseok are the only times you see them in person.",
   {
    "happiness": -2
   }
  ],
  [
   "You save the best persimmons on the tree for when the grandchildren come at the holidays.",
   {
    "happiness": 1
   }
  ],
  [
   "The grandchildren's school year is too busy for a visit. You watch them grow up in the family group chat.",
   {
    "happiness": -3
   }
  ],
  [
   "Your child says they'll come next month. Then the month after.",
   {
    "happiness": -2
   }
  ],
  [
   "You pack the car's boot with kimchi, rice and sesame oil for the drive back to the city. They protest; you pack more.",
   {
    "happiness": 1,
    "relationships": 1
   }
  ]
 ],
 "OLD_AGE_LINES": [
  [
   70,
   "Another funeral this month: a friend from your old neighbourhood. The list of numbers in your phone gets shorter.",
   {
    "happiness": -3,
    "relationships": -1
   }
  ],
  [
   65,
   "Your grandchild is sitting the Suneung this year. You pray at a temple at dawn on exam day, like your own mother once did for you.",
   {
    "happiness": 1
   }
  ],
  [
   72,
   "The hospital waiting room is where you see your friends now. You compare blood pressure numbers like you used to compare report cards.",
   {
    "happiness": 1,
    "relationships": 1
   }
  ],
  [
   68,
   "You write your will at the kitchen table, then rewrite it twice. Nobody wants to talk about it, which is exactly why you do.",
   {
    "happiness": -1
   }
  ]
 ],
 "INHERITANCE_FIGHT_P": 0.15,
 "GOAL_PATHS": {
  "doctor": "Medical school at 19 (top Suneung or school record) → six years → licensing exam.",
  "lawyer": "Any 4-year degree → law school (top 3% in reasoning, language, memory) → bar exam.",
  "civil": "The civil service exam: open after high school, no age limit.",
  "police": "The police exam from 18: written, fitness test, interview.",
  "fire": "The firefighter exam from 18: written, fitness test, interview.",
  "teacher": "An education degree → teaching exam.",
  "pe_teacher": "Sports science or education degree → PE teaching exam.",
  "cpa": "A 4-year degree → CPA exam (top 3% in math, reasoning, memory).",
  "large": "A good 4-year degree → documents, aptitude test, two interviews.",
  "public_corp": "A 4-year degree → documents, aptitude test, two interviews.",
  "developer": "A computer science or engineering degree → coding test and interview.",
  "pilot": "A 4-year degree → documents, aptitude test, fitness check, interview.",
  "chef": "Cooking skills and stamina; no degree needed.",
  "athlete": "A sports high school → a competition record → turn pro straight out of school, or after a sports program.",
  "idol": "Auditions from your teens: looks, singing, dance, charisma. The agencies stop looking in your mid-twenties.",
  "musician": "Music lessons or a music college → auditions. Musicality and singing count most.",
  "actor": "Acting or dance training → auditions.",
  "designer": "An art, design or related degree → portfolio and interview."
 },
 "GOAL_MAJORS": {
  "teacher": [
   "education"
  ],
  "pe_teacher": [
   "sports",
   "education"
  ],
  "developer": [
   "computer_science",
   "engineering"
  ],
  "designer": [
   "fine_arts",
   "arts",
   "computer_science"
  ],
  "doctor": [
   "medicine"
  ],
  "musician": [
   "music"
  ],
  "actor": [
   "performing_arts"
  ],
  "athlete": [
   "sports"
  ],
  "cpa": [
   "business"
  ],
  "pilot": [
   "engineering"
  ],
  "chef": [
   "vocational"
  ]
 },
 "PRO_ATHLETE_PEER": 56,
 "ATHLETE_TRYOUT_PEER": 46,
 "PET_NAMES": [
  "Choco",
  "Bori",
  "Kong",
  "Dubu",
  "Maru",
  "Bomi",
  "Happy",
  "Coco",
  "Nuri",
  "Toto",
  "Haru",
  "Dori"
 ],
 "HOME_DOG_AT_BIRTH": 0.15,
 "ATHLETE_DREAM_ATTRS": [
  "athleticism",
  "stamina",
  "physique"
 ],
 "ATHLETE_DREAM_BOOST": 1.25,
 "TRAINEE_ASK_PEER": 55,
 "DEBUT_PEER": 68,
 "DOG_LINES": [
  "Early walks with %s along the stream. The same neighbours, the same dogs, the same nod every morning.",
  "%s steals a sock and runs laps of the living room. Nobody gets anything done for an hour.",
  "A rainy evening, %s asleep on your feet. The best part of the day.",
  "%s waits at the door every evening. Whatever kind of day it was, someone is glad you're home."
 ],
 "STUDY_PLACES": {
  "home": [
   "Study at home — free, but it's easy to drift",
   0,
   0.55,
   -2,
   [
    "leave",
    "jaesu"
   ]
  ],
  "school_library": [
   "The university library — free, between classes",
   0,
   0.75,
   -2,
   [
    "attend"
   ]
  ],
  "study_cafe": [
   "A study café subscription (dokseosil)",
   -2,
   0.8,
   -3,
   [
    "attend",
    "leave",
    "jaesu"
   ]
  ],
  "managed": [
   "A managed study room (gwallihyeong dokseosil): phones handed in, attendance checked",
   -4,
   1.0,
   -4,
   [
    "attend",
    "leave",
    "jaesu"
   ]
  ],
  "academy": [
   "A retake academy (jaesu jonghap hagwon): classes all day, a mock exam every month",
   -8,
   1.25,
   -5,
   [
    "leave",
    "jaesu"
   ]
  ]
 },
 "INKANG": [
  -1,
  0.2
 ],
 "STUDY_YEAR_LINES": {
  "home": "Your desk at home, your old textbooks, and the kitchen ten steps away. Some days go well. Some days the phone wins.",
  "school_library": "The library's fourth floor between classes: you, the Suneung workbooks, and the people cramming for midterms around you.",
  "study_cafe": "A study café near the station: a monthly pass, a numbered seat, and the hum of a hundred people pretending not to look at their phones.",
  "managed": "A managed study room: your phone goes into a locker at eight, a supervisor checks attendance, and a planner gets signed every night.",
  "academy": "A retake academy: homeroom at seven-thirty, lectures until ten at night, and a mock exam every month posted on the wall."
 },
 "TRANSFER_GPA": 3.8,
 "TRANSFER_ENGLISH_PEER": 62,
 "TRANSFER_FLAGSHIP_EASE": 8,
 "PILOT_TRAINING_COST": 10000,
 "GPA_BASE": 3.4,
 "CAT_NAMES": [
  "Nabi",
  "Mimi",
  "Dubu",
  "Kkami",
  "Yeoreum",
  "Bomi",
  "Nuri",
  "Moka"
 ],
 "CAT_LINES": [
  "%s sleeps in a square of sunlight on the floor and moves with it all afternoon.",
  "%s knocks a cup off the table, looks you in the eye, and walks away.",
  "You come home late. %s pretends not to have waited by the door.",
  "%s climbs onto your laptop in the middle of work. The email can wait."
 ],
 "PAST_WORLDS_OPEN": false,
 "PLAN_PER_CAT": 3,
 "GOOD_HABIT_TRAITS": {
  "reading_daily": "curiosity",
  "exercise_daily": "grit",
  "journal": "self_efficacy",
  "planner": "perfectionism",
  "early_riser": "self_control",
  "regular_sleep": "self_control",
  "saving": "self_control",
  "gratitude": "positivity",
  "new_people": "adventurous",
  "explore": "curiosity",
  "digital_detox": "self_control",
  "checkups": "risk_dodge"
 }
};
