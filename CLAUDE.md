# Personal website (Astro + GitHub Pages)

Live site: https://zozo111123.github.io (repo `zozo111123/zozo111123.github.io`). Every push to `main` builds and deploys through `.github/workflows/deploy.yml`, usually within two minutes.

## Where things live
| What | File |
|------|------|
| Publications | `content/publications.yaml` |
| Talks and lectures | `content/lectures.yaml` |
| Media coverage (articles, podcasts, video, posts) | `content/media.yaml`; optional images in `public/images/media/` (YouTube links get their thumbnail automatically) |
| Research lines | `content/projects.yaml` (Hebrew and English text, `order`, related publication ids) |
| Claude Code skills | `content/skills.yaml` |
| Bio, awards, page text, profile links, photos, `showSubmitted` | `src/i18n.ts` |
| Photos | `public/images/portrait.jpg` (hero), `studio.jpg` and `avatar-3d.jpg` (about collage); paths set in `profile` in `src/i18n.ts` |
| Downloadable files (slides, PDFs) | `public/files/`, linked as `/files/<name>` |
| Design tokens, fonts, layout | `src/styles/global.css` (palette: cream, camel, bottle green, clay) |
| Motion | `src/scripts/motion.ts` (reveals, counters, cursor, tilt, magnetic, scramble, progress, menu) and `src/scripts/field.ts` (hero flow-field canvas) |
| Page layouts | `src/components/pages/*.astro`; routes in `src/pages/` (Hebrew) and `src/pages/en/` (English) |

Motion hooks in markup: `data-reveal="<n>"` (staggered fade-up), `data-count="<number>"` (animated counter), `data-tilt="<deg>"`, `data-magnetic`, `data-scramble` (nav), `data-parallax="<factor>"`. Everything is turned off under `prefers-reduced-motion`.

The site has two languages: Hebrew at `/` and English at `/en/`. Any text added to `src/i18n.ts` or `content/projects.yaml` needs both `he` and `en`.

## Rules
- Each publication and talk needs a unique `id`. The schemas in `src/content.config.ts` make the build fail on a missing field or a wrong value; fix the data, do not loosen the schema.
- Prefer a DOI over a URL for publications. Do not upload publisher PDFs unless the paper is open access; link the DOI or a preprint instead.
- The repo is public. Never commit personal ID numbers, phone numbers, unpublished data, API keys, or skill files that contain personal paths, voice samples or account details.
- Before pushing, run `npm run build` and make sure it passes.

## Updating the site
1. Edit the relevant file.
2. `npm run build`
3. `git add -A && git commit -m "<what changed>" && git push`
