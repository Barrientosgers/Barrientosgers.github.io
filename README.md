# Swim. Bike. Run. Ship.

[![CI](https://github.com/Barrientosgers/Barrientosgers.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/Barrientosgers/Barrientosgers.github.io/actions/workflows/ci.yml)
[![Deploy](https://github.com/Barrientosgers/Barrientosgers.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Barrientosgers/Barrientosgers.github.io/actions/workflows/deploy.yml)

My portfolio, built as "race telemetry": a sports watch meets a code editor. The page runs like a
triathlon: Swim (shipped projects), Bike (building now), Run (experience), Recovery (who I am) and
the finish line (contact).

**Live:** https://barrientosgers.github.io/

![The top of the page: the headline "Swim. Bike. Run. Ship." beside a telemetry card with a triathlon course](docs/screenshot.png)

## Tech stack

- [Astro](https://astro.build) and TypeScript, built to static files
- Plain CSS with design tokens; JavaScript only for the time-on-site clock
- Content in JSON files, validated with Zod schemas and Vitest
- ESLint (including accessibility rules) and Prettier
- GitHub Actions for checks, Lighthouse and deployment to GitHub Pages

## Run it locally

Needs Node 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

Before pushing:

```bash
npm run lint && npm run format:check && npm test && npm run build
```

## How to add a project in 2 minutes

1. Add an entry to [`src/data/projects.json`](src/data/projects.json):

   ```json
   {
     "id": "my-project",
     "name": "My Project",
     "status": "shipped",
     "date": "2027-01",
     "description": "One sentence about what it does.",
     "hardestPart": "One sentence about the hardest problem.",
     "tech": ["TypeScript"],
     "links": { "demo": null, "github": "https://github.com/Barrientosgers/my-project" },
     "image": null,
     "phase": null,
     "totalPhases": null,
     "featured": false,
     "category": "game"
   }
   ```

2. Run `npm test`. A typo, a missing field or a bad date fails with the field's name.
3. Commit and merge to `main`. The site deploys itself.

The `status` decides where it appears:

| `status`      | Section | Notes                                                  |
| ------------- | ------- | ------------------------------------------------------ |
| `shipped`     | Swim    | Newest `date` first                                    |
| `in-progress` | Bike    | Set `phase` and `totalPhases` to fill the progress bar |
| `planned`     | Bike    | Use a placeholder such as `"[DATE]"` for unknown text  |

Text in capitals inside brackets, such as `[DATE]`, marks a fact still to be filled in. The page
hides placeholder descriptions and race details.

**Screenshot (optional):** save a 1200×750 WebP in `public/images/`, then set
`"image": { "src": "/images/my-project.webp", "alt": "What the picture shows" }`.

## Other content

| To change                      | Edit                      |
| ------------------------------ | ------------------------- |
| Races and certifications       | `src/data/races.json`     |
| Experience, education, skills  | `src/data/resume.json`    |
| Skill cards                    | `src/data/strengths.json` |
| Recovery cards and photos      | `src/data/recovery.json`  |
| Headline, intro, contact links | `src/data/site.json`      |

- **Photos:** 800×600 WebP (800×1000 for the featured card) in `public/images/`, with alt text.
  Remove location data first, and check that anyone else pictured is happy to appear.
- **Email button:** set `links.email` in `site.json`; the button appears on its own.
- **Social preview:** `public/og.png` is a fixed image. Regenerate it if the headline, name or role
  changes.

## License

The code is under the [MIT License](LICENSE). My photos, work history and other personal content are
not open-licensed: all rights reserved.
