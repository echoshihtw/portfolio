```{=latex}
{\fontsize{18}{21}\selectfont\bfseries\color{ink}Chun-Yu (Echo) Shih}\\[2pt]
% Headline: the role, not a level. Swap per application:
%   General / international          -> Product Engineer   (default)
%   Posting says "frontend"          -> Frontend Engineer
%   Senior vacancy                   -> Senior Product Engineer
%   Full-stack vacancy               -> Full-Stack Engineer
%   Design-engineer vacancy          -> Design Engineer
%   Platform / infra vacancy         -> Software Engineer, Platform & Delivery
%   Freelance / contract             -> Independent Product Engineer
% Swap it for one build without editing this file:
%   RESUME_HEADLINE='Frontend Engineer' npm run build-resume
{\large Product Engineer · React · TypeScript · Next.js · Postgres · Docker}\\[3pt]
% Two lines, so the portfolio URL never wraps alone. The availability line says
% what she wants, not whether she is employed, so it never goes out of date.
{\small\color{muted}Taipei, Taiwan (UTC+8) · Remote · APAC hours, Europe mornings or async · Open to full-time or contract}\\[1pt]
{\small\color{muted}\href{mailto:echoshihtw@gmail.com}{echoshihtw@gmail.com} · \href{https://www.linkedin.com/in/echoshihtw}{linkedin.com/in/echoshihtw} · \href{https://github.com/echoshihtw}{github.com/echoshihtw} · \href{https://echoshih.com}{echoshih.com}}
\vspace{2pt}
```

# Summary

<!-- Line 1 is for keyword filters: role, years and the two stack words ads
ask for. Line 2 names the work; its figures stay in the bullets, so nothing is
said twice on the page. Line 3 is in Echo's words (2026-12-10). Check the PDF
after any change: each line must end on its own line. -->

Product engineer with four years in React and TypeScript, building software people don't have to learn.

I build the frontend, and the setup that ships it: a module template for the team, a five-minute release a non-engineer runs.

I got into software after struggling with outdated school systems as a teaching assistant.

# Experience

<!-- Order: scope, then the backend and delivery work, then the access design,
then the bug she owns. Why the role ended is an interview answer, not CV copy. Numbers come from Echo or were counted in the repo. Give counts
only: the employer may be named, its product may not. Notes for a section go
above its ## heading, because the build reads the two lines under the heading
as the role and the dates. The backend speed-up has no exact figure, so it
stays "much faster" (Echo, 2026-12-10). -->

<!-- The company line names the employer only. Legal entity names belong on
background-check forms. -->

## Lockerbie Technology

Full-Stack Engineer, Internal Platform · _Taipei, Taiwan · Dec 2024 – Jul 2026_

- **Wrote the whole Next.js / TypeScript frontend** of an internal platform for the UK construction sector, one of two engineers. Wrote the spec and kept to it; phase one shipped on the agreed date in July 2026.
- **Made the backend simple enough for a non-engineer to work in.** It was one `main.py` with nothing to reuse. With its author, split it into a modular monolith in two weeks: seven modules, shared functions and database queries, a template for new modules. After that, a colleague's small fixes and debugging went much faster.
- **A deploy went from a full day to five minutes, run by someone who is not an engineer.** Before, a non-engineer cloned the repo onto an Ubuntu server over SSH and fixed missing packages by hand. Now CI builds the image once to GHCR on merge to main. On the server, `make run` pulls it from GHCR, with one `.env` and compose file. Same for frontend and backend, staging and production.
- **Permission changes stopped being a redesign.** The rules were scattered, so every change meant rethinking the whole flow. Designed one map that links seven roles to 26 permission flags. A new role is one entry. Services check the flag, not the role. Login goes through a BFF I wrote in Next.js, so login tokens never reach the browser's JavaScript.
- After the refactor, every user's first login failed. My mistake: the staging RabbitMQ was still running in Docker, and I forgot to switch over. Added a startup check so a service stops if it's connected to the wrong one.

## SPIN.FASHION by Lablaco

Full Stack Engineer & Founding Partner · _Singapore · Remote · Aug 2024 – Oct 2024_

- Founding partner on the in-store Electron app; ran the team's planning with the CTO. GitHub Actions wasn't available, so I wrote a script that **signs and notarises the macOS build**, and the step-by-step guide the team released with. Main developer on its **blockchain payment checkout**.

## Find Recruiter

Software Engineer · _Taipei, Taiwan · Aug 2022 – May 2024_

- Led the frontend of a **hiring platform for companies and job seekers** in React and Redux-Saga, two engineers under the CTO. Led its move to TypeScript in steps: within a year almost all new code was TypeScript.
- Built the **Server-Sent Events** stream that brought AI-generated drafts into the frontend.

## Independent / Freelance Engineering

<!-- "Side projects and short contracts", so the span does not read as a
fourth full-time job overlapping the others. The months on each item carry the
detail. -->

Software Engineer · _Remote · 2020 – 2024 · side projects and short contracts_

- Built the Next.js frontend for a **Bitcoin coin-selection research tool** with a Bitcoin developer, July to August 2023.
- Bug fixing and UX on a **BigCommerce** storefront for Bdigital, June to August 2024, in vanilla JavaScript, HTML and CSS.

# Projects

<!-- generated from src/content/projects.config.ts: projects with a resume block -->

# Skills

<!-- generated from src/content/skills.config.ts -->

# Education

<!-- The bootcamp explains the move from an Italian degree to engineering.
The 2018 to 2020 restaurant years stay off the CV (decided 2026-09-18); the
About page and the interview tell that story. The degree and the languages
stay on separate lines: joined, they wrap and strand "Languages". -->

CS50's Introduction to Cybersecurity, HarvardX · in progress, 2026  
Front End Development Bootcamp, Institution for Information Industry, Taoyuan · Oct 2021 – Mar 2022  
B.A. Italian Language and Culture, Fu Jen Catholic University, Taipei · 2018  
**Languages**: Mandarin, Taiwanese (native) · English (working language, all roles) · Italian
