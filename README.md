# ChineseTeacher

A web app that teaches conversational Mandarin: short everyday phrases, said out loud, with feedback on tones.

## Run it

```
npm install
npm run dev
```

Open the address it prints in Chrome, Edge or Safari. The microphone only works on `localhost` or an `https` address.

| Command | What it does |
| --- | --- |
| `npm test` | Checks the tone checker and the lesson content |
| `npm run build` | Builds the site into `dist` |
| `npx vite build --mode page` | Builds one self-contained HTML file into `dist-page` |
| `npm run fonts` | Rebuilds the small font files. Run it after adding new Chinese text to `src/content` |

## Where things are

- `src/content`: lessons. `meeting.ts` is "Meeting someone".
- `src/tone`: the tone checker. It finds the pitch of a recording, then compares its shape with the four tones.
- `src/audio`: the microphone, and the voice that reads phrases (the device's own Mandarin voice for now).
- `src/ui`: screens.

## Design rules

- It looks like a Chinese school exercise book, and each ink has one meaning: **printed green is the model, blue pen is the learner, red pen is the teacher.**
- Tones are drawn as pitch shapes, not colour-coded.
- No streaks. Red flowers only add up and are never taken away.
- Voices are checked on the device. Recordings are never saved or sent.

## How good is the tone checker?

Measured on recordings of single syllables by one native speaker, on files not used for tuning:

| Test | Right tone accepted | Wrong tone accepted |
| --- | --- | --- |
| Single syllables | 98% | 1% |
| Two syllables joined with no pause | about 86% | about 3% |
| Single syllables with loud background hiss | about 80% | about 8% |

It has not been measured on learners yet, so its feedback is worded as a suggestion.

## Credits

Fonts: [Andika](https://software.sil.org/andika/) and [LXGW WenKai](https://github.com/lxgw/LxgwWenKai), both under the SIL Open Font License. Pitch detection: [pitchy](https://github.com/ianprime0509/pitchy).
