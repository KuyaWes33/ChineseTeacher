import type { Syllable as Heard, Point } from "../tone/judge";
import { shapeFor, type Tone } from "../tone/shapes";
import type { Word } from "../content/types";
import { say } from "../audio/say";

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

type Props = { words: Word[]; heard?: Heard[] | null; canPlay: boolean; showMeanings?: boolean; draw?: boolean; large?: boolean };

/**
 * The five printed lines teachers use for tones, with each syllable in its own column:
 * the green shape is the model, the blue line is the learner.
 */
export function Staff({ words, heard, canPlay, showMeanings = true, draw = false, large = false }: Props) {
  const columns = words.flatMap((w) => (w.blank || w.name ? [null] : w.syllables));
  // A blank breaks the phrase, so tones on either side of it don't affect each other.
  const tones = columns.map((c) => c?.tone ?? null);
  const spoken = tones.map((t, i) => {
    if (t === null) return null;
    const next = tones[i + 1];
    return model(next ? [t, next] : [t], 0);
  });
  let col = 1;

  return (
    <div className={large ? "staff staff-large" : "staff"} style={{ "--n": columns.length } as React.CSSProperties}>
      <div className="staff-row staff-tones" aria-hidden="true">
        {columns.map((_, i) => (
          <div key={i}>
            {spoken[i] && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className={draw ? "drawn" : undefined}
                style={draw ? { animationDelay: `${0.25 + i * 0.55}s` } : undefined}
              >
                <path className="model" d={curve(spoken[i]!)} />
              </svg>
            )}
            {heard?.[i] && (
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="drawn" style={{ animationDelay: `${i * 0.5}s` }}>
                {heard[i].line.map((stroke, k) => (
                  <path
                    key={k}
                    className="voice"
                    d={curve(stroke.filter((_, n) => n % 3 === 0 || n === stroke.length - 1).map((p) => ({ x: 0.16 + p.x * 0.68, y: p.y })))}
                  />
                ))}
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="staff-row staff-words">
        {words.map((w, i) => {
          const span = w.blank || w.name ? 1 : w.syllables.length;
          const start = col;
          col += span;
          const inside = (
            <>
              {w.blank ? (
                <span className="blank" />
              ) : w.name ? (
                <span className="name">{w.name}</span>
              ) : (
                w.syllables.map((s, k) => (
                  <span className="syllable" key={k}>
                    <span className="pinyin">{s.pinyin}</span>
                    <span className="hanzi" lang="zh-Hans">
                      {s.hanzi}
                    </span>
                  </span>
                ))
              )}
              {showMeanings && <span className="meaning">{w.meaning}</span>}
            </>
          );
          const style = { gridColumn: `${start} / span ${span}`, "--span": span } as React.CSSProperties;
          const text = w.syllables.map((s) => s.hanzi).join("");
          return canPlay && w.syllables.length ? (
            <button key={i} type="button" className="word" style={style} onClick={() => say(text, true)} title="Hear this word">
              {inside}
            </button>
          ) : (
            <div key={i} className="word" style={style}>
              {inside}
            </div>
          );
        })}
      </div>
    </div>
  );
}
