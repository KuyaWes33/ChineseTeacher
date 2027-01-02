import { lazy, StrictMode, Suspense, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { LESSONS } from "./content/lessons";
import type { Lesson } from "./content/types";
import { installed, watchForUpdates } from "./phone";
import { finished, load, save, type Progress } from "./progress";
import { Home } from "./ui/Home";
import { Install } from "./ui/Install";
import { Lessons } from "./ui/Lessons";
import { LessonView } from "./ui/LessonView";
import { Page } from "./ui/Page";
import "./style.css";

// Opened separately, because their pinyin dictionary is as big as the rest of the app.
const TalkStep = lazy(() => import("./ui/TalkStep"));
const ProverbView = lazy(() => import("./ui/ProverbView"));

type Open = "talk" | "lessons" | { lesson: Lesson; only: string[] | null } | { proverb: string | null };

/** The pages on top of the first one. The phone's own back button closes the top page. */
function usePages() {
  const [pages, setPages] = useState<Open[]>([]);
  useEffect(() => {
    history.replaceState({ depth: 0 }, "");
    const back = (e: PopStateEvent) => setPages((p) => p.slice(0, e.state?.depth ?? 0));
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  const top = pages.at(-1);
  useEffect(() => void window.scrollTo(0, 0), [top]);
  return {
    top,
    open: (page: Open) => {
      history.pushState({ depth: pages.length + 1 }, "");
      setPages([...pages, page]);
    },
    /** Opens a page in place of this one. */
    swap: (page: Open) => setPages([...pages.slice(0, -1), page]),
    close: () => history.back(),
  };
}

function App() {
  const [progress, setProgress] = useState(load);
  const { top, open, swap, close } = usePages();
  const update = useCallback((change: (p: Progress) => Progress) => {
    // Read what is stored first, so nothing saved elsewhere is undone.
    const next = change(load());
    save(next);
    setProgress(next);
  }, []);

  if (!top) return <Home progress={progress} onTalk={() => open("talk")} onLessons={() => open("lessons")} onProverb={() => open({ proverb: null })} />;
  if (top === "lessons") {
    return (
      <Lessons
        progress={progress}
        onStart={(lesson) => open({ lesson, only: null })}
        onPractise={() => open({ lesson: LESSONS[0], only: progress.again })}
        onClose={close}
      />
    );
  }
  if (top === "talk") {
    return (
      <Page title="Free talk" onClose={close}>
        <Suspense fallback={<p className="column">Opening…</p>}>
          <TalkStep
            scene="free"
            done={finished(progress)}
            pretend="There’s no script. Talk about your day, food, music or travel, or ask anything about Chinese."
            onNext={close}
          />
        </Suspense>
      </Page>
    );
  }
  if ("proverb" in top) {
    return (
      <Page title="Proverb stories" onClose={close}>
        <Suspense fallback={<p className="column">Opening…</p>}>
          <ProverbView start={top.proverb} progress={progress} update={update} />
        </Suspense>
      </Page>
    );
  }
  return <LessonView {...top} progress={progress} update={update} onClose={close} onProverb={(proverb) => swap({ proverb })} />;
}

void watchForUpdates();
createRoot(document.getElementById("root")!).render(
  <StrictMode>{installed() || import.meta.env.DEV ? <App /> : <Install />}</StrictMode>,
);
