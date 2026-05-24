import { questions } from '../data/questions.js';

export function initQuiz(container, onComplete) {
  let currentIndex = 0;
  const collected = [];

  function renderIntro() {
    container.innerHTML = `
      <div class="intro">
        <p class="intro-text">
          Answer 10 questions about how you write code.<br>
          Receive a diagnosis you probably won't like.
        </p>
        <button class="xp-btn" id="start-btn">Begin Assessment</button>
      </div>
    `;
    container.querySelector('#start-btn').addEventListener('click', renderQuestion);
  }

  function renderQuestion() {
    const q = questions[currentIndex];
    const progress = Math.round((currentIndex / questions.length) * 100);

    container.innerHTML = `
      <div class="question-block">
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width: ${progress}%"></div>
        </div>
        <p class="question-counter">Question ${currentIndex + 1} of ${questions.length}</p>
        <p class="question-text">${q.text}</p>
        <div class="answers">
          ${q.answers.map((a, i) => `
            <button class="answer-btn" data-index="${i}">${a.text}</button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.answer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const answer = q.answers[parseInt(btn.dataset.index)];
        collected.push(answer.transform);
        currentIndex++;
        if (currentIndex < questions.length) {
          renderQuestion();
        } else {
          onComplete(collected);
        }
      });
    });
  }

  renderIntro();
}
