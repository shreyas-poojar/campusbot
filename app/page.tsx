"use client";

import { useState, useRef, useEffect } from "react";

// ─────────────────────────────────────────────────────────────
//  JOKE BANK — PG only, old school style, no emojis
// ─────────────────────────────────────────────────────────────
const JOKES: string[] = [
  "Knock knock.\nWho's there?\nOwl.\nOwl who?\nOwl be up all night studying too.",
  "Knock knock.\nWho's there?\nAlpha.\nAlpha who?\nAlpha-bet you forgot to submit that assignment.",
  "Knock knock.\nWho's there?\nLeaf.\nLeaf who?\nLeaf me alone, I'm cramming for finals.",
  "Knock knock.\nWho's there?\nGrade.\nGrade who?\nGrade to meet you — now go do your homework.",
  "Knock knock.\nWho's there?\nCafeteria.\nCafeteria who?\nCafeteria food gave me the motivation to finally learn how to cook.",
  "Knock knock.\nWho's there?\nSyllabus.\nSyllabus who?\nSyllabus — I barely read it either.",
  "Knock knock.\nWho's there?\nDeadline.\nDeadline who?\nDeadline. You know exactly who I am.",
  "Knock knock.\nWho's there?\nExtension.\nExtension who?\nExtension — the most beautiful word in the English language.",
  "Why did the student eat his homework? The teacher told him it was a piece of cake.",
  "Why don't scientists trust atoms? They make up everything. Just like your excuses for missing class.",
  "I tried to write a joke about college debt. The interest was too high.",
  "Why did the math book look stressed? It had too many problems. Relatable.",
  "What do you call a fish without eyes? A fsh. Also: me before my first coffee.",
  "Why did the biology student break up with the physics student? There was no chemistry.",
  "What did the ocean say to the beach? Nothing. It just waved. Like your professor waving away your extension request.",
  "I am reading a book about gravity. It is impossible to put down. Unlike my motivation to study.",
  "Why did the student bring a ladder to class? The professor said the lesson was on a higher level.",
  "What do you call a sleeping dinosaur? A dino-snore. What do you call a sleeping student in lecture? Present.",
  "I told my advisor I wanted to minor in philosophy. He said why. I said exactly.",
  "Why was the calendar always stressed? Its days were numbered. Same energy as finals week.",
  "Why did the computer science student fail? He kept trying Ctrl+Z on real life.",
  "I got a degree in calendar making. My days are numbered.",
  "My student loan and I have one thing in common — we will both be around for a very long time.",
  "Why do history teachers make good detectives? They are great at digging up the past.",
  "College: where you pay to learn things you could have Googled. But the group chats are free.",
  "My GPA and my bank balance have something in common. I do not like to talk about either.",
  "Sleep. Social life. Good grades. Pick two. I picked sleep twice.",
  "A professor is someone who talks in someone else's sleep.",
  "The library is where students go to nap in complete silence.",
  "College taught me that 8am is not a time. It is a myth.",
  "My notes look like stars — I can see them but I still get completely lost.",
  "Procrastination is just opportunity's evil twin, and it only visits at 2am.",
  "I do not always study. But when I do, I do it the night before.",
  "The WiFi password is the only thing I have memorised all semester.",
  "My degree is in theoretical productivity. I have not applied it yet.",
  "Four years of college and the most useful thing I learned was how to parallel park.",
  "I went to college for four years and all I got was this student loan and trust issues.",
  "Riddle: What has chapters but is never read, a spine but no bones, and keeps you broke?\nAnswer: Your college textbook.",
  "Riddle: I have a face but no eyes, hands but no fingers, and I make every student panic on Monday morning.\nAnswer: The assignment deadline.",
  "Riddle: The more you take of me, the more you leave behind. What am I?\nAnswer: Notes. Or footsteps, but we are in college mode.",
  "Riddle: Students fear me, professors love me, and I come once a semester.\nAnswer: The final exam.",
  "Riddle: I am always in front of you but cannot be seen.\nAnswer: The future. Also: your assignment that you have not started yet.",
];

// ─────────────────────────────────────────────────────────────
//  TYPES
// ─────────────────────────────────────────────────────────────
type FollowUp = { prompt: string; options: string[] };
type RuleResponse = { text: string; followUp?: FollowUp };
type Rule = { patterns: RegExp[]; handler: () => RuleResponse };

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

let _jokeIdx = 0;
function getJoke(): string {
  const j = JOKES[_jokeIdx % JOKES.length];
  _jokeIdx++;
  return j;
}

// ─────────────────────────────────────────────────────────────
//  RULES
// ─────────────────────────────────────────────────────────────
const RULES: Rule[] = [
  {
    patterns: [
      /^(hi|hello|hey|sup|yo|howdy|hiya|good morning|good evening|good afternoon)[!.\s]*$/i,
    ],
    handler: () => ({
      text: pick([
        "Hey, good to see you. What do you need today?",
        "Hello! What is going on — studies, campus stuff, paperwork, or just killing time?",
        "Hey! I am CampusBot, your college buddy. I can help with academics, campus life, forms, or I can just tell you a bad joke. What do you want?",
      ]),
      followUp: {
        prompt: "Pick one or just type:",
        options: [
          "Help with studies",
          "Campus life",
          "Forms and documents",
          "Tell me a joke",
        ],
      },
    }),
  },
  {
    patterns: [/how are you|how r u|how you doing|how is it going/i],
    handler: () => ({
      text: pick([
        "Honestly? Living the dream. No exams, no fees, no rent. Just sitting here waiting to help you. How are YOU doing?",
        "I am great. I do not sleep, do not eat, do not have tuition debt. The college dream. What about you?",
        "Pretty good. What is going on with you?",
      ]),
    }),
  },
  {
    patterns: [
      /\bjoke\b|make me laugh|something funny|cheer me up|tell me a joke|tell me one|funny|riddle/i,
    ],
    handler: () => ({
      text: getJoke(),
      followUp: {
        prompt: "Want another one?",
        options: ["Another joke", "Back to studying"],
      },
    }),
  },
  {
    patterns: [/another joke|one more|keep going|more jokes|yes.*another/i],
    handler: () => ({
      text: getJoke(),
      followUp: {
        prompt: "Keep going?",
        options: ["Yes, another", "Okay I am done"],
      },
    }),
  },
  {
    patterns: [/^(back to studying|okay i am done|okay back)$/i],
    handler: () => ({
      text: "Alright, back to the serious stuff. What do you need help with?",
      followUp: {
        prompt: "Pick one:",
        options: ["Help with studies", "Campus life", "Forms and documents"],
      },
    }),
  },
  {
    patterns: [
      /help with studies|study (help|tips|mode)|academic help|academics/i,
    ],
    handler: () => ({
      text: "Sure. What are you dealing with right now?",
      followUp: {
        prompt: "Pick what fits:",
        options: [
          "Cannot focus or no motivation",
          "How to write an essay",
          "Research tips",
          "Group project chaos",
          "Exam preparation",
          "Citing sources",
        ],
      },
    }),
  },
  {
    patterns: [
      /cannot focus|can'?t focus|no motivation|procrastinat|keep putting off|distracted|lazy|unmotivated/i,
    ],
    handler: () => ({
      text: "Focus struggles are real, especially in college. Here is what actually works:\n\nPomodoro technique — 25 minutes of work, 5 minute break. Sounds simple, genuinely works.\n\nPhone in another room. Not on silent. Physically another room.\n\nLo-fi or brown noise on YouTube in the background — it kills the urge to tab-switch.\n\nWrite down one task you will finish today. Not ten. One.\n\nAlso: are you sleeping enough? Sleep deprivation and not being able to focus are basically the same problem wearing different shoes.",
      followUp: {
        prompt: "What is actually going on?",
        options: [
          "Sleep issues",
          "Too much on my plate",
          "Bored of the subject",
          "Just needed a push",
        ],
      },
    }),
  },
  {
    patterns: [
      /^sleep issues$|sleep (problems|trouble|deprivation|schedule)|cannot sleep|bad sleep|not sleeping/i,
    ],
    handler: () => ({
      text: "Sleep is the thing everyone ignores and then wonders why everything feels hard.\n\nSome things that genuinely help:\n\nSame wake-up time every day — even weekends. Your body clock is not a fan of chaos.\n\nNo screens 30 minutes before bed. Read something boring if you have to.\n\nKeep your room cool and dark. Sounds obvious, makes a big difference.\n\nAvoid caffeine after 2pm. I know. I know.\n\nIf it has been going on for weeks and nothing helps, talk to your campus health centre. Sleep issues can be a sign of something else worth checking.",
    }),
  },
  {
    patterns: [
      /^too much on my plate$|overwhelmed|too much (work|to do|going on)|everything at once/i,
    ],
    handler: () => ({
      text: "When everything feels urgent, nothing gets done properly. Here is how to untangle it:\n\nBrain dump first — write every single thing you need to do. Get it out of your head and onto paper or a doc.\n\nNow sort it into three buckets: urgent this week, important but not urgent, and can wait.\n\nFocus only on the first bucket.\n\nSay no to at least one non-essential thing this week. Seriously. No is a complete sentence.\n\nAnd honestly — if this feeling keeps coming back, talk to someone. Your college probably has free student counselling for exactly this.",
    }),
  },
  {
    patterns: [
      /^bored of the subject$|bored of (my )?subject|hate (my )?course|not interested in|subject is boring/i,
    ],
    handler: () => ({
      text: "Yeah, that happens. Not every module is going to light you up.\n\nA few ways to push through:\n\nFind the one part of the subject that slightly interests you and anchor your studying to that.\n\nStudy with someone else — even if you are both bored, accountability helps.\n\nChange your environment. A new coffee shop or a different corner of the library can reset your brain.\n\nRemind yourself why the qualification matters, not why this specific module matters.\n\nAnd if you genuinely hate the course as a whole — that is worth a conversation with your academic advisor before you are too far in.",
    }),
  },
  {
    patterns: [/^just needed a push$|motivate me|give me a push|pep talk/i],
    handler: () => ({
      text: "Alright. Here it is.\n\nYou are already ahead of the person who has not started yet. Opening the notes, showing up, even just asking the question — that counts.\n\nYou do not need to feel motivated to get started. You need to start to feel motivated. Do five minutes. Just five. You will almost always keep going.\n\nNow close this chat and go do the thing.",
      followUp: {
        prompt: "Anything else before you go?",
        options: ["One more thing", "Tell me a joke"],
      },
    }),
  },
  {
    patterns: [
      /how to write (an )?essay|essay (tips|help|structure|writing)|write (an )?essay|paragraph structure/i,
    ],
    handler: () => ({
      text: "Essay writing broken down into what actually matters:\n\nThe structure is intro, three body paragraphs, conclusion. That is it.\n\nIntro: Start with a hook — a question, a bold statement, or a surprising fact. Then give background. Then your thesis — one clear sentence that says what you are arguing.\n\nBody paragraphs: Each one follows Point, Evidence, Explain, Link. State your point. Back it with a source or quote. Explain what it means. Link it back to your thesis.\n\nConclusion: Restate your thesis in different words. Summarise your main points. End with something that gives the reader something to think about.\n\nBig tip: Write your introduction last. Once you have written the body, you will know exactly what to say in the intro.",
      followUp: {
        prompt: "Need more on essays?",
        options: ["Citing sources", "Research tips", "Got it, thanks"],
      },
    }),
  },
  {
    patterns: [
      /research (tips|help|how to)|find (sources|articles|papers)|literature review|research mode|research$/i,
    ],
    handler: () => ({
      text: "Good research starts with knowing where to look:\n\nGoogle Scholar — scholar.google.com — free and covers almost everything.\n\nJSTOR — jstor.org — often free with your college email, great for humanities.\n\nPubMed — for anything medical or scientific.\n\nResearchGate — researchers post their own papers here, lots of free access.\n\nSemantic Scholar — good for finding related papers quickly.\n\nSearch tips: Use quotes around your exact phrase. 'climate change policy' in quotes gets far better results than three random words.\n\nAlways check the references list of a good paper — that is a goldmine of related sources.\n\nFilter by year. Most lecturers want sources from the last ten years.\n\nIf a paper is behind a paywall, try the Unpaywall browser extension first, or just email the author. They almost always send it.",
      followUp: {
        prompt: "Anything else?",
        options: [
          "Citing sources",
          "How to write an essay",
          "That is enough, thanks",
        ],
      },
    }),
  },
  {
    patterns: [
      /group project chaos|group project|team project|team work|group work|teammate|teammates not|group assignment/i,
    ],
    handler: () => ({
      text: "Group projects. The experience that teaches you more about people than any psychology module.\n\nHow to actually manage it:\n\nDivide tasks in writing in a shared Google Doc with names next to each task. No verbal agreements. Written only.\n\nSet your internal deadline two days before the real one. That buffer saves the grade every single time.\n\nCreate a group chat and keep all communication there. If someone stops contributing, you have the receipts.\n\nIf someone genuinely is not pulling their weight, tell the lecturer or tutor early — not the day before submission. Lecturers respect students who communicate problems early.\n\nIf you are the one doing everything: stop finishing other people's parts for them. It sounds harsh but it teaches them nothing and burns you out.",
      followUp: {
        prompt: "What is the situation?",
        options: [
          "One person is not contributing",
          "Cannot agree on direction",
          "Struggling with my own part",
        ],
      },
    }),
  },
  {
    patterns: [
      /^one person is not contributing$|someone not contributing|free rider|not doing their part|doing all the work/i,
    ],
    handler: () => ({
      text: "This is one of the most common college situations and it is genuinely frustrating.\n\nStep one: Have a direct conversation with that person privately, not in the group. Sometimes people are struggling with something and have not said anything.\n\nStep two: If that does not work, raise it as a group. Reassign tasks formally in writing.\n\nStep three: Document everything — messages, missed deadlines, who did what. Keep this.\n\nStep four: Tell your lecturer or tutor before the submission date. Bring your documentation. Most will allow a peer evaluation form where you can honestly report contributions.\n\nYou should not carry someone else's grade. Speak up early.",
    }),
  },
  {
    patterns: [
      /^cannot agree on direction$|cannot agree|disagree on (topic|direction|approach)|group conflict/i,
    ],
    handler: () => ({
      text: "Disagreements in group projects are normal. Unresolved ones are what kill the grade.\n\nHow to break the deadlock:\n\nEach person writes their idea down in two sentences. Seeing it written forces people to be clearer.\n\nVote. Majority rules. Commit to the decision once it is made.\n\nIf two ideas are strong, combine them — hybrid approaches often produce better work anyway.\n\nIf someone refuses to cooperate even after a group vote, that is a problem for your tutor to mediate, not something you should try to solve alone.",
    }),
  },
  {
    patterns: [
      /^struggling with my own part$|struggling with my part|my section|my portion|do not know what to write/i,
    ],
    handler: () => ({
      text: "Okay, let us sort your section out.\n\nFirst: do you understand what your section is supposed to argue or cover? If not, that is the first thing to clarify with your group or tutor.\n\nIf you know what to do but are stuck:\n\nStart with a brain dump — just write everything you know about your section, even badly. You are not writing the final version yet.\n\nSearch Google Scholar for two or three sources on your specific topic. Read the abstracts only first to check if they are relevant.\n\nWrite one paragraph. Just one. Once you have one down the rest flows much more easily.\n\nIf you are completely lost on the content, talk to your lecturer during office hours. That is literally what office hours are for.",
    }),
  },
  {
    patterns: [
      /exam prep|exam preparation|prepare for (exam|test)|revision strategy|how to study for (exam|test)|finals|midterm|revision/i,
    ],
    handler: () => ({
      text: "Exam prep that actually works:\n\nActive recall — close your notes and write down everything you remember. Do not re-read passively. Retrieve actively. This is the single most effective study technique backed by research.\n\nPast papers — doing old exams is the best preparation full stop. You learn the question patterns, the marking style, the depth expected.\n\nFlashcards — the Anki app is free and uses spaced repetition, which means it shows you cards you are about to forget right before you forget them. Sounds gimmicky, works very well.\n\nSpread revision over days — one topic per day beats a marathon session on one topic.\n\nThe night before: light review only, no new material. Prep your bag and what you are wearing. Sleep. A rested brain genuinely performs better than a tired one that studied two more hours.",
      followUp: {
        prompt: "What type of exam?",
        options: [
          "Written or essay exam",
          "Multiple choice exam",
          "Oral or presentation",
        ],
      },
    }),
  },
  {
    patterns: [
      /^written or essay exam$|written exam|essay exam|open book exam/i,
    ],
    handler: () => ({
      text: "For written and essay exams:\n\nRead the question twice before writing anything. Underline the key command words — discuss, evaluate, analyse, compare. Each one requires a different approach.\n\nSpend five minutes planning your answer. A quick bullet-point outline takes five minutes and saves you from going off-track.\n\nAllocate time per question based on marks. If a question is worth 20 percent of the paper, give it 20 percent of your time.\n\nIf you are stuck, skip and come back. Do not sit staring at one question while time runs out elsewhere.\n\nWrite your conclusion even if you are running out of time. Examiners notice when an essay just stops.",
    }),
  },
  {
    patterns: [
      /^multiple choice exam$|multiple choice|mcq|multiple choice tips/i,
    ],
    handler: () => ({
      text: "Multiple choice strategies:\n\nRead every option before selecting. The right answer is sometimes the most complete one, not just the first one that sounds right.\n\nEliminate obvious wrong answers first. Even getting it down to two options improves your odds significantly.\n\nIf you genuinely do not know, go with your first instinct. Research suggests first instincts are more often correct than second-guessing.\n\nLook for absolute words like always, never, only — these are usually traps because few things in life are that absolute.\n\nFor calculations, do the working yourself before looking at the options. Otherwise the wrong answers are designed to match common mistakes.",
    }),
  },
  {
    patterns: [
      /^oral or presentation$|oral exam|presentation tips|presenting|public speaking|viva/i,
    ],
    handler: () => ({
      text: "Oral exams and presentations have more in common than people think — both reward clarity over volume of information.\n\nFor presentations:\n\nKnow your first two sentences by heart. Once you get those out, the nerves drop significantly.\n\nDo not read from your slides. The slides are a prompt for the audience, not a script for you.\n\nSlow down. Nerves make you speak faster. Consciously slow down every time you notice it.\n\nFor oral exams:\n\nIt is okay to pause and think before answering. Saying 'let me think about that for a second' sounds confident, not unprepared.\n\nIf you do not know something, say what you do know that is related. Show your thinking process.\n\nPractise out loud, not just in your head. Silent revision and speaking out loud use different parts of your brain.",
    }),
  },
  {
    patterns: [
      /^citing sources$|^citation$|cite|referenc(e|ing)|apa|mla|harvard style|bibliography|footnotes/i,
    ],
    handler: () => ({
      text: "Citations are annoying but unavoidable. Here are the main formats:\n\nAPA (common in social sciences and psychology):\nIn-text: (Author, Year)\nReference list: Author, A. (Year). Title of work. Publisher.\n\nMLA (common in literature and humanities):\nIn-text: (Author Page)\nWorks cited: Author Last, First. Title. Publisher, Year.\n\nHarvard (common in business and UK universities):\nIn-text: (Author, Year)\nReference list: Author (Year) Title, Publisher.\n\nBest tip: use Zotero. It is free, it formats your citations automatically in any style, and it saves them as you go. Do not format citations by hand if you can help it.\n\nAlways check what format your department requires — some lecturers are very particular.",
      followUp: {
        prompt: "Anything else?",
        options: ["How to write an essay", "Research tips", "All good, thanks"],
      },
    }),
  },
  {
    patterns: [
      /^(got it|all good|that is enough|alright thanks|okay thanks|thanks!?|thank you|cheers)[,. ]*thanks?[!.]?$|^got it[,.]? thanks[!.]?$|^all good[,.]? thanks[!.]?$|^that is enough[,.]? thanks[!.]?$/i,
    ],
    handler: () => ({
      text: pick([
        "Good luck. You have got this.",
        "Anytime. Come back if you need anything else.",
        "Happy to help. Go get it done.",
      ]),
    }),
  },
  {
    patterns: [
      /campus life|college life|first year|freshman|new student|just started|orientation|navigating college/i,
    ],
    handler: () => ({
      text: "Campus life — good, there is plenty to cover here. What is on your mind?",
      followUp: {
        prompt: "What do you want to know?",
        options: [
          "Making friends",
          "Managing money",
          "Dorm and housing tips",
          "Time management",
          "Mental health and stress",
        ],
      },
    }),
  },
  {
    patterns: [
      /^making friends$|how to make friends|social life|meet people|lonely|do not know anyone|new here/i,
    ],
    handler: () => ({
      text: "Making friends in college is genuinely awkward at the start. The ones who look comfortable are mostly faking it.\n\nWhat actually works:\n\nJoin one club or society in your first week. Just one. It gives you a ready-made group with a shared interest.\n\nLeave your dorm room door open when you are in it. People stop by, conversations happen, it is low effort.\n\nInvite one person from class for lunch or coffee. One person, low stakes. Most people are relieved when someone else makes the first move.\n\nFind the class group chat early. You will bond over shared assignments and complaints about the same lecturers.\n\nDo not compare your social life to what you see online. Most people in college are still figuring it out, they just do not post about that part.",
    }),
  },
  {
    patterns: [
      /^managing money$|money|budget|broke|expensive|afford|financial|scholarship|bursary|loan|student (debt|finance|fees)/i,
    ],
    handler: () => ({
      text: "Student budgets are tight. Here is how to manage it without going mad:\n\nTrack your spending for one week — just one. You will immediately see where the money goes.\n\nCook in bulk on Sundays. Rice and something on top keeps lunches covered for five days and costs almost nothing.\n\nCheck if your college has a student hardship fund or emergency bursary. Most do. Most students do not know about it.\n\nFor part-time work, look on campus first — library assistant, lab helper, campus events. The hours are flexible because they understand your schedule.\n\nStudent discounts are everywhere. Spotify, software, food, transport. Download your uni's student discount app if they have one.\n\nFor scholarship applications, the financial aid office is your first stop. Ask them directly — they often know about smaller bursaries that are under-applied for.",
      followUp: {
        prompt: "What specifically?",
        options: [
          "Scholarship application help",
          "Finding part-time work",
          "I am just venting",
        ],
      },
    }),
  },
  {
    patterns: [
      /^scholarship application help$|scholarship (form|application|apply|how to)|apply for (bursary|financial aid|grant)|bursary application/i,
    ],
    handler: () => ({
      text: "Scholarship applications — let us go through it properly.\n\nStep one: Find what is available. Your institution's financial aid page first. Then external scholarships in your field or region.\n\nStep two: Read eligibility carefully. Merit based? Need based? Subject specific? Do not waste time on ones you do not qualify for.\n\nDocuments you will typically need:\n- Academic transcripts\n- Proof of income, yours or your family's\n- A personal statement or motivation letter\n- One or two recommendation letters\n\nFor recommendation letters: ask your lecturers early — at least two weeks before the deadline. Give them your CV and a short note about what the scholarship is for.\n\nFor the motivation letter: be specific. Say why you, why this scholarship, and what you will do with it. One page unless stated otherwise. Do not just list your achievements — explain what drives you.",
    }),
  },
  {
    patterns: [
      /^finding part.time work$|part.time (job|work)|on campus job|work while studying|student job/i,
    ],
    handler: () => ({
      text: "Part-time work while studying — totally doable if you pick the right type.\n\nBest options for students:\n\nOn campus — library, admin, lab, campus events, student union. These employers understand your schedule because they deal with students all day.\n\nFreelance work — tutoring, graphic design, writing, coding. You set your hours and it often pays better than minimum wage.\n\nRetail or hospitality near campus — they are used to student availability and shift work is flexible.\n\nHow many hours is realistic:\nMost student welfare guides suggest no more than 15 to 20 hours per week during term. More than that and your grades usually feel it.\n\nCheck if your student visa (if international) has work hour restrictions. Some visas cap the hours you are allowed to work during term time.",
    }),
  },
  {
    patterns: [/^i am just venting$|just venting|need to vent|let me vent/i],
    handler: () => ({
      text: "Go ahead, I am listening. What is going on?",
    }),
  },
  {
    patterns: [
      /^dorm and housing tips$|dorm|hostel|roommate|housing|accommodation|on campus (living|residence)|residence hall/i,
    ],
    handler: () => ({
      text: "Dorm life — the experience you will either love or end up with very good stories from.\n\nSurviving shared living:\n\nSet expectations with your roommate in the first week. Sleep times, guests, noise, cleaning. An awkward five-minute conversation now saves three months of tension.\n\nLock your stuff. Not because people are bad, just because it is a good habit with lots of people around.\n\nClean your side of the room regularly. Mess creates tension faster than almost anything else in shared spaces.\n\nHeadphones are the best investment you will make in a dorm. Get a good pair.\n\nIf something is genuinely not working with a roommate, your Resident Advisor exists for exactly this. Do not sit with a problem all semester.",
    }),
  },
  {
    patterns: [
      /^time management$|time management|schedule|organised|balance (work|study|life)|how to manage time/i,
    ],
    handler: () => ({
      text: "Time management is basically the core skill nobody teaches you properly in college.\n\nThe system that works:\n\nEvery Sunday, look at the week ahead. List every deadline, every commitment. Assign them to specific days — not just a general to-do list.\n\nThree main priorities per day. Not ten. If you do those three things, the day was a success.\n\nTime block — assign tasks to actual time slots in your calendar or planner. 10am to 12pm: essay research. Not just 'work on essay'.\n\nKnow when you work best. Morning people should do hard tasks before noon. Night owls should stop fighting it and schedule hard work for evening.\n\nSigns you are over-committed: you say yes to everything, you are always busy but nothing gets finished, you are tired all the time. It is okay to decline things.",
    }),
  },
  {
    patterns: [
      /^mental health and stress$|mental health|stress(ed)?|anxious|anxiety|burnout|burned out|not okay|struggling emotionally/i,
    ],
    handler: () => ({
      text: "College stress is real and it is valid. You are managing a lot, often without much of the support structure you had before.\n\nSome things that genuinely help in the short term:\n\nBox breathing — breathe in for four seconds, hold for four, out for four, hold for four. Repeat four times. It sounds too simple but it works physiologically.\n\nA ten-minute walk outside. Not a jog, not a workout. Just a walk.\n\nWrite down everything that is stressing you. Brain dump, no editing, no solving. Just getting it out of your head and onto paper reduces the load.\n\nIf it is more than regular stress — if it has been going on for weeks, if it is affecting your sleep, your appetite, your motivation to get out of bed — please use your campus counselling service. It is usually free, it is confidential, and it is there specifically for this.",
      followUp: {
        prompt: "What is most useful right now?",
        options: [
          "Practical coping tips",
          "I need to talk to someone",
          "I am okay, just needed to say it",
        ],
      },
    }),
  },
  {
    patterns: [
      /^practical coping tips$|coping (tips|strategies|methods)|how to cope/i,
    ],
    handler: () => ({
      text: "Here are things that actually help when stress gets heavy:\n\nSingle-tasking. Pick one thing. Do only that thing. Trying to do five things at once is not productivity, it is just a different kind of procrastination.\n\nPhysical movement. Even 15 minutes of walking changes your brain chemistry. It is not a cure but it is a real, measurable shift.\n\nSocial connection. Call someone you feel comfortable with. Not to discuss the problem, just to talk about something else for half an hour.\n\nSleep is not optional. Everything feels worse when you are under-slept. It is the foundation.\n\nLimit doom-scrolling. An hour of social media in a stressed state makes the stress worse, not better.",
    }),
  },
  {
    patterns: [
      /^i need to talk to someone$|need to talk|talk to someone|counselling|therapy|professional help/i,
    ],
    handler: () => ({
      text: "That is the right instinct. Reaching out is a sign of self-awareness, not weakness.\n\nStart here:\n\nYour campus counselling or wellness centre — most colleges offer free sessions. Usually in the Student Services building. You can often self-refer, no doctor needed.\n\nYour university GP or health centre — they can refer you to appropriate support or prescribe help if needed.\n\nIf you are outside of office hours and need to talk to someone now, most countries have a free mental health crisis line. Search for the one in your country — they are available 24 hours.\n\nYou do not have to be in crisis to ask for help. Feeling off for a while is enough of a reason.",
    }),
  },
  {
    patterns: [
      /^i am okay[,.]? just needed to say it$|just needed to say (it|that)|needed to get that out/i,
    ],
    handler: () => ({
      text: "That is completely fair. Sometimes you just need to put it somewhere. I hope it helped a little.\n\nIf it comes back heavier, you know where to find the support. Take care of yourself.",
    }),
  },
  {
    patterns: [
      /forms and documents|forms.*documents|documents.*forms|paperwork|bureaucracy|admin|forms$/i,
    ],
    handler: () => ({
      text: "The joy of college paperwork. What do you need to sort out?",
      followUp: {
        prompt: "Pick the area:",
        options: [
          "Enrollment and registration",
          "Student ID",
          "Transcripts and records",
          "Scholarship forms",
          "International student and visa",
          "Deferral or leave of absence",
        ],
      },
    }),
  },
  {
    patterns: [
      /^enrollment and registration$|enroll|enrollment|register|registration|course registration|sign up for (course|module)/i,
    ],
    handler: () => ({
      text: "Enrollment and course registration — here is the general flow:\n\nStep one: Log into your student portal. The link should be in your welcome or admission email.\n\nStep two: Navigate to course or module registration. It is labelled differently at every institution but look for words like 'Registration', 'Module Selection', or 'Timetable'.\n\nStep three: Select your courses and check prerequisites. Some courses require you to have completed something first.\n\nStep four: If advisor approval is required, email them before the deadline — not on the deadline.\n\nStep five: Confirm your registration and save or screenshot the confirmation.\n\nCommon problems:\nCourse is full — email the department or professor directly and ask to be added. They sometimes accommodate.\nPrerequisite block — speak to your academic advisor. Sometimes the block can be waived.\nWrong programme — go to the Student Records office in person with your admission letter.",
    }),
  },
  {
    patterns: [
      /^student id$|student (card|id)|campus card|id card|lost.*id|replace.*id|id.*lost|id.*replace/i,
    ],
    handler: () => ({
      text: "Student ID — your passport to everything on campus.\n\nGetting your ID for the first time:\nUsually done during orientation week at Student Services or the Admin office.\nBring: your admission letter, a government-issued ID (passport or national ID), and a passport-sized photo.\nSome institutions do it fully digitally through the student portal.\n\nLost your ID:\nReport it to Student Services straight away.\nYou will typically pay a small replacement fee.\nAllow a few working days for a replacement to be issued.\nAsk for a temporary access letter in the meantime if you need to get into buildings or access systems.\n\nPractical tip: Keep a clear photo of your ID on your phone. Useful for online forms and for the inevitable day you leave it at home.",
    }),
  },
  {
    patterns: [
      /^transcripts and records$|transcript|academic record|grades letter|proof of (enrollment|study|registration)|confirmation letter|enrollment letter/i,
    ],
    handler: () => ({
      text: "Academic documents — how to get them:\n\nOfficial Transcripts:\nRequest through the Student Records or Registrar's office.\nAllow five to ten working days. Request early — never wait until the last minute.\nThere is usually a small fee per copy.\nAsk whether you need a sealed official copy or whether a digital version is accepted.\n\nProof of Enrollment Letter:\nFaster than a transcript — usually one to three days.\nSame office: Student Records or Student Services.\nBring your student ID.\n\nFor visa or immigration purposes:\nAsk specifically for a letter on official headed paper with the registrar's signature and institution stamp.\nMention what you need it for when you request it — they will format it accordingly.\n\nAlways scan and save every official document you receive. You will need them again.",
    }),
  },
  {
    patterns: [
      /^scholarship forms$|scholarship form|financial aid form|bursary form/i,
    ],
    handler: () => ({
      text: "Scholarship and financial aid forms — step by step:\n\nStep one: Go to your financial aid office and ask what is available. There are often smaller internal bursaries that very few students know about or apply for.\n\nStep two: Check eligibility before spending time on the application — merit based, need based, or subject specific.\n\nDocuments typically needed:\n- Academic transcripts (official copies)\n- Proof of income — yours or your household's\n- A personal or motivation statement\n- One or two recommendation letters from lecturers\n\nStep three: Request recommendation letters at least two weeks before the deadline. Give the lecturer your CV and a short description of the scholarship.\n\nStep four: Submit before the deadline. Scholarship deadlines do not move.\n\nStep five: Follow up if you have not received confirmation within two to three weeks.",
    }),
  },
  {
    patterns: [
      /^international student and visa$|visa|immigration|international student|study permit|residence permit|student visa/i,
    ],
    handler: () => ({
      text: "International student documentation — this matters a lot, so let us be careful and thorough.\n\nDocuments you should always have available:\n- Valid passport — check the expiry date. If it expires within six months, start the renewal process now.\n- Your student visa or study permit\n- Your current proof of enrollment letter from the institution\n- Proof of accommodation\n- Health insurance documentation\n\nKey rules to know:\nNever let your visa expire. Apply for renewal two to three months before expiry.\nChanges in your course, your address, or your enrolment status often legally need to be reported to immigration authorities.\nYour institution's International Student Office is your best resource — use them early, not in a crisis.\n\nAlways keep physical and digital copies of every document.\n\nImportant: For specific visa rules, always verify with your country's official immigration website or your institution's immigration advisor. Rules change and vary significantly by country.",
    }),
  },
  {
    patterns: [
      /^deferral or leave of absence$|deferral|defer|take a break|leave of absence|gap year|pause.*studies|suspend.*studies/i,
    ],
    handler: () => ({
      text: "Deferring or taking a leave of absence is a real and valid option. Here is how it works:\n\nStep one: Contact your academic advisor or the Registrar's office before you do anything else.\n\nStep two: Complete a Leave of Absence or Deferral form. Most institutions have a standard one.\n\nStep three: Get sign-off from your department head or faculty office.\n\nStep four: Understand the conditions clearly — can you return the following academic year, or do you have to reapply? Is your place guaranteed?\n\nStep five: Check how this affects your financial aid, scholarship, or student loan. Some funding is conditional on continuous enrollment.\n\nIf you are deferring for health reasons, get medical documentation. It protects you and strengthens your case.\n\nThe most important thing: do not just stop attending without filing the paperwork. Disappearing without formal documentation can result in academic exclusion, not a clean leave of absence.",
    }),
  },
  {
    patterns: [
      /graduat|degree|finishing college|final year|job after (college|graduation)|career|what to do after/i,
    ],
    handler: () => ({
      text: "Final year or thinking about life after college — what do you want to talk through?",
      followUp: {
        prompt: "Pick one:",
        options: [
          "Graduation requirements",
          "CV and resume tips",
          "Job hunting advice",
          "Postgraduate options",
        ],
      },
    }),
  },
  {
    patterns: [
      /^graduation requirements$|graduation (checklist|requirements|process)|how to graduate|am i on track to graduate/i,
    ],
    handler: () => ({
      text: "Graduation requirements — things to confirm with your institution:\n\nCredit count: Do you have enough credits? Each programme has a minimum. Check your transcript against the required total.\n\nModule requirements: Some programmes have mandatory modules. Confirm every required module is either completed or in progress.\n\nGrade requirements: Some degrees require a minimum average or that you pass all modules at a certain level.\n\nDissertation or final project: If your programme requires one, confirm the submission process, word count, and deadline with your department.\n\nApplication to graduate: At most institutions you have to formally apply to graduate — it is not automatic. Check your student portal for this form and the deadline.\n\nConvocation or ceremony: Separate from graduating — you confirm attendance for the ceremony through a different process.\n\nBest thing to do: Book an appointment with your academic advisor and go through your transcript together.",
    }),
  },
  {
    patterns: [
      /^cv and resume tips$|cv|resume|curriculum vitae|job application|cover letter|how to write a cv/i,
    ],
    handler: () => ({
      text: "CV tips for students and recent graduates:\n\nLength: One to two pages maximum. For a first job, one page is fine.\n\nOrder: If you are a fresh graduate with limited work experience, put Education first. If you have solid work experience, put that first.\n\nBullet points: Each role or activity should have two to four bullets. Start each with an action verb — led, built, designed, organised, managed, developed.\n\nTailor it: Yes, you should adjust your CV for each application. Highlight the experience most relevant to that specific role. It takes fifteen minutes and it makes a real difference.\n\nFor cover letters:\nThree paragraphs. Who you are and why you are interested. What experience you bring. What you are looking for.\nDo not just repeat your CV in prose. Add context, add personality.\nThe first sentence matters. Do not start with 'I am writing to apply for the position of'. Start with something that says something.",
      followUp: {
        prompt: "Want more?",
        options: ["Job hunting advice", "Interview preparation"],
      },
    }),
  },
  {
    patterns: [
      /^job hunting advice$|job hunting|find (a job|work|employment)|job search|apply for jobs/i,
    ],
    handler: () => ({
      text: "Job hunting as a student or fresh graduate:\n\nStart with your network before job boards. Tell people — classmates, lecturers, family contacts — that you are looking. A large percentage of jobs are filled before they are advertised.\n\nLinkedIn: Set up a basic profile and mark yourself as open to work. It is not perfect but it is where recruiters look.\n\nYour university careers centre: underused by most students. They often have exclusive job listings, CV review services, and connections with employers who specifically want your university's graduates.\n\nJob boards: LinkedIn Jobs, Indeed, and Glassdoor are the main ones. Graduate-specific boards exist in most countries — search for graduate job board plus your country.\n\nVolume: Apply to more than you think you need to. The conversion rate from application to interview is low. Apply broadly, be selective about where you put real effort.\n\nFollow up: If you have not heard back in two weeks, a single polite follow-up email is appropriate and shows initiative.",
    }),
  },
  {
    patterns: [
      /^interview preparation$|interview (tips|prep|preparation)|prepare for (an )?interview|job interview/i,
    ],
    handler: () => ({
      text: "Interview preparation:\n\nResearch the company the night before. Twenty minutes is enough to understand what they do, what their values are, and a recent piece of news. Interviewers notice when you have done this.\n\nSTAR method for behavioural questions: Situation, Task, Action, Result. When they say 'tell me about a time when', structure your answer as these four elements.\n\nPrepare two or three questions to ask them. Questions about the role, the team, or what success looks like in the first few months. Not about salary in the first interview unless they raise it.\n\nFor nerves: The way to reduce interview nerves is to practise out loud. Talk through your answers alone or with someone. Silent rehearsal does not work nearly as well.\n\nAfter the interview: Send a short thank-you email within 24 hours. Most candidates do not. It is remembered.",
    }),
  },
  {
    patterns: [
      /^postgraduate options$|postgraduate|masters|phd|further study|grad school|continue studying/i,
    ],
    handler: () => ({
      text: "Thinking about postgraduate study — here is what to consider:\n\nMasters degree: Usually one to two years. Deepens your knowledge in a specific area. Can make you more competitive for certain careers or set up a PhD.\n\nPhD: Three to five years of original research. Funded or self-funded — check both options carefully. Not just for people who want to become academics.\n\nConversion courses: If you want to move into a different field, some universities offer conversion masters, for example non-law graduates entering law.\n\nProfessional qualifications: In some fields, professional certifications matter more than another academic degree. Worth researching what your target employers actually value.\n\nQuestions to ask yourself first:\nIs this postgrad degree going to meaningfully improve my career prospects or income, or am I doing it to delay the job search? Both are real reasons, but it is worth being honest with yourself.\nCan you fund it — scholarships, employer sponsorship, or a loan?\nHave you spoken to people actually working in your target field about whether the postgrad is necessary?",
    }),
  },
  {
    patterns: [/what.*your name|who are you|what are you|introduce yourself/i],
    handler: () => ({
      text: "I am CampusBot — a rule-based chatbot built to help college students.\n\nI can help with academic stuff like essays, research, and exam prep. Campus life things like making friends, money, dorms, and time management. College bureaucracy like registration, transcripts, visas, and forms. And I have a solid bank of terrible jokes if you need a break.\n\nI am not AI. I run on patterns — someone wrote out all these rules manually. So I work best when you ask me about the things I know. If I miss something, try rephrasing or pick one of the options I give you.",
    }),
  },
  {
    patterns: [/how do you work|are you ai|are you a bot|rule.based|not ai/i],
    handler: () => ({
      text: "I am completely rule-based. No neural networks, no training data, no AI.\n\nThe way I work is simple: your message gets tested against a list of regular expressions. When one matches, I return the response written for it. If nothing matches, I fall back to a default.\n\nThe upside is I am predictable and transparent. The downside is if you say something I do not have a rule for, I will not understand it. Try rephrasing or use the chips to navigate.",
    }),
  },
  {
    patterns: [
      /thank(s| you)|ty\b|thx\b|appreciate|that helped|helpful|one more thing/i,
    ],
    handler: () => ({
      text: pick([
        "You are welcome. Good luck.",
        "No problem. Come back whenever you need.",
        "Happy to help. Go get it done.",
        "Anytime.",
      ]),
    }),
  },
  {
    patterns: [
      /^(bye|goodbye|see you|see ya|later|peace out|goodnight|good night|heading off|gotta go)[!.\s]*$/i,
    ],
    handler: () => ({
      text: pick([
        "Later. Go get those grades.",
        "Take care. You have got this.",
        "See you. Do not forget to sleep.",
        "Bye. Come back when you need anything.",
      ]),
    }),
  },
];

const FALLBACKS = [
  "I did not quite catch that. Try asking about studying, campus life, forms, or just say 'joke'.",
  "That one did not match anything I know. Try rephrasing, or use the chips below to navigate.",
  "Not sure I have a rule for that. Ask me about academics, campus life, or bureaucracy and I will be more useful.",
];

function processInput(raw: string): RuleResponse {
  const text = raw.trim();
  for (const rule of RULES) {
    for (const pat of rule.patterns) {
      if (pat.test(text)) return rule.handler();
    }
  }
  return { text: pick(FALLBACKS) };
}

// ─────────────────────────────────────────────────────────────
//  COMPONENT TYPES
// ─────────────────────────────────────────────────────────────
type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
  time: string;
  followUp?: FollowUp;
};

const QUICK_STARTS = [
  "Help with studies",
  "Campus life",
  "Forms and documents",
  "Tell me a joke",
  "Motivate me",
  "I am stressed",
];

// ─────────────────────────────────────────────────────────────
//  MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
export default function CampusBot() {
  // Use a stable initial time to avoid hydration mismatch
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "bot",
      text: "Hey. I am CampusBot — your college buddy.\n\nI can help with academics, navigating campus life, sorting out paperwork and documentation, or just talk if you need to. I also have a lot of jokes.\n\nWhat is going on?",
      time: "—",
      followUp: {
        prompt: "Quick start:",
        options: [
          "Help with studies",
          "Campus life",
          "Forms and documents",
          "Tell me a joke",
        ],
      },
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fix hydration: update the initial message time only on the client
  useEffect(() => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) =>
      prev.map((m) => (m.id === "init" ? { ...m, time: now } : m)),
    );
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const getTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: trimmed,
      time: getTime(),
    };
    setMessages((p) => [...p, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(
      () => {
        const result = processInput(trimmed);
        setMessages((p) => [
          ...p,
          {
            id: String(Date.now() + 1),
            role: "bot",
            text: result.text,
            time: getTime(),
            followUp: result.followUp,
          },
        ]);
        setTyping(false);
      },
      480 + Math.random() * 420,
    );
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      send(input);
    }
  };

  const renderText = (raw: string) =>
    raw.split("\n").map((line, i, arr) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={i}>
          {parts.map((p, j) =>
            p.startsWith("**") && p.endsWith("**") ? (
              <strong key={j}>{p.slice(2, -2)}</strong>
            ) : (
              p
            ),
          )}
          {i < arr.length - 1 && <br />}
        </span>
      );
    });

  return (
    <div className="page-shell">
      {/* Desktop sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-icon">CB</div>
          <div>
            <div className="sidebar-title">CampusBot</div>
            <div className="sidebar-sub">your college buddy</div>
          </div>
        </div>

        <div className="sidebar-features">
          {[
            ["Academics", "Essays, research, exam prep, citations"],
            ["Campus life", "Friends, money, dorms, time management"],
            ["Forms & docs", "Registration, transcripts, visas, IDs"],
            ["Mental health", "Stress, burnout, knowing when to seek help"],
            ["Career", "CVs, job hunting, interviews, postgrad"],
            ["Jokes", "A solid bank of terrible ones"],
          ].map(([title, desc]) => (
            <div className="sidebar-feat" key={title}>
              <div className="feat-dot" />
              <div className="feat-text">
                <strong
                  style={{
                    color: "#c8a890",
                    fontFamily: "'Lora', Georgia, serif",
                  }}
                >
                  {title}
                </strong>
                <br />
                {desc}
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-badge">rule-based · no ai · works offline</div>
      </aside>

      {/* Chat */}
      <div className="wrap">
        {/* Header */}
        <div className="hdr">
          <div className="hdr-icon">CB</div>
          <div>
            <div className="hdr-name">CampusBot</div>
            <div className="hdr-sub">
              <span className="status-dot" />
              your college buddy
            </div>
          </div>
          <div className="hdr-badge">rule-based</div>
        </div>

        {/* Messages */}
        <div className="msgs">
          <div className="date-sep">today</div>

          {messages.map((msg) => (
            <div key={msg.id} className={`row ${msg.role}`}>
              {msg.role === "bot" && <div className="av">CB</div>}
              <div className="col">
                <div className={`bub ${msg.role}`}>{renderText(msg.text)}</div>
                {msg.role === "bot" && msg.followUp && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <span className="fu-label">{msg.followUp.prompt}</span>
                    <div className="fu-chips">
                      {msg.followUp.options.map((opt) => (
                        <button
                          key={opt}
                          className="chip"
                          onClick={() => send(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="ts">{msg.time}</div>
              </div>
            </div>
          ))}

          {typing && (
            <div className="row">
              <div className="av">CB</div>
              <div className="typing-bub">
                <div className="dot" />
                <div className="dot" />
                <div className="dot" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="input-area">
          <div className="qs-row">
            {QUICK_STARTS.map((q) => (
              <button key={q} className="qs-chip" onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
          <div className="input-row">
            <input
              ref={inputRef}
              className="txt"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about studies, campus, forms, or just say hello..."
            />
            <button
              className="snd"
              onClick={() => send(input)}
              disabled={!input.trim()}
            >
              Send
            </button>
          </div>
          <div className="foot">rule-based · no ai · works offline</div>
        </div>
      </div>
    </div>
  );
}
