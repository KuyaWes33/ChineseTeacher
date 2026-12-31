/** 小红花, the little red flower Chinese teachers give for good work. */
export function Flower({ className = "" }: { className?: string }) {
  return (
    <svg className={`flower ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <g className="petals">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} transform={`rotate(${a} 50 50)`} d="M50 52C30 44 24 20 38 10c5-4 9-2 12 2 3-4 7-6 12-2 14 10 8 34-12 42Z" />
        ))}
      </g>
      <g className="creases">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} transform={`rotate(${a} 50 50)`} d="M50 40V22" />
        ))}
      </g>
      <circle cx="50" cy="50" r="9" className="heart" />
    </svg>
  );
}

export const Tick = () => (
  <svg className="mark" viewBox="0 0 40 40" role="img" aria-label="Right">
    <path d="M5 22c4 3 7 7 9 12C19 21 26 11 37 4" />
  </svg>
);

export const Cross = () => (
  <svg className="mark" viewBox="0 0 40 40" role="img" aria-label="Not this one">
    <path d="M8 7c8 7 16 16 24 27M33 8C24 15 15 24 8 33" />
  </svg>
);
