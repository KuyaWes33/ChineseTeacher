import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { SceneId } from "../../api/talk";
import { ALL_PHRASES } from "../content/lessons";
import { PROVERBS } from "../content/proverbs";
import { filled, hanziOf, pinyinOf, type Lesson } from "../content/types";
import type { Progress, Stage } from "../progress";
import { CheckStep } from "./CheckStep";
import { Flower } from "./marks";
import { PhraseStep } from "./PhraseStep";
import { Squares } from "./ProverbView";
import { StoryStep } from "./StoryStep";

const STAGE_NAMES: Record<Stage, string> = { watch: "Watch", listen: "Listen", understand: "Understand", talk: "Talk" };
/** The single-file preview has no server behind it, so there is nobody to talk to. */
const CAN_TALK = import.meta.env.MODE !== "page";
/** Loaded when opened, because its pinyin dictionary is as big as the rest of the app. */
const TalkStep = import.meta.env.MODE !== "page" ? lazy(() => import("./TalkStep")) : () => null;

type Props = {
  lesson: Lesson;
  /** When set, only these phrases are practised, whichever lesson they are from. */
  only: string[] | null;
  progress: Progress;
  update: (change: (p: Progress) => Progress) => void;
  onClose: () => void;
  onProverb: (id: string) => void;
};

export function LessonView({ lesson, only, progress, update, onClose, onProverb }: Props) {
  const phrases = only ? ALL_PHRASES.filter((p) => only.includes(p.id)) : lesson.phrases;
  const checks = only ? [] : lesson.checks;
  const count: Record<Stage, number> = { watch: !only && lesson.story ? 1 : 0, listen: phrases.length, understand: checks.length, talk: only || !CAN_TALK ? 0 : 1 };
  const stages = (Object.keys(count) as Stage[]).filter((s) => count[s] > 0);
  const place = !only && progress.place?.lesson === lesson.id ? progress.place : null;
  const resume = place && place.at < (count[place.stage] ?? 0) ? place : null;

  const [stage, setStage] = useState<Stage | "done">(() => resume?.stage ?? stages[0]);
  const [at, setAt] = useState(() => resume?.at ?? 0);
  const [met, setMet] = useState<string[]>([]);
  const [missed, setMissed] = useState<string[]>([]);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    body.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [stage, at]);

  useEffect(() => {
    if (!only) update((p) => ({ ...p, place: stage === "done" ? null : { lesson: lesson.id, stage, at } }));
  }, [stage, at, only, update, lesson.id]);

  function forward(id: string | null, gotIt: boolean) {
    const nowMissed = id === null ? missed : gotIt ? missed.filter((m) => m !== id) : [...new Set([...missed, id])];
    setMissed(nowMissed);
    // Remember trouble spots straight away, so leaving halfway loses nothing.
    if (id !== null) {
      update((p) => ({ ...p, again: gotIt ? p.again.filter((a) => a !== id) : [...new Set([...p.again, id])] }));
    }
    if (stage === "done") return;
    if (at + 1 < count[stage]) return setAt(at + 1);
    const following = stages[stages.indexOf(stage) + 1];
    setAt(0);
    if (following) return setStage(following);
    setStage("done");
    if (!only) update((p) => ({ ...p, flowers: [...p.flowers, { lesson: lesson.id, on: new Date().toISOString() }] }));
  }

  const last = stage !== "done" && at + 1 === count[stage];
  const following = stage !== "done" ? stages[stages.indexOf(stage) + 1] : undefined;
  const nextLabel = (thing: string) =>
    !last ? `Next ${thing}` : following === "listen" ? "On to the phrases" : following === "understand" ? "On to understanding" : following === "talk" ? "On to talking" : "Finish";

  return (
    <main className="lesson">
      <header>
        <div className="bar">
          <strong>{only ? "Another go" : lesson.title}</strong>
          <button type="button" onClick={onClose}>
            {stage === "done" ? "Close" : "Save and close"}
          </button>
        </div>
        {stage !== "done" && (
          <nav aria-label="Parts of this lesson">
            {stages.map((s) => (
              <button
                key={s}
                type="button"
                aria-current={s === stage ? "step" : undefined}
                onClick={() => {
                  setStage(s);
                  setAt(0);
                }}
              >
                {STAGE_NAMES[s]}
                {s === stage && count[s] > 1 && (
                  <span>
                    {at + 1} of {count[s]}
                  </span>
                )}
              </button>
            ))}
          </nav>
        )}
      </header>

      <div className="page" ref={body}>
        {stage === "watch" && lesson.story && <StoryStep story={lesson.story} next={nextLabel("")} onNext={() => forward(null, true)} />}
        {stage === "listen" && (
          <PhraseStep
            key={phrases[at].id}
            phrase={phrases[at]}
            choice={progress.choices[phrases[at].id] ?? null}
            onChoice={(label) => update((p) => ({ ...p, choices: { ...p.choices, [phrases[at].id]: label } }))}
            met={met.includes(phrases[at].id)}
            onMet={() => setMet((m) => [...m, phrases[at].id])}
            next={nextLabel("phrase")}
            onNext={() => forward(only ? phrases[at].id : null, true)}
            onBack={at > 0 ? () => setAt(at - 1) : undefined}
          />
        )}
        {stage === "understand" && (
          <CheckStep
            key={checks[at].id}
            check={checks[at]}
            phrase={lesson.phrases.find((p) => p.id === checks[at].phrase)!}
            next={nextLabel("question")}
            onNext={(right) => forward(checks[at].phrase, right)}
          />
        )}
        {stage === "talk" && (
          <Suspense fallback={<p className="column">Opening…</p>}>
            <TalkStep scene={lesson.id as SceneId} pretend={lesson.pretend} onNext={() => forward(null, true)} />
          </Suspense>
        )}
        {stage === "done" && <Done lesson={lesson} missed={missed} practice={!!only} flowers={progress.flowers.length} onClose={onClose} onProverb={onProverb} />}
      </div>
    </main>
  );
}

function Done({ lesson, missed, practice, flowers, onClose, onProverb }: Pick<Props, "lesson" | "onClose" | "onProverb"> & { missed: string[]; practice: boolean; flowers: number }) {
  const items = ALL_PHRASES.filter((p) => missed.includes(p.id)).map((p) => {
    const { words, english } = p.pick?.first ? filled(p, null) : p;
    return { id: p.id, hanzi: words.map((w) => (w.blank ? "…" : hanziOf([w]))).join(""), says: pinyinOf(words), means: english };
  });
  const saying = practice ? undefined : PROVERBS.find((p) => p.id === lesson.saying);
  return (
    <div className="column done">
      {!practice && <Flower className="stamp" />}
      <h1 tabIndex={-1}>
        {practice ? (items.length ? "Good practice" : "All cleared") : flowers === 1 ? "Your first red flower" : `Red flower number ${flowers}`}
      </h1>
      <p>
        {practice
          ? items.length
            ? "A few are still tricky. They’ll be waiting on the first page."
            : "Nothing left to go back over."
          : lesson.done}
      </p>
      {items.length > 0 && (
        <>
          <h2>Worth another go tomorrow</h2>
          <ul className="missed">
            {items.map((i) => (
              <li key={i.id}>
                <span className="hanzi" lang="zh-Hans">
                  {i.hanzi}
                </span>
                <span className="pinyin">{i.says}</span>
                <span>{i.means}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {saying && (
        <section className="keep">
          <h2>A saying to keep</h2>
          <Squares proverb={saying} />
          <button type="button" className="plain" onClick={() => onProverb(saying.id)}>
            See what it means
          </button>
        </section>
      )}
      <div className="actions end">
        <button type="button" className="go" onClick={onClose}>
          Back to the first page
        </button>
      </div>
    </div>
  );
}
