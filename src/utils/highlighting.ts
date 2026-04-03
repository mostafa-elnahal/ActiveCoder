export type HighlightData = {
  correct: string;
  wrong: string;
  remaining: string;
};

/**
 * Character-by-character comparison between user input and target text.
 * Returns the correct prefix, the wrong part (user typed incorrectly),
 * and the remaining target text.
 */
export function getHighlightData(input: string, target: string): HighlightData {
  let i = 0;
  while (i < input.length && i < target.length && input[i] === target[i]) {
    i++;
  }

  return {
    correct: target.slice(0, i),
    wrong: input.slice(i),
    remaining: target.slice(i),
  };
}

/**
 * Calculate typing accuracy as a percentage.
 */
export function getAccuracy(input: string, target: string): number {
  if (input.length === 0) return 100;
  let correct = 0;
  for (let i = 0; i < input.length; i++) {
    if (i < target.length && input[i] === target[i]) {
      correct++;
    }
  }
  return Math.round((correct / input.length) * 100);
}
