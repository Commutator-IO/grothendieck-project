#!/usr/bin/env python3
"""Grothendieck's first question to Kostant with both Borel subgroups varying,
in type A_{n-1} (PGL_n), for small n.  Standard library only.

Point 2 of the methodology issue #276: test the statement as written, with its
quantifiers, in the smallest cases.

Setting (as in docs/kostant/article.tex, Section 3).  T is the diagonal torus,
T' the centraliser of the cyclic element E' with all c_i = 1, whose eigenvectors
are the Fourier vectors f_s = (zeta^{s j})_j, zeta a primitive n-th root of unity.
A Borel subgroup through T is the stabiliser of a coordinate flag
F^pi_m = <e_{pi(0)}, ..., e_{pi(m-1)}>, one for each ordering pi; a Borel subgroup
through T' is the stabiliser of V^sigma_k = <f_{sigma(0)}, ..., f_{sigma(k-1)}>.
They are opposite iff V^sigma_k meets F^pi_{n-k} in 0 for every k, that is iff
the k x k minor det[zeta^{s r}], s in {sigma(0..k-1)}, r in {pi(n-k..n-1)},
is nonzero for every k.  So the question is decided by the square minors of
the Fourier matrix: all pairs are opposite iff no square minor vanishes.

A minor that vanishes over C vanishes modulo every prime p = 1 mod n (zeta read
as a primitive n-th root of unity mod p); we call a minor singular when it
vanishes modulo two distinct such primes, which for these sizes is the case
exactly when it vanishes over C (a nonzero algebraic integer of small height
does not vanish modulo two large primes).  The answer for the article's own
pair, pi = identity, is opposite for every sigma (Theorem 3.1).
"""
import itertools, json, sys

def primes_1_mod(n, count, start=10**6):
    out, p = [], start | 1
    while len(out) < count:
        if p % n == 1 and all(p % q for q in range(3, int(p**0.5) + 1, 2)):
            out.append(p)
        p += 2
    return out

def primitive_root_of_unity(n, p):
    for g in range(2, p):
        z = pow(g, (p - 1) // n, p)
        if all(pow(z, n // q, p) != 1 for q in range(2, n + 1) if n % q == 0 and all(q % r for r in range(2, q))):
            return z
    raise ValueError

def det_mod(m, p):
    m = [r[:] for r in m]; n = len(m); d = 1
    for c in range(n):
        piv = next((i for i in range(c, n) if m[i][c] % p), None)
        if piv is None:
            return 0
        if piv != c:
            m[c], m[piv] = m[piv], m[c]; d = -d
        d = d * m[c][c] % p
        inv = pow(m[c][c], p - 2, p)
        for i in range(c + 1, n):
            f = m[i][c] * inv % p
            if f:
                m[i] = [(a - f * b) % p for a, b in zip(m[i], m[c])]
    return d % p

def singular_minors(n):
    ps = primes_1_mod(n, 2)
    zs = [primitive_root_of_unity(n, p) for p in ps]
    sing = {}
    for k in range(1, n):
        for S in itertools.combinations(range(n), k):
            for R in itertools.combinations(range(n), k):
                if all(det_mod([[pow(z, s * r, p) for r in R] for s in S], p) == 0
                       for z, p in zip(zs, ps)):
                    sing.setdefault(k, set()).add((frozenset(S), frozenset(R)))
    return sing

def count_pairs(n, sing):
    """Number of (pi, sigma) pairs that are opposite, by brute force."""
    perms = list(itertools.permutations(range(n)))
    good = 0
    for pi in perms:
        suff = [frozenset(pi[n - k:]) for k in range(n + 1)]
        for sigma in perms:
            if all((frozenset(sigma[:k]), suff[k]) not in sing.get(k, ())
                   for k in range(1, n)):
                good += 1
    return good

def main(nmax=6, brute_max=6):
    res = {}
    for n in range(2, nmax + 1):
        sing = singular_minors(n)
        nsing = sum(len(v) for v in sing.values())
        row = {'singular_minors': nsing,
               'all_pairs_opposite': nsing == 0}
        if n <= brute_max:
            total = len(list(itertools.permutations(range(n)))) ** 2
            good = count_pairs(n, sing)
            row.update(pairs=total, opposite_pairs=good)
            # the article's case: pi = identity, every sigma
            row['standard_B_all_opposite'] = all(
                (frozenset(s[:k]), frozenset(range(n - k, n))) not in sing.get(k, ())
                for s in itertools.permutations(range(n)) for k in range(1, n))
        res[n] = row
        print(n, row, flush=True)
    return res

if __name__ == '__main__':
    nmax = int(sys.argv[1]) if len(sys.argv) > 1 else 6
    json.dump(main(nmax), open('allpairs_results.json', 'w'), indent=1)
