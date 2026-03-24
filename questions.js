export const MODES = {
  PROFESSIONAL: "professional",
  FRIENDSHIP: "friendship",
  DATING: "dating",
};

export const modeMeta = {
  [MODES.PROFESSIONAL]: {
    id: MODES.PROFESSIONAL,
    label: "Professional",
    tagline: "Pull up a chair. Good questions ahead.",
    colorVar: "--card-professional",
    endLine: "Nice work. May your next intro email practically write itself.",
  },
  [MODES.FRIENDSHIP]: {
    id: MODES.FRIENDSHIP,
    label: "Friendship",
    tagline: "Some of these will surprise you. That's the point.",
    colorVar: "--card-friendship",
    endLine: "File this under: people you’re glad you kept.",
  },
  [MODES.DATING]: {
    id: MODES.DATING,
    label: "Dating",
    tagline:
      "⚠️ Don't play unless you're an open book. You've been warned.",
    colorVar: "--card-dating",
    endLine: "Hope something sparked. At minimum, you’re now very interesting.",
  },
};

// Professional: FOUNDATION / CRAFT / PEOPLE / WILDCARD / POWER / DEPTH.
// Friendship: SHOWING UP / THE WOO / CHOSEN FAMILY / TEXTURE / STRANGE & SPECIFIC / REBUILDING.
// Dating: OPENERS / TENSION / THE BODY / THE REAL / THE SPICY / THE DEEP / THE CLOSERS.

/** Subtle badge-only backgrounds for Professional category pills (card surface unchanged). */
export const PROFESSIONAL_CATEGORY_BADGE = {
  FOUNDATION: {
    background: "rgba(15,23,42,0.92)",
    border: "1px solid rgba(201,168,76,0.42)",
  },
  CRAFT: {
    background: "rgba(30,27,75,0.55)",
    border: "1px solid rgba(201,168,76,0.38)",
  },
  PEOPLE: {
    background: "rgba(67,56,20,0.48)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  WILDCARD: {
    background: "rgba(88,28,28,0.38)",
    border: "1px solid rgba(201,168,76,0.45)",
  },
  POWER: {
    background: "rgba(55,48,12,0.52)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  DEPTH: {
    background: "rgba(15,23,42,0.95)",
    border: "1px solid rgba(201,168,76,0.48)",
  },
};

/** Badge-only tints on Friendship plum cards (--card-friendship); card chrome unchanged. */
export const FRIENDSHIP_CATEGORY_BADGE = {
  "SHOWING UP": {
    background: "rgba(15,10,22,0.88)",
    border: "1px solid rgba(201,168,76,0.42)",
  },
  "THE WOO": {
    background: "rgba(45,32,58,0.75)",
    border: "1px solid rgba(201,168,76,0.38)",
  },
  "CHOSEN FAMILY": {
    background: "rgba(55,38,48,0.65)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  TEXTURE: {
    background: "rgba(35,28,42,0.82)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  "STRANGE & SPECIFIC": {
    background: "rgba(60,36,52,0.55)",
    border: "1px solid rgba(201,168,76,0.45)",
  },
  REBUILDING: {
    background: "rgba(18,12,28,0.92)",
    border: "1px solid rgba(201,168,76,0.48)",
  },
};

/** Badge-only tints on Dating burgundy cards (--card-dating); card chrome unchanged. */
export const DATING_CATEGORY_BADGE = {
  OPENERS: {
    background: "rgba(20,12,14,0.9)",
    border: "1px solid rgba(201,168,76,0.42)",
  },
  TENSION: {
    background: "rgba(55,28,32,0.72)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  "THE BODY": {
    background: "rgba(40,18,22,0.82)",
    border: "1px solid rgba(201,168,76,0.42)",
  },
  "THE REAL": {
    background: "rgba(30,14,16,0.88)",
    border: "1px solid rgba(201,168,76,0.4)",
  },
  "THE SPICY": {
    background: "rgba(70,32,38,0.6)",
    border: "1px solid rgba(201,168,76,0.45)",
  },
  "THE DEEP": {
    background: "rgba(22,10,12,0.92)",
    border: "1px solid rgba(201,168,76,0.48)",
  },
  "THE CLOSERS": {
    background: "rgba(35,18,20,0.85)",
    border: "1px solid rgba(201,168,76,0.46)",
  },
};

export const questionsByMode = {
  [MODES.PROFESSIONAL]: [
    {
      category: "FOUNDATION",
      text: "What's something you're working on right now that actually excites you?",
    },
    {
      category: "FOUNDATION",
      text: "What does a great workday feel like, not look like, feel like?",
    },
    {
      category: "FOUNDATION",
      text: "What's a skill you built early in your career that still quietly runs everything?",
    },
    {
      category: "FOUNDATION",
      text: "What's a piece of career advice you've stopped believing?",
    },
    {
      category: "FOUNDATION",
      text: "What's the best professional decision you made that looked wrong at the time?",
    },
    {
      category: "CRAFT",
      text: "When do you do your best thinking?",
    },
    {
      category: "CRAFT",
      text: "What's something your industry gets wrong that most people won't say out loud?",
    },
    {
      category: "CRAFT",
      text: "Who shaped how you lead, and did they know it?",
    },
    {
      category: "CRAFT",
      text: "What's a problem you've stopped trying to solve, and made peace with?",
    },
    {
      category: "CRAFT",
      text: "What does ambition look like for you now versus five years ago?",
    },
    {
      category: "CRAFT",
      text: "What's something outside of work that quietly makes you better at it?",
    },
    {
      category: "CRAFT",
      text: "What's the strangest career advice you ever received that actually held up?",
    },
    {
      category: "PEOPLE",
      text: "Who in your career do you wish you'd stayed closer to, and what got in the way?",
    },
    {
      category: "PEOPLE",
      text: "What's the most interesting person you've ever shared a room with professionally, and what made them unforgettable?",
    },
    {
      category: "PEOPLE",
      text: "Have you ever changed your mind about someone at work completely? What flipped?",
    },
    {
      category: "PEOPLE",
      text: "Who do you trust to tell you the truth about your blind spots, and how did they earn that?",
    },
    {
      category: "WILDCARD",
      text: "What's a completely random experience (a trip, a detour, a wrong turn) that ended up shaping how you work?",
    },
    {
      category: "WILDCARD",
      text: "What's a job, role, or project you took on that had no business working, but did?",
    },
    {
      category: "WILDCARD",
      text: "What question do you wish someone would ask you professionally that nobody ever does?",
    },
    {
      category: "WILDCARD",
      text: "What's the most useful thing you've learned from someone you didn't expect to learn from?",
    },
    {
      category: "POWER",
      text: "What's something you believe about leadership that would get you in trouble if you said it out loud at work?",
    },
    {
      category: "POWER",
      text: "What do you think you're credited for that was actually a team effort?",
    },
    {
      category: "POWER",
      text: "What's a professional era of your life that you're glad is over?",
    },
    {
      category: "POWER",
      text: "What's something you're privately proud of that would never make your resume?",
    },
    {
      category: "DEPTH",
      text: "What's a failure that quietly became the foundation for something better?",
    },
    {
      category: "DEPTH",
      text: "What's the difference between the career you have and the one you'd design from scratch today?",
    },
    {
      category: "DEPTH",
      text: "What's a version of your career you abandoned that you still think about?",
    },
    {
      category: "DEPTH",
      text: "What do you think people misread about you in professional settings?",
    },
    {
      category: "DEPTH",
      text: "What are you no longer willing to trade your time for?",
    },
    {
      category: "DEPTH",
      text: "If your work life had an honest tagline (not your LinkedIn headline, the real one) what would it say?",
    },
  ],
  [MODES.FRIENDSHIP]: [
    {
      category: "SHOWING UP",
      text: "What's something people always get wrong about you?",
    },
    {
      category: "SHOWING UP",
      text: "What does it actually take for you to feel close to someone, and has that changed?",
    },
    {
      category: "SHOWING UP",
      text: "What's a version of yourself that only one or two people have ever really seen?",
    },
    {
      category: "SHOWING UP",
      text: "What's something you used to perform in friendships that you've stopped doing?",
    },
    {
      category: "SHOWING UP",
      text: "What kind of friend were you in your 20s versus who you are now?",
    },
    {
      category: "THE WOO",
      text: "What's something you believe that you can't fully explain, and don't really need to?",
    },
    {
      category: "THE WOO",
      text: "Have you ever felt like you were supposed to meet someone? What happened?",
    },
    {
      category: "THE WOO",
      text: "What's a ritual, habit, or superstition you'd be embarrassed to explain but won't give up?",
    },
    {
      category: "THE WOO",
      text: "What's the most alive you've felt in your body recently, and what caused it?",
    },
    {
      category: "CHOSEN FAMILY",
      text: "What's a friendship that shaped who you are?",
    },
    {
      category: "CHOSEN FAMILY",
      text: "Who in your life right now feels like home?",
    },
    {
      category: "CHOSEN FAMILY",
      text: "What's a friendship that ended that you still grieve a little?",
    },
    {
      category: "CHOSEN FAMILY",
      text: "What do you need from your people that you've never quite known how to ask for?",
    },
    {
      category: "CHOSEN FAMILY",
      text: "What's the moment you knew a friendship had crossed into something that was going to last?",
    },
    {
      category: "TEXTURE",
      text: "What's a place that feels like home to you, and why?",
    },
    {
      category: "TEXTURE",
      text: "What era of your life are you in right now, and does it have a name?",
    },
    {
      category: "TEXTURE",
      text: "What's something you've quietly outgrown that you haven't told many people yet?",
    },
    {
      category: "TEXTURE",
      text: "What's a city, apartment, or table that holds a version of you that no longer exists?",
    },
    {
      category: "TEXTURE",
      text: "What do you think your life is actually about, underneath all the doing?",
    },
    {
      category: "STRANGE & SPECIFIC",
      text: "What's a book, show, or piece of art that genuinely changed how you see something?",
    },
    {
      category: "STRANGE & SPECIFIC",
      text: "What's a tiny thing someone did for you that you've never forgotten?",
    },
    {
      category: "STRANGE & SPECIFIC",
      text: "What's an irrational thing you're convinced is true about yourself?",
    },
    {
      category: "STRANGE & SPECIFIC",
      text: "What's the most yourself you've ever felt? Where were you, what were you wearing, who was there?",
    },
    {
      category: "STRANGE & SPECIFIC",
      text: "What's a sentence someone said to you that you've been carrying ever since?",
    },
    {
      category: "REBUILDING",
      text: "What are you still figuring out about yourself?",
    },
    {
      category: "REBUILDING",
      text: "What have you had to let go of in order to become who you are right now?",
    },
    {
      category: "REBUILDING",
      text: "What's something about you that survived every version of your life so far?",
    },
  ],
  [MODES.DATING]: [
    {
      category: "OPENERS",
      text: "What's a green flag you've learned to notice?",
    },
    {
      category: "OPENERS",
      text: "What would a perfect Sunday look like (and who's in it)?",
    },
    {
      category: "OPENERS",
      text: "Are we going home together tonight (and when did you decide)?",
    },
    {
      category: "OPENERS",
      text: "What's something about the way you look right now that you want me to notice?",
    },
    {
      category: "OPENERS",
      text: "When did you first think I was interesting? Be specific.",
    },
    {
      category: "TENSION",
      text: "What's the most attractive thing someone can do that has nothing to do with how they look?",
    },
    {
      category: "TENSION",
      text: "What's your tell when you're actually into someone? Do you even know you do it?",
    },
    {
      category: "TENSION",
      text: "Is there a version of you I haven't seen yet that usually takes longer to come out?",
    },
    {
      category: "TENSION",
      text: "What's something you've said tonight that you meant more than I probably realized?",
    },
    {
      category: "TENSION",
      text: "What were you hoping this would feel like tonight?",
    },
    {
      category: "THE BODY",
      text: "What turns you off faster than anything else?",
    },
    {
      category: "THE BODY",
      text: "What's something you need physically to feel connected to someone?",
    },
    {
      category: "THE BODY",
      text: "When's the last time someone made you feel genuinely desired? What did they do?",
    },
    {
      category: "THE BODY",
      text: "What does your body tell you about someone before your brain catches up?",
    },
    {
      category: "THE BODY",
      text: "Where's the line between chemistry and compatibility for you (and which one wins)?",
    },
    {
      category: "THE REAL",
      text: "What's something you've learned about yourself from a past relationship?",
    },
    {
      category: "THE REAL",
      text: "What's a dealbreaker you didn't know you had until you met it?",
    },
    {
      category: "THE REAL",
      text: "What's your most controversial opinion about modern dating?",
    },
    {
      category: "THE REAL",
      text: "What's something an ex did that you didn't appreciate until later?",
    },
    {
      category: "THE REAL",
      text: "What would your situationship say about you if I asked them right now?",
    },
    {
      category: "THE SPICY",
      text: "When is the last time you sent a nude (and are you glad you did)?",
    },
    {
      category: "THE SPICY",
      text: "What's something you want in bed that you haven't figured out how to ask for yet?",
    },
    {
      category: "THE SPICY",
      text: "What's your most delusional green flag? The thing you convince yourself means something good?",
    },
    {
      category: "THE SPICY",
      text: "What's the worst date you've ever been on (and is this one better so far)?",
    },
    {
      category: "THE SPICY",
      text: "What do you want me to remember about you tomorrow morning?",
    },
    {
      category: "THE DEEP",
      text: "What does feeling truly seen by someone feel like for you?",
    },
    {
      category: "THE DEEP",
      text: "Have you ever felt an instant recognition with someone? Like you already knew them?",
    },
    {
      category: "THE DEEP",
      text: "What does it feel like in your body when you know it's right?",
    },
    {
      category: "THE DEEP",
      text: "What's a relationship (romantic or not) that taught you the most?",
    },
    {
      category: "THE DEEP",
      text: "What are you still unlearning from how you were taught to love?",
    },
    {
      category: "THE CLOSERS",
      text: "The version of love you grew up believing in. Do you still?",
    },
    {
      category: "THE CLOSERS",
      text: "What would it mean for you to be truly known by someone?",
    },
    {
      category: "THE CLOSERS",
      text: "What do you need in a relationship that took you a long time to admit?",
    },
    {
      category: "THE CLOSERS",
      text: "What's something you're still figuring out about yourself (and are you okay with that)?",
    },
  ],
};

