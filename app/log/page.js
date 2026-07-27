import Link from "next/link";
import JsonLd from "../components/JsonLd";
import { pageMeta, breadcrumbLd, SITE_URL } from "../lib/seo";
import runLog from "../../research-engine/log/runs.json";

export const metadata = pageMeta({
  title: "Research Log — What the Work Produced",
  description:
    "An open log of every automated Huntington's disease research run: what was swept, what changed, what it cost, and what was published.",
  path: "/log",
});

const PRICE_IN = 5.0;
const PRICE_OUT = 25.0;

function costOf(run) {
  const t = run.tokens || 0;
  return (t * 0.8 * PRICE_IN + t * 0.2 * PRICE_OUT) / 1e6;
}

function outputsOf(run) {
  const o = run.outputs || {};
  return (
    (o.verifiedChanges || 0) +
    (o.siteCorrections || 0) +
    (o.findingsPublished || 0) +
    (o.predictionsScored || 0) +
    (o.safetyIssuesCaught || 0)
  );
}

const LABELS = {
  verifiedChanges: "verified findings",
  siteCorrections: "site corrections",
  findingsPublished: "published write-ups",
  predictionsScored: "predictions scored",
  safetyIssuesCaught: "safety items flagged",
};

export default function LogPage() {
  const runs = [...runLog.runs].reverse();
  const totalCost = runLog.runs.reduce((s, r) => s + costOf(r), 0);
  const totalOutputs = runLog.runs.reduce((s, r) => s + outputsOf(r), 0);
  const totalTokens = runLog.runs.reduce((s, r) => s + (r.tokens || 0), 0);
  const perOutput = totalOutputs ? totalCost / totalOutputs : null;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Research Log", path: "/log" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Dataset",
            name: "Huntington Family Hope Foundation research operations log",
            description:
              "Open log of automated HD research runs with outputs and estimated cost.",
            url: `${SITE_URL}/log`,
            license: "https://creativecommons.org/licenses/by/4.0/",
          },
        ]}
      />

      <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <p className="eyebrow">Research log</p>
          <h1>What the work actually produced</h1>
          <p className="lead prose">
            Our research runs on donated and granted AI compute. We think anyone funding that
            deserves to see exactly what it bought &mdash; so every run is logged here, with what it
            found, what it cost, and what came of it. Including the runs that found nothing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats" style={{ marginBottom: "34px" }}>
            <div className="stat">
              <strong>{runLog.runs.length}</strong>
              <span>research runs logged</span>
            </div>
            <div className="stat">
              <strong>{totalOutputs}</strong>
              <span>verified outputs produced</span>
            </div>
            <div className="stat">
              <strong>{perOutput === null ? "—" : `$${perOutput.toFixed(2)}`}</strong>
              <span>estimated cost per output</span>
            </div>
          </div>

          <div className="callout info" style={{ marginBottom: "30px" }}>
            <span className="callout-icon" aria-hidden="true">💡</span>
            <p>
              Roughly <strong>${totalCost.toFixed(0)}</strong> of AI compute (about{" "}
              {(totalTokens / 1e6).toFixed(1)}M tokens) has produced the {totalOutputs} verified
              outputs behind this site &mdash; the science pages, the trial finder, the published
              findings, and the corrections. Costs are estimates for transparency, not a bill.
            </p>
          </div>

          <div className="log-list">
            {runs.map((r) => {
              const outs = Object.entries(r.outputs || {}).filter(([, v]) => v > 0);
              return (
                <article className="log-entry" key={r.id}>
                  <div className="log-head">
                    <div>
                      <h3>{r.workflow}</h3>
                      <span className="muted" style={{ fontSize: "0.86rem" }}>
                        {r.date} &middot; {r.trigger}
                        {r.tokens ? ` · ${(r.tokens / 1000).toFixed(0)}k tokens · ~$${costOf(r).toFixed(2)}` : ""}
                      </span>
                    </div>
                    <span className={`tag ${outputsOf(r) ? "tag-clinic" : "tag-paused"}`}>
                      {outputsOf(r) ? `${outputsOf(r)} outputs` : "no change found"}
                    </span>
                  </div>
                  <p>{r.summary}</p>
                  {outs.length > 0 && (
                    <div className="log-outputs">
                      {outs.map(([k, v]) => (
                        <span key={k} className="log-chip">
                          {v} {LABELS[k] || k}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: "start", gap: "40px" }}>
            <div className="prose">
              <h2 className="mt-0">What runs on its own</h2>
              <p>
                A watchdog checks <strong>every study we publish</strong> against the live trial
                registry each day, and raises an alert if one has stopped recruiting or been
                terminated while our page still presents it as open. It uses no AI credit at all.
              </p>
              <p>
                We built it because of a real incident: a trial was discontinued by its sponsor while
                the public registry still displayed it as recruiting. A family reading our site could
                have chased a study that no longer existed.
              </p>
              <p>
                Alongside it, a deeper AI-powered sweep of the literature, registries and sponsor
                announcements runs on a slower cadence &mdash; because that one does cost credits, and
                paying repeatedly to confirm &ldquo;nothing changed&rdquo; would be waste.
              </p>
            </div>
            <aside className="card">
              <h3 style={{ marginTop: 0 }}>Our rule on spending</h3>
              <p>
                Credits are only worth spending if something verifiable comes out. Our accounting
                tracks outputs per run and warns us when several runs in a row produce nothing
                material &mdash; the signal to slow the cadence down rather than keep paying.
              </p>
              <p className="mb-0">
                <Link href="/engine">See how the engine works &rarr;</Link>
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
