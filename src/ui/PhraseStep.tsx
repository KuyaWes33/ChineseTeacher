import { useEffect, useRef, useState } from "react";
import { hush, say, useCanSay } from "../audio/say";
import { filled, hanziOf, type Phrase } from "../content/types";
import { Staff } from "./Staff";

type Props = {
  phrase: Phrase;
  choice: string | null;
  onChoice: (label: string) => void;
  /** They have met this phrase already, so there is nothing to guess. */
  met: boolean;
  onMet: () => void;
  next: string;
  onNext: () => void;
  onBack?: () => void;
};

const NO_SOUND =
  "There’s no sound for this one on your device. Try Chrome or Edge, or add Chinese in your device’s text-to-speech settings.";

/** Guess it, hear it, say it. */
export function PhraseStep({ phrase, choice, onChoice, met, onMet, next, onNext, onBack }: Props) {
  const { english, words } = filled(phrase, choice);
  const text = hanziOf(words);
  /** A gap only the learner can fill, such as their job. Until they do, there is no whole phrase to hear. */
  const waiting = !!phrase.pick && !phrase.pick.first && !choice;
  const canSay = useCanSay(text) && !waiting;
  const [shown, setShown] = useState(met || !!phrase.theirs);
  const [cue, setCue] = useState<"listen" | "turn" | "after" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Long enough to think for a moment and say it without rushing. */
  const yourTurn = 2200 + text.length * 450;

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      hush();
    },
    [],
  );

  async function hear(line: string, slow = false) {
    clearTimeout(timer.current);
    setCue("listen");
    if (!(await say(line, slow))) return setCue((c) => (c === "listen" ? null : c));
    setCue("turn");
    timer.current = setTimeout(() => setCue("after"), yourTurn);
  }

  const back = onBack && (
    <button type="button" className="quiet" onClick={onBack}>
      Back
    </button>
  );

  if (!shown) {
    return (
      <div className="column guess">
        <h1 tabIndex={-1}>{english}</h1>
        <p>How would you say it in Chinese? Have a go out loud first. A wild guess still helps it stick.</p>
        <div className="actions end">
          <button
            type="button"
            className="go"
            onClick={() => {
              setShown(true);
              onMet();
              if (canSay) void hear(text);
            }}
          >
            {canSay ? "Hear the answer" : "Show the answer"}
          </button>
          {back}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="column">
        {phrase.theirs && <p>Listen out for this one. Other people will say it to you.</p>}
        <h1 tabIndex={-1}>{english}</h1>
      </div>
      <Staff words={words} />
      <div className="column">
        {phrase.pick && (
          <p className="field">
            <label htmlFor="pick">{phrase.pick.label}</label>
            <select
              id="pick"
              value={choice ?? phrase.pick.first ?? ""}
              onChange={(e) => {
                onChoice(e.target.value);
                void hear(hanziOf(filled(phrase, e.target.value).words));
              }}
            >
              {!phrase.pick.first && (
                <option value="" disabled>
                  Choose one
                </option>
              )}
              {phrase.pick.choices.map((c) => (
                <option key={c.label}>{c.label}</option>
              ))}
            </select>
          </p>
        )}
        {canSay ? (
          <>
            <div className="actions">
              <button type="button" className="plain" onClick={() => hear(text)}>
                Hear it
              </button>
              <button type="button" className="plain" onClick={() => hear(text, true)}>
                Hear it slowly
              </button>
            </div>
            <div className="turn" role="status">
              {cue === "turn" && (
                <>
                  <strong>Your turn. Say it out loud.</strong>
                  <span key={text} className="turn-line" style={{ animationDuration: `${yourTurn}ms` }} />
                </>
              )}
              {cue === "after" && <span>Hear it again and compare, or move on.</span>}
            </div>
          </>
        ) : (
          <p className="notice">
            {waiting ? "Choose yours from the list and you’ll hear the whole phrase." : NO_SOUND}
          </p>
        )}
        <p className="note">{phrase.note}</p>
        <div className="actions end">
          <button type="button" className="go" onClick={onNext}>
            {next}
          </button>
          {back}
        </div>
      </div>
    </>
  );
}
