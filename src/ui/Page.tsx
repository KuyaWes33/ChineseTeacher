import type { ReactNode } from "react";

/** A plain page with its name at the top and a way out. */
export const Page = ({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) => (
  <main className="lesson">
    <header>
      <div className="bar">
        <strong>{title}</strong>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </header>
    <div className="page">{children}</div>
  </main>
);
