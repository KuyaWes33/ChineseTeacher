import type { ReactNode } from "react";

// The people and things in the pen drawings. Classes set the ink:
// plain lines are black pen, .g is printed green, .w is paper, .r is for chilli only.

export const Steam = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="thin">
    <path d="M-14 0c-7-9 6-14 0-25M0-3c-7-9 7-15 0-28M14 0c-7-9 6-14 0-25" />
  </g>
);

export const Chilli = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path className="r" d="M0 0c8-3 13 3 11 13-1 9-6 17-15 22 3-9 1-14-1-21C-7 7-5 2 0 0Z" />
    <path d="M1 0c0-4 2-7 6-8" />
  </g>
);

export const Bowl = ({ x, y, hot = false, s = 1 }: { x: number; y: number; hot?: boolean; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hot && (
      <>
        <Chilli x={-16} y={4} r={128} />
        <Chilli x={4} y={6} r={178} s={1.1} />
        <Chilli x={22} y={4} r={-122} />
      </>
    )}
    {!hot && <path className="w" d="M-38 1c2-16 14-17 20-10 4-12 20-12 24-1 7-8 28-6 31 11" />}
    {!hot && <path className="thin" d="M-28 0c3-9 9-10 14-4M-8-2c2-10 12-11 16-2M14-2c5-7 14-5 15 3" />}
    <path className="w" d="M-48 0h96c-1 25-14 38-27 43h-42C-34 38-47 25-48 0Z" />
    <path className="g" d="M-45 9h90c-1 4-2 7-3 10h-84c-1-3-2-6-3-10Z" />
    <path d="M-48 0h96c-1 25-14 38-27 43h-42C-34 38-47 25-48 0Z" />
    <path className="w" d="M-20 43h40l-2 7h-36Z" />
  </g>
);

type Mood = "happy" | "sure" | "burning" | "shocked" | "bliss" | "sad" | "sly";
const FACES: Record<Mood, ReactNode> = {
  happy: (
    <>
      <path d="M-15-3c1-6 8-6 9 0M8-3c1-6 8-6 9 0" />
      <path className="w" d="M-9 11c6 3 14 3 20 0-1 9-6 12-10 12s-9-3-10-12Z" />
    </>
  ),
  sure: (
    <>
      <circle className="ink" cx="-10" cy="-3" r="2.6" />
      <circle className="ink" cx="13" cy="-3" r="2.6" />
      <path d="M-17-13c4-3 9-3 12 0M7-15c4-3 9-2 12 2M-5 13c6 5 14 3 18-4" />
    </>
  ),
  burning: (
    <>
      <path d="M-18-8l11 5-11 5M21-8L10-3l11 5" />
      <path className="ink" d="M-9 11c6-5 15-5 21 0 3 9-2 17-10 17s-14-8-11-17Z" />
      <path className="tongue" d="M-5 22c4-5 10-5 14-1 1 10-1 17-6 17s-9-6-8-16Z" />
      <path className="thin" d="M-24 6c-4 6-4 9-1 10s5-3 1-10ZM27 6c-4 6-4 9-1 10s5-3 1-10Z" />
    </>
  ),
  shocked: (
    <>
      <circle className="w" cx="-10" cy="-4" r="6.5" />
      <circle className="w" cx="13" cy="-4" r="6.5" />
      <circle className="ink" cx="-10" cy="-4" r="1.8" />
      <circle className="ink" cx="13" cy="-4" r="1.8" />
      <path d="M-18-17c3-4 8-5 11-3M11-20c4-2 9-1 11 3" />
      <ellipse className="ink" cx="2" cy="16" rx="5" ry="7" />
    </>
  ),
  bliss: (
    <>
      <path d="M-17-4c2 5 9 5 11 0M8-4c2 5 9 5 11 0" />
      <path d="M-8 9c2 7 16 8 20-1" />
      <path className="g" d="M-22 5a5 4 0 1 0 .1 0ZM24 5a5 4 0 1 0 .1 0Z" />
    </>
  ),
  sad: (
    <>
      <path d="M-17-2c4 4 9 4 12 0M8-2c4 4 9 4 12 0M-18-10l12-5M21-10L9-15" />
      <path d="M-7 18c4-7 14-7 18 0" />
      <path className="w" d="M-22 4c-5 7-4 11 0 11s5-4 0-11Z" />
    </>
  ),
  sly: (
    <>
      <path d="M-17-3h13M7-3h13M-18-12l13 3M8-13c4-4 9-4 13-1" />
      <circle className="ink" cx="-8" cy="-1" r="2.4" />
      <circle className="ink" cx="16" cy="-1" r="2.4" />
      <path d="M-8 12c8 6 18 4 23-5" />
    </>
  ),
};

type Person = { x: number; y: number; mood: Mood; children?: ReactNode };

/** The traveller: bun, scarf and backpack. */
export const Traveller = ({ x, y, mood, children }: Person) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="g" d="M-52 62c-7 6-8 50-5 68h26V58c-8-2-16-1-21 4Z" />
    <path className="w" d="M-34 130c-3-38 2-66 20-74h34c20 8 25 36 23 74Z" />
    <path className="hair" d="M-4-38c-9-15 8-27 18-17 9 8 3 20-6 20" />
    <path className={mood === "burning" ? "hot" : "w"} d="M-32-2c0-25 15-35 34-35s34 12 34 35-14 41-34 41-34-16-34-41Z" />
    <path className="hair" d="M-33 5c-6-32 12-49 36-49 26 0 42 19 33 50-1-12-4-20-10-26-14 5-33 4-45-4-7 7-12 17-14 29Z" />
    {FACES[mood]}
    <path className="g" d="M-21 43c13 8 33 8 47 0 5 5 5 10 2 15-16 8-36 8-51 0-4-5-3-11 2-15Z" />
    {children}
  </g>
);

/** The waiter: round, short hair, apron and a cloth on the shoulder. */
export const Waiter = ({ x, y, mood, children }: Person) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="w" d="M-52 130c-4-42 4-72 30-80h48c26 8 34 38 30 80Z" />
    <path className="g" d="M-24 76h52v54h-52Z" />
    <path d="M-24 76c-2-10-5-18-10-25M28 76c2-10 5-18 10-25" />
    <path className="w" d="M-43 0c-7-2-9 12 0 13M46 0c7-2 9 12 0 13" />
    <path className={mood === "burning" ? "hot" : "w"} d="M-42-2c0-26 18-38 43-38s44 12 44 38c0 31-18 48-44 48S-42 29-42-2Z" />
    <path className="hair" d="M-43-2c-3-31 16-46 44-46 29 0 49 14 45 46-4-8-7-13-10-20-20 5-48 5-68 0-4 6-8 12-11 20Z" />
    {FACES[mood]}
    {children}
  </g>
);

export const Table = () => (
  <>
    <path className="w" d="M-10 214h340v40h-340Z" />
    <path d="M-10 214h340" />
    <path className="thin" d="M30 226h60M150 232h80M250 224h40" />
  </>
);

/** Auntie: curly hair, glasses, buttoned cardigan. */
export const Auntie = ({ x, y, mood, children }: Person) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="w" d="M-46 130c-4-42 0-70 30-78h36c30 8 34 36 30 78Z" />
    <path className="g" d="M-46 130c-4-42 0-70 30-78l16 24 20-24c30 8 34 36 30 78Z" />
    <path d="M1 76v54" />
    <path className="thin" d="M9 92h1M9 108h1M9 122h1" />
    <path className="hair" d="M-36 14c-14-2-16-16-8-22-8-10 0-22 10-22 0-14 18-20 26-12 10-10 28-4 28 6 14-2 22 12 14 22 10 6 8 24-6 26Z" />
    <path className="w" d="M-30-2c2-18 14-24 32-24s30 8 31 24c1 26-12 38-31 38S-31 24-30-2Z" />
    <path className="hair" d="M-31 0c-4-22 10-30 20-24 10-10 26-6 28 2 12-2 20 10 16 22-6-4-8-8-10-12-16 2-34 0-42-2-4 4-8 8-12 14Z" />
    {FACES[mood]}
    <path className="thin" d="M-20-3a10 9 0 1 0 20 0 10 9 0 1 0-20 0ZM4-3a10 9 0 1 0 20 0 10 9 0 1 0-20 0ZM0-4h4" />
    {children}
  </g>
);

/** The market seller: bucket hat, moustache, money belt. */
export const Seller = ({ x, y, mood, children }: Person) => (
  <g transform={`translate(${x} ${y})`}>
    <path className="w" d="M-50 130c-4-42 2-70 30-79h44c28 9 34 37 30 79Z" />
    <path d="M-18 52c2 12 34 12 38 0" />
    <path className="g" d="M-50 104h104v16H-50ZM-12 98h32v28h-32Z" />
    <path className="thin" d="M-12 106h32" />
    <path className="w" d="M-38 2c-7-2-9 12 0 13M40 2c7-2 9 12 0 13" />
    <path className="w" d="M-37-4c2-22 16-30 38-30s38 8 39 30c1 30-16 46-39 46S-38 26-37-4Z" />
    {FACES[mood]}
    <path className="hair" d="M1 8c-6-4-14-2-16 4 6 0 12 2 16-1 4 3 10 1 16 1-2-6-10-8-16-4Z" />
    <path className="g" d="M-48-14c6-6 12-8 16-12 2-20 14-26 33-26s31 6 33 26c4 4 10 6 16 12-22 8-76 8-98 0Z" />
    <path d="M-32-26c20 6 46 6 66 0" />
    {children}
  </g>
);

/** The taxi driver: flat cap and a grin. Drawn to the shoulders, because the car hides the rest. */
export const Driver = ({ x, y, mood, s = 1 }: Person & { s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="w" d="M-48 90c0-24 10-36 32-40h36c22 4 32 16 32 40Z" />
    <path className="g" d="M-10 50l12 16 12-16Z" />
    <path className="w" d="M-34-2c0-22 14-32 36-32s36 10 36 32c0 28-14 44-36 44S-34 26-34-2Z" />
    {FACES[mood]}
    <path className="hair" d="M-36-8c-8-26 10-42 38-42s46 14 40 38c-24-6-52-6-78 4Z" />
    <path className="g" d="M-36-8c-10 2-20 4-24 0 4-8 22-12 34-10Z" />
  </g>
);

export const Sun = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="w" cx="0" cy="0" r="17" />
    <path d="M0-26v-10M0 26v10M-26 0h-10M26 0h10M-18-18l-7-7M18-18l7-7M-18 18l-7 7M18 18l7 7" />
  </g>
);

/** Xiǎo Lín on the phone: long hair, and a panda hat because she is from Chengdu. */
export const Partner = () => (
  <svg className="drawing" viewBox="0 0 220 196" aria-hidden="true">
    <g transform="translate(112 96)">
      <path className="hair" d="M-44-14c-10 26-8 62-14 84 16 10 100 10 122 0-8-24-6-58-16-84Z" />
      <path className="w" d="M-56 104c0-28 10-40 34-46h48c24 6 34 18 34 46Z" />
      <path className="g" d="M-20 56c6 16 38 16 46 0l-10-6h-26Z" />
      <path className="w" d="M-36-2c0-24 16-34 38-34s38 12 38 34c0 28-16 44-38 44S-36 26-36-2Z" />
      <path className="hair" d="M-37 2c-4-16 0-26 6-32h66c6 6 10 18 6 32-4-8-7-12-9-18-20 4-42 4-58-2-4 6-8 12-11 20Z" />
      {FACES.happy}
      <path className="w" d="M36-10l14 3-7 40-14-3Z" />
      <path className="w" d="M74 104C80 74 70 50 58 32c-4-8-10-16-18-15-6 1-4 6 0 8-8 0-8 7-2 8-5 2-5 7 0 8 0 20 4 40-2 63Z" />
    </g>
    <PandaHat x={112} y={84} s={1.02} />
  </svg>
);

/** A green exercise book with a pen on it. */
export const Book = () => (
  <svg className="drawing" viewBox="0 0 220 196" aria-hidden="true">
    <path className="w" d="M52 52l112-14 20 128-112 16Z" />
    <path className="g" d="M44 46l112-14 20 128-112 16Z" />
    <path className="w" d="M74 70l62-8 5 32-62 8Z" />
    <path className="thin" d="M84 84l44-6M86 93l30-4" />
    <path className="thin" d="M56 45l20 128" />
    <path className="w you" d="M186 66l12 9-58 78-15 8 3-17Z" />
    <path className="you" d="M128 144l12 9M178 77l12 9" />
  </svg>
);

/** The panda hat everyone ends up buying. Sits on a head centred at the same point. */
export const PandaHat = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle className="ink" cx="-26" cy="-42" r="11" />
    <circle className="ink" cx="30" cy="-42" r="11" />
    <path className="w" d="M-38-6c-4-30 12-46 40-46s44 16 40 46c-24-8-56-8-80 0Z" />
    <path className="ink" d="M-16-30c6-6 12 0 9 7-4 6-12 2-9-7ZM20-30c-6-6-12 0-9 7 4 6 12 2 9-7Z" />
    <path className="ink" d="M-1-20h6l-3 4Z" />
    <path className="g" d="M-40-8c26-10 58-10 84 0v9c-26-9-58-9-84 0Z" />
  </g>
);
