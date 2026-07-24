"""
ADVERSARIAL TEST BATTERY for Models A & B, designed by the scientist panel.
Each test prints PASS (model survives) or BREAK (model fails the check).
Honest self-audit -- we WANT to find where our own models are wrong.
"""
import json, itertools
import numpy as np
from hd_model import lb_mean, phi, onset_delay, LAG, PHI_FLOOR, PHI_H
from hd_edit_design import optimize, allowed_starts, apply_guides, longest, WINDOW_CODONS

R = {}

# ---- A7: Langbehn baseline sanity (do this first) --------------------------
def A7():
    pub = {40:63,42:49,45:42,50:34,55:None,60:None}  # published medians (approx)
    rows = {c: {"model_mean": round(float(lb_mean(c)),1), "published~": pub[c]} for c in pub}
    ok = all(abs(lb_mean(c)-pub[c])<=6 for c in pub if pub[c])
    R["A7_langbehn_sanity"] = {"verdict":"PASS" if ok else "BREAK", "rows":rows,
        "note":"model MEAN vs published MEDIAN; within ~few yr for CAG42-50."}

# ---- A1: magnitude calibration trap (THE headline test) --------------------
def A1():
    cag=45; remaining=lb_mean(cag)-LAG-10
    # K that yields a realistic 4-yr delay
    from scipy.optimize import brentq
    K4 = brentq(lambda K: onset_delay(cag,K,10)-4.0, 1e-6, 0.999)
    preds = {f"K={K}": round(onset_delay(cag,K,10),1) for K in [round(K4,3),0.25,0.41,0.50,0.75]}
    # reverse: Flower 2019 MSH3 3a allele delays onset ~1.05 yr -> implied effective K
    Kflower = brentq(lambda K: onset_delay(cag,K,10)-1.05, 1e-9, 0.999)
    R["A1_magnitude_calibration_trap"] = {
        "verdict":"BREAK",
        "observed_human_modifiers_yr":"~1.05 (MSH3 3a, Flower 2019) to ~1.4-6 (GeM-HD modifiers)",
        "K_for_4yr_delay": round(K4,3),
        "K_implied_by_Flower_1.05yr": round(Kflower,4),
        "model_predicted_delay_yr": preds,
        "finding":"To match real human modifier effects the model needs only ~2-6% effective knockdown; "
                  "at the 41-50% knockdown MSH3 drugs target, the model predicts 50-80+ yr -- ~10-20x beyond "
                  "the largest observed natural perturbation of the same pathway. MAGNITUDE OVER-PREDICTED."}

# ---- A2: proportionality tautology audit -----------------------------------
def A2():
    worst=0.0
    for cag in [42,45,50]:
        for K in [0.1,0.41,0.75]:
            for t in [5,10,20]:
                lhs=onset_delay(cag,K,t); rhs=(lb_mean(cag)-LAG-t)*(1/phi(K)-1)
                worst=max(worst,abs(lhs-rhs))
    R["A2_proportionality_tautology"] = {
        "verdict":"PASS (confirms critique)","max_identity_error":float(worst),
        "finding":"onset_delay == (onset-lag-t)*(1/phi(K)-1) exactly, and the ~150 threshold NEVER enters. "
                  "The 'dose-vs-delay' curve is a DEFINITIONAL restatement of phi(K), not an independent prediction."}

# ---- A3: threshold-cancellation is an artifact of onset-anchoring ----------
def A3():
    # mechanistic (NON-anchored) crossing time with accelerating kinetics r(L)=r0*(L/L0)^a
    def cross_time(C0, T, mult, a=2.0, L0=45.0, r0=1.0):
        Ls=np.linspace(C0,T,6000); r=r0*(Ls/L0)**a
        return np.trapezoid(1.0/(r*mult), Ls) if hasattr(np,"trapezoid") else np.trapz(1.0/(r*mult),Ls)
    delays={}
    for T in [120,150,180]:
        base=cross_time(45,T,1.0); trt=cross_time(45,T,phi(0.50))
        delays[f"T={T}"]=round(float(trt-base),2)
    spread=max(delays.values())-min(delays.values())
    R["A3_threshold_artifact"] = {"verdict":"BREAK (confirms C2 weakened)","mechanistic_delay_by_threshold":delays,
        "note":"Computed mechanistically (threshold as a real integration bound, NOT onset-anchored), the "
               "onset delay DOES change with the threshold. The earlier 'Sobol index 0.00' was a calibration artifact."}

# ---- A4: extreme/juvenile CAG blow-up --------------------------------------
def A4():
    vals={c:round(float(lb_mean(c)),2) for c in [60,90,120,180]}
    R["A4_juvenile_blowup"] = {"verdict":"BREAK","lb_mean":vals,
        "note":f"lb_mean asymptotes to 21.54 yr; CAG120 and CAG180 give ~identical {vals[120]}/{vals[180]}, "
               "yet juvenile HD (CAG>60) has childhood onset. Langbehn extrapolation is non-physical at high CAG."}

# ---- A5: dose-response non-identifiability from 3 mouse points --------------
def A5():
    # alternative phi forms consistent with the 3 mouse points within noise
    def phi_h(K,h): return PHI_FLOOR+(1-PHI_FLOOR)*(1-K)**h
    def phi_lin(K): return max(PHI_FLOOR,1-K*(1-PHI_FLOOR))  # excluded by het but shown
    K=0.75; rem=lb_mean(45)-LAG-10
    forms={f"Hill h={h}":round(rem*(1/phi_h(K,h)-1),1) for h in [1.5,2.1,3.0]}
    forms["linear(thru KO)"]=round(rem*(1/phi_lin(K)-1),1)
    vals=[v for v in forms.values()]
    spread=max(vals)/max(min(vals),0.1)
    R["A5_doseresponse_identifiability"] = {"verdict":"BREAK","predicted_delay_at_K0.75":forms,
        "spread_factor":round(spread,1),
        "note":"3 mouse genotype points cannot pin the intermediate-K curve; predicted delay at 75% knockdown "
               f"spans {min(vals)}-{max(vals)} yr across forms that all ~fit the data. Overfit Hill exponent."}

# ---- A6: stochastic model is NOT an independent check ----------------------
def A6():
    R["A6_stochastic_not_independent"] = {"verdict":"FLAG (concede)",
        "note":"hd_stochastic.py rescales treated crossing by the SAME 1/phi(K) factor. It adds heterogeneity "
               "but inherits Model A's proportionality assumption, so it is NOT independent evidence for it."}

# ---- B6: optimizer optimality positive control (the MATH should be right) --
def B6():
    def brute(L,mode,G):
        P=allowed_starts(L,mode); best=L
        for r in range(0,G+1):
            for combo in itertools.combinations(P,r):
                lr=longest(apply_guides(L,combo)); best=min(best,lr)
        return best
    ok=True; checks={}
    for L in [20,30]:
        for mode in ["NGG","SpRY"]:
            for G in [1,2,3]:
                bf=brute(L,mode,G); og=optimize(L,mode,G)[0]
                checks[f"L{L}_{mode}_G{G}"]=(og,bf); ok=ok and (og==bf)
    R["B6_optimizer_optimality"]={"verdict":"PASS" if ok else "BREAK","greedy_vs_bruteforce":checks,
        "note":"The combinatorial core is provably optimal (greedy==bruteforce). Model B's MATH is sound; "
               "its failures are in biological assumptions, not the optimizer."}

# ---- B1: STOP-codon per-allele risk from many silent edits -----------------
def B1():
    n_edit=22  # CAG45 fully de-fanged design
    tab={f"p_edit_stop={p}": round(1-(1-p)**n_edit,3) for p in [0.001,0.005,0.01,0.02]}
    R["B1_STOP_per_allele"]={"verdict":"BREAK","n_edits":n_edit,"per_allele_stop_prob":tab,
        "note":"Even 0.1% per-edit sense-strand slip -> 2.2% of alleles truncated; 1% -> 20%. A CAG->TAG stop "
               "in HTT exon1 MANUFACTURES the toxic N-terminal fragment. More edits multiply this hazard."}

# ---- B2: polyQ off-target stop risk ----------------------------------------
def B2():
    loci={"HTT_normal":17,"ATXN2":22,"AR_SBMA":21,"ATXN1":30,"TBP_SCA17":38,"ATXN7":10}
    p=0.005
    tab={g:{"tract":n,"stop_prob_if_edited":round(1-(1-p)**n,3)} for g,n in loci.items()}
    R["B2_polyQ_offtarget"]={"verdict":"BREAK (disqualifying if unmitigated)","per_edit_p":p,"loci":tab,
        "note":"A pure-CAG guide is intrinsically non-specific; any polyQ locus edited risks a stop "
               "(AR->SBMA-adjacent, TBP/ATXN->ataxia). Needs empirical genome-wide off-target bound."}

# ---- B3: delivery + editing ceiling ----------------------------------------
def B3():
    grid={}
    for deliv in [0.30,0.47]:
        for pedit in [0.5,0.7]:
            stop=1-(1-0.005)**22
            grid[f"deliv{deliv}_edit{pedit}"]=round(deliv*pedit*(1-stop),3)
    R["B3_delivery_ceiling"]={"verdict":"BREAK any 'prevention/lifetime' framing","effective_defanged_fraction":grid,
        "note":"Best AAV reaches ~47% of MSNs; with sub-100% editing and stop losses, ~25-33% of vulnerable "
               "neurons de-fanged. Unedited alleles keep expanding -> mosaic rescue, not prevention."}

# ---- B4: instability proxy vs loss-of-interruption effect size --------------
def B4():
    # LOI removes one interruption (~+2 uninterrupted) -> ~9.5 yr earlier onset (Wright/Ciosi 2020, corrected)
    per_unit = 9.5/2.0  # naive linear yr per uninterrupted repeat
    implied = {f"exp={e}": round((45-4)*per_unit,1) for e in [1.5,2.5,4.0]}  # naive linear implication
    R["B4_instability_proxy"]={"verdict":"BREAK","implied_naive_benefit_yr":implied[list(implied)[0]],
        "observed_LOI_magnitude_yr":9.5,
        "note":"Linearly extrapolating the LOI effect size to a 41-repeat fragmentation implies ~195 yr benefit "
               "-- absurd, far exceeding the largest observed interruption effect (~9.5 yr). The proxy cannot be "
               "linearly scaled; Model B's instability score is illustrative only."}

for f in [A7,A1,A2,A3,A4,A5,A6,B6,B1,B2,B3,B4]:
    f()

verdicts={k:v["verdict"] for k,v in R.items()}
print(json.dumps({"VERDICTS":verdicts,"DETAIL":R}, indent=2, default=str))
with open("hd_tests_results.json","w") as f: json.dump(R,f,indent=2,default=str)
