"""
Exploratory Huntington's disease computational models  (v2, verified params).

Hypothesis-generation for a nonprofit that REJECTS false-hope claims.
NOT proof of a cure. No personal probabilities for any individual.
Every parameter is cited; assumptions are stated; the biggest assumption
(that slowing somatic expansion delays clinical onset) is UNTESTED in humans.

Verified parameter sources (from adversarial research synthesis, 2026-06-28):
  Langbehn 2004/2010 (PMC3048807): M(CAG)=21.54+exp(9.556-0.1460*CAG);
     SD(CAG)=sqrt(35.55+exp(17.72-0.3269*CAG)); onset ~ LOGISTIC per fixed CAG.
  Mouse Q140 Msh3 dose-response (PMC11257559): expansion 8.8 (WT) / 2.3 (het) /
     0.3 (homKO) repeats/month  =>  rate multipliers 1.0 / 0.26 / 0.034.
  Toxicity threshold ~150 somatic CAG (Handsaker Cell 2025; single lab, medium
     confidence; swept 120-180 below).
  CAG explains ~59-70% of onset variance; residual ~30-40% (only ~40% heritable).
"""
import json
import numpy as np
from scipy.optimize import brentq

rng = np.random.default_rng(7)
LAG = 3.0            # yrs, somatic-threshold crossing -> clinical motor onset
LIFE = 90.0         # "prevented within lifespan" horizon

# ---- Langbehn onset (logistic) --------------------------------------------
def lb_mean(cag):
    return 21.54 + np.exp(9.556 - 0.1460 * cag)

def lb_sd(cag):
    return np.sqrt(35.55 + np.exp(17.72 - 0.3269 * cag))

def lb_sample(cag, n):
    # logistic scale s = SD*sqrt(3)/pi
    s = lb_sd(cag) * np.sqrt(3) / np.pi
    return lb_mean(cag) + rng.logistic(0, 1, n) * s

# ---- MSH3 dose-response (mouse-calibrated), rate multiplier vs knockdown ----
# Fit phi(m) = FLOOR + (1-FLOOR)*m^H to (m,mult): (1,1),(0.5,0.26),(0,0.034)
PHI_FLOOR = 0.034
def _fit_hill():
    # solve 0.26 = FLOOR + (1-FLOOR)*0.5^H
    target = (0.26 - PHI_FLOOR) / (1 - PHI_FLOOR)
    return np.log(target) / np.log(0.5)
PHI_H = _fit_hill()   # ~2.10

def phi(knockdown):
    """Relative somatic-expansion RATE at MSH3 knockdown fraction K in [0,1]."""
    m = np.clip(1.0 - knockdown, 0.0, 1.0)
    return PHI_FLOOR + (1 - PHI_FLOOR) * m ** PHI_H

# ---- Core: onset delay from an expansion brake -----------------------------
# Calibrate untreated somatic-threshold crossing to Langbehn onset - LAG.
# A brake of constant relative rate phi, started at age t_treat, time-stretches
# the REMAINING trajectory by 1/phi. Hence (threshold & phase-shape cancel):
#     crossing_treated = t_treat + (onset - LAG - t_treat)/phi
#     onset_delay      = (onset - LAG - t_treat) * (1/phi - 1)
def onset_delay(cag, knockdown, t_treat, onset=None):
    if onset is None:
        onset = lb_mean(cag)
    remaining = onset - LAG - t_treat
    if remaining <= 0:
        return 0.0  # brake started after crossing: no benefit ("point of no return")
    return remaining * (1.0 / phi(knockdown) - 1.0)

def new_onset(cag, knockdown, t_treat, onset=None):
    if onset is None:
        onset = lb_mean(cag)
    return onset + onset_delay(cag, knockdown, t_treat, onset)

def prevented(cag, knockdown, t_treat, onset=None, horizon=LIFE):
    return new_onset(cag, knockdown, t_treat, onset) >= horizon


def experiment_1_dose_delay():
    """Onset delay & prevention vs MSH3 knockdown, brake started at age 10."""
    res = {}
    for cag in [42, 45, 50, 60]:
        row = {}
        for K in [0.25, 0.41, 0.50, 0.75, 0.83, 0.90, 1.0]:
            d = onset_delay(cag, K, t_treat=10)
            row[f"{int(K*100)}%_knockdown"] = {
                "rate_multiplier_phi": round(float(phi(K)), 3),
                "onset_delay_yrs": round(float(d), 1),
                "new_onset_age": round(float(new_onset(cag, K, 10)), 1),
                "prevented_within_life": bool(prevented(cag, K, 10)),
            }
        res[f"CAG{cag}_onset~{lb_mean(cag):.0f}"] = row
    return res

def experiment_2_value_of_early():
    """Onset delay vs treatment-start age (50% knockdown); point of no return."""
    res = {}
    for cag in [45, 50]:
        onset = lb_mean(cag)
        row = {}
        for t in [5, 10, 20, 30, int(onset - LAG - 1)]:
            row[f"start_age_{t}"] = {
                "onset_delay_yrs": round(float(onset_delay(cag, 0.50, t)), 1),
                "prevented": bool(prevented(cag, 0.50, t)),
            }
        res[f"CAG{cag}_onset~{onset:.0f}"] = row
    return res

def experiment_3_bliss_combo():
    """Combination: expansion brake x HTT lowering under Bliss independence.
    p_brake = modeled P(onset-free by 90) for a population at CAG45 given a brake.
    p_lower = ASSUMED independent onset-delay effect of protein lowering (range),
              because NO human data establish an onset-delay from HTT lowering.
    Only valid for MECHANISTICALLY DISTINCT pairs (expansion vs protein);
    same-pathway pairs (MSH3+PMS1) are likely REDUNDANT, not independent."""
    cag = 45
    onset = lb_sample(cag, 40000)
    def p_free_by_90(K, t_treat=10):
        no = np.array([new_onset(cag, K, t_treat, o) for o in onset])
        return float(np.mean(no >= 90))
    out = {}
    for K in [0.41, 0.50]:
        p_brake = p_free_by_90(K)
        for p_lower in [0.05, 0.10, 0.20]:  # ASSUMED, illustrative
            comb = 1 - (1 - p_brake) * (1 - p_lower)
            out[f"brake{int(K*100)}%_x_lowering{int(p_lower*100)}%"] = {
                "p_brake_onsetfree90": round(p_brake, 3),
                "p_lowering_ASSUMED": p_lower,
                "bliss_combined": round(comb, 3),
                "note": "combined valid ONLY if independent (distinct levels)",
            }
    return out

def experiment_4_sensitivity():
    """First-order (variance-based) sensitivity of predicted onset-delay
    (CAG45, 50% knockdown, start age 10) to uncertain inputs.
    Because threshold & phase-kinetics CANCEL under onset-calibration, the
    testable drivers are the dose-response (H, FLOOR), LAG, and onset."""
    N = 40000
    # sample uncertain params across plausible ranges
    H = rng.uniform(1.6, 2.6, N)               # Hill exponent uncertainty
    FLOOR = rng.uniform(0.01, 0.08, N)          # residual rate at full KO
    lag = rng.uniform(1, 5, N)
    onset = lb_sample(45, N)
    threshold = rng.uniform(120, 180, N)        # included to SHOW it cancels
    K = 0.50
    m = 1 - K
    phis = FLOOR + (1 - FLOOR) * m ** H
    remaining = onset - lag - 10
    y = np.where(remaining > 0, remaining * (1/phis - 1), 0.0)
    def first_order(x):
        # variance of conditional mean over 20 bins / total variance
        bins = np.digitize(x, np.quantile(x, np.linspace(0, 1, 21)[1:-1]))
        means = np.array([y[bins == b].mean() for b in range(len(np.unique(bins)))])
        counts = np.array([np.sum(bins == b) for b in range(len(np.unique(bins)))])
        cond_mean_var = np.average((means - y.mean())**2, weights=counts)
        return float(cond_mean_var / y.var())
    return {
        "output": "onset_delay_yrs (CAG45, 50% KD, start age 10)",
        "mean_delay_yrs": round(float(y.mean()), 1),
        "first_order_sensitivity_index": {
            "hill_exponent_H": round(first_order(H), 3),
            "residual_floor": round(first_order(FLOOR), 3),
            "lag": round(first_order(lag), 3),
            "langbehn_onset": round(first_order(onset), 3),
            "threshold_150 (should be ~0: cancels)": round(first_order(threshold), 3),
        },
    }

def experiment_5_threshold_sweep():
    """Show the onset-DELAY prediction is robust to the uncertain threshold,
    because untreated crossing is anchored to observed onset (threshold cancels).
    We verify numerically by integrating an explicit accelerating kinetic."""
    def integrate_cross(cag, K, thr, t_treat=10):
        # explicit accelerating velocity; alpha calibrated so untreated=onset-LAG
        def vshape(L):
            return 0.5 * (1 + 5.0 / (1 + np.exp(-(L - 80) / 10.0)))
        Ls = np.linspace(cag, thr, 4000)
        I = np.trapz(1.0 / vshape(Ls), Ls) if hasattr(np, "trapz") else np.trapezoid(1.0/vshape(Ls), Ls)
        onset = lb_mean(cag)
        alpha = I / (onset - LAG)               # calibrate
        # untreated time to reach L(t_treat)
        def tof(Lstart, Lend, mult):
            Lg = np.linspace(Lstart, Lend, 2000)
            iv = 1.0 / (alpha * vshape(Lg) * mult)
            return (np.trapezoid(iv, Lg) if hasattr(np, "trapezoid") else np.trapz(iv, Lg))
        # find L at age t_treat (untreated)
        from scipy.optimize import brentq as _bq
        Lt = _bq(lambda L: tof(cag, L, 1.0) - t_treat, cag + 1e-6, thr - 1e-6)
        cross = t_treat + tof(Lt, thr, phi(K))
        return cross - onset  # delay
    res = {}
    for thr in [120, 135, 150, 165, 180]:
        res[f"threshold_{thr}"] = round(float(integrate_cross(45, 0.50, thr)), 1)
    res["conclusion"] = "onset-delay ~invariant to threshold (anchored to onset)"
    return res

def experiment_6_population_mc():
    """Fraction of a carrier population meaningfully helped by a fixed brake,
    accounting for logistic onset scatter. 'Meaningful' = >=10 yr delay or
    prevented. Reported per CAG; NOT a personal probability."""
    res = {}
    N = 100000
    for cag in [42, 45, 50]:
        onset = lb_sample(cag, N)
        for K in [0.41, 0.50]:
            delays = np.array([onset_delay(cag, K, 10, o) for o in onset])
            no = onset + delays
            res[f"CAG{cag}_KD{int(K*100)}%"] = {
                "median_delay_yrs": round(float(np.median(delays)), 1),
                "p10_delay": round(float(np.percentile(delays, 10)), 1),
                "p90_delay": round(float(np.percentile(delays, 90)), 1),
                "frac_prevented_by_90": round(float(np.mean(no >= 90)), 3),
                "frac_delay_ge_10yr": round(float(np.mean(delays >= 10)), 3),
            }
    return res


def main():
    out = {
        "MODEL_DISCLAIMER": (
            "Exploratory, assumption-driven hypothesis-generation. NOT proof of a cure; "
            "no cure for HD exists. The central assumption — that slowing somatic CAG "
            "expansion delays clinical onset proportionally — has NEVER been tested in "
            "humans. Dose-response is calibrated from MOUSE Msh3 data mapped to humans. "
            "No personal predictions for any individual."
        ),
        "dose_response_fit": {"phi_floor": PHI_FLOOR, "hill_exponent": round(PHI_H, 3),
                              "source": "mouse Q140 Msh3 WT/het/KO, PMC11257559"},
        "exp1_dose_delay_start_age10": experiment_1_dose_delay(),
        "exp2_value_of_early_intervention": experiment_2_value_of_early(),
        "exp3_bliss_combination_bounds": experiment_3_bliss_combo(),
        "exp4_sensitivity": experiment_4_sensitivity(),
        "exp5_threshold_robustness": experiment_5_threshold_sweep(),
        "exp6_population_monte_carlo": experiment_6_population_mc(),
    }
    print(json.dumps(out, indent=2))
    with open("hd_model_results.json", "w") as f:
        json.dump(out, f, indent=2)


if __name__ == "__main__":
    main()
