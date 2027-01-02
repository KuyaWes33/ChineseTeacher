import { useEffect, useRef, useState } from "react";
import { lineId } from "../audio/lines";
import { hush, say, useCanSay, useSpeaking } from "../audio/say";
import { PROVERBS } from "../content/proverbs";
import { hanziOf, pinyinOf, type Proverb, type Word } from "../content/types";
import type { Progress } from "../progress";
import { startCall, type Call, type CallProblem } from "../talk/call";
import { hasCode } from "../talk/send";
import { Annotated } from "./Annotated";
import { CodeForm } from "./CodeForm";
import { Drawing } from "./drawings";
import { Saying, wholeOf } from "./Saying";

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

/** One they haven't heard yet, or the one they heard longest ago. */
export const another = (current: string | null, heard: string[]): Proverb => {
  const age = (p: Proverb) => (p.id === current ? Infinity : heard.lastIndexOf(p.id));
  return [...PROVERBS].sort((a, b) => age(a) - age(b))[0];
};

const trouble = (why: CallProblem) =>
  why === "limit"
    ? "The free story time is used up for now. Here’s the short version."
    : why === "setup"
      ? "Stories aren’t set up on this site yet. Here’s the short version."
      : why === "dropped"
        ? "The connection broke before the end. Here’s the short version."
        : "Xiǎo Lín couldn’t start the story. Here’s the short version, or you can try again.";

type Stage = "before" | "coming" | "telling" | "after";
type Props = { start: string | null; progress: Progress; update: (change: (p: Progress) => Progress) => void };

/** Xiǎo Lín tells a real proverb as a story, made up fresh each time. */
export default function ProverbView({ start, progress, update }: Props) {
  const [id, setId] = useState(() => start ?? another(null, progress.proverbs).id);
  const [stage, setStage] = useState<Stage>("before");
  const [story, setStory] = useState("");
  const [problem, setProblem] = useState<CallProblem | null>(null);
  const [asking, setAsking] = useState<"" | "code" | "wrong">("");
  const call = useRef<Call | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const proverb = PROVERBS.find((p) => p.id === id)!;
  const whole = wholeOf(proverb);
  const canSay = useCanSay(whole);

  const leave = () => {
    const c = call.current;
    // Cleared first, so nothing more from this story is shown.
    call.current = null;
    c?.end();
    hush();
  };
  useEffect(() => {
    addEventListener("pagehide", leave);
    return () => {
      removeEventListener("pagehide", leave);
      leave();
    };
  }, []);
  useEffect(() => void title.current?.focus({ preventScroll: true }), [id]);
  // Keeps the words she is saying in view.
  useEffect(() => {
    if (stage === "telling") end.current?.scrollIntoView({ block: "end" });
  }, [story, stage]);

  const heard = () => update((p) => ({ ...p, proverbs: [...p.proverbs.filter((x) => x !== id), id] }));

  function tell() {
    if (call.current) return;
    if (!hasCode()) return setAsking("code");
    hush();
    setStory("");
    setProblem(null);
    setStage("coming");
    let begun = false;
    const c: Call = startCall(
      { story: id },
      {
        onReady: () => {},
        onLines: (lines) => {
          if (call.current !== c) return;
          begun = true;
          setStory(lines.map((l) => l.text).join(" "));
          setStage("telling");
        },
        onEnd: (why) => {
          if (call.current !== c) return;
          call.current = null;
          if (why === "code") {
            setAsking("wrong");
            return setStage("before");
          }
          // Stopped before she had said anything.
          if (!why && !begun) return setStage("before");
          setProblem(why);
          setStage("after");
          heard();
        },
      },
    );
    call.current = c;
  }

  function open(next: Proverb) {
    leave();
    setId(next.id);
    setStage("before");
    setStory("");
    setProblem(null);
    setAsking("");
    window.scrollTo(0, 0);
  }
  const bringAnother = () => open(another(id, progress.proverbs));

  return (
    <div className="column proverb">
      <Drawing key={id} id={id} />
      <h2 tabIndex={-1} ref={title} aria-label={proverb.lines.map(pinyinOf).join(", ")}>
        <Saying proverb={proverb} />
      </h2>

      {stage === "before" && (
        <>
          {asking ? (
            <CodeForm wrong={asking === "wrong"} onSaved={() => setAsking("")} />
          ) : (
            <button type="button" className="go wide" onClick={tell}>
              Tell me the story
            </button>
          )}
          <div className="actions">
            {canSay && (
              <button type="button" className="quiet" onClick={() => void say(whole, true)}>
                Hear it slowly
              </button>
            )}
            <button type="button" className="quiet" onClick={bringAnother}>
              Another proverb
            </button>
          </div>
        </>
      )}

      {stage === "coming" && <p role="status">Xiǎo Lín is thinking up a story…</p>}

      {story && (
        <p className="tale">
          <Annotated text={story} />
        </p>
      )}
      <div ref={end} className="tale-end" />

      {(stage === "coming" || stage === "telling") && (
        <div className="actions answer">
          <button type="button" className="plain wide" onClick={() => call.current?.end()}>
            Stop
          </button>
        </div>
      )}

      {stage === "after" && (
        <>
          {problem && (
            <p role="alert" className="notice">
              {trouble(problem)}
            </p>
          )}
          <section className="meaning-of">
            <h3>In short</h3>
            <p>{proverb.means}</p>
            {proverb.like && <p>In English you might say “{proverb.like.replace(/\.$/, "")}”.</p>}
            {problem && proverb.story && <p>{proverb.story}</p>}
            <h3>When to say it</h3>
            <p>{proverb.when}</p>
          </section>
          <ul className="pieces">
            {proverb.lines.flat().map((w, i) => (
              <Piece key={`${id}-${i}`} word={w} />
            ))}
          </ul>
          <div className="actions end">
            <button type="button" className="go" onClick={bringAnother}>
              Another proverb
            </button>
            <button type="button" className="plain" onClick={tell}>
              {problem ? "Try the story again" : "Tell it a new way"}
            </button>
          </div>
        </>
      )}

      {stage === "before" && (
        <details className="proverb-list">
          <summary>All {PROVERBS.length} proverbs</summary>
          <ul>
            {PROVERBS.map((p) => (
              <li key={p.id}>
                <button type="button" aria-current={p.id === id || undefined} onClick={() => open(p)}>
                  <span className="pinyin">{p.lines.map(pinyinOf).join(", ")}</span>
                  <span>{progress.proverbs.includes(p.id) ? p.means : "Not heard yet"}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
