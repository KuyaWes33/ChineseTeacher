import { useEffect, useRef, useState } from "react";
import { lineId } from "../audio/lines";
import { hush, say, useSpeaking } from "../audio/say";
import { hanziOf, type Actor, type Lesson, type Scene } from "../content/types";
import { Drawing } from "./drawings";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const WHO: Record<Actor, string> = { you: "You", waiter: "Waiter", auntie: "Auntie", driver: "Driver", seller: "Seller" };

/** A lesson's opening story, told one picture at a time. */
export function StoryStep({ story, next, onNext }: { story: NonNullable<Lesson["story"]>; next: string; onNext: () => void }) {
  const { scenes } = story;
  const [at, setAt] = useState(0);
  /** How many lines of this picture have been said, so a joke isn't given away. */
  const [said, setSaid] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [english, setEnglish] = useState(true);
  const run = useRef(0);
  const scene = scenes[at];
  const ended = at === scenes.length - 1 && said >= scene.lines.length && !playing;

  const halt = () => {
    run.current++;
    hush();
    setPlaying(false);
  };
  useEffect(
    () => () => {
      run.current++;
      hush();
    },
    [],
  );

  async function play(from: number, line = 0) {
    halt();
    const mine = run.current;
    const going = () => run.current === mine;
    setPlaying(true);
    for (let s = from; s < scenes.length; s++) {
      setAt(s);
      const first = s === from ? line : 0;
      setSaid(first);
      if (s !== from) await wait(700);
      for (let l = first; l < scenes[s].lines.length; l++) {
        if (!going()) return;
        setSaid(l + 1);
        const { words, who } = scenes[s].lines[l];
        await say(hanziOf(words), false, who);
        await wait(550);
      }
      // A little longer where there is something to read.
      await wait(scenes[s].note ? 2600 : 500);
      if (!going()) return;
    }
    setPlaying(false);
  }

  const turnTo = (s: number) => {
    halt();
    setAt(s);
    setSaid(scenes[s].lines.length);
  };

  return (
    <div className="story">
      <div className="story-picture">
        <h1 tabIndex={-1}>{story.title}</h1>
        <p>Just watch and listen. You don’t need to catch every word.</p>
        <Drawing id={scene.picture} />
        <p className="soft">
          Picture {at + 1} of {scenes.length}
        </p>
        <div className="actions">
          {ended ? (
            <>
              <button type="button" className="go" onClick={onNext}>
                {next}
              </button>
              <button type="button" className="plain" onClick={() => play(0)}>
                Watch again
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="go"
                onClick={() => (playing ? halt() : said >= scene.lines.length ? play(at + 1) : play(at, said))}
              >
                {playing ? "Pause" : at || said ? "Carry on" : "Play the story"}
              </button>
              {at < scenes.length - 1 && (
                <button type="button" className="plain" onClick={() => turnTo(at + 1)}>
                  Next picture
                </button>
              )}
            </>
          )}
          {at > 0 && !ended && (
            <button type="button" className="quiet" onClick={() => turnTo(at - 1)}>
              Back
            </button>
          )}
          <button type="button" className="quiet" onClick={() => setEnglish(!english)}>
            {english ? "Hide the English" : "Show the English"}
          </button>
        </div>
      </div>
      <div className="story-words">
        <ul className="script">
          {scene.lines.map((l, i) => (
            <ScriptLine
              key={`${at}-${i}`}
              line={l}
              english={english}
              hidden={i >= said}
              onHear={() => {
                halt();
                void say(hanziOf(l.words), true, l.who);
              }}
            />
          ))}
        </ul>
        {scene.note && said >= scene.lines.length && <p className="note">{scene.note}</p>}
      </div>
    </div>
  );
}

function ScriptLine({ line, english, hidden, onHear }: { line: Scene["lines"][number]; english: boolean; hidden: boolean; onHear: () => void }) {
  const speaking = useSpeaking();
  const on = !hidden && speaking?.id === lineId(hanziOf(line.words), line.who) ? speaking.syllable : -1;
  let n = 0;
  return (
    <li className={`${line.who}-line${hidden ? " unsaid" : ""}`}>
      <button type="button" onClick={onHear} disabled={hidden} title="Hear it slowly">
        <span className="who">{WHO[line.who]}</span>
        <span className="script-words" lang="zh-Hans">
          {line.words.map((w, i) => (
            <span key={i} className="script-word">
              {w.syllables.map((s, k) => (
                <span key={k} className={n++ === on ? "syllable lit" : "syllable"}>
                  <span className="pinyin">{s.pinyin}</span>
                  <span className="hanzi">{s.hanzi}</span>
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className={english ? "said-english" : "said-english unsaid"}>{line.english}</span>
      </button>
    </li>
  );
}
