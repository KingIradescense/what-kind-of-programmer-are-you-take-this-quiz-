# What Kind of Programmer Are You?

A 10-question personality quiz that tells you exactly what kind of programmer you are. The results are sarcastic. They are also probably accurate.

**[Try it →](https://kingiradescense.github.io/what-kind-of-programmer-are-you-take-this-quiz-/)**

---

## About

Built as a portfolio project for CodeAcademy's *Mixed Messages* assignment. The goal was to go beyond a random string generator and demonstrate real JavaScript — object modeling, weighted scoring logic, and a clean module architecture.

The quiz plots your answers on a 2D axis (Chaos ↔ Order, Builder ↔ Fixer) and uses euclidean distance to match you to the closest of eight programmer archetypes.

---

## The Archetypes

| Archetype | Coordinates |
| --- | --- |
| The Cowboy | (-9, 8) |
| The Architect | (9, 5) |
| The Refactorer | (7, -8) |
| The Debugger | (1, -9) |
| The One-Liner | (-7, 4) |
| The Googler | (-3, -2) |
| The Copy-Paster | (-6, 6) |
| The Documentation Goblin | (8, -6) |

---

## How It Works

Each of the 10 questions has 4 answers. Selecting an answer applies an `(x, y)` transform to a running coordinate. After all 10 questions, the final coordinate is compared to each archetype's fixed position using euclidean distance, and the closest one wins.

The X axis runs from **Chaos** (negative) to **Order** (positive).  
The Y axis runs from **Fixer** (negative) to **Builder** (positive).

Coordinates can land outside the archetype grid — the nearest-match logic handles overflow gracefully.

---

## Architecture

```text
├── index.html           # XP window chrome shell
├── style.css            # Windows XP Luna theme
├── main.js              # Entry point — wires quiz and result
└── src/
    ├── data/
    │   ├── archetypes.js    # Archetype objects (name, coords, copy)
    │   └── questions.js     # Questions, answers, and scoring transforms
    ├── engine/
    │   ├── scorer.js        # Accumulates answer transforms into a final score
    │   └── matcher.js       # Euclidean distance → closest archetype
    └── ui/
        ├── quiz.js          # Renders questions, handles progression
        └── result.js        # Renders the result card
```

`data/` is pure content — adding a new archetype or question touches exactly one file.  
`engine/` is pure logic — no DOM, no HTML, fully isolated.  
`ui/` handles rendering only — reads from data, calls engine, owns nothing itself.

---

## Running Locally

ES modules require a server — the quiz won't load over a `file://` URL. Any of these work:

```bash
# Node
npx serve .

# Python
python -m http.server

# VS Code
# Install the "Live Server" extension, then right-click index.html → Open with Live Server
```

Then open `http://localhost:3000` (or whatever port your server uses).
