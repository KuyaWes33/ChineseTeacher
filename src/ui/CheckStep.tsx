import { useEffect, useState } from "react";
import { hush, say, useCanSay } from "../audio/say";
import { filled, hanziOf, pinyinOf, type Check, type Phrase } from "../content/types";
import { Cross, Tick } from "./marks";

type Props = { check: Check; phrase: Phrase; next: string; onNext: (right: boolean) => void };

export function CheckStep({ check, phrase, next, onNext }: Props) {
  // The one the question is about, whatever the learner chose for themselves.
  const { words } = phrase.pick?.first ? filled(phrase, null) : phrase;
  const [picked, setPicked] = useState<number | null>(null);
  const text = hanziOf(words);
  const canSay = useCanSay(text);
  const done = picked !== null;
  const right = done && !!check.answers[picked].right;
  useEffect(() => hush, []);

  return (
    <div className="column check">
      <h1 tabIndex={-1}>{check.ask === "meaning" ? "Listen. What did they say?" : "Listen. What would you say back?"}</h1>
      {canSay ? (
        <div className="actions">
          <button type="button" className="go" onClick={() => void say(text)}>
            Hear it
          </button>
          <button type="button" className="plain" onClick={() => void say(text, true)}>
            Hear it slowly
          </button>
        </div>
      ) : (
        <p className="notice">
          There’s no sound for this one on your device, so read it instead: <strong>{pinyinOf(words)}</strong>
        </p>
      )}
      <ul className="answers">
        {check.answers.map((a, i) => (
          <li key={i}>
            <button
              type="button"
              disabled={done}
              className={done && a.right ? "right" : picked === i ? "wrong" : ""}
              onClick={() => setPicked(i)}
            >
              <span lang={a.pinyin ? "zh-Hans" : undefined} className={a.pinyin ? "hanzi" : ""}>
                {a.text}
              </span>
              {a.pinyin && <span className="pinyin">{a.pinyin}</span>}
              {done && a.right && <Tick />}
              {picked === i && !a.right && <Cross />}
            </button>
          </li>
        ))}
      </ul>
      <div className="feedback" role="status">
        {done && (
          <p className="red">
            <span>
              <strong>{right ? "Right." : "Not quite."}</strong> They said {pinyinOf(words)}. {check.why}
            </span>
          </p>
        )}
      </div>
      {done && (
        <div className="actions end">
          <button type="button" className="go" onClick={() => onNext(right)}>
            {next}
          </button>
        </div>
      )}
    </div>
  );
}
