// The Runway case study, at /work/runway: her own story of making Runway,
// told from the spreadsheet to "finished". Each part is a heading and a few
// plain lines; the screens sit at the turn. At most one pen mark per part.
import type { PenName } from "../lib/pens/pens.js";

type Mark = { phrase: string; kind: PenName };

export const runwayCaseStudy = {
  path: "/work/runway",
  title: "Runway",
  kicker: "Case study · iOS app · 2026",
  lede: "An app that answers one question: how long does my money last?",
  ledeMark: {
    phrase: "how long does my money last?",
    kind: "highlight",
  } as Mark,

  // The story, in order. Each part's id is its link in the side menu, and
  // `menu` its short name there.
  parts: [
    {
      id: "start",
      menu: "Spreadsheet",
      heading: "It started with a spreadsheet.",
      body: [
        "In May 2026 I was planning two years abroad on savings, and I worked it out in a spreadsheet. It did the job, but I didn't want to open a spreadsheet every time I wondered. I wanted the answer on my phone in two seconds.",
      ],
    },
    {
      id: "first",
      menu: "Version 1.0",
      heading: "I shipped it, and didn't use it.",
      body: [
        "Version 1.0 asked you to log every spend. I shipped it for a hackathon, two weeks before the deadline. Then I noticed I wasn't using it myself. I was too lazy to log every dollar, and so were the friends who tried it.",
      ],
    },
    {
      id: "turn",
      menu: "The turn",
      heading: "I was too lazy to log every dollar.",
      body: [
        "I didn't need every coffee. I needed two numbers I already knew: what's in my bank and what's on my card. Now you type them once a week, and it tells you how long your money lasts.",
      ],
      screens: true,
      mark: { phrase: "two numbers I already knew", kind: "highlight" } as Mark,
    },
    {
      id: "rule",
      menu: "One rule",
      heading: "One rule: don't guess.",
      body: [
        "The app shows what you typed and what it expected. It never claims a bill was paid. If it isn't sure, the runway comes out shorter, never longer.",
      ],
    },
    {
      id: "proof",
      menu: "Testing",
      heading: "Seven everyday weeks.",
      body: [
        "I ran the new model against seven everyday weeks. The runway was never longer than the truth, and no bill was counted twice. That became 1.3.0, with Home and Plan on one screen.",
      ],
    },
    {
      id: "learned",
      menu: "Lesson",
      heading: "What I learned.",
      body: ["A feature that needs explaining is a feature to cut."],
      mark: {
        phrase: "A feature that needs explaining is a feature to cut.",
        kind: "highlight",
      } as Mark,
    },
    {
      id: "rest",
      menu: "Where it rests",
      heading: "The first version I want to use.",
      body: [
        "I wanted to show money as time, simple enough for anyone to keep up. Seven months after the spreadsheet, 1.3.0 is the first version I want to use every week. It does what I set out to build, so I'm calling it finished.",
      ],
      mark: { phrase: "finished", kind: "line" } as Mark,
    },
  ],

  // The 1.0 and 1.3.0 screens, side by side at the turn.
  screens: {
    // Every screen is cut to one size, so the pairs line up.
    rows: [
      { version: "1.0", side: "before", width: 600, height: 1164 },
      { version: "Now", side: "after", width: 600, height: 1164 },
    ] as const,
    compare: [
      {
        label: "Home",
        before: {
          src: "assets/runway/v1-home.webp",
          alt: "Runway 1.0's home: 12 months in a dark panel, with cash, owed, monthly income, costs and this month's in and out.",
        },
        after: {
          src: "assets/runway/now-home.webp",
          alt: "1.3.0's home: a blue circle reading 8 months, until July 2027, with a freelance job and a trip to Japan, then History, Your money $22,815, Your plans, and a Do a check-up button.",
        },
      },
      {
        label: "Input",
        before: {
          src: "assets/runway/v1-log.webp",
          alt: "Runway 1.0: a list of logged spends, with a form to log a new one by amount, note and category.",
        },
        after: {
          src: "assets/runway/now-spend.webp",
          alt: "1.3.0's check-up, Today's numbers: a bank account and a credit card, each showing last week's number, your money $23,165, and a Review button.",
        },
      },
      {
        label: "The month",
        before: {
          src: "assets/runway/v1-budget.webp",
          alt: "Runway 1.0's Settings: a monthly budget built line by line, rent $1,450, living expenses $1,100, subscriptions $43 and debt $210, totalling $2,803.",
        },
        after: {
          src: "assets/runway/now-month.webp",
          alt: "1.3.0's setup, I spend $2,143 a month: rent $1,450, subscriptions $43 and food $150 a week, with more to add if you like.",
        },
      },
      {
        label: "Planning ahead",
        before: {
          src: "assets/runway/v1-plan.webp",
          alt: "Runway 1.0's scenario planning: type a new monthly cost and run a simulation.",
        },
        after: {
          src: "assets/runway/now-plan.webp",
          alt: "1.3.0's Your plans: coming in, a freelance job of $900 from January 2027; going out, a trip to Japan of $1,800 in March 2027.",
        },
      },
    ],
  },

  facts:
    "Version 1.3.0 is on the App Store. Built with Flutter, an encrypted on-device database, no account and no bank connection.",
};
