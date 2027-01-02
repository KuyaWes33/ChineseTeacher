import { useEffect, useRef } from "react";
import { readNews, useUpdate } from "../phone";

/** Pops up when there is a newer version, with what has changed. Only the first page shows it, so it never interrupts. */
export function UpdateNote() {
  const update = useUpdate();
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (update && !box.current?.open) box.current?.showModal();
  }, [update]);
  if (!update) return null;
  const items = update.news.flatMap((n) => n.items);
  return (
    <dialog ref={box} className="update" aria-labelledby="update-title" onCancel={(e) => e.preventDefault()}>
      <h2 id="update-title">{update.start ? "There’s an update" : "What’s new"}</h2>
      {items.length ? (
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : (
        <p>Small fixes. Nothing you need to learn again.</p>
      )}
      <button type="button" className="go" onClick={readNews}>
        {update.start ? "Update now" : "Got it"}
      </button>
    </dialog>
  );
}
