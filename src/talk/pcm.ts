/** The rate Gemini listens at. */
export const RATE = 16_000;

/**
 * Turns microphone sound into 16,000 samples a second, piece by piece, with no clicks at the joins.
 * Averaging the samples in each step keeps hiss from folding into the voice.
 */
export function resampler(from: number) {
  const step = from / RATE;
  let left = new Float32Array(0);
  let at = 0;
  return (piece: Float32Array): Float32Array => {
    const all = new Float32Array(left.length + piece.length);
    all.set(left);
    all.set(piece, left.length);
    const out: number[] = [];
    while (at + step <= all.length) {
      const start = Math.floor(at);
      const end = Math.max(start + 1, Math.floor(at + step));
      let sum = 0;
      for (let k = start; k < end; k++) sum += all[k];
      out.push(sum / (end - start));
      at += step;
    }
    const used = Math.floor(at);
    left = all.slice(used);
    at -= used;
    return Float32Array.from(out);
  };
}

export function toPcm(samples: Float32Array): Uint8Array {
  const view = new DataView(new ArrayBuffer(samples.length * 2));
  samples.forEach((v, i) => view.setInt16(i * 2, Math.max(-1, Math.min(1, v)) * 32767, true));
  return new Uint8Array(view.buffer);
}

export function toBase64(bytes: Uint8Array): string {
  let text = "";
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text);
}
