import { StrictMode, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { meeting } from "./content/meeting";
import { load, save, type Progress } from "./progress";
import { Home } from "./ui/Home";
import { LessonView } from "./ui/LessonView";
import "./style.css";

function App() {
  const [progress, setProgress] = useState(load);
  const [open, setOpen] = useState<{ only: string[] | null } | null>(null);
  const update = useCallback((change: (p: Progress) => Progress) => {
    // Read what is stored first, so two open tabs don't undo each other.
    const next = change(load());
    save(next);
    setProgress(next);
  }, []);
  const show = (next: { only: string[] | null } | null) => {
    setOpen(next);
    window.scrollTo(0, 0);
  };

  return open ? (
    <LessonView lesson={meeting} only={open.only} progress={progress} update={update} onClose={() => show(null)} />
  ) : (
    <Home progress={progress} onStart={() => show({ only: null })} onPractise={() => show({ only: progress.again })} />
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
