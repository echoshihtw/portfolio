// Portfolio presentation copy: the distilled, human "voice" layer.
// Deliberately separate from the formal résumé in `resume.md` (which feeds the
// ATS PDF).
//
// Guardrails: facts, not noise · warmth via specificity · no clichés.

// mark: the word under the hero's highlighter.
import type { PenName } from "../lib/pens/pens.js";

type HeadlinePart = { text: string; mark?: boolean };

// The hero's email and the close's first door are the same door: someone
// writing from the top of the page is asking about a role. One value, read
// by both, rather than the same string typed twice and a test to keep them
// equal. Declared up here because heroConfig is defined long before
// closingConfig, so heroConfig cannot reach into it.
const ROLE_SUBJECT = "Product engineering role";
// Her name as the site writes it, and one address and one résumé file for
// every door on the page.
export const NAME = "Echo Shih";
export const EMAIL = "echoshihtw@gmail.com";
// The résumé file, named for the title the site uses. The build script reads
// it from here; vercel.json redirects the old names to it.
export const RESUME = "Chun-Yu-Echo-Shih-Product-Engineer.pdf";
// The one label for the résumé link, wherever it appears.
export const RESUME_LABEL = "Résumé, PDF";

export const heroConfig: {
  remoteOpen: string[];
  owns: string[];
  headline: HeadlinePart[];
  support: string[];
  email: string;
  /** The subject a recruiter's message arrives with, so intent is visible
      before the message is opened. Shared with the close's first door,
      which is the same door. */
  emailSubject: string;
  resume: string;
} = {
  // What a remote employer filters on first: the role, remote, the time
  // zone, and whether she is free. Stated as facts, since "open to" reads as
  // asking. The cover names her city, and the footer her hours. Availability
  // stays last: the hero marks the last fact with the blue dot. Her name
  // comes first: the signature in the header can't be read as one.
  remoteOpen: [NAME, "Product engineer", "Remote", "UTC+8", "Available now"],

  // Her three habits, as a quiet slogan: check before trusting, find the right
  // level of abstraction, leave it simpler for the next person. The page
  // below proves each one, which is what keeps it from reading as a poster.
  owns: ["Verify", "Distill", "Simplify"],

  // Her own line, from the voice interview on 2026-10-19: "I make software
  // you don't have to learn."
  // "don't" is the word the hero writes in after the cover, under the
  // highlighter. A blue pen line runs under "learn"; the cover's dot lands on its full stop.
  headline: [
    { text: "I make software you " },
    { text: "don't", mark: true },
    { text: " have to " },
    { text: "learn." },
  ],

  // "Web and app" and "end to end" are hers; "frontend first" keeps her own
  // answer to what she does, and the structure line is the refactor she is
  // proudest of. The line above it says product engineer.
  support: [
    "Web and app, end to end. Frontend first, and the structure under it that keeps a team consistent.",
  ],

  email: EMAIL,
  // The file is named on disk rather than renamed by a download attribute or
  // a Content-Disposition header, so it carries my name whichever way it is
  // taken: opened in a tab and saved with cmd-S, right-click-saved, or pulled
  // by an ATS. "resume.pdf" in a recruiter's downloads folder is
  // indistinguishable from every other one. /resume.pdf still redirects here,
  // for the CVs already sent out carrying that URL.
  resume: RESUME,
  emailSubject: ROLE_SUBJECT,
};

// The Contact section at the end, so a reader who is convinced does not
// have to scroll back up to act. One door (Email me) and the résumé, then
// a subject for each kind of message.
export const closingConfig = {
  lead: "I like to untangle things.",
  leadMark: { phrase: "untangle", kind: "circle" },
  body: "Give me the part nobody's scoped yet and I'll work out what it should be, build it, and keep it simple enough for the next person to change.",
  email: EMAIL,
  resume: RESUME,
  // The kinds of work are the links below it, so the heading stays short.
  heading: "Available for work now",
  // One door: the first path is the main button, the rest are quiet links
  // under it. Each carries its own subject, so the inbox shows which kind of
  // message it is before it is opened.
  ways: "or email",
  // How a project with her starts, so a founder sees the first step before
  // writing. Her choice on 2026-11-05: a small paid start, not a paid call.
  projectStart:
    "Projects start with a one-week paid scoping: a plan, a first working piece, and a fixed quote for the rest.",
  paths: [
    { key: "role", label: "about a role", subject: ROLE_SUBJECT },
    { key: "contract", label: "about a contract", subject: "Contract work" },
    { key: "project", label: "about a project", subject: "Product project" },
  ],
} as const;

// Distilled experience copy, keyed by company (matches resumeData `experience`).
// The full formal bullets stay in resume.md and show in the "details" expander.
// Each entry is one short paragraph with the problem and the fix inside it,
// then the stack. Each opens with a short caption of her role, then says what
// she did in first person. The résumé keeps its own implied-subject voice.
export const experiencePortfolio: Record<
  string,
  // mark: the card's one result, under one of her pens, if it has one.
  {
    story: string;
    techLine: string;
    mark?: { phrase: string; kind: PenName };
  }
> = {
  "Lockerbie Technology": {
    story:
      "One of two engineers on an early-stage internal platform for the UK construction sector. I brought the other to shipping independently in two months. While the backend's author was on leave, I built a modular structure and a migration plan; we finished it together in two weeks, and small fixes and debugging went much faster. I set up CI/CD for frontend and backend, and deployment went from a full day to five minutes, run by someone who is not an engineer. A BFF I wrote in Next.js keeps login tokens out of the browser's JavaScript.",
    mark: { phrase: "five minutes", kind: "circle" },
    techLine:
      "Next.js App Router · TanStack Query · FastAPI · ArangoDB · RabbitMQ · Docker · GHCR",
  },
  "SPIN.FASHION by Lablaco": {
    story:
      "Founding partner on the in-store desktop app, remote across time zones. The macOS build couldn't ship. GitHub Actions wasn't available, so I wrote a script that signs and notarises it, and a step-by-step guide so anyone on the team could release it. I ran the team's planning with the CTO and was the main developer on the blockchain payment checkout, payment screen to API.",
    mark: {
      phrase: "wrote a script that signs and notarises it",
      kind: "highlight",
    },
    techLine: "React · Redux-Saga · Electron",
  },
  "Find Recruiter": {
    story:
      "Frontend lead on a recruiting and ATS platform, on a two-engineer team. The React codebase was about 150,000 lines with no TypeScript when I joined; I moved it over step by step, and within a year almost all new code was TypeScript, while it kept shipping.",
    mark: { phrase: "while it kept shipping", kind: "line" },
    techLine:
      "React · TypeScript · Redux-Saga · Firebase · Server-Sent Events · Google Analytics · Sentry",
  },
  "Independent / Freelance Engineering": {
    story:
      "Frontends and UX fixes for clients in fintech and e-commerce, remote, 2020 to 2024.",
    techLine: "Next.js · TypeScript · BDK",
  },
};
