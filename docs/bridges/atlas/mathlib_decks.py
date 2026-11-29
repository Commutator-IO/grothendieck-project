#!/usr/bin/env python3
"""The deck registry read off Mathlib: the categories that Mathlib defines as, or proves
equivalent to, a category of presheaves (or of set-valued functors) on a small category.

    python3 docs/bridges/atlas/mathlib_decks.py <path to a Mathlib checkout>

writes mathlib-decks.json next to this file, with the Mathlib commit it was read from. A deck is
a pair (structure, shape C) such that the structures are the functors C ⥤ Type or Cᵒᵖ ⥤ Type.
Two patterns are read from the source text, declaration by declaration:

  definition   `def` / `abbrev` X ... := Cᵒᵖ ⥤ Type ...    (X is the category of presheaves on C)
  equivalence  a declaration whose type is  X ≌ (Cᵒᵖ ⥤ Type ...) or (C ⥤ Type ...) ≌ X

This is a text scan, not an elaboration: it finds the declarations, it does not prove anything.
Each row records the file and line, so that a person can check it, and the shape C as written.
A row becomes a deck of the generator only when the shape is a small category the arches apply
to and its invariants can be computed (atlas/categories.py) or proved (lean/bridges).
"""
import json
import os
import re
import subprocess
import sys

DECL = re.compile(r"^(?:@\[[^\]]*\]\s*)?(?:noncomputable\s+)?(?:protected\s+)?(def|abbrev|instance|theorem|lemma)\s+([^\s:({\[]+)")
PSH = re.compile(r"\(?([^():=≌⥤]+?)\)?ᵒᵖ\s*⥤\s*Type")
FUN = re.compile(r"\(?([^():=≌⥤]+?)\)?\s*⥤\s*Type")
# a functor category into a category variable: S ⥤ C or Sᵒᵖ ⥤ C, C a single identifier
GEN = re.compile(r"^\s*\(?([A-Za-z][\w.']*(?: [\w.']+)*?)\)?(ᵒᵖ)?\s*⥤\s*([A-Za-z]\w*)\s*$")


def scan(root):
    rows, generic, instances = [], {}, []
    for dirpath, _, files in os.walk(os.path.join(root, "Mathlib")):
        for fn in files:
            if not fn.endswith(".lean"):
                continue
            path = os.path.join(dirpath, fn)
            lines = open(path, encoding="utf-8").read().split("\n")
            for i, line in enumerate(lines):
                m = DECL.match(line)
                if not m:
                    continue
                kind, name = m.groups()
                block = [line]
                for nxt in lines[i + 1:i + 8]:
                    t = nxt.strip()
                    if not t or t.startswith(("/-", "@[", "--", "theorem", "lemma", "def ", "abbrev",
                                              "instance", "namespace", "end", "variable", "section",
                                              "open", "#", "noncomputable", "attribute")):
                        break
                    block.append(nxt)
                head = " ".join(l.strip() for l in block)
                head = head.split(" := by")[0]
                rel = os.path.relpath(path, root)
                if kind in ("def", "abbrev") and ":=" in head:
                    body = head.split(":=", 1)[1]
                    short = name.split(".")[-1]
                    g = GEN.match(body.split(" where")[0])
                    if g and g.group(3) != "Type":
                        generic[short] = {"name": name, "shape": g.group(1).strip(),
                                          "variance": "presheaves" if g.group(2) else "functors",
                                          "file": os.path.relpath(path, root), "line": i + 1}
                    inst = re.match(r"\s*([A-Za-z][\w.']*)\s*\(?Type", body)
                    if inst:
                        instances.append((name, inst.group(1).split(".")[-1], rel, i + 1))
                    p = PSH.search(body)
                    if p and "≌" not in body and "fun" not in body:
                        rows.append({"pattern": "definition", "name": name, "shape": p.group(1).strip(),
                                     "variance": "presheaves", "file": rel, "line": i + 1})
                        continue
                if "≌" in head:
                    typ = head.split(":=", 1)[0].split(" where")[0]
                    p = PSH.search(typ) or FUN.search(typ) or re.search(
                        r"≌\s*\(?([A-Za-z][\w.']*(?: [\w.']+)?)\s*⥤\s*[A-Za-z]\w*\)?\s*$", typ)
                    if p:
                        rows.append({"pattern": "equivalence", "name": name, "shape": p.group(1).strip(),
                                     "variance": "presheaves" if PSH.search(typ) else "functors",
                                     "statement": typ[:200], "file": rel, "line": i + 1})
    for name, target, rel, line in instances:
        if target in generic:
            gdef = generic[target]
            rows.append({"pattern": "instance of a functor category", "name": name,
                         "shape": gdef["shape"], "variance": gdef["variance"],
                         "via": f"{gdef['name']} ({gdef['file']}:{gdef['line']})",
                         "file": rel, "line": line})
    for r in rows:
        if r["shape"].endswith("ᵒᵖ"):
            r["shape"], r["variance"] = r["shape"][:-2].strip(), "presheaves"
        # a shape that is a bare variable is a construction for every C, not a deck
        r["deck"] = not re.fullmatch(r"[A-Z]|[A-Z]ᵒᵖ", r["shape"])
    return rows


def main():
    root = sys.argv[1]
    commit = subprocess.run(["git", "-C", root, "rev-parse", "--short", "HEAD"],
                            capture_output=True, text=True).stdout.strip()
    rows = scan(root)
    rows.sort(key=lambda r: (r["pattern"], r["file"], r["line"]))
    here = os.path.dirname(os.path.abspath(__file__))
    json.dump({"mathlib": commit, "rows": rows}, open(os.path.join(here, "mathlib-decks.json"), "w"),
              ensure_ascii=False, indent=1)
    by = {}
    for r in rows:
        by[r["pattern"]] = by.get(r["pattern"], 0) + 1
    print(f"Mathlib {commit}: {len(rows)} rows", by)
    decks = [r for r in rows if r["deck"]]
    print(f"decks (a named shape): {len(decks)}; constructions for every C: {len(rows) - len(decks)}")
    for r in decks:
        print(f"  {r['name'][:40]:40} shape={r['shape'][:34]:34} {r['variance']:10} {r['file']}:{r['line']}")


if __name__ == "__main__":
    main()
