"""Per-message token counts from the Claude Code session logs, without any content (#121).

usage: python3 computations/carbon/export_tokens.py [LOGDIR] | gzip -n > computations/carbon/tokens-per-message-YYYY-MM-DD.csv.gz

The raw logs are not kept forever: a recount on 12 December 2026 found fewer messages for the
window of the article (24 September - 7 November) than on 7 November. This export keeps what
activity.py and headline.py need, so the figures can be recomputed without the raw logs.

One row per assistant message, de-duplicated by message id as in activity.py: UTC timestamp,
session file (an opaque id), whether it is a subagent, model, the four token counts
(uncached input, output, cache write, cache read) and the activity class activity.py gives it.
No message text, prompt, file name or tool input leaves the script.
"""
import collections, csv, glob, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import activity as A

LOGDIR = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser(
    '~/.claude/projects/-Users-michel-Commutator-grothendieck-project')


def main():
    files = sorted(glob.glob(os.path.join(LOGDIR, '**', '*.jsonl'), recursive=True),
                   key=os.path.getsize, reverse=True)
    seen, rows, seg_scores, titles = set(), [], {}, {}
    for f in files:
        sub = '/subagents/' in f
        base = os.path.basename(f)[:-6]
        title, seg, key = None, 0, (base, 0)
        seg_scores.setdefault(key, collections.Counter())
        for d in A.read_file(f):
            t = d.get('type')
            if t == 'custom-title' and d.get('customTitle'):
                title = d['customTitle']
            if A.is_prompt(d) and not d.get('isMeta'):
                if not sub:
                    seg += 1
                    key = (base, seg)
                    seg_scores.setdefault(key, collections.Counter())
                A.score_text(seg_scores[key], A.prompt_text(d), 2)
            if t != 'assistant':
                continue
            m = d.get('message') or {}
            for x in m.get('content') or []:
                if isinstance(x, dict) and x.get('type') == 'tool_use':
                    A.tool_signals(seg_scores[key], x)
            mid = m.get('id')
            if not mid or mid in seen or m.get('model') in (None, '<synthetic>'):
                continue
            seen.add(mid)
            u = m.get('usage') or {}
            rows.append((d.get('timestamp', ''), base, int(sub), m['model'],
                         u.get('input_tokens', 0) or 0, u.get('output_tokens', 0) or 0,
                         u.get('cache_creation_input_tokens', 0) or 0,
                         u.get('cache_read_input_tokens', 0) or 0, key))
        titles[base] = title
    cls = {k: ('hors projet' if titles.get(k[0]) in A.OTHER_TITLES else A.classify(sc))
           for k, sc in seg_scores.items()}
    for k in list(cls):
        if k[0].startswith('agent-'):
            tot = collections.Counter()
            for k2, sc in seg_scores.items():
                if k2[0] == k[0]:
                    tot.update(sc)
            cls[k] = A.classify(tot)
    w = csv.writer(sys.stdout, lineterminator='\n')
    w.writerow(['timestamp', 'session', 'subagent', 'model', 'input', 'output',
                'cache_write', 'cache_read', 'activity'])
    for r in sorted(rows):
        w.writerow(list(r[:8]) + [cls.get(r[8], 'pilotage')])


if __name__ == '__main__':
    main()
