import type { FormEvent } from "react";
import { setCode } from "../talk/send";

/** Asks for the access code, which keeps strangers from using up the AI. */
export function CodeForm({ wrong, onSaved }: { wrong: boolean; onSaved: () => void }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const typed = String(new FormData(e.currentTarget).get("code") ?? "").trim();
    if (!typed) return;
    setCode(typed);
    onSaved();
  }
  return (
    <form className="field" onSubmit={submit}>
      <label htmlFor="code">Access code</label>
      <input id="code" name="code" autoComplete="off" autoCapitalize="none" required />
      <button type="submit" className="go">
        Save code
      </button>
      {wrong && <p role="alert">That code isn’t right. Check it with whoever runs this site.</p>}
    </form>
  );
}
