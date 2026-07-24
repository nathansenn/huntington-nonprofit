"use client";

import { useMemo, useState } from "react";
import { trialFilters, trials } from "../lib/trials";

const initial = { situation: "", stage: "", age: "" };

export default function TrialFinder() {
  const [answers, setAnswers] = useState(initial);
  const [started, setStarted] = useState(false);

  const results = useMemo(() => {
    if (!started) return [];
    return trials.filter((t) => {
      if (answers.situation && !t.situations.includes(answers.situation)) return false;
      if (answers.stage && t.stages.length && !t.stages.includes(answers.stage)) return false;
      if (answers.age === "under18" && !t.includesMinors) return false;
      return true;
    });
  }, [answers, started]);

  const set = (key) => (e) => {
    setAnswers((a) => ({ ...a, [key]: e.target.value }));
    setStarted(true);
  };

  const reset = () => {
    setAnswers(initial);
    setStarted(false);
  };

  return (
    <div>
      <div className="finder-grid">
        {trialFilters.map((f) => (
          <label key={f.key} className="finder-field">
            <span>{f.label}</span>
            <select value={answers[f.key]} onChange={set(f.key)}>
              <option value="">Any / not sure</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {started && (
        <div className="finder-results">
          <div className="finder-summary">
            <strong>
              {results.length} {results.length === 1 ? "study" : "studies"} may be relevant
            </strong>
            <button type="button" className="btn btn-ghost" onClick={reset}>
              Start over
            </button>
          </div>

          {results.length === 0 && (
            <div className="callout note">
              <span className="callout-icon" aria-hidden="true">💡</span>
              <p>
                Nothing in our list matches those answers — but that does <strong>not</strong> mean
                nothing is available. New studies open often, and many are not listed here. The best
                next steps are{" "}
                <a href="https://www.enroll-hd.org/" target="_blank" rel="noopener noreferrer">
                  Enroll-HD
                </a>{" "}
                and your nearest HD clinic or Center of Excellence.
              </p>
            </div>
          )}

          {results.map((t) => (
            <article key={t.id} className="trial-card">
              <div className="program-head">
                <h3>{t.name}</h3>
                <span className={`tag ${t.tagClass}`}>{t.statusLabel}</span>
              </div>
              <p className="sponsor">{t.sponsor}</p>
              <p>{t.what}</p>
              <p className="trial-elig">
                <strong>Who it's for:</strong> {t.eligibility}
              </p>
              <a href={t.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                Official study information &rarr;
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
