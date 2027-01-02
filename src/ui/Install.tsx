import { useEffect, useState, type ReactNode } from "react";
import { install, readDevice, useJustInstalled, useOffer } from "../phone";

const Share = () => (
  <svg className="glyph" viewBox="0 0 24 24" role="img" aria-label="Share">
    <path d="M8 9H5.5v12h13V9H16M12 15V2.5M8 6l4-3.7L16 6" />
  </svg>
);
const Plus = () => (
  <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 4h16v16H4ZM12 8v8M8 12h8" />
  </svg>
);
const Dots = ({ up = false }: { up?: boolean }) => (
  <svg className="glyph dots" viewBox="0 0 24 24" role="img" aria-label="the three dots">
    {[5, 12, 19].map((n) => (
      <circle key={n} cx={up ? 12 : n} cy={up ? n : 12} r="2" />
    ))}
  </svg>
);

const IPHONE: ReactNode[] = [
  <>
    Tap <Share />. If you can’t see it, tap <Dots /> first.
  </>,
  <>
    Scroll down and tap <Plus /> <strong>Add to Home Screen</strong>.
  </>,
  <>
    Tap <strong>Add</strong>.
  </>,
];
const ANDROID: ReactNode[] = [
  <>
    Tap <Dots up /> in your browser.
  </>,
  <>
    Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.
  </>,
  <>
    Tap <strong>Install</strong>.
  </>,
];

const Steps = ({ of }: { of: ReactNode[] }) => (
  <ol className="steps">
    {of.map((s, i) => (
      <li key={i}>
        <span>{s}</span>
      </li>
    ))}
  </ol>
);

function Code() {
  const [path, setPath] = useState<{ d: string; size: number } | null>(null);
  useEffect(() => {
    void import("uqr").then(({ encode }) => {
      const { data, size } = encode(location.origin, { border: 2 });
      setPath({ size, d: data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1Z` : ""))).join("") });
    });
  }, []);
  return (
    <svg className="scan" viewBox={`0 0 ${path?.size ?? 29} ${path?.size ?? 29}`} role="img" aria-label={`A code that opens ${location.host}`}>
      <path d={path?.d ?? ""} />
    </svg>
  );
}

/** All a browser tab ever shows. The lessons open once the app is on the phone. */
export function Install() {
  const { kind, inApp } = readDevice(navigator.userAgent, navigator.maxTouchPoints);
  const offer = useOffer();
  const done = useJustInstalled();
  const [copied, setCopied] = useState(false);

  const way = done ? (
    <p>It’s on your phone. Close this page and open Chinese Teacher from its icon.</p>
  ) : kind === "computer" ? (
    <>
      <p>This app is made for phones. Point your phone’s camera at this code to get it.</p>
      <Code />
      <p className="soft">Or type {location.host} on your phone.</p>
    </>
  ) : inApp ? (
    <>
      <p>You’re inside another app, which can’t add this to your phone. Open {location.host} in {kind === "android" ? "Chrome" : "Safari"} instead.</p>
      <button type="button" className="go" onClick={() => navigator.clipboard?.writeText(location.origin).then(() => setCopied(true), () => {})}>
        {copied ? "Copied. Now paste it there" : "Copy the address"}
      </button>
    </>
  ) : kind === "android" && offer ? (
    <>
      <p>It opens from its own icon, like any other app. It’s free and takes a few seconds.</p>
      <button type="button" className="go" onClick={() => void install()}>
        Install the app
      </button>
    </>
  ) : (
    <>
      <p>It opens from its own icon, like any other app.</p>
      <Steps of={kind === "android" ? ANDROID : IPHONE} />
      <p>Then close this page and open it from your home screen.</p>
    </>
  );

  return (
    <main className="install">
      <div className="install-top">
        <img src="/icons/192.png" alt="" width="88" height="88" />
        <h1>{done ? "All set" : kind === "computer" ? "Get it on your phone" : "Add Chinese Teacher to your phone"}</h1>
      </div>
      <div className="install-way" aria-live="polite">
        {way}
      </div>
    </main>
  );
}
