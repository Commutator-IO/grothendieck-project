"""Data of the map of GrothendieckArchivesProofs (template.html): python3 extract.py > prints the counts.

Run in a directory holding `gap/` (the repository's files at the commit drawn). It writes `viz/data.json`:
the files with their declarations and the modules of the Stacks library, Lean Pool and Tau Ceti that each
imports; the size in bytes of those modules at the revisions the repository pins; and the Tau Ceti modules
that the Lean Pool modules drawn import. Sizes are read on raw.githubusercontent.com and kept in
`viz/sizes.json`. `python3 build.py` puts the data into the template.
"""
import re,os,json,sys,urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
root='gap'
LIBS=[('Stacks','Stacks library',('StacksFrontier','StacksCore','Stacks')),('lean-pool','Lean Pool',('LeanPool',)),('TauCeti','Tau Ceti',('TauCeti',))]
DECL=re.compile(r'^(?:@\[[^\]]*\]\s*)*(?:(?:private|protected|noncomputable|public|nonrec|unsafe|partial)\s+)*(theorem|lemma|def|abbrev|structure|class|inductive|instance|example|axiom|opaque)\b\s*([^\s:({\[]*)')
IMP=re.compile(r'^(?:public\s+)?(?:meta\s+)?import\s+(?:all\s+)?(\S+)',re.M)
lib=lambda m:next((i for i,(_,_,r) in enumerate(LIBS) if m.split('.')[0] in r),None)
files=[]
for d,_,fs in os.walk(root):
    if '.lake' in d or '/.git' in d or d.endswith('.git'): continue
    for f in fs:
        if not f.endswith('.lean'): continue
        p=os.path.join(d,f); rel=os.path.relpath(p,root)
        L=open(p,encoding='utf8').read().split('\n')
        decls=[]
        for i,l in enumerate(L,1):
            m=DECL.match(l)
            if m:
                k=m.group(1); k={'lemma':'theorem'}.get(k,k)
                decls.append({'k':k,'n':m.group(2) or '_','l':i})
        for j,dc in enumerate(decls):
            end=(decls[j+1]['l']-1) if j+1<len(decls) else len(L)
            dc['len']=max(1,end-dc['l']+1)
        code=sum(1 for l in L if l.strip() and not l.strip().startswith('--'))
        files.append({'path':rel,'lines':len(L),'code':code,'decls':decls,'st':sorted({m for m in IMP.findall('\n'.join(L)) if lib(m) is not None})})
files.sort(key=lambda x:x['path'])
pins={p['name'].strip('«»'):p for p in json.load(open(f'{root}/lake-manifest.json'))['packages']}
cache=json.load(open('viz/sizes.json')) if os.path.exists('viz/sizes.json') else {}
def read(m):
    p=pins[LIBS[lib(m)][0]]
    return urllib.request.urlopen(f"{p['url'].replace('github.com','raw.githubusercontent.com')}/{p['rev']}/{m.replace('.','/')}.lean",timeout=30).read()
def sizes(mods):
    key=lambda m:pins[LIBS[lib(m)][0]]['rev'][:7]+' '+m
    todo=[m for m in mods if key(m) not in cache]
    with ThreadPoolExecutor(12) as ex:
        for m,b in zip(todo,ex.map(read,todo)): cache[key(m)]=[len(b),[x for x in IMP.findall(b.decode()) if x.startswith('TauCeti.')]]
    return {m:cache[key(m)] for m in mods}
mods=sizes(sorted({m for f in files for m in f['st']}))
via=sorted({(m,x) for m,(_,t) in mods.items() if m.startswith('LeanPool.') for x in t})
mods|=sizes(sorted({x for _,x in via}))
json.dump(cache,open('viz/sizes.json','w'))
libs=[{'name':n,'rev':pins[p]['rev'][:7],'mods':{m:b for m,(b,_) in sorted(mods.items()) if lib(m)==i}} for i,(p,n,_) in enumerate(LIBS)]
json.dump({'commit':sys.argv[1],'libs':libs,'via':via,'files':files},open('viz/data.json','w'),separators=(',',':'),ensure_ascii=False)
print(len(files),'files',sum(f['lines'] for f in files),'lines',sum(len(f['decls']) for f in files),'decls')
print([(l['name'],l['rev'],len(l['mods']),sum(l['mods'].values())) for l in libs],'via Lean Pool',len(via))
print(Counter(d['k'] for f in files for d in f['decls']))
