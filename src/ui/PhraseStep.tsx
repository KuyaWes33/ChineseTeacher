import { hush, say, useVoice } from "../audio/say";
import { COUNTRIES, countryWord } from "../content/countries";
import { hanziOf, type Phrase, type Word } from "../content/types";
import { Staff } from "./Staff";
import { useEffect } from "react";

type Props = {
  phrase: Phrase;
  country: string | null;
  onCountry: (name: string) => void;
  next: string;
  onNext: () => void;
  onBack?: () => void;
};

export function withCountry(phrase: Phrase, country: string | null): Word[] {
  if (!phrase.pickCountry || !country) return phrase.words;
  return phrase.words.map((w) => (w.blank ? countryWord(country) : w));
}

export function PhraseStep({ phrase, country, onCountry, next, onNext, onBack }: Props) {
  const voice = useVoice();
  const words = withCountry(phrase, country);
  const text = hanziOf(words);
  useEffect(() => hush, [phrase.id]);

  return (
    <>
      <div className="column">
        <h1 tabIndex={-1}>{phrase.pickCountry && country ? `I’m from ${/^United/.test(country) || country === "Philippines" ? "the " : ""}${country}` : phrase.english}</h1>
      </div>
      <Staff words={words} canPlay={voice === "ready"} />
      <div className="column">
        {phrase.pickCountry && (
          <p className="field">
            <label htmlFor="country">Your country</label>
            <select id="country" value={country ?? ""} onChange={(e) => onCountry(e.target.value)}>
              <option value="" disabled>
                Choose one
              </option>
              {COUNTRIES.map((c) => (
                <option key={c.english}>{c.english}</option>
              ))}
            </select>
          </p>
        )}
        {voice === "none" ? (
          <p className="notice">
            This device has no Chinese voice, so there’s no sound to copy yet. Try Chrome or Edge, or add Chinese in your
            device’s text-to-speech settings.
          </p>
        ) : (
          <div className="actions">
            <button type="button" className="plain" disabled={voice !== "ready"} onClick={() => say(text)}>
              Hear it
            </button>
            <button type="button" className="plain" disabled={voice !== "ready"} onClick={() => say(text, true)}>
              Hear it slowly
            </button>
          </div>
        )}
        <p className="note">{phrase.note}</p>
        <div className="actions end">
          <button type="button" className="go" onClick={onNext}>
            {next}
          </button>
          {onBack && (
            <button type="button" className="quiet" onClick={onBack}>
              Back
            </button>
          )}
        </div>
      </div>
    </>
  );
}
