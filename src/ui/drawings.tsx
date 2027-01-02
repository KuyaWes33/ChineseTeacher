import type { ReactNode } from "react";

// Pen drawings, like the ones in the margin of an exercise book. Classes set the ink:
// plain lines are black pen, .g is printed green, .w is paper, .r is for chilli only.

const Steam = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="thin">
    <path d="M-14 0c-7-9 6-14 0-25M0-3c-7-9 7-15 0-28M14 0c-7-9 6-14 0-25" />
  </g>
);

const Chilli = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path className="r" d="M0 0c8-3 13 3 11 13-1 9-6 17-15 22 3-9 1-14-1-21C-7 7-5 2 0 0Z" />
    <path d="M1 0c0-4 2-7 6-8" />
  </g>
);

const Bowl = ({ x, y, hot = false, s = 1 }: { x: number; y: number; hot?: boolean; s?: number }) => (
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

type Mood = "happy" | "sure" | "burning" | "shocked" | "bliss";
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
};

/** The traveller: bun, scarf and backpack. */
const Traveller = ({ x, y, mood, children }: { x: number; y: number; mood: Mood; children?: ReactNode }) => (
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
const Waiter = ({ x, y, mood, children }: { x: number; y: number; mood: Mood; children?: ReactNode }) => (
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

const Table = () => (
  <>
    <path className="w" d="M-10 214h340v40h-340Z" />
    <path d="M-10 214h340" />
    <path className="thin" d="M30 226h60M150 232h80M250 224h40" />
  </>
);

const STORY: Record<string, ReactNode> = {
  door: (
    <>
      <path className="g" d="M10 34h300v34H10Z" />
      <path d="M26 68v160M294 68v160" />
      <path className="w" d="M120 40h80v22h-80Z" />
      <text x="160" y="58" className="sign">面馆</text>
      <path className="w" d="M44 68h54v52c-9 5-18 5-27 0-9 5-18 5-27 0ZM98 68h54v52c-9 5-18 5-27 0-9 5-18 5-27 0Z" />
      <path className="w" d="M222 68h54v52c-9 5-18 5-27 0-9 5-18 5-27 0Z" />
      <Waiter x={212} y={146} mood="happy">
        <path className="w" d="M50 62c12 4 24-6 30-22 6-3 12 2 10 9-6 22-20 38-38 38" />
      </Waiter>
      <Traveller x={92} y={162} mood="sure">
        <path className="w" d="M36 78c8-2 13-10 14-20 0-5 0-16 2-21 3-4 7-2 7 3v20c2 15-7 31-22 35" />
      </Traveller>
    </>
  ),
  menu: (
    <>
      <path className="g" d="M196 14h110v60H196Z" />
      <path className="thin" d="M208 28h60M208 42h74M208 56h46" />
      <Waiter x={232} y={118} mood="shocked" />
      <Traveller x={84} y={116} mood="sure" />
      <Table />
      <path className="w" d="M118 182l74-12 18 48-82 10Z" />
      <path className="thin" d="M132 190l24-4M136 201l24-4M140 212l24-4" />
      <Chilli x={176} y={178} r={-12} s={0.62} />
      <Chilli x={187} y={178} r={-12} s={0.62} />
      <Chilli x={198} y={177} r={-12} s={0.62} />
      <path className="w" d="M112 206c16 6 32 4 46-2l16-7c5-2 7 4 2 7l-13 8c-16 12-36 16-56 10" />
    </>
  ),
  spicy: (
    <>
      <path className="thin" d="M100 30L78 8M132 18l-6-16M192 20l10-18M222 34l24-18M244 64l26-6M76 62L48 56" />
      <Traveller x={158} y={92} mood="burning">
        <path className="w" d="M-34 74c-20 8-30 2-34-18-1-8 2-20 8-26 5-4 9 0 7 6l-3 17c4 6 12 6 20 2M44 74c20 8 30 2 34-18 1-8-2-20-8-26-5-4-9 0-7 6l3 17c-4 6-12 6-20 2" />
      </Traveller>
      <Table />
      <Bowl x={160} y={178} hot />
      <Steam x={92} y={128} />
      <Steam x={230} y={128} />
    </>
  ),
  water: (
    <>
      <Waiter x={232} y={112} mood="happy" />
      <Traveller x={84} y={112} mood="shocked" />
      <Table />
      <path className="w" d="M196 172c-16-6-28-2-36 8-4 5 2 10 8 7l20-6" />
      <path className="w" d="M128 176h48l-5 42h-38Z" />
      <path className="g" d="M130 190h44l-2 12h-40Z" />
      <path className="w" d="M176 184c16-2 18 20-2 20" />
      <Steam x={152} y={168} s={1.5} />
    </>
  ),
  again: (
    <>
      <Waiter x={232} y={114} mood="happy">
        <path className="w" d="M-48 92l40-10 12 32-40 12Z" />
        <path className="thin" d="M-38 98l22-6M-34 106l20-5" />
        <path d="M16 92L-6 100" />
      </Waiter>
      <Traveller x={84} y={114} mood="sure">
        <path className="w" d="M40 74c10 0 16-8 18-20l2-20c1-6 8-6 8 0v22c0 20-12 36-28 36" />
      </Traveller>
      <Table />
      <Bowl x={164} y={178} hot s={0.8} />
    </>
  ),
  swap: (
    <>
      <Waiter x={234} y={104} mood="burning" />
      <Traveller x={82} y={110} mood="bliss" />
      <Table />
      <Bowl x={92} y={178} />
      <Bowl x={240} y={182} hot s={0.9} />
      <Steam x={142} y={164} s={0.8} />
      <path d="M118 166l44-58M126 168l44-54" />
      <path className="thin" d="M282 46l20-16M290 70l24-6M186 44l-14-18" />
    </>
  ),
};

const PROVERB: Record<string, ReactNode> = {
  start: (
    <>
      <path className="g" d="M-10 176c60-26 90-92 120-96 26-4 44 52 72 44 30-8 44-74 70-72 24 2 42 50 78 74v124H-10V176Z" />
      <path className="thin" d="M120 80l-12 24 14-6 8 12M262 52l-14 28 16-8 12 16" />
      <path className="w" d="M128 240c10-26 60-30 58-50-2-16-40-16-36-32 3-12 34-10 40-22l6 2c-2 16-28 18-28 28 2 12 44 10 46 32 2 20-30 24-34 42Z" />
      <path className="w" d="M72 214c-6-4-4-14 4-14l18 1c10 0 12-10 22-8 8 2 12 8 10 16-1 6-8 8-16 8H84c-6 0-9-1-12-3Z" />
      <path className="thin" d="M100 200l6 6M106 196l6 6M76 210h48" />
    </>
  ),
  food: (
    <>
      <path className="g" d="M36 92c-22 2-26-28-4-30 2-26 42-30 50-8 20-10 40 8 28 26M210 84c-10-22 16-38 30-22 8-22 46-16 46 8 22 0 24 28 4 30" />
      <Bowl x={160} y={118} s={1.9} />
      <path d="M206 92l66-62M218 96l66-58" />
      <Steam x={128} y={72} s={1.3} />
      <Steam x={176} y={66} s={1.3} />
    </>
  ),
  village: (
    <>
      <path className="g" d="M-10 150c50-44 76-50 112-20 46-60 96-70 228-10v130H-10V150Z" />
      <path className="w" d="M196 148h86v56h-86Z" />
      <path className="hair" d="M184 150c16-8 28-20 34-34h42c6 14 18 26 34 34Z" />
      <path className="g" d="M228 168h22v36h-22Z" />
      <path className="w" d="M44 228V112h12v116M132 228V112h12v116" />
      <path className="hair" d="M28 112c8-4 12-10 14-18h104c2 8 6 14 14 18Z" />
      <path className="w" d="M68 112h52v20H68Z" />
      <path className="w" d="M150 240c6-20 24-28 60-36h40c-30 10-46 20-50 36Z" />
    </>
  ),
  snake: (
    <g transform="translate(0 -18)">
      <path className="body" d="M44 190c20 30 56 24 66-4s30-46 60-40 30 46 60 42c26-4 30-42 22-64" />
      <path className="bodyin" d="M44 190c20 30 56 24 66-4s30-46 60-40 30 46 60 42c26-4 30-42 22-64" />
      <path className="w" d="M236 128c-10-26 0-48 18-48s26 24 14 46c-6 10-26 12-32 2Z" />
      <circle className="ink" cx="247" cy="102" r="2.8" />
      <circle className="ink" cx="262" cy="103" r="2.8" />
      <path className="thin" d="M254 80V64M254 64l-7-8M254 64l7-8" />
      <path className="you" d="M84 218l-6 20M78 238l-12 2M78 238l8 5M128 152l-14-14M114 138l-12 2M114 138l-2-11M190 166l12-18M202 148l12-1M202 148l-2-11M216 196l4 24M220 220l-10 7M220 220l12 5" />
    </g>
  ),
  cow: (
    <>
      <path className="g" d="M-10 210c70-10 230-12 340 0v40H-10Z" />
      <path className="w" d="M34 118c20-14 80-14 104 0 8 6 10 20 8 36l-4 58h-16l-4-40c-20 6-44 6-62 0l-4 40H40l-4-58c-4-12-8-26-2-36Z" />
      <path className="hair" d="M62 114c16 2 20 24 6 32-16 4-26-18-6-32ZM112 138c14-4 22 12 12 20-12 6-24-12-12-20Z" />
      <path className="w" d="M128 110c0-20 16-28 32-26s26 16 24 32c-2 12-4 30-14 36-10 4-20-2-24-14-8-4-18-16-18-28Z" />
      <path className="g" d="M150 138c8-8 24-8 30 0-2 10-6 16-14 16s-14-6-16-16Z" />
      <path d="M138 90c-10-4-12-14-8-22M176 92c8-2 12-12 10-20M130 104l-14-6M152 108h8M172 110h8" />
      <path className="thin" d="M176 152c10 2 18-2 22-10M176 154c12 6 22 4 28-2M34 124c-14 10-14 30-10 52" />
      <path className="w" d="M206 190l92-10 8 12-92 12ZM222 204v14M290 196v14" />
      <path className="thin" d="M212 194l88-9M214 199l88-9" />
      <path className="w" d="M238 186c-4-26 2-44 14-50h14c14 6 20 24 18 46" />
      <path className="w" d="M242 112c0-14 8-20 18-20s18 8 18 20-8 20-18 20-18-8-18-20Z" />
      <path className="hair" d="M241 110c-2-20 8-26 19-26s21 8 18 26c-10-4-26-4-37 0ZM256 84c-4-10 10-12 8 0" />
      <path d="M248 116h6M264 116h6M256 124h8" />
      <path className="you thin" d="M214 72v-22l16-4v22M214 72c-8-2-10 8-2 8 2 0 3-4 2-8ZM230 68c-8-2-10 8-2 8 2 0 3-4 2-8ZM188 58V38M188 58c-8-2-10 8-2 8 2 0 3-4 2-8ZM188 38c6 2 8 6 8 10" />
    </>
  ),
  horse: (
    <>
      <path className="g" d="M-10 206c70-34 130-30 200-14s100 8 140-6v64H-10Z" />
      <path d="M28 226v-62M70 224v-66M112 220v-64M18 180h110M18 200h110" />
      <path className="w" d="M196 108c20-8 44-6 58 2l14-32c-2-8 4-16 14-14 16 2 24 10 30 22-2 8-8 10-16 6l-8 2c-6 18-8 32-22 42l24 22-8 6-34-20c-16 4-28 4-40 0l-22 30-10-4 12-34c-2-10 0-20 8-28Z" />
      <path className="hair" d="M264 76c-14 2-24 14-26 32l16 2c4-10 8-22 14-32ZM194 112c-22-10-36 2-52-6 8 16 24 18 46 24Z" />
      <circle className="ink" cx="288" cy="76" r="2.4" />
      <path className="thin" d="M134 130h30M124 146h34M140 162h22" />
    </>
  ),
  frog: (
    <>
      <path className="g" d="M-10-10h340v260H-10Z" />
      <path className="w" d="M160 22c74 0 124 40 124 98s-50 102-124 102S36 178 36 120 86 22 160 22Z" />
      <path className="thin" d="M36 120h248M58 66h204M58 176h204M100 32v34M160 22v44M220 32v34M76 66v54M130 66v54M190 66v54M246 66v54M100 176v32M220 176v32" />
      <path className="w" d="M160 50c50 0 84 28 84 70s-34 72-84 72-84-30-84-72 34-70 84-70Z" />
      <path className="thin" d="M112 96c-10 0-10-14 2-14 4-12 22-10 24 0 12-2 14 14 2 14ZM190 82c4-5 8-5 11 0 3-5 8-5 11 0" />
      <path className="g" d="M118 176c-16-2-16-22 2-26 2-16 14-26 24-26h32c10 0 22 10 24 26 18 4 18 24 2 26Z" />
      <path className="w" d="M128 130c-2-14 8-20 16-16 6 4 8 12 4 18M192 130c2-14-8-20-16-16-6 4-8 12-4 18" />
      <circle className="ink" cx="140" cy="121" r="3" />
      <circle className="ink" cx="180" cy="121" r="3" />
      <path d="M138 144c12 10 32 10 44 0M118 176h84" />
    </>
  ),
  see: (
    <>
      <path className="g" d="M-10 210c40-60 70-84 96-82 30 2 44 30 70 22 40-12 60-76 92-74 26 2 46 40 82 66v124H-10Z" />
      <path className="w" d="M-4 214l60-62 50 22 58-22 60-54 40 20 60-40v16l-58 42-42-20-58 54-60 22-50-22-56 62Z" />
      <path className="thin" d="M8 204l10 10M24 188l10 10M40 172l10 10M76 162l-4 14M130 164l6 14M180 138l12 12M200 120l12 12M244 110l-4 14M280 104l8 14" />
      <path className="w" d="M42 130h30v26H42ZM208 74h30v26h-30Z" />
      <path className="hair" d="M36 130v-10h8v5h8v-5h10v5h8v-5h8v10ZM202 74v-10h8v5h8v-5h10v5h8v-5h8v10Z" />
      <path className="w" d="M116 250c-4-36 6-58 26-62h16c20 4 30 26 26 62Z" />
      <path className="hair" d="M126 166c0-20 12-28 24-28s24 8 24 28-12 24-24 24-24-4-24-24ZM142 138c-4-14 20-14 16 0" />
      <path className="g" d="M130 200h40v50h-40Z" />
    </>
  ),
  sheep: (
    <>
      <path className="g" d="M-10 200c90-16 250-16 340 0v50H-10Z" />
      <path className="w" d="M62 106c-16-4-18 18-6 22-10 12 2 24 14 20 4 12 22 12 28 4 8 8 24 6 28-4 14 4 22-8 14-20 12-4 10-24-6-22 0-14-20-18-28-8-8-12-28-8-30 2-8-4-16 0-14 6Z" />
      <path className="hair" d="M124 106c-2-14 8-20 18-18s18 12 14 26c-2 10-8 16-16 14-10-2-16-12-16-22Z" />
      <path d="M76 150v28M90 152v28M112 152v28M124 150v28M126 96l-10-4M154 100l10-2" />
      <path className="w" d="M24 212V84h16v128M176 212V84h16v128M288 212V84h16v128" />
      <path className="w" d="M14 108h168v14H14ZM14 166h168v14H14Z" />
      <path className="w" d="M186 108h110v14H186Z" />
      <path className="you" d="M184 176l118-22 3 14-118 22ZM200 172v8M288 158v8" />
      <path d="M240 130l-10 24" />
      <path className="hair" d="M226 120l26 10 4-10-26-10Z" />
    </>
  ),
  stone: (
    <>
      <path className="g" d="M322-10H206c-10 22-34 24-38 44-4 14-10 14-12 20-6-8-2-20-10-26-10-10-40-8-50-48H322Z" />
      <path className="w" d="M160 84c10 14 14 20 12 28-4 10-20 10-24 0-2-8 2-14 12-28ZM160 128c6 8 8 12 7 17-2 6-12 6-14 0-1-5 1-9 7-17Z" />
      <path className="w" d="M40 236c-14-34 8-68 46-70 20-2 40 0 56 4 6 20 30 20 36 0 40-8 84 0 98 26 8 14 8 28 2 40Z" />
      <path className="ink" d="M146 176c8 14 22 14 28 0-2 22-6 42-14 52-8-10-12-30-14-52Z" />
      <path className="thin" d="M70 196c12-10 24-12 38-12M214 190c18 0 32 6 40 16M136 160l-12-8M184 160l12-8M130 170h-14M190 170h14" />
    </>
  ),
  crowd: (
    <>
      <path className="g" d="M-10 124c60-64 84-80 110-76 30 4 40 40 66 34 28-6 42-52 72-50 32 2 54 40 92 66v170H-10Z" />
      {[0, 1, 2, 3, 4].map((row) =>
        Array.from({ length: 6 + row }, (_, i) => {
          const n = 6 + row;
          const s = 0.62 + row * 0.14;
          const x = ((i + 0.5 + (row % 2) * 0.22) / n) * 330 - 4;
          const y = 112 + row * 26 + ((i * 7 + row * 5) % 9);
          const look = (i * 3 + row * 2) % 5;
          return (
            <g key={`${row}-${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
              <path className={look === 1 ? "g" : "w"} d="M-26 46c0-20 8-28 26-28s26 8 26 28Z" />
              <circle className="w" cx="0" cy="0" r="18" />
              <path className={look === 3 ? "w" : "hair"} d={look === 2 ? "M-20-2c-6-20 46-20 40 0ZM-28-3h56" : "M-19 0c-2-26 40-26 38 0-10-10-28-10-38 0Z"} />
              <path className="thin" d="M-7 3v3M7 3v3M-4 11h8" />
            </g>
          );
        }),
      )}
    </>
  ),
  gift: (
    <>
      <path className="g" d="M214 62c-16 2-26-10-16-16 2-16 26-16 30-4 12-6 24 4 18 14Z" />
      <path className="thin" d="M70 54c8-12 18-12 24 0 6-12 16-12 24 0M132 30c5-7 11-7 15 0 4-7 10-7 15 0" />
      <path className="w" d="M128 176c-6-40 10-92 54-112 8 40-6 88-46 112Z" />
      <path d="M118 196c12-44 30-86 64-132" />
      <path className="thin" d="M138 150l-8-12M146 132l-10-14M156 114l-10-12M142 148l16-4M152 128l18-4M162 108l16-4" />
      <path className="w" d="M30 198c24-4 44-14 62-10 16 4 26 10 42 8 12 0 12 14 0 16l-30 2c30 4 60-4 84-14 12-4 18 8 8 14-30 18-70 28-106 24-24-2-40 0-60 6Z" />
      <path className="thin" d="M20 190l10 62" />
    </>
  ),
  learn: (
    <>
      <path className="g" d="M196 26h100v120H196Z" />
      <path className="w" d="M208 38h76v96h-76Z" />
      <path className="thin" d="M246 38v96M208 86h76" />
      <path className="w" d="M62 240c-6-50 8-84 38-92h34c32 8 46 42 42 92Z" />
      <path className="w" d="M78 104c0-28 18-40 40-40s40 14 40 40-18 42-40 42-40-16-40-42Z" />
      <path className="w" d="M92 128c-4 30 8 52 26 58 18-6 30-28 26-58-10 8-16-2-26-2s-16 10-26 2Z" />
      <path className="thin" d="M108 146c2 12 4 20 10 28M128 146c-2 12-4 20-10 28" />
      <circle className="w" cx="102" cy="102" r="11" />
      <circle className="w" cx="134" cy="102" r="11" />
      <path d="M113 102h10M98 102h6M131 102h6M90 84c6-5 14-6 20-3M126 81c6-3 14-2 20 3" />
      <path className="w" d="M76 210l58-14 58 14v26l-58-10-58 10Z" />
      <path d="M134 196v30" />
      <path className="thin" d="M88 216l34-8M146 208l34 8M88 224l34-7M146 217l34 7" />
    </>
  ),
  friend: (
    <>
      <path className="g" d="M-10 176c50-42 84-60 122-30 40-44 92-66 218 4v106H-10Z" />
      <path className="w" d="M184 84h92v132h-92Z" />
      <path className="hair" d="M166 86c18-8 30-22 36-36h56c6 14 18 28 36 36Z" />
      <path className="g" d="M204 116h52v100h-52Z" />
      <path className="w" d="M212 216c-2-34 2-50 14-54h12c12 4 16 20 14 54" />
      <circle className="w" cx="232" cy="144" r="17" />
      <path className="hair" d="M214 142c-2-24 38-24 36 0-10-8-26-8-36 0Z" />
      <path d="M226 148h1M238 148h1M227 154c3 3 7 3 10 0M214 176l-22-20M250 176l22-20" />
      <path className="w" d="M70 222c-2-36 4-54 18-58h14c14 4 18 22 16 58" />
      <path className="g" d="M58 172c-6 4-6 30-4 42h20v-44c-6-2-12-2-16 2Z" />
      <circle className="w" cx="96" cy="146" r="17" />
      <path className="hair" d="M78 144c-2-24 38-24 36 0-10-8-26-8-36 0ZM92 126c-2-10 10-10 8 0" />
      <path d="M118 178l18-26M70 222h48M100 148h1M108 148h1M100 154c3 3 6 3 9 0" />
      <path className="thin" d="M-10 232c70-12 140-16 210-16" />
    </>
  ),
};

export const DRAWINGS: Record<string, ReactNode> = { ...STORY, ...PROVERB };

export function Drawing({ id, alt = "" }: { id: string; alt?: string }) {
  return (
    <svg className="drawing" viewBox="0 0 320 240" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <defs>
        {/* A slightly unsteady line, as a pen would leave. */}
        <filter id="pen" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="4.5" />
        </filter>
      </defs>
      <g filter="url(#pen)">{DRAWINGS[id]}</g>
    </svg>
  );
}
