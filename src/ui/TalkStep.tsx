import { useEffect, useRef, useState, type FormEvent } from "react";
import type { TalkProblem, TalkRequest, Turn } from "../../api/talk";
import { ONE_SENTENCE, record, type MicProblem, type Recording } from "../audio/mic";
import { hush, say, useVoice } from "../audio/say";
import { PARTNER } from "../content/talk";
import { hasCode, hasVoice, send, setCode, toWav } from "../talk/send";
import { readAloud, toSentences } from "../talk/words";
import { Staff } from "./Staff";

const PROBLEMS: Record<Exclude<TalkProblem, "code"> | MicProblem | "silent", string> = {
  setup: "The conversation partner isn’t set up on this site yet. The README explains how to add the key and access code.",
  busy: "Xiǎo Lín didn’t answer. The AI service is busy or you’re offline. Wait a moment, then try again.",
  limit: "Today’s free talking time is used up. It opens again tomorrow.",
  bad: "That message couldn’t be sent. Try a shorter one.",
  silent: "I didn’t hear a voice. Check your microphone, then press Answer and speak up.",
  blocked: "The microphone is blocked. Allow it for this page in your browser, or type your answer instead.",
  missing: "No microphone found. Plug one in, or type your answer instead.",
};

/** The server takes no more turns than this. */
const LONGEST_CHAT = 24;

export default function TalkStep({ onNext }: { onNext: () => void }) {
  const voice = useVoice();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [phase, setPhase] = useState<"idle" | "opening" | "listening" | "waiting">("idle");
  const [problem, setProblem] = useState<keyof typeof PROBLEMS | null>(null);
  const [needCode, setNeedCode] = useState(!hasCode());
  const [wrongCode, setWrongCode] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);
  const [typing, setTyping] = useState(false);
  const [unanswered, setUnanswered] = useState<{ what: Omit<TalkRequest, "turns">; so_far: Turn[] } | null>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const rec = useRef<Recording | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      rec.current?.cancel();
      hush();
    };
  }, []);

  const now = turns.at(-1);
  const over = !!now?.reply.over || turns.length >= LONGEST_CHAT;
  const fixes = turns.flatMap((t) => (t.reply.fix ? [t.reply.fix] : []));

  async function ask(what: Omit<TalkRequest, "turns">, so_far: Turn[] = turns) {
    setPhase("waiting");
    setProblem(null);
    setUnanswered(null);
    try {
      const reply = await send({ ...what, turns: so_far });
      if (!alive.current) return;
      setTurns([...so_far, { heard: so_far.length ? reply.heard : "", reply }]);
      setShowEnglish(false);
      say(reply.chinese);
    } catch (e) {
      if (!alive.current) return;
      if (e === "code") {
        setWrongCode(hasCode());
        setNeedCode(true);
      } else {
        const why = typeof e === "string" && e in PROBLEMS ? (e as keyof typeof PROBLEMS) : "busy";
        setProblem(why);
        // Keep what they said, so nobody has to say it twice because the service was busy.
        if (why === "busy") setUnanswered({ what, so_far });
      }
    } finally {
      if (alive.current) setPhase("idle");
    }
  }

  async function answer() {
    if (phase === "listening") return rec.current?.stop();
    if (phase !== "idle") return;
    hush();
    setProblem(null);
    setPhase("opening");
    try {
      const r = await record((level) => meter.current?.style.setProperty("--level", level.toFixed(2)), ONE_SENTENCE);
      rec.current = r;
      if (!alive.current) return r.cancel();
      setPhase("listening");
      const take = await r.done;
      if (!take || !alive.current) return;
      if (hasVoice(take)) return void (await ask({ audio: toWav(take) }));
      setProblem("silent");
      setPhase("idle");
    } catch (e) {
      if (!alive.current) return;
      setProblem(e === "missing" ? "missing" : "blocked");
      setTyping(true);
      setPhase("idle");
    }
  }

  function submitCode(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const typed = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    if (!typed) return;
    setCode(typed);
    setWrongCode(false);
    setNeedCode(false);
  }

  function submitText(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = String(new FormData(form).get("text") ?? "").trim();
    if (!text || phase !== "idle") return;
    form.reset();
    void ask({ text });
  }

  const trouble = problem && (
    <>
      <p>{PROBLEMS[problem]}</p>
      {problem === "busy" && unanswered && (
        <button type="button" className="plain" onClick={() => ask(unanswered.what, unanswered.so_far)}>
          Try again
        </button>
      )}
    </>
  );

  if (!now) {
    return (
      <div className="column">
        <h1 tabIndex={-1}>You’re at a party, and {PARTNER.pinyin} wants to meet you</h1>
        <p>
          Say hello, swap names, and find out where you’re each from. Take your time. If you get stuck, ask for help in English.
        </p>
        <p className="notice">
          This part isn’t private. Your recordings go to Google’s AI so {PARTNER.pinyin} can understand you, and Google may keep
          them to improve its products. Use a made-up name, and leave out anything personal.
        </p>
        {needCode ? (
          <form className="field" onSubmit={submitCode}>
            <label htmlFor="code">Access code</label>
            <input id="code" name="code" autoComplete="off" autoCapitalize="none" required />
            <button type="submit" className="go">
              Save code
            </button>
            {wrongCode && <p role="alert">That code isn’t right. Check it with whoever runs this site.</p>}
          </form>
        ) : (
          <div className="actions">
            <button type="button" className="go" disabled={phase !== "idle"} onClick={() => ask({}, [])}>
              {phase === "waiting" ? `${PARTNER.pinyin} is coming over…` : "Start talking"}
            </button>
          </div>
        )}
        <div className="feedback" role="status">
          {trouble}
        </div>
        <div className="actions end">
          <button type="button" className="quiet" onClick={onNext}>
            Finish without talking
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="column talk-said">
        <h1 tabIndex={-1} className="hidden">
          Talking with {PARTNER.pinyin}
        </h1>
        {now.heard && (
          <p className="you">
            You said: <span className="mixed">{now.heard}</span>
          </p>
        )}
        {now.reply.fix && (
          <div className="fix">
            <p className="mixed">{now.reply.fix.chinese}</p>
            <p>{readAloud(now.reply.fix.chinese)}</p>
            <p>{now.reply.fix.why}</p>
            {voice === "ready" && (
              <button type="button" className="plain" onClick={() => say(now.reply.fix!.chinese, true)}>
                Hear the right way
              </button>
            )}
          </div>
        )}
        <p>
          <strong>{PARTNER.pinyin}:</strong> {now.reply.aside}
        </p>
      </div>
      <div className={phase === "waiting" ? "talk-reply faded" : "talk-reply"}>
        {toSentences(now.reply.chinese).map((words, i) => (
          <Staff key={`${turns.length}-${i}`} words={words} canPlay={voice === "ready"} showMeanings={false} />
        ))}
      </div>
      <div className="column">
        <div className="actions">
          <button type="button" className="plain" disabled={voice !== "ready" || phase === "listening"} onClick={() => say(now.reply.chinese, true)}>
            Hear it slowly
          </button>
          {showEnglish ? (
            <p className="english">{now.reply.english}</p>
          ) : (
            <button type="button" className="quiet" onClick={() => setShowEnglish(true)}>
              Show English
            </button>
          )}
        </div>

        {over ? (
          <>
            {fixes.length > 0 && (
              <section>
                <h2>Worth remembering</h2>
                <ul className="missed">
                  {fixes.map((f, i) => (
                    <li key={i}>
                      <span className="mixed">{f.chinese}</span>
                      <span>{readAloud(f.chinese)}</span>
                      <span>{f.why}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="actions end">
              <button type="button" className="go" onClick={onNext}>
                Finish
              </button>
              <button type="button" className="quiet" disabled={phase !== "idle"} onClick={() => ask({}, [])}>
                Talk again
              </button>
            </div>
          </>
        ) : (
          typing && (
              <form className="field" onSubmit={submitText}>
                <label htmlFor="text">Your answer</label>
                <input id="text" name="text" maxLength={200} autoComplete="off" placeholder="Chinese, pinyin or English" />
                <button type="submit" className="plain" disabled={phase !== "idle"}>
                  Send
                </button>
              </form>
          )
        )}
        <div className="feedback" role="status">
          {trouble}
        </div>
      </div>
      {!over && (
        <>
            <div className="actions answer">
              <button
                type="button"
                className={phase === "listening" ? "go live" : "go"}
                onClick={answer}
                disabled={phase === "opening" || phase === "waiting"}
              >
                <span ref={meter} className="meter" aria-hidden="true" />
                {phase === "listening"
                  ? "Listening. Press when done"
                  : phase === "waiting"
                    ? `${PARTNER.pinyin} is thinking…`
                    : phase === "opening"
                      ? "Opening the microphone"
                      : "Answer"}
              </button>
              {!typing && (
                <button type="button" className="quiet" onClick={() => setTyping(true)}>
                  Type instead
                </button>
              )}
            </div>
          <div className="column">
            <div className="actions">
              <button type="button" className="quiet" onClick={onNext}>
                End the chat
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
