import type { ReactNode } from "react";
import { Auntie, Bowl, Chilli, Driver, PandaHat, Seller, Steam, Sun, Table, Traveller, Waiter } from "./people";

// Pen drawings, like the ones in the margin of an exercise book. people.tsx says what the classes mean.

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
  ask: (
    <>
      <path className="g" d="M-10 196c80-14 240-14 340 0v60H-10Z" />
      <path className="w" d="M14 30h66v110H14ZM254 20h60v120h-60Z" />
      <path className="thin" d="M26 46h14v14H26ZM54 46h14v14H54ZM26 76h14v14H26ZM266 36h14v14h-14ZM290 36h14v14h-14ZM266 64h14v14h-14Z" />
      <Auntie x={232} y={122} mood="happy">
        <path className="w" d="M34 64c14-4 24-18 30-34l10-16c4-5 9-1 7 4l-5 14c-6 24-20 46-38 50" />
      </Auntie>
      <Traveller x={92} y={124} mood="sure" />
      <path className="w" d="M100 190l26-8 24 8 26-8v42l-26 8-24-8-26 8Z" />
      <path className="thin" d="M126 182v42M150 190v42M106 204c16-8 24 12 38 0s16 6 26-4" />
      <path className="w" d="M96 200c8-4 14 0 12 6s-10 8-16 4M180 198c-8-4-14 0-12 6s10 8 16 4" />
    </>
  ),
  far: (
    <>
      <path className="g" d="M-10 196c80-14 240-14 340 0v60H-10Z" />
      <path className="w" d="M14 30h66v110H14ZM254 20h60v120h-60Z" />
      <path className="thin" d="M26 46h14v14H26ZM54 46h14v14H54ZM26 76h14v14H26ZM266 36h14v14h-14ZM290 36h14v14h-14ZM266 64h14v14h-14Z" />
      <Auntie x={226} y={122} mood="bliss">
        <path className="w" d="M36 66c14-6 20-16 20-30-2-8 2-14 8-16 8-2 14 4 12 14-4 24-16 42-36 50M-32 66c-14-6-20-16-20-30 2-8-2-14-8-16-8-2-14 4-12 14 4 24 16 42 36 50" />
      </Auntie>
      <Traveller x={88} y={124} mood="happy" />
      <path className="thin" d="M134 42c6-8 14-8 20 0M140 28c4-6 10-6 14 0M288 84l14-6M292 98h16" />
    </>
  ),
  walk: (
    <>
      <path className="g" d="M-10 130c50-40 80-44 120-16 40-40 110-50 220-4v146H-10Z" />
      <path className="w" d="M100 256c6-40 120-52 116-82-4-22-66-16-62-38 2-12 26-14 40-20l8 2c-10 8-26 10-26 18 2 14 76 8 78 40 2 38-62 48-54 80Z" />
      <Sun x={272} y={50} />
      <path className="w" d="M34 72c-16 0-16-20 0-20 4-16 30-14 34-2 18-2 20 22 2 22Z" />
      <Traveller x={82} y={130} mood="sad" />
      <path className="you thin" d="M118 84c8-6 12-2 10 6M132 96c8-4 12 0 8 8M114 66c4-8 10-8 12-2" />
      <path className="w" d="M258 120v-34h40v20h-34v14Z" />
      <path className="thin" d="M268 96h20" />
    </>
  ),
  taxi: (
    <>
      <path className="g" d="M-10 204h340v50H-10Z" />
      <path className="w" d="M134 36h52v20h-52Z" />
      <text x="160" y="53" className="sign">出租</text>
      <path className="w" d="M30 132c8-44 22-72 44-76h172c22 4 36 32 44 76Z" />
      <path className="g" d="M48 130c6-34 16-56 30-60h74v60ZM168 70h74c14 4 24 26 30 60H168Z" />
      <clipPath id="windows">
        <path d="M48 130c6-34 16-56 30-60h74v60ZM168 70h74c14 4 24 26 30 60H168Z" />
      </clipPath>
      <g clipPath="url(#windows)">
        <Driver x={110} y={106} mood="happy" s={0.72} />
        <g transform="translate(214 108) scale(.72)">
          <Traveller x={0} y={0} mood="happy" />
        </g>
      </g>
      <path d="M48 130c6-34 16-56 30-60h74v60ZM168 70h74c14 4 24 26 30 60H168Z" />
      <path className="w" d="M8 196c-4-40 2-60 24-64h256c22 4 28 24 24 64Z" />
      <path className="g" d="M8 166h304v10H8Z" />
      <path className="thin" d="M160 132v64M132 146h16M258 146h16" />
      <circle className="hair" cx="74" cy="198" r="25" />
      <circle className="w" cx="74" cy="198" r="11" />
      <circle className="hair" cx="246" cy="198" r="25" />
      <circle className="w" cx="246" cy="198" r="11" />
      <path className="w" d="M4 146h16v14H4Z" />
    </>
  ),
  here: (
    <>
      <path className="g" d="M-10 200h340v54H-10Z" />
      <path className="w" d="M130 44h190v156H130Z" />
      <path className="hair" d="M114 48c30-10 54-22 72-36h78c18 14 42 26 72 36Z" />
      <path className="w" d="M168 54h114v30H168Z" />
      <text x="225" y="77" className="sign">火车站</text>
      <path className="g" d="M150 104h34v96h-34ZM208 104h34v96h-34ZM266 104h34v96h-34Z" />
      <g transform="translate(12 120) scale(.42)">
        <path className="w" d="M30 132c8-44 22-72 44-76h172c22 4 36 32 44 76Z" />
        <path className="g" d="M48 130c6-34 16-56 30-60h74v60ZM168 70h74c14 4 24 26 30 60H168Z" />
        <path className="w" d="M8 196c-4-40 2-60 24-64h256c22 4 28 24 24 64Z" />
        <circle className="hair" cx="74" cy="198" r="25" />
        <circle className="hair" cx="246" cy="198" r="25" />
        <path className="w" d="M134 34h52v20h-52Z" />
      </g>
      <Traveller x={214} y={166} mood="shocked" />
      <path className="thin" d="M10 224h30M52 224h30M94 224h30" />
    </>
  ),
  station: (
    <>
      <path className="g" d="M-10 200h340v54H-10Z" />
      <path className="w" d="M-10 52h300c24 10 34 40 34 84v36H-10Z" />
      <path className="g" d="M-10 148h334v12H-10Z" />
      <path className="g" d="M12 74h44v40H12ZM76 74h44v40H76ZM140 74h44v40h-44ZM204 74h44v40h-44ZM266 74h14c12 8 18 22 20 40h-34Z" />
      <path d="M-10 190h340M-10 172h340" />
      <Traveller x={86} y={132} mood="shocked" />
      <Auntie x={222} y={126} mood="bliss">
        <path className="w" d="M36 66c14-6 22-18 24-34l2-20c2-6 8-5 8 1l4 18c-2 24-14 42-34 50" />
        <path className="g" d="M-62 84h34v40h-34Z" />
        <path d="M-56 84c0-14 22-14 22 0" />
      </Auntie>
      <path className="w" d="M128 10h64v26h-64Z" />
      <text x="160" y="30" className="sign">北京</text>
    </>
  ),
  stall: (
    <>
      <path className="w" d="M150 24h160v36c-7 9-20 9-27 0-7 9-19 9-26 0-8 9-20 9-27 0-7 9-20 9-27 0-7 9-19 9-26 0-7 9-20 9-27 0Z" />
      <path className="g" d="M177 24h26v36c-7 9-19 9-26 0ZM230 24h27v36c-7 9-19 9-27 0ZM283 24h27v36c-7 9-20 9-27 0Z" />
      <path d="M156 64v150M304 64v150" />
      <Seller x={236} y={118} mood="sly" />
      <Traveller x={76} y={116} mood="happy">
        <path className="w" d="M34 84c12 2 20-2 28-10l12-10c5-3 9 2 5 6l-10 12c-10 12-20 16-34 16" />
      </Traveller>
      <path className="w" d="M134 188h184v60H134Z" />
      <path className="g" d="M134 188h184v12H134Z" />
      <PandaHat x={170} y={190} s={0.72} />
      <PandaHat x={286} y={190} s={0.62} />
    </>
  ),
  gasp: (
    <>
      <Seller x={234} y={110} mood="happy">
        <path className="w" d="M-44 70c-12-4-18-16-18-32l-2-20c0-6 7-6 8 0l3 14 2-18c1-6 8-5 8 1v20l6-14c3-5 9-2 7 4l-6 22c0 14 2 20 6 26" />
      </Seller>
      <Traveller x={86} y={112} mood="shocked">
        <path className="w" d="M-34 78c-18 2-24-12-20-30 2-10 8-22 14-26 5-3 9 2 6 7l-8 20c2 8 8 10 14 8M44 78c18 2 24-12 20-30-2-10-8-22-14-26-5-3-9 2-6 7l8 20c-2 8-8 10-14 8" />
      </Traveller>
      <path className="thin" d="M24 46L8 32M40 26L32 8M140 46l14-14M124 26l8-18" />
      <path className="w" d="M-10 200h340v54H-10Z" />
      <path className="g" d="M-10 200h340v12H-10Z" />
      <PandaHat x={160} y={204} s={0.9} />
    </>
  ),
  bargain: (
    <>
      <Seller x={238} y={106} mood="sad" />
      <Traveller x={80} y={108} mood="sly">
        <path className="w" d="M40 78c8-2 13-10 14-20 0-5 0-16 2-21 3-4 7-2 7 3v20c2 15-7 31-22 35" />
      </Traveller>
      <path className="w" d="M-10 196h340v58H-10Z" />
      <path className="g" d="M-10 196h340v12H-10Z" />
      <PandaHat x={92} y={200} s={0.8} />
      <path className="w" d="M182 166h72l8 46h-88Z" />
      <path className="g" d="M192 172h52v12h-52Z" />
      <path className="thin" d="M192 192h8M208 192h8M224 192h8M240 192h8M190 202h8M207 202h8M224 202h8M242 202h8" />
      <path className="w" d="M196 158c8-4 16 0 14 8l-4 16M246 158c-8-4-16 0-14 8l4 16" />
    </>
  ),
  leave: (
    <>
      <path className="g" d="M-10 206h340v50H-10Z" />
      <path className="w" d="M204 20h140v34c-8 9-20 9-28 0-8 9-20 9-28 0-8 9-20 9-28 0-8 9-20 9-28 0-8 9-20 9-28 0Z" />
      <path className="g" d="M232 20h28v34c-8 9-20 9-28 0ZM288 20h28v34c-8 9-20 9-28 0Z" />
      <Seller x={244} y={118} mood="shocked">
        <path className="w" d="M-44 66c-20 0-34-6-46-18l-12-8c-5-4-1-9 4-7l16 6c14 8 26 10 40 8" />
        <PandaHat x={-106} y={56} s={0.62} />
      </Seller>
      <Traveller x={66} y={116} mood="sly" />
      <path className="thin" d="M8 196H-8M14 212H-6M10 180H-6" />
      <path className="thin" d="M164 78l-10-10M178 66l-4-14" />
    </>
  ),
  bought: (
    <>
      <Seller x={236} y={112} mood="happy">
        <path className="w" d="M-42 78c-14 0-20-10-20-22l-2-18c0-7 9-8 10-1l2 12c8-2 14 2 14 8s-2 12-4 14" />
      </Seller>
      <Traveller x={88} y={116} mood="bliss">
        <PandaHat x={0} y={-4} s={1.05} />
      </Traveller>
      <path className="thin" d="M24 50l-12-8M26 74H10M150 46l12-10M150 72h14" />
      <path className="w" d="M-10 214h340v40H-10Z" />
      <path className="g" d="M-10 214h340v10H-10Z" />
    </>
  ),
  street: (
    <>
      <path className="w" d="M150 30h164v34c-8 9-20 9-27 0-8 9-20 9-28 0-8 9-19 9-27 0-8 9-20 9-27 0-8 9-20 9-28 0-8 9-20 9-27 0Z" />
      <path className="g" d="M177 30h28v34c-8 9-20 9-28 0ZM232 30h27v34c-8 9-19 9-27 0ZM287 30h27v34c-7 9-19 9-27 0Z" />
      <Seller x={244} y={124} mood="bliss" />
      <path className="w" d="M140 196h180v58H140Z" />
      <PandaHat x={166} y={200} s={0.58} />
      <PandaHat x={214} y={200} s={0.58} />
      <PandaHat x={262} y={200} s={0.58} />
      <PandaHat x={306} y={200} s={0.58} />
      <path className="w" d="M186 212h92v32h-92Z" />
      <text x="232" y="235" className="sign">十块！</text>
      <Traveller x={74} y={120} mood="shocked">
        <PandaHat x={0} y={-4} s={1.05} />
      </Traveller>
    </>
  ),
  bench: (
    <>
      <path className="g" d="M-10 190c90-10 240-10 340 0v60H-10Z" />
      <Sun x={160} y={44} />
      <path className="w" d="M6 158h308v14H6ZM6 182h308v14H6Z" />
      <Auntie x={230} y={114} mood="happy">
        <path className="w" d="M34 78c14-2 20-12 22-24" />
        <path className="g" d="M58 54c-24-8-26-44 0-50 26 6 24 42 0 50Z" />
        <path className="thin" d="M58 54V8M58 54L46 14M58 54l12-40" />
      </Auntie>
      <Traveller x={86} y={118} mood="sad" />
      <path d="M26 196v40M294 196v40" />
      <path className="w" d="M6 202h308v14H6Z" />
    </>
  ),
  work: (
    <>
      <path className="g" d="M-10 190c90-10 240-10 340 0v60H-10Z" />
      <path className="w" d="M6 158h308v14H6Z" />
      <Auntie x={212} y={114} mood="sly" />
      <Traveller x={86} y={118} mood="happy" />
      <path d="M26 214v24M294 214v24" />
      <path className="w" d="M6 202h308v14H6Z" />
      <path className="w" d="M60 62c-44 8-56-54-8-54h72c44 0 40 52 2 52l-36 2-10 12-4-12Z" />
      <path className="g" d="M36 18h62v30H36Z" />
      <path className="thin" d="M46 28h28M46 38h18M110 50V22M106 22h8" />
    </>
  ),
  family: (
    <>
      <path className="g" d="M-10 190c90-10 240-10 340 0v60H-10Z" />
      <path className="w" d="M6 158h308v14H6Z" />
      <Auntie x={196} y={114} mood="happy" />
      <Traveller x={92} y={118} mood="sure">
        <path className="w" d="M-34 92c-16-4-22-16-20-32l-4-22c-1-6 6-7 8-1l3 12-1-18c0-6 7-6 8 0l2 17 3-17c1-6 8-5 7 1l-1 18 5-9c3-4 8-1 6 4l-6 20c-2 8-2 12 0 16" />
      </Traveller>
      <path d="M26 214v24M294 214v24" />
      <path className="w" d="M6 202h308v14H6Z" />
      <path className="thin" d="M262 62c0-14 20-14 20 0 0 10-10 10-10 20M272 92v2M288 90c0-10 14-10 14 0 0 7-7 7-7 14M295 112v2" />
    </>
  ),
  married: (
    <>
      <path className="g" d="M-10 190c90-10 240-10 340 0v60H-10Z" />
      <path className="w" d="M6 158h308v14H6Z" />
      <Auntie x={170} y={110} mood="sly" />
      <Traveller x={76} y={120} mood="shocked" />
      <path d="M26 214v24M294 214v24" />
      <path className="w" d="M6 202h308v14H6Z" />
      <circle className="w" cx="256" cy="74" r="20" />
      <circle cx="278" cy="74" r="20" />
      <path className="g" d="M248 54l-6-10 8-6h12l8 6-6 10Z" />
      <path className="thin" d="M232 36l-8-8M256 26V14M282 36l8-8" />
    </>
  ),
  photo: (
    <>
      <path className="g" d="M-10 190c90-10 240-10 340 0v60H-10Z" />
      <path className="w" d="M6 158h308v14H6Z" />
      <Auntie x={250} y={116} mood="bliss" />
      <Traveller x={70} y={118} mood="shocked" />
      <path d="M26 214v24M294 214v24" />
      <path className="w" d="M6 202h308v14H6Z" />
      <path className="w" d="M126 92h66c4 0 6 2 6 6v100c0 4-2 6-6 6h-66c-4 0-6-2-6-6V98c0-4 2-6 6-6Z" />
      <path className="g" d="M128 102h62v88h-62Z" />
      <clipPath id="phone">
        <path d="M128 102h62v88h-62Z" />
      </clipPath>
      <g clipPath="url(#phone)">
        <g transform="translate(158 142) scale(.52)">
          <Waiter x={0} y={0} mood="happy" />
        </g>
      </g>
      <path d="M128 102h62v88h-62Z" />
      <path className="w" d="M222 178c-10 6-20 8-28 6-8-4-4-14 4-12l14-4" />
      <path className="thin" d="M112 84l-10-10M158 80V66M206 84l10-10" />
    </>
  ),
  son: (
    <>
      <path className="g" d="M-10 200c90-8 240-8 340 0v50H-10Z" />
      <Waiter x={158} y={112} mood="shocked" />
      <Traveller x={52} y={122} mood="shocked" />
      <Auntie x={268} y={120} mood="bliss">
        <path className="w" d="M-30 70c-14-2-22-8-30-4-6 4-4 12 4 12 8 4 18 6 30 6" />
      </Auntie>
      <path className="thin" d="M98 62l-8-14M110 54V38M122 62l8-14" />
      <Chilli x={154} y={22} r={20} s={0.9} />
      <Chilli x={176} y={22} r={-10} s={0.9} />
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
  shops: (
    <>
      <path className="g" d="M-10 190h340v60H-10Z" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${12 + i * 102} 0)`}>
          <path className="w" d="M4 46h84v144H4Z" />
          <path className={i === 1 ? "g" : "w"} d="M-4 40h100v24c-8 8-18 8-25 0-7 8-18 8-25 0-7 8-18 8-25 0-7 8-18 8-25 0Z" />
          <path className="g" d="M14 78h64v46H14Z" />
          <PandaHat x={45} y={122} s={0.6} />
          <path className="w" d="M24 130h44v24H24Z" />
          <text x="46" y="149" className="sign">{["百", "五十", "十"][i]}</text>
        </g>
      ))}
      <g transform="translate(0 32)">
        <path className="w" d="M128 250c-4-34 4-54 24-58h16c20 4 28 24 24 58Z" />
        <path className="hair" d="M136 176c0-20 10-28 24-28s24 8 24 28-12 22-24 22-24-2-24-22ZM152 150c-4-14 20-14 16 0" />
        <path className="g" d="M140 206h40v46h-40Z" />
      </g>
      <path className="you thin" d="M114 208c-12-4-24-6-36-2M78 206l6-7M78 206l8 5M206 208c12-4 24-6 36-2M242 206l-6-7M242 206l-8 5" />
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
