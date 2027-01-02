import { StrictMode, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { LESSONS } from "./content/lessons";
import type { Lesson } from "./content/types";
import { load, save, type Progress } from "./progress";
import { Home } from "./ui/Home";
import { LessonView } from "./ui/LessonView";
import { ProverbView } from "./ui/ProverbView";
import "./style.css";

type Open = { lesson: Lesson; only: string[] | null } | { proverb: string };

function App() {
  const [progress, setProgress] = useState(load);
  const [open, setOpen] = useState<Open | null>(null);
  const update = useCallback((change: (p: Progress) => Progress) => {
    // Read what is stored first, so two open tabs don't undo each other.
    const next = change(load());
    save(next);
    setProgress(next);
  }, []);
  const show = (next: Open | null) => {
    setOpen(next);
    window.scrollTo(0, 0);
  };

  const onProverb = (proverb: string) => show({ proverb });
  if (!open) {
    return (
      <Home
        progress={progress}
        onStart={(lesson) => show({ lesson, only: null })}
        onPractise={() => show({ lesson: LESSONS[0], only: progress.again })}
        onProverb={onProverb}
      />
    );
  }
  if ("proverb" in open) return <ProverbView start={open.proverb} progress={progress} update={update} onClose={() => show(null)} />;
  return <LessonView {...open} progress={progress} update={update} onClose={() => show(null)} onProverb={onProverb} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
