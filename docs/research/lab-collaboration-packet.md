# Collaborate With Us
## An open in-silico result, and the questions we'd fund answers to

**Huntington Family Hope Foundation** · *A family-founded HD nonprofit running an open, AI-assisted, human-reviewed research pipeline. Everything below is free to use, CC BY 4.0.*

---

### Who we are, in one paragraph
We're a family foundation started in memory of Crissy, who died of Huntington's disease, and in hope for her son Connor. We are **not a wet lab** — we're a computational and open-science operation. We use AI to read the field exhaustively, generate and adversarially stress-test hypotheses, and publish everything openly. **We are looking for laboratory partners who can test what we can only compute.** We ask for no IP, no exclusivity, and no credit. If our work is useful to you, take it.

---

## 1. An in-silico result we think is worth your time
### The bottleneck for CAG→CAA interruption base editing is PAM access, not chemistry

**Background.** Restoring the natural `CAA` interruption into an expanded, uninterrupted `(CAG)n` tract is silent at the protein level (both codons = Gln) and directly reverses the loss-of-interruption genotype associated with substantially earlier onset (Wright/Ciosi). It is arguably the highest-ceiling HD strategy: one-and-done, and it attacks the sequence root.

**What we did.** We built a provably-optimal combinatorial optimizer (verified greedy = brute force) that places cytosine-base-editor windows to minimize the **longest remaining uninterrupted CAG run**, under a realistic editor model (window ≈ protospacer positions 4–8 ≈ 1–2 codons per guide; antisense C→T; RefSeq NM_002111.8 context).

**The finding.** A pure CAG/CTG tract contains **zero internal NGG PAM sites**. A canonical SpCas9 editor is therefore structurally restricted to the tract flanks and **cannot bring a disease allele below the HD threshold at any edit budget** (best achievable longest-run: 41 for an inherited CAG45; 61 for CAG65). A **near-PAMless editor (SpG/SpRY) needs a single interior edit** to drop the longest uninterrupted run below 36, and 3–5 edits to reach the normal range.

| Allele | Untreated | Best with NGG editor (any budget) | Edits to <36 with PAM-flexible editor |
|---|---|---|---|
| CAG 45 | 45 | **41 — cannot cross threshold** | **1** |
| CAG 65 | 65 | **61 — cannot cross threshold** | **1** |

**The actionable hypothesis:** *the lever that converts interruption editing from a modest effect into meaningful repeat stabilization is editor PAM-flexibility plus a flank-anchored guide strategy that reaches the tract interior specifically.* We can generate candidate edit patterns and guide placements for any allele length on request.

**Constraints we quantified and could not solve (please don't ignore these):**
- **Strand-lock STOP hazard.** The edit must be C→T on the *antisense* strand. A sense-strand slip yields `CAG→TAG` — a premature stop producing the toxic N-terminal exon-1-like fragment. Our modeling: at a 0.5% per-edit slip rate, a 22-edit design truncates ~10% of alleles. **Edit count multiplies this risk** — argues for the *fewest sufficient* interior edits, not maximal fragmentation.
- **Off-target polyQ loci.** A pure-CAG guide is intrinsically non-specific (ATXN1/2/3/7, TBP, AR, and the normal HTT allele). Needs an empirical genome-wide bound.
- **Delivery ceiling.** At ~47% AAV MSN transduction and sub-100% editing, ~25–33% of vulnerable neurons are realistically de-fanged → mosaic rescue, not prevention.
- **"Silent" ≠ inert.** CAG→CAA alters RNA structure and RAN-translation substrate; benchmark against naturally interrupted alleles.

*Full method, code, and figures available on request (Python, deterministic, reproducible).*

---

## 2. The questions we'd most like answered
Ranked by what would move the field most, from our adversarial review of the literature. **Question 1 is the one that matters most.**

1. **Does slowing somatic expansion actually delay clinical onset in humans?** *Never tested.* Five of the seven leading "cure roads" depend on this being true. A biomarker-anchored premanifest trial (blood somatic-expansion ratio + NfL) would confirm or collapse the field's central premise. *(We have a design outline; happy to share.)*
2. **What is the real human dose-response?** What expansion-rate reduction does a given MSH3/PMS1 knockdown achieve in *human* striatal neurons across a titration? Current dose-response inference rests on 3 mouse genotype points — we showed it's non-identifiable (7× spread in downstream predictions).
3. **Is PMS1-lowering additive or redundant with MSH3-lowering?** A simple epistasis experiment. If redundant, a major combination strategy is dead; if additive, it's a real multi-target route.
4. **Can FAN1 be pharmacologically *activated*?** The protective brake carries the largest single onset-modifier effect, and nobody has a drug. Activation is harder than inhibition — but it's the highest-upside untouched target we found.
5. **Does the ~150-CAG toxicity threshold replicate** outside the originating lab, and in cortical as well as striatal neurons?
6. **Can CNS delivery exceed ~45% of striatal MSNs?** This ceiling caps *every* gene-therapy and editing approach; improving it lifts the whole field at once.

---

## 3. What we can offer a partner
- **Exhaustive, adversarially-verified literature synthesis** on any HD sub-question, fast — with primary sources and honest uncertainty tagging.
- **In-silico design work**: guide/edit design, target modeling, combination and trial-design modeling.
- **Independent red-teaming of your own hypotheses.** We built a structured adversarial review process and used it to find a ~10–20× over-prediction in *our own* model, which we then published. We'll do that for you, free, and you keep the result.
- **Open publication and plain-language translation** of findings for the HD family community.
- **A patient-family voice** for grant applications, lay summaries, and recruitment materials.

**We ask for nothing in return** except that findings reach families openly where possible.

---

## 4. Our standards (so you know what you're getting)
Every claim traced to a primary source · established vs. investigational vs. speculative always labeled · adversarial verification before publication · human review on everything · errors corrected publicly and dated · **we never claim a cure, and we never give medical advice.**

📧 **Contact:** [add contact email] · 🌐 [add site URL] · *Everything here is CC BY 4.0.*

---

*This document describes computational hypothesis-generation for laboratory testing. It is not a therapy, not validated in humans, and not medical advice. There is no cure for Huntington's disease.*
