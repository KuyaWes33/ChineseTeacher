// Records the lesson voices with Gemini, a few minutes of reading at a time, then cuts the take into one
// small file per line. Run `npm run voice` after adding Chinese to src/content. It only records what is missing.
// To record a line again, take it out of src/audio/clips.json first.
// Needs GEMINI_API_KEY in your terminal, and ffmpeg. The free plan allows about ten takes a day.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const MODEL = process.env.VOICE_MODEL ?? "gemini-3.8-flash-tts";
const RATE = 24_000;
// Smaller takes are worth trying when Google refuses a list.
const PER_TAKE = Number(process.env.VOICE_SIZE ?? 30);
const DIR = "public/voice";
const LIST = "src/audio/clips.json";
const TAKES = process.env.VOICE_TAKES ?? "node_modules/.voice-takes";
/** Leda is also Xiǎo Lín's voice on calls. */
const VOICES = { teacher: "Leda", you: "Aoede", waiter: "Puck", auntie: "Gacrux", driver: "Charon", seller: "Fenrir" };
const TEACHER = "a warm, patient Mandarin teacher with a standard mainland accent, reading a list for beginners: each item clear, natural and a little slow, calm statement intonation with exact tones, a full two-second silence after every item";
const ACTORS = {
  you: "a lively young woman in a comedy for beginners learning Mandarin, speaking slowly, every syllable clear and separate, standard Mandarin, big feelings that fit the words",
  waiter: "a cheerful noodle-shop waiter in a comedy for beginners learning Mandarin, friendly and a little cheeky, never shouting, speaking slowly, every syllable with its exact dictionary tone",
  auntie: "a friendly, nosy Chinese auntie in her sixties in a comedy for beginners learning Mandarin, standard Mandarin, speaking slowly and clearly, every syllable with its exact dictionary tone",
  driver: "a calm, cheerful taxi driver in a comedy for beginners learning Mandarin, standard Mandarin, speaking slowly and clearly, every syllable with its exact dictionary tone",
  seller: "a cheeky market seller in a comedy for beginners learning Mandarin, standard Mandarin, keen but never shouting, speaking slowly and clearly, every syllable with its exact dictionary tone",
};

const vite = await createServer({ server: { middlewareMode: true }, logLevel: "error", optimizeDeps: { noDiscovery: true } });
const { LINES } = await vite.ssrLoadModule("/src/audio/lines.ts");
await vite.close();

let clips = {};
try {
  clips = JSON.parse(readFileSync(LIST, "utf8"));
} catch {
  // First run.
}
const save = () => writeFileSync(LIST, `{\n${LINES.filter((l) => clips[l.id]).map((l) => `  ${JSON.stringify(l.id)}: ${JSON.stringify(clips[l.id])}`).join(",\n")}\n}\n`);

const syllables = (text) => text.match(/\p{Script=Han}/gu).length;

/** One take, kept on disk so a failed cut doesn't cost another. */
async function read(reader, lines) {
  // The 3.8 voices take their directions separately. Older ones, with their own daily allowance, read them above the list.
  const older = !MODEL.startsWith("gemini-3.8");
  const text = lines.map((l) => (/[。！？]$/.test(l.text) ? l.text : `${l.text}。`)).join(older ? "\n\n[long pause]\n\n" : "\n\n<long pause>\n\n");
  const name = `${TAKES}/${reader}-${createHash("sha1").update(MODEL + (ACTORS[reader] ?? TEACHER) + text).digest("hex").slice(0, 12)}.pcm`;
  try {
    return readFileSync(name);
  } catch {
    // Not recorded yet.
  }
  const style = ACTORS[reader] ? `${ACTORS[reader]}, a full two-second silence after every line` : TEACHER;
  const pcm = older ? await askOlder(reader, `Read this list aloud as ${style}.\n\n${text}`) : await ask(reader, text, style);
  mkdirSync(TAKES, { recursive: true });
  writeFileSync(name, pcm);
  return pcm;
}

const post = async (path, body) => {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(170_000),
  });
  const data = await res.json();
  return [data, () => Error(`${res.status} ${JSON.stringify(data.error ?? data).slice(0, 300)}`)];
};

async function ask(reader, text, style) {
  const [data, failed] = await post("interactions", {
    model: MODEL,
    store: false,
    input: [{ type: "user_input", content: [{ type: "text", text, annotations: [{ type: "speech_metadata", style }] }] }],
    response_format: { type: "audio" },
    generation_config: { speech_config: [{ voice: VOICES[reader] }] },
  });
  const audio = data.steps?.filter((s) => s.type === "model_output").flatMap((s) => s.content).findLast((c) => c.type === "audio");
  if (!audio) throw failed();
  const pcm = Buffer.from(audio.data, "base64");
  return pcm.subarray(0, 4).toString() === "RIFF" ? pcm.subarray(pcm.indexOf("data") + 8) : pcm;
}

async function askOlder(reader, text) {
  const [data, failed] = await post(`models/${MODEL}:generateContent`, {
    contents: [{ parts: [{ text }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICES[reader] } } } },
  });
  const audio = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!audio) throw failed();
  return Buffer.from(audio.inlineData.data, "base64");
}

const STEP = 0.01;
/** Loudness of each hundredth of a second, in decibels below the loudest. */
function loudness(pcm) {
  const size = RATE * STEP;
  const db = [];
  for (let i = 0; i + size * 2 <= pcm.length; i += size * 2) {
    let sum = 0;
    for (let k = 0; k < size; k++) sum += pcm.readInt16LE(i + k * 2) ** 2;
    db.push(10 * Math.log10(sum / size + 1));
  }
  const top = Math.max(...db);
  return db.map((d) => d - top);
}

/** Cuts a take at its longest silences, so there are exactly `count` pieces. */
function cut(db, count) {
  const loud = db.map((d) => d > -38);
  // A click between lines isn't speech.
  for (let i = 0, run = 0; i <= loud.length; i++) {
    if (loud[i]) run++;
    else {
      if (run < 8) loud.fill(false, i - run, i);
      run = 0;
    }
  }
  const gaps = [];
  let from = loud.indexOf(true);
  const first = from;
  for (let i = from; i < loud.length; i++) {
    if (!loud[i]) continue;
    if (i - from > 1) gaps.push([from, i]);
    from = i;
  }
  const last = from;
  const cuts = gaps.sort((a, b) => b[1] - b[0] - (a[1] - a[0])).slice(0, count - 1).sort((a, b) => a[0] - b[0]);
  const least = Math.min(...cuts.map(([a, b]) => b - a)) * STEP;
  const inside = gaps[count - 1] ? (gaps[count - 1][1] - gaps[count - 1][0]) * STEP : 0;
  const starts = [first, ...cuts.map((c) => c[1])];
  const ends = [...cuts.map((c) => c[0]), last];
  const pieces = starts.map((s, i) => {
    const e = ends[i] + 1;
    // A stray sound long after the words, or long before them, isn't part of the line.
    const far = gaps.find(([a, b]) => a > s && b < e && (b - a) * STEP > 0.9);
    return !far ? [s, e] : far[0] - s > e - far[1] ? [s, far[0] + 1] : [far[1], e];
  });
  return { pieces, least, inside };
}

/** When each syllable starts: evenly spread, then nudged to the quietest moment nearby. */
function timing(db, [from, to], n) {
  const each = (to - from) / n;
  return Array.from({ length: n }, (_, i) => {
    if (!i) return 0;
    const guess = from + i * each;
    let best = Math.round(guess);
    for (let k = Math.round(guess - each * 0.35); k <= guess + each * 0.35; k++) {
      const cost = (j) => db[j] + (Math.abs(j - guess) / each) * 20;
      if (cost(k) < cost(best)) best = k;
    }
    return best - from;
  });
}

const LEAD = 6;
const TAIL = 14;
mkdirSync(DIR, { recursive: true });
const missing = LINES.filter((l) => !clips[l.id] && (!process.argv[2] || l.reader === process.argv[2]));
const takes = [];
for (const reader of Object.keys(VOICES)) {
  const mine = missing.filter((l) => l.reader === reader);
  const size = Math.ceil(mine.length / Math.ceil(mine.length / PER_TAKE));
  for (let i = 0; i < mine.length; i += size) takes.push([reader, mine.slice(i, i + size)]);
}
console.log(`${missing.length} lines to record in ${takes.length} takes`);
const most = Number(process.env.VOICE_MOST ?? Infinity);
await Promise.all(
  takes.slice(0, most).map(async ([reader, lines], t) => {
    try {
      const pcm = await read(reader, lines);
      const db = loudness(pcm);
      const { pieces, least, inside } = cut(db, lines.length);
      const pace = pieces.map(([a, b], i) => ((b - a) * STEP) / syllables(lines[i].text));
      const odd = lines.filter((_, i) => pace[i] < 0.14 || pace[i] > 0.9).map((l) => l.text);
      console.log(`take ${t + 1} ${reader}: ${(pcm.length / 2 / RATE).toFixed(0)}s, shortest gap between lines ${least.toFixed(2)}s, longest inside ${inside.toFixed(2)}s${odd.length ? `, check ${odd.join(" ")}` : ""}`);
      if (pieces.length !== lines.length || least < inside + 0.05) return console.log(`  not clear where the lines end, so nothing was saved from take ${t + 1}`);
      lines.forEach((l, i) => {
        const [a, b] = pieces[i];
        const from = Math.max(0, a - LEAD);
        const clip = pcm.subarray(from * RATE * STEP * 2, (b + TAIL) * RATE * STEP * 2);
        const file = `${createHash("sha1").update(l.id + clip.length + MODEL).digest("hex").slice(0, 10)}.mp3`;
        const seconds = clip.length / 2 / RATE;
        execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-af", `afade=t=in:d=0.02,afade=t=out:st=${(seconds - 0.06).toFixed(3)}:d=0.06,loudnorm=I=-18:TP=-2`, "-ar", String(RATE), "-b:a", "48k", `${DIR}/${file}`], { input: clip });
        clips[l.id] = { file, at: timing(db, [a, b], syllables(l.text)).map((s) => +((s + a - from) * STEP).toFixed(2)), end: +((b - from) * STEP).toFixed(2) };
      });
      save();
    } catch (e) {
      console.log(`take ${t + 1} ${reader} failed. If it says 429, run this again in a minute: ${e.message}`);
    }
  }),
);

const used = new Set(LINES.map((l) => clips[l.id]?.file));
for (const f of readdirSync(DIR)) if (!used.has(f)) rmSync(`${DIR}/${f}`);
