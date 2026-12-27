# Errata — false or incomplete statements

Every statement of folder 78 found false or incomplete: the refuted and corrected ones, the places where his own check fails, and misprints that change a
statement. The number is that of the [chapter](chapter-1-regular-polygons.md)'s status table
(`—` for a misprint outside the count); the status itself is only in the chapter. All the false
statements are slips in an argument that is right: the proof on the page, or the same page,
gives the correct form. Both transcriptions agree on each of them unless said.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 78.2 | 3 | « Unimodulaire » ⟺ « $\sigma_a$ est une réflexion » (fixes a line pointwise): fails for the square in characteristic $2$ ($p = 2$, $\alpha = 0$), unimodular with $\sigma_a$ a translation. | `page3_char_two` | His (iv''') of p. 86: $\sigma_a$ a reflection, or a translation in the single case $p = 2$, $\alpha = 0$ (`IsRegular.reflection`, `σ₀_translation`). |
| 78.9 | 7 | Real regular polygons ↔ $(\mathcal T/\{\pm1\}) \smallsetminus \{\bar 1\}$: the class of $-1$ gives only two points. | `page7_neg_one` | Remove the classes of $1$ and of $-1$. |
| 78.27 | 22 | Prop. 4 (b) as read: « $\forall d \in \mathbb N^*$, $d \mid n$, $u^d(s_0) \ne s_0$ » includes $d = n$. | — | $d$ a proper divisor; an unread sign under $\mathbb N^*$ may already say it (*reading to check*). |
| 78.28 | 22 | Prop. 4 (c): the kernel « engendré par $u^d$ … $n' = n/d \ge 3$ »: for the triangle, $d = 3$ and $n/d = 1$. | `prop4c_fails` | Kernel $\langle u^{n'} \rangle$, $n'$ the order of $u$ $= \operatorname{card} S$, $n' \mid n$, $n' \ge 3$ (`order_facts`), as his proof says. |
| 78.32 | 27 | (15) need only be tested for $3 \le d \le [n/3]$, so automatic for $n \le 8$: fails at $n = 6$ (triangle twice) and $n = 8$ (square twice). | `page27_fails` | Automatic exactly for $n$ prime or $n = 4$ (`faithful_of_prime_or_four`, `exists_not_faithful`). |
| 78.37 | 33 | Prop. 6 a): « $n$ fini et $(r, n) = 1$ »: for $S$ infinite, $r = \pm1$ works. | `prop6a_fails` | $(r, n) = 1$ for $n$ finite, $r = \pm1$ for $n$ infinite (`transitive_zmod_iff`, `transitive_int_iff`). |
| 78.47 | 43 | His check (« vérifier ! »): the stabiliser of $S$ is $\mathrm{Aut}(E, S, \omega)$, except for $\alpha = \pm 2$, where it is $\mathrm{Aff}(S, Z)$. The case $\alpha = 2$ holds (`page43_check` is evidence for it); for $\alpha = -2$ the stabiliser is larger than $\mathrm{Aff}(S, Z)$ (the hexagon over $\mathbb F_3$, a shear). Not counted false, he flagged it. | `page43_strip` | For $\alpha = -2$, $p$ odd: the group induced on $S$ is that of the two parallel $\mathbb F_p$-lines, of order $2p^2(p-1)$ (by hand). |
| 78.54 | 50 | A faithful realisation has $\varphi_S$, $\varphi_A$ injective and its image is a polygon: fails for the digon ($n = 2$), where every realisation by lines is faithful and $\varphi_S$, $\varphi_A$ are never both injective. | `page50_digon` | For $n \ge 3$ (two vertices on at most one common edge): `faithful_spec`. |
| 78.67 | 66 | The invariants have « une base formée de $1$ et des $\varphi_{a,i}$, $i \in \mathbb N^*$ »: $xy$ is invariant and not in their span. | `page66_fails` | Add the $(xy)^a$, $a \ge 1$; the ring $k[xy, x^n + y^n]$ drawn next is right. |
| 78.95 | 97 (margin) | « si $\alpha \ne 0, 1$ (i.e. $n \ge 5$) » the canonical conic is the only circumscribed one: fails at $\alpha = -1$ (triangle; the circle $f_0 = 0$ passes through it). | `page97_fails` | At least five distinct vertices ($\alpha \ne 0, -1$ in characteristic $0$); $\alpha = 1$ is the hexagon. |
| 78.108 | 113 | Bézout pair $A_n = F_{n-2} - U F_{n-1}$: fails at $n = 4$. | `page_A_four_fails` | $A_n = F_{n-2} - U F_n$ (`F_bezout`). |
| 78.116 | 118–119 | The Corollary: « d'ordre $p$ si $n' = 1$ »: for $p = 2$ the order is $4$ (the square, his own p. 95). | `page118_fails` | Order $4$ for $p = 2$, $n' = 1$ (Literature checks, carried to any field by `orderOf_u_map`). |
| 78.124 | 124 | $F_p \equiv (T - 1)^{p'}$, $F_{2p} \equiv (T + 1)^{p'} \bmod p$: fails at $p = 3$. | `page124_fails` | $(T - 2)^{p'}$, $(T + 2)^{p'}$, as the general formula of the same page. |
| — | 14 | « $\operatorname{card} \Gamma^0 \simeq \mathbb Z/n$ » for $\Gamma^0 \simeq \mathbb Z/n$. | — | |
| — | 20 | $\square$ for $D_n$ in Cor 1. | — | |
| — | 57 | $S_n = \langle u\sigma \rangle \backslash D_n$, $A_n = \langle \sigma \rangle \backslash D_n$: interchanged with respect to p. 54. | — | Names only. |
| — | 63 | The alternative $\{\zeta, \zeta'\} = \{1, -1\}$ is not mentioned. | — | Excluded by $n \ge 3$. |
| — | 79 | (a) « affinement indépendants » for « engendrent $E$ »; « $\sigma_0 a_0$ », « $a_1$ » for $\sigma_1 a_0$, $a_0$. | — | |
| — | 81 | $s_2 = (0, 1)$ for $s_{-1}$. | — | |
| — | 82 | (iii′) written as (iii). | — | $s_{n+3} - s_n \parallel s_{n+2} - s_{n+1}$. |
| — | 95 | In the centred coordinates $X = x - \frac14$, $s_0 = (\frac14, \frac14)$ (the centre's old coordinates) for $-(\frac14, \frac14)$; hence $s_{2n} = s_0 + na$, $s_{2n+1} = (-s_0 - \frac12 a) - na$ (signs blotted), which as written give the orbit of $(\frac12, \frac12)$, the polygon's image under the symmetry at the centre. | `strip_vertex` | $s_{2n} = s_0 - na$, $s_{2n+1} = (-s_0 + \frac12 a) + na$: vertices $(-m, m)$, $(1 + m, -m)$ on $x + y = 0$ and $x + y = 1$. |
| — | 111 | The kept version of the matrix of $u^n$ (third column $F_{n+1}F_{n+1}$, $F_{n-1}F_{n+1}$ as read in ours; Book IV reads the second entry $F_{n-1}F_n$, right). | `u_zpow_apply` | The struck first version (*reading to check*, 78.106). |
| — | 112 | « $F_n(\alpha) = 1$, cqfd ». | — | $= 0$. |
| — | 123 | $(n, n') = 1$ for $(p, n') = 1$; first exponent $\varphi(p^r)$ (he corrects it on p. 124). | — | |
| — | 124 | « $p^r \ne 2$ i.e. $n \ne 4$ ». | — | The excluded case is $n = 2$, already outside $n \ge 3$. |
