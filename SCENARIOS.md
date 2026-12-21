History: 16/40 (40%), 51/55 (93%), 55/57 (96%), 59/59 (100%), 59/60 (98%), 61/61 (100%), 62/62 (100%), 62/64 (97%), 65/65 (100%), 65/65 (100%)

# Portfolio scenarios

Each is one situation and what a good site does. Graded against DESIGN.md.

## First visit and cover

1. A first-time visitor opens echoshih.com. Expected: the cover shows her name and the blue full stop, nothing else competing, and one way in.
2. The visitor presses Enter. Expected: the cover rises a little and fades, the headline is already in place, the caret blinks twice, then "don't" is written in under the highlighter and a blue pen line is drawn under "learn".
3. The visitor scrolls the wheel on the cover instead of pressing Enter. Expected: the cover follows the scroll like a curtain, one notch is enough to lift it, and the page lands at the top, not partway down.
4. The visitor starts a slow trackpad scroll and stops early. Expected: the cover drops back and waits.
5. The visitor reloads the home page in the same tab after entering. Expected: no cover again; it shows once per tab.
6. Someone opens a link to echoshih.com/#about. Expected: no cover; it goes straight to Who I am.
7. A visitor arrives on a blog post from a search result. Expected: no cover; the post shows at once.
8. A visitor with Reduce Motion on presses Enter or scrolls. Expected: the cover goes at once, with no curtain and no fade.
9. The visitor does nothing on the cover for a minute. Expected: it waits; nothing moves or leaves on its own.
10. A visitor in the dark theme opens the home page for the first time. Expected: the cover follows the theme, with the light blue full stop on the dark ground.
11. A visitor on a blog post presses "Replay intro card" in the footer. Expected: the home page opens with the cover.
12. A visitor holds a phone sideways (568 × 320) on the cover. Expected: the cover fits without scrolling, since a scroll means going in.
13. A screen reader user lands on the cover. Expected: it is announced as a dialog named "Portfolio introduction", with focus on Enter.
14. A visitor who prefers dark wants to switch before entering. Expected: the theme switch is on the cover.
15. A keyboard user on the cover presses Tab past Enter. Expected: focus stays on the cover; the page behind is out of reach until they enter.

## Headhunters and recruiters

16. A recruiter gives the home page 20 seconds. Expected: they learn her role, that she ships, and how to contact her, without opening anything.
17. A recruiter looks for the stack. Expected: Runway's section lists Flutter, Dart, Riverpod, Drift and SQLCipher, each name whole on its line.
18. A recruiter wants the résumé. Expected: a "Résumé, PDF" download in the hero and in Contact.
19. A recruiter wants to email about a role. Expected: the main Contact button emails with a role subject already filled in.
20. A recruiter checks whether Runway is real. Expected: "live on the App Store since October 2026" and an App Store link.
21. A recruiter wonders how she uses AI. Expected: one plain answer in Runway's notes and in Who I am, owning the decisions.
22. A recruiter on a phone taps "Résumé, PDF". Expected: the PDF downloads, named with her name.
23. A headhunter checks location, time zone and how she works. Expected: "Remote" and "UTC+8" in the hero, "Taipei, Taiwan" on the cover, and "Taiwan, UTC+8 · APAC hours, Europe mornings or async" in the footer.
24. A headhunter checks her experience. Expected: each company with her role, dates and place, and the full history in the résumé.
25. A headhunter forwards the résumé to a client. Expected: the PDF's name carries her name.
26. A headhunter wants a call before writing. Expected: a way to book a call in the footer.

## CTOs

27. A CTO wants to see how Runway was made. Expected: a "Read the case study" link in Runway's section, opening her own story at /work/runway.
28. A CTO checks that the case study is honest. Expected: it says plainly that 1.3.0 is on the App Store, with a link to it.
29. A CTO asks how privacy is enforced. Expected: the database is checked as encrypted at every open, and CI checks the privacy page against what the app sends.
30. A CTO wants the engineering decisions behind Clio. Expected: "Read the decisions" shows the decisions without leaving the page.
31. A CTO opens Clio's decisions, then Echology's. Expected: only one card is turned over at a time.
32. A CTO wants proof of real users. Expected: Clio's 603 clients, entered by hand, in use since May 2025.
33. A CTO asks how she works. Expected: concrete habits they can check, not adjectives.
34. A CTO wants to know how she handles bugs in production. Expected: How I work states concrete habits, and the blog shows real bugs and what they turned out to be.
35. A CTO checks that her claims on the home page are backed further down. Expected: the hero makes no claim the page doesn't show, and its slogan, Verify, Distill, Simplify, matches How I work in Who I am.
36. A CTO judges her level. Expected: the work shows it (shipped alone, 603 clients, results in numbers), with no seniority word to dispute; the résumé holds the timeline.

## Remote-first companies

37. A remote-first company checks hours of overlap. Expected: the footer gives her time zone and "APAC hours, Europe mornings or async".
38. A remote-first company checks how she writes. Expected: the blog's working notes show how she writes up what broke and why.
39. A remote-first company checks how she works with a distributed team. Expected: How I work says she shares work early.

## Developer-tools teams (like Vercel)

40. A developer-tools team checks frontend depth. Expected: the hero says frontend first, and the work and projects show Next.js and React in production.
41. A developer-tools team checks whether she cares how code is structured for other developers. Expected: the hero says the structure keeps a team consistent, and Where I've worked shows it in practice.
42. A developer-tools team wants to read her code. Expected: the footer links her GitHub and the site's own source.

## Phone and sideways

43. A visitor opens the home page on a 320 px phone. Expected: nothing clipped or overlapping, and no fact split across lines.
44. A visitor holds a phone sideways (568 × 320). Expected: everything reachable; scrolling is fine, nothing clipped.
45. On a phone, a visitor reaches Runway's section. Expected: the name, then the demo, then the notes.
46. On a phone, a visitor taps "Read more" on Clio. Expected: a sheet rises with the rest of the story; the first paragraph was already on screen.
47. On a phone, a visitor reads the Runway case study. Expected: one column, the model and the check-up diff readable with no sideways scroll.
48. On a phone, the gallery's lead painting. Expected: whole, at its own proportions, never cropped and never taller than the screen.

## Dark theme

49. A visitor switches to the dark theme. Expected: the same warm studio at night, the blue pen and the highlighter still the only colours of her own, every text pair at 4.5:1.
50. In the dark theme, a visitor reaches More projects. Expected: Clio's demo and the screenshots don't glare.
51. In the dark theme, a visitor opens the gallery. Expected: the paintings stay on a light wall; the header and footer turn dark.
52. In the dark theme, a visitor tabs to the App Store button in Runway's band. Expected: a visible focus ring.
53. In the dark theme, a visitor opens a painting full screen. Expected: the viewer keeps the light wall, like the gallery.
54. A visitor opens the site for the first time, whatever their device is set to. Expected: it starts in the dark theme, and only a flip of the switch is remembered.

## Keyboard and screen reader

55. A keyboard user arrives on the cover. Expected: focus starts on Enter, and Enter, Space or the down arrow goes in.
56. A keyboard user tabs through the home page. Expected: every control reachable with a visible focus ring, in reading order.
57. A screen reader user reaches the case study's check-up diff. Expected: each line read as its name, what it was and what it is now.
58. A screen reader user opens a sheet. Expected: it's announced as a dialog with its title, and closing returns focus to the button that opened it.
59. A keyboard user turns a project card over on a wide screen. Expected: focus moves to the card's back, and "Turn it back" returns focus to the button.
60. A keyboard user tabs to Runway's "Pause the demo" button on a wide screen, where it sits on the demo's cream picture. Expected: its focus ring stands out from the picture.
61. A keyboard user turns a project card over. Expected: a visible ring shows where focus landed, on the card's back.
62. In the dark theme, a keyboard user turns Clio's card over. Expected: the ring is drawn inside the card's back, Clio's ink on Clio's paper, clearly visible.
63. A keyboard user opens a painting full screen and presses Tab. Expected: focus stays inside the viewer until it is closed.

## Gallery

64. A visitor opens the gallery. Expected: a painting is the first thing seen, beside "Made by hand."
65. A visitor opens a painting from the wall. Expected: it shows full screen, with the others beside it and a counter; Escape returns to the same spot.
66. A visitor finishes the gallery. Expected: one way back to the software side.

## Contact

67. A visitor wants to talk about a project, not a role. Expected: a quiet link emails with a project subject.
68. A visitor reaches the end of the home page. Expected: one centred close, words only, with the email and the résumé.
69. A company wants to hire her as a contractor, not an employee. Expected: Contact offers a quiet link to email about a contract, with its own subject.
70. A founder wants to know what working with her looks like before writing. Expected: Contact says how a project starts: a one-week paid scoping with a plan, a first working piece and a fixed quote.
