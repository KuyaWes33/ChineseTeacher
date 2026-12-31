import { useEffect, useRef, useState } from "react";
import { record, type MicProblem, type Recording } from "../audio/mic";
import { hush, say, useVoice } from "../audio/say";
import type { Drill } from "../content/types";
import { advise } from "../tone/advice";
import { judge, type Verdict, type VoiceRange } from "../tone/judge";
import { Tick } from "./marks";
import { Staff } from "./Staff";

type Props = {
  drill: Drill;
  range: VoiceRange | null;
  onPitches: (p: number[]) => void;
  next: string;
  /** `null` when the learner moved on without trying. */
  onNext: (gotIt: boolean | null) => void;
};

export function DrillStep({ drill, range, onPitches, next, onNext }: Props) {
  const voice = useVoice();
  const [phase, setPhase] = useState<"idle" | "opening" | "listening">("idle");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [problem, setProblem] = useState<MicProblem | null>(null);
  const [take, setTake] = useState(0);
  const [gotIt, setGotIt] = useState(false);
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

  const text = drill.syllables.map((s) => s.hanzi).join("");
  const tones = drill.syllables.map((s) => s.tone);

  async function listen() {
    if (phase === "listening") return rec.current?.stop();
    if (phase === "opening") return;
    hush();
    setProblem(null);
    setVerdict(null);
    setPhase("opening");
    try {
      const r = await record((level) => meter.current?.style.setProperty("--level", level.toFixed(2)));
      rec.current = r;
      if (!alive.current) return r.cancel();
      setPhase("listening");
      const got = await r.done;
      if (!got || !alive.current) return;
      const v = judge(got.samples, got.sampleRate, tones, range);
      if (v.kind === "heard") {
        onPitches(v.pitches);
        if (v.ok) setGotIt(true);
      }
      setVerdict(v);
      setTake((n) => n + 1);
    } catch (e) {
      if (alive.current) setProblem(e === "missing" ? "missing" : "blocked");
    } finally {
      if (alive.current) setPhase("idle");
    }
  }

  const heard = verdict?.kind === "heard" ? verdict.syllables : null;
  const advice = heard && advise(heard, drill.syllables.map((s) => s.pinyin));

  return (
    <>
      <div className="column">
        <h1 tabIndex={-1}>{drill.aim}</h1>
      </div>
      <Staff key={take} words={[{ syllables: drill.syllables, meaning: drill.meaning }]} heard={heard} canPlay={false} large />
      <div className="column">
        <div className="actions">
          <button type="button" className={phase === "listening" ? "go live" : "go"} onClick={listen} disabled={phase === "opening"}>
            <span ref={meter} className="meter" aria-hidden="true" />
            {phase === "listening" ? "Say it now" : phase === "opening" ? "Opening the microphone" : take ? "Say it again" : "Say it"}
          </button>
          {voice !== "none" && (
            <button type="button" className="plain" disabled={voice !== "ready" || phase !== "idle"} onClick={() => say(text, true)}>
              Hear it
            </button>
          )}
        </div>

        <div className="feedback" role="status">
          {heard && !advice && (
            <p className="red">
              <Tick />
              <span>
                <strong>That’s it.</strong> Your blue line follows the green one.
              </span>
            </p>
          )}
          {advice && (
            <p className="red">
              <span>
                <strong>{advice.head}.</strong> {advice.tip}
              </span>
            </p>
          )}
          {verdict?.kind === "unclear" && (
            <p>
              {verdict.reason === "silent"
                ? "I couldn’t hear you. Move closer to the microphone and try again."
                : "That was too short to follow. Say it a little slower and longer."}
            </p>
          )}
          {problem === "blocked" && (
            <p>
              The microphone is blocked. Allow it for this page in your browser, then press “Say it” again. If you opened
              this inside another app, open it in Chrome, Edge or Safari instead.
            </p>
          )}
          {problem === "missing" && <p>No microphone found. Plug one in, then press “Say it” again.</p>}
          {!verdict && !problem && take === 0 && phase === "idle" && (
            <p className="soft">Your voice is checked on this device. It’s never saved or sent anywhere.</p>
          )}
        </div>

        <div className="actions end">
          <button type="button" className={gotIt ? "go" : "quiet"} onClick={() => onNext(take ? gotIt : null)}>
            {gotIt ? next : "Move on for now"}
          </button>
        </div>
      </div>
    </>
  );
}
