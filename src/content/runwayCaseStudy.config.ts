// The Runway case study, at /work/runway: her own story of making Runway,
// told as her launch post tells it. Each part is a heading and a few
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
        "In May 2026 I was planning to study abroad for two years, living on savings. I worked out how long my money would last in a spreadsheet. It worked, but I didn't want to open a spreadsheet every time I wondered. I wanted the answer on my phone.",
      ],
    },
    {
      id: "first",
      menu: "Version 1.0",
      heading: "I shipped it, and didn't use it.",
      body: [
        "I heard about a hackathon two weeks before it closed, and went for it. The version I shipped, 1.0, asked you to log every coffee and every bill. Then I noticed I wasn't using it, and neither were the friends who tried it.",
      ],
    },
    {
      id: "turn",
      menu: "The turn",
      heading: "I was too lazy to log every dollar.",
      body: [
        "I didn't need every coffee. I needed two numbers I already know: what's in my bank and what's on my card. Now I type them once a week, and it tells me how many months my money lasts.",
      ],
      screens: true,
      mark: { phrase: "two numbers I already know", kind: "highlight" } as Mark,
    },
    {
      id: "rule",
      menu: "One rule",
      heading: "One rule: don't guess.",
      body: [
        "The app only works with what you tell it. It never assumes a bill was paid. When it isn't sure, it gives you fewer months, never more.",
      ],
    },
    {
      id: "learned",
      menu: "Lesson",
      heading: "What I learned.",
      body: [
        "I built it how I thought it should be, but it turned out not practical enough.",
      ],
      mark: {
        phrase: "not practical enough",
        kind: "highlight",
      } as Mark,
    },
    {
      id: "rest",
      menu: "Now",
      heading: "The first version I want to use.",
      body: [
        "Seven months after the spreadsheet, I use it every week. I'm happy with it. Not done, but stable enough to build on.",
        "I had a picture of how it should be. AI made it happen faster.",
      ],
      mark: { phrase: "stable enough to build on", kind: "line" } as Mark,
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
    ],
  },

  facts:
    "Version 1.3.0 is on the App Store. Built with Flutter, an encrypted on-device database, no account and no bank connection.",
};
