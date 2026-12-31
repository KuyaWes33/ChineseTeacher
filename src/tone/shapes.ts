/** 1 to 4 are the four tones; 5 is the light, neutral tone. */
export type Tone = 1 | 2 | 3 | 4 | 5;

/**
 * Pitch heights on the five-level scale teachers draw on the board,
 * 0 (lowest line) to 4 (highest line), evenly spaced through the syllable.
 */
export const SHAPES: Record<Tone, number[]> = {
  1: [4, 4, 4, 4, 4],
  2: [1.9, 2, 2.5, 3.2, 4],
  3: [1.2, 0.5, 0, 0.8, 2.4],
  4: [4, 3.6, 2.6, 1.3, 0],
  5: [1.7, 1.5, 1.3],
};

/** A third tone stays low, without the rise, when another syllable follows it. */
export const LOW_THIRD = [1.3, 0.7, 0.3, 0.1, 0];

/** What the learner should aim for, given the tones as spoken. */
export function shapeFor(tones: Tone[], i: number): number[] {
  return tones[i] === 3 && i < tones.length - 1 ? LOW_THIRD : SHAPES[tones[i]];
}

/** Natural ways people really say each tone, used when listening. */
export const HEARD_AS: Record<1 | 2 | 3 | 4, number[][]> = {
  1: [
    [4, 4, 4, 4, 4],
    [3.6, 3.9, 4, 4, 3.9],
  ],
  2: [
    [2, 2, 2.5, 3.2, 4],
    [2.4, 1.8, 2, 2.9, 4],
    [1.3, 1.3, 1.5, 2, 2.9],
  ],
  3: [
    [1.2, 0.5, 0, 0.8, 2.4],
    [1.5, 0.7, 0.1, 0, 1.2],
    LOW_THIRD,
  ],
  4: [
    [4, 3.6, 2.6, 1.3, 0],
    [3.7, 4, 3.3, 1.8, 0.2],
    [3.9, 4, 3.8, 2, 0],
  ],
};

export function sample(shape: number[], n: number): number[] {
  return Array.from({ length: n }, (_, i) => {
    const x = (i / (n - 1)) * (shape.length - 1);
    const k = Math.min(Math.floor(x), shape.length - 2);
    return shape[k] + (shape[k + 1] - shape[k]) * (x - k);
  });
}
