import { trackPitch, type Frame } from "./pitch";
import { HEARD_AS, sample, type Tone } from "./shapes";

type Judged = 1 | 2 | 3 | 4;

export type Point = { x: number; y: number };

export type Syllable = { expected: Tone; heard: Judged; ok: boolean; sure: boolean; line: Point[][] };

export type Verdict =
  | { kind: "unclear"; reason: "silent" | "short" }
  | { kind: "heard"; syllables: Syllable[]; ok: boolean; pitches: number[] };

/** The lowest and highest pitch a speaker uses, in semitones. */
export type VoiceRange = { low: number; high: number };

const N = 14;
/** Semitones per level on the five-level scale. Voices vary, so the fit picks within this range. */
const MIN_SCALE = 1.3;
const MAX_SCALE = 3.4;
/** In frames of a hundredth of a second. */
const SHORTEST = 11;
const TONES: Judged[] = [1, 2, 3, 4];

type Span = { from: number; to: number };

function voicedSpans(frames: Frame[], maxGap: number): Span[] {
  const spans: Span[] = [];
  frames.forEach((f, i) => {
    if (f.st === null) return;
    const last = spans.at(-1);
    if (last && i - last.to <= maxGap) last.to = i;
    else spans.push({ from: i, to: i });
  });
  return spans.filter((s) => s.to - s.from >= 4);
}

/** Splits a two-syllable word at its clearest break: a gap in the voice, or else its quietest point. */
function splitTwo(frames: Frame[]): Span[] | null {
  const spans = voicedSpans(frames, 2);
  if (!spans.length) return null;
  const from = spans[0].from;
  const to = spans.at(-1)!.to;
  if (to - from < 16) return null;
  let cut: Span | null = null;
  for (let i = 1; i < spans.length; i++) {
    const gap = { from: spans[i - 1].to, to: spans[i].from };
    const at = ((gap.from + gap.to) / 2 - from) / (to - from);
    if (at > 0.2 && at < 0.8 && (!cut || gap.to - gap.from > cut.to - cut.from)) cut = gap;
  }
  if (cut) return [{ from, to: cut.from }, { from: cut.to, to }];
  const lo = Math.round(from + (to - from) * 0.3);
  const hi = Math.round(from + (to - from) * 0.7);
  let dip = lo;
  for (let i = lo; i <= hi; i++) if (frames[i].rms < frames[dip].rms) dip = i;
  return [{ from, to: dip }, { from: dip, to }];
}

function contour(frames: Frame[], span: Span): number[] | null {
  const len = span.to - span.from;
  // The first and last moments carry the consonant and the voice fading out, not the tone.
  const a = span.from + Math.round(len * 0.08);
  const b = span.to - Math.round(len * 0.06);
  const pts: Point[] = [];
  for (let i = a; i <= b; i++) {
    const st = frames[i].st;
    if (st !== null) pts.push({ x: (i - a) / Math.max(1, b - a), y: st });
  }
  if (pts.length < 5) return null;
  return Array.from({ length: N }, (_, i) => {
    const x = i / (N - 1);
    const r = pts.findIndex((p) => p.x >= x);
    if (r === 0) return pts[0].y;
    if (r < 0) return pts.at(-1)!.y;
    const p = pts[r - 1];
    const q = pts[r];
    return p.y + ((q.y - p.y) * (x - p.x)) / (q.x - p.x || 1);
  });
}

type Fit = { cost: number; offset: number; scale: number };

const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

function fit(voice: number[], shape: number[], range: VoiceRange | null): Fit {
  const mv = mean(voice);
  const ms = mean(shape);
  let top = 0;
  let bottom = 0;
  shape.forEach((s, i) => {
    top += (s - ms) * (voice[i] - mv);
    bottom += (s - ms) ** 2;
  });
  const free = bottom > 0.01 ? top / bottom : 2.2;
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, free));
  const offset = mv - scale * ms;
  const err = Math.sqrt(mean(shape.map((s, i) => (voice[i] - offset - scale * s) ** 2)));
  return { cost: err / (0.5 + 0.5 * scale) + drift(offset, scale, range), offset, scale };
}

/** Once we know how low and high someone speaks, a high or low register is a clue too. */
function drift(offset: number, scale: number, range: VoiceRange | null): number {
  if (!range) return 0;
  const past = (gap: number) => Math.max(0, Math.abs(gap) - 3);
  return 0.12 * (past(offset - range.low) + past(offset + 4 * scale - range.high));
}

type Reading = Fit & { tones: Judged[] };

function readings(voices: number[][], range: VoiceRange | null): Reading[] {
  const voice = voices.flat();
  const best = new Map<string, Reading>();
  const walk = (tones: Judged[], shape: number[]) => {
    if (tones.length === voices.length) {
      const f = fit(voice, shape, range);
      const key = tones.join();
      if (!best.has(key) || f.cost < best.get(key)!.cost) best.set(key, { ...f, tones });
      return;
    }
    for (const t of TONES) for (const s of HEARD_AS[t]) walk([...tones, t], [...shape, ...sample(s, N)]);
  };
  walk([], []);
  return [...best.values()].sort((a, b) => a.cost - b.cost);
}

/**
 * Listens to one or two syllables and says which tones they sounded like.
 * `range` is how low and high the speaker goes, if earlier takes have shown it.
 */
export function judge(samples: Float32Array, sampleRate: number, expected: Judged[], range: VoiceRange | null = null): Verdict {
  return judgeFrames(trackPitch(samples, sampleRate), expected, range);
}

export function judgeFrames(frames: Frame[], expected: Judged[], range: VoiceRange | null = null): Verdict {
  if (!frames.some((f) => f.rms > 0.004 && f.st !== null)) return { kind: "unclear", reason: "silent" };

  let spans: Span[] | null;
  if (expected.length === 1) {
    // A low third tone can creak and drop out in the middle, so allow a long gap.
    const all = voicedSpans(frames, 18);
    spans = all.length ? [all.reduce((a, b) => (b.to - b.from > a.to - a.from ? b : a))] : null;
  } else {
    spans = splitTwo(frames);
  }
  // Coughs and clicks are shorter than any spoken syllable.
  if (expected.length === 1 && spans && spans[0].to - spans[0].from < SHORTEST) spans = null;
  const voices = spans?.map((s) => contour(frames, s));
  if (!spans || !voices || voices.some((v) => v === null)) return { kind: "unclear", reason: "short" };
  const clear = voices as number[][];

  const all = readings(clear, range);
  const best = all[0];
  const wanted = all.find((r) => r.tones.every((t, i) => t === expected[i]))!;
  // When the right answer explains the voice almost as well, the learner gets the benefit of the doubt.
  const chosen = wanted.cost <= best.cost + 0.12 ? wanted : best;

  const syllables = expected.map((want, i): Syllable => {
    const heard = chosen.tones[i];
    const rival = all.find((r) => r.tones[i] !== heard);
    return {
      expected: want,
      heard,
      ok: heard === want,
      sure: !rival || rival.cost - chosen.cost > 0.35,
      line: strokes(frames, spans![i], chosen),
    };
  });
  return { kind: "heard", syllables, ok: syllables.every((s) => s.ok), pitches: clear.flat() };
}

/** The learner's voice as pen strokes, placed on the same five lines as the model. */
function strokes(frames: Frame[], span: Span, f: Fit): Point[][] {
  const out: Point[][] = [];
  let pen: Point[] = [];
  for (let i = span.from; i <= span.to; i++) {
    const st = frames[i].st;
    if (st === null) {
      if (pen.length > 1) out.push(pen);
      pen = [];
    } else {
      const y = Math.min(4.6, Math.max(-0.6, (st - f.offset) / f.scale));
      pen.push({ x: (i - span.from) / Math.max(1, span.to - span.from), y });
    }
  }
  if (pen.length > 1) out.push(pen);
  return out;
}
