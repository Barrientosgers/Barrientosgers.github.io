# CLAUDE.md: project brief and rules

These rules apply in every session on this repo. This file is public.

## Project

My personal portfolio website: a one-page portfolio that tells my whole story: engineer, builder,
endurance athlete, climber, and worship leader. Theme: "race telemetry", a sports watch meets a code
editor. Headline: "Swim. Bike. Run. Ship." The page itself is structured like a triathlon: Swim
(shipped projects), Bike (building now), Run (résumé), Recovery (who I am), Finish line (contact).

It is a public GitHub repo and a live site on GitHub Pages. The site itself is a portfolio piece, so
code quality, accessibility, performance, and a clean commit history matter. It should be fun to
explore, not boring.

## The most important rules

- EVERYTHING MUST BE FREE: GitHub Pages hosting, GitHub Actions, free fonts. No paid services. If
  something would cost money, stop, tell me, and suggest a free alternative.
- Adding or updating a project must be EASY: projects, races, and résumé entries live in simple data
  files, not hard-coded in the page. Adding a project = adding a few lines to one file.
- Use only facts I give you. Where a fact is missing, use a clear placeholder like [DATES] and list
  all placeholders for me at the end of each phase. Never invent numbers, dates, or achievements.

## How we work (always)

- Work step by step, one phase at a time. At the end of each phase, stop, summarize what changed, and
  wait for my approval before moving on.
- ALWAYS ask me before any major change. Explain what you plan to do and why, then wait for my "yes".
  Major changes include: installing or removing packages, creating or deleting more than one file,
  changing the folder structure or architecture, editing config files, creating or changing anything
  on GitHub, and any git commit or push.
- I'm here to learn. Briefly explain new concepts and design decisions as we go, and point out
  anything worth mentioning in job interviews.
- Keep changes small and focused. Suggest a clear commit message after each meaningful step, and only
  commit or push after I approve.
- If something is unclear, ask me instead of guessing.

## Design: race telemetry (dark)

- Colors: background `#0B0F14`, cards `#131A22`, borders `#243040`, text `#E8EDF2`, secondary text
  `#B8C3CE`, muted labels `#9AA7B4`.
- Race colors used everywhere as a system: SWIM cyan `#22D3EE`, BIKE lime `#A3E635`, RUN orange
  `#FB923C`. Buttons on these colors use dark text (`#0B0F14`).
- Background: a faint 48px grid (like graph paper on a sports watch).
- Fonts (Google Fonts, free): Barlow Condensed 800 for big uppercase headlines, Inter for body,
  JetBrains Mono for labels, nav, and terminal text.
- Cards: rounded, 1px borders, lift slightly and highlight cyan on hover.
- Motion: course lines draw themselves, a dot races along the course, "live" dots pulse. All animation
  turns off for visitors with `prefers-reduced-motion`.
- No gradient washes, no emoji, no stock filler text.
- Fully responsive (great on phones), accessible (real links and buttons, alt text, keyboard friendly,
  contrast at least 4.5:1), and fast.

## Page sections (in order)

1. **Nav:** "~/gerson_" logo with a blinking cursor; links "01.swim" (cyan), "02.bike" (lime),
   "03.run" (orange), and a "finish line" button. Wraps nicely on phones.
2. **Hero:** label "● LIVE · INDEPENDENT AI & SOFTWARE ENGINEER · SEATTLE", headline "Swim. Bike.
   Run. Ship." (with "Ship." in cyan), intro: "I build AI agents, security tools and games, then train
   for 140.6 miles of Ironman. Same engine either way: steady pace, long distance, always finish."
   Buttons: "Start the race" and "View résumé".
   Telemetry card: "RACE TELEMETRY · Road to Ironman", a live "TIME ON SITE" clock (mm:ss, counts up
   while the visitor is on the page), an animated SVG course with three colored segments (swim, bike,
   run) and an athlete dot moving along it, segment labels (3.8 km swim · 180 km bike · 42.2 km run),
   and a mini terminal:
   `$ whoami → engineer · triathlete · climber · worship leader`
   `$ status --now → open_to_work=true · training=ironman`
3. **Race strip:** Olympic triathlons (finished), Spartan Beast (finished), Full Ironman (in training,
   pulsing dot, no date yet), Belayer (certified).
4. **LEG 01 · SWIM**, "Shipped and out of the water": project cards with screenshot or demo GIF,
   "SPLIT · <date>", name, description, "Hardest part", tech tags in monospace, Live demo and GitHub
   links.
   - Bug Hunt (Dec 2026): daily debugging game for junior developers. Hardest part: a CI mutation check
     that proves every fix passes and every bug fails before it ships.
   - PhishCheck (Nov 2026): browser-only phishing email analyzer with explainable scores in English and
     Spanish. Hardest part: catching lookalike domains like paypa1.com without flagging real email.
5. **LEG 02 · BIKE**, "On the bike: building now": wide cards with a status label and a course-style
   progress bar ("km 0 → T2", driven by phase / totalPhases from data): Isla Nube (in progress, AI
   agents), Robot arm simulator (planned), PhishCheck for Chrome (planned).
6. **LEG 03 · RUN**, "The miles behind me": timeline with an orange line (Independent AI & Software
   Engineer; Google · Widevine; Amazon Fresh) with [DATES] and [role and one result] placeholders;
   Education (Master's in Software Engineering & AI · WGU, B.S. Biology · Northwest University,
   Software engineering training · Year Up). A "gear.json" card with languages, AI, security, spoken
   languages (Spanish, English, some Japanese), and a "Download résumé (PDF)" button.
7. **RECOVERY · THE WHOLE ME:** cards with photos for Climbing (certified belayer), Worship (acoustic
   guitar, tenor, leading worship), and Who I am ("Gay and Christian, bilingual, and proud of all of
   it. I build for people who usually get left out.").
8. **FINISH LINE:** "Your time on site: mm:ss", headline "You made it to the finish. Let's build
   something together.", roles I'm open to (AI Engineer, Software Engineer, Forward Deployed; Seattle
   or remote), buttons for Email, LinkedIn, GitHub.
9. **Footer** in monospace: "© 2026 gerson · seattle/eastside" and "built in spanish + english ·
   fueled by zone 2".

## Screenshots for Bug Hunt and PhishCheck

- Both are already built and may have screenshots or demo GIFs (in their repos' README images, a
  `docs/` or `screenshots/` folder, or on my computer).
- Before making placeholders for them, look for existing screenshots: ask me where the repos or
  folders are (or check the GitHub repos `bug-hunt` and `phishcheck`), and list any images found.
- Show me what you found and ask which ones to use before copying anything into this repo. Optimize
  copied images for the web (compressed, sensible size) and add good alt text.
- If you can't find any, tell me and use a clear placeholder. Never fake a screenshot.

## Data files (the key to easy updates)

- `src/data/projects.json`: each project has id, name, status (shipped | in-progress | planned), date,
  description, hardestPart, tech[], links {demo, github}, image, phase, totalPhases, featured,
  category.
- `src/data/races.json`: each race or certification has name, status (finished | training |
  certified), details, and an optional date (leave it out if unknown; don't show an empty date).
- `src/data/resume.json`: experience, education, skills, openTo.
- `src/data/site.json`: name, tagline, location, intro, terminal lines, contact links.
- Validate all data with TypeScript types plus a schema check in tests, so a typo can't break the site.
- README section: "How to add a project in 2 minutes".

## Images

- Photos go in `public/images/`. Until real photos are added, show tasteful labeled placeholders.
- Every image needs alt text, is compressed, and lazy-loads below the fold.
- Never use photos of other people without asking me.

## Tech stack

- Astro with TypeScript (static, very fast, free on GitHub Pages). If plain Vite + React looks clearly
  better, explain why and ask first.
- Plain CSS with design tokens (CSS variables) for colors, fonts, spacing, and the three race colors.
- A tiny bit of JavaScript only where needed (the time-on-site clock); everything else works without
  JavaScript.
- Vitest for data validation tests.
- ESLint + Prettier.
- GitHub Actions: build, lint, test, and deploy to GitHub Pages on every push to main.
- Lighthouse check in CI (aim for 95+ in performance and accessibility).
- SEO basics: title, meta description, Open Graph image so links look good on LinkedIn.

## GitHub and portfolio

- Public repo `Barrientosgers/Barrientosgers.github.io` (site at the root URL).
- Description, topics (portfolio, astro, typescript, ai-engineer, software-engineer), and an MIT
  license for the code (photos and résumé are not open-licensed; the README says so).
- Commit at the end of each phase with clear messages.
- README: what the site is, live link, screenshot, tech stack, how to run it locally, how to add a
  project, and a CI badge.

## Phases

0. Setup: GitHub repo, Astro + TypeScript, ESLint, Prettier, Vitest, folder structure, .gitignore,
   license, CLAUDE.md. First commit and push.
1. Design tokens (colors, race colors, fonts, grid background), base layout, nav, and footer.
2. Data files and types with tests, filled with real projects, races, and résumé info (placeholders
   where facts are missing).
3. Hero: headline, telemetry card with animated course, time-on-site clock, terminal; then the race
   strip.
4. Swim and Bike sections, driven by data; find and add existing Bug Hunt and PhishCheck screenshots
   (ask first).
5. Run section (timeline + gear.json).
6. Recovery and Finish line sections.
7. Responsive, accessibility, reduced-motion, and performance pass (phones, keyboard, contrast,
   Lighthouse).
8. SEO, Open Graph image, GitHub Actions deploy to GitHub Pages.
9. README with screenshot and the "How to add a project" guide, plus a final list of every placeholder
   still to fill in.

**Definition of done for each phase:** build passes, lint and tests pass, it still costs $0, and I have
reviewed and approved the changes.

## Decisions so far

- Phase 0 goes straight to `main`; every later phase uses a branch and a pull request.
- A build, lint and test workflow exists from Phase 0. Deployment and Lighthouse arrive in Phase 8.
- TypeScript is pinned to 6.0.x (the lint and check tools don't support 7 yet).
- Accessibility linting uses `eslint-plugin-jsx-a11y-x`, because `eslint-plugin-jsx-a11y` doesn't
  support ESLint 10.
- Commits use the GitHub noreply email.
- No downloadable résumé for now: the Run section carries the content, and résumés are tailored per
  application. This replaces the "Download résumé (PDF)" button in the page sections above. To bring
  it back, add the file under `public/` and set `pdf` in `resume.json`.
- A "Proof of training" section sits between the race strip and Swim: skill cards that each link to
  evidence, driven by `src/data/strengths.json`. No skill bars or percentages.
- Recovery cards without a photo show text only, with no placeholder. This replaces the labeled
  photo placeholders in the brief for that section.
- The page hides bracketed placeholders (race details, planned project descriptions). They stay in
  the data files until real facts are supplied.
- `public/og.png` is a fixed image. Regenerate it if the headline, name or role changes.
- The "Who I am" wording lives in `recovery.json` and replaces the quote in the page sections above.
