import { calculateScore } from '../engine/scorer.js';
import { findClosestArchetype } from '../engine/matcher.js';

export function showResult(container, transforms, onRestart) {
  const score = calculateScore(transforms);
  const archetype = findClosestArchetype(score);

  container.innerHTML = `
    <div class="result-card">
      <h2 class="archetype-name">${archetype.name}</h2>
      <p class="archetype-description">${archetype.description}</p>
      <div class="archetype-details">
        <div class="detail-section">
          <h3>Strengths</h3>
          <ul>
            ${archetype.strengths.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
        <div class="detail-section">
          <h3>Weaknesses</h3>
          <ul>
            ${archetype.weaknesses.map(w => `<li>${w}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="archetype-meta">
        <p><strong>Signature Commit:</strong> <code>"${archetype.signatureCommit}"</code></p>
        <p><strong>Recommended Stack:</strong> ${archetype.stack}</p>
      </div>
      <button class="xp-btn" id="restart-btn">Take Quiz Again</button>
    </div>
  `;

  container.querySelector('#restart-btn').addEventListener('click', onRestart);
}
