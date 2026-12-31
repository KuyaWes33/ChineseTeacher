import { useVoice } from "../audio/say";
import { COMING, meeting } from "../content/meeting";
import type { Progress } from "../progress";
import { Flower } from "./marks";
import { Staff } from "./Staff";

const BOXES = 10;

export function Home({ progress, onStart, onPractise }: { progress: Progress; onStart: () => void; onPractise: () => void }) {
  const voice = useVoice();
  const flowers = progress.flowers.length;
  const boxes = Math.max(BOXES, Math.ceil((flowers + 1) / 5) * 5);
  const again = progress.again.length;

  return (
    <main className="home">
      <section className="cover">
        <div className="cover-text">
          <h1>Chinese Teacher</h1>
          <p>Short phrases for real conversations. Hear them, say them out loud, and see how your tones land.</p>
        </div>
        <Staff words={meeting.phrases[0].words} canPlay={voice === "ready"} showMeanings={false} draw />
        <div className="cover-text">
          <button type="button" className="go" onClick={onStart}>
            {progress.place ? "Carry on with" : flowers ? "Repeat" : "Start"} “{meeting.title}”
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
            <li>
              <button type="button" onClick={onStart}>
                <strong>{meeting.title}</strong>
                <span>{meeting.about}</span>
              </button>
            </li>
            {COMING.map((c) => (
              <li key={c.title} className="later">
                <strong>{c.title}</strong>
                <span>{c.about}. Not written yet.</span>
              </li>
            ))}
          </ul>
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
