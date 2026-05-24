export const questions = [
  {
    text: "You're starting a new project. What's your first move?",
    answers: [
      { text: "Open your editor and start typing. Ship something.", transform: { x: -6, y: 4 } },
      { text: "Spend an hour planning the folder structure.", transform: { x: 5, y: 3 } },
      { text: "Search for a library that already does most of it.", transform: { x: -4, y: 4 } },
      { text: "Read the docs cover to cover before touching anything.", transform: { x: 3, y: -5 } },
    ],
  },
  {
    text: "You have a bug you can't figure out. What do you do?",
    answers: [
      { text: "Google the exact error message and take the first Stack Overflow answer.", transform: { x: -2, y: -4 } },
      { text: "Add console.logs everywhere until something confesses.", transform: { x: -4, y: -4 } },
      { text: "Read every line methodically until you find it.", transform: { x: 5, y: -3 } },
      { text: "Rewrite the whole function from scratch.", transform: { x: -1, y: -5 } },
    ],
  },
  {
    text: "How do you feel about writing comments?",
    answers: [
      { text: "My code is self-documenting. If you can't read it, that's on you.", transform: { x: -4, y: 2 } },
      { text: "I write a comment when something is genuinely confusing.", transform: { x: 3, y: 3 } },
      { text: "Every function gets a full explanation of what, why, and how.", transform: { x: 6, y: -5 } },
      { text: "Comments? I'll add those later.", transform: { x: -6, y: 4 } },
    ],
  },
  {
    text: "A teammate's code is working but it's messy. You...",
    answers: [
      { text: "Leave it. It works. Not your problem.", transform: { x: -6, y: 2 } },
      { text: "Refactor it immediately because you physically cannot move on.", transform: { x: 4, y: -7 } },
      { text: "Leave a polite comment suggesting improvements.", transform: { x: 5, y: 2 } },
      { text: "Rewrite it and say you 'made a small fix'.", transform: { x: -2, y: -4 } },
    ],
  },
  {
    text: "What does your commit history look like?",
    answers: [
      { text: "One commit: \"final\".", transform: { x: -8, y: 4 } },
      { text: "Granular, descriptive commits at every logical step.", transform: { x: 6, y: 3 } },
      { text: "A few big commits with vague messages like \"updates\".", transform: { x: -4, y: 2 } },
      { text: "Mostly commits that say \"fix\", \"fix again\", \"ok fixed for real\".", transform: { x: -2, y: -6 } },
    ],
  },
  {
    text: "How do you feel about using third-party packages?",
    answers: [
      { text: "If there's a package for it, why wouldn't I use it?", transform: { x: -6, y: 6 } },
      { text: "I use them carefully after reading what they actually do.", transform: { x: 4, y: 2 } },
      { text: "I prefer writing it myself so I know exactly what's happening.", transform: { x: 4, y: 4 } },
      { text: "I'll use one if I'm really stuck, but I try to avoid it.", transform: { x: 2, y: 0 } },
    ],
  },
  {
    text: "Someone asks you to explain your code. You...",
    answers: [
      { text: "Walk them through it live, explaining every line.", transform: { x: 5, y: 3 } },
      { text: "Point them to the README you definitely already wrote.", transform: { x: 7, y: -5 } },
      { text: "Say 'it just works' and hope they don't push further.", transform: { x: -8, y: 2 } },
      { text: "Realize mid-explanation you don't fully understand it either.", transform: { x: -4, y: -2 } },
    ],
  },
  {
    text: "Your code works but it's slow. What do you do?",
    answers: [
      { text: "It works. Shipped. Next feature.", transform: { x: -8, y: 4 } },
      { text: "Dig in and optimize until it's measurably faster.", transform: { x: 4, y: -4 } },
      { text: "Google 'how to make JavaScript faster' and try three things.", transform: { x: -2, y: -2 } },
      { text: "Rewrite it more elegantly in a way that's probably also faster.", transform: { x: 4, y: 3 } },
    ],
  },
  {
    text: "How do you feel about code review?",
    answers: [
      { text: "Love giving them. Detailed, thorough, maybe a little feared.", transform: { x: 5, y: 3 } },
      { text: "Fine with it as long as people aren't precious about their code.", transform: { x: 2, y: -2 } },
      { text: "Hate receiving them. My code is fine.", transform: { x: -6, y: 2 } },
      { text: "I'll review yours if you don't look too closely at mine.", transform: { x: -4, y: 0 } },
    ],
  },
  {
    text: "What's your relationship with deadlines?",
    answers: [
      { text: "I hit them by shipping something that technically fulfills the brief.", transform: { x: -5, y: 5 } },
      { text: "I hit them because I planned well enough that it wasn't close.", transform: { x: 6, y: 3 } },
      { text: "I miss them because I got stuck making something perfect.", transform: { x: 4, y: -6 } },
      { text: "I hit them by finding the fastest existing solution and adapting it.", transform: { x: -4, y: 4 } },
    ],
  },
];
