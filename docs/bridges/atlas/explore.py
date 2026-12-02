#!/usr/bin/env python3
"""The exploration log of the generator on finite decks: every pair (deck, arch) tried, decided by
the decision procedures of categories.py, and every reading of the registry checked on every
instance.

    python3 docs/bridges/atlas/explore.py              # writes explore-log.json next to this file
    python3 docs/bridges/atlas/explore.py --monoids 6 --posets 6   # larger families (slower)

Families of decks, each enumerated up to isomorphism:
  monoids   B M for every monoid of order <= 5 (from monoids-6.json; OEIS A058129)
  posets    every finite poset on <= 5 elements (OEIS A000112: 1, 2, 5, 16, 63)
  quivers   the free category Paths(R) of every acyclic quiver R with <= 4 vertices and <= 4 arrows

Arches, each a decision procedure on a finite category C for the topos PSh(C):
  boolean (C a groupoid), demorgan (right Ore), points (essential points, Karoubi classes),
  subtopoi (Grothendieck topologies), essential (essential subtopoi).

Readings: the registry READINGS below pairs a family and an arch with a statement in the
vocabulary of the family, as a predicate on the instance, and its source. A reading is checked on
every instance; a disagreement is logged with the instance. A pair with no reading is logged with
its values only: the run records it as tried, it states nothing.
"""
import itertools
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from categories import deck_free, deck_monoid, deck_poset  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ARCHES = ["boolean", "demorgan", "points", "subtopoi", "essential"]


# --- families -----------------------------------------------------------------------------

def family_monoids(max_order=4):
    data = json.load(open(os.path.join(HERE, "monoids-6.json")))
    for order in range(1, max_order + 1):
        for m in data[str(order)]:
            yield {"kind": "monoid", "table": m["table"], "jpoints": m["points"],
                   "idempotent_ideals": m["subtopoi"], "name": f"M{order}:{m['table']}"}, \
                deck_monoid(m["table"])


def posets(n):
    """All partial orders on range(n) up to isomorphism, as sets of strict pairs (a, b), a < b."""
    pairs = [(a, b) for a in range(n) for b in range(n) if a != b]
    seen = set()
    for bits in range(1 << len(pairs)):
        rel = {pairs[i] for i in range(len(pairs)) if bits >> i & 1}
        if any((b, a) in rel for (a, b) in rel):
            continue
        if any((a, c) not in rel for (a, b) in rel for (b2, c) in rel if b2 == b and a != c):
            continue
        canon = min(tuple(sorted((p[a], p[b]) for (a, b) in rel))
                    for p in itertools.permutations(range(n)))
        if canon in seen:
            continue
        seen.add(canon)
        yield canon


def family_posets(max_n=4):
    for n in range(1, max_n + 1):
        for rel in posets(n):
            le = (lambda r: lambda a, b: a == b or (a, b) in r)(set(rel))
            yield {"kind": "poset", "n": n, "lt": [list(p) for p in rel],
                   "name": f"P{n}:{list(rel)}"}, deck_poset(list(range(n)), le, f"P{n}")


def quivers(max_v=3, max_e=3):
    """Acyclic quivers up to isomorphism: arrows i -> j with i < j in some topological order."""
    seen = set()
    for v in range(1, max_v + 1):
        slots = [(i, j) for i in range(v) for j in range(v) if i < j]
        for e in range(0, max_e + 1):
            for edges in itertools.combinations_with_replacement(slots, e):
                canon = min(tuple(sorted((p[i], p[j]) for (i, j) in edges))
                            for p in itertools.permutations(range(v)))
                if (v, canon) in seen:
                    continue
                seen.add((v, canon))
                yield v, list(canon)


def family_quivers(max_v=3, max_e=3):
    for v, edges in quivers(max_v, max_e):
        yield {"kind": "quiver", "vertices": v, "edges": [list(e) for e in edges],
               "name": f"Q{v}:{edges}"}, deck_free(list(range(v)), edges, f"Paths Q{v}")


# --- readings: (family, arch) -> statement, predicate, source --------------------------------

def m_group(x):
    t = x["table"]
    n = len(t)
    return all(any(t[a][b] == 0 for b in range(n)) for a in range(n))


def m_ore(x):
    t = x["table"]
    n = len(t)
    return all({t[a][c] for c in range(n)} & {t[b][c] for c in range(n)}
               for a in range(n) for b in range(n))


def p_ore(x):
    n, lt = x["n"], {tuple(p) for p in x["lt"]}
    le = lambda a, b: a == b or (a, b) in lt  # noqa: E731
    return all(any(le(d, a) and le(d, b) for d in range(n))
               for a in range(n) for b in range(n)
               if any(le(a, c) and le(b, c) for c in range(n)))


def q_in_degree_le_1(x):
    return all(sum(1 for (_, j) in x["edges"] if j == v) <= 1 for v in range(x["vertices"]))


READINGS = {
    ("monoid", "boolean"): ("M is a group", m_group, "Hemelaer-Rogers, Thm 2.4"),
    ("monoid", "demorgan"): ("aM and bM meet for all a, b", m_ore,
                             "Hemelaer-Rogers, Thm 2.31; Lean: isDeMorganTopos_singleObj_iff_rightIdeals_meet"),
    ("monoid", "points"): ("J-classes of M containing an idempotent", lambda x: x["jpoints"],
                           "Rogers, Cor. 4.2; Pirashvili, Thm 5.6.1"),
    ("monoid", "subtopoi"): ("two-sided ideals I = I.I, the empty one included",
                             lambda x: x["idempotent_ideals"], "Pirashvili, Prop. 6.1.2"),
    ("poset", "boolean"): ("P is discrete", lambda x: not x["lt"], "Johnstone, Elephant (groupoids)"),
    ("poset", "demorgan"): ("two elements with an upper bound have a lower bound", p_ore,
                            "Johnstone (Ore condition on a preorder)"),
    ("poset", "points"): ("|P|", lambda x: x["n"], "Karoubi envelope of a poset is itself"),
    ("poset", "subtopoi"): ("2^|P|", lambda x: 2 ** x["n"],
                            "candidate: sublocales of a finite Alexandrov space, one per subset"),
    ("quiver", "boolean"): ("R has no arrows", lambda x: not x["edges"],
                            "a free category is a groupoid only if discrete; "
                            "Lean: isBooleanTopos_paths_iff_isEmpty"),
    ("quiver", "demorgan"): ("every vertex of R has at most one incoming arrow", q_in_degree_le_1,
                             "article, output (1), read on PSh(Paths R) = representations of R^op; "
                             "Lean: isDeMorganTopos_paths_iff_card_le_one"),
    ("quiver", "points"): ("number of vertices", lambda x: x["vertices"],
                           "article, output (3): the essential points are the vertices"),
}


def arch_value(inv, arch):
    return {"boolean": inv["groupoid"], "demorgan": inv["ore"], "points": inv["points"],
            "subtopoi": inv["subtopoi"], "essential": inv["essential"]}[arch]


def main():
    def opt(flag, default):
        return int(sys.argv[sys.argv.index(flag) + 1]) if flag in sys.argv else default
    families = [("monoid", family_monoids(opt("--monoids", 5))),
                ("poset", family_posets(opt("--posets", 5))),
                ("quiver", family_quivers(opt("--vertices", 4), opt("--edges", 4)))]
    pairs, instances = [], []
    for fam, gen in families:
        rows = []
        for x, cat in gen:
            t0 = time.time()
            inv = cat.invariants()
            rows.append((x, inv, time.time() - t0))
            instances.append({"family": fam, "name": x["name"], "objects": inv["objects"],
                              "arrows": inv["arrows"], **{a: arch_value(inv, a) for a in ARCHES}})
        for arch in ARCHES:
            entry = {"family": fam, "arch": arch, "instances": len(rows),
                     "seconds": round(sum(r[2] for r in rows), 2)}
            if (fam, arch) in READINGS:
                stmt, pred, src = READINGS[(fam, arch)]
                bad = [r[0]["name"] for r in rows if pred(r[0]) != arch_value(r[1], arch)]
                entry.update({"reading": stmt, "source": src, "agrees": len(rows) - len(bad),
                              "disagrees": len(bad), "counterexamples": bad[:5],
                              "status": "reading holds on every instance" if not bad
                              else "reading fails"})
            else:
                vals = sorted({str(arch_value(r[1], arch)) for r in rows})
                entry.update({"status": "tried, no reading in the registry",
                              "values": vals[:20]})
            pairs.append(entry)
            print(f"{fam:7} {arch:9} {entry['instances']:4}  {entry['status']}"
                  + (f"  ({entry['disagrees']} counterexamples)" if entry.get("disagrees") else ""),
                  flush=True)
    summary = {"pairs tried": len(pairs), "instances": len(instances),
               "readings checked": sum(1 for p in pairs if "reading" in p),
               "readings holding": sum(1 for p in pairs if p.get("disagrees") == 0),
               "readings failing": sum(1 for p in pairs if p.get("disagrees")),
               "pairs without a reading": sum(1 for p in pairs if "reading" not in p)}
    json.dump({"summary": summary, "pairs": pairs, "instances": instances},
              open(os.path.join(HERE, "explore-log.json"), "w"), ensure_ascii=False, indent=1)
    print(summary)


if __name__ == "__main__":
    main()
