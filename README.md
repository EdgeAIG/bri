# ALVAR — Learning First

**One teacher. One mind.** The Alvar method (probe → plan → teach one reasoning
step → lock-in quiz) rebuilt as a Learning First interface for self-paced
learning of *anything* — any path, any skill, physical or conceptual.

This repository is the transformation of
[vasanthsreeram/Alvarmethod](https://github.com/vasanthsreeram/Alvarmethod):
the original agent skills are still here (`skills/`), extended with a web-mode
protocol, and wrapped in a full learning interface at the level of Khan
Academy, MIT OpenCourseWare, and edX.

## Run it

```bash
node server.js          # zero dependencies, Node ≥ 18
# → http://localhost:4173  (the interface)
# → http://localhost:4173/progress  (live build log)
```

Everything is vendored (fonts, KaTeX) — fully self-contained, works offline.

## What you get

- **The full Alvar loop, as an interface**: probe (strand-by-strand, honest
  “I don't know”), plan (a DAG for *your* mind, shown before teaching), teach
  (one reasoning step at a time), lock-in quiz after every step, and
  prerequisite insertion when a step fails.
- **Choose your teacher**: install **Pi** or **OpenCode** (or both), then pick
  which one drives the loop. The chosen agent runs the probe, the plan, the
  teaching, the scoring, and the advance/reteach/prereq decisions — the
  interface renders its turns. Test the connection in Setup; if the agent
  isn't installed, an honestly-labeled *offline demo teacher* speaks the same
  protocol, and the real agent takes over the moment it's installed.
- **Learn anything**: research any topic from real sources (Wikipedia when
  reachable, a curated offline knowledge base otherwise) → a sourced learning
  path with verified anchor facts → the same loop. A model research page
  ranks 12 models with honest teaching heuristics and budget tiers.
- **Mastery that persists**: spaced review (SM-2-lite), streaks, a 16-week
  heatmap, a session journal, and `.alvar` markdown export — the same
  artifacts the original method writes.
- **Hand-taught paths**: Differential Forms (Eero Alvar's own demo topic),
  Linear Equations & Systems, The Derivative, Python from Zero, Special
  Relativity, Freestyle Swimming, and Reading Rhythm — each with probe banks,
  teaching visuals, worked examples, generated practice, and lock-in quizzes.
  Every practice generator is verified by substitution (1200 automated
  semantic checks).

## The method, preserved

`skills/` contains the original five skills (teach, probe, learn-profile,
learn-visual, learn-verify) plus `install.sh` and `bin/alvarmethod.js` —
unchanged in spirit. `skills/teach/references/quiz-ui.md` and
`skills/teach/SKILL.md` gained a **Web mode**: when running inside the ALVAR
interface, the agent emits `@@ALVAR{...}` JSON blocks (probe / plan / teach /
quiz / score) instead of terminal quiz tools; the interface renders them and
returns the learner's answers.

```bash
./install.sh --pi --opencode   # install the skills into the agents
```

## How it was built

Built in waves, each inspected by an independent critic pass that walked the
*running* interface in a fresh browser profile and compared it blind against
Khan Academy, MIT OCW, edX, and Wave. The critic's reports live in
`.critic/critic-report.md`; the final verdict after five passes:

> **WOW** — average 8.8/10, lowest 8/10, 8 dimensions at 9+. The critic is
> genuinely wowed. This teaches and feels at the level of the references.

ALVAR beats the references outright on agent connection, onboarding, and plan
quality, and ties on orientation, probe, teaching, lock-in, persistence,
research, and polish.

## License

MIT. The Alvar method and the video are Eero Alvar's —
[youtu.be/kzcI5F4tGiU](https://youtu.be/kzcI5F4tGiU).
