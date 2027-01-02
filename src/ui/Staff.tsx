import { shapeFor, type Tone } from "../tone/shapes";
import { hanziOf, type Word } from "../content/types";
import { lineId } from "../audio/lines";
import { say, useCanSay, useSpeaking } from "../audio/say";

type Point = { x: number; y: number };

const TOP = 14;
const GAP = 18;
const yOf = (level: number) => TOP + (4 - level) * GAP;

function curve(points: Point[]): string {
  const p = points.map(({ x, y }) => [x * 100, yOf(y)] as const);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2;
    const my = (p[i][1] + p[i + 1][1]) / 2;
    d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = p[p.length - 1];
  return `${d}L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}

const model = (tones: Tone[], i: number): Point[] => {
  const shape = shapeFor(tones, i);
  const [from, to] = tones[i] === 5 ? [0.34, 0.62] : [0.16, 0.84];
  return shape.map((y, k) => ({ x: from + ((to - from) * k) / (shape.length - 1), y }));
};

type Props = { words: Word[]; showMeanings?: boolean; draw?: boolean };

/**
 * The five printed lines teachers use for tones, with each syllable in its own column:
 * the green shape shows how the voice moves, and each one lights up as it is spoken.
 */
export function Staff({ words, showMeanings = true, draw = false }: Props) {
  const columns = words.flatMap((w) => (w.blank || w.name ? [null] : w.syllables));
  // A blank breaks the phrase, so tones on either side of it don't affect each other.
  const tones = columns.map((c) => c?.tone ?? null);
  const spoken = tones.map((t, i) => {
    if (t === null) return null;
    const next = tones[i + 1];
    return model(next ? [t, next] : [t], 0);
  });
  const speaking = useSpeaking();
  const whole = speaking?.id === lineId(hanziOf(words)) ? speaking.syllable : null;
  /** How many spoken syllables come before each column, since blanks are silent. */
  const spokenAt = columns.map((c, i) => (c ? columns.slice(0, i).filter(Boolean).length : -1));
  let col = 1;

  return (
    <div className="staff" style={{ "--n": columns.length } as React.CSSProperties}>
      <div className="staff-row staff-tones" aria-hidden="true">
        {columns.map((_, i) => (
          <div key={i}>
            {spoken[i] && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className={[draw && "drawn", whole === spokenAt[i] && "lit"].filter(Boolean).join(" ") || undefined}
                style={draw ? { animationDelay: `${0.25 + i * 0.55}s` } : undefined}
              >
                <path className="model" d={curve(spoken[i]!)} />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="staff-row staff-words">
        {words.map((w, i) => {
          const start = col;
          col += w.blank || w.name ? 1 : w.syllables.length;
          const before = w.syllables.length ? spokenAt[start - 1] : 0;
          return <WordCell key={i} word={w} start={start} lit={whole === null ? null : whole - before} showMeaning={showMeanings} />;
        })}
      </div>
    </div>
  );
}

function WordCell({ word: w, start, lit, showMeaning }: { word: Word; start: number; lit: number | null; showMeaning: boolean }) {
  const text = hanziOf([w]);
  const canSay = useCanSay(text);
  const speaking = useSpeaking();
  const on = lit ?? (text && speaking?.id === lineId(text) ? speaking.syllable : null);
  const span = w.blank || w.name ? 1 : w.syllables.length;
  const style = { gridColumn: `${start} / span ${span}`, "--span": span } as React.CSSProperties;
  const inside = (
    <>
      {w.blank ? (
        <span className="blank" />
      ) : w.name ? (
        <span className="name">{w.name}</span>
      ) : (
        w.syllables.map((s, k) => (
          <span className={on === k ? "syllable lit" : "syllable"} key={k}>
            <span className="pinyin">{s.pinyin}</span>
            <span className="hanzi" lang="zh-Hans">
              {s.hanzi}
            </span>
          </span>
        ))
      )}
      {showMeaning && <span className="meaning">{w.meaning}</span>}
    </>
  );
  return canSay && text ? (
    <button type="button" className="word" style={style} onClick={() => void say(text, true)} title="Hear this word">
      {inside}
    </button>
  ) : (
    <div className="word" style={style}>
      {inside}
    </div>
  );
}
