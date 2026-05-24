import { archetypes } from '../data/archetypes.js';

function euclidean(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function findClosestArchetype(score) {
  return archetypes.reduce((closest, candidate) =>
    euclidean(candidate.coords, score) < euclidean(closest.coords, score)
      ? candidate
      : closest
  );
}
