import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Fix, Line, SceneId } from "../../api/talk";
import { hush, say, useVoice } from "../audio/say";
import { PARTNER } from "../content/talk";
import { startCall, type Call, type CallProblem } from "../talk/call";
import { getRecap, hasCode, setCode } from "../talk/send";
import { readAloud, withPinyin } from "../talk/words";
import { TurnsStep } from "./TurnsStep";
import { VoiceStaff } from "./VoiceStaff";

const PROBLEMS: Record<Exclude<CallProblem, "code">, string> = {
  setup: "Calls aren’t set up on this site yet, or Google refused the key. The README explains how to add it.",
  busy: "The AI service is busy or you’re offline. Wait a moment, then call again.",
  limit: "The free calling time is used up for now. Try again later, or take turns instead.",
  bad: "Something went wrong starting the call. Call again.",
  blocked: "The microphone is blocked. Allow it for this page in your browser, then call again.",
  missing: "No microphone found. Plug one in, then call again.",
  unsupported: "The call couldn’t connect. Call again, or take turns instead.",
  dropped: "The call was cut off. You can call again.",
};

type View = "start" | "calling" | "call" | "recap" | "turns";

export default function TalkStep({ scene, pretend, onNext }: { scene: SceneId; pretend: string; onNext: () => void }) {
  const [view, setView] = useState<View>("start");
  const [needCode, setNeedCode] = useState(!hasCode());
  const [wrongCode, setWrongCode] = useState(false);
  const [problem, setProblem] = useState<{ kind: keyof typeof PROBLEMS; detail: string } | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [call, setCall] = useState<Call | null>(null);
  const current = useRef<Call | null>(null);

  useEffect(() => {
    const leave = () => {
      const c = current.current;
      current.current = null;
      c?.end();
    };
    addEventListener("pagehide", leave);
    return () => {
      removeEventListener("pagehide", leave);
      leave();
    };
  }, []);

  const askCode = () => {
    setWrongCode(true);
    setNeedCode(true);
    setView("start");
  };

  function dial() {
    if (current.current) return;
    hush();
    setProblem(null);
    setLines([]);
    setView("calling");
    let said: Line[] = [];
    const c: Call = startCall(scene, {
      onLines: (l) => {
        said = l;
        setLines(l);
      },
      onReady: () => setView("call"),
      onEnd: (why, detail) => {
        // Cleared first when the learner leaves the page, so nothing more is shown.
        if (current.current !== c) return;
        current.current = null;
        setCall(null);
        if (why === "code") return askCode();
        if (why) setProblem({ kind: why, detail });
        setView(said.some((l) => l.who === "you") ? "recap" : "start");
      },
    });
    current.current = c;
    setCall(c);
  }

  function submitCode(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const typed = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    if (!typed) return;
    setCode(typed);
    setWrongCode(false);
    setNeedCode(false);
  }

  const trouble = problem && (
    <div role="alert">
      <p>{PROBLEMS[problem.kind]}</p>
      {problem.detail && <p className="soft">What the service said: {problem.detail}</p>}
    </div>
  );

  if (view === "turns") return <TurnsStep scene={scene} onNext={onNext} onWrongCode={askCode} />;
  if (view === "recap") return <Recap lines={lines} trouble={trouble} onAgain={dial} onNext={onNext} />;
  if (call && view === "call") return <OnCall call={call} lines={lines} />;

  return (
    <div className="column">
      <h1 tabIndex={-1}>Talk with {PARTNER.pinyin}, live</h1>
      <p>
        {pretend.replace("{her}", PARTNER.pinyin)} Talk in Chinese or English, and {PARTNER.pinyin} talks back. You can
        interrupt, joke, or say you’re lost. Headphones help.
      </p>
      <p className="notice">
        This part isn’t private. Your voice goes to Google’s AI, and Google may keep it to improve its products. Use a made-up
        name, and leave out anything personal.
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
          <button type="button" className="go" disabled={view === "calling"} onClick={dial}>
            {view === "calling" ? "Calling…" : `Call ${PARTNER.pinyin}`}
          </button>
          {view === "calling" ? (
            <button type="button" className="quiet" onClick={() => call?.end()}>
              Cancel
            </button>
          ) : (
            <button type="button" className="quiet" onClick={() => setView("turns")}>
              Take turns instead
            </button>
          )}
        </div>
      )}
      <div className="feedback">{trouble}</div>
      <div className="actions end">
        <button type="button" className="quiet" onClick={onNext}>
          Finish without talking
        </button>
      </div>
    </div>
  );
}

function OnCall({ call, lines }: { call: Call; lines: Line[] }) {
  const [talking, setTalking] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setTalking(call.talking()), 120);
    return () => clearInterval(t);
  }, [call]);
  const shown = lines.slice(-2);

  return (
    <>
      <div className="column">
        <h1 tabIndex={-1} className="call-status">
          {talking ? `${PARTNER.pinyin} is talking` : lines.length ? "Your turn. Just talk" : `${PARTNER.pinyin} is picking up…`}
        </h1>
      </div>
      <VoiceStaff call={call} />
      <div className="column captions">
        {shown.map((l, i) => (
          <p key={lines.length - shown.length + i} className={l.who === "you" ? "you" : "hers"}>
            <span className="hidden">{l.who === "you" ? "You: " : `${PARTNER.pinyin}: `}</span>
            <Annotated text={l.text} />
          </p>
        ))}
      </div>
      <div className="actions answer">
        <button type="button" className="go" onClick={call.end}>
          End call
        </button>
        <button type="button" className="plain" onClick={() => call.nudge("They didn't follow. Say your last Mandarin again, much more slowly, and what it means in English.")}>
          Slower
        </button>
        <button type="button" className="plain" onClick={() => call.nudge("They are stuck. In English, tell them what they could say now, then say that Mandarin slowly so they can copy it.")}>
          I’m stuck
        </button>
      </div>
    </>
  );
}

/** Chinese with its pinyin above, and English left alone. */
function Annotated({ text }: { text: string }) {
  return withPinyin(text).map((p, i) =>
    p.pinyin === undefined ? (
      <span key={i}>{p.text}</span>
    ) : (
      <ruby key={i} lang="zh-Hans">
        {p.text}
        <rt>{p.pinyin}</rt>
      </ruby>
    ),
  );
}

function Recap({ lines, trouble, onAgain, onNext }: { lines: Line[]; trouble: React.ReactNode; onAgain: () => void; onNext: () => void }) {
  const voice = useVoice();
  const [fixes, setFixes] = useState<Fix[] | "looking" | "none">("looking");
  useEffect(() => {
    let here = true;
    getRecap(lines).then(
      (f) => here && setFixes(f),
      () => here && setFixes("none"),
    );
    return () => {
      here = false;
      hush();
    };
  }, [lines]);

  return (
    <div className="column">
      <h1 tabIndex={-1}>You just had a conversation in Chinese</h1>
      {trouble}
      <section aria-live="polite">
        {fixes === "looking" ? (
          <p>Looking back over your call…</p>
        ) : fixes === "none" ? (
          <p>The notes from this call couldn’t be written this time.</p>
        ) : fixes.length === 0 ? (
          <p>Nothing to fix this time.</p>
        ) : (
          <>
            <h2>Worth remembering</h2>
            <ul className="missed">
              {fixes.map((f, i) => (
                <li key={i}>
                  <span className="mixed">{f.chinese}</span>
                  <span>{readAloud(f.chinese)}</span>
                  {voice === "ready" && (
                    <button type="button" className="quiet" onClick={() => say(f.chinese, true)}>
                      Hear it
                    </button>
                  )}
                  <span className="why">{f.why}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <div className="actions end">
        <button type="button" className="go" onClick={onNext}>
          Finish
        </button>
        <button type="button" className="quiet" onClick={onAgain}>
          Call again
        </button>
      </div>
    </div>
  );
}
