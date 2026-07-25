import Link from "next/link";
import JsonLd from "../components/JsonLd";
import { pageMeta, breadcrumbLd, SITE_URL } from "../lib/seo";
import { engineStages, safeguards } from "../lib/engine";
import { findings } from "../lib/findings";
import predictionLedger from "../../research-engine/ledger/predictions.json";

export const metadata = pageMeta({
  title: "How Our Research Engine Works",
  description:
    "The system behind our findings: automated literature sweeps, adversarial verification, human review, open publication, falsifiable predictions, and a public scorecard of our own accuracy.",
  path: "/engine",
  keywords: ["open science", "AI research", "Huntington's disease research", "reproducibility"],
});

function calibrate(preds) {
  const resolved = preds.filter((p) => p.status !== "open");
  const confirmed = resolved.filter((p) => p.status === "confirmed").length;
  const partly = resolved.filter((p) => p.status === "partly-confirmed").length;
  const refuted = resolved.filter((p) => p.status === "refuted").length;
  const score = confirmed + partly * 0.5;
  return {
    total: preds.length,
    open: preds.filter((p) => p.status === "open").length,
    resolved: resolved.length,
    confirmed,
    refuted,
    accuracyPct: resolved.length ? Math.round((score / resolved.length) * 100) : null,
  };
}

export default function EnginePage() {
  const preds = predictionLedger.predictions;
  const c = calibrate(preds);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "How Our Research Engine Works", path: "/engine" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: "How Our Research Engine Works",
            url: `${SITE_URL}/engine`,
            description:
              "Adversarially-verified, human-reviewed, openly-published Huntington's disease research with falsifiable predictions and a public accuracy scorecard.",
          },
        ]}
      />

      <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <p className="eyebrow">The method</p>
          <h1>How our research engine works</h1>
          <p className="lead prose">
            Most health websites ask you to trust their tone. We would rather show you the machinery
            &mdash; how a claim gets from a journal to this site, what has to survive along the way,
            and how you can check whether we&rsquo;ve been right.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Six stages, every time</h2>
            <p className="lead">
              Nothing is published because it sounds good. It is published because it survived.
            </p>
          </div>
          <div className="engine-stages">
            {engineStages.map((s) => (
              <article className="engine-stage" key={s.n}>
                <span className="engine-num">{s.n}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.what}</p>
                  <p className="engine-why">
                    <strong>Why:</strong> {s.why}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our scorecard</p>
            <h2>Were we right?</h2>
            <p className="lead">
              Every finding ends in a prediction, and every prediction is tracked here. This is the
              number we would most want a sceptical scientist to look at.
            </p>
          </div>
          <div className="stats" style={{ marginBottom: "28px" }}>
            <div className="stat">
              <strong>{c.total}</strong>
              <span>predictions published</span>
            </div>
            <div className="stat">
              <strong>{c.resolved}</strong>
              <span>resolved so far ({c.confirmed} confirmed, {c.refuted} refuted)</span>
            </div>
            <div className="stat">
              <strong>{c.accuracyPct === null ? "—" : `${c.accuracyPct}%`}</strong>
              <span>accuracy on resolved predictions</span>
            </div>
          </div>

          <div className="prediction-table">
            {preds.map((p) => (
              <div className="prediction-row" key={p.id}>
                <div>
                  <strong>{p.expect}</strong>
                  <span className="muted" style={{ display: "block", fontSize: "0.86rem", marginTop: "4px" }}>
                    Made {p.date}
                    {p.resolvedDate ? ` · resolved ${p.resolvedDate}` : ""}
                    {p.resolution ? ` — ${p.resolution}` : ""}
                  </span>
                </div>
                <span
                  className={`tag ${
                    p.status === "confirmed"
                      ? "tag-clinic"
                      : p.status === "refuted"
                        ? "tag-paused"
                        : "tag-trial"
                  }`}
                >
                  {p.status}
                </span>
              </div>
            ))}
          </div>

          <div className="callout note" style={{ marginTop: "24px" }}>
            <span className="callout-icon" aria-hidden="true">⚖️</span>
            <p>
              A high score here is not the goal &mdash; an honest score is. If we only published
              predictions we were sure of, the number would be meaningless. We have already had to
              refute one of our own headline models in public, and we would rather do that than be
              quietly wrong.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Safeguards</p>
            <h2>What stops us drifting back into hype</h2>
          </div>
          <div className="grid grid-2">
            {safeguards.map((s) => (
              <article className="card" key={s.title}>
                <h3 style={{ marginTop: 0 }}>{s.title}</h3>
                <p className="mb-0">{s.body}</p>
              </article>
            ))}
          </div>
          <div className="callout info" style={{ marginTop: "28px" }}>
            <span className="callout-icon" aria-hidden="true">🔍</span>
            <p>
              <strong>Check our work.</strong> The workflows, the benchmark, the prediction ledger and
              the model code are all in our public repository under an open licence. You are welcome
              to run them, disagree with them, or reuse them for another disease.{" "}
              <Link href="/research">See the findings this produced &rarr;</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container center">
          <h2>Built to be checked, not believed.</h2>
          <p className="lead" style={{ color: "rgba(255,255,255,0.9)", maxWidth: "46ch", margin: "0 auto 24px" }}>
            {findings.length} findings published so far &mdash; including the ones where we were wrong.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/research" className="btn btn-accent btn-lg">Read the findings</Link>
            <Link href="/trials" className="btn btn-ghost btn-lg">Find a study</Link>
          </div>
        </div>
      </section>
    </>
  );
}
