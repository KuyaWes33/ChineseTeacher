import { withPinyin } from "../talk/words";

/** Chinese with its pinyin above, and English left alone. */
export function Annotated({ text }: { text: string }) {
  return withPinyin(text).map((p, i) =>
    p.pinyin === undefined ? (
      <span key={i}>{p.text}</span>
    ) : (
      <ruby key={i} lang="zh-Hans">
        {p.text}
        <rt>{p.pinyin}</rt>
      </ruby>
    ),
  );
}
