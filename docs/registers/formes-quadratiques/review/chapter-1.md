# Review of chapter 1 (folder 84): Binary forms, quadratic covers, contracted products

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: GAP `3e2d90151185bf621b2a34eba456fd910ccee16a` (origin/main). Edition register
  as of `711a67a`.
- Register: [chapter-1-folder-84.md](../chapter-1-folder-84.md), [errata.md](../errata.md),
  [transcriptions.md](transcriptions.md)
- Sources read:
  - Our transcription `transcripts/84/batch-01.fr.tex` to `batch-10.fr.tex`. Every transcribed
    page was mapped to a row; the pages carrying a Lean citation or a verdict were read in full
    (pp. 2–3, 5, 17–18, 34–35, 38, 41, 46–50, 53–54, 62, 81–86, 101, 114, 118–120, 125, 127, 143,
    145, 181, 183, 187).
  - Book IV scans `84_scan036`, `055`, `092`, `120`, `121` (scan = page + 1; sheet numbers 35, 54,
    91, 119, 120 agree).
  - The facsimile `archives/batches/84/`, viewed only, nothing cropped into the edition:
    pp. 35 (90 dpi), 54 (200 and 400 dpi, top third), 63 (300 dpi, the box), 119 (80 dpi).
  - `Grothendieck/RingTheory/Folder84.lean` and `Folder84Conjugation.lean`, statements and
    docstrings read, nothing compiled. These are all the `@[montpellier "84, …"]` declarations on
    origin/main; `Solution/Folder84.lean` only restates `identity_page64`.
- `python3 scripts/check_register.py --gap <detached worktree of GAP origin/main>`: OK.

These are private working notes, several of them scratch. Many open points are his own: the « ? »
of pp. 2 and 123, « il faut vérifier le signe » (p. 17), « attention au signe » (pp. 18, 43),
« sauf erreur » (p. 63), « Je devine » (p. 63), « j'ai envie de vérifier » (p. 120). The register
counts them as questions or slips, not as claims to refute, and that is right. Only three
statements are called false (84.52, 84.95, 84.149). I checked each against the page, and on the
facsimile for the Corollary of p. 35, the box of p. 63 and the Lemma of p. 119: all three verdicts
stand.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 84.1 | *faithful* | |
| 84.2 | *faithful* | |
| 84.3 | *faithful* | |
| 84.4 | *faithful* | |
| 84.5 | *faithful* | His question (« ? » on p. 2), rightly *conjecture*. `oub_margin_int` checked: over $\mathbb{Z}$, $u^2 \cdot 4 = 16$ has no unit solution. |
| 84.6 | *faithful* | |
| 84.7 | *faithful* | |
| 84.8 | *faithful with remarks* | The errata entry calls the gloss « i.e. les $A_i$ étales » wrong in characteristic 2. But the diagonal form $u_i^2 + e_i = 0$ is the normal form one has when 2 is invertible, and then « $e_i$ inv. » is étaleness. The leaf does not say which case it means, and the symbol itself is doubtful ($e_i$ / $c_i$). Better to say « needs 2 invertible, which the diagonal form suggests » than to list a failure (M10). The bijectivity criteria checked by hand: $B_0 \otimes B'_0 \to A$ sends $u_1u_2u_3 \otimes u_2u_3$ to $\pm e_2e_3u_1$, etc. |
| 84.9 | *faithful* | |
| 84.10 | *faithful with remarks* | `eq_conj_of_two_regular` is phrased with algebra endomorphisms that induce $-\mathrm{id}$. That is the same as his « preserving $N$ and $\mathrm{Tr}$ », because $u \mapsto \bar u + \alpha$ must be a root of the same polynomial. The page writes « $(\mathrm{Tr}\,\bar u = b)$ », but $\mathrm{Tr}\,\bar u = -b$, as p. 34 has it. Lean uses $\alpha(\alpha - b) = 0$, which is the right sign. The sign slip has no effect. |
| 84.11 | *to correct* | The reason is wrong: Hilbert 90 does *not* hold for every quadratic algebra over a field. Over $k[\varepsilon]/(\varepsilon^2)$, $\mathrm{char}\,k \ne 2$, $v = -1$ has $N(v) = 1$, but $u\bar u^{-1} = -1$ forces $\mathrm{Tr}\,u = 0$, so $u \in k\varepsilon$ is not invertible. Checked by hand. The page is scratch with no hypotheses, so this is not an error of his. Say « true for fields and for $k \times k$, false for $k[\varepsilon]$ when $2 \ne 0$ » (M9). |
| 84.12 | *faithful* | |
| 84.13 | *faithful* | |
| 84.14 | *faithful* | |
| 84.15 | *faithful* | |
| 84.16 | *faithful* | |
| 84.17 | *faithful* | |
| 84.18 | *faithful* | |
| 84.19 | *faithful* | |
| 84.20 | *faithful* | |
| 84.21 | *faithful* | |
| 84.22 | *faithful* | |
| 84.23 | *faithful* | |
| 84.24 | *faithful* | |
| 84.25 | *faithful* | |
| 84.26 | *faithful* | |
| 84.27 | *faithful* | |
| 84.28 | *faithful* | `Qu_eq_det` checked: $l(cl + dm) - m(al + bm) = cl^2 + (d - a)lm - bm^2$, i.e. $x \wedge u(x)$. He himself asks to check the sign. |
| 84.29 | *faithful* | Checked: $-\det\begin{pmatrix}2c & d-a\\ d-a & -2b\end{pmatrix} = (a+d)^2 - 4(ad - bc)$; $\delta(Q)$ is the determinant of the polar form, as p. 18 defines it. |
| 84.30 | *faithful* | |
| 84.31 | *faithful* | |
| 84.32 | *faithful* | |
| 84.33 | *faithful with remarks* | The instance $A_{\lambda Q} \simeq A_Q$ ($\varepsilon = \lambda$, $t = 0$) is not stated. It is one direction of `qalg_iso_iff_moves`, so say « application of ». *Partial* is right. |
| 84.34 | *faithful* | |
| 84.35 | *faithful* | |
| 84.36 | *faithful* | |
| 84.37 | *faithful* | |
| 84.38 | *faithful* | |
| 84.39 | *faithful* | |
| 84.40 | *faithful* | |
| 84.41 | *faithful* | |
| 84.42 | *faithful* | |
| 84.43 | *faithful* | |
| 84.44 | *faithful* | |
| 84.45 | *faithful* | |
| 84.46 | *faithful* | |
| 84.47 | *faithful* | |
| 84.48 | *faithful* | |
| 84.49 | *faithful* | |
| 84.50 | *faithful* | |
| 84.51 | *faithful* | |
| 84.52 | *faithful with remarks* | Verdict confirmed: this reader viewed the facsimile (p. 35, 90 dpi), and the Corollary ends « $-$id. sur $A/\underline{O}.1_A$ . ». The clause is the Proposition's. `cor35_counterexample` meets every hypothesis as written ($X = X_0 = \mathrm{Spec}\,\mathbb{F}_2$, $A = \mathbb{F}_2 \times \mathbb{F}_2$ étale). The correction is stalkwise. `eq_conj_of_local` asks for $b$ a unit in a local ring, which is étaleness at a closed point of residue characteristic 2, and `eq_conj_of_two_regular` covers the other points. That two endomorphisms equal stalkwise are equal is not in Lean, but it is trivial. Say « stalkwise » in the note. |
| 84.53 | *faithful* | |
| 84.54 | *faithful* | |
| 84.55 | *faithful* | `nb38` keeps $\lambda$ arbitrary with $2\lambda\alpha = 0$; for $\lambda$ a unit this is the page's $2\alpha = 0$. |
| 84.56 | *faithful* | |
| 84.57 | *faithful* | |
| 84.58 | *faithful* | |
| 84.59 | *faithful* | |
| 84.60 | *faithful* | |
| 84.61 | *faithful* | |
| 84.62 | *faithful* | |
| 84.63 | *faithful* | |
| 84.64 | *faithful* | |
| 84.65 | *faithful* | |
| 84.66 | *faithful* | |
| 84.67 | *to correct* | `disc_u_eq_neg` is the box of p. 18 ($\delta(u) = -\delta(Q_u)$ for a $2 \times 2$ matrix). It does not state $\det \varphi_N = -\delta$, nor b) $\Leftrightarrow$ c). The two are linked only through an unstated identification of $N$ with some $Q_u$ (for instance $u$ the multiplication by $U$, up to a change of variable). Cite « checked by hand » or add the determinant of $\varphi_N$ in the basis $(1, U)$ ($4c - b^2$). *Partial* can stay. |
| 84.68 | *faithful with remarks* | The Mathlib lemma gives $z^2 = \delta$ for $z = 2x + b$. The bijection « iso si 2 inv. » and the identity $Q(z + T) = z^2 - \delta$ are not stated. Both are immediate. |
| 84.69 | *faithful* | |
| 84.70 | *faithful* | |
| 84.71 | *faithful* | |
| 84.72 | *faithful* | |
| 84.73 | *to correct* | *Proved* goes past what Lean proves, by the register's own rule (§5 item 1). Lean has an affine base, and covers given as the triples $(L, P_1 = L, Q)$ of p. 45 with the torsor trivialised. That a quadratic cover *is* such a triple is 84.64, *not formalised*, and the page states the equivalence over any $X$ with 2 regular. Make it *partial*, with the missing parts named (the dictionary of p. 45, gluing from affine pieces), or say in the note why the affine case suffices (both sides are stacks). The Lean itself is faithful: `triplet_classification` asks for the right $\delta$ and $T_0 = b \bmod 2L$, and $-b \equiv b$. |
| 84.74 | *to correct* | Wrong citation. `recon_injective` is the injectivity of $A \to \mathcal{O} \times \check L$, $x \mapsto (\mathrm{Tr}\,x, \gamma)$ (p. 50, row 84.77). Row 84.74 is about sections, $\Gamma(X'/X) \hookrightarrow \Gamma(\mathfrak{X}'/X)$ by schematic density, and $x = (T + z)/2$ is a section iff $z^2 = \delta$, $z_0 = T_0$. Neither part is in Lean. Make it *not formalised*, or cite a lemma that states it. |
| 84.75 | *faithful with remarks* | Free case $L = \mathcal{O}$ only. For the « $\simeq$ » of the box one needs `eCoord_injective` (2 regular), which is in the file but not cited. The $L$-version of the congruence is `div_qform`. |
| 84.76 | *faithful with remarks* | `div_norm` and `div_qform` are the divisibility statements of pp. 51–52 (norm on $A$, form on $E$). Saying « $N = (T^2 - \delta)/4$ is a section of $\mathrm{Sym}^2E$ » just restates the hypothesis $T_0^2 \equiv \delta$ (4), and $Q(T + z) = z^2 - \delta$ is a ring identity. Acceptable, but say that the citations are the analogues on p. 51. |
| 84.77 | *faithful with remarks* | In coordinates with $L = \mathcal{O}$. The $L$-version is the `div_*` lemmas. |
| 84.78 | *faithful* | |
| 84.79 | *faithful* | |
| 84.80 | *faithful* | |
| 84.81 | *faithful* | |
| 84.82 | *faithful with remarks* | This reader viewed the parenthesis on the facsimile (400 dpi). After a group struck or overwritten (« N.B. pas »), what is legible is « si 2 inv. sur $X$ ». No « même » could be seen inside the parenthesis. The « même » confirmed in the batch header is most likely the one inserted above « pas » in the main sentence. If « N.B. pas » is *not* struck, the parenthesis says « not when 2 is invertible », which is true (`oub_iso_of_two_unit`). *Reading to check* is right. Add that one live reading makes it true (M2). |
| 84.83 | *faithful* | |
| 84.84 | *faithful* | |
| 84.85 | *faithful* | |
| 84.86 | *faithful* | |
| 84.87 | *faithful* | |
| 84.88 | *faithful* | |
| 84.89 | *faithful* | |
| 84.90 | *faithful* | |
| 84.91 | *faithful* | |
| 84.92 | *faithful* | |
| 84.93 | *faithful* | |
| 84.94 | *faithful* | |
| 84.95 | *faithful* | This reader viewed the facsimile (p. 63, 300 dpi): the box reads « $4c_1c_1$ », the right-hand side « $-4c_1c_2$ ». A slip of the pen; « sauf erreur » is his. |
| 84.96 | *faithful* | « Je devine » is his; `star_add` with $\chi = 2$ and $\pi_i(x_i) = b_i$ gives exactly the guessed term. |
| 84.97 | *faithful* | |
| 84.98 | *faithful with remarks* | `c_two_forms` and `box63_corrected` give the constant terms (the box at the origins of the splittings). The box is for arbitrary $x_i$: it follows from `identity_page64`, since $b_2^2Q_1 + b_1^2Q_2 + 4(Q_1Q_2 - c_1Q_2 - c_2Q_1) = Q_1\delta_2 + Q_2\delta_1 + 4Q_1Q_2$ (by hand). Cite `identity_page64`. |
| 84.99 | *faithful* | |
| 84.100 | *faithful* | |
| 84.101 | *faithful* | |
| 84.102 | *faithful* | |
| 84.103 | *faithful* | |
| 84.104 | *faithful with remarks* | `biaffine_universal` takes splittings $s_1$, $s_2$. These exist on an affine base when the extension is exact (`splittingOf`). Say so. |
| 84.105 | *faithful* | |
| 84.106 | *faithful* | |
| 84.107 | *faithful* | |
| 84.108 | *faithful with remarks* | `prod_comm`, `prod_assoc` and `braiding` live in the coordinate category `ChiExt` (data $b$), not on the intrinsic `Amal`. Faithful to « tautologique », but say « in coordinates ». |
| 84.109 | *faithful* | |
| 84.110 | *faithful* | |
| 84.111 | *faithful* | |
| 84.112 | *faithful* | |
| 84.113 | *faithful* | |
| 84.114 | *to correct* | The page (p. 82) takes $L_1$, $L_2$ of finite presentation, of any rank. `coinvariants_bijective_iff` and `span_eq_top_iff` have $L_1 = L_2 = \mathcal{O}$. Surjectivity alone (a) is not stated separately; it is a step of the bijectivity proof. Make it *partial* (rank 1), or narrow the note to « $L_i$ invertible, locally » (M6). |
| 84.115 | *faithful* | |
| 84.116 | *to correct* | The same rank issue as 84.114. The NB of p. 84 ($T_1 = T_2 = 0$: image 0, kernel $E_1 *_0 E_2$ of rank 3) is not stated in Lean (M6). |
| 84.117 | *to correct* | The Proposition assumes « $L_1, L_2$ localement libres de type fini ». His rank count on p. 85 has $L_2$ of rank $n$, and only the parenthesis restricts to invertible $L_i$. Lean proves the parenthesis ($L_i = \mathcal{O}$, which is the invertible case locally). It does not prove the main statement for higher rank. Make it *partial*, or say « $L_i$ of rank 1 » (M6). |
| 84.118 | *to correct* | The same hypothesis as 84.117, so the same rank restriction. Lean states the algebra form $\mathcal{A} \simeq (\mathcal{A}_1 \otimes \mathcal{A}_2)^\sigma$, not the « for every Module $M$ » form, which is the Proposition by duality. `invariants_not_iff` rightly shows that the base change is needed (M6). |
| 84.119 | *faithful* | |
| 84.120 | *faithful* | |
| 84.121 | *faithful* | |
| 84.122 | *faithful with remarks* | `disc_mul` carries `@[montpellier "84, 89"]`. The Corollary « $\delta = \delta_1\delta_2$ » is on p. 90 (M12). |
| 84.123 | *faithful* | |
| 84.124 | *faithful with remarks* | That « étale » means « $\delta$ a unit » is used, not proved. This is standard, but say so. |
| 84.125 | *faithful* | Book IV reads « fid. plat, sauf » and the sentence is cut by the struck p. 92; `prodMap_not_injective` is one exception, since faithful flatness forces injectivity. Not called false: right. |
| 84.126 | *faithful* | |
| 84.127 | *faithful* | |
| 84.128 | *faithful* | |
| 84.129 | *faithful* | |
| 84.130 | *faithful* | |
| 84.131 | *faithful* | |
| 84.132 | *faithful* | |
| 84.133 | *faithful with remarks* | `InvariantsIso` is injectivity over $R$. « Universally injective » follows because the hypothesis $2R + b_1R + b_2R = R$ is stable under base change (the map is then split). This is not stated in Lean. |
| 84.134 | *faithful* | |
| 84.135 | *faithful with remarks* | « $x_1 * e_2 = \mathrm{Tr}_1(x_1)$ » is not in Lean. |
| 84.136 | *faithful* | |
| 84.137 | *faithful* | |
| 84.138 | *faithful* | |
| 84.139 | *faithful* | |
| 84.140 | *faithful* | |
| 84.141 | *faithful* | |
| 84.142 | *faithful* | |
| 84.143 | *faithful* | `norms_page114` checked; the page itself takes $N_{A/k}(x_0) = x_0x_1x_2x_3$. |
| 84.144 | *faithful* | |
| 84.145 | *faithful* | |
| 84.146 | *faithful* | |
| 84.147 | *faithful* | |
| 84.148 | *faithful* | |
| 84.149 | *faithful with remarks* | Verdict confirmed. The facsimile (p. 119, viewed) has b) on $X_J$, and $\mathcal{X} = \emptyset$ satisfies a) and b) as written. But the register and errata say « his proof (p. 120) uses the ring of $\mathcal{X}$ ». The proof as written repeats « noyau de $k \to \Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$ » (both transcriptions). Only the argument, $\bigcap \mathfrak{J}_j$ as that kernel, needs $\mathcal{X}$. Reword: « the slip recurs in the proof; the argument needs $\mathcal{X}$ » (M4). |
| 84.150 | *faithful* | |
| 84.151 | *faithful* | |
| 84.152 | *faithful* | His « ? », unanswered on the page. |
| 84.153 | *faithful with remarks* | Lean uses the opposite convention for transvections. Precomposition with `transv w` carries the scindage of $b' + \chi w$ to that of $b'$, while the page's $T_v$ carries $b$ to $b + \chi v$. So the page's $T_{-\gamma b}$ is Lean's `transv (γ • b)`, and `push_pull_square` is his square in that convention (checked by hand: both sides are $T_{\gamma b + u}$). Say so in the note. |
| 84.154 | *faithful with remarks* | The same convention remark as 84.153: the page's $v = -\gamma b$ is Lean's `transv (γ • b)`. |
| 84.155 | *faithful* | |
| 84.156 | *faithful* | |
| 84.157 | *faithful* | |
| 84.158 | *faithful* | |
| 84.159 | *faithful* | |
| 84.160 | *faithful* | |
| 84.161 | *faithful* | |
| 84.162 | *faithful* | Checked: $\mu^2(\lambda^2 + 1) = 2$ and $\lambda\mu = -1$ give $\mu^2 = 1$, hence $\gamma = 1$, $\chi = 2$. |
| 84.163 | *faithful* | |
| 84.164 | *faithful* | Checked: $\chi(1 - \gamma\chi) + \gamma\chi^2 = \chi$. |
| 84.165 | *faithful* | |
| 84.166 | *faithful* | |
| 84.167 | *faithful* | |
| 84.168 | *faithful* | |
| 84.169 | *faithful* | |
| 84.170 | *faithful* | |
| 84.171 | *faithful* | |
| 84.172 | *faithful* | Checked by hand over a field: the image of $\lambda + \mu\mathcal{U}$ is $(\lambda, \mu b_2, \mu b_1, 2\mu)$, injective unless $2 = b_1 = b_2 = 0$. |
| 84.173 | *faithful* | |
| 84.174 | *faithful* | |
| 84.175 | *faithful* | |
| 84.176 | *faithful* | |
| 84.177 | *faithful* | |
| 84.178 | *faithful* | |

Counts: 151 *faithful*, 19 *faithful with remarks*, 8 *to correct* (178 rows).

## Main comments

**M1. The Corollary of p. 35 is false as written.**
*Location:* 84.52, errata 84.52, `review/transcriptions.md` row 84, 35.
*Observation:* on the facsimile the Corollary ends at « $A/\underline{O}.1_A$ . ». Book IV's
closing clause « et qui ne soit l'identité au voisinage d'aucun point de $X_0$ » belongs to the
Proposition above, where it is partly inserted and partly struck. Over $\mathbb{F}_2$,
$\mathbb{F}_2 \times \mathbb{F}_2$ meets the hypothesis, and the identity induces $-\mathrm{id} = \mathrm{id}$.
*Evidence:* `cor35_counterexample`, `eq_conj_of_local`, `eq_conj_of_two_regular`; facsimile
viewed by this reader.
*Action:* none on the verdict. In the note, say that the correction is proved stalkwise (local
ring, $b$ a unit at the points of $X_0$; `eq_conj_of_two_regular` elsewhere).

**M2. P. 54, « (même si 2 inv. sur X) »: one live reading is true.**
*Location:* 84.82, §5 item 3, `review/transcriptions.md` row 84, 54.
*Observation:* at 400 dpi the parenthesis has an overwritten or struck group (« N.B. pas ») and
then « si 2 inv. sur $X$ ». No « même » is visible inside it. The « même » that the batch header
confirms is most likely the one inserted above « pas » in « ne commute pas même (aux ⊗ à iso
près) ». So there are two readings: « (si 2 inv. sur $X$) », which is false by
`oub_iso_of_two_unit`, or, if « N.B. pas » stands, « not if 2 is invertible », which is true.
*Evidence:* facsimile viewed; Book IV `84_scan055` hesitates « même si | si »; `oub_iso_of_two_unit`.
*Action:* keep *reading to check*. Record both readings, and which « même » is his insertion, in
the row and in `review/transcriptions.md`.

**M3. The box of p. 63: confirmed.**
*Location:* 84.95.
*Observation:* the facsimile has « $4c_1c_1$ » inside the box and « $-4c_1c_2$ » just after it. It
is a slip of the pen, under his own « sauf erreur ».
*Evidence:* `box63_slip`, `box63_corrected`; facsimile viewed.
*Action:* none.

**M4. The Lemma of p. 119: the slip recurs in the proof.**
*Location:* 84.149, errata 84.149, §5 item 2.
*Observation:* b) reads $k \to \Gamma(X_J, \mathcal{O}_{X_J})$ ($\simeq k^J$) on the facsimile and in
both transcriptions. As written it always holds, and $\mathcal{X} = \emptyset$ refutes the Lemma.
The register says « his proof uses the ring of $\mathcal{X}$ », but p. 120 writes the same
$\Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$ as the kernel whose zero gives $\mathfrak{J}_j = 0$. It is
the argument that needs $k \to \prod k/\mathfrak{J}_j$, not the words.
*Evidence:* `lemma119_literal_false`, `lemma119_corrected`; facsimile p. 119; Book IV scans 120–121.
*Action:* reword the row and the errata. *Corrected* stands.

**M5. P. 91.**
*Location:* 84.124, 84.125.
*Observation:* Book IV agrees with the register: « $X_1$ et $X_2$ le sont », and « fid. plat, sauf »
cut by the struck p. 92. I did not view this page again. The top of p. 91 in Book IV also carries
his proof sketch of the Th. of p. 89 (« il suffit de le faire localement, à cause de
l'unicité »), which agrees with *partial* for 84.120.
*Evidence:* Book IV `84_scan092`; `disc_prod_isUnit_iff`, `prodMap_not_injective`.
*Action:* none.

**M6. Pp. 82–86: the Lean is rank 1, the page is any finite rank.**
*Location:* 84.114, 84.116, 84.117, 84.118.
*Observation:* $E_1$, $E_2$ are $\chi$-trivialised extensions of $\mathcal{O}$ by $L_1$, $L_2$ « de
présentation finie » (p. 82) or « localement libres de type fini » (p. 85). His rank count on
p. 85 has $L_2$ of rank $n$. Only the parenthesis of the Proposition and the NB of p. 84 restrict
to invertible $L_i$. `coinvariants_bijective_iff`, `invariants_of_span_eq_top` and
`invariants_universally_iff` take $L_1 = L_2 = \mathcal{O}$. They prove the invertible case
(locally) completely, both directions over any ring, but not the main statement.
*Evidence:* the statements in `Folder84.lean` (section Coordinates); our transcription pp. 82–86.
*Action:* make the four rows *partial* (or say « $L_i$ of rank 1 » in the Content column and
justify *proved* for that statement). The finding `84-product-coinvariants-one-etale` may want
the same precision.

**M7. The theorem of p. 48: proved, or partial?**
*Location:* 84.73.
*Observation:* by §5 item 1 a row is *partial* when only the affine or split case is in Lean,
unless the statement is local. Lean proves the equivalence over an affine base for covers given
as triples $(L, L, Q)$. The dictionary « cover = $(L, P_1, Q)$ » is 84.64, *not formalised*, and
the passage to a scheme is not in Lean. Lean is faithful to the page: `triplet_classification` and
`cover_iso_iff_triplet_iso` ask for $\delta$ and $T_0 = b \bmod 2L$, 2 regular, and
`two_regular_needed` shows the hypothesis matters.
*Evidence:* `Folder84.lean` section Triplets and its docstring.
*Action:* make it *partial*, or say in the note why the affine, trivialised case suffices
(both sides are stacks, and $P_1$ is locally trivial).

**M8. Citations that do not state the row.**
*Location:* 84.67, 84.74; weaker cases 84.76, 84.98.
*Observation:* 84.67 cites `disc_u_eq_neg`, the box of p. 18 for a matrix $u$, not
$\det\varphi_N = -\delta$. 84.74 cites `recon_injective`, which is about $A \hookrightarrow \mathcal{O} \times \check L$
(p. 50), not about $\Gamma(X'/X) \hookrightarrow \Gamma(\mathfrak{X}'/X)$. 84.76 and 84.98 cite the
analogues on pp. 51–52 and the constant-term identities. The rows are true, but the named Lean does
not state them; `identity_page64` does state 84.98.
*Evidence:* the Lean statements.
*Action:* recite (84.98: `identity_page64`). For 84.67 write « checked by hand » or add the
determinant. For 84.74 make it *not formalised*.

**M9. A wrong reason under 84.11.**
*Location:* 84.11 (p. 5).
*Observation:* the note says Hilbert 90 for a quadratic algebra is « true for a field, étale or
not ». It is false for $k[\varepsilon]$, $\mathrm{char}\,k \ne 2$: $v = -1$ has norm 1 and is not
$u\bar u^{-1}$ (that would need $\mathrm{Tr}\,u = 0$, so $u$ nilpotent). The page is scratch with
no hypothesis, so it is not his error.
*Evidence:* checked by hand.
*Action:* correct the note.

**M10. P. 3, the gloss « i.e. les $A_i$ étales ».**
*Location:* 84.8, errata 84.8.
*Observation:* the form $u_i^2 + e_i = 0$ is the diagonal form available when 2 is invertible, and
there « $e_i$ inv. » is étaleness. The leaf states no hypothesis on 2. The counterexample
$\mathbb{F}_2[u]/(u^2 + 1)$ is correct, but it tests a case the leaf probably does not consider.
*Evidence:* by hand; both transcriptions (« $e_i$ » doubtful, Book IV « $c_i$ »).
*Action:* in errata, write « holds when 2 is invertible, which the diagonal form presupposes; fails
in characteristic 2 », rather than a plain failure.

**M11. Completeness: no labelled statement missing; six pages with no row and not listed as
uncounted.**
*Location:* « Not counted » paragraph of §3.
*Observation:* every Prop., Cor., Lemme, Th., NB and box of the folder has a row. Six transcribed
pages have neither a row nor a place in « Not counted ». P. 62 holds the wishes « on voudrait » /
« on veut » for $X_1 \wedge X_2$ (close to 84.123) and the end of the argument of p. 61. Pp. 143
and 145 are scratch on $f_1 \circledast f_2$ and on changes of trivialisation, with a circled
$b = b_1b_2$ repeated. Pp. 181, 183 and 187 are scratch on the pairing $A \times E \to \mathcal{O}$
(context of 84.175–84.176). Pp. 110–113 and 82 are covered by 84.114 and 84.141–84.142.
*Evidence:* checked by hand, page by page against the rows.
*Action:* add pp. 62, 143, 145, 181, 183, 187 to « Not counted » (scratch, desiderata), or attach
them to 84.94/84.123 and 84.175/84.176.

**M12. Lean housekeeping (GAP, not this register).**
*Location:* `Grothendieck/RingTheory/Folder84.lean`.
*Observation:* (a) `disc_mul` is tagged « 84, 89 », but $\delta = \delta_1\delta_2$ is the
Corollary of p. 90. (b) `int_disc_iff` and `int_qalg_iso_iff` are tagged « 84, 53 », but p. 53 says
nothing about discriminants over $\mathbb{Z}$; the register cites neither. (c) The register also
never cites the page-tagged `translates_unique`, `exists_of_congr`, `isCoverHom_iff`,
`isCoverHom_triplet` and the four `*_baseChange` lemmas (« 84, 49–52 »). (d) Two module
docstrings say things are not formalised when they are: the header of the section on
`ChiExt` says the amalgamated product (pp. 68–70) and the bi-affine property (pp. 75–76) are not
formalised, and they are (`isPushout`, `biaffine_universal`); the header of section Triplets says
the same of the reconstruction of pp. 49–52 (`recon_*`, `eCoord_*`). (e) Transvections act by
precomposition, the inverse of the page's convention (84.153, 84.154).
*Evidence:* the attributes and docstrings at GAP `3e2d901`.
*Action:* in GAP, retag (a) and (b) (or drop the attribute of (b)), update the two docstrings, and
cite or attach (c) in the register where they belong (84.73, 84.78).

## Answers

23 December 2026, GAP [#344](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/344)
(squash-merged as `22983ff`) and the edition commit that adds this section. Each claim was checked
in our transcription, in the second transcription where it bears on a reading, and in the Lean;
the facsimile was viewed (view only, nothing cropped into the edition) for p. 54 (400 and 600 dpi)
and p. 91 (300 dpi). Transcription points are recorded in `review/transcriptions.md` (« relu sur
le fac-similé ») for the next revision of `transcripts/84/`, which is not edited from the register.

| Item | Answer |
|---|---|
| 84.11, M9 | Accepted. The note now says: true over a field (separable or not) and for $k \times k$; false for $k[\varepsilon]/(\varepsilon^2)$, with $v = -1$ when $\mathrm{char}\,k \ne 2$ and also $v = 1 + \varepsilon$ when $\mathrm{char}\,k = 2$ (the conjugation is then the identity). The modern reading, which stated Hilbert 90 without hypothesis, has a footnote saying the same. *Not formalised* kept. |
| 84.67, M8 | Accepted. `disc_u_eq_neg` is the box of p. 18 and no longer cited. New `phiN_gram` (#344): the Gram matrix of $\varphi_N$ in the basis $(1, U)$ is $\begin{pmatrix}2 & -b\\ -b & 2c\end{pmatrix}$, of determinant $4c - b^2 = -\delta$; cited with `phiN_coords`. *Partial* kept: étaleness and the final step (invertible iff determinant a unit) are not restated. |
| 84.73, M7 | Accepted: *proved* → *partial*. The note names what is missing: the dictionary « cover = $(L, P_1, Q)$ » of p. 45 (84.64) and the passage from affine pieces to $X$. The uncited page-tagged lemmas of the theorem (`isCoverHom_iff`, `isCoverHom_triplet`, `translates_unique`, `exists_of_congr` and the four `*_baseChange`) are now cited here (M12 c). |
| 84.74, M8 | Accepted. `recon_injective` belongs to 84.77 and is no longer cited here. New `sections_iff` and `sections_injective` (#344) state the row in the free case on an affine base, with « 2 regular » for « $X - X_0$ schematically dense » (the same condition): $z = 2r + b$ determines the section $r$, and $z$ comes from a section iff $z^2 = \delta$ and $z \equiv b$ (2). *Partial* kept ($L$ not trivial and the reduction to the free case are not in Lean). |
| 84.76, M8 | Accepted: the note says the cited lemmas are the analogues of pp. 51–52, that « $N$ is a section » restates $T_0^2 \equiv \delta$ (4), and cites `four_qE` for $Q(T + z) = z^2 - \delta$. |
| 84.98, M8 | Accepted: `identity_page64` and `star_add` cited (the identity checked by hand as in the review), `c_two_forms` and `box63_corrected` kept for the constant terms. |
| 84.114, 84.116, 84.117, 84.118, M6 | Accepted: the four rows go from *proved* to *partial*. Checked on pp. 82–86: p. 82 takes $L_i$ of finite presentation, the Proposition of p. 85 « localement libres de type fini », and the rank count of p. 85 has $L_2$ of rank $n$; Lean has $L_1 = L_2 = \mathcal{O}$. New `starMap_surjective_iff` (#344) states a) $\Leftrightarrow$ (a′) on its own in rank 1, so in rank 1 b) follows from a) as 84.116 says. The NB of p. 84 ($T_1 = T_2 = 0$) is named as not stated. The finding `84-product-coinvariants-one-etale` already says « in coordinates ». |
| 84.52, M1 | Accepted: the row and the errata say the correction is proved stalkwise (`eq_conj_of_local` at the points of $X_0$, `eq_conj_of_two_regular` elsewhere). |
| 84.149, M4 | Accepted. Our transcription of p. 120 and the second one both repeat « $\Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$ » in the proof. Row, errata and § 5 item 2 now say that the slip recurs and that the argument, not the words, needs the ring of $\mathcal{X}$; a row for p. 120 is added to `review/transcriptions.md`. *Corrected* stands. |
| 84.82, M2 | Accepted in part. Viewed at 400 and 600 dpi: in the parenthesis, an overwritten group (« N.B. »), a word in « p » (« pas ») struck through, a short word written above it, then « 2 inv. sur $X$. ». The short word is « si » or an abbreviation « m̄ »; the second transcription reads « m̄ si » or « si ». Disagreement: the reader's third reading, « N.B. pas si 2 inv. » (true), needs the stroke through « pas » to be discounted, and that stroke is visible; it is recorded, not preferred. Both other readings make the parenthesis false (`oub_iso_of_two_unit`). The human facsimile check recorded in our batch header (« même » as his insertion) does not say which of the two places it concerns; it is not overridden, and which place it is stays open. *Reading to check* kept; row, § 5 item 3 and `review/transcriptions.md` record the readings. The modern reading no longer asserts « même si 2 est inversible »; a footnote gives the uncertain parenthesis and the isomorphism when 2 is invertible. |
| M5 (p. 91) | Confirmed on the facsimile (300 dpi): « $X_1 \wedge X_2$ est étale ssi $X_1$ & $X_2$ le sont », and « fid. plat, sauf » at the foot of the sheet. Our transcription already carries the proof sketch of the Th. of p. 89 at the top of p. 91 (« il suffit de le faire localement »), which fits *partial* for 84.120. No change. |
| 84.8, M10 | Accepted: the errata and the row now say the gloss « i.e. étales » holds when 2 is invertible, which the diagonal form $u_i^2 + e_i = 0$ presupposes, and fails in characteristic 2. |
| M11 | Accepted: pp. 62, 143, 145, 181, 183 and 187 added to « Not counted » in § 3, with what each holds. Checked: they are the only transcribed pages besides the struck p. 92 with no row. |
| M12 | (a) `disc_mul` retagged « 84, 90 » (#344). (b) `int_disc_iff` and `int_qalg_iso_iff` lost their « 84, 53 » attribute: p. 53 says nothing about $\mathbb{Z}$; their docstrings call them illustrations of the theorem of p. 48. (c) cited under 84.73. (d) the two section docstrings corrected. (e) the convention is stated in the `ChiSplit` docstring and in those of `push_pull` and `push_pull_square`: `transv w` is the page's $T_{-w}$, the page's $T_{-\gamma b}$ is `transv (γ • b)`. Nothing renamed or deleted. |
| 84.153, 84.154 | Accepted: one clause each on the convention (M12 e). Checked: `piOf_comp_transv` makes `transv w` a morphism from the scindage $b' + \chi w$ to $b'$, and both sides of the page's square are `transv (γb + u)`. |
| 84.10, 84.33, 84.68, 84.75, 84.77, 84.104, 84.108, 84.122, 84.124, 84.133, 84.135 | One clause each in the row, as the review proposes (the sign slip of p. 5; an application of `qalg_iso_iff_moves`; `four_qE` for $Q(z + T)$; `eCoord_injective`; $L = \mathcal{O}$; splittings via `splittingOf`; « in coordinates »; the new tag; « étale » as « $\delta$ a unit » used; base change of the hypothesis; « $x_1 * e_2 = \mathrm{Tr}_1(x_1)$ » not in Lean). Statuses unchanged. |
| 84.55, 84.96, M3 | No action asked; none taken. |

New totals for folder 84: proved 45, corrected 3, partial 24, not formalised 96, conjecture 2,
reading to check 8; 178 rows. `python3 scripts/check_register.py --gap` on a detached worktree of
GAP `origin/main` (`22983ff`, which contains #344): OK.
