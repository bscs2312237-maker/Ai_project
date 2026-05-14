export function adjustDifficulty(score, hintsUsed) {

  if (score >= 80 && hintsUsed === 0) {
    return "hard";
  }

  if (score < 50) {
    return "easy";
  }

  return "medium";
}