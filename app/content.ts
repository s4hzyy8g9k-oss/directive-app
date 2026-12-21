// ─────────────────────────────────────────────────────────────
// ALL SITE COPY LIVES HERE.
// Drop the marketing team's messaging into these fields; the
// layout and animation read from this file and won't need edits.
// ─────────────────────────────────────────────────────────────

// Every "Get Directive" button goes to /download (Ray, 2026-12-21: replaces "Apply for Charter access").
export const getAppHref = "/download";

export const nav = {
  status: "Launching New Year's Day",
  links: [
    { href: "#how-it-works", label: "How it works" },
    { href: "#physiology", label: "Physiology" },
    { href: "#stations", label: "The app" },
    { href: "#plans", label: "Plans" },
  ],
  cta: "Get Directive",
  ctaShort: "Get Directive",
};

export const hero = {
  kicker: "Launching New Year's Day",
  headline: "Most diets don't fail on willpower. They fail on bad math.",
  subhead:
    "Three measurement errors can quietly undo months of good work. Directive separates water weight from your real trend, counts only the calories a workout burns beyond your resting metabolic rate, and lets you log a meal in seconds.",
  primaryCta: "Get Directive",
  secondaryCta: "See the app",
  sampleNote: "Illustration with sample data.",
};

// New Year's Day launch announcement (Ray, 2026-12-21). Shown at the top of the home page and on /download.
// The date check runs in the visitor's own time zone: "before" until the end of Dec 31, "today" on Jan 1,
// and the banner hides itself from Jan 2. Wording stays true if the stores go live a day or two early.
export const launch = {
  date: "2027-01-01",
  before: {
    kicker: "Save the date",
    headline: "Directive launches on New Year's Day.",
    body: "Join us on January 1, 2027 as we celebrate the launch.",
  },
  today: {
    kicker: "Happy New Year",
    headline: "Today we celebrate the launch of Directive.",
    body: "At Directive, we do the math. You decide.",
  },
  cta: "Get Directive",
  href: getAppHref,
};

// Captions for the hero animation, in order. Each plays as one step.
export const demoSteps = [
  {
    title: "Sixteen weeks of weigh-ins",
    body: "Every morning reading, exactly as your scale reported it, noise and all.",
  },
  {
    title: "Tuesday: up 2.8 lb overnight",
    body: "A normal app calls this a setback. Most people cut calories in a panic.",
  },
  {
    title: "Directive flags it as likely water",
    body: "Salt, a hard leg day or your cycle. Our smoothing algorithm reads the jump as water, not fat.",
  },
  {
    title: "Your real trend is intact",
    body: "Smoothed and predicted from every weigh-in: 183.1 lb, within 0.8 lb of plan. Nothing to fix.",
  },
  {
    title: "Projected touchdown",
    body: "At this pace, touchdown at 170.0 lb is projected for November 15.",
  },
];

export const traps = {
  heading: "Two measurement errors. Both of them fixable.",
  intro: "None of these are willpower failures. They're bad inputs, and they compound.",
  items: [
    {
      kind: "calories" as const,
      title: "Your watch can overestimate your burn",
      body: "An example: a watch logs a 60-minute medium lift as 420 kcal. About 80 kcal of that you would have burned at rest anyway, and the watch also counts the rest between sets as hard work, so the workout itself burned about 205 kcal beyond your resting metabolic rate. Eat back the full 420 and your deficit shrinks.",
    },
    {
      kind: "water" as const,
      title: "That overnight spike isn't fat",
      body: "Salt, heavy training, or hormonal shifts can move the scale by several pounds overnight, and it is hard to distinguish water weight from fat by eye. Directive's trend filter separates likely water swings from your underlying trend, so you can see a spike for what it is before you cut calories to fix it.",
    },
  ],
};

// Flexible Telemetry Engine (Gemini spec relayed by Ray, 2026-11-04), replacing the "Weighing almonds" card.
// Reworded against the app: no promise or absolute wording, no dashes. Owner allowed naming the Kalman filter
// (2026-11-04) as a name only.
export const telemetry = {
  eyebrow: "FLEXIBLE TELEMETRY ENGINE",
  heading: "Track at the speed of your life.",
  intro: [
    "Precision when you want it. Velocity when you need it. We build the math around your life, not the other way around.",
    "Most trackers assume every meal happens next to a kitchen scale. Directive gives you exact tools when you are meal prepping at home, and a quick estimate when you are dining out with clients.",
  ],
  tabs: [
    {
      id: "optical" as const,
      label: "01 / OPTICAL MENU LENS",
      title: "The restaurant menu scanner",
      body: "Dining out shouldn't feel like a math test. Point your camera at a printed menu and pick your dish. Directive finds its closest match among more than 1,000 restaurant dishes, gives you one best guess for the plate, and adds 20% to fat and carbs for restaurant cooking. It is an estimate, so you can adjust any part of it before you log.",
    },
    {
      id: "precision" as const,
      label: "02 / PRECISION LOGGING",
      title: "Gram level intake",
      body: "For home cooking, batch prep and packaged foods. Scan a barcode, take a photo of a recipe and get the macros for one serving, or just say what you ate. Foods log to the gram, with nothing extra on the screen.",
    },
    {
      id: "tactical" as const,
      label: "03 / TACTICAL ESTIMATION",
      title: "Hand and portion estimates",
      body: "No scale? No barcode? Tap portions on the Solids and Liquids grid in seconds: a palm of protein, a fist of carbs, a glass of wine. Your trend line comes from your weigh-ins, smoothed by a Kalman filter, so it keeps working when a meal is a rough estimate.",
    },
  ],
  note: "The restaurant adjustment is part of Cruise and Pro.",
};

export const pillars = {
  heading: "Built around how bodies actually behave",
  intro: "Not a calorie ledger. A dynamic model of your body under training, stress, and restriction.",
  items: [
    {
      title: "The Event Allowance",
      body: "Real life happens. Instead of blowing your diet on a Saturday night and staring at a red failure notice, schedule an Event Allowance. Directive takes a small amount off the days before and adds it to your event day, so the week still adds up. Your calorie floors always come first.",
    },
    {
      title: "The Rebound Shield",
      body: "Hitting your goal weight is only half the flight. Landing without bouncing is the hard part. When you reach your target, Directive walks your calories back up over six weeks to find your maintenance level, a transition designed to help you avoid the rapid regain that follows most strict diets.",
    },
    {
      title: "Protein comes first",
      body: "In a deep deficit, or while using a GLP-1 medication, holding on to muscle gets harder. Directive sets a protein floor for every day and raises it when you cut aggressively or use a GLP-1 medication. Protein and fat floors come first; carbohydrates fill what is left.",
    },
    {
      title: "Built for adults, not for streaks",
      // Reworded 2026-10-12 (owner): no late-evening badge, no standby mode. 2026-11-25: the app now has two opt-in reminders
      // (Sunday weekly briefing ready, weigh-in), both off by default and sent from the phone itself.
      body: "No guilt, no streaks, no mid-day nags asking if you drank water. Two optional reminders, your Sunday weekly briefing and a weigh-in, stay off unless you turn them on. Miss a day, or take a week off, and nothing scolds you. Log in again with your updated weight and it picks up from where you left off.",
    },
    {
      title: "Bring your numbers to your appointment",
      body: "Instead of a 40-page diary, Directive puts your weight trend, estimated body composition, resting heart rate, sleep and energy intake into a clean PDF for your doctor. A trainer's version covers training volume and steps, and a nutritionist's covers intake, macros and your protein floor. Each is a summary of what you logged, not a medical record.",
    },
    {
      title: "The Afterburner Protocol",
      body: "For deadline-driven targets, like a wedding, a beach vacation or another immovable date, when you need to be more aggressive to hit that target. A temporary, aggressive deficit for a short push, capped at 14 days. Directive tells you what you are trading for the speed, then leaves the decision to you.",
    },
  ],
};

// The three Shields, as the app uses them (owner and Gemini, 2026-10-05). Wording approved: S5 (Rebound), and the
// app's own glossary for Scale and Fluid. No Shield line may promise a result: "designed to help".
export const shields = {
  heading: "The three Shields",
  intro: "Each one covers a stretch where the scale is at its least trustworthy.",
  items: [
    {
      name: "Scale Shield",
      when: "The first 10 days after touchdown",
      body: "The first 10 days after touchdown, when you have reached your goal weight and water-weight swings are expected. The app reminds you to trust the trend line.",
    },
    {
      name: "Fluid Shield",
      // Owner, 2026-10-12: say plainly that this one is for women.
      when: "For women: the week before your period",
      body: "For women who track their menstrual cycle. In the week before your period is due, the app expects water retention and treats those weigh-ins as less reliable.",
    },
    {
      name: "Rebound Shield",
      when: "The six weeks after touchdown",
      body: "Engineered post-diet transitions that step your calories back up strategically, designed to help protect your hard-earned muscle and prevent the classic post-cut weight rebound.",
    },
  ],
};

export const stations = {
  heading: "Five instruments. One coherent trajectory.",
  intro: "Everything Directive tracks routes through a dedicated instrument panel.",
  items: [
    {
      id: "fuel",
      name: "Fuel",
      body: "Agnostic energy balancing. Hit your calorie target, hold your protein and fat floors, and plan an Event Allowance for the nights that matter. Log a meal in seconds by portion, pick a food, meal or recipe you've saved, or type in the numbers when you have them.",
    },
    {
      id: "mission",
      name: "Mission Control",
      body: "Your daily instrument panel. Scale readings with likely water weight separated out show your underlying trend, alongside your estimated daily burn, today's calorie target, dials for velocity, adherence and energy balance, and your distance to target.",
      // Gemini web refinement pass (2026-11-05): the gauges explained beside the preview.
      metrics: [
        { name: "Baseline TDEE", body: "Your estimated daily burn, learned from your weigh-ins and what you log. It updates at the Sunday audit." },
        { name: "Calorie target", body: "What to eat today to hold the pace you chose. Protein and fat floors come first." },
        { name: "Velocity", body: "How fast your trend weight is moving, in pounds a week, against your goal pace." },
        { name: "Adherence", body: "How many of the last 7 days landed within 100 kcal of your target." },
        { name: "Energy balance", body: "Your average daily gap between what you ate and your estimated burn." },
      ],
    },
    {
      id: "cruise",
      // Renamed 2026-10-12: "Cruising Altitude" is not a name the app shows. Cruise Control is the planned pause.
      // Owner, 2026-10-19, 00:53 UTC: renamed (it was "Runway and Landing"), and the terms defined for the reader.
      name: "Velocity, Touchdown and Beyond",
      body: "Velocity is the rate of weight loss you choose for yourself. Touchdown is the day you reach your goal weight. Rebound, regaining weight after a diet, is what every dieter wants to avoid, so after touchdown Directive runs a six-week reverse diet that steps your calories back up, designed to help limit it. For the longer term, Cruise Control holds your calories at maintenance to help you keep the weight you have reached.",
    },
    {
      id: "burn",
      name: "Burn",
      body: "Log resistance and cardio sessions by length and intensity, and see your training volume for the week.",
    },
    {
      id: "directive",
      name: "Weekly Directive",
      body: "Every Sunday, an audit reviews your week, updates your maintenance estimate and tells you plainly whether or not your calories need to change. When they do, you choose how to make the change: eat a little less, walk a little more, or a mix that you determine.",
    },
  ],
};

export const finalCta = {
  heading: "Stop steering by the scale.",
  body: "Directive launches on New Year's Day.",
  cta: "Get Directive",
};

export const modal = {
  step1: {
    question: "What's your primary mission?",
    options: [
      "Lose fat, keep muscle",
      "Keep muscle while losing weight, including on a GLP-1 medication",
      "Body Recomposition",
      "Add muscle in a lean bulk",
    ],
  },
  step2: {
    question: "What disrupts your flight plan the most?",
    hint: "Choose up to two.",
    max: 2,
    options: [
      "The scale is moving the wrong way",
      "My weight plateaus even when I'm working hard",
      "The effort of tracking every detail of my food",
      "Diet fatigue and burnout from chronic restriction",
      "Losing the weight, only to rapidly regain it after",
    ],
  },
  step3: {
    question: "What's the biggest failure of your current fitness app?",
    options: [
      "Raw data and charts, but no actionable direction",
      "It punishes me with broken streaks and guilt",
      "Every day is treated the same — no planning for real life",
      "I have to dig through endless food databases to log a meal",
    ],
  },
  step4: {
    writeInLabel: "Something else? (optional)",
    writeInPlaceholder: "Tell us in your own words",
    emailLabel: "Email address",
    heading: "Where should we send your access?",
    body: "We'll reserve your place in the 2026 Charter intake.",
    placeholder: "you@email.com",
    button: "Submit application",
    adultCheck: "I am 18 or over.",
    adultError: "Directive is for adults 18 and over. Please confirm your age to apply.",
  },
  done: {
    heading: "Application received",
    body: "Your place in the 2026 Charter intake is reserved. Watch your inbox.",
  },
};

export const footer = {
  // "Apple Health integration" and "Google Health Connect ready" were removed on 2026-10-05: neither is built yet.
  badges: ["Your data stays on your device", "Your data is never sold", "For adults 18 and over"],
  // Owner, 2026-10-05: the home page carries one short line. The full approved medical disclaimer and the California
  // section 2068 notice were taken off this page; both are in the Terms of Service, section 2, word for word.
  // This short line is Claude's wording (the opening of the approved disclaimer, cut short), not yet approved.
  disclaimerShort: "Directive is an informational tool and does not provide medical advice.",
  disclaimerLink: "See the Terms of Service.",
  // The link text is fixed by Washington's My Health My Data Act: exactly this, and always its own link.
  healthPolicyLink: "Consumer Health Data Privacy Policy",
};

export const supportTopics = [
  "Using the app",
  "Charter application",
  "Privacy or data request",
  "Subscriptions",
  "Other",
] as const;

// App store links. Every download link on the site, and in videos and posts, should point to /download, which sends
// iPhone and iPad visitors to the App Store and Android visitors to Google Play, and shows both buttons on a computer.
// appStore stays empty until the App Store listing is public; until then iPhone visitors see the /download page.
// A store link stays empty until that store's page is public (pre-order, pre-registration or release). While a link
// is empty, /download shows that store as "COMING JANUARY 1" instead of sending people to a page that isn't there.
// Google Play address, for when its page is public: https://play.google.com/store/apps/details?id=com.directivefitness.directive
export const storeComingLabel = "COMING JANUARY 1";

export const stores = {
  appStore: "",
  // The numeric App Store id (the digits after "id" in the App Store link). Turns on Apple's Smart App Banner on
  // /crew pages; empty until the listing is public.
  appStoreId: "",
  googlePlay: "",
};

// Plans and pricing table (Ray, 2026-12-19). Prices and tier rules copied from the app (directive-mobile-app,
// claude/build-210 at build 235): utils/PaywallCopy.ts (plan names, prices), utils/TierPolicy.ts (feature gates),
// utils/EventAllowance.ts (Free: 1 event a month), utils/Cookbook.ts + PaywallCopy FREE_LIMITS_LINE (Free: 1 cookbook,
// 5 active saved recipes), utils/MissionHistory.ts (previous missions).
// NFC tags: all plans, iPhone only (Ray's build 229 choices, 2026-12-13). Flight Crew's plan is not recorded, so it is left off. Keep this in step with those files.
// A cell is true (included), false (not included) or a short line of text.
export type PlanCell = boolean | string;

export const plans = {
  eyebrow: "PLANS AND PRICING",
  heading: "Choose your plan.",
  intro: "Every plan runs the same engine on your phone. Paid plans add more frequent updates and more tools.",
  columns: [
    { id: "free", name: "Directive Free", price: "$0", period: "", sub: "Free to use", featured: false },
    { id: "cruise", name: "Directive Cruise", price: "$2.99", period: "a month", sub: "Monthly plan", featured: false },
    { id: "pro", name: "Directive Pro", price: "$7.99", period: "a month", sub: "or $49.99 a year, about $4.17 a month", featured: true, badge: "SAVE 48% YEARLY", phoneSub: "or $49.99 a year" },
  ],
  groups: [
    {
      name: "The core",
      rows: [
        { label: "Cut, Bulk and Recomp missions", cells: [true, true, true] as PlanCell[] },
        { label: "Food logging by search, barcode, voice and portions", cells: [true, true, true] as PlanCell[] },
        { label: "NFC tag logging (iPhone)", cells: [true, true, true] as PlanCell[] },
        { label: "Trend weight with likely water weight filtered out", cells: [true, true, true] as PlanCell[] },
        { label: "Daily calorie target with protein and fat floors", cells: [true, true, true] as PlanCell[] },
      ],
    },
    {
      name: "Adaptive updates",
      rows: [
        {
          label: "Calorie target updates from your learned burn",
          cells: ["Monthly", "Weekly on Recomp and Cruise Control, monthly on Cut and Bulk", "Weekly on every mission"] as PlanCell[],
        },
        { label: "Velocity (pace) changes", cells: ["1 every 30 days", "1 every 30 days", "Unlimited"] as PlanCell[] },
      ],
    },
    {
      name: "Planning tools",
      rows: [
        { label: "Event Allowance", cells: ["1 event a month", "No monthly limit", "No monthly limit"] as PlanCell[] },
        { label: "Cruise Control (maintenance pause)", cells: ["1 or 2 weeks, once a month", "Any length", "Any length"] as PlanCell[] },
        { label: "Eating Out restaurant adjustment", cells: [false, true, true] as PlanCell[] },
        { label: "Net Active Burn from workouts (METs)", cells: [false, true, true] as PlanCell[] },
        { label: "Targeted Refeed", cells: [false, false, true] as PlanCell[] },
        { label: "Afterburner Protocol", cells: [false, false, true] as PlanCell[] },
      ],
    },
    {
      name: "Recipes and records",
      rows: [
        { label: "PDF cookbooks and saved recipes", cells: ["1 cookbook, 5 active recipes", "Unlimited", "Unlimited"] as PlanCell[] },
        { label: "PDF reports for your doctor, trainer or nutritionist", cells: [false, true, true] as PlanCell[] },
        { label: "CSV export of your history", cells: [false, true, true] as PlanCell[] },
        { label: "Previous missions", cells: [false, true, true] as PlanCell[] },
      ],
    },
  ],
  notes: [
    "Prices in US dollars. Your app store shows the price in your currency before you confirm.",
    "New subscribers may be offered a free trial in the App Store or Google Play. The store shows its terms before you confirm.",
    "Subscriptions renew automatically until you cancel in your device's subscription settings, at least 24 hours before the renewal date.",
    "Every plan allows up to 3 events in any two weeks.",
  ],
};
