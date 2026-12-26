# Peer review, 26 December 2026

Working draft by an AI reader (Claude Opus 5.6), for the author to verify. The same reader applied the changes, so this is not an independent review of the new Theorem C. No specialist has checked the article.

## Major

1. **Section 8, Question 8.1, and the introduction.** The article left open whether Hom(G_V, K) = 0 for p = 2. The method answers it. For n odd, one of n+1, n−1 is 2 times an odd number, so the linearised operator has a bounded right inverse up to the factor 2; starting from t+4 and the homotheties of ratio 5, the factor is absorbed by the contraction. *Applied:* Sections 3 to 6 now treat all p with q = p or 4 and ε = 1 or 2, and Theorem C gives G_V^(5) ⊆ [G_V, G_V], exponent 4, 8 or 16, and the vanishing for every p.
2. **Former Proposition 7.2.** The strict inclusion for p = 2 was proved for the affine line only. *Applied:* O(V) = O(V)² ⊕ t O(V)², and the brackets give exactly O(V)², for every V.
3. **Section 9, Johnson.** The article said that every element of order at least n ≥ 3 is a commutator of x + x². This fails for order 3, where the coefficient n − 2 of the recursion vanishes. Johnson's (5) concerns the series x + cx^{n+1} + ⋯ with n ≥ 3. *Applied.*

## Minor, all applied

4. Section 2: proof that A† is the weak completion of Monsky and Washnitzer (one inclusion was missing).
5. Sections 2 and 3: the bar denoted both the inverse increment and the reduction; the inverse increment is now marked with a check.
6. Lemma 6.3: value of the series at ∞.
7. Introduction: "perfection of diffeomorphism groups rests on Nash–Moser" is true of Herman's proof for the torus, and is now said of that proof only.
8. Former Proposition 7.1 (Möbius congruence group): removed, since Theorem C covers its use; its notation clashes go with it.
9. The method: "perfect at every level" now says what is meant.
10. Remark 6.5: the logarithm for p = 2 has kernel ±1.
11. Statement on the use of language models added.

## Checks run

- Exact integer arithmetic, p = 2: the contraction solves [t+4, β][5t, β'] = t + 32w for six w (three on the affine line, three with 0 removed) up to a multiple of 2⁹, with β, β' the identity modulo 4.
- Exact integer arithmetic, p = 2: the class of random commutators (150 on the line, 60 with 0 removed) in G^(2)/G^(3) is a square; the square of t + 2t³ is t + 4t³ + 4t⁵ modulo 8.
- The estimates of Lemmas 3.1 to 3.4, 4.1 and Proposition 5.1 were redone with q and ε.

## For a specialist

- Whether Theorems A to C are known.
- Lemma 6.2 and the passage to the coordinate 1/(t − u).
- The value of G_V^ab for p = 2 when k = F_2 and at most one point is removed, which stays open.

Theorem C was then checked by a second reader, see `theorem-c-2026-12-26.md`.
