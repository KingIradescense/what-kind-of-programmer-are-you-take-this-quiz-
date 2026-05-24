import { initQuiz } from './src/ui/quiz.js';
import { showResult } from './src/ui/result.js';

const content = document.getElementById('quiz-content');

function start() {
  initQuiz(content, (transforms) => {
    showResult(content, transforms, start);
  });
}

start();
