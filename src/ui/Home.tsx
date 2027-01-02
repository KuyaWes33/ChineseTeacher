import { COMING, LESSONS } from "../content/lessons";
import { todays } from "../content/proverbs";
import type { Lesson } from "../content/types";
import type { Progress } from "../progress";
import { Flower } from "./marks";
import { Squares } from "./ProverbView";
import { Staff } from "./Staff";

const BOXES = 10;

type Props = { progress: Progress; onStart: (lesson: Lesson) => void; onPractise: () => void; onProverb: (id: string) => void };

export function Home({ progress, onStart, onPractise, onProverb }: Props) {
  const flowers = progress.flowers.length;
  const boxes = Math.max(BOXES, Math.ceil((flowers + 1) / 5) * 5);
  const again = progress.again.length;
  const finished = (l: Lesson) => progress.flowers.some((f) => f.lesson === l.id);
  const open = LESSONS.find((l) => l.id === progress.place?.lesson);
  const next = open ?? LESSONS.find((l) => !finished(l)) ?? LESSONS[0];
  const proverb = todays();

  return (
    <main className="home">
      <section className="cover">
        <div className="cover-text">
          <h1>Chinese Teacher</h1>
          <p>Short phrases for real conversations. Hear them, say them out loud, and get used to answering.</p>
        </div>
        <Staff words={LESSONS[0].phrases[0].words} showMeanings={false} draw />
        <div className="cover-text">
          <button type="button" className="go" onClick={() => onStart(next)}>
            {open ? "Carry on with" : finished(next) ? "Repeat" : "Start"} “{next.title}”
          </button>
        </div>
      </section>

      <div className="inside">
        {again > 0 && (
          <section className="again">
            <h2>{again === 1 ? "One thing is worth another go" : `${again} things are worth another go`}</h2>
            <p>These gave you trouble last time. It takes about {Math.max(1, Math.round(again * 0.5))} min.</p>
            <button type="button" className="go" onClick={onPractise}>
              Practise {again === 1 ? "it" : "them"} now
            </button>
          </section>
        )}

        <section>
          <h2>Lessons</h2>
          <ul className="contents">
            {LESSONS.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => onStart(l)}>
                  <strong>{l.title}</strong>
                  <span>{l.about}</span>
                  {finished(l) && <Flower />}
                </button>
              </li>
            ))}
            {COMING.map((c) => (
              <li key={c.title} className="later">
                <strong>{c.title}</strong>
                <span>{c.about}. Not written yet.</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="keep">
          <h2>Today’s proverb</h2>
          <Squares proverb={proverb} />
          <button type="button" className="plain" onClick={() => onProverb(proverb.id)}>
            Find out what it means
          </button>
        </section>

        <section>
          <h2>Your red flowers</h2>
          <p>
            {flowers
              ? `You have ${flowers}. They stay here, even if you take a month off.`
              : "Chinese teachers give a little red flower for good work. Finish a lesson and your first one goes here."}
          </p>
          <ul className="boxes" aria-label={`${flowers} flowers collected`}>
            {Array.from({ length: boxes }, (_, i) => (
              <li key={i}>{i < flowers && <Flower />}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
