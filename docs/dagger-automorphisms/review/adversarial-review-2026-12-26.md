# Adversarial review, 26 December 2026

An adversarial AI reader checked `article.tex` (every inequality of §§2–7 by hand). No specialist has checked it.

**Verdict: no mathematical error found.** Every statement holds; the gaps are wording, notation and citations.

- §2 (Lemmas 2.1–2.6, Prop. 2.4): holds, including the rounding step (K unramified) and the density argument identifying endomorphisms ≡ id mod p with automorphisms.
- §3 (Lemmas 3.1–3.4): holds; the commutator remainder bound |p|ρ²‖v‖² and the Lipschitz estimate are correct.
- §4 (Lemma 4.1): holds; ‖R₀‖ ≤ ρ.
- §5 (Prop. 5.1, Theorem A): holds; the ball of radius δ = ρ⁻⁴ maps into itself, contraction ratio ρ⁻¹, δ < 1/ρ strictly, the fixed point is integral by rounding; Remark 5.2 holds.
- §6 (Theorem B): holds; Lemma 6.3 needs one sentence on the value at ∞ (the terms with k ≥ 1 vanish there).
- §7 (Props. 7.1, 7.2): holds; Prop. 7.1 in fact kills every homomorphism from the congruence Möbius group to a torsion-free group.

To do:
1. Justify that A† is the weak completion of W[t, s⁻¹] (one inclusion is shown), or cite Monsky–Washnitzer.
2. The bar on v means two different things (inverse increment; reduction mod p): rename one.
3. Prop. 7.1 reuses γ, δ, u, v, z, a.
4. Lemma 6.3: add the sentence on the value at ∞.
5. Literature: check that Herman's paper says the result was announced by Mather; cite Thurston (1974) or Banyaga's book, since Question 8.3 points to the perfection of diffeomorphism groups; consider Jennings (1954) and Monsky–Washnitzer; check the contents of Johnson's Lemma 2 and the arXiv identifiers 2606.11461 and 2603.21074.

All five points were applied the same day, see `peer-review-2026-12-26.md`. Proposition 7.1 was then removed: Theorem C contains what it was used for.
