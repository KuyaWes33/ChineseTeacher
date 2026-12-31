// Builds small font files holding only the characters the lessons use.
// Run `npm run fonts` after adding new Chinese text to src/content.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import subsetFont from "subset-font";

const dir = "src/content";
const text = (await Promise.all((await readdir(dir)).map((f) => readFile(`${dir}/${f}`, "utf8")))).join("");
const hanzi = [...new Set(text.match(/\p{Script=Han}/gu))].sort().join("");
const latin = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "‘’“”…–é";
const pinyin = "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈŌÓǑÒ";

const jobs = [
  ["lxgw-wenkai/files/lxgw-wenkai-extra-400-normal.woff2", "wenkai.woff2", hanzi],
  ["andika/files/andika-latin-400-normal.woff2", "andika.woff2", latin + pinyin],
  ["andika/files/andika-latin-700-normal.woff2", "andika-bold.woff2", latin + pinyin],
  ["andika/files/andika-latin-ext-400-normal.woff2", "andika-pinyin.woff2", pinyin],
  ["andika/files/andika-latin-ext-700-normal.woff2", "andika-pinyin-bold.woff2", pinyin],
];
await mkdir("src/fonts", { recursive: true });
for (const [from, to, chars] of jobs) {
  const out = await subsetFont(await readFile(`node_modules/@fontsource/${from}`), chars, { targetFormat: "woff2" });
  await writeFile(`src/fonts/${to}`, out);
  console.log(to, `${(out.length / 1024).toFixed(1)} kB`);
}
