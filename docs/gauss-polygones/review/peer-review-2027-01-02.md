# Review of « Gauss, Grothendieck and the heptagon », 2 January 2027

Working draft by a language model (Claude Opus 5.6), at the author's request. It is not a review by a specialist.

## What the note claims

1. Gauss, art. 367, leaves out p = 7, where 2 is a triple root (Prop. 1).
2. Folder 78 treats the case p | n and gives that root, its multiplicity and a geometric meaning.
3. For every prime ν, the equation of the e periods of f terms is (X − f)^e modulo ν, and ν exactly divides Q(f) (Th. 3).
4. Ψ_n has a root in F_p iff n divides p − 1, p or p + 1 (Prop. 2).

## Comments, and what was done

| # | Where | Comment | Done |
|---|---|---|---|
| 1 | § 2 | « Gauss forgets 7 » would be unfair: art. 360 sets p dividing ν aside. | Art. 360 is quoted; the text says the example's wording is too wide. |
| 2 | § 3 | The exponent of the second congruence (4) is right on p. 124 only; the foot of p. 123 has φ(p^r) without the half. | Each congruence has its page. |
| 3 | § 3 | P. 125 states the ramification at p and the single root, which the first version missed. It needs p ≥ 5 for Z[U]/(Ψ_p). | Added, with the restriction. |
| 4 | § 4 | Prop. 2 is not in Lean. | Said in a footnote; checked by computer for n = 5, 7, 11, 13 and p < 500. |
| 5 | § 5 | The theorem is a form of a classical fact. | Said in the text; no priority claimed. |
| 6 | § 5 | « Q(f) = ν » holds for f = 2 and is not general (ν = 13, e = 3: 65). | Example kept. |
| 7 | Fig. 3 | The conic x² + αxy + y² = 1 was hard to read and two vertices overlapped. | Conics x² − 2y² = 1, y = x², xy = 1; each heptagon recomputed (order 7, trace 7, 2 and 3). |
| 8 | End | AI assistance and the state of checking were not stated. | Section « Sources and checks ». |

## Collation

- Gauss: arts 360 (p. 229), 366 (p. 234) and 367 (p. 235) compared with the text layer of two digitised copies of *Werke* II. No difference in the words quoted.
- Folder 78, on the facsimile: pp. 95, 99, 100, 114, 122, 123, 124, 125, 126, 127. The readings used hold, « T − 1 » at the foot of p. 124 and the boxed « F_p(2) = p » with its question mark included. The index of the F written beside « 8 + 4 − 4 − 1 » on p. 127 is doubtful (5 or 7); the note does not rely on it.

## Open

- No specialist has read the note.
- Done since: the Lean proofs of Theorem 3 are merged (GaussArchivesProofs, 5ee9dcd), and the links point there.
- The literature search for Theorem 3 was short.
