# hexagon:2612.04453, Theorem dim12-nagata ("Length 12, three variables, every field"):
# A = K[M,N,X]/(M², MN, N², X⁴) (dimension 12), u = mx + nx², C = K[m, n, u],
# I_R = (c⊗1 - 1⊗c, c = m, n, u) + (z), z = nx³⊗x² - nx²⊗x³ ⊂ A⊗_K A.
# Adapted from ../venken/venken.py, with the weighted grading deg M = 2, deg N = 1, deg X = 1
# (the generators of I_R are homogeneous only for it).
# Checks that R is an equivalence relation (reflexivity is clear: every generator vanishes on the
# diagonal), computes B^R degree by degree and compares I_R with J_{B^R}.
# Usage: python3 nagata12.py P   (P = 0 for Q, else a prime).
import sys, itertools
from fractions import Fraction
P=int(sys.argv[1])
def nm(c): return c%P if P else c
def one(): return 1 if P else Fraction(1)
def inv(c): return pow(c,P-2,P) if P else 1/c
V='MNX'; W=(2,1,1); NV=3
def mono(s):
    e=[0]*NV
    for ch in s: e[V.index(ch)]+=1
    return tuple(e)
gens=[mono(g) for g in ['MM','MN','NN','XXXX']]
def killed(e): return any(all(e[i]>=g[i] for i in range(NV)) for g in gens)
def wdeg(e): return sum(W[i%NV]*e[i] for i in range(len(e)))
basis=sorted({e for d in range(0,8) for c in itertools.combinations_with_replacement(range(NV),d)
              for e in [tuple(c.count(i) for i in range(NV))] if not killed(e)}, key=lambda e:(wdeg(e),e))
print('dim A =',len(basis), ' Hilbert function', [sum(1 for e in basis if wdeg(e)==d) for d in range(7)])
def red(p,ncop):
    return {m:c for m,c in p.items() if c and not any(killed(m[NV*i:NV*i+NV]) for i in range(ncop))}
def mul(a,b):
    r={}
    for m1,c1 in a.items():
        for m2,c2 in b.items():
            m=tuple(x+y for x,y in zip(m1,m2)); r[m]=nm(r.get(m,0)+c1*c2)
    return {m:c for m,c in r.items() if c}
def add(a,b,s=1):
    r=dict(a)
    for m,c in b.items(): r[m]=nm(r.get(m,0)+s*c)
    return {m:c for m,c in r.items() if c}
def emb(e,i,ncop):
    t=[0]*(NV*ncop); t[NV*i:NV*i+NV]=e; return tuple(t)
def poly(terms,i,ncop): return {emb(mono(s),i,ncop):nm(c*one()) for s,c in terms}
Agens=[[('M',1)],[('N',1)],[('MX',1),('NXX',1)]]
def Rgens(i,j,ncop):
    g=[add(poly(a,i,ncop),poly(a,j,ncop),-1) for a in Agens]
    g.append(add(mul(poly([('NXXX',1)],i,ncop),poly([('XX',1)],j,ncop)),
                 mul(poly([('NXX',1)],i,ncop),poly([('XXX',1)],j,ncop)),-1))
    return g
def monos(ncop,d):  # standard monomials of A^{⊗ncop} of weighted degree d
    for t in itertools.product(basis,repeat=ncop):
        if sum(map(wdeg,t))==d: yield tuple(x for e in t for x in e)
def span(gs,ncop,d):
    out=[]
    for g in gs:
        dg=wdeg(next(iter(g)))
        if dg>d: continue
        for e in monos(ncop,d-dg):
            v=red(mul(g,{e:one()}),ncop)
            if v: out.append(v)
    return out
PIVP=set()
def _fac(n):
    n=abs(int(n)); f=set(); d=2
    while d*d<=n:
        while n%d==0: f.add(d); n//=d
        d+=1
    if n>1: f.add(n)
    return f
def note(c):
    if not P: PIVP.update(_fac(c.numerator)|_fac(c.denominator))
class Elim:
    def __init__(s): s.piv={}
    def reduce(s,v):
        v=dict(v)
        while True:
            ms=[m for m in v if m in s.piv]
            if not ms: return v
            m=ms[0]; c=v[m]; v=add(v,{k:nm(c*x) for k,x in s.piv[m].items()},-1)
    def insert(s,v):
        v=s.reduce(v)
        if not v: return False
        m=max(v); note(v[m]); c=inv(v[m]); s.piv[m]={k:nm(c*x) for k,x in v.items()}; return True
def member(gs,ncop,g):
    d=wdeg(next(iter(g))); E=Elim()
    for v in span(gs,ncop,d): E.insert(v)
    return not E.reduce(red(g,ncop))
print('symmetric:', all(member(Rgens(0,1,2),2,g) for g in Rgens(1,0,2)))
print('transitive:', all(member(Rgens(0,1,3)+Rgens(1,2,3),3,g) for g in Rgens(0,2,3)))
IR=Rgens(0,1,2); Bdiff=[]; maxd=max(map(wdeg,basis))
for d in range(1,maxd+1):
    E=Elim()
    for v in span(IR,2,d): E.insert(v)
    ms=[e for e in basis if wdeg(e)==d]
    vecs=[E.reduce(red(add({emb(e,0,2):one()},{emb(e,1,2):one()},-1),2)) for e in ms]
    piv={}
    for j,v in enumerate(vecs):
        v=dict(v); t={j:one()}
        while True:
            mm=[m for m in v if m in piv]
            if not mm: break
            m=mm[0]; c=v[m]; wv,tw=piv[m]
            v=add(v,{k:nm(c*x) for k,x in wv.items()},-1); t=add(t,{k:nm(c*x) for k,x in tw.items()},-1)
        if v:
            m=max(v); note(v[m]); c=inv(v[m]); piv[m]=({k:nm(c*x) for k,x in v.items()},{k:nm(c*x) for k,x in t.items()})
        else:
            b={ms[i]:c for i,c in t.items()}
            print('  invariant in degree',d,':',' + '.join('%s*%s'%(c,''.join(V[i]*e[i] for i in range(NV))) for e,c in b.items()))
            Bdiff.append(add({emb(e,0,2):c for e,c in b.items()},{emb(e,1,2):c for e,c in b.items()},-1))
print('dim B^R (incl. constants) =',1+len(Bdiff))
bad=[]
for d in range(1,2*maxd+1):
    E1=Elim(); a=sum(E1.insert(v) for v in span(IR,2,d))
    E2=Elim(); b=sum(E2.insert(v) for v in span(Bdiff,2,d))
    if a!=b: bad.append((d,a,b))
print('degrees where I_R != J_{B^R} (d, dim I_R, dim J):',bad)
z=IR[-1]; E2=Elim()
for v in span(Bdiff,2,6): E2.insert(v)
print('z = nx³⊗x² - nx²⊗x³ in J_{B^R}:', not E2.reduce(red(z,2)))
if not P: print('primes dividing a pivot over Q:', sorted(PIVP))
