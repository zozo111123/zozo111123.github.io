# Dot sculptures: one coded artwork per paper

Every paper on Prof. Zohar Elyoseph's site gets its own picture, written in code: a small 3D scene drawn
with up to a few hundred thousand dots, like an engraving that moves. The owner's bar is very high:
"crazy, sophisticated, invested; real thinking in every one; never generic". A scene is good when a visitor
looks at it for three seconds and gets the paper's idea, and then keeps looking because it is beautiful.

## How to work
1. Read `src/art/kit.ts` (the header explains the stage, materials and poses; then the list of shapes)
   and the two finished scenes `src/art/scenes/j16.ts` and `src/art/scenes/j9.ts`.
2. For each paper in your list (id, title, abstract, sometimes `approved_concept`):
   - Think first. What is the hidden tension, irony or surprise of this paper? Find ONE visual metaphor
     for it, built from one to three concrete everyday objects plus simple geometry. If the paper has an
     `approved_concept`, build that concept (the owner already approved it as a print).
   - Write `src/art/scenes/<id>.ts`: 40 to 120 lines, a header comment with the paper's title, year and the
     idea, then `export default function (s: Scene) { ... }`. Import only from `'../kit.ts'` (keep the `.ts`).
     Pure maths: no DOM, no `Math.random` (use `s.rand()`), no other imports.
   - Render it: `node tools/art-render.mjs <id>` (from the project root), then LOOK at `tools/out/<id>.png`
     with the Read tool (pose A left, pose B right). Fix and re-render, up to three rounds.
   - When it is good, append ONE line to `src/art/CONCEPTS.tsv` with
     `printf '%s\t%s\t%s\t%s\t%s\n' "<id>" "<central objects>" "<ground>" "<what moves>" "<idea>" >> src/art/CONCEPTS.tsv`
3. Touch nothing else in the project. If the kit lacks a shape, compose it: `mesh`, `extrude`, `revolve`
   and `tube` cover almost anything.

## What makes a scene good
- Composition for a 16:10 frame. The main object is BIG (at least 40% of the frame height), often cropped
  by an edge; generous empty space; clear silhouette; real depth (use z, turn things with yaw and pitch).
  The renderer prints how many dots fall outside the frame: keep it under about 10% unless a crop is intended.
- Pose B must DO something that carries the idea (float away, tilt, open, approach, sink, split, grow).
  Most dots should move a little or not at all; one or two things move clearly. Never leave B equal to A.
- Exactly one small `glow` accent (the clay-coloured, pulsing part). It marks the point of the picture.
- Ground: mostly `'paper'`; use `'green'` (dots turn light) or `'camel'` for about one scene in four.
- Thin things need dots: tubes thinner than 0.01 need `density` 8 to 15, or they vanish.
- Tones: 0.05 to 0.3 for dark ink, 0.4 to 0.6 mid, 0.7 to 0.85 for pale paper-like things. Use `rough: 0.01`
  on sheets for a torn-paper edge. `shade` near 1 gives strong engraved shading.
- VARIETY across the whole series. Read `src/art/CONCEPTS.tsv` before each scene (other authors append to
  it while you work). Never reuse a central object. Papers on similar topics need clearly different ideas.

## Never
- No letters, numbers, words, logos or anything that reads as text.
- No clichés: hearts, brains, lightbulbs, robots or androids, chat bubbles, phones, laptops, screens,
  keyboards, puzzle pieces, handshakes, stethoscopes, gears, emoji faces, a head facing a machine.
- No real person's likeness. Human figures only as simple faceless forms, and rarely.
- Papers about suicide, self-harm, crisis or trauma follow safe-messaging rules: no heights, edges, cliffs,
  drops, bridges, ropes or cords, water or drowning, pills or bottles, blades, weapons, falling or collapsing
  figures, graves, dark voids, a lone figure in despair, or anything that hints at a method or a place.
  Prefer: help-seeking, connection, being seen, attention, repair, shelter, warmth, doors and thresholds,
  a light kept on, listening, careful measurement, something fragile being protected.

## The idea text (`s.idea.he`, `s.idea.en`)
Two short, plain sentences in each language. First: what the paper is about, faithful to the abstract and
cautious (no numbers, no claims the abstract does not make; if there is no abstract, describe the question
from the title only). Second: what the picture shows ("באיור: ..." / "The picture: ..."). Hebrew: natural,
gender-neutral where possible, no em dashes.

## Final report
For every paper: one line with the concept, the ground, and what moves. List any paper you skipped and why.
