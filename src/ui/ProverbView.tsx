import { useEffect, useRef, useState } from "react";
import { lineId } from "../audio/lines";
import { hush, say, useCanSay, useSpeaking } from "../audio/say";
import { PROVERBS } from "../content/proverbs";
import { hanziOf, pinyinOf, type Proverb, type Word } from "../content/types";
import type { Progress } from "../progress";
import { Drawing } from "./drawings";

export const wholeOf = (p: Proverb) => p.lines.map(hanziOf).join("，");

/** Written out on squared paper, one character to a box, as children practise it. */
export function Squares({ proverb }: { proverb: Proverb }) {
  const speaking = useSpeaking();
  const on = speaking?.id === lineId(wholeOf(proverb)) ? speaking.syllable : -1;
  const longest = Math.max(...proverb.lines.map((l) => hanziOf(l).length));
  let n = 0;
  return (
    <div className="squares" lang="zh-Hans" style={{ "--n": longest } as React.CSSProperties}>
      {proverb.lines.map((words, i) => (
        <div key={i} className="squares-row">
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

function Piece({ word }: { word: Word }) {
  const text = hanziOf([word]);
  const canSay = useCanSay(text);
  const speaking = useSpeaking();
  return (
    <li>
      <button type="button" disabled={!canSay} onClick={() => void say(text, true)} className={speaking?.id === lineId(text) ? "lit" : undefined}>
        <span className="hanzi" lang="zh-Hans">
          {text}
        </span>
        <span className="pinyin">{pinyinOf([word])}</span>
        <span>{word.meaning}</span>
      </button>
    </li>
  );
}

/** One they haven't read yet, or the one they read longest ago. */
export const another = (current: string, read: string[]): Proverb => {
  const age = (p: Proverb) => (p.id === current ? Infinity : read.lastIndexOf(p.id));
  return [...PROVERBS].sort((a, b) => age(a) - age(b))[0];
};

type Props = { start: string; progress: Progress; update: (change: (p: Progress) => Progress) => void; onClose: () => void };

export function ProverbView({ start, progress, update, onClose }: Props) {
  const [id, setId] = useState(start);
  const [told, setTold] = useState(false);
  const proverb = PROVERBS.find((p) => p.id === id)!;
  const whole = wholeOf(proverb);
  const canSay = useCanSay(whole);
  const title = useRef<HTMLHeadingElement>(null);
  const meaning = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
    return hush;
  }, [id]);
  useEffect(() => {
    if (told) meaning.current?.focus({ preventScroll: true });
  }, [told]);

  function explain() {
    setTold(true);
    update((p) => ({ ...p, proverbs: [...p.proverbs.filter((x) => x !== id), id] }));
  }
  function open(next: Proverb) {
    setId(next.id);
    setTold(false);
    window.scrollTo(0, 0);
    void say(wholeOf(next));
  }
  const bringAnother = () => open(another(id, progress.proverbs));

  return (
    <main className="lesson">
      <header>
        <div className="bar">
          <strong>Proverbs</strong>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </header>
      <div className="page proverb">
        <div className="proverb-picture">
          <Drawing key={id} id={id} />
        </div>
        <div className="proverb-words">
          <h1 tabIndex={-1} ref={title} aria-label={`${proverb.lines.map(pinyinOf).join(", ")}`}>
            <Squares proverb={proverb} />
          </h1>
          {canSay && (
            <div className="actions">
              <button type="button" className="plain" onClick={() => void say(whole)}>
                Hear it
              </button>
              <button type="button" className="plain" onClick={() => void say(whole, true)}>
                Hear it slowly
              </button>
            </div>
          )}
          <ul className="pieces">
            {proverb.lines.flat().map((w, i) => (
              <Piece key={`${id}-${i}`} word={w} />
            ))}
          </ul>
          {told ? (
            <div className="meaning-of">
              <section>
                <h2 tabIndex={-1} ref={meaning}>
                  What it means
                </h2>
                <p>{proverb.means}</p>
                {proverb.like && <p>In English you might say “{proverb.like.replace(/\.$/, "")}”.</p>}
              </section>
              <section>
                <h2>When to say it</h2>
                <p>{proverb.when}</p>
              </section>
              {proverb.story && (
                <section>
                  <h2>The story behind it</h2>
                  <p>{proverb.story}</p>
                </section>
              )}
              <div className="actions end">
                <button type="button" className="go" onClick={bringAnother}>
                  Another proverb
                </button>
              </div>
              <p className="soft">
                {progress.proverbs.length === PROVERBS.length
                  ? `You’ve read all ${PROVERBS.length}. They’ll come round again.`
                  : `You’ve read ${progress.proverbs.length} of ${PROVERBS.length}.`}
              </p>
            </div>
          ) : (
            <>
              <p>That’s what it says. What do you think people use it for?</p>
              <div className="actions end">
                <button type="button" className="go" onClick={explain}>
                  Explain it
                </button>
                <button type="button" className="quiet" onClick={bringAnother}>
                  Another proverb
                </button>
              </div>
            </>
          )}
        </div>
        <section className="proverb-list">
          <h2>All the proverbs</h2>
          <ul>
            {PROVERBS.map((p) => (
              <li key={p.id}>
                <button type="button" aria-current={p.id === id || undefined} onClick={() => open(p)}>
                  <span className="hanzi" lang="zh-Hans">
                    {wholeOf(p)}
                  </span>
                  <span className="pinyin">{p.lines.map(pinyinOf).join(", ")}</span>
                  <span>{progress.proverbs.includes(p.id) ? p.means : "Not read yet"}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
