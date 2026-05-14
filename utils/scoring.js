export function calculateScore(correct, hintsUsed) {

  let score = 100;

  if (!correct) {
    score -= 50;
  }

  score -= hintsUsed * 10;

  return score;
}