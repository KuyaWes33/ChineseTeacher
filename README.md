# ChineseTeacher

A phone app that teaches conversational Mandarin: short everyday phrases said out loud, an AI partner to talk with on a live call, and proverbs told as stories. It is a website that people add to their phone.

## Run it

```
npm install
npm run dev
```

Open the address it prints in Chrome, Edge or Safari. The microphone only works on `localhost` or an `https` address.

### Turn on the conversation partner

Calls and proverb stories need a Gemini API key and an access code you make up. Without them, everything else still works.

On your own computer, make a file called `.env.local` in this folder. Git ignores it, so it stays on your computer:

```
GEMINI_API_KEY=your key
ACCESS_CODE=a long code only you and your learners know
```

Online, put the same two names in your host's private environment variables. `vercel.json` is set up for [Vercel](https://vercel.com). Never put the key in any other file.

The old GitHub Pages address only sends people on to the Vercel one, because Pages can't keep a key private.

### Installing and updating

- A browser tab only ever shows how to put the app on a phone (`src/ui/Install.tsx`). `npm run dev` skips that.
- To tell people what an update brings, add an entry to the top of `src/content/news.json` with the next `id`. They see it in a pop-up on the first page. Without a new entry, the pop-up only says "Small fixes".
- `src/sw.js` keeps a copy of the app on the phone. A new version waits until the learner presses "Update now", so it never cuts off a call.
- On iPhones, the installed app doesn't share saved progress with Safari.

| Command | What it does |
| --- | --- |
| `npm test` | Checks the lesson content, the server and the call code |
| `npm run build` | Builds the site into `dist` |
| `npm run voice` | Records any lesson lines that have no recording yet. Needs `GEMINI_API_KEY` in your terminal, and ffmpeg. If the day's free allowance runs out, set `VOICE_MODEL=gemini-3.1-flash-tts-preview`, which has its own |
| `npm run fonts` | Rebuilds the small font files. Run it after adding new Chinese text to `src/content` |

## Where things are

- `src/content`: one file per lesson, listed in order in `lessons.ts`, and `proverbs.ts`. After adding Chinese, run `npm run voice`, `npm run fonts` and `npm test`. A lesson with a call also needs a scene with the same id in `api/talk.ts`.
- `src/ui/drawings.tsx`: the pen drawings, one for each story picture and proverb. The people in them are in `people.tsx`.
- `public/voice`: the recordings. They are computer-made with Gemini, not a real person.
- `src/tone`: the shapes of the four tones, and finding the pitch of a voice so the call can draw it.
- `api/talk.ts`: the small server behind the Talk tab. It holds the key, checks the access code and asks Gemini. Xiǎo Lín's instructions are here. Every file in `api` is published as a web address, so keep tests and helpers out of it.
- `src/talk`: the live call (`call.ts`), sound conversion, and turning replies into pinyin and tones.
- `src/audio`: the microphone, and playing the recordings (`say.ts`). Lines without one, such as what the AI partner writes, use the device's own Mandarin voice.
- `src/phone.ts`: installing, and noticing updates.
- `src/ui`: screens.

## Design rules

- It looks like a Chinese school exercise book, and each ink has one meaning: **printed green is the model, blue pen is the learner, red pen is the teacher.**
- Tones are drawn as pitch shapes, not colour-coded.
- Learners guess before they hear, and get a turn to speak after.
- Keep it bare. The first page has two big buttons, no Chinese characters, and one small link.
- Proverbs are real, well-known ones, picked by hand, because an AI can invent sayings nobody has ever said. The AI makes up only the telling. What each one means, and the old story behind it, is in `STORIES` in `api/talk.ts`.
- No streaks. Red flowers only add up and are never taken away.
- Only calls use the microphone, and it says where the sound goes first.

## The live call

- The browser asks `api/talk.ts` for a one-time pass, then talks straight to Gemini Live (`gemini-3.8-live`) over a WebSocket. The key stays on the server, and Xiǎo Lín's instructions are locked inside the pass.
- A pass lasts 12 minutes. The app asks her to wrap up after 8 and hangs up at 9 and a half, because Google may cut calls off at about 10.
- `gemini-live-1` is newer, but its voice can turn into noise on long calls that repeat the same phrases ([report](https://discuss.ai.google.dev/t/217351)). It is only the backup. Check that report before switching back.
- A proverb story is a call where only she talks: no microphone, and it ends when she has finished. If it can't connect, the short written version is shown.
- Free talk uses the words from the lessons the learner has finished.
- If a call can't connect, "Take turns instead" sends one recording at a time and the device's Mandarin voice reads the reply.
- Gemini can't judge tones reliably, so Xiǎo Lín never says they were right or wrong. Nothing in the app checks tones. An earlier tone checker is in the git history, before "Make Talk a live call".
- On the free plan, Google may use the audio to improve its products and people may review it. Free calls are also limited per minute and per day.
- Google's terms don't allow Gemini in apps likely to be used by under-18s. Change the provider before any high schooler uses this.

## Credits

Fonts: [Andika](https://software.sil.org/andika/) and [LXGW WenKai](https://github.com/lxgw/LxgwWenKai), both under the SIL Open Font License. Pitch detection: [pitchy](https://github.com/ianprime0509/pitchy). Pinyin for replies: [pinyin-pro](https://github.com/zh-lx/pinyin-pro).
