# Certificates for Grothendieck/AlgebraicGeometry/EffectiveNagata12.lean
# (hexagon:2612.04453, Theorem dim12-nagata), adapted from ../venken/lean_cert.py.
# A = K[M,N,X]/(M², MN, N², X⁴), weighted degrees deg M = 2, deg N = deg X = 1,
# I_R = (δm, δn, δu) + (z), u = mx + nx², z = nx³⊗x² - nx²⊗x³, δc = c⊗1 - 1⊗c.
# Usage: python3 lean_cert.py OUTDIR  (writes OUTDIR/cert.json and OUTDIR/lean-data.txt).
# Everything is over Z; every pivot is checked to be +-1, so the certificates hold over every
# commutative ring.
import itertools, sys, json
from fractions import Fraction
OUT=sys.argv[1]
V='MNX'; WT=(2,1,1); NV=3
def mono(s):
    e=[0]*NV
    for ch in s: e[V.index(ch)]+=1
    return tuple(e)
rels=[mono(g) for g in ['MM','MN','NN','XXXX']]
def killed(e): return any(all(e[i]>=r[i] for i in range(NV)) for r in rels)
def wdeg(e): return sum(WT[i]*e[i] for i in range(NV))
allm=[tuple(c.count(i) for i in range(NV)) for d in range(8)
      for c in itertools.combinations_with_replacement(range(NV),d)]
std=sorted({e for e in allm if not killed(e)})
basis=[]
for d in range(0,6):
    basis+=sorted((e for e in std if wdeg(e)==d), reverse=True)
assert len(basis)==12
idx={e:i for i,e in enumerate(basis)}
deg=[wdeg(e) for e in basis]
NB=12; ZERO=NB
def addm(a,b): return tuple(x+y for x,y in zip(a,b))
mt=[[idx.get(addm(basis[i],basis[j]),ZERO) for j in range(NB)] for i in range(NB)]
for i in range(NB):
    for j in range(NB):
        if mt[i][j]==ZERO: assert killed(addm(basis[i],basis[j]))
I=lambda s: idx[mono(s)]
def diff(terms):
    out=[]
    for s,c in terms: out+= [(I(s),0,c),(0,I(s),-c)]
    return out
gens=[diff([('M',1)]),diff([('N',1)]),diff([('MX',1),('NXX',1)]),
      [(I('NXXX'),I('XX'),1),(I('NXX'),I('XXX'),-1)]]
gdeg=[2,1,3,6]
def norm(l):
    d={}
    for i,j,c in l:
        if i==ZERO or j==ZERO: continue
        d[(i,j)]=d.get((i,j),0)+c
    return {k:v for k,v in d.items() if v}
def mulpair(u,v,g): return norm([(mt[u][s],mt[v][t],c) for s,t,c in g])
def pairs(t): return [(u,v) for u in range(NB) for v in range(NB) if deg[u]+deg[v]==t]
class RREF:
    def __init__(s): s.rows={}
    def insert(s,v):
        v=s.reduce_full(v)
        if not v: return False
        p=max(v); c=v[p]; assert abs(c)==1, c
        r={k:x/c for k,x in v.items()}
        for q in list(s.rows):
            if p in s.rows[q]:
                a=s.rows[q][p]; s.rows[q]={k:s.rows[q].get(k,0)-a*r.get(k,0) for k in set(s.rows[q])|set(r)}
                s.rows[q]={k:x for k,x in s.rows[q].items() if x}
        s.rows[p]=r; return True
    def reduce_full(s,v):
        v={k:Fraction(c) for k,c in v.items()}
        for p,r in s.rows.items():
            if p in v and v[p]:
                c=v[p]
                for k,x in r.items(): v[k]=v.get(k,0)-c*x
                v={k:x for k,x in v.items() if x}
        return v
def inverse(A):
    n=len(A); M=[row[:]+[Fraction(int(i==j)) for j in range(n)] for i,row in enumerate(A)]
    for c in range(n):
        r=next(r for r in range(c,n) if M[r][c]); M[c],M[r]=M[r],M[c]
        assert abs(M[c][c])==1
        pv=M[c][c]; M[c]=[x/pv for x in M[c]]
        for r in range(n):
            if r!=c and M[r][c]:
                a=M[r][c]; M[r]=[x-a*y for x,y in zip(M[r],M[c])]
    return [row[n:] for row in M]
def isint(x): return Fraction(x).denominator==1
psis={}; Fset=[]; Pset=[]
for d in range(1,6):
    E=RREF()
    for gi,g in enumerate(gens):
        if gdeg[gi]>d: continue
        for u,v in pairs(d-gdeg[gi]):
            w=mulpair(u,v,g)
            if w: E.insert(w)
    for r in E.rows.values(): assert all(isint(x) for x in r.values())
    Bd=[e for e in range(NB) if deg[e]==d]
    D={e:E.reduce_full(norm([(e,0,1),(0,e,-1)])) for e in Bd}
    piv={}; P=[]; F=[]
    for e in Bd:
        v=dict(D[e]); t={e:Fraction(1)}
        for k,(rw,rt) in piv.items():
            if k in v and v[k]:
                c=v[k]
                for kk,x in rw.items(): v[kk]=v.get(kk,0)-c*x
                for kk,x in rt.items(): t[kk]=t.get(kk,0)-c*x
                v={a:b for a,b in v.items() if b}
        if v:
            k=max(v); c=v[k]; assert abs(c)==1
            piv[k]=({a:b/c for a,b in v.items()},{a:b/c for a,b in t.items()}); P.append(e)
        else: F.append(e)
    C=list(piv)
    Mx=[[Fraction(D[p].get(k,0)) for k in C] for p in P]
    Linv=inverse(Mx) if P else []
    for pi,p in enumerate(P):
        coef={k:Linv[ci][pi] for ci,k in enumerate(C) if Linv[ci][pi]!=0}
        psi={}
        for key in pairs(d):
            nf=E.reduce_full({key:1})
            val=sum(nf.get(k,0)*c for k,c in coef.items())
            if val: assert isint(val); psi[key]=int(val)
        psis[p]=(d,psi)
    Pset+=P; Fset+=F
    print('deg',d,'P',P,'F',F,'dim (I_R)_d',len(E.rows),file=sys.stderr)
def evp(psi,i,j): return psi.get((i,j),0)
for p,(d,psi) in psis.items():
    for gi,g in enumerate(gens):
        for u in range(NB):
            for v in range(NB):
                w=mulpair(u,v,g); assert sum(c*evp(psi,a,b) for (a,b),c in w.items())==0
    for e in Pset:
        assert evp(psi,e,0)-evp(psi,0,e)==(1 if e==p else 0)
Mpf={(p,f):evp(psis[p][1],f,0)-evp(psis[p][1],0,f) for p in Pset for f in Fset}
vf={f:[(f,1)]+[(p,-Mpf[(p,f)]) for p in Pset if Mpf[(p,f)]] for f in Fset}
Fset=[0]+Fset
print('F',Fset,file=sys.stderr)
for f in Fset[1:]:
    print('v_f',' + '.join('%d*%s'%(c,''.join(V[i]*basis[e][i] for i in range(NV))) for e,c in vf[f]),file=sys.stderr)
# J_{B^R} in degree 6, and the separating form phi
E6=RREF(); jg=[]
for f in Fset[1:]:
    g=[]
    for e,c in vf[f]: g+=[(e,0,c),(0,e,-c)]
    jg.append((f,g))
    for u,v in pairs(6-deg[f]):
        w=mulpair(u,v,g)
        if w: E6.insert(w)
target=norm(gens[3])
nf=E6.reduce_full(target)
print('NF of z',nf,file=sys.stderr)
k0=[k for k,c in nf.items() if abs(c)==1][0]; s0=nf[k0]
phi={}
for key in pairs(6):
    val=E6.reduce_full({key:1}).get(k0,0)*s0
    if val: assert isint(val); phi[key]=int(val)
for f,g in jg:
    for u in range(NB):
        for v in range(NB):
            assert sum(c*phi.get(k,0) for k,c in mulpair(u,v,g).items())==0
assert sum(c*phi.get(k,0) for k,c in target.items())==1
print('sizes psi',[len(psis[p][1]) for p in Pset],'phi',len(phi),file=sys.stderr)
json.dump(dict(basis=basis,mt=mt,deg=deg,P=Pset,F=Fset,
  psis={p:[(a,b,c) for (a,b),c in sorted(psis[p][1].items())] for p in Pset},
  vf={f:vf[f] for f in Fset if f},phi=[(a,b,c) for (a,b),c in sorted(phi.items())],rels=rels),
  open(OUT+'/cert.json','w'))

# Membership certificates, by elimination tracking combinations.
def solve(target, cands, prod):
    piv={}
    for lab in cands:
        v={k:Fraction(c) for k,c in prod(lab).items()}; t={lab:Fraction(1)}
        for k,(rv,rt) in piv.items():
            if v.get(k):
                c=v[k]
                for a,b in rv.items(): v[a]=v.get(a,0)-c*b
                for a,b in rt.items(): t[a]=t.get(a,0)-c*b
                v={a:b for a,b in v.items() if b}
        if v:
            k=max(v); c=v[k]
            rv={a:b/c for a,b in v.items()}; rt={a:b/c for a,b in t.items()}
            for k2 in list(piv):
                rv2,rt2=piv[k2]
                if rv2.get(k):
                    c2=rv2[k]
                    rv2={a:rv2.get(a,0)-c2*rv.get(a,0) for a in set(rv2)|set(rv)}
                    rt2={a:rt2.get(a,0)-c2*rt.get(a,0) for a in set(rt2)|set(rt)}
                    piv[k2]=({a:b for a,b in rv2.items() if b},{a:b for a,b in rt2.items() if b})
            piv[k]=(rv,rt)
    v={k:Fraction(c) for k,c in target.items()}; t={}
    for k,(rv,rt) in piv.items():
        if v.get(k):
            c=v[k]
            for a,b in rv.items(): v[a]=v.get(a,0)-c*b
            for a,b in rt.items(): t[a]=t.get(a,0)+c*b
            v={a:b for a,b in v.items() if b}
    assert not v, v
    t={a:b for a,b in t.items() if b}
    assert all(b.denominator==1 for b in t.values()), t
    return {a:int(b) for a,b in t.items()}
def cert2(target,d):
    cands=[(k,u,v) for k in range(len(gens)) if gdeg[k]<=d for (u,v) in pairs(d-gdeg[k])]
    return solve(target,cands,lambda l: mulpair(l[1],l[2],gens[l[0]]))
out={'inv':{},'sym':[],'trans':[]}
for f in Fset[1:]:
    tg=norm([(e,0,c) for e,c in vf[f]]+[(0,e,-c) for e,c in vf[f]])
    out['inv'][f]=cert2(tg,deg[f])
for k,g in enumerate(gens):
    out['sym'].append(cert2(norm([(j,i,c) for i,j,c in g]),gdeg[k]))
def norm3(l):
    d={}
    for i,j,k,c in l:
        if ZERO in (i,j,k): continue
        d[(i,j,k)]=d.get((i,j,k),0)+c
    return {k:v for k,v in d.items() if v}
g3=[]
for k in range(len(gens)):
    g3.append([(s,t,0,c) for s,t,c in gens[k]]); g3.append([(0,s,t,c) for s,t,c in gens[k]])
g3deg=[gdeg[k//2] for k in range(len(g3))]
def triples(t): return [(a,b,c) for a in range(NB) for b in range(NB) for c in range(NB)
                        if deg[a]+deg[b]+deg[c]==t]
def mul3(a,b,c,g): return norm3([(mt[a][s],mt[b][t],mt[c][u],cc) for s,t,u,cc in g])
for k,g in enumerate(gens):
    d=gdeg[k]
    cands=[(j,)+tr for j in range(len(g3)) if g3deg[j]<=d for tr in triples(d-g3deg[j])]
    out['trans'].append(solve(norm3([(s,0,t,c) for s,t,c in g]),cands,
                              lambda l: mul3(l[1],l[2],l[3],g3[l[0]])))
for nm_ in ['sym','trans']:
    print(nm_,[len(c) for c in out[nm_]],file=sys.stderr)
print('inv',{f:len(c) for f,c in out['inv'].items()},file=sys.stderr)

# Lean data blocks
L=[]
def lpairs(l): return '[' + ', '.join('((%d, %d), %d)'%(a,b,c) for a,b,c in l) + ']'
def E(e): return '⟨%s⟩'%', '.join(map(str,e))
L.append('def bas : List Exp :=\n  [' + ', '.join(E(tuple(e)) for e in basis) + ']')
L.append('def mulTable : List (List ℕ) :=\n  [' + ',\n   '.join('['+', '.join(map(str,r))+']' for r in mt) + ']')
L.append('-- degrees\n'+str(deg))
L.append('def psiData : List (ℕ × List ((ℕ × ℕ) × ℤ)) :=\n  [' + ',\n   '.join(
    '(%d, %s)'%(p,lpairs([(a,b,c) for (a,b),c in sorted(psis[p][1].items())])) for p in Pset) + ']')
L.append('def phi : List ((ℕ × ℕ) × ℤ) :=\n  ' + lpairs([(a,b,c) for (a,b),c in sorted(phi.items())]))
vfl={0:[(0,1)]}; vfl.update(vf)
L.append('def vfData : List (ℕ × List (ℕ × ℤ)) :=\n  [' + ',\n   '.join(
    '(%d, [%s])'%(f,', '.join('(%d, %d)'%(e,c) for e,c in l)) for f,l in vfl.items()) + ']')
def lc(d): return '[' + ', '.join('((' + ', '.join(map(str,k)) + '), %d)'%v for k,v in sorted(d.items())) + ']'
L.append('def invCerts : List (ℕ × List ((ℕ × ℕ × ℕ) × ℤ)) :=\n  [(0, []),\n   ' + ',\n   '.join(
    '(%d, %s)'%(f,lc(c)) for f,c in out['inv'].items()) + ']')
L.append('def symCerts : List (List ((ℕ × ℕ × ℕ) × ℤ)) :=\n  [' + ',\n   '.join(lc(c) for c in out['sym']) + ']')
L.append('def transCerts : List (List ((ℕ × ℕ × ℕ × ℕ) × ℤ)) :=\n  [' + ',\n   '.join(lc(c) for c in out['trans']) + ']')
open(OUT+'/lean-data.txt','w').write('\n\n'.join(L)+'\n')
