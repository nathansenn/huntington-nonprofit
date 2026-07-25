import Link from "next/link";
import TrialFinder from "../components/TrialFinder";
import JsonLd from "../components/JsonLd";
import { pageMeta, breadcrumbLd, medicalWebPageLd } from "../lib/seo";
import { trialsUpdated, stoppedPrograms } from "../lib/trials";

export const metadata = pageMeta({
  title: "Find an HD Study — Research & Trial Finder",
  description:
    "A plain-language guide to Huntington's disease research studies and clinical trials, and how families can take part. Information only — always confirm with your clinician.",
  path: "/trials",
  keywords: [
    "Huntington's disease clinical trials",
    "HD research studies",
    "Enroll-HD",
    "join HD research",
  ],
});

const steps = [
  {
    icon: "🩺",
    title: "Talk to an HD clinician",
    body: "An HD specialist or Center of Excellence is the single best route into research. They know which studies are open near you and whether one fits your situation.",
  },
  {
    icon: "📋",
    title: "Consider Enroll-HD first",
    body: "Enroll-HD is a worldwide observational study open to people with HD, people at risk, and family members. It doesn't test a drug — it builds the data the whole field relies on, and it's often the doorway to other trials.",
  },
  {
    icon: "🧬",
    title: "Know that testing rules vary",
    body: "Some drug trials require a confirmed genetic test result. That's a significant personal decision, ideally made as an informed adult with genetic counseling — never rushed for the sake of a study.",
  },
  {
    icon: "🤝",
    title: "Bring someone with you",
    body: "Trial conversations are a lot to absorb. Bring a family member or advocate, and ask for the consent documents in advance so you can read them at home.",
  },
];

export default function TrialsPage() {
  return (
    <>
      <JsonLd
        data={[
          medicalWebPageLd({
            name: "Huntington's Disease Research & Trial Finder",
            description:
              "Plain-language guide to HD studies and how families can take part.",
            path: "/trials",
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Find a Study", path: "/trials" },
          ]),
        ]}
      />

      <section className="section section-tight" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <p className="eyebrow">Find a study</p>
          <h1>Research needs families &mdash; and families deserve a way in</h1>
          <p className="lead prose">
            Huntington&rsquo;s research only moves as fast as families let it. This page explains, in
            plain language, what studies exist, who they&rsquo;re for, and how to take part &mdash;
            without the jargon.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout info" style={{ marginBottom: "30px" }}>
            <span className="callout-icon" aria-hidden="true">ℹ️</span>
            <p>
              <strong>Please read this first.</strong> This tool is for information only. It is not
              medical advice, it is not a complete list of studies, and it cannot tell you whether
              you are eligible &mdash; only a study team can do that. Details change often. Always
              confirm with your clinician and the official study record before acting on anything
              here. <em>Last reviewed {trialsUpdated}.</em>
            </p>
          </div>

          <div className="section-head">
            <h2>Explore studies by situation</h2>
            <p className="lead">
              Answer as much or as little as you like. Nothing you choose is saved or sent anywhere
              &mdash; this runs entirely in your browser.
            </p>
          </div>

          <TrialFinder />
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-soft)" }}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Important</p>
            <h2>Programs that have stopped</h2>
            <p className="lead">
              Registry listings can lag behind a sponsor&rsquo;s decision. We list recently
              discontinued programs here so no family spends hope, or a trip, on a study that
              is no longer going ahead.
            </p>
          </div>
          <div className="grid grid-2">
            {stoppedPrograms.map((p) => (
              <article className="card" key={p.name} style={{ borderColor: "#eccdd4", background: "var(--rose-soft)" }}>
                <h3 style={{ marginTop: 0 }}>{p.name}</h3>
                <p className="mb-0">{p.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How to take part</p>
            <h2>Four things worth knowing</h2>
          </div>
          <div className="grid grid-2">
            {steps.map((s) => (
              <article className="card" key={s.title}>
                <div className="card-icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p className="mb-0">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: "start", gap: "40px" }}>
            <div className="prose">
              <h2 className="mt-0">Questions worth asking a study team</h2>
              <ul className="list-check">
                <li>What exactly is being tested, and what are the alternatives to joining?</li>
                <li>What will I have to do &mdash; how many visits, how far, over how long?</li>
                <li>Are there procedures like lumbar punctures, MRIs, or surgery?</li>
                <li>Is there a placebo group, and what are my chances of receiving it?</li>
                <li>What happens if I want to stop? (You can always stop.)</li>
                <li>Will travel, time off work, or childcare be covered?</li>
                <li>Will I learn my own results &mdash; and do I want to?</li>
                <li>What happens after the study ends &mdash; can I keep receiving the treatment?</li>
              </ul>
            </div>
            <aside className="card">
              <h3 style={{ marginTop: 0 }}>Where to search for yourself</h3>
              <p>
                Our list is a starting point, not a registry. These are the authoritative sources:
              </p>
              <p>
                <a href="https://www.enroll-hd.org/" target="_blank" rel="noopener noreferrer">
                  Enroll-HD
                </a>{" "}
                &mdash; the global HD observational study.
              </p>
              <p>
                <a href="https://clinicaltrials.gov/search?cond=Huntington%20Disease" target="_blank" rel="noopener noreferrer">
                  ClinicalTrials.gov
                </a>{" "}
                &mdash; the official U.S. registry; search &ldquo;Huntington disease.&rdquo;
              </p>
              <p>
                <a href="https://hdsa.org/" target="_blank" rel="noopener noreferrer">
                  HDSA
                </a>{" "}
                &mdash; U.S. helpline and Centers of Excellence.
              </p>
              <p className="mb-0">
                <a href="https://www.hdyo.org/" target="_blank" rel="noopener noreferrer">
                  HDYO
                </a>{" "}
                &mdash; for young people in HD families.
              </p>
            </aside>
          </div>
          <p style={{ marginTop: "28px" }}>
            <Link href="/science" className="btn btn-primary">
              Understand the science behind these studies &rarr;
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
