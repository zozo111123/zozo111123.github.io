# Personal website (Astro + GitHub Pages)

Live site: https://zozo111123.github.io (repo `zozo111123/zozo111123.github.io`). Every push to `main` builds and deploys through `.github/workflows/deploy.yml`, usually within two minutes. Local preview: `npm run dev` (http://localhost:4321).

## Where things live
| What | File |
|------|------|
| Publications (journal, proceedings = conference papers and abstracts, preprint) | `content/publications.yaml` |
| Citation counts per paper (feed the size of the neurons in the paper network) | `content/citations.json`, refreshed with `python tools/fetch-citations.py` (OpenAlex) |
| Research metrics (Scholar totals, ScholarGPS ranks, flagship journals) | `content/metrics.json`, update all numbers together with `asOf` |
| Independent bibliometric rankings (only ones read in the source's own table) | `content/rankings.yaml` |
| Talks and lectures | `content/lectures.yaml` |
| Media coverage (articles, podcasts, YouTube, posts) | `content/media.yaml`; YouTube links get their thumbnail and appear in the video theater automatically |
| Public Facebook videos for the video theater | `content/videos.yaml` |
| Songs (audio in `public/audio/`, covers in `public/images/songs/`) | `content/songs.yaml` |
| Research lines | `content/projects.yaml` (Hebrew and English text, `order`, related publication ids) |
| Claude Code skills | `content/skills.yaml` |
| Bio, awards, page text, profile links, photos | `src/i18n.ts` |
| Photos | `public/images/` (`portrait.jpg` hero, `studio.jpg`, `avatar-3d.jpg`, `basel-2024.webp`); paths set in `profile` in `src/i18n.ts` |
| Design tokens, fonts, layout | `src/styles/global.css` (light page: cream, camel, bottle green, clay; Frank Ruhl Libre headings) |
| The picture of every paper | `src/art/scenes/<paper id>.ts`: a small 3D scene drawn with dots. Read `src/art/BRIEF.md` and `src/art/kit.ts` first; preview with `node tools/art-render.mjs <id>`; central objects already used are in `src/art/CONCEPTS.tsv` |
| Animated background (dots that form a portrait, globe, network...) | `src/scripts/latent.ts`; sections choose a form with `data-shape` |
| Paper network (3D), name in dots, custom name lettering | `src/scripts/papernet.ts` + `src/components/PaperNet.astro`, `src/scripts/namedots.ts`, `src/components/NameMark.astro` |
| Motion and the temperature dial | `src/scripts/motion.ts` |
| Page layouts | `src/components/pages/*.astro`; routes in `src/pages/` (Hebrew) and `src/pages/en/` (English) |

Motion hooks in markup: `data-reveal="<n>"` (staggered fade-up), `data-count="<number>"` (animated counter), `data-tilt="<deg>"`, `data-magnetic`, `data-scramble` (nav), `data-parallax="<factor>"`. Everything is turned off under `prefers-reduced-motion`.

The site has two languages: Hebrew at `/` and English at `/en/`. Any text added to `src/i18n.ts` or `content/projects.yaml` needs both `he` and `en`. Every dot sculpture has `s.idea.he` and `s.idea.en`.

## Rules
- Each publication, talk and media item needs a unique `id`. The schemas in `src/content.config.ts` make the build fail on a missing field or a wrong value; fix the data, do not loosen the schema.
- **Never list manuscripts under review**, here or anywhere in the repo (it is public). Add a paper when a public preprint or the paper itself is out. Accepted papers use `status: "Accepted"`.
- A new paper needs its own sculpture: add `src/art/scenes/<id>.ts` (until then its card shows a simple generated picture).
- Prefer a DOI over a URL for publications. Verify titles, authors and DOIs in Crossref or OpenAlex. Do not upload publisher PDFs unless the paper is open access; link the DOI or a preprint instead.
- The repo is public. Never commit personal ID numbers, phone numbers, unpublished data, API keys, grant amounts, promotion material, or skill files that contain personal paths, voice samples or account details.
- Papers on suicide, self-harm or crisis must follow safe-messaging rules in their pictures (see `src/art/BRIEF.md`).
- Before pushing, run `npm run build` and make sure it passes.

## Updating the site
1. Edit the relevant file.
2. `npm run build`
3. `git add -A && git commit -m "<what changed>" && git push`
