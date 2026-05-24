export function calculateScore(transforms) {
  return transforms.reduce(
    (acc, t) => ({ x: acc.x + t.x, y: acc.y + t.y }),
    { x: 0, y: 0 }
  );
}
