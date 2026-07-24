"""
IN-SILICO base-editing interruption design for the HTT CAG repeat.

PROBLEM ("a complex sequence we can solve"): the expanded HTT allele is a long
UNINTERRUPTED (CAG)_L run. Uninterrupted CAG length -- not polyglutamine length
-- drives somatic instability and earlier onset (Ciosi 2019; Wright 2019;
GeM-HD 2019). A cytosine base editor can silently convert CAG->CAA (both encode
glutamine, so the PROTEIN IS UNCHANGED) to re-insert stabilizing interruptions.

We SOLVE: given the tract and a real base-editor model, choose the fewest edits
that minimize the longest remaining uninterrupted CAG run -- i.e., maximally
"de-fang" the repeat -- subject to PAM/window constraints.

HONESTY: this outputs candidate DESIGNS to test in a lab. It is not a therapy,
not validated, and does not cure anything. Instability scoring is a transparent
proxy grounded in the "uninterrupted-length drives instability" literature; the
[VERIFY] constants are reconciled with the research workflow before reporting.
"""
import json
import numpy as np

# ---- Base-editor model (VERIFIED against workflow wrsp6m13z) ----------------
# CBE activity window = protospacer positions 4-8 (BE4max) ~= 1-2 codons/guide.
# Computed at this locus: ZERO NGG PAMs inside the antisense CTG repeat -> a
# canonical SpCas9 editor anchors only in the flanks; near-PAMless SpG/SpRY can
# tile the interior. Edit must be C->T on the ANTISENSE strand (sense-strand
# hit -> CAG->TAG STOP -> toxic fragment). Both CAG & CAA = Gln (silent).
WINDOW_CODONS = 2     # verified: a CBE converts ~1-2 adjacent CAG->CAA per event
# PAM models: how a guide's edit-window can be placed along the tract.
#   'NGG'  : canonical SpCas9 needs NGG; a pure CAG/CTG repeat has ~no internal
#            GG, so guides anchor only in UNIQUE FLANKS -> windows reach only the
#            first/last few codons. Modeled as placements touching either end.
#   'SpRY' : near-PAMless editor -> guides can tile ANYWHERE along the tract.
def allowed_starts(L, mode):
    w = WINDOW_CODONS
    if mode == "NGG":
        starts = set()
        starts.add(0)              # 5' anchored window
        starts.add(max(0, L - w))  # 3' anchored window
        # a repeat sometimes has ONE fortuitous internal PAM near the 3' CCG/CAA
        return sorted(starts)
    elif mode == "SpRY":
        return list(range(0, max(1, L - w + 1)))
    raise ValueError(mode)


# ---- Instability proxy [VERIFY scaling] ------------------------------------
# Instability rises steeply with the LONGEST uninterrupted CAG run. We use a
# smooth, monotonic proxy normalized to the untreated tract. Below a short
# uninterrupted length instability is minimal (interruptions block MutSbeta-
# bound slipped structures). Exact human coefficients are uncertain -> we report
# the LONGEST-RUN reduction (robust) as the primary metric and the score as
# secondary/illustrative.
def instability_score(longest_run, ref_run):
    # relative to untreated; Hill-like in longest uninterrupted run
    def s(x):
        return x ** 2.5
    return float(s(longest_run) / s(ref_run))


# ---- Core representation ---------------------------------------------------
def runs(tract):
    """lengths of maximal consecutive 'G' (CAG) codons."""
    out, c = [], 0
    for t in tract:
        if t == "CAG":
            c += 1
        else:
            if c:
                out.append(c)
            c = 0
    if c:
        out.append(c)
    return out or [0]

def longest(tract):
    return max(runs(tract))

def apply_guides(L, starts_used):
    tract = ["CAG"] * L
    for s in starts_used:
        for j in range(s, min(s + WINDOW_CODONS, L)):
            tract[j] = "CAA"
    return tract


# ---- Optimizer: min longest-run with <=G guides under PAM set P ------------
def feasible(L, P, G, T):
    """Can <=G edit-windows (start in P, each covers WINDOW codons) be placed so
    that EVERY maximal uncovered (uninterrupted CAG) run has length <= T?
    Correct greedy: leave an initial uncovered gap up to T, then always place the
    furthest-right allowed window that keeps the current gap <= T. Returns the
    chosen starts, or None if infeasible."""
    W = WINDOW_CODONS
    Pset = sorted(set(P))
    used = []
    last_end = 0            # exclusive end index of coverage so far
    gap_start = 0           # first currently-uncovered codon
    while L - gap_start > T:
        # need a window starting s with s <= gap_start + T (gap stays <= T),
        # and s + W > last_end (adds new coverage). Pick furthest-right such s.
        cand = [s for s in Pset if s <= gap_start + T and s + W > last_end and s < L]
        if not cand:
            return None
        s = max(cand)
        if len(used) >= G:
            return None
        used.append(s)
        last_end = s + W
        gap_start = last_end
    return used

def optimize(L, mode, G):
    P = allowed_starts(L, mode)
    lo, hi, best = 0, L, None
    while lo <= hi:
        mid = (lo + hi) // 2
        u = feasible(L, P, G, mid)
        if u is not None:
            best = (mid, u)
            hi = mid - 1
        else:
            lo = mid + 1
    return best  # (min_longest_run, guides_used) or None


def design(L, mode, G):
    res = optimize(L, mode, G)
    if res is None:
        return {"feasible": False, "mode": mode, "guides_budget": G}
    lr, used = res
    tract = apply_guides(L, used)
    actual_lr = longest(tract)            # source of truth = the applied edits
    assert actual_lr <= lr, f"optimizer claimed {lr} but applied design gives {actual_lr}"
    edited = sum(1 for t in tract if t == "CAA")
    return {
        "mode": mode, "guides_used": len(sorted(set(used))), "guide_starts": sorted(set(used)),
        "edited_codons": edited, "longest_run_before": L, "longest_run_after": actual_lr,
        "runs_after": runs(tract),
        "instability_vs_untreated": round(instability_score(lr, L), 3),
        "protein_changed": False,  # CAG and CAA both = Gln
        "sequence": "".join("[CAA]" if t == "CAA" else "CAG" for t in tract),
    }


def min_guides_to(L, mode, target_run, gmax=60):
    """Fewest guides to bring the longest uninterrupted CAG run <= target_run."""
    for G in range(0, gmax + 1):
        r = optimize(L, mode, G)
        if r is not None and r[0] <= target_run:
            return G
    return None  # unreachable with this editor (structural PAM limit)

def main():
    out = {"DISCLAIMER": "In-silico candidate designs for LAB TESTING. Not a therapy, not validated, cures nothing. CAG->CAA is silent (both encode Gln)."}
    out["editor_model"] = {"window_codons": WINDOW_CODONS,
                           "NGG_internal_PAMs": 0,
                           "note": "VERIFIED: 0 NGG PAM inside repeat -> SpCas9 = flanks only; SpRY tileable. CBE window pos 4-8 ~ 1-2 codons/guide."}
    out["design_targets_cited"] = {"HD_threshold": 36, "target_below_HD": 35, "normal_below": 26,
                                   "source": "CAG size classes <=26 normal / 27-35 intermediate / 36+ HD"}

    # Adult-onset allele (L=45) and juvenile-range allele (L=65)
    for L in [45, 65]:
        block = {}
        for mode in ["NGG", "SpRY"]:
            budgets = {}
            for G in [2, 5, 8, 12, 20]:
                budgets[f"{G}_guides"] = design(L, mode, G)
            block[mode] = budgets
        out[f"tract_L{L}"] = block

    # HEADLINE: fewest guides to fragment below cited thresholds, per editor
    head = {}
    for L in [45, 65]:
        head[f"L{L}"] = {
            "untreated_longest_run": L,
            "NGG_min_longest_run_ANY_budget": optimize(L, "NGG", 60)[0],
            "guides_to_below35_NGG": min_guides_to(L, "NGG", 35),
            "guides_to_below35_SpRY": min_guides_to(L, "SpRY", 35),
            "guides_to_below26_SpRY": min_guides_to(L, "SpRY", 26),
            "guides_to_below10_SpRY": min_guides_to(L, "SpRY", 10),
        }
    out["HEADLINE_guides_to_target"] = head

    out["UNSOLVED_CONSTRAINTS"] = [
        "STRAND-LOCK: edit must be C->T on antisense; sense-strand hit -> CAG->TAG STOP -> toxic exon1 fragment.",
        "OFF-TARGET: a pure CAG/CTG guide matches other polyQ genes (ATXN1/2/3/7, TBP, AR...) -> specificity unsolved.",
        "DELIVERY: best AAV reaches ~45% of striatal MSNs -> a permanent edit helps at most that fraction of vulnerable neurons.",
        "INDELS: nickase on a slippage-prone repeat risks frameshifts; must be measured per guide.",
        "PROLINE TRACT: windows must not spill into CCG/CCA (Pro->Ser/Leu missense).",
    ]

    print(json.dumps(out, indent=2))
    with open("hd_edit_results.json", "w") as f:
        json.dump(out, f, indent=2)


if __name__ == "__main__":
    main()
