import Link from "next/link";
import type { Metadata } from "next";
import NotFoundReticle from "../components/NotFoundReticle";

export const metadata: Metadata = {
  title: "404 — Signal lost · Veena M",
};

export default function NotFound() {
  return (
    <main className="nf-stage">
      <NotFoundReticle text="404 · SIGNAL LOST" />

      <div className="nf-grid" aria-hidden="true" />
      <div className="nf-glow" aria-hidden="true" />

      <div className="nf-content">
        <div className="nf-code" aria-hidden="true">
          <span className="nf-digit">4</span>
          <span className="nf-digit nf-digit--zero">0</span>
          <span className="nf-digit">4</span>
        </div>

        <h1 className="nf-heading">
          Signal <em>lost.</em>
        </h1>

        <p className="nf-sub">
          The page you&apos;re looking for isn&apos;t in this directory — it may have moved or never existed.
        </p>

        <div className="nf-actions">
          <Link href="/" className="nf-btn nf-btn--primary">
            ← Return to portfolio
          </Link>
          <Link href="/#projects" className="nf-btn nf-btn--ghost">
            Explore projects
          </Link>
        </div>

        <div className="nf-meta">
          <span>ERR_ROUTE_NOT_FOUND</span>
          <span className="nf-sep">·</span>
          <span>{"{ VM }"}</span>
        </div>
      </div>
    </main>
  );
}
