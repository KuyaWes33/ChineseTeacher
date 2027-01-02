# ChineseTeacher

A web app that teaches conversational Mandarin: short everyday phrases said out loud, feedback on tones, and an AI partner to talk with.

## Run it

```
npm install
npm run dev
```

Open the address it prints in Chrome, Edge or Safari. The microphone only works on `localhost` or an `https` address.

### Turn on the conversation partner

The Talk tab needs a Gemini API key and an access code you make up. Without them, everything else still works.

On your own computer, make a file called `.env.local` in this folder. Git ignores it, so it stays on your computer:

```
GEMINI_API_KEY=your key
ACCESS_CODE=a long code only you and your learners know
```

Online, put the same two names in your host's private environment variables. `vercel.json` is set up for [Vercel](https://vercel.com). Never put the key in any other file.

### Put it online with GitHub Pages

`.github/workflows/pages.yml` builds and publishes the app on every push. In the repository's Settings, under Pages, set Source to **GitHub Actions**. "Deploy from a branch" publishes the unbuilt code, which shows a blank page.

GitHub Pages can't keep a key private, so the Talk tab is left out there. It needs a host that runs `api/talk.ts`.

| Command | What it does |
| --- | --- |
| `npm test` | Checks the tone checker and the lesson content |
| `npm run build` | Builds the site into `dist` |
| `npx vite build --mode page` | Builds one self-contained HTML file into `dist-page` |
| `npm run fonts` | Rebuilds the small font files. Run it after adding new Chinese text to `src/content` |

## Where things are

- `src/content`: lessons. `meeting.ts` is "Meeting someone".
- `src/tone`: the tone checker. It finds the pitch of a recording, then compares its shape with the four tones.
- `api/talk.ts`: the small server behind the Talk tab. It holds the key, checks the access code and asks Gemini. Xiǎo Lín's instructions are here. Every file in `api` is published as a web address, so keep tests and helpers out of it.
- `src/talk`: prepares recordings to send and turns replies into pinyin and tones.
- `src/audio`: the microphone, and the voice that reads phrases (the device's own Mandarin voice for now).
- `src/ui`: screens.

## Design rules

- It looks like a Chinese school exercise book, and each ink has one meaning: **printed green is the model, blue pen is the learner, red pen is the teacher.**
- Tones are drawn as pitch shapes, not colour-coded.
- No streaks. Red flowers only add up and are never taken away.
- Tones are checked on the device, and those recordings are never saved or sent. Only the Talk tab sends recordings, and it says so first.

## How good is the tone checker?

Measured on recordings of single syllables by one native speaker, on files not used for tuning:

| Test | Right tone accepted | Wrong tone accepted |
| --- | --- | --- |
| Single syllables | 98% | 1% |
| Two syllables joined with no pause | about 86% | about 3% |
| Single syllables with loud background hiss | about 80% | about 8% |

It has not been measured on learners yet, so its feedback is worded as a suggestion.

## The conversation partner's limits

- It sends one recording at a time and gets words back. The device's Mandarin voice reads the reply.
- Gemini can't judge tones reliably, so Xiǎo Lín never comments on them.
- Gemini makes up words when it is sent silence, so recordings without a voice in them are not sent.
- On the free plan, Google may use the recordings to improve its products and people may review them. Free use is also limited per minute and per day, and replies can be slow when Google is busy.
- Google's terms don't allow Gemini in apps likely to be used by under-18s. Change the provider in `api/talk.ts` before any high schooler uses this.

## Credits

Fonts: [Andika](https://software.sil.org/andika/) and [LXGW WenKai](https://github.com/lxgw/LxgwWenKai), both under the SIL Open Font License. Pitch detection: [pitchy](https://github.com/ianprime0509/pitchy). Pinyin for replies: [pinyin-pro](https://github.com/zh-lx/pinyin-pro).
