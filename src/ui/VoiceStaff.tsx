import { useEffect, useRef } from "react";
import type { Call } from "../talk/call";
import { pitchOf, rmsOf, windowSize } from "../tone/pitch";

const STEP = 3;
/** Semitones between two printed lines. */
const SPREAD = 3.5;
type Dot = { you: number | null; her: number | null };

/**
 * Both voices written on the staff as they happen: hers in printed green, the learner's in blue pen.
 * It shows the tune of each voice and that the app is listening. It doesn't mark anyone.
 */
export function VoiceStaff({ call }: { call: Call }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const g = el.getContext("2d")!;
    const css = getComputedStyle(el);
    const ink = { her: css.getPropertyValue("--print"), you: css.getPropertyValue("--pen") };
    const middle: { her: number | null; you: number | null } = { her: null, you: null };
    const dots: Dot[] = [];
    const sound = new Float32Array(4096);
    let frame = 0;
    let last = 0;

    const heightOf = (who: "you" | "her", tap: AnalyserNode): number | null => {
      tap.getFloatTimeDomainData(sound);
      const size = Math.min(windowSize(tap.context.sampleRate), sound.length);
      const piece = sound.slice(sound.length - size);
      if (rmsOf(piece) < 0.006) return null;
      const st = pitchOf(piece, tap.context.sampleRate);
      if (st === null) return null;
      middle[who] = middle[who] === null ? st : middle[who] * 0.98 + st * 0.02;
      return Math.max(-0.2, Math.min(4.2, 2 + (st - middle[who]) / SPREAD));
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const voices = call.voices();
      if (!voices || now - last < 33) return;
      last = now;
      const talking = call.talking();
      // While she talks, the microphone may still pick her up, so only one pen writes at a time.
      dots.push({ her: talking ? heightOf("her", voices.her) : null, you: talking ? null : heightOf("you", voices.you) });

      const scale = devicePixelRatio || 1;
      const { clientWidth: w, clientHeight: h } = el;
      if (el.width !== Math.round(w * scale)) el.width = Math.round(w * scale);
      if (el.height !== Math.round(h * scale)) el.height = Math.round(h * scale);
      while (dots.length * STEP > w * 0.82) dots.shift();
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.clearRect(0, 0, w, h);
      g.lineCap = g.lineJoin = "round";
      for (const who of ["her", "you"] as const) {
        g.strokeStyle = ink[who];
        g.lineWidth = who === "her" ? 9 : 5;
        g.beginPath();
        let down = false;
        dots.forEach((d, i) => {
          const y = d[who];
          if (y === null) return void (down = false);
          const px = i * STEP + 10;
          const py = ((14 + (4 - y) * 18) / 100) * h;
          if (down) g.lineTo(px, py);
          else g.moveTo(px, py), g.lineTo(px + 0.1, py);
          down = true;
        });
        g.stroke();
      }
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [call]);

  return (
    <div className="staff-tones voice-staff" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
