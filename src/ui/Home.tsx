import { LESSONS } from "../content/lessons";
import type { Lesson } from "../content/types";
import { finished, type Progress } from "../progress";
import { Book, Partner } from "./people";
import { UpdateNote } from "./UpdateNote";

export const nextLesson = (p: Progress): Lesson =>
  LESSONS.find((l) => l.id === p.place?.lesson) ?? LESSONS.find((l) => !finished(p).includes(l.id)) ?? LESSONS[0];

type Props = { progress: Progress; onTalk: () => void; onLessons: () => void; onProverb: () => void };

export function Home({ progress, onTalk, onLessons, onProverb }: Props) {
  return (
    <main className="home">
      <h1 className="hidden">Chinese Teacher</h1>
      <button type="button" className="door talk-door" onClick={onTalk}>
        <strong>Free talk</strong>
        <span>Call Xiǎo Lín about anything</span>
        <Partner />
      </button>
      <button type="button" className="door lessons-door" onClick={onLessons}>
        <strong>Lessons</strong>
        <span>Next: {nextLesson(progress).title}</span>
        <Book />
      </button>
      <button type="button" className="story-door" onClick={onProverb}>
        Hear a proverb story
      </button>
      <UpdateNote />
    </main>
  );
}
