import { lineId } from "../audio/lines";
import { useSpeaking } from "../audio/say";
import { hanziOf, type Proverb } from "../content/types";

export const wholeOf = (p: Proverb) => p.lines.map(hanziOf).join("，");

/** A proverb with its pinyin. Each syllable lights up as it is spoken. */
export function Saying({ proverb }: { proverb: Proverb }) {
  const speaking = useSpeaking();
  const on = speaking?.id === lineId(wholeOf(proverb)) ? speaking.syllable : -1;
  let n = 0;
  return (
    <div className="saying" lang="zh-Hans">
      {proverb.lines.map((words, i) => (
        <div key={i}>
          {words.flatMap((w) => w.syllables).map((s, k) => (
            <span key={k} className={n++ === on ? "syllable lit" : "syllable"}>
              <span className="pinyin">{s.pinyin}</span>
              <span className="hanzi">{s.hanzi}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
