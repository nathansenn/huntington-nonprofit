import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { pageMeta, articleLd, breadcrumbLd } from "../../lib/seo";

const PUBLISHED = "2026-06-28";

export const metadata = pageMeta({
  title: "The Honest Math of Hope",
  description:
    "A family, a gene, and the honest search for a way to beat Huntington's disease — what the science really shows, and what we got wrong along the way.",
  path: "/blog/the-honest-math-of-hope",
  keywords: [
    "Huntington's disease",
    "somatic expansion",
    "HD research",
    "honest science",
    "AMT-130",
  ],
});

export default function HonestMathPost() {
  return (
    <>
      <JsonLd
        data={[
          articleLd({
            headline: "The Honest Math of Hope",
            description:
              "A family, a gene, and the honest search for a way to beat Huntington's disease.",
            path: "/blog/the-honest-math-of-hope",
            datePublished: PUBLISHED,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "The Honest Math of Hope", path: "/blog/the-honest-math-of-hope" },
          ]),
        ]}
      />

      <article>
        <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
          <div className="container">
            <p className="eyebrow">Essay</p>
            <h1>The Honest Math of Hope</h1>
            <p className="lead prose">
              A family, a gene, and the honest search for a way to beat Huntington&rsquo;s disease.
            </p>
            <p className="muted" style={{ fontSize: "0.9rem" }}>
              By the Huntington Family Hope Foundation &middot;{" "}
              <time dateTime={PUBLISHED}>June 28, 2026</time>
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="prose">
              <p>
                This foundation has two names at its heart. One is <strong>Crissy</strong> &mdash; a
                young woman with bright red hair and a wide smile, who became a mother and then, years
                before she should have, was taken by Huntington&rsquo;s disease. The other is her son,{" "}
                <strong>Connor</strong>, who is ten years old. Every child of a parent with
                Huntington&rsquo;s inherits a 50% chance of carrying the same gene, and Connor is
                growing up with that question still unanswered.
              </p>
              <p>
                We started this foundation because we couldn&rsquo;t change how Crissy&rsquo;s story
                ended, but we could refuse to sit still. And when we sat down to face Huntington&rsquo;s
                honestly &mdash; not with slogans, but with the actual science &mdash; we found
                something we didn&rsquo;t expect. Not a cure. But a reason for a very particular,
                hard-won kind of hope, and a responsibility to tell the truth about it. This is what
                we&rsquo;ve learned.
              </p>

              <h2>What Huntington&rsquo;s actually is</h2>
              <p>
                Huntington&rsquo;s disease is caused by a single gene. Inside the <em>HTT</em> gene
                sits a short run of DNA &mdash; the letters C-A-G, repeated. In most people that run is
                modest. In Huntington&rsquo;s, it&rsquo;s too long, and the longer it is, the earlier
                symptoms tend to arrive. Because it passes straight down, each child of an affected
                parent has a 50% chance of inheriting it.
              </p>
              <p>
                For decades, HD looked like a sentence written at birth &mdash; a fixed fact you could
                only wait to unfold. The most important thing we learned is that this picture has
                changed.
              </p>
              <p>
                Recent research suggests HD is really a <strong>two-stage</strong> disease. You inherit
                a repeat of a certain length, but that repeat doesn&rsquo;t sit still. Over decades,
                inside the specific brain cells that HD attacks, it slowly <em>grows</em> &mdash; a
                process called somatic expansion. A landmark 2025 single-cell study found that neurons
                seem to tolerate this growth for most of a lifetime, and only begin to fail once the
                repeat expands past roughly 150 copies. (That threshold comes from one lab&rsquo;s
                careful work and is still being confirmed &mdash; we hold it loosely.)
              </p>
              <p>
                Why does that matter? Because it reframes the whole problem. If the disease is driven
                not just by the length you&rsquo;re born with, but by the repeat&rsquo;s{" "}
                <em>ongoing growth</em>, then there&rsquo;s a clock running inside the cell &mdash; and
                a clock is something you might be able to slow.
              </p>
              <p>
                And we know, from human genetics, roughly what runs that clock. Large studies of HD
                families found that genes controlling DNA repair set the pace: <strong>MSH3</strong> and{" "}
                <strong>PMS1</strong> speed the repeat&rsquo;s growth and bring symptoms earlier, while{" "}
                <strong>FAN1</strong> does the opposite &mdash; it slows the growth and delays onset.
                These aren&rsquo;t guesses. They&rsquo;re among the strongest, most reproducible signals
                in the genetics of when HD begins. The disease has an engine, and we can see its parts.
              </p>

              <h2>Where the science actually is</h2>
              <p>
                Let us be completely clear about where things stand:{" "}
                <strong>
                  there is no cure for Huntington&rsquo;s disease, and no approved treatment that slows
                  it.
                </strong>{" "}
                The medicines available today ease specific symptoms, like the involuntary movements
                called chorea, but they don&rsquo;t touch the underlying disease. Anyone who tells you
                otherwise is not telling you the truth.
              </p>
              <p>
                What <em>is</em> true &mdash; and genuinely new &mdash; is that for the first time, a
                real pipeline of treatments aimed at the biology of HD is being tested in people. A few
                of the roads:
              </p>
              <ul>
                <li>
                  <strong>Lowering the harmful protein.</strong> The furthest-along candidate,{" "}
                  <strong>AMT-130</strong> (a one-time gene therapy), reported a roughly 75% slowing of
                  decline on a composite clinical scale at three years. But that was measured against
                  an external natural-history comparison group rather than a randomized placebo &mdash;
                  a comparison regulators have openly debated &mdash; in a small, early-stage study, and
                  it is <em>not</em> approved. It&rsquo;s a genuinely promising early signal that a
                  proper controlled trial has not yet confirmed.
                </li>
                <li>
                  <strong>Slowing the repeat&rsquo;s growth</strong> &mdash; the newest frontier. Drugs
                  that reduce MSH3 or PMS1, or boost FAN1, aim to slow the somatic clock itself. One,{" "}
                  <strong>SKY-0515</strong>, lowered both huntingtin and PMS1 in an early-2026 read-out
                  of its trial &mdash; a substantial reduction in a laboratory measurement (a
                  biomarker), not yet evidence that patients feel or function any better.
                </li>
                <li>
                  <strong>Editing the repeat itself.</strong> The healthy version of the gene contains a
                  natural &ldquo;brake&rdquo; &mdash; an interruption in the repeat &mdash; and losing it
                  is linked to onset years earlier. Gene editing can silently restore that brake, though
                  so far only in lab dishes, not in people.
                </li>
                <li>
                  <strong>Protecting and replacing neurons.</strong> The first <em>pluripotent</em>{" "}
                  stem-cell-derived therapy reached its first patient in 2026 &mdash; a 21-person safety
                  study, with no benefit shown yet.
                </li>
              </ul>
              <p>
                We also learned a humbling lesson from what <em>didn&rsquo;t</em> work. An earlier drug,
                tominersen, successfully lowered the harmful protein by about 40% &mdash; and yet its
                trial was halted, because patients didn&rsquo;t benefit, and the most heavily-dosed
                group appeared to do <em>worse</em>.{" "}
                <strong>Lowering the protein is not the same as helping the person.</strong> We keep that
                fact close, because it&rsquo;s the difference between a hopeful mechanism and a proven
                medicine.
              </p>

              <h2>Our own research &mdash; and the part we&rsquo;re proudest of</h2>
              <p>
                We didn&rsquo;t want to just read the science. We wanted to understand it well enough to
                ask our own questions. So we used advanced AI models to build a map of these roads and to{" "}
                <em>pressure-test the numbers</em>: if you slowed the repeat&rsquo;s growth, how much
                might you delay the disease? Where were the real bottlenecks?
              </p>
              <p>
                The models produced some striking, hopeful figures. And then we did the single most
                important thing in this entire effort.
              </p>
              <p>
                <strong>We tried to break them.</strong>
              </p>
              <p>
                We ran our conclusions through a structured adversarial review &mdash; ten AI-role-played
                expert perspectives (a geneticist, a repair biochemist, a gene-editing specialist, a
                clinical trialist, a statistician, a skeptic whose only job was to find fatal flaws) set
                loose to attack our own work, with a human checking the strongest objections and a
                battery of tests designed to stress every assumption. Then we ran those tests.
              </p>
              <p>
                They found a real problem. Our model of &ldquo;slow the repeat, delay the disease&rdquo;
                had over-promised &mdash; badly. It predicted that partially reducing MSH3 could delay
                onset by <em>decades</em>. But nature has already run a version of that experiment:
                people who carry gene variants that slow the repeat&rsquo;s growth have their onset
                delayed by only about <strong>one to six years</strong>, not decades &mdash; an
                over-estimate of very roughly ten- to twenty-fold.
              </p>
              <p>
                So we corrected it, and we published the correction &mdash; openly, in plain language,
                alongside the mistake. Because here is what we believe:{" "}
                <strong>
                  a model that &ldquo;predicts a cure&rdquo; is a hypothesis to test, never a promise to
                  make.
                </strong>{" "}
                The direction our science points is supported by human genetics &mdash; but it has never
                been proven by an actual treatment, and the <em>magnitude</em> has never been tested in a
                person. We will not dress up a hopeful calculation as a fact and hand it to a frightened
                family.
              </p>
              <p>
                The honest bottom line: the somatic-expansion clock is the best-supported{" "}
                <em>direction</em> in HD research today, and the decisive experiment is identifiable
                &mdash; a trial that measures whether slowing the repeat&rsquo;s growth in a person
                actually produces a proportional clinical benefit, years before symptoms would appear.
                That is the road we watch above all others.
              </p>

              <h2>Honest hope</h2>
              <p>
                If you&rsquo;ve read this far, you might notice we haven&rsquo;t offered you a miracle.
                We&rsquo;ve offered something we think is more durable: a direction grounded in evidence,
                a clear-eyed account of what&rsquo;s proven and what isn&rsquo;t, and a promise to keep
                telling you the truth as it changes.
              </p>
              <p>
                That&rsquo;s the whole idea behind how we work. We use AI to keep pace with a
                fast-moving field, we stress-test everything against primary sources and against our own
                harshest skeptics, a human reviews it, and then we give it away &mdash; free, openly
                licensed, in plain language &mdash; so that no family has to choose between impenetrable
                jargon and dangerous hype.
              </p>
              <p>
                If Huntington&rsquo;s is part of your family&rsquo;s story too, please know two things.
                First, you are not alone &mdash; organizations like <Link href="/resources">HDSA, HDYO,
                and the Enroll-HD research study</Link> exist to walk beside you, and{" "}
                <Link href="/trials">joining that research</Link> helps every future patient. Second,
                none of the science above is proven yet, and none of it is a cure &mdash; but for the
                first time, it is aimed at the <em>root</em> of what took Crissy, not just its symptoms.
              </p>
              <p>
                We can&rsquo;t know how Connor&rsquo;s story will go. What we can promise is that
                we&rsquo;ll face it with our facts straight and our hearts wide open. He is ten years
                old, with his whole life ahead of him.
              </p>
              <blockquote>For Crissy. For Connor. For every family living with HD.</blockquote>
            </div>

            <div className="callout info" style={{ marginTop: "36px" }}>
              <span className="callout-icon" aria-hidden="true">ℹ️</span>
              <p>
                This post is educational, not medical advice. It describes investigational research and
                therapies that are not approved cures; where the science is uncertain, we&rsquo;ve said
                so. It was produced with AI research assistance and human review, grounded in primary
                sources. Please talk with a qualified clinician or genetic counselor about your own
                situation.
              </p>
            </div>

            <div className="btn-row" style={{ marginTop: "28px" }}>
              <Link href="/science" className="btn btn-primary">
                Read the full science
              </Link>
              <Link href="/research" className="btn btn-ghost">
                See our open research
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
