import { PitchDetector } from "pitchy";

export type Frame = { t: number; st: number | null; rms: number };

const HOP = 0.01;
const LOW_HZ = 70;
const HIGH_HZ = 520;

/** Semitones above 100 Hz. Equal steps here sound equal to the ear. */
export const toSemitones = (hz: number) => 12 * Math.log2(hz / 100);

const detectors = new Map<number, PitchDetector<Float32Array<ArrayBuffer>>>();

function detectorFor(size: number) {
  let d = detectors.get(size);
  if (!d) {
    d = PitchDetector.forFloat32Array(size);
    // Lower than the default, so high voices are not read an octave too low.
    d.clarityThreshold = 0.9;
    detectors.set(size, d);
  }
  return d;
}

export const windowSize = (sampleRate: number) => Math.round(sampleRate * 0.04);

export function pitchOf(window: Float32Array<ArrayBuffer>, sampleRate: number): number | null {
  const [hz, clarity] = detectorFor(window.length).findPitch(window, sampleRate);
  return clarity > 0.75 && hz >= LOW_HZ && hz <= HIGH_HZ ? toSemitones(hz) : null;
}

export function rmsOf(window: Float32Array): number {
  let sum = 0;
  for (const v of window) sum += v * v;
  return Math.sqrt(sum / window.length);
}

/** Takes out hum and rumble below the voice, which would hide the quiet end of a falling tone. */
function removeRumble(samples: Float32Array, sampleRate: number): Float32Array {
  const keep = Math.exp((-2 * Math.PI * 80) / sampleRate);
  let out = samples;
  for (let pass = 0; pass < 2; pass++) {
    const next = new Float32Array(out.length);
    for (let i = 1; i < out.length; i++) next[i] = keep * (next[i - 1] + out[i] - out[i - 1]);
    out = next;
  }
  return out;
}

export function trackPitch(raw: Float32Array, sampleRate: number): Frame[] {
  const samples = removeRumble(raw, sampleRate);
  const size = windowSize(sampleRate);
  const hop = Math.round(sampleRate * HOP);
  const window = new Float32Array(size);
  const frames: Frame[] = [];
  for (let i = 0; i + size <= samples.length; i += hop) {
    window.set(samples.subarray(i, i + size));
    frames.push({ t: (i + size / 2) / sampleRate, st: pitchOf(window, sampleRate), rms: rmsOf(window) });
  }
  return clean(frames);
}

/** Drops quiet frames, undoes sudden octave jumps, and removes one-frame spikes. */
function clean(frames: Frame[]): Frame[] {
  const peak = Math.max(0, ...frames.map((f) => f.rms));
  const loud = frames.map((f) => ({ ...f, st: f.rms > peak * 0.04 ? f.st : null }));
  const steady = undoOctaveJumps(loud);
  return steady.map((f, i) => {
    if (f.st === null) return f;
    const near = steady.slice(Math.max(0, i - 2), i + 3).flatMap((n) => (n.st === null ? [] : [n.st]));
    return near.length < 2 ? { ...f, st: null } : { ...f, st: median(near) };
  });
}

/** A voice can fall an octave within a fourth tone, but never inside a hundredth of a second. */
function undoOctaveJumps(frames: Frame[]): Frame[] {
  const out = [...frames];
  let run: { i: number; shift: number }[] = [];
  const settle = () => {
    if (!run.length) return;
    // One bad reading at the start must not drag the whole syllable: trust the majority.
    const usual = median(run.map((r) => r.shift));
    for (const r of run) out[r.i] = { ...frames[r.i], st: frames[r.i].st! + r.shift - usual };
    run = [];
  };
  let last = 0;
  frames.forEach((f, i) => {
    if (f.st === null) return;
    const prev = run.at(-1);
    let shift = 0;
    if (prev && i - prev.i <= 2) {
      shift = prev.shift;
      const jump = f.st + shift - last;
      if (Math.abs(jump) > 9.5) shift -= Math.sign(jump) * 12;
    } else {
      settle();
    }
    last = f.st + shift;
    run.push({ i, shift });
  });
  settle();
  return out;
}

export function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
