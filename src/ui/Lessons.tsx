import { LESSONS } from "../content/lessons";
import type { Lesson } from "../content/types";
import { finished, type Progress } from "../progress";
import { Flower } from "./marks";
import { Page } from "./Page";

type Props = { progress: Progress; onStart: (lesson: Lesson) => void; onPractise: () => void; onClose: () => void };

export function Lessons({ progress, onStart, onPractise, onClose }: Props) {
  const flowers = progress.flowers.length;
  const again = progress.again.length;
  const done = finished(progress);
  return (
    <Page title="Lessons" onClose={onClose}>
      <div className="column">
        {again > 0 && (
          <section className="again">
            <h2>{again === 1 ? "One phrase is worth another go" : `${again} phrases are worth another go`}</h2>
            <button type="button" className="go" onClick={onPractise}>
              Practise for {Math.max(1, Math.round(again * 0.5))} min
            </button>
          </section>
        )}
        <ul className="contents">
          {LESSONS.map((l) => (
            <li key={l.id}>
              <button type="button" onClick={() => onStart(l)}>
                <strong>{l.title}</strong>
                <span>{progress.place?.lesson === l.id ? "You’re partway through" : l.about}</span>
                {done.includes(l.id) && <Flower />}
              </button>
            </li>
          ))}
        </ul>
        <p className="soft">
          {flowers
            ? `You have ${flowers} red ${flowers === 1 ? "flower" : "flowers"}. They stay, even if you take a month off.`
            : "Finish a lesson to get a red flower, the way children do from their teacher in China."}
        </p>
      </div>
    </Page>
  );
}
