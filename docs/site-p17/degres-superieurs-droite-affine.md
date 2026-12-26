# Dossier 7, p. 17 : les degrés ≥ 2 sur $\mathbb A^1$ — réduction et obstacle

*Note de l'édition (Opus 5.5, 26 décembre 2026). Personne ne l'a vérifiée. Plusieurs passes adverses, faites par d'autres instances du même modèle, sont consignées dans la note (§§ 20, 26, 28, 30, 32, 35, 36, 39, 41). Elle **ne calcule pas** $H^q$ pour $q\ge2$. Elle établit deux choses. D'abord, une réduction à la cohomologie de la catégorie $C$. Ensuite, une suite spectrale où la moitié des termes s'annule. Elle montre enfin pourquoi la méthode de* `calcul-droite-affine.md` *(§§ 3–5) ne passe pas au degré 2.*

Le cadre, les notations et les hypothèses (H1) à (H3) sont ceux de `calcul-droite-affine.md`, § 0 : $X_0=\mathbb A^1_k$, le site $C$ de la p. 17, et le faisceau $\mathcal O_K : T\mapsto B_T\otimes K$.

## 1. Le site a des produits fibrés et il est cofiltrant

**Produits fibrés.** Soient $T_1\to S\leftarrow T_2$ dans $C$. On pose :

- $B$, la somme amalgamée $B_1\otimes_{B_S}B_2$ dans les algèbres faiblement complètes de type fini, c'est-à-dire le complété faible de $B_1\otimes_W B_2$ modulo $s\otimes1-1\otimes s$ ;
- $U_0=U_1\cap U_2$, qui est non vide puisque $\mathbb A^1$ est irréductible.

**Pourquoi c'est un objet de $C$.**

- *Surjectivité.* L'application $B\to A_1\otimes_{A_S}A_2$ est surjective, et ce dernier anneau est l'anneau de $U_1\cap U_2$.
- *Noyau.* Modulo $p$, le noyau est engendré par les images des noyaux $J_1$ et $J_2$. Ces deux idéaux sont nilpotents, et la somme de deux idéaux nilpotents l'est aussi.

**Pourquoi c'est un produit fibré.** C'est la propriété universelle, sous (H1).

**Égalisateurs.** Soient deux flèches $f,g : T_1\rightrightarrows T_2$ ; elles ont nécessairement la même inclusion d'ouverts. Le quotient de $B_1$ par les $f^*x-g^*x$ est encore un objet, puisque ces éléments sont dans $J_1$.

**Conséquences.**

- $C$ est cofiltrant. Deux objets $T,T'$ reçoivent des flèches de $T\times_PT'$, une fois choisies $T\to P$ et $T'\to P$.
- Il en est de même des tranches $C/h_P^{n+1}$ : on quotiente $T\times_PT'$ par $b_i\otimes1=1\otimes b'_i$.

Ce qui manque, c'est le produit absolu. $P\times P$ n'existe pas, car le noyau de $k[t_1,t_2]\to k[t]$ n'est pas nilpotent.

## 2. Réduction à la cohomologie de la catégorie

Le § 1 de `calcul-droite-affine.md` traite les recouvrements d'un objet $T$ par les $T|_{V_i}$. Leur complexe de Čech pour $\mathcal O_K$ est celui d'un recouvrement de Laurent fini de $\operatorname{Sp}B_K$. Le théorème d'acyclicité de Tate pour les algèbres dague (Große-Klönne, *J. reine angew. Math.* 519, 2000, cité, non lu) le rend exact **en tout degré**, et pas seulement en degré 1. Les intersections $T|_{V_i}\times_TT|_{V_j}=T|_{V_i\cap V_j}$ sont de même nature.

**Lemme de Cartan.** Il donne $H^q(T,\mathcal O_K)=0$ pour $q>0$ et pour tout objet $T$ (SGA 4, exposé V, § 4 ; numéro non vérifié).

**Comparaison avec les préfaisceaux.** Soit $i$ l'inclusion des faisceaux dans les préfaisceaux. La suite spectrale
$$\operatorname{Ext}^p_{\mathrm{PSh}}(\mathbb Z,R^qi\,\mathcal O_K)\Rightarrow\operatorname{Ext}^{p+q}_{\mathrm{Sh}}(\mathbb Z,\mathcal O_K)$$
a $R^qi\,\mathcal O_K=(T\mapsto H^q(T,\mathcal O_K))=0$ pour $q>0$. Donc
$$H^q(C,\mathcal O_K)=R^q\lim_{C^{\mathrm{op}}}\mathcal O_K,$$
la cohomologie de la catégorie $C$ à coefficients dans $\mathcal O_K$. La topologie n'intervient plus.

## 3. La suite spectrale de $h_P\to e$

**Le cas des préfaisceaux.** Tout objet a un relèvement de $t$, donc $h_P\to e$ est un épimorphisme de préfaisceaux. Son nerf de Čech résout $\mathbb Z$, et l'on obtient
$$E_1^{n,b}=R^b\lim_{(C/h_P^{n+1})^{\mathrm{op}}}\mathcal O_K\ \Longrightarrow\ H^{n+b}(C,\mathcal O_K).$$

**La colonne $n=0$.** Elle est nulle pour $b>0$, car $C/h_P=C/P$ a un objet final, $(P,\mathrm{id})$. Ainsi :

- $H^1=E_2^{1,0}$, ce que le § 1 de `calcul-droite-affine.md` utilisait ;
- $H^2=0$ si et seulement si
  - (i) $E_2^{2,0}=0$ : tout 2-cocycle naturel $\varphi(b_0,b_1,b_2)$ est un cobord $\delta\theta$, avec $\theta(b_0,b_1)$ naturel ;
  - (ii) $d_2 : E_2^{1,1}\to E_2^{3,0}$ est injective, où $E_2^{1,1}=\ker\bigl(R^1\lim_{C/h_P^2}\to R^1\lim_{C/h_P^3}\bigr)$.

Aucune de ces deux conditions n'est démontrée ici.

## 4. Pourquoi la méthode du degré 1 ne passe pas

**Le début de la méthode passe.** Soit $\varphi$ un 2-cocycle naturel. Restreint aux objets infinitésimaux $E_m$ (triplets $t$, $t+\varepsilon$, $t+\varepsilon+\eta$), il donne un 2-cocycle du complexe de Čech–Alexander formel $K\langle t\rangle^\dagger[[\varepsilon_1,\dots,\varepsilon_n]]$. En caractéristique 0, ce complexe calcule la cohomologie de De Rham de $K\langle t\rangle^\dagger$, nulle en degré $\ge1$. (Démontré directement au § 21, sans hypothèse de type fini.) C'est la comparaison du site infinitésimal avec De Rham (Grothendieck, « Crystals… », *Dix exposés*, § 4, numéro non vérifié). Formellement, $\varphi=\delta\Theta$, avec $\Theta(t,\varepsilon)$ une série formelle. Deux étapes manquent ensuite.

**(a) Analyticité.** Il faudrait que $\Theta$ converge sur le tube de la diagonale, c'est-à-dire en $\varepsilon$ sur le disque unité ouvert, uniformément surconvergente en $t$. Sinon $\Theta(b_0,b_1)$ n'a pas de sens sur un objet quelconque.

En degré 1, le problème ne se posait pas : la primitive $F$ ne dépendait que de $t$. Ici, il faudrait savoir que $\Gamma(h_P^{n+1},\mathcal O_K)$ s'identifie aux fonctions sur le tube $\{|x_i-x_j|<1\}$ de la diagonale de $\mathbb D^{n+1}$.

Or le développement en $D_m$ ne contrôle pas les valeurs hors de la diagonale. Sur $B=\mathcal O_L\langle t\rangle^\dagger$ avec $b_1=t+\pi c$, l'élément $u=\pi c$ est inversible dans $B_K$, et $\bigcap_mu^mB_K=B_K$. Le seul lien entre la diagonale et un point $u=c$ passe donc par des courbes finies sur le disque, du type $y^M=pH(t,y)$. Tout objet est fini sur $\operatorname{Sp}R_K$ par le § 5 de `calcul-droite-affine.md`, si bien qu'aucune famille de dimension positive ne vit au-dessus d'un point de $t$. Rien ici ne montre que ces courbes suffisent à forcer l'analyticité.

**(b) Annulation près de la diagonale.**

- *Ce qui passe.* Le § 3 passe : un 2-cocycle $\psi$ nul sur les $E_m$ vérifie $\psi_T\in\bigcap_m(u,v)^mB_K$, où $u=b_1-b_0$ et $v=b_2-b_0$.
- *Ce qui casse.* L'astuce des points intermédiaires du § 4 demande de subdiviser le simplexe $(b_0,b_1,b_2)$. Chaque petit simplexe devrait avoir toutes ses arêtes dans $g_1\cdot(u,v)$, ou toutes dans $g_2\cdot(u,v)$, où $\lambda_1=c_1g_1$ et $\lambda_2=c_2g_2$ vérifient $\lambda_1+\lambda_2=1$.
  - Sur une arête, une seule coupure suffit : c'est le degré 1.
  - Sur un triangle, les points $b_0+w_1u+w_2v$ avec $w_i\in\{0,\lambda_1,1\}$ donnent deux triangles monochromes, $(0,0),(\lambda_1,0),(0,\lambda_1)$ et $(\lambda_1,0),(1,0),(\lambda_1,\lambda_2)$. Il reste un parallélogramme $(\lambda_1,0),(\lambda_1,\lambda_2),(0,1),(0,\lambda_1)$ dont deux côtés sont de type $g_1$ et deux de type $g_2$. Toute diagonale y est mixte : c'est le produit de deux arêtes de couleurs différentes.
- *Pourquoi Krull ne suffit plus.* Pour un triangle mixte, l'idéal des différences est de la forme $(\lambda_2a,\lambda_1b)$, qui n'est contenu dans aucun idéal propre de $R_K$. Le théorème d'intersection de Krull, qui servait au degré 1, ne donne plus rien.

Il faudrait donc une idée de plus. Ce peut être (a) avec un argument d'homotopie analytique, ou un autre recouvrement que $h_P\to e$.

## 5. Bilan

| | état |
|---|---|
| $C$ a des produits fibrés et des égalisateurs, et il est cofiltrant | établi ici (§ 1) |
| $H^q(C,\mathcal O_K)=R^q\lim_{C^{\mathrm{op}}}\mathcal O_K$ | établi, modulo l'acyclicité de Tate dague en tout degré, citée et non lue (§ 2) |
| $E_1^{0,b}=0$ pour $b>0$ ; $H^2=0\iff$ (i) et (ii) | établi (§ 3) |
| (i) $E_2^{2,0}=0$ | **ouvert** : le 2-cocycle est un cobord formellement, pas encore sur les objets (§ 4) |
| (ii) injectivité de $d_2$ sur $E_2^{1,1}$ | **ouvert**, non abordé |
| $H^q$ pour $q\ge3$ | **ouvert** |

On s'attend à $H^q=0$ pour $q\ge2$. Ce sont les valeurs de Monsky–Washnitzer, et du côté de Zhang le site est rigide. Mais ce n'est pas démontré, et le test a) de la p. 18 reste en suspens au-delà du degré 1.

## 6. L'analyticité sur le tube de la diagonale : ce qui est acquis, ce qui ne l'est pas

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **L'analyticité n'est pas démontrée.** Ce paragraphe établit trois choses : une section naturelle est une fonction ponctuelle sur le tube ; cette fonction est analytique en $t$ à $u$ fixé, et analytique le long de toute courbe-objet ; la question restante est une question d'uniformité.*

**L'énoncé visé (A).** Soit $\psi\in\Gamma(h_P^2,\mathcal O_K)$. On cherche une fonction $\Phi(t,u)=\sum_k a_k(t)u^k$, avec $a_k\in K\langle t\rangle^\dagger$, qui converge sur $\{|t|\le1\}\times\{|u|<1\}$, uniformément surconvergente en $t$ sur chaque disque $|u|\le r<1$, et telle que $\psi_T=\Phi(b_0,b_1-b_0)$ pour tout objet $T$. Les $a_k$ sont alors nécessairement ceux du développement de $\psi$ sur les $D_m$ (§ 2 de `calcul-droite-affine.md`).

### 6.1 Objets dont la fibre générique est un point

**Construction.** Soient $T=(U_0,B)$ un objet, $x$ un point de $\operatorname{Sp}B_K$ de corps $L$, et $J=\ker(B\to L)$. Posons $T_x=(U_0,B/pJ)$.

- $(B/pJ)/p=B/p$ : c'est donc un objet.
- $(B/pJ)_K=B_K/J_K=L$ : sa fibre générique est le point $x$.
- La projection donne un morphisme $T_x\to T$.

**Lemme 1.** On note $a=x(b_0)$ et $c=x(b_1-b_0)$. Alors $x(\psi_T)$ ne dépend que de $(a,c)\in\bar K^2$.

*Preuve.* Soient $(T,x)$ et $(T',x')$ deux objets pointés donnant le même couple $(a,c)$. Le produit fibré $S=T_x\times_{h_P^2}T'_{x'}$ (§ 1) existe. Son anneau est le quotient de $B/pJ\,\hat\otimes\,B'/pJ'$ par $b_i\otimes1-1\otimes b'_i$. La multiplication $L_x\otimes_KL_{x'}\to\bar K$ tue ces relations, donc $S_K\neq0$. Par naturalité, $\psi_S$ est l'image de $\psi_{T_x}$ et aussi celle de $\psi_{T'_{x'}}$. En appliquant la multiplication, on obtient $x(\psi_T)=x'(\psi_{T'})$. $\square$

**Lemme 2 (tout point du tube est atteint).** Soient $a\in\mathcal O_{\bar K}$ et $c\in\mathfrak m_{\bar K}$.

- L'ordre $W[a,c]$ contient $p^r\mathcal O_{K(a,c)}$ pour un certain $r$. Pour $M$ assez grand, $c^M/p\in W[a,c]$ ; on écrit $c^M/p=H(a,c)$ avec $H\in W[t,y]$.
- Soit $B=W\langle t,y\rangle^\dagger/(y^M-pH(t,y))$, avec $b_0=t$ et $b_1=t+y$. On a $B/p=k[t,y]/(y^M)$, donc c'est un objet.
- Ce $B$ a le point $(t,y)=(a,c)$. $\square$

**Conséquence.** On obtient une fonction ponctuelle $\psi^{\mathrm{pt}}$ sur le tube $Q=\{(a,c): |a|\le1,\ |c|<1\}$ à points algébriques. Elle est compatible à Galois, et $x(\psi_T)=\psi^{\mathrm{pt}}(x(b_0),x(b_1-b_0))$ pour tout $T$ et tout $x$. Sur un objet réduit, $\psi_T$ est donc l'image réciproque de $\psi^{\mathrm{pt}}$.

**Ce que la conséquence ne couvre pas.** Les objets non réduits, comme les $D_m$, ne sont pas déterminés par leurs points. Leur contrôle est celui du § 3 de `calcul-droite-affine.md`, qui ne voit que le voisinage formel de la diagonale.

### 6.2 Analyticité séparée

**En $t$, à $u$ fixé.** Pour $c\in\mathfrak m_L$, l'anneau $W[c]$ est local de corps résiduel $k$. L'algèbre $W[c]\langle t\rangle^\dagger$, avec $b_1=t+c$, est donc un objet. Par conséquent $t\mapsto\psi^{\mathrm{pt}}(t,c)$ appartient à $K(c)\langle t\rangle^\dagger$.

**Le long des courbes-objets.** C'est le cas de $y^M=p\gamma(t-a)$, avec $a\in W$ et $\gamma\in W^\times$, de fibre générique le disque $|y|\le|p|^{1/M}$ et $t=a+y^M/(p\gamma)$. La fonction
$$G_{a,\gamma}(y)=\psi^{\mathrm{pt}}\bigl(a+y^M/(p\gamma),\,y\bigr)$$
est dague sur ce disque. Le § 3 de `calcul-droite-affine.md`, appliqué au quotient par $y^m$, fixe son développement de Taylor en $y=0$ :
$$G_{a,\gamma}(y)=\sum_n c_n(a,\gamma)\,y^n,\qquad c_n(a,\gamma)=\sum_{k+Mj=n}\frac{a_k^{(j)}(a)}{j!}\,(p\gamma)^{-j}.$$
La série converge pour $|y|\le|p|^{1/M}$. Le point $(a',c)$ est sur une telle courbe quand $a=a'-c^M/(p\gamma)$ est dans $W$ (ou dans un ordre de corps résiduel $k$) ; ce n'est pas le cas de tout point (corrigé au § 20, point 4). On a alors
$$\psi^{\mathrm{pt}}(a',c)=\sum_n c_n(a,\gamma)\,c^n.$$

### 6.3 Où l'argument s'arrête

**Ce qu'il faudrait.** Si la série double $\sum_{k,j}\frac{a_k^{(j)}(a)}{j!}(p\gamma)^{-j}c^{k+Mj}$ convergeait absolument, on pourrait la réordonner. On obtiendrait $\psi^{\mathrm{pt}}(a',c)=\sum_k a_k(a')c^k$, c'est-à-dire (A) aux points, ce qui suffit sur les objets réduits.

**Ce qu'on a.** La convergence de la série regroupée par $n$ seulement. Chaque $c_n(a,\gamma)$ est un polynôme en $\gamma^{-1}$ de degré $\lfloor n/M\rfloor$. Pour séparer ses termes, il faudrait une borne $|c_n(a,\gamma)|\le C\rho^{-n}$ **uniforme** en $\gamma$ (alors, si $k$ est infini, la norme de Gauss donne la borne terme à terme). Or la constante $C$ provient de la surconvergence sur une courbe particulière, et elle dépend de $\gamma$.

**L'obstacle structurel.** Ces objets ne permettent pas de faire varier $\gamma$ dans une famille analytique. Toute fibre générique d'objet est finie sur le disque en $t$, puisque $B/p$ est fini sur $A_0$ et que l'on applique le théorème de finitude de Monsky–Washnitzer. Il n'existe donc pas d'objet de dimension $2$ qui recouvrirait un ouvert du tube. L'analyticité conjointe doit se déduire d'informations le long de courbes, ce qui demande un argument du type de Hartogs. Nous n'en avons pas ici, et nous ne savons pas si (A) est vraie.

Il y a peut-être un contre-exemple : une section naturelle qui ne soit pas donnée par sa série à la diagonale. Nous n'en avons pas construit. Si (A) est fausse, $\Gamma(h_P^2,\mathcal O_K)$ est plus gros que les fonctions sur le tube, et la ligne $b=0$ de la suite spectrale du § 3 n'est plus le complexe de Čech–Alexander.

| | état |
|---|---|
| $\psi$ est une fonction ponctuelle $\psi^{\mathrm{pt}}$ sur le tube (lemmes 1, 2) | établi ici |
| $\psi^{\mathrm{pt}}(\cdot,c)\in K(c)\langle t\rangle^\dagger$ | établi |
| analyticité le long des courbes $y^M=p\gamma(t-a)$, $a$ et $\gamma$ dans des ordres de corps résiduel $k$, avec le développement de Taylor imposé à la diagonale | établi (« toute courbe-objet » était trop fort : § 20, point 4) |
| analyticité conjointe sur le tube, condition (A) | **ouvert** : il manque une borne uniforme en $\gamma$ |
| objets non réduits hors de la diagonale | **ouvert** |

## 7. Recherche d'un contre-exemple à l'analyticité

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Aucun contre-exemple n'a été trouvé.** On montre d'abord qu'il ne peut pas être du type le plus simple : une section invisible au voisinage de la diagonale (théorème U). On en déduit l'analyticité quand les coefficients ne dépendent pas de $t$. On décrit enfin la seule forme qui reste possible.*

### 7.1 Théorème U : une section naturelle est déterminée par son développement à la diagonale

**Énoncé.** Soit $\chi\in\Gamma(h_P^2,\mathcal O_K)$, nulle sur tous les $D_m$. Alors $\chi=0$. Autrement dit, l'application $\Gamma(h_P^2,\mathcal O_K)\to K\langle t\rangle^\dagger[[\varepsilon]]$ qui envoie $\psi$ sur son développement $\Phi$ est injective.

Le premier candidat naturel, une section nulle près de la diagonale mais non nulle loin d'elle, n'existe donc pas. Ce théorème n'utilise pas la condition de cocycle, contrairement au § 4 de `calcul-droite-affine.md`.

*Preuve.* On procède en quatre étapes.

1. **Courbes épaissies.** Soient $a\in W$, $M\ge1$, $n\ge1$, et
   $$\Gamma=W\langle t,y\rangle^\dagger/(y^M-p(t-a))\,[v]/(v^n),\qquad b_0=t,\quad b_1=t+y+v.$$
   - *C'est un objet :* modulo $p$, on obtient $k[t,y,v]/(y^M,v^n)$.
   - *L'élément $y+v$ :* $\Gamma_K=A[v]/(v^n)$, où $A$ est l'algèbre dague du disque $|y|\le|p|^{1/M}$. L'anneau $A$ est intègre et $y$ n'y est pas inversible. Le seul premier associé de $\Gamma_K$ est $(v)$. Donc $1+(y+v)\beta$ n'est jamais diviseur de zéro, puisque modulo $v$ il vaudrait $1+y\beta_0\neq0$.
   - *Conclusion :* le théorème d'intersection de Krull donne $\bigcap_m(y+v)^m\Gamma_K=0$. Le § 3 de `calcul-droite-affine.md` (quotients par $u^m$, $u=y+v$) donne $\chi_\Gamma\in\bigcap_m u^m\Gamma_K$. Donc $\chi_\Gamma=0$.

2. **Lignes épaissies.** Soient $c\in\mathfrak m_{\bar K}$ et $\mu$ son polynôme minimal. On a $\mu\equiv y^d\bmod p$, donc $W[c]$ est local, de corps résiduel $k$, et $c^d\in pW[c]$. Ainsi $R_{c,N}=W[c]\langle t\rangle^\dagger[v]/(v^N)$, avec $b_0=t$ et $b_1=t+c+v$, est un objet. On écrit $\chi_{R_{c,N}}=\sum_{i<N}\chi_i(t)v^i$, avec $\chi_i\in K(c)\langle t\rangle^\dagger$.

3. **Les $\chi_i$ sont nuls.** On fixe $M$ tel que $|c|^M\le|p|$. Pour $a\in W$, on pose $t_a=a+c^M/p$ : le point $(t_a,y=c)$ est sur la courbe $\Gamma$ de paramètre $a$.
   - On forme le produit fibré $S=R_{c,N}\times_{h_P^2}\Gamma$. Son anneau rationnel est $A\otimes_KK(c)\,[v]/(v^N,(c+v-y)^n)$.
   - Le développement de Taylor en $y=c$ ($y\mapsto c+w$), suivi du quotient par $w$, donne un morphisme de $K$-algèbres $S_K\to\bar K[v]/(v^{\min(N,n)})$. Il envoie $t$ sur $t_a$ et $v$ sur $v$.
   - Par naturalité, $\sum_i\chi_i(t_a)v^i$ est l'image de $\chi_\Gamma=0$.
   - Donc chaque $\chi_i$ s'annule aux points $t_a$, $a\in W$. Ces points sont en nombre infini dans le disque fermé, et un élément non nul de $K(c)\langle t\rangle$ n'y a qu'un nombre fini de zéros (préparation de Weierstrass). Donc $\chi_i=0$.

4. **Un objet quelconque.** Soient $T$ un objet, $x$ un point de $\operatorname{Sp}B_K$ et $\Lambda_n=B_K/\mathfrak m_x^n$. On pose $J_n=\ker(B\to\Lambda_n)$, et l'objet $T_{x,n}=(U_0,B/pJ_n)$ a pour fibre générique $\Lambda_n$ (§ 6.1).
   - On pose $c=x(b_1-b_0)$ et l'on note $\hat c\in\Lambda_n$ son relèvement hensélien.
   - L'application $f\otimes g\mapsto$ ($t\mapsto b_0$, $c\mapsto\hat c$, $v\mapsto b_1-b_0-\hat c$) définit $\bigl(T_{x,n}\times_{h_P^2}R_{c,N}\bigr)_K\to\Lambda_n$, pour $N$ grand. Elle est bien définie : $b_0$ est de norme spectrale $\le1$, et $b_1-b_0-\hat c$ est nilpotent.
   - Par naturalité, l'image de $\chi_T$ dans $\Lambda_n$ est celle de $\chi_{R_{c,N}}=0$.
   - Ceci vaut pour tous $x$ et $n$, et $B_K$ est noethérien. Donc $\chi_T=0$. $\square$

### 7.2 Conséquence : l'analyticité quand les coefficients ne dépendent pas de $t$

**Énoncé.** Si $\psi$ est naturelle et si son développement $\Phi=\sum a_ku^k$ a des coefficients $a_k\in K$ constants, alors (A) est vraie.

*Preuve.*

- *Convergence.* Sur la courbe $y^M=p(t-a)$, la fonction $\psi$ est dague sur le disque $|y|\le|p|^{1/M}$. Son développement de Taylor en $0$ est $\sum a_ny^n$, car les dérivées en $t$ des constantes sont nulles. Donc $\sum|a_n||p|^{n/M}<\infty$ pour tout $M$ : la série $\sum a_ku^k$ converge sur le disque unité ouvert.
- *Bonne définition.* Pour tout objet, on a $u^N=ph$, et $\sum a_ku^k$ se récrit $\sum_{r<N}u^r\sum_ma_{r+Nm}p^mh^m$. C'est une section naturelle bien définie dans $B_K$.
- *Égalité.* Elle a le même développement que $\psi$, donc lui est égale par le théorème U. $\square$

### 7.3 Où pourrait se trouver un contre-exemple

D'après le théorème U, un contre-exemple à (A) est nécessairement une section naturelle $\psi$ dont le développement formel $\Phi(t,u)=\sum a_k(t)u^k$ **ne converge pas** sur le tube, alors que $\psi$ existe.

**La condition à satisfaire.** Le long de chaque courbe $y^M=p\gamma(t-a)$, la série regroupée
$$\sum_n\Bigl(\sum_{k+Mj=n}\tfrac{a_k^{(j)}(a)}{j!}(p\gamma)^{-j}\Bigr)y^n$$
doit converger, alors que les termes $a_k(a)c^k$ ne tendent pas vers $0$. Il faut donc des compensations entre $a_n$ et les dérivées des $a_{n-Mj}$ divisées par $p^j$. Ces compensations doivent valoir pour tout $M$ et tout $\gamma$, et plus généralement pour toutes les courbes $y^M=pH(t,y)$, $H\in W[t,y]$.

**Si $k$ est infini.** Le coefficient $c_n$ est un polynôme en $\gamma^{-1}$ de degré $\lfloor n/M\rfloor$, et $\gamma$ parcourt $W^\times$, qui est complet. Un argument de Baire sur $\gamma$, suivi de la norme de Gauss sur une boule, borne les termes séparément. Mais la boule fournie par Baire a un rayon $|p|^s$ non contrôlé, et l'on n'obtient que la convergence pour $|u|<|p|^{(1+s)/M}$, avec $s$ dépendant de $M$. Les compensations semblent donc difficiles quand $k$ est infini, sans que ce soit démontré.

**Si $k$ est fini**, par exemple $\mathbb F_p$, l'argument de Gauss tombe. Il existe en effet des polynômes en $\gamma^{-1}$ de grande norme de Gauss qui restent petits sur tout $W^\times$, par exemple $\bigl((\gamma^{-(p-1)}-1)/p\bigr)^m$. C'est la seule voie de contre-exemple que cette recherche laisse ouverte. Il faudrait des $a_k(t)$ dont les compensations, le long de toutes les courbes $y^M=pH(t,y)$, soient de ce type arithmétique. Nous n'en avons pas construit, et nous ne savons pas si c'est possible.

| | état |
|---|---|
| théorème U : $\Gamma(h_P^2,\mathcal O_K)\hookrightarrow K\langle t\rangle^\dagger[[\varepsilon]]$ | établi ici |
| pas de contre-exemple invisible à la diagonale | établi (conséquence de U) |
| (A) quand les $a_k$ sont constants | établi |
| (A) en général | **ouvert** |
| contre-exemple | **non trouvé** ; seule piste restante : $k$ fini, compensations arithmétiques en $\gamma$ |
| U pour $h_P^{n+1}$, $n\ge2$ (cocycles de degré 2) | fait au § 8 |

## 8. Le théorème U pour $h_P^{n+1}$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.*

**Énoncé.** Pour $n\ge1$, soit $E^{(n)}_m=W\langle t\rangle^\dagger[\varepsilon_1,\dots,\varepsilon_n]/(\varepsilon)^m$, muni du $(n+1)$-uplet $(t,t+\varepsilon_1,\dots,t+\varepsilon_n)$. Si $\chi\in\Gamma(h_P^{n+1},\mathcal O_K)$ est nulle sur tous les $E^{(n)}_m$, alors $\chi=0$. Le cas $n=1$ est le § 7.1 ; le cas $n=2$ est celui de $h_P^3$.

*Preuve.* La preuve suit celle du § 7.1. Seules les courbes changent : il faut qu'une même courbe relie la petite diagonale à un point $(t_a,c_1,\dots,c_n)$ quelconque, avec des coefficients dans un anneau local de corps résiduel $k$.

**0. Le choix de la courbe.** Soient $c_1,\dots,c_n\in\mathfrak m_{\bar K}$.

- On choisit $M$ tel que $|p|^{1/M}>\max_i|c_i|$, et $y_0$ racine de $y^M=p$. On pose $\lambda_i=c_i/y_0$.
- Alors $|\lambda_i|<1$. Les $\lambda_i$ sont donc topologiquement nilpotents, et $O'=W[\lambda_1,\dots,\lambda_n]$ est une $W$-algèbre finie, locale, de corps résiduel $k$, dans laquelle les $\lambda_i$ sont nilpotents modulo $p$.
- On note $F=O'\otimes K=K(\lambda_1,\dots,\lambda_n)$.

On n'a pas pris $u_1=y$ et $u_2=(c_2/c_1)y$, qui serait plus simple : le rapport $c_2/c_1$ peut être une unité dont le résidu n'est pas dans $k$, et l'anneau ne s'envoie plus sur $k[t]$. Diviser par $y_0$ rend tous les coefficients topologiquement nilpotents.

**1. Courbes épaissies.** Pour $a\in W$ et $N'\ge1$, on pose
$$\Gamma=O'\langle t,y\rangle^\dagger/(y^M-p(t-a))\,[v_1,\dots,v_n]/(v)^{N'},\qquad b_0=t,\quad b_i=t+\lambda_iy+v_i.$$

- *C'est un objet :* modulo $p$, le noyau vers $k[t]$ est engendré par les $\lambda_i$, par $y$ et par les $v_i$, tous nilpotents.
- *Sa fibre générique :* $\Gamma_K=A_F[v]/(v)^{N'}$, où $A_F$ est l'algèbre dague du disque $|y|\le|p|^{1/M}$ sur $F$. Elle est intègre, et $y$ n'y est pas inversible.
- *Annulation de $\chi$ :* le quotient par $(u_1,\dots,u_n)^m$, avec $u_i=b_i-b_0$, reçoit $E^{(n)}_m$ par $\varepsilon_i\mapsto u_i$. Donc $\chi_\Gamma\in\bigcap_mI^m$, avec $I=(\lambda_iy+v_i)_i$.
- *Pourquoi cette intersection est nulle :* le seul premier associé de $\Gamma_K$ est $(v)$. Un élément $1+i$, $i\in I$, vaut modulo $(v)$ l'élément $1+y\beta$ de $A_F$, qui n'est pas nul. Il n'est donc pas diviseur de zéro, et le théorème d'intersection de Krull donne $\bigcap_mI^m=0$. Donc $\chi_\Gamma=0$.

**2. Lignes épaissies.** On pose $R=W[c_1,\dots,c_n]\langle t\rangle^\dagger[v]/(v)^N$, avec $b_0=t$ et $b_i=t+c_i+v_i$. L'anneau $W[c]$ est local, de corps résiduel $k$, et les $c_i$ y sont nilpotents modulo $p$ : $R$ est un objet. On écrit $\chi_R=\sum_{|\alpha|<N}\chi_\alpha(t)v^\alpha$, avec $\chi_\alpha\in K(c)\langle t\rangle^\dagger$.

**3. Les $\chi_\alpha$ sont nuls.** Le point $y=y_0$ de $\Gamma$ vérifie $t=a+y_0^M/p=a+1=:t_a$ et $\lambda_iy_0=c_i$.

- On forme le produit fibré $S=R\times_{h_P^{n+1}}\Gamma$ : on identifie les $b_i$.
- On envoie $A_F$ dans $\bar K[[w]]$ par $y\mapsto y_0+w$, avec des plongements compatibles de $K(c)$ et de $F$ dans $\bar K$. Les relations $c_i+v^R_i=\lambda_iy+v^\Gamma_i$ deviennent $v^\Gamma_i=v^R_i-\lambda_iw$.
- Le quotient par $w$ donne $S_K\to\bar K[v]/(v)^{\min(N,N')}$, avec $t\mapsto t_a$ et $v^R\mapsto v$.
- Par naturalité, $\sum\chi_\alpha(t_a)v^\alpha=0$.
- Donc chaque $\chi_\alpha$ s'annule aux points $t_a=a+1$, $a\in W$. Ils sont en nombre infini dans le disque fermé, donc $\chi_\alpha=0$ (préparation de Weierstrass).

**4. Un objet quelconque.** On reprend le § 7.1, étape 4.

- Soient $x$ un point de $\operatorname{Sp}B_K$ et $\Lambda=B_K/\mathfrak m_x^m$. L'objet $T_{x,m}=(U_0,B/pJ_m)$ a pour fibre générique $\Lambda$.
- On pose $c_i=x(b_i-b_0)$. Par Hensel, $K(c)=K(\theta)$ se relève dans $\Lambda$, ce qui donne des relèvements $\hat c_i$.
- L'application $t\mapsto b_0$, $c_i\mapsto\hat c_i$, $v_i\mapsto b_i-b_0-\hat c_i$ (éléments nilpotents) définit $(T_{x,m}\times_{h_P^{n+1}}R)_K\to\Lambda$, pour $N$ grand.
- Par naturalité, l'image de $\chi_T$ dans tous les $\Lambda$ est nulle, et $B_K$ est noethérien. Donc $\chi_T=0$. $\square$

### 8.1 Ce que cela change

1. **L'obstacle (b) du § 4 disparaît.** Un 2-cocycle nul sur les $E^{(2)}_m$ est nul, par U appliqué à $h_P^3$, sans l'astuce des points intermédiaires ni le parallélogramme mixte. Il en va de même en tout degré.

2. **Toute la ligne $b=0$ s'envoie injectivement dans le formel.** La ligne $b=0$ de la suite spectrale du § 3 est le complexe $\Gamma(h_P^{\bullet+1},\mathcal O_K)$. Il s'injecte dans le complexe de Čech–Alexander formel $K\langle t\rangle^\dagger[[\varepsilon_1,\dots,\varepsilon_\bullet]]$, dont la cohomologie est $K,0,0,\dots$ (§ 4). Par conséquent :
   - $E_2^{q,0}=0$ pour $q\ge1$ **si et seulement si** l'on peut toujours choisir la primitive formelle d'un $q$-cocycle naturel dans l'image de $\Gamma(h_P^{q},\mathcal O_K)$.
   - Si l'on trouve une telle cochaîne naturelle $\theta$, alors $\varphi-\delta\theta$ est nul formellement, donc nul par U.

   C'est exactement la question (a) du § 4, l'analyticité, et c'est la seule qui reste pour la ligne $b=0$.

3. **Une preuve plus simple du degré 1.** U pour $h_P^2$ redonne directement la conclusion des §§ 3–5 de `calcul-droite-affine.md` : un cocycle $\psi$ nul sur les $D_m$ est nul. On n'a plus besoin ni de l'astuce des points intermédiaires, ni des objets $B''$ libres, ni du théorème de finitude de Monsky–Washnitzer qu'utilise son § 5. Pour $\mathbb A^1$, ce qui reste nécessaire est le § 2 (la primitive $F\in K\langle t\rangle^\dagger$), puis U. Pour $\mathbb G_m$ (§ 8 (a) de ce fichier), il faudrait refaire U avec $|t|=1$, ce que nous n'avons pas fait. C'est une remarque ; nous n'avons pas récrit ce fichier.

| | état |
|---|---|
| U pour $h_P^{n+1}$, tout $n\ge1$ | établi ici |
| obstacle (b) du § 4 | levé |
| $E_2^{q,0}=0$ | équivaut à : primitive formelle naturelle (analyticité, (a)) ; **ouvert** |
| condition (ii) du § 3 ($E^{1,1}$, $d_2$) | **ouvert**, non abordé |

## 9. La condition (ii) : le terme $E^{1,1}$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **La condition (ii) n'est pas établie.** Ce paragraphe donne deux reformulations exactes, puis deux voies d'attaque, et dit où chacune s'arrête.*

On rappelle que (ii) demande que $d_2 : E_2^{1,1}\to E_2^{3,0}$ soit injective, avec $E_2^{1,1}=\ker\bigl(d_1 : H^1(h_P^2,\mathcal O_K)\to H^1(h_P^3,\mathcal O_K)\bigr)$. Elle serait acquise si l'on avait $E_1^{1,1}=H^1(h_P^2,\mathcal O_K)=0$, et c'est ce que l'on cherche.

### 9.1 Deux reformulations (établies)

**(R1) Changement de point de base.** L'application $(b_0,\dots,b_n)\mapsto(b_0,b_1-b_0,\dots,b_n-b_0)$ identifie $h_P^{n+1}$, au-dessus de $C/P$, au préfaisceau $J_0^n$, où $J_0(T)=\ker(B_T\to A_{0,T})$. Comme $P$ est final dans $C/P$,
$$E_1^{n,b}=H^b_{C/P}(J_0^{\,n},\mathcal O_K),$$
la cohomologie de préfaisceaux de la catégorie des éléments de $J_0^n$. Pour $n=1$, cette catégorie est $C/h_P^2$, dont les objets sont les triplets $(T,b_0,u)$ avec $u\in J_0(T)$.

**(R2) Cocycles sur les flèches.** Dans un topos de préfaisceaux, un torseur est localement trivial dès qu'il a une section sur chaque objet. Par conséquent, $H^1(h_P^2,\mathcal O_K)$ est le quotient :
- des familles $g(f)\in B_{T',K}$, indexées par les flèches $f:T'\to T$ de $C/h_P^2$, telles que $g(f\circ f')=f'^*g(f)+g(f')$ ;
- par les $g(f)=f^*\eta_T-\eta_{T'}$.

On peut aussi le calculer par la cohomologie de Čech d'une famille faiblement finale d'objets de $C/h_P^2$. Les produits fibrés au-dessus de $h_P^2$ y sont représentables (§ 1), et le complexe de Čech correspondant calcule $H^1$.

### 9.2 Première voie : contracter $J_0$ sur $0$ (échoue)

**L'idée.** $J_0$ est un idéal, et l'on dispose de l'homotopie $J_0\times\mathbb A\to J_0$, $(u,\lambda)\mapsto\lambda u$, entre l'identité ($\lambda=1$) et la section nulle ($\lambda=0$), où $\mathbb A(T)=B_T$. Si la cohomologie de $\mathcal O_K$ sur $C/P$ était invariante par $-\times\mathbb A$, on aurait $H^b(J_0)=H^b(\mathrm{pt})=0$ pour $b\ge1$, donc $E_1^{n,b}=0$ et (ii).

**Où ça bloque.**
- $\mathbb A$ n'est pas représentable : la droite $W\langle t,\lambda\rangle^\dagger$ n'est pas un objet, car $\lambda$ n'est pas nilpotent modulo $p$.
- L'invariance par $\mathbb A$ est un énoncé de même nature et de même difficulté que celui qu'on cherche.
- On ne peut pas remplacer $\mathbb A$ par un « intervalle » nilpotent : $\lambda$ doit relier $0$ à $1$, et $1$ n'est pas nilpotent.

### 9.3 Deuxième voie : filtrer $J_0$ par l'ordre de nilpotence (échoue)

**L'idée.** On écrit $J_0=\bigcup_NJ_0^{(N)}$, avec $J_0^{(N)}(T)=\{u : u^N\in pB_T\}$. C'est une réunion croissante dénombrable de sous-préfaisceaux. La suite de Milnor donne
$$0\to{\lim_N}^1H^{b-1}(J_0^{(N)})\to H^b(J_0)\to\lim_NH^b(J_0^{(N)})\to0.$$

**Où ça bloque.** Chaque $J_0^{(N)}$ n'est pas plus simple que $J_0$.
- Un élément $u$ de $J_0^{(N)}$ vérifie $u^N=ph$, mais $h$ n'est pas contrôlé modulo $p$ : il faut relever son image dans $A_0$, puis recommencer avec $h-g(t)\in J_0$.
- C'est la régression du § 5 de `calcul-droite-affine.md`. Elle ne s'arrête que par la finitude de chaque $B$, objet par objet, et pas uniformément.
- Il n'y a donc pas d'objet universel $W\langle t,u,h\rangle^\dagger/(u^N-ph)$ : ce n'est pas un objet, car $h$ n'est pas nilpotent modulo $p$.
- $J_0$ n'est pas ind-représentable : sa catégorie d'éléments, $C/h_P^2$, n'est pas filtrante. La raison donnée ici à l'origine (caractère cofiltrant, « pour la même raison ») était fausse ; la preuve est au § 22.

### 9.4 Ce qui manque

Pour $E^{1,1}$, il faudrait un énoncé d'annulation de $H^1$ sur une catégorie sans objet final ni objet faiblement final (l'absence d'objet faiblement final est démontrée au § 22.4). Sur $C$ lui-même, c'est $P$ qui jouait ce rôle (§ 1 de `calcul-droite-affine.md`), et rien ne le remplace au-dessus de $h_P^2$.

Deux pistes, ni l'une ni l'autre tentée :
- un analogue de U **pour les cocycles sur les flèches** : un cocycle nul sur les flèches entre objets infinitésimaux serait-il nul ? La preuve de U utilise des produits fibrés et des points, qu'il faudrait ici appliquer à des flèches et non à des éléments ;
- calculer directement $d_2$ sur une classe de $E_2^{1,1}$, sans savoir si cette classe est nulle.

| | état |
|---|---|
| (R1) $E_1^{n,b}=H^b_{C/P}(J_0^n,\mathcal O_K)$ | établi |
| (R2) $H^1(h_P^2)$ = cocycles sur les flèches de $C/h_P^2$ modulo cobords ; calcul de Čech sur une famille faiblement finale | établi |
| contraction de $J_0$ par $\mathbb A$ | **échoue** : $\mathbb A$ n'est pas représentable, et l'invariance par $\mathbb A$ n'est pas connue |
| filtration par l'ordre de nilpotence et suite de Milnor | **échoue** : régression en $h$, pas d'objet universel |
| condition (ii), $E_1^{1,1}=0$ | **ouvert** |

## 10. Un analogue de U pour $H^1(h_P^2,\mathcal O_K)$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. On obtient l'**unicité** et la **trivialité formelle**. L'**existence**, c'est-à-dire $E_1^{1,1}=0$, se ramène à un problème de prolongement de même nature que l'analyticité (a). Elle n'est pas démontrée.*

On note $C'=C/h_P^2$. Par (R2), une classe de $H^1(h_P^2,\mathcal O_K)$ est un torseur $\mathcal T$ sous $\mathcal O_K$ sur $C'$ (préfaisceaux) tel que $\mathcal T(T)\neq\varnothing$ pour tout $T$. Une flèche $f : T'\to T$ de $C'$ donne $f^* : \mathcal T(T)\to\mathcal T(T')$, compatible à $B_{T,K}\to B_{T',K}$.

### 10.1 La sous-catégorie infinitésimale a un objet final ind-représentable

Soit $\mathcal D\subset C'$ la sous-catégorie pleine des $(T,b_0,b_1)$ où $u=b_1-b_0$ est **nilpotent** dans $B_T$, et pas seulement modulo $p$.

- *Les $D_m$ en font partie.* Les quotients donnent des flèches $D_m\to D_{m+1}$.
- *Flèches vers les $D_m$.* Pour $T\in\mathcal D$ et $m$ au moins l'indice de nilpotence de $u$, il y a **une seule** flèche $T\to D_m$ : l'homomorphisme $t\mapsto b_0$, $\varepsilon\mapsto u$. Ces flèches sont compatibles aux $D_m\to D_{m+1}$.
- *Conséquence sur les limites.* La catégorie des $m$ tels que $T\to D_m$ existe est l'ensemble ordonné $\{m\ge m_T\}$, qui est contractile. Le foncteur $\mathbb N\to\mathcal D$, $m\mapsto D_m$, est donc homotopiquement cofinal. Par suite, $R\lim_{\mathcal D^{\mathrm{op}}}F=R\lim_mF(D_m)$ pour tout préfaisceau $F$.
- *Application à $\mathcal O_K$.* La tour $K\langle t\rangle^\dagger[\varepsilon]/(\varepsilon^m)$ a des transitions surjectives. Donc
$$\Gamma(\mathcal D,\mathcal O_K)=K\langle t\rangle^\dagger[[\varepsilon]],\qquad H^1(\mathcal D,\mathcal O_K)={\lim_m}^1=0.$$

### 10.2 Trivialité formelle et unicité

**Proposition.**

(1) *Trivialité formelle.* Tout torseur $\mathcal T$ de $H^1(h_P^2,\mathcal O_K)$ est trivial sur $\mathcal D$. Il admet donc une section formelle $\sigma\in\Gamma(\mathcal D,\mathcal T)$, unique à $\Theta\in K\langle t\rangle^\dagger[[\varepsilon]]$ près.

(2) *Unicité.* Une section globale de $\mathcal T$ qui prolonge $\sigma$ est unique.

(3) *Critère.* $\mathcal T$ est trivial si et seulement s'il existe $\Theta$ tel que $\sigma+\Theta$ se prolonge en une section globale.

*Preuve.*
- (1) découle de $H^1(\mathcal D,\mathcal O_K)=0$ (§ 10.1).
- (2) Deux prolongements diffèrent d'une section globale de $\mathcal O_K$ sur $C'$, c'est-à-dire d'un élément de $\Gamma(h_P^2,\mathcal O_K)$, nul sur les $D_m$. Le théorème U (§ 7.1) dit qu'il est nul.
- (3) Une section globale se restreint à $\mathcal D$ en une section formelle, de la forme $\sigma+\Theta$. $\square$

C'est l'analogue de U pour les classes de degré 1 : **un prolongement de la trivialisation formelle, s'il existe, est unique, et la classe est triviale si et seulement si un tel prolongement existe** (critère (3) ; ramené à ce qui est démontré au § 20, point 3).

### 10.3 Où l'existence bloque

On peut tenter de reprendre la preuve de U objet par objet. Pour un objet $T$, on choisit $s\in\mathcal T(T)$. Les quotients $T_m=(U_0,B/u^mB)\to D_m$ (§ 3 de `calcul-droite-affine.md`) donnent des éléments $\sigma|_{T_m}$. Les différences $s|_{T_m}-\sigma|_{T_m}\in B_K/u^mB_K$ sont compatibles en $m$ et définissent
$$d_T\in\widehat{B_K}=\lim_mB_K/u^mB_K.$$

**Ce qu'il faudrait.** Pour corriger $s$ en un prolongement de $\sigma+\Theta$, il faut que $d_T-\Theta(b_0,u)$ appartienne à l'image de $B_K$ dans $\widehat{B_K}$, avec **le même** $\Theta$ pour tous les objets.

**Ce que la méthode de U donne, et ce qu'elle ne donne pas.**
- Sur une courbe épaissie $\Gamma$ (§ 8), $\widehat{B_K}$ est le complété en $y=0$, c'est-à-dire des séries formelles en $y$ (et $v$). La condition demande que $d_\Gamma-\Theta$ soit une série **convergente** sur le disque $|y|\le|p|^{1/M}$.
- C'est la même condition de convergence que dans l'analyticité (a) (§§ 6–7), transportée de la section $\psi$ au cocycle de recollement.
- Le théorème U donnait une **annulation**, qui passe des courbes aux lignes, puis aux points, par des zéros en nombre infini. Ici il faut une **existence**, et aucun argument de zéros ne la produit.

**Bilan.** Si $E_1^{1,1}=0$, alors, pour chaque torseur, il existe un $\Theta$ formel universel tel que les obstructions $d_T-\Theta(b_0,u)$ soient toutes convergentes. La réciproque n'est pas démontrée (§ 20, point 3). Les deux conditions qui restent pour $H^2$ sur $\mathbb A^1$ :
- (a) : la primitive formelle d'un cocycle naturel est-elle naturelle ?
- (ii), via $E_1^{1,1}$ : la trivialisation formelle d'un torseur se prolonge-t-elle ?

sont donc deux formes d'une même question : **une donnée formelle à la diagonale, compatible à tous les objets, est-elle convergente sur le tube ?** *(Voir §§ 33–34 : la convergence des sections sur $h_P^2$, c'est-à-dire (A), et $E_1^{1,1}=0$ s'excluent ; § 35, point 2.)* Le théorème U en donne l'unicité, pas l'existence.

| | état |
|---|---|
| $H^1(\mathcal D,\mathcal O_K)=0$, $\Gamma(\mathcal D,\mathcal O_K)=K\langle t\rangle^\dagger[[\varepsilon]]$ | établi |
| toute classe de $H^1(h_P^2)$ est formellement triviale ; prolongement unique (analogue de U) | établi |
| $E_1^{1,1}=0$ ($\iff$ prolongement des trivialisations formelles, critère (3) ; la traduction en convergence n'est démontrée que dans un sens) | **ouvert** ; obstacle analogue à (a) |

## 11. Recherche d'un contre-exemple quand $k$ est fini

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Aucun contre-exemple n'a été trouvé.** Surtout, la piste « $k$ fini » du § 7.3 se ferme. Le § 7.3 n'avait pas vu que l'on peut prendre les paramètres des courbes dans des ordres ramifiés : l'obstacle qui reste ne dépend pas de $k$.*

### 11.1 La piste du § 7.3 se ferme

Le § 7.3 notait que, pour $k$ fini, un polynôme comme $\bigl((\gamma^{-(p-1)}-1)/p\bigr)^m$ a une grande norme de Gauss mais reste petit sur $W^\times$. C'est exact, mais les courbes ne se limitent pas à $\gamma\in W^\times$.

**Des paramètres dans un ordre ramifié.** Soit $O'=W[\gamma]$, avec $\gamma$ une unité algébrique dont le résidu est dans $k$, par exemple $\gamma=1+\pi$ avec $|\pi|<1$ arbitrairement proche de $1$. Alors $O'$ est une $W$-algèbre finie, locale, de corps résiduel $k$, et
$$O'\langle t,y\rangle^\dagger/(y^M-p\gamma(t-a))$$
est un objet : modulo $p$, le noyau vers $k[t]$ est engendré par $y$ et par l'idéal maximal de $O'/p$, nilpotent. Les formules du § 6.2 valent pour ce $\gamma$. Il en va de même pour le terme linéaire $t=a+\beta y+\dots$, avec $\beta\in O'$ quelconque.

**Les paramètres permis.** Ce sont tous les éléments algébriques entiers de résidu dans $k$. C'est la réunion $S$ des disques résiduels ouverts de rayon $1$ centrés aux relèvements des points de $k$.

**La norme de Gauss est atteinte sur $S$.** Pour un polynôme $Q$ à coefficients entiers, le sup de $|Q|$ sur un disque ouvert $\hat\alpha+\mathfrak m$ est la norme de Gauss de $Q(\hat\alpha+z)$ en $z$, qui est celle de $Q$, car une translation entière la conserve. Donc $\sup_S|Q|=\|Q\|_{\mathrm{Gauss}}$ **même si $k$ est fini**.

**L'exemple du § 7.3 tombe.** Pour $\gamma=1+\pi$ avec $|\pi|>|p|^{1/(p-1)}$, on a $|\gamma^{-(p-1)}-1|\approx|\pi|$, et $|(\gamma^{-(p-1)}-1)/p|$ est grand.

Les compensations arithmétiques en $\gamma$ ne sont donc pas possibles. Ce qui empêche encore de conclure, c'est ce qui l'empêchait pour $k$ infini (§ 7.3) : la constante de convergence dépend de chaque courbe, et elle n'est pas uniforme en $\gamma$.

**L'argument de Baire, et la perte qu'il entraîne.**
- On peut faire Baire dans $O_L^\times$ pour une extension finie $L$ fixée, qui est complète. On obtient une boule $\gamma_0+\pi_L^sO_L$ sur laquelle la borne est uniforme.
- Sur cette boule, la norme de Gauss se perd d'un facteur $|\pi_L|^{s\deg}$, avec $s$ non contrôlé.
- Augmenter la ramification de $L$ rapproche $|\pi_L|$ de $1$, mais ne contrôle pas $s$.

Les points algébriques, pris tous ensemble, ne forment pas un espace complet, et Baire ne s'y applique pas directement.

### 11.2 Un candidat arithmétique, qui échoue

Lorsque $k$ est fini, le candidat le plus naturel utilise le Frobenius. Soit $F(t)=\sum_nc_nt^{p^n}$, avec $|c_n|=|p|^{-(1-\delta)n}$. Cette série converge sur le disque unité **ouvert**, mais pas sur le disque fermé. On pose
$$\psi(b_0,b_1)=F(b_1)-F(b_0)=\sum_nc_n\bigl(b_1^{p^n}-b_0^{p^n}\bigr).$$

**Ce qui marche.** Formellement, $\psi=F(t+u)-F(t)$ n'a pas de sens comme série surconvergente en $t$, puisque $F\notin K\langle t\rangle^\dagger$. Pourtant, sur tout objet on a $u^N\in pB$, et $b_1^{p^n}-b_0^{p^n}=\sum_i\binom{p^n}{i}b_0^{p^n-i}u^i$ appartient à $p^{f(n)}B$, avec $f(n)\ge n-\log_pN-1$. La série converge donc **$p$-adiquement**.

**Ce qui casse : la surconvergence.** Sur l'objet $W\langle t\rangle^\dagger$ avec $b_1=t+p$, le monôme $t^{p^n-1}$ a pour coefficient $c_n\cdot p^{n+1}$, de taille $|p|^{\delta n+1}$. Cette décroissance est linéaire en $n$, alors que le degré $p^n$ croît exponentiellement. L'élément n'est pas dans $K\langle t\rangle^\dagger$, seulement dans le complété $p$-adique. Ce $\psi$ n'est donc pas une section de $\mathcal O_K$.

C'est la complétude faible, et non une propriété de $k$, qui écarte ce type de candidat.

### 11.3 Bilan

| | état |
|---|---|
| compensations arithmétiques en $\gamma$ lorsque $k$ est fini | **non exclues** : le sup sur tous les paramètres permis est la norme de Gauss, mais cela ne sert qu'avec une borne uniforme en $\gamma$ ; la piste revient aux §§ 14.3 et 15.3 (§ 20, point 5) |
| candidat de Frobenius $F(b_1)-F(b_0)$, $F$ sur le disque ouvert | **échoue** : il n'est pas surconvergent |
| obstacle restant à l'analyticité (a) | non-uniformité des constantes de convergence d'une courbe à l'autre, **indépendante de $k$** |
| contre-exemple | **non trouvé** |

**Correction au § 7.3, retirée.** Ce paragraphe déclarait caduque la piste « $k$ fini ». C'était faux : voir le § 20, point 5.

## 12. Rendre les constantes uniformes : réduction à une borne locale

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. On montre que l'uniformité des constantes équivaut à une seule hypothèse : $\psi^{\mathrm{pt}}$ est **localement bornée** sur le tube. Sous cette hypothèse, l'analyticité suit sur le disque fermé en $t$. **La borne elle-même n'est pas démontrée**, et la surconvergence en $t$ reste à part.*

On sépare l'énoncé (A) du § 6 en deux :

- **(A1)** La série $\Phi=\sum a_k(t)u^k$ converge sur $\{|t|\le1\}\times\{|u|<1\}$, et $\psi^{\mathrm{pt}}=\Phi$ en tout point.
- **(A2)** $\Phi$ est uniformément surconvergente en $t$ sur chaque $\{|u|\le r\}$, $r<1$.

### 12.1 L'hypothèse de borne locale

**(B)** Pour tout $r<1$, il existe $C_r$ tel que $|\psi^{\mathrm{pt}}(a,c)|\le C_r$ pour tous les points algébriques avec $|a|\le1$ et $|c|\le r$.

### 12.2 Proposition : (B) entraîne (A1), et (A) entraîne (B)

*Preuve de (B) ⟹ (A1).* On fixe $M$ et l'on pose $r_M=|p|^{1/M}$.

1. **Borne sur chaque courbe.** Soit $E=E_{a,\gamma,M}$, la courbe $y^M=p\gamma(t-a)$. Les paramètres $a$ et $\gamma$ sont pris dans des ordres locaux de corps résiduel $k$, ramifiés au besoin (§ 11.1).
   - Les points de $E$ sont dans $\{|t|\le1,\ |u|\le r_M\}$. Par (B), la fonction $G_E=\psi_E$ est bornée par $C_{r_M}$ sur le disque $|y|\le r_M$.
   - Sur un disque fermé, la norme sup est $\max_n|c_n|r_M^n$, où les $c_n$ sont les coefficients de Taylor de $G_E$. Donc $|c_n(a,\gamma)|\le C_{r_M}r_M^{-n}$, **avec la même constante pour toutes les courbes de niveau $M$**.

2. **Séparation des termes.** On a $c_n(a,\gamma)=\sum_j\frac{a_{n-Mj}^{(j)}(a)}{j!}(p\gamma)^{-j}$, qui est un polynôme en $\gamma^{-1}$. Le paramètre $\gamma$ parcourt toutes les unités algébriques de résidu dans $k^\times$, c'est-à-dire une réunion de disques résiduels ouverts. Le sup d'un polynôme sur un tel disque est sa norme de Gauss (§ 11.1). Chaque terme est donc borné séparément. Pour $j=0$, on obtient $|a_n(a)|\le C_{r_M}r_M^{-n}$.

3. **Passage aux normes de Gauss.** Le paramètre $a$ parcourt un disque résiduel ouvert, et le sup d'une fonction de $K\langle t\rangle$ sur un tel disque est sa norme de Gauss (translation entière). Donc $\|a_n\|_{\mathrm{Gauss}}\le C_{r_M}r_M^{-n}$.
   - Il suffit d'un disque résiduel ouvert : le sup sur un tel disque vaut déjà la norme de Gauss (§ 20, point 7).
   - Conclusion : $\Phi$ converge sur $\{|t|\le1\}\times\{|u|<r_M\}$. Comme $r_M\to1$ quand $M$ croît, elle converge sur $\{|t|\le1\}\times\{|u|<1\}$.

4. **Identification.** La série double converge maintenant absolument, on peut donc la réordonner. Sur chaque courbe, $G_E$ et $\Phi$ restreinte ont la même série de Taylor, qui converge sur le disque : elles coïncident. Pour les points de résidu hors de $k$, on passe par les lignes du § 6.2, comme expliqué au § 20, point 7 (la version antérieure invoquait que tout point est sur une courbe, ce qui ne couvre que les résidus dans $k$ ; voir aussi le § 8). Donc $\psi^{\mathrm{pt}}=\Phi$. $\square$

*Preuve de (A) ⟹ (B).* Si (A) vaut, $\Phi$ est bornée sur chaque polydisque compact $\{|t|\le1,\ |u|\le r\}$. $\square$

**Conséquence.** Le problème des constantes uniformes est **équivalent** à la borne locale (B), à la surconvergence (A2) près. Il n'y a plus rien à rendre uniforme « le long des courbes » : tout tient dans une seule borne ponctuelle.

### 12.3 Pourquoi (B) n'est pas démontrée

- **Pas d'objet de dimension 2.** Un objet a une fibre générique finie sur le disque en $t$. Une courbe comme $E_{a,M}$ balaie bien tout le disque en $u$, $|u|\le r_M$, mais avec $t$ lié à $u$. Aucun objet ne contient tous les points d'un polydisque. On ne peut donc pas lire (B) sur un seul objet.
- **Pas de cible commune.** On pourrait borner les dénominateurs de manière uniforme : si $p^N\psi_T$ était entier, à torsion près, pour tous les objets de « niveau » $u^{N_0}\in pB$, cela donnerait (B). Les dénominateurs décroissent le long des flèches. Mais il faudrait un objet vers lequel tous les objets de niveau $N_0$ envoient une flèche, et il n'y en a pas : c'est la régression en $h$ du § 9.3.
- **Pas de Baire.** Les points algébriques ne forment pas un espace complet. Le $\log(1+u)$, qui est naturel, montre que les dénominateurs ne sont pas bornés sur tout le tube ; seule une borne par niveau $r$ est plausible.

### 12.4 La surconvergence (A2) reste à part

(A1) suffit à identifier $\psi$ : sur chaque objet, $\psi_T$ est à la fois dans $B_K$ et égal à $\Phi(b_0,u)$ point par point.

Mais l'étape (a) du § 4 construit la primitive $\Theta$ à partir de $\Phi$, par intégration en $u$ et substitution. Pour que $\Theta(b_0,u)$ soit dans $B_K$, il faut la surconvergence de $\Theta$ en $t$, et (A1) ne la donne pas. Les points des objets vérifient $|t|\le1$, et la surconvergence ne se lit sur aucun point. Il faudrait la tirer des objets eux-mêmes, par exemple des lignes $\psi(\cdot,c)\in K(c)\langle t\rangle^\dagger$, de manière uniforme en $c$. C'est le même type de difficulté que (B).

| | état |
|---|---|
| (B) ⟹ (A1) ; (A) ⟹ (B) | établi (points de résidu hors de $k$ : esquissé) |
| (B) ⟹ (A1) ; (A) ⟹ (B) (« uniformité ⟺ (B) » n'avait pas de sens précis : § 20, point 7) | établi |
| (B) | **ouvert** : pas d'objet de dimension 2, pas de cible commune, pas de Baire |
| (A2), surconvergence en $t$, nécessaire pour la primitive $\Theta$ | **ouvert**, même type d'obstacle |

## 13. Tentatives sur la borne locale (B)

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **(B) n'est pas démontrée.** On examine quatre voies et l'on dit où chacune s'arrête. La deuxième donne une reformulation : (A) équivaut au prolongement de $\psi$ aux polydisques $Q_N$, qui ne sont pas des objets du site de la page mais le sont du site de Zhang.*

### 13.1 Un seul objet qui contiendrait le polydisque : impossible

La fibre générique d'un objet est finie sur le disque en $t$ (§ 7.3). Aucun objet ne contient donc un ouvert du polydisque $\{|t|\le1,\ |u|\le r\}$. Une courbe peut balayer tout le disque en $u$, mais avec $t$ lié à $u$. (B) ne se lit sur aucun objet isolé.

### 13.2 Une cible commune : le polydisque $Q_N$, qui n'est pas un objet

**La cible naturelle.** Un objet $T$ de « niveau $N$ », c'est-à-dire tel que $u^N=ph$ avec $h\in B_T$, envoie une flèche vers
$$Q_N=W\langle t,u,h\rangle^\dagger/(u^N-ph),\qquad b_0=t,\quad b_1=t+u,$$
par l'homomorphisme $h\mapsto h$.

**Sa fibre générique est exactement le polydisque de (B).** $Q_{N,K}$ est l'algèbre dague de $\{|t|\le1,\ |u|\le|p|^{1/N}\}$, puisque $h=u^N/p$ y est déterminé. Si $\psi$ se prolongeait à $Q_N$ de manière naturelle, chaque $\psi_T$ serait l'image réciproque d'une seule fonction dague sur ce polydisque. Cela donnerait (B), et même (A).

**Mais $Q_N$ n'est pas un objet du site de la page.** On a $Q_N/p=k[t,u,h]/(u^N)$, et le noyau vers $k[t]$ contient $h-g(t)$, qui n'est pas nilpotent. Tenter de forcer cette nilpotence relance la régression en $h$ (§ 9.3). Elle ne se ferme que par une relation finale, qui redonne les objets standard du § 5 de `calcul-droite-affine.md`, de dimension $1$.

**En revanche, $Q_N$ est un objet du site de Zhang.**
- C'est un « élargissement absolument affine » au sens de ses déf. 3.1 et 3.7, que nous avons lues : $Q_N$ est faiblement complet, de type fini et plat sur $W$. En effet, si $pf=g(u^N-ph)$, alors $gu^N=0$ modulo $p$ dans $k[t,u,h]$, donc $p\mid g$ : $Q_N$ est sans $p$-torsion. Il est intègre, car il se plonge dans l'algèbre du polydisque. (Une version antérieure invoquait une factorialité non justifiée : § 20, point 9.)
- Il y suffit d'un $k$-morphisme quelconque $\operatorname{Spec}(Q_N/p)\to\mathbb A^1$, et $t\mapsto t$ en est un.

**Reformulation (établie, à la surconvergence près).** Les conditions suivantes sont équivalentes :
- la section $\psi$ vérifie (A) ;
- elle se prolonge, de façon compatible aux flèches $T\to Q_N$, au site obtenu en ajoutant les $Q_N$.

*Preuve.* Si (A) vaut, $\Phi$ est une fonction dague sur chaque $Q_{N,K}$ et fournit le prolongement. Réciproquement, si $\psi$ se prolonge, $\psi_T$ est l'image de $\psi_{Q_N}$ pour tout $T$ de niveau $N$. Elle est donc bornée par la norme de $\psi_{Q_N}$ sur le polydisque, ce qui donne (B). Par la proposition du § 12, on obtient (A1). Pour (A2), on utilise $\psi_{Q_N}\in Q_{N,K}$, qui est surconvergent en $t$. $\square$

**Ce que cela dit sur la trouvaille.** La question de l'analyticité, et avec elle tout ce qui reste ouvert pour $H^2$ sur $\mathbb A^1$, revient à savoir si le site de la page « voit » les polydisques que le site de Zhang contient comme objets. C'est la frontière entre les deux sites, que le § 9 de `calcul-droite-affine.md` situait déjà du côté de Zhang en degrés $\le1$.

### 13.3 Baire sur les points d'une extension fixée : il manque la continuité

Soit $L$ une extension finie de $K$. L'ensemble $X_L=\{(a,c)\in O_L\times\mathfrak m_L : |c|\le r\}$ est complet. Pour appliquer Baire, il faudrait que les ensembles $\{|\psi^{\mathrm{pt}}|\le C\}$ soient fermés dans $X_L$, donc une continuité de $\psi^{\mathrm{pt}}$ en $c$.

Or la continuité en $c$ à $a$ fixé ne vient d'aucun objet. Les lignes donnent l'analyticité en $t$. Les courbes relient $(a,c)$ à $(a',c')$ seulement avec $a'-a=(c'^M-c^M)/\lambda$. Il faudrait recoller ces deux informations en contrôlant la constante de chaque ligne en fonction de $c$, ce qui est de nouveau (B).

### 13.4 Une courbe passant par une suite de mauvais points : non concluant

**L'idée.** Si (B) était fausse, il y aurait des points $z_i$ avec $|\psi^{\mathrm{pt}}(z_i)|\to\infty$. Une courbe $y^M=pH(t,y)$, avec $H\in W\langle t,y\rangle^\dagger$, qui passerait par une infinité de ces $z_i$ serait un seul objet sur lequel $\psi$ ne serait pas bornée : contradiction.

**Pourquoi ça ne conclut pas.** Il faut pour cela interpoler une infinité de conditions $c_i^M=pH(a_i,c_i)$ par une seule fonction surconvergente $H$, à coefficients dans un même ordre de $W$.
- Les corps des $z_i$ peuvent croître sans borne, ce qui empêche un ordre de coefficients commun.
- Si les $a_i$ s'accumulent, une fonction surconvergente n'interpole pas des valeurs arbitraires.

Nous n'avons pas su choisir les $z_i$ de façon à lever ces deux contraintes.

### 13.5 Bilan

| | état |
|---|---|
| (B) | **non démontrée** |
| (A) ⟺ prolongement naturel de $\psi$ aux polydisques $Q_N=W\langle t,u,h\rangle^\dagger/(u^N-ph)$ | établi |
| $Q_N$ : objet du site de Zhang (déf. 3.1, 3.7), pas du site de la page | établi |
| voies essayées : objet unique, Baire sur $O_L$, interpolation par une courbe | échouent (dimension 1 ; continuité en $c$ ; interpolation surconvergente) |

## 14. Prolonger les sections aux polydisques : un théorème local de type Osgood

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Le prolongement à $Q_N$ n'est pas obtenu.** On obtient un prolongement **local** :
- une section naturelle sur $h_P^2$ est donnée par une série convergente sur de petits polydisques $D(a,\theta^-)\times\{|u|<R\}$, pour un ensemble dense de centres $a$ ;
- le passage au global se ramène à une borne **linéaire** sur les degrés de Weierstrass des coefficients formels $a_k$, en **un seul** point résiduel. Cette borne n'est pas démontrée ;
- même sous cette borne, le rayon en $u$ obtenu n'est pas contrôlé, et la surconvergence en $t$ manque.*

On garde les notations du § 12 : $\Phi=\sum_ka_k(t)u^k$ est la série formelle de $\psi$ à la diagonale, avec $a_k\in K\langle t\rangle^\dagger$, et $r_M=|p|^{1/M}$. On fixe une extension finie **totalement ramifiée** $L/K$, d'uniformisante $\varpi$, de corps résiduel $k$ et d'anneau $O_L$, et l'on note $q=|k|$.

### 14.1 La famille de courbes, et une fonction semi-continue

Pour $(a,\gamma)\in O_L\times O_L^\times$ et $M\ge1$, on pose
$$E_{a,\gamma}=O_L\langle t,y\rangle^\dagger/(y^M-p\gamma(t-a)),\qquad b_0=t,\quad b_1=t+y.$$

**C'est un objet du site.** Modulo $p$, on obtient $(O_L/p)[t,y]/(y^M)$. Le noyau vers $k[t]$ est engendré par $\varpi$ et $y$, qui sont nilpotents.

**Sa fibre générique est le disque $|y|\le r_M$.** En effet, $t=a+y^M/(p\gamma)$ y est déterminé.

**La fonction $N$.** On a $\psi_E=\sum_ng_n(a,\gamma)y^n$, avec (§ 6.2, § 12)
$$g_n(a,\gamma)=\sum_{0\le j\le n/M}\frac{a_{n-Mj}^{(j)}(a)}{j!}(p\gamma)^{-j}.$$
On pose $N(a,\gamma)=\sup_n|g_n(a,\gamma)|r_M^n$. Cette quantité est finie, puisque $\psi_E$ est dague sur le disque.

**$N$ est semi-continue inférieurement.** Chaque $g_n$ est continue en $(a,\gamma)$ : c'est une somme finie de fonctions analytiques. Le sup d'une famille de fonctions continues est semi-continu inférieurement, donc les ensembles $\{N\le C\}$ sont **fermés**.

### 14.2 Baire

L'espace $O_L\times O_L^\times$ est complet, ainsi que toute boule fermée qu'il contient. Il est réunion des fermés $\{N\le C\}$, $C\in\mathbb N$. Par Baire, **toute** boule fermée contient une sous-boule
$$\Omega'=\{|a-a_0|\le\rho\}\times\{|\gamma-\gamma_0|\le\rho\},\qquad\rho=|\varpi|^s,$$
sur laquelle $N\le C$.

C'est le point qui échappait au § 11.1, où Baire était sans effet faute de savoir séparer les termes. La séparation se fait au § 14.3 au prix d'une perte exponentielle en le degré, qui se résorbe en réduisant le rayon.

### 14.3 Séparer les termes avec un corps résiduel fini

**Lemme (interpolation).** Soit $Q\in L[z]$ de degré $\le d$, avec $|Q(z)|\le S$ pour tout $z\in O_L$. Alors $\|Q\|_{\mathrm{Gauss}}\le S\,|\varpi|^{-2d}$.

*Preuve.*
- *Les nœuds.* On interpole $Q$ par Newton aux nœuds $x_n=\sum_i\tau(n_i)\varpi^i$, où $n=\sum_in_iq^i$ est l'écriture de $n$ en base $q$ et où $\tau$ est une section de Teichmüller de $k$. On a $|x_m-x_j|=|\varpi|^{v}$, où $v$ est le premier rang où les chiffres de $m$ et $j$ diffèrent.
- *Minoration des produits.* Pour $m\le d$, le nombre de $j\le d$, $j\neq m$, qui ont les mêmes $s$ premiers chiffres que $m$ est au plus $d/q^s$, et il est nul dès que $q^s>d$. Donc
$$\prod_{j\le d,\,j\neq m}|x_m-x_j|\ \ge\ |\varpi|^{d/(q-1)+\log_qd}\ \ge\ |\varpi|^{2d}.$$
- *Conclusion.* Les différences divisées sont donc $\le S|\varpi|^{-2d}$. La base de Newton $\prod_{j<i}(z-x_j)$ est unitaire et entière, de norme de Gauss $1$. $\square$

**Application.** Sur $\Omega'$, on a $|g_n|\le Cr_M^{-n}$. À $a$ fixé, $g_n$ est un polynôme en $w=\gamma^{-1}$ de degré $d\le n/M$, borné sur les points $L$-rationnels de la boule $|w-w_0|\le\rho$.
- On applique le lemme à $Q(z)=g_n(w_0+\varpi^sz)$, puis on revient à la variable $w$. Chaque coefficient en $w^j$ vérifie
$$\Bigl|\frac{a_{n-Mj}^{(j)}(a)}{j!}\Bigr|\,|p|^{-j}\ \le\ C\,r_M^{-n}\,\theta^{-n/M},\qquad\theta=\rho\,|\varpi|^2.$$
- On pose $k=n-Mj$. Comme $r_M^{-Mj}|p|^j=1$, on obtient
$$\Bigl|\frac{a_k^{(j)}(a)}{j!}\Bigr|\ \le\ C\,R^{-k}\,\theta^{-j},\qquad R=r_M\theta^{1/M}.$$

Ce sont les coefficients de Taylor de $a_k$ au point $a$. On a donc $\sup_{D(a,\theta^-)}|a_k|\le CR^{-k}$ sur le disque **ouvert** de rayon $\theta$, et **en tous ses points**, pas seulement en ses points $L$-rationnels.

### 14.4 Théorème local (type Osgood)

**Théorème.** Soit $M\ge1$. Il existe un ouvert dense $G\subset O_L$ tel que, pour tout $a_0\in G$, il y ait $\theta\in(0,1)$, $C>0$ et $R=r_M\theta^{1/M}$ vérifiant
$$\Phi\ \text{converge sur}\ D(a_0,\theta^-)\times\{|u|<R\}.$$
De plus, $\psi^{\mathrm{pt}}=\Phi$ aux points de ce polydisque qui sont sur des courbes, en particulier aux points algébriques avec $|u|$ assez petit.

Autrement dit, $\psi^{\mathrm{pt}}$ **est donnée, aux points algébriques de petits polydisques qui sont sur des courbes, par une série convergente** ; ce n'est pas un prolongement au sens du § 13.2, qui n'est pas démontré (§ 20, point 6). Ces polydisques sont $W\langle (t-a_0)/\varpi^{s'},u/\varpi^{s''}\rangle$. Ce sont des objets du site de Zhang, pas du site de la page. Ils sont centrés en un ensemble dense de points.

*Preuve.* La convergence vient des §§ 14.1–14.3, appliqués à des boules contenues dans une boule arbitraire de $O_L$. L'identification se fait comme à l'étape 4 du § 12 : sur une courbe, $\psi_E$ et $\Phi$ ont la même série de Taylor, qui converge. $\square$

**Ce qui n'est pas uniforme.** Le rayon $\theta$, et par suite $R$, dépendent du centre et de $M$. Le lieu des centres où $\theta\to0$ est un fermé d'intérieur vide, peut-être non vide. C'est le phénomène d'Osgood : la convergence séparée donne la convergence jointe sur un ouvert dense. En analyse complexe, Hartogs enlève ensuite l'ensemble exceptionnel. Ici, sur un corps $p$-adique totalement discontinu, nous n'avons pas d'analogue de Hartogs.

### 14.5 Du local au global : la condition (Z)

Un seul bon centre par disque résiduel suffit, grâce au polygone de Newton.

- *Rappel.* Soit $f\in K\langle t\rangle$ et $a$ entier. On écrit $f(a+z)=\sum_mb_mz^m$. Une translation entière conserve la norme de Gauss, donc $\max_m|b_m|=\|f\|_{\mathrm{Gauss}}$.
- *Degré de Weierstrass.* On note $w(f,\alpha)$ le plus **petit** $m$ tel que $|b_m|=\|f\|$ (corrigé au § 18.4 ; une version antérieure disait « le plus grand », ce qui compte les zéros dans tout le disque fermé et donne une borne plus faible). C'est le nombre de zéros de $f$ dans le disque résiduel ouvert $\alpha\ni\bar a$, et il ne dépend que de $\alpha$.
- *Minoration.* On a $\sup_{|z|<\theta}|f(a+z)|\ge\|f\|\,\theta^{\,w(f,\alpha)}$.

**Corollaire.** Si $a_0\in G$ est dans le disque résiduel $\alpha$, alors
$$\|a_k\|_{\mathrm{Gauss}}\ \le\ C\,R^{-k}\,\theta^{-w(a_k,\alpha)}.$$

Il suffit donc de la condition :

> **(Z)** Il existe une classe résiduelle $\alpha\in k$ et une constante $c$ telles que $w(a_k,\alpha)\le c\,k$ pour tout $k$.

**Sous (Z).** On a $\|a_k\|\le C(R\theta^c)^{-k}$. Donc $\Phi$ converge sur $\{|t|\le1\}\times\{|u|<R_*\}$, avec $R_*=\sup_MR_M\theta_M^{\,c}>0$, et $\psi^{\mathrm{pt}}=\Phi$ dans ce domaine (§ 12, étape 4). L'identification ne vaut que pour $|y|<\min(R_*,r_M)$. Ce n'est pas un prolongement : $\widehat{Q}_N$ n'est objet d'aucun des deux sites (§ 20, point 6).

**Ce que (Z) ne donne pas.**
- *Tous les $N$.* Il faudrait $R_*=1$. Or $\theta_M$, fourni par Baire au niveau $M$, n'est pas contrôlé quand $M$ croît.
- *$Q_N$ lui-même.* Le prolongement est à $\widehat Q_N$ (algèbre de Tate), et non à $Q_N$ (algèbre dague). Les bornes portent sur le disque fermé $|t|\le1$ et ne disent rien sur $|t|\le1+\varepsilon$ : c'est (A2).
- *La nécessité.* (Z) n'est pas nécessaire pour (A), puisque (A) ne contraint pas les degrés de Weierstrass. C'est une hypothèse de travail, non une reformulation.

**Pourquoi (Z) n'est pas démontrée.** Les objets « lignes » donnent $\sum_ka_k(t)c^k\in K(c)\langle t\rangle^\dagger$ pour chaque $c$. Mais nous n'avons pas su en tirer un contrôle des zéros de chaque $a_k$ séparément : les compensations entre les $k$ ne sont pas exclues.

### 14.6 Bilan

| | état |
|---|---|
| $\{N\le C\}$ fermés ; Baire sur $O_L\times O_L^\times$ ($L$ totalement ramifié) | établi |
| interpolation sur $O_L$, $k$ fini : perte $\le|\varpi|^{-2d}$ | établi |
| $\psi^{\mathrm{pt}}=\Phi$ aux points algébriques de petits polydisques $D(a_0,\theta^-)\times\{|u|<R\}$ qui sont sur des courbes, centres denses (type Osgood) | établi ; ce n'est pas un prolongement au sens du § 13.2 |
| du local au global : $\|a_k\|\le CR^{-k}\theta^{-w(a_k,\alpha)}$ (polygone de Newton) | établi |
| (Z) : degrés de Weierstrass linéaires en $k$ en un point résiduel | **ouvert** |
| sous (Z) : convergence de $\Phi$ sur $\{|t|\le1\}\times\{|u|<R_*\}$ | conditionnel (pas un prolongement) |
| prolongement à $Q_N$ pour tout $N$, c'est-à-dire (A) | **ouvert** : rayon $R_*<1$ possible ; surconvergence (A2) |

## 15. Tentative sur la condition (Z)

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **(Z) n'est pas démontrée.** On améliore le § 14 de trois façons :
- tout point de $O_L$ est un bon centre, et les constantes deviennent uniformes sur $O_L$ par compacité ;
- (Z) s'affaiblit en une condition (Z$_F$) portant sur un ensemble fini de classes résiduelles ;
- on isole le motif qui échappe à la méthode : des $a_k$ à zéros nombreux et équirépartis dans un disque résiduel.

On ne sait ni exclure ce motif, ni le réaliser par une section naturelle.*

### 15.1 Tout point est un bon centre ; uniformité sur $O_L$

On fixe $a\in O_L$ et l'on applique Baire **en $\gamma$ seul**.
- Les ensembles $\{\gamma\in O_L^\times : N(a,\gamma)\le C\}$ sont fermés, et leur réunion est $O_L^\times$. L'un d'eux contient donc une boule de rayon $\rho_a$.
- Le § 14.3 s'applique alors tel quel : on obtient $\sup_{D(a,\theta_a^-)}|a_k|\le C_aR_a^{-k}$, avec $\theta_a=\rho_a|\varpi|^2$ et $R_a=r_M\theta_a^{1/M}$.

Il n'est donc pas besoin de Baire en $a$, et **chaque** $a\in O_L$ est un bon centre ; le § 14.4 valait déjà avec $G=O_L$.

$O_L$ est compact et recouvert par les disques $D(a,\theta_a^-)$. Un nombre fini d'entre eux suffit, ce qui donne des constantes $C_L,R_L$ telles que
$$\sup_{U_L}|a_k|\le C_LR_L^{-k},\qquad U_L=\bigcup_{i\le m}D(a_i,\theta_i^-)\supset O_L.$$

Remarque : la compacité ne s'applique pas en $\gamma$. Une fonction semi-continue inférieurement sur un compact n'est pas bornée pour autant.

### 15.2 Affaiblissement de (Z)

**Les autres classes résiduelles.** Pour une classe $\beta\in\bar k$ hors de $k$, de polynôme minimal relevé $\mu\in W[t]$, les courbes
$$W'\langle t,y\rangle^\dagger/(y^M-p\gamma\,\mu(t))$$
sont des objets : modulo $p$, on obtient $k[t,y]/(y^M)$. Le même argument donne une borne de la forme $C_\beta R_\beta^{-k}\theta_\beta^{-w(a_k,\beta)}$. Le détail des déformations de $\mu$ servant de paramètres n'est pas écrit.

**La condition affaiblie.** Soit $S_F$ l'ensemble des classes de $\mathbb F_{q^{F!}}$. C'est un ensemble fini, et les constantes $C_F,R_F,\theta_F=\min_{\beta\in S_F}\theta_\beta$ sont en nombre fini. Il suffit de :

> **(Z$_F$)** Il existe $F$ et $c$ tels que, pour tout $k$, $\ \min_{\beta\in S_F}w(a_k,\beta)\le c\,k$.

En effet, (Z$_F$) donne $\|a_k\|\le C_F(R_F\theta_F^{\,c})^{-k}$. Elle échoue seulement si, pour une infinité de $k$, la réduction normalisée de $a_k$ est divisible par $(t^{q^{F!}}-t)^{ck}$, et cela pour tout $F$. Les degrés de ces réductions croissent alors plus vite que tout multiple de $k$.

### 15.3 Le motif qui échappe

*Corrigé après relecture (§ 20, point 1).* Soit $X_s\subset O_{L_0}$ un système de représentants de $O_{L_0}/\varpi_0^{\,s}$, pris dans **chaque** classe résiduelle de $k$. Avec des zéros dans une seule classe, le motif serait grand dans les autres classes de $k$ et serait exclu par le § 15.1. On pose
$$P_s(t)=\prod_{x\in X_s}(t-x),\qquad a_k=\lambda_kP_{s_k}(t).$$

**Sa norme de Gauss est $|\lambda_k|$**, puisque $P_s$ est unitaire et entier.

**Il est petit en tout point.** Pour tout point $a$ de la classe, à distance $\eta_a<1$ de $X_1$, on a $|a_k(a)|\le|\lambda_k|\max(\eta_a,|\varpi_0|)^{q^{s_k-1}}$. Sur tout disque $D(a,r)$ avec $r<1$, on a même
$$\sup_{D(a,r)}|a_k|\le|\lambda_k|\max(r,\eta_a,|\varpi_0|)^{q^{s_k-1}}.$$
Ce motif échappe aux bornes du § 15.1 sur $O_L$. Il reste visible aux classes résiduelles hors de $k$, que seules les courbes en $\mu$, esquissées au § 15.2, atteignent.

**Il satisfait donc les bornes locales.** Si par exemple $|\lambda_k|=e^{k^2}$ et $q^{s_k}\ge k^3$, les bornes locales des §§ 14–15.1 sont satisfaites **pour tout $L$ et tout rayon $<1$**, alors que $\|a_k\|$ croît plus vite que toute exponentielle.

**Il viole (Z).** On a $w(a_k,\alpha)=q^{s_k-1}\gg k$.

**Où la méthode le perd.** Le long d'une courbe $E_{a,\gamma}$, $t=a+y^M/(p\gamma)$ atteint le bord du disque résiduel quand $|y|\to r_M$. La borne $N(a,\gamma)<\infty$ voit donc ce motif terme à terme. Mais séparer les termes en $j$ coûte le rayon $\rho$ de la boule en $\gamma$, c'est-à-dire $\theta^{-j}$. Toute l'information « au bord » se perd dans cette séparation. Ce motif n'est donc pas exclu par la méthode.

**Le motif n'est pas réalisé non plus.** Pour un contre-exemple, il faudrait que les termes de $\sum_ka_k(t(y))y^k$ se compensent sur **toutes** les courbes. Il faudrait aussi la naturalité sur les objets non réduits et sur les produits fibrés. Nous n'avons pas construit de $\psi$ naturelle avec de tels $a_k$.

Le motif est aussi celui de la piste « $k$ fini » du § 7.3. Elle se fermait au § 11 pour les **paramètres**, parce que le sup sur un disque résiduel ouvert est la norme de Gauss. Elle réapparaît ici pour les **centres** : à rayon fixé $<1$, ce sup n'est pas atteint.

### 15.4 Bilan

| | état |
|---|---|
| tout $a\in O_L$ est un bon centre (Baire en $\gamma$) ; constantes uniformes sur un voisinage $U_L\supset O_L$ (compacité) | établi |
| (Z) ⟸ (Z$_F$), portant sur un nombre fini de classes de $\bar k$ | établi (classes hors de $k$ : esquissé) |
| (Z), (Z$_F$) | **ouverts** |
| motif $a_k=\lambda_kP_{s_k}$ : satisfait toutes les bornes locales, viole (Z) | établi ; **non réalisé** par une section naturelle |
| obstacle | la séparation des termes coûte le rayon en $\gamma$ et efface l'information au bord des disques résiduels |

## 16. Réaliser le motif du § 15.3 par une section naturelle ?

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Le motif n'est pas réalisé.** Sous sa forme « creuse », on démontre même qu'il n'est **pas réalisable** : une seule courbe suffit à l'exclure, sans Baire. Le § 15.3 était donc trop prudent. Une réalisation exigerait, sur chaque courbe, des compensations entre coefficients de même degré en $y$. Nous n'en avons construit aucune.*

### 16.1 Ce que serait une réalisation

Le motif a des normes de Gauss $\|a_k\|$ qui croissent plus vite que toute exponentielle. Or (A) entraîne $\|a_k\|\le C_rr^{-k}$ pour tout $r<1$. Une section naturelle qui réalise le motif serait donc un **contre-exemple à (A)**, et par suite à la borne (B) (§ 12). Ce n'est pas un problème plus facile que (A) : c'est le même, pris par l'autre bout.

### 16.2 Le test d'une seule courbe

**Lemme.** Pour toute section naturelle $\psi$ sur $h_P^2$, tout $a\in O_L$, tout $\gamma\in O_L^\times$ et tout $M\ge1$,
$$\sup_n|g_n(a,\gamma)|\,r_M^{\,n}<\infty,\qquad g_n(a,\gamma)=\sum_{k+Mj=n}\frac{a_k^{(j)}(a)}{j!}\,(p\gamma)^{-j}.$$

*Preuve.*
- *Les $g_n$ sont les coefficients de Taylor de $\psi_E$.* On note $E=E_{a,\gamma}$ (§ 14.1). Le quotient $E/(y^n)$ est un objet infinitésimal, puisque $u=y$ y est nilpotent. Il reçoit une flèche vers $D_m$ ($\varepsilon\mapsto y$), et la restriction $E\to E/(y^n)$ est une flèche du site.
- *Calcul sur $E/(y^n)$.* On a $(E/y^n)_K=L[y]/(y^n)$, avec $t=a+y^M/(p\gamma)$. Par naturalité, $\psi_{E/y^n}=\sum_ka_k(t)y^k$, développé par Taylor en $a$, ce qui est licite puisque $y^M/(p\gamma)$ y est nilpotent. Les $g_n$ sont donc bien les coefficients de Taylor en $y=0$ de $\psi_E$.
- *Conclusion.* $\psi_E$ est dague sur le disque $|y|\le r_M$. Ses coefficients vérifient donc $|g_n|r_M^n\to0$. $\square$

**Corollaire (absence de compensation).** Soit $k$ fixé et soit $w$ un indice tel que $|a_k^{(w)}(a)/w!|=\|a_k\|$ (degré de Weierstrass au point $a$, § 14.5). On suppose que le terme $(k,w)$ est **seul** de son degré $n=k+Mw$, c'est-à-dire que les autres $a_{k'}^{(j)}(a)$ avec $k'+Mj=n$ sont nuls. Alors
$$\|a_k\|\,r_M^{\,k}=|g_n|\,|p|^{w}\,r_M^{\,k}=|g_n|\,r_M^{\,Mw+k}=|g_n|\,r_M^{\,n}\le C_{a,\gamma,M}.$$
On a utilisé $g_n=\frac{a_k^{(w)}(a)}{w!}(p\gamma)^{-w}$ et $|p|=r_M^{M}$.

Si cette hypothèse vaut pour tout $k$ (en un même point $a$, pour un $\gamma$ et un $M$), on obtient la borne de Gauss $\|a_k\|\le Cr_M^{-k}$, **sans Baire**.

### 16.3 La forme creuse du motif n'est pas réalisable

On prend la version à coefficients dans $W$ du motif :
$$a_k=\lambda_k\,(t^{q^{F_k}}-t)^{m_k},\qquad|\lambda_k|\ \text{de croissance surexponentielle}.$$

**Taylor en $a=0$.** On a $(z^{q^F}-z)^m=(-1)^mz^m(1-z^{q^F-1})^m$. Les coefficients de Taylor sont donc portés par les indices $j\in[m_k,\,m_kq^{F_k}]$, et le coefficient en $j=m_kq^{F_k}$ vaut $1$.

**Choix creux.** On impose $m_{k+1}>m_kq^{F_k}$. Alors, pour tout $M\ge1$, les intervalles de degrés $[k+Mm_k,\ k+Mm_kq^{F_k}]$ sont deux à deux disjoints. Chaque terme est donc seul de son degré, et le corollaire donne $|\lambda_k|r_M^{\,k}\le C$. C'est **contradictoire** avec une croissance surexponentielle.

**Proposition.** Aucune section naturelle sur $h_P^2$ n'a ces coefficients formels.

Le test se fait sur une seule courbe $E_{0,1}$, à un seul niveau $M$.

**Correction au § 15.3.** La phrase « ce motif n'est donc pas exclu par la méthode » vaut pour la méthode de Baire et de séparation des termes. Le test direct d'une courbe exclut le motif dès que ses termes ne se compensent pas. La perte du § 14.3 venait de ce qu'on voulait séparer les termes **sans** hypothèse sur les supports.

### 16.4 Ce qu'il faudrait pour une réalisation

Il faudrait, pour **tout** $(a,\gamma,M)$ avec $a$ et $\gamma$ algébriques, des compensations dans
$$g_n(a,\gamma)=\sum_{k+Mj=n}\frac{a_k^{(j)}(a)}{j!}(p\gamma)^{-j},$$
où les termes sont énormes alors que la somme vérifie $|g_n|r_M^n$ borné.

- **Ce que dit Baire (§ 14).** À $a$ fixé, $g_n$ est un polynôme en $\gamma^{-1}$, et il doit être petit sur une boule en $\gamma$. Ses coefficients peuvent être énormes tant qu'il est petit **en développement autour du centre** $\gamma_0^{-1}$ de la boule. Cela impose aux $a_k$ des relations entre indices $k$ différents, et ces relations doivent valoir en **tout** point $a$.
- **Candidats essayés.** Nous avons essayé deux types de candidats.
  - Les fonctions du rapport $u^M/(p(t-a))$ sont constantes sur les courbes centrées en $a$, mais elles ne sont pas compatibles d'un centre à l'autre.
  - Les fonctions de $u^M/(p(t^q-t))$ ont des pôles aux autres points de Teichmüller, que les courbes atteignent ($|t-a|\to1$).
- **Ce qui n'a pas été fait.** Nous n'avons trouvé aucune famille $(a_k)$ « dense » qui satisfasse le lemme du § 16.2 pour tous les $(a,\gamma,M)$. Nous n'avons pas non plus testé la naturalité sur les objets non réduits autres que les jets, ni sur les produits fibrés.

### 16.5 Bilan

| | état |
|---|---|
| réaliser le motif ⟹ contre-exemple à (A) et à (B) (la réciproque n'a pas de sens : un contre-exemple n'a pas forcément cette forme) | établi |
| test d'une seule courbe : $\sup_n|g_n(a,\gamma)|r_M^n<\infty$ | établi |
| sans compensation entre termes de même degré en $y$, la borne de Gauss suit, sans Baire | établi |
| motif creux $\lambda_k(t^{q^{F_k}}-t)^{m_k}$, $m_{k+1}>m_kq^{F_k}$ | **non réalisable** (une courbe suffit) |
| motif dense, à compensations sur toutes les courbes | **ni construit, ni exclu** |

## 17. Recherche d'un motif dense

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Aucun motif dense n'a été trouvé.** On exclut trois familles de constructions et l'on obtient une contrainte quantitative nouvelle. Pour aller au-delà de l'exponentielle, la croissance de $\|a_k\|$ doit être payée par un degré de Weierstrass $W_k$ au moins de l'ordre de $\log\|a_k\|/\log\log\|a_k\|$, et cela en **tout** point. Cette contrainte ne suffit pas à exclure le motif.*

On garde les notations des §§ 14–16 : $P_n(x)=g_n(a,x^{-1})$, polynôme en $x=\gamma^{-1}$ de degré $d_n\le n/M$, et $L$ totalement ramifiée de degré $e$ sur $K$. Le corps $K$ est de degré $f$ sur $\mathbb Q_p$, si bien que $q=p^f$.

### 17.1 Constructions par des fonctions analytiques sur un polydisque (retiré)

**Retiré après relecture (§ 20, point 2).** L'hypothèse de la conséquence ci-dessous est contradictoire, le lemme est faux tel qu'énoncé (la courbe sort de $\Delta_r$), et l'alternative omet une condition. Le texte est gardé pour mémoire et ne prouve rien.

**Lemme (maximum atteint sur une courbe).** Soit $\Delta_r=\{|t|\le1,\ |u|\le r\}$ avec $r<1$, et soit $h$ analytique sur $\Delta_r$. Il existe une courbe-objet $E$ dont l'image est dans $\Delta_r$ et telle que $\sup_E|h|=\sup_{\Delta_r}|h|$.

*Preuve.*
- *Le maximum est atteint en un point algébrique.* Le maximum de $|h|$ sur l'affinoïde $\Delta_r$ est atteint sur un ouvert de la réduction. Cet ouvert contient des points algébriques $x$, et l'on peut prendre la classe résiduelle de $t(x)$ dans $k$ (les autres classes passent par les courbes en $\mu$ du § 15.2).
- *Ce point est sur une courbe.* On choisit $M$ tel que $|u(x)|^M<|p|$, puis $\gamma$ de résidu dans $k$, et l'on pose $a=t(x)-u(x)^M/(p\gamma)$. Le point $x$ est alors sur $E_{a,\gamma}$ : c'est le lemme 2 du § 6.1. $\square$

**Conséquence.** On cherche $\psi^{\mathrm{pt}}=\sum_m\lambda_mh^{N_m}$, avec $h$ analytique sur un $\Delta_r$, $|h|<1$ en tout point du tube et $\sup_{\Delta_r}|h|=1$. Sur la courbe du lemme, $\sup_E|\lambda_mh^{N_m}|=|\lambda_m|$, et la série diverge. Si au contraire $\sup_{\Delta_r}|h|<1$ pour tout $r<1$, la série est analytique sur le tube, et (A) vaut. Il en va de même pour les produits d'un nombre fini de fonctions qui atteignent leur maximum en un même point.

### 17.2 Compensations venant d'une identité formelle : circulaire

On pourrait chercher les compensations dans une identité $\sum_m T_m=G$ entre séries formelles en $(t,u)$, avec $G$ « gentille ». Mais alors les $a_k$ sont les coefficients de $G$, et ils vérifient la borne de Gauss.

Les compensations d'un motif dense ne peuvent donc pas venir d'une identité entre séries en $(t,u)$. Elles doivent venir de la substitution $t=a+u^M/(p\gamma)$ elle-même, pour tout $(a,\gamma,M)$. Autrement dit, $\Phi_a(z,u)=\sum_{k,j}b_{k,j}(a)z^ju^k$, où $b_{k,j}(a)=a_k^{(j)}(a)/j!$, doit être petite modulo $z-u^M/(p\gamma)$ pour tout $\gamma$, sans l'être comme série.

### 17.3 Une contrainte de mesure

À $a$ et $M$ fixés, on note $A_C=\{\gamma\in O_L^\times : \sup_n|g_n(a,\gamma)|r_M^n\le C\}$.
- Les $A_C$ sont fermés (§ 14.1) et recouvrent $O_L^\times$ (§ 16.2).
- La mesure de Haar normalisée de $O_L^\times$ étant non nulle, il existe $C$ tel que $m_0=\mu(A_C)>0$.
- **Pour tout $n$**, l'ensemble $\{x : |P_n(x)|\le Cr_M^{-n}\}$ contient le même ensemble $A_C^{-1}$, de mesure $m_0$.

C'est plus que Baire : la même partie de mesure fixe convient pour tous les $n$.

**Lemme (ensembles de sous-niveau).** Soit $P\in L[x]$ de degré $d$ et de norme de Gauss $G$, et soit $S\le G$. Alors
$$\mu\{x\in O_L : |P(x)|\le S\}\ \le\ d\,q\,(S/G)^{ef/d}.$$

*Preuve.*
- *Factorisation.* Par le lemme de Gauss, pour $|x|\le1$ on a $|P(x)|=G\prod_{|\rho_i|\le1}|x-\rho_i|$, où les $\rho_i$ sont les racines de $P$. Le sous-niveau est donc contenu dans la réunion des boules $B(\rho_i,(S/G)^{1/d})$.
- *Mesure d'une boule.* Une boule de $O_L$ de rayon $\rho$ a une mesure au plus $q\rho^{\kappa}$, avec $\kappa=\log q/\log|\varpi|^{-1}=ef$. $\square$

On applique ce lemme à $P_{n_k}$, avec $n_k=k+MW_k$, où $W_k=w(a_k,\bar a)$ est le degré de Weierstrass. Le coefficient de $x^{W_k}$ a pour norme $\|a_k\||p|^{-W_k}$, donc $G\ge\|a_k\|r_M^{-MW_k}$. On obtient :

**Proposition.** Pour tout $a\in O_L$ et tout $M$, il existe $C,m_0>0$ tels que, pour tout $k$,
$$\|a_k\|\,r_M^{\,k}\ \le\ C\Bigl(\frac{(W_k+k)\,q}{m_0}\Bigr)^{(W_k+k/M)/(ef)}.$$

En particulier, une croissance surexponentielle de $\|a_k\|$ exige $W_k\log W_k\gtrsim\log\|a_k\|$ en **tout** point $a$, ce qui revient à dire en toute classe résiduelle de $k$.

**Ce que cela ne donne pas.**
- La contrainte se situe entre (Z) ($W_k\le ck$) et rien. Le motif avec $W_k\approx k^2$ et $\|a_k\|\approx e^{k^2}$ la satisfait.
- On peut augmenter la ramification $e$, mais $m_0$ dépend de $L$ sans contrôle.

### 17.4 Ce qu'un motif dense devrait faire

Pour chaque centre $a$ et chaque niveau $M$, il faudrait une partie $A\subset O_L^\times$ de mesure $m_0>0$, **indépendante de $n$**, telle que les $d_n$ racines de chaque $P_n$ forment des grappes recouvrant $A^{-1}$ à l'échelle $(S_n/G_n)^{1/d_n}$. Ces racines devraient en outre provenir des coefficients de Taylor de **mêmes** fonctions $a_k$ en tous les centres.

Nous n'avons trouvé aucune famille de ce type, et aucun argument ne l'exclut. On remarque toutefois que la condition pèse en tout point, avec une seule famille $(a_k)$, et que le lemme du § 17.1 interdit à ces fonctions de provenir d'un nombre fini de fonctions analytiques sur un polydisque.

### 17.5 Bilan

| | état |
|---|---|
| séries $\sum\lambda_mh^{N_m}$, $h$ analytique sur un polydisque | **retiré** : lemme faux tel qu'énoncé (§ 20, point 2) |
| compensations venant d'une identité entre séries en $(t,u)$ | **circulaire** (redonne la borne de Gauss) |
| contrainte de mesure : $\|a_k\|r_M^k\le C((W_k+k)q/m_0)^{(W_k+k/M)/ef}$ en tout point | établi |
| motif dense | **non trouvé, non exclu** |

## 18. Plusieurs centres à la fois

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **Le motif dense n'est pas exclu.** Les courbes à plusieurs centres $y^M=p\gamma H(t)$ donnent une famille de bornes, une par nombre $N$ de centres dans une classe résiduelle. Dans ces bornes, le degré de Weierstrass $W_k$ est **divisé par $N$**. Si les constantes étaient uniformes en $N$, cela exclurait toute croissance au-delà de $e^{O(k\log k)}$, en particulier le motif en $e^{k^2}$. Mais les constantes dépendent de l'objet, et nous n'avons pas su les contrôler. Au passage, la définition du degré de Weierstrass du § 14.5 est corrigée (§ 18.4).*

### 18.1 Les objets $E_H$

Pour $H\in O_L[t]$ et $\gamma\in O_L^\times$, on pose
$$E_H=O_L\langle t,y\rangle^\dagger/(y^M-p\gamma H(t)),\qquad b_0=t,\quad b_1=t+y.$$

**C'est un objet.** Modulo $p$, on obtient $(O_L/p)[t,y]/(y^M)$, quel que soit $H$.

**Ses quotients infinitésimaux.** Pour $n=ML$, on a $y^{ML}=(p\gamma H)^L$. Donc
$$(E_H/y^{ML})_K=\bigl(L\langle t\rangle^\dagger/(H^L)\bigr)[y]/(y^M-p\gamma H),$$
qui est libre de base $1,y,\dots,y^{M-1}$. Ce quotient reçoit une flèche vers $D_{ML}$ ($\varepsilon\mapsto y$).

**Conséquence.** On écrit $\psi_{E_H}=\sum_{r<M}c_r\,y^r$, avec $c_r\in L\langle t\rangle^\dagger$. Par naturalité, pour tout $L$,
$$c_r\equiv\sum_{l<L}(p\gamma)^l\,a_{r+Ml}\,H^l\pmod{H^L}.$$

Un seul objet relie ainsi les jets en **tous** les zéros de $H$ par une même fonction $c_r$.

### 18.2 Développement $H$-adique et identité des chiffres

On suppose $H$ **unitaire de degré $N$** (ajouté après relecture : § 20, point 10), avec ses $N$ zéros dans une même classe résiduelle $\alpha$, si bien que $\bar H=(t-\bar\alpha)^N$. Ils peuvent être distincts ou confondus, par exemple $H=(t-a)^N$.

**Le développement $H$-adique est isométrique.** Tout $f\in L\langle t\rangle$ s'écrit de façon unique
$$f=\sum_iR_iH^i,\qquad\deg R_i<N,$$
par divisions de Weierstrass successives, et $\|f\|=\max_i\|R_i\|$. En effet, après réduction, les blocs $\bar R_i(t-\bar\alpha)^{Ni}$ occupent des degrés disjoints en $t-\bar\alpha$. De plus :
- l'indice $i$ du premier chiffre de norme $\|f\|$ est $\lfloor W/N\rfloor$, où $W$ est la valuation $(t-\bar\alpha)$-adique de la réduction normalisée, c'est-à-dire le degré de Weierstrass du § 14.5 corrigé (§ 18.4) ;
- pour $f$ dague, les chiffres tendent vers $0$.

**Identité des chiffres.** On écrit $a_k=\sum_iR_{k,i}H^i$. Par unicité des chiffres modulo $H^L$, le chiffre d'indice $s$ de $c_r$ est
$$R^{(r)}_s(\gamma)=\sum_{l=0}^{s}(p\gamma)^l\,R_{r+Ml,\,s-l}.$$
C'est un polynôme en $\gamma$ de degré $\le s$, à valeurs dans $L[t]_{<N}$. Comme $c_r$ est dague, on a $\sup_s\|R^{(r)}_s(\gamma)\|<\infty$ pour tout $\gamma$.

C'est la version vectorielle des $g_n$ du § 16. Pour $N=1$, on retrouve les $g_n$ à un facteur près : $R^{(r)}_s=(p\gamma)^sg_{r+Ms}$.

### 18.3 La borne

Le § 17.3 s'applique coordonnée par coordonnée, dans la base orthonormée $1,\dots,t^{N-1}$ :
- semi-continuité, puis mesure : on obtient $C$ et $m_0>0$ ;
- lemme de sous-niveau en degré $s$.

On en tire $|p|^l\|R_{r+Ml,s-l}\|\le C(sq/m_0)^{s/(ef)}$. On prend $k=r+Ml$ et le premier chiffre maximal $i_k=\lfloor W_k/N\rfloor$ :

**Proposition.** Pour tout $N\ge1$, il existe $C_N$ et $c_N$, dépendant de l'objet (donc de $H$, $M$ et $L$), tels que
$$\|a_k\|\,r_M^{\,k}\ \le\ C_N\Bigl(c_N\bigl(\tfrac kM+\tfrac{W_k}{N}\bigr)\Bigr)^{(k/M+W_k/N)/(ef)}\qquad\text{pour tout }k.$$

**Ce qui exclurait le motif.** Supposons $C_N\le C$ et $c_N\le c$ uniformément en $N$. On choisit $N\approx MW_k/k$ (corrigé : § 20, point 11). La borne devient $\|a_k\|\le C'(c'k)^{2k/(Mef)}r_M^{-k}=e^{O(k\log k)}$, ce qui exclut le motif en $e^{k^2}$ et toute croissance plus rapide que $e^{O(k\log k)}$.

**Pourquoi l'uniformité manque.** $C_N$ et $m_0(N)$ viennent d'un argument de mesure sur l'objet $E_H$, et rien ne les relie d'un $H$ à l'autre. Un argument de mesure conjoint sur $(\gamma,H)$ fait croître la dimension du paramètre avec $N$, et la perte croît en conséquence. La même difficulté interdit de tirer parti d'une ramification $e\to\infty$ (§ 17.3).

### 18.4 Correction au § 14.5

Le § 14.5 définissait $w(f,\alpha)$ comme le **plus grand** indice $m$ tel que $|b_m|=\|f\|$. Cet indice est le degré de la réduction, c'est-à-dire le nombre de zéros dans **tout** le disque fermé, et pas dans le disque résiduel ouvert comme l'affirmait le texte.

La minoration $\sup_{|z|<\theta}|f(a+z)|\ge\|f\|\theta^{w}$ reste vraie pour tout indice où $|b_m|=\|f\|$. Elle est la plus forte pour le **plus petit** de ces indices, qui est bien le nombre de zéros dans le disque résiduel ouvert et qui ne dépend que de $\alpha$.

La définition est corrigée en ce sens. Les §§ 14.5 à 17 restent vrais avec la définition corrigée, et leurs bornes s'en trouvent améliorées.

### 18.5 Bilan

| | état |
|---|---|
| courbes à plusieurs centres $y^M=p\gamma H(t)$ : objets ; identité des chiffres $H$-adiques | établi |
| borne avec $W_k/N$ au lieu de $W_k$, pour chaque $N$ | établi (constantes dépendant de l'objet) |
| uniformité des constantes en $N$ ⟹ $\|a_k\|\le e^{O(k\log k)}$, motif en $e^{k^2}$ exclu | conditionnel |
| uniformité en $N$ | **ouverte** |
| définition du degré de Weierstrass au § 14.5 | **corrigée** (plus petit indice) |

## 19. Uniformité des constantes en $N$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **L'uniformité en $N$ n'est pas obtenue.** On montre ce qu'elle est :
- les courbes $y^M=p\gamma(t-a)^N$ sont des cusps, dont la normalisation est un disque ;
- leurs conditions portent sur les droites $Nk+Mj=\mathrm{const}$ du réseau des coefficients de Taylor $b_{k,j}$ ;
- l'uniformité cherchée est une forme « en mesure » de la borne locale (B), restreinte à une famille de cusps. (B) l'entraîne, mais (B) suffit déjà à tout (§ 12).

Les trois voies essayées (cible commune, flèches entre les $E_N$, mesure conjointe) échouent pour des raisons précises.*

### 19.1 Les cusps et leurs droites

Soit $\gcd(M,N)=1$, et $E_{M,N,\gamma}$ l'objet $y^M=p\gamma(t-a)^N$ (§ 18.1, avec $H=(t-a)^N$).

**Normalisation.** On fixe une racine $\kappa$ de $\kappa^M=p\gamma$. Sa fibre générique est normalisée par le disque $|\sigma|\le1$, via
$$t=a+\sigma^M,\qquad u=y=\kappa\,\sigma^N,\qquad|\kappa|=r_M.$$

**Les droites.** On a $\Phi(a+\sigma^M,\kappa\sigma^N)=\sum_{k,j}b_{k,j}(a)\,\kappa^k\sigma^{Mj+Nk}$. Le terme $(k,j)$ y a la taille $|b_{k,j}|r_M^k$ au bord $|\sigma|=1$. Les termes de même degré en $\sigma$ sont ceux d'une même droite $Mj+Nk=n$. Sur une telle droite, $k$ avance par pas de $M$ et $j$ recule par pas de $N$. On retrouve ainsi les coordonnées des chiffres du § 18.2.

**Lecture.** Si aucun terme d'une droite ne compensait les autres, une seule cusp donnerait $|b_{k,j}|r_M^k\le C$ pour tout $j$, donc $\|a_k\|\le Cr_M^{-k}$ : c'est la borne de Gauss, sans perte en $j$. La perte vient seulement de la séparation des termes d'une droite, par l'argument de mesure en $\gamma$, qui coûte $(dq/m_0)^{d/(ef)}$ où $d$ est le nombre de termes.

Augmenter $N$ raccourcit les droites dans la direction $j$. C'est ce qui remplace $W_k$ par $W_k/N$.

### 19.2 Ce qu'est l'uniformité

On note $\|\psi\|_{E}$ la norme sup de $\psi_E$ sur le disque de normalisation. L'uniformité demandée au § 18.3 est :

> **(U$_N$)** Il existe $C,m_0>0$ et, dans chaque intervalle $[N_0,2N_0]$, un $N$ tel que
> $$\mu\{\gamma\in O_L^\times : \|\psi\|_{E_{M,N,\gamma}}\le C\}\ \ge\ m_0.$$

**(B) entraîne (U$_N$), avec $m_0=1$.** L'image de toute cusp est dans le polydisque $\{|t-a|\le1,\ |u|\le r_M\}$, sur lequel (B) borne $\psi^{\mathrm{pt}}$.

Mais (B) donne déjà (A1) directement (§ 12). (U$_N$) est donc une forme affaiblie de (B) : elle ne porte que sur une famille de cusps, et seulement en mesure. Elle suffirait à exclure toute croissance au-delà de $e^{O(k\log k)}$ (§ 18.3), mais pas à obtenir (A1).

### 19.3 Trois voies, et où elles s'arrêtent

**(a) Une cible commune.** Si toutes les $E_{M,N,\gamma}$ envoyaient une flèche vers un même objet $X$, on aurait $\|\psi\|_{E}\le\|\psi_X\|$, et (U$_N$) suivrait avec $m_0=1$. La cible naturelle est
$$X=O\langle t,y,v\rangle^\dagger/(y^M-p(t-a)^{N_0}v),\qquad v\mapsto\gamma(t-a)^{N-N_0}.$$
Ce n'est pas un objet : dans $X/p$, le noyau vers $k[t]$ contient $v-g(t)$, qui n'est pas nilpotent. C'est l'obstacle du § 13.2 ($Q_N$), sous une autre forme.

**(b) Des flèches entre les $E_N$.** Une flèche $E_{M,N',\gamma'}\to E_{M,N,\gamma}$ au-dessus de $h_P^2$ envoie $t\mapsto t$ et $y\mapsto y$. Il faudrait donc $\gamma'(t-a)^{N'}=\gamma(t-a)^N$ dans $O\langle t\rangle^\dagger$, puisque $E_{M,N'}$ est sans $p$-torsion. C'est faux pour $N\neq N'$. Restreindre à l'ouvert $D(t-\bar a)$ rend $t-a$ inversible, mais efface la cusp.

**(c) Une mesure conjointe en $(\gamma,N)$.** La fonction $F(\gamma,N)=\|\psi\|_{E_{M,N,\gamma}}$ est finie partout. Avec des poids $w_N>0$ de somme $1$, on a bien $\sum_Nw_N\,\mu\{F(\cdot,N)\le C\}\to1$ quand $C$ croît. Mais cela ne borne $1-\mu\{F(\cdot,N)\le C\}$ que par $\varepsilon/w_N$, ce qui est inutile quand $w_N\to0$. On peut aussi faire varier les $N$ zéros de $H$ (§ 18), mais la dimension du paramètre croît alors avec $N$, et la perte de mesure avec elle.

### 19.4 Bilan

| | état |
|---|---|
| cusps $y^M=p\gamma(t-a)^N$ : normalisées par un disque ; conditions sur les droites $Mj+Nk=n$ | établi |
| sans compensation sur une droite, une seule cusp donne la borne de Gauss | établi |
| (B) ⟹ (U$_N$) ⟹ croissance $\le e^{O(k\log k)}$ | établi |
| (U$_N$) | **ouverte** ; c'est une forme de (B) en mesure, le long des cusps |
| cible commune, flèches entre cusps, mesure conjointe | échouent (non-objet, comme au § 13 ; aucune flèche ; poids qui tendent vers $0$) |

## 20. Relecture adverse des §§ 1–19, et corrections

*Ajout du même jour. Deux relectures adverses indépendantes, faites par la même machine dans un contexte neuf : l'une sur les §§ 1–10, l'autre sur les §§ 11–19. Chaque relecteur n'avait que le texte, sans les conclusions de l'auteur. Personne n'a encore vérifié ni la note ni les relectures.*

**Ce qui a été confirmé.**
- *Sur le site et le théorème U :*
  - les produits fibrés, les égalisateurs et le caractère cofiltrant du site (§ 1) ;
  - $H^q=R^q\lim$ (§ 2) et la suite spectrale (§ 3, avec $E_1^{0,b}=0$) ;
  - le théorème U pour $h_P^2$ et $h_P^{n+1}$ (§§ 7–8) : les courbes et les lignes épaissies sont des objets, le seul premier associé est $(v)$, et les zéros et le relèvement de Hensel sont corrects.
- *Sur les §§ 9–10 :* (R2) au § 9.1, la suite de Milnor au § 9.3, et le § 10.1 et le § 10.2 (1)–(3).
- *Sur les §§ 11–14 :*
  - les objets à paramètres ramifiés et le sup égal à la norme de Gauss sur un disque résiduel (§ 11.1) ;
  - l'échec du candidat de Frobenius (§ 11.2) ;
  - les étapes 1–2 du § 12 et l'implication (A) ⟹ (B) ;
  - $Q_N$ n'est pas un objet du site de la page, et (A) ⟺ prolongement à $Q_N$ (§ 13.2) ;
  - la semi-continuité de $N(a,\gamma)$, Baire, le lemme d'interpolation (l'exposant vrai est même $\le d/(q-1)$) et le passage aux disques de $\mathbb C_p$ (§ 14).
- *Sur les §§ 15–19 :*
  - Baire en $\gamma$ seul et la compacité (§ 15.1) ;
  - le lemme du § 16.2 et la non-réalisabilité du motif creux (§ 16.3) ;
  - le lemme de mesure et la proposition du § 17.3 ;
  - les objets $E_H$, l'isométrie $H$-adique, l'identité des chiffres et $i=\lfloor W/N\rfloor$ (§ 18) ;
  - la normalisation des cusps et (B) ⟹ (U$_N$) (§ 19) ;
  - la correction du degré de Weierstrass (§ 18.4).

**Erreurs, corrigées dans le texte.**
1. **§ 15.3 : le motif tel qu'il était écrit est exclu par le § 15.1.**
   - Tous les zéros de $P_s$ étaient dans **une** classe résiduelle. En un point $a\in O_L$ d'une autre classe de $k$, on a $|a_k(a)|=|\lambda_k|$, alors que le § 15.1 borne $a_k$ sur un voisinage de **tout** $O_L$.
   - Le motif doit donc avoir des zéros dans **chaque** classe de $k$. C'est le cas de la forme $(t^{q^F}-t)^m$ utilisée à partir du § 16. Le § 15.3 est corrigé en ce sens.
   - La majoration ponctuelle omettait aussi le facteur $|\varpi_0|$ : la base correcte est $\max(r,\eta_a,|\varpi_0|)$.
2. **§ 17.1 : le lemme du maximum et sa conséquence sont retirés.**
   - L'hypothèse « $|h|<1$ sur le tube et $\sup_{\Delta_r}|h|=1$ » est contradictoire, puisque $\Delta_r$ est un affinoïde contenu dans le tube.
   - Une courbe passant par un point où $|u|=r$ sort de $\Delta_r$.
   - Pour $k$ fini, le lieu du maximum peut ne contenir aucun point de résidu dans $k$.
   - L'alternative « sinon (A) vaut » omettait la condition $|\lambda_m|s_r^{N_m}\to0$.

**Énoncés qui disaient plus que les preuves, ramenés à ce qui est démontré.**

3. **§ 10.3.** « $E_1^{1,1}=0$ si et seulement si les obstructions sont convergentes » : seul le sens « seulement si » est démontré. Pour la réciproque, trois points manquent :
   - $B_K\to\widehat{B_K}$ n'est pas injectif en général (il peut être nul, comme au § 4) ;
   - les sections corrigées doivent former une famille naturelle ;
   - « convergent » (une propriété sur les courbes) ne vaut pas « dans l'image de $B_K$ » (une propriété sur chaque objet).

   Le slogan du § 10.2 est ramené à l'unicité. La phrase « (a) et (ii) sont deux formes d'une même question » devient une analogie, pas une équivalence.
4. **§ 6.2.** « Tout point $(a',c)$ est sur une telle courbe, ou sur une variante sur un ordre » est faux tel quel. Les courbes $y^M=p\gamma(t-a)$, avec $a\in W$ et $\gamma\in W^\times$, n'atteignent que $a'\in W+c^M/(p\gamma)$, et la « variante » peut demander un résidu hors de $k$. L'analyticité n'est établie que le long de cette famille. Le lemme 2 du § 6.1 (courbes $y^M=pH(t,y)$ par tout point) reste vrai, mais ces courbes ne sont pas des disques.
5. **§ 11.3.** « Compensations arithmétiques exclues » et « plus aucune piste propre à $k$ fini » sont faux.
   - Le § 11.1 montre seulement que le sup sur **tous** les paramètres est la norme de Gauss. Cela ne sert qu'avec une borne uniforme en $\gamma$, que l'on n'a pas.
   - $k$ fini revient au § 14.3 (interpolation) et au § 15.3.
   - La « correction au § 7.3 » est elle-même retirée.
6. **§§ 14.4–14.6.** « $\psi$ se prolonge aux petits polydisques », puis « aux complétés $\widehat Q_N$ » : ce qui est démontré, c'est seulement $\psi^{\mathrm{pt}}=\Phi$ aux points algébriques de ces polydisques qui sont sur des courbes. Le prolongement au sens du § 13.2 (naturalité pour toutes les flèches) n'est pas montré. $\widehat Q_N$ n'est objet d'aucun des deux sites. Enfin, sous (Z), l'identification ne vaut que pour $|y|<\min(R_*,r_M)$.
7. **§ 12, étapes 3–4.** La réserve de l'étape 3 (points de résidu hors de $k$) était inutile, car le sup sur **un** disque résiduel ouvert vaut déjà la norme de Gauss. La vraie lacune était à l'étape 4 : « tout point est sur une courbe » ne couvre que les résidus dans $k$, et les courbes du lemme 2 ne sont pas des disques. On la comble avec les lignes du § 6.2.
   - À $c$ fixé, $\psi^{\mathrm{pt}}(\cdot,c)$ et $\Phi(\cdot,c)$ sont dans $K(c)\langle t\rangle^\dagger$, la seconde sous (A1).
   - Elles coïncident aux points algébriques d'un disque résiduel de classe dans $k$, qui sont tous sur des courbes $E_{a,\gamma}$ avec $a,\gamma$ dans des ordres de corps résiduel $k$ (§ 11.1).
   - Elles sont donc égales partout.

   Le tableau du § 12 : « uniformité ⟺ (B) » n'avait pas de sens précis, et il est remplacé par « (B) ⟹ (A1), (A) ⟹ (B) ».
8. **§ 16.5.** « Réaliser le motif ⟺ contre-exemple à (A) » : seul le sens ⟹ est démontré.
9. **§ 13.2.** L'argument de platitude invoquait la factorialité de $W\langle t,u,h\rangle^\dagger$, qui n'est pas justifiée. On le remplace par l'argument suivant.
   - Si $pf=g\,(u^N-ph)$, alors, modulo $p$, $g\,u^N=0$ dans $k[t,u,h]$. Donc $p\mid g$, puis $f=(g/p)(u^N-ph)$, et $f$ est nul dans $Q_N$.
   - $Q_N$ est donc sans $p$-torsion. Il est intègre, car il se plonge dans $Q_{N,K}$, l'algèbre du polydisque.
   - Le § 13.2 couvre aussi (A2), alors qu'il disait « à la surconvergence près ».
10. **§ 18.2.** Il faut supposer $H$ unitaire de degré $N$ : par exemple $H=\varpi(t-a)^N$ a une réduction nulle. Pour $N=1$, on a $R^{(r)}_s=(p\gamma)^sg_{r+Ms}$, et non exactement les $g_n$. La lettre $L$ désigne à la fois le corps et l'exposant de $H^L$.
11. **§ 18.3.** Pour obtenir l'exposant $2k/(Mef)$, il faut $N\approx MW_k/k$, et non $W_k/k$ (qui donne $(1+1/M)k/(ef)$). La conclusion $e^{O(k\log k)}$ ne change pas.

**Lacunes et imprécisions signalées, non comblées.**

12. **§§ 4 et 8.1(2) : la comparaison avec De Rham est citée hors de ses hypothèses.** *(Comblée au § 21 par un calcul direct.)* « Ce complexe calcule la cohomologie de De Rham de $K\langle t\rangle^\dagger$ » renvoie à une comparaison démontrée pour les algèbres lisses **de type fini**. Pour $K\langle t\rangle^\dagger$, il faut vérifier directement que le complexe de Čech–Alexander formel $K\langle t\rangle^\dagger[[\varepsilon_1,\dots,\varepsilon_n]]$ est acyclique en tout degré. C'est probablement facile en une variable, mais ce n'est pas fait. La trivialité formelle $\varphi=\delta\Theta$ (§ 4) et la ligne « $K,0,0,\dots$ » du § 8.1(2) en dépendent.
13. *(Comblée au § 22.)* **§ 9.3.** « $J_0$ n'est pas ind-représentable, car $C/h_P^2$ est cofiltrante et non filtrante » mélange deux choses : le critère d'ind-représentabilité porte sur le caractère filtrant, et « non filtrante » n'est pas démontré. De même, « sans objet faiblement final » (§ 9.4) n'est pas démontré. Un argument de degré le donnerait : un objet faiblement final serait fini sur $R$, alors que les objets du lemme 2 atteignent des $c$ de degré arbitraire.
14. **§ 3, § 9.** $d_1$ est la somme alternée des trois faces, pas une seule restriction.
15. **§ 4(b).** « L'idéal $(\lambda_2a,\lambda_1b)$ n'est contenu dans aucun idéal propre » est faux pour $a=b=u$. L'énoncé voulu est : « contenu dans aucun $g_i^mB_K$ ». De plus, l'échec n'est montré que pour cette subdivision. Cela n'a plus d'incidence depuis le § 8.
16. **§ 7.3.** Un contre-exemple à (A) n'a pas forcément une série $\Phi$ divergente : $\Phi$ pourrait converger point par point sans fournir de section. **§ 7.2** : l'indépendance vis-à-vis de $N$ n'a pas été vérifiée, ni le traitement de la $p$-torsion de $h$.
17. **§ 1.** Le « complété faible de $B_1\otimes_WB_2$ » n'est pas défini tel quel. Il faut présenter $B_i=W\langle x\rangle^\dagger/I_i$ et prendre $W\langle x,y\rangle^\dagger/(I_1,I_2,\dots)$.
18. **Renvois.**
    - Le tableau du § 7 disait « U pour $h_P^{n+1}$ : non fait », alors que c'est fait au § 8.
    - Le renvoi du § 8.1(3) au « § 8 (a) de ce fichier » vise `calcul-droite-affine.md`.
    - Au § 9.1, la notation $J_0^n$ désigne le produit $n$-uple et entre en conflit avec les puissances d'idéaux. De plus, (R1) n'utilise pas que $P$ soit final.

**Ce qui ne change pas.** Aucune erreur ne touche le théorème U, ni la réduction de $H^2=0$ aux conditions (i) et (ii). Le statut de la trouvaille reste `candidate`. Chacune des corrections ci-dessus est elle-même vérifiée par personne.

## 21. La lacune De Rham (§ 20, point 12) : comblée

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. On démontre directement que le complexe de Čech–Alexander formel de $A=K\langle t\rangle^\dagger$ a pour cohomologie $K$ en degré $0$ et $0$ en degré $\ge1$. On n'utilise aucune comparaison générale, donc aucune hypothèse de type fini : seulement la caractéristique $0$ et le fait qu'une primitive d'une série surconvergente est surconvergente.*

### 21.1 Le complexe

On note $C^n=A[[\varepsilon_1,\dots,\varepsilon_n]]$, c'est-à-dire $\prod_{m\in\mathbb N^n}A\,\varepsilon^m$ au sens purement algébrique. On l'identifie aux fonctions formelles en les $n+1$ relevés
$$b_0=t,\qquad b_i=t+\varepsilon_1+\dots+\varepsilon_i,$$
comme sur les objets $D_m$ et $E_m^{(n)}$. La différentielle est $d=\sum_{i=0}^{n+1}(-1)^i\delta^i$, où $\delta^i$ oublie le relevé $b_i$. En coordonnées :
- **$\delta^0$** : $f\mapsto f(t+\varepsilon_1;\varepsilon_2,\dots,\varepsilon_{n+1})$, où $f(t+\varepsilon_1)=\sum_jf^{(j)}(t)\varepsilon_1^j/j!$ est le développement de Taylor formel ;
- **$\delta^i$, pour $1\le i\le n$** : $f\mapsto f(t;\dots,\varepsilon_i+\varepsilon_{i+1},\dots)$ ;
- **$\delta^{n+1}$** : $f\mapsto f(t;\varepsilon_1,\dots,\varepsilon_n)$, vue comme indépendante de $\varepsilon_{n+1}$.

### 21.2 Identification avec un complexe de barres

Soit $U=K[\partial]$, l'algèbre de polynômes en une variable, augmentée par $\partial\mapsto0$. On fait agir $U$ sur $A$ par $\partial=d/dt$.

**La bijection.** On associe à $f=\sum_mf_m\varepsilon^m\in C^n$ l'application $K$-linéaire
$$\Lambda(f) : U^{\otimes n}\to A,\qquad \partial^{m_1}\otimes\dots\otimes\partial^{m_n}\mapsto m!\,f_m,$$
avec $m!=m_1!\cdots m_n!$. C'est une bijection $C^n\cong\operatorname{Hom}_K(U^{\otimes n},A)$, car les $\partial^m$ forment une base et $m!$ est inversible en caractéristique $0$.

On a $\Lambda(f)(\partial^{m})=(\partial_{\varepsilon}^{m}f)|_{\varepsilon=0}$. On vérifie face par face :
- **$\delta^0$.** On a $\partial_{\varepsilon_1}^{a}\,f(t+\varepsilon_1;\dots)|_{\varepsilon_1=0}=\partial^{a}\bigl(f(t;\dots)\bigr)$. Donc $\Lambda(\delta^0f)(x_1\otimes\dots\otimes x_{n+1})=x_1\cdot\Lambda(f)(x_2\otimes\dots\otimes x_{n+1})$, ce qui correspond à l'action de $U$ sur $A$.
- **$\delta^i$, pour $1\le i\le n$.** Pour $g$ fonction de $\varepsilon_i+\varepsilon_{i+1}$, on a $\partial_{\varepsilon_i}^a\partial_{\varepsilon_{i+1}}^bg|_0=\partial^{a+b}g|_0$. Donc $\Lambda(\delta^if)(\dots,x_i\otimes x_{i+1},\dots)=\Lambda(f)(\dots,x_ix_{i+1},\dots)$, ce qui correspond au produit de $U$.
- **$\delta^{n+1}$.** Une fonction indépendante de $\varepsilon_{n+1}$ s'annule sous $\partial_{\varepsilon_{n+1}}^{b}$ dès que $b\ge1$. Donc $\Lambda(\delta^{n+1}f)(x_1\otimes\dots\otimes x_{n+1})=\Lambda(f)(x_1\otimes\dots\otimes x_n)\,\epsilon(x_{n+1})$, ce qui correspond à l'augmentation.

Avec les signes $(-1)^i$, $\Lambda$ identifie $(C^\bullet,d)$ au complexe $\operatorname{Hom}_U(\mathrm{Bar}_\bullet(U),A)=\operatorname{Hom}_K(U^{\otimes\bullet},A)$. C'est le complexe de barres non normalisé de la résolution libre standard de $K$ comme $U$-module. Donc
$$H^n(C^\bullet)=\operatorname{Ext}^n_U(K,A).$$

### 21.3 Le calcul

$U=K[\partial]$ est principal, et $0\to U\xrightarrow{\ \cdot\partial\ }U\to K\to0$ est une résolution libre de $K$. Donc :
- $\operatorname{Ext}^0_U(K,A)=\ker(d/dt)$ ;
- $\operatorname{Ext}^1_U(K,A)=A/(d/dt)A$ ;
- $\operatorname{Ext}^{\ge2}=0$.

Pour $A=K\langle t\rangle^\dagger$, on a $\ker(d/dt)=K$, puisque la caractéristique est $0$.

**$d/dt$ est surjective.** Soit $f=\sum_ma_mt^m$ avec $|a_m|\le C\rho^{-m}$ et $\rho>1$. Sa primitive $F=\sum_ma_mt^{m+1}/(m+1)$ vérifie $|a_m/(m+1)|\le(m+1)C\rho^{-m}\le C'\rho'^{-(m+1)}$ pour tout $1<\rho'<\rho$. Elle est donc dans $K\langle t\rangle^\dagger$.

**Conclusion.** $H^0=K$ et $H^n=0$ pour $n\ge1$.

### 21.4 Conséquences et vérification

- **La trivialité formelle $\varphi=\delta\Theta$ du § 4 est acquise**, comme la ligne « $K,0,0,\dots$ » du § 8.1(2). Elles ne reposent plus sur une comparaison citée hors de ses hypothèses.
- **Vérification sur $\mathbb G_m$.** Le même calcul pour $A=K\langle t,t^{-1}\rangle^\dagger$ donne $\operatorname{Ext}^1=A/(d/dt)A=K\cdot t^{-1}$. C'est bien $H^1_{\mathrm{MW}}(\mathbb G_m)$, en accord avec `calcul-droite-affine.md`.
- **Ce que ce calcul ne couvre pas.** Il porte seulement sur le complexe **formel**, c'est-à-dire sur la ligne $b=0$ restreinte aux objets infinitésimaux. Il ne dit rien de l'analyticité (a) ni de $E_1^{1,1}$.

## 22. Les lacunes « non filtrante » et « faiblement final » (§ 20, point 13) : comblées

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. Les deux énoncés du § 9.3–9.4 sont démontrés ; au § 9.3, la raison donnée est remplacée. Les preuves utilisent un seul fait de Monsky–Washnitzer, dont nous n'avons pas relu l'énoncé et que nous n'avons pas localisé par numéro ; il est démontré au § 23 à partir de résultats localisés :*

> **(MW)** Soit $B$ faiblement complète, de type fini sur $W$, munie d'un morphisme $W\langle t\rangle^\dagger_g\to B$. Si $B/pB$ est fini sur $k[t]_g$, alors $B$ est fini sur $W\langle t\rangle^\dagger_g$.

On rappelle la convention (H1) : une flèche $T\to S$ de $C$ est un carré commutatif au-dessus d'une inclusion d'ouverts $U_{0,T}\subset U_{0,S}$. Elle correspond à un morphisme d'anneaux $B_S\to B_T$ compatible à $A_{0,S}\to A_{0,T}$. Dans $C/h_P^2$, ce morphisme envoie de plus $b_0\mapsto b_0$ et $u\mapsto u$.

### 22.1 Lemme : $u$ est entier sur $W\langle t\rangle^\dagger_g$

Soit $S$ un objet de $C/h_P^2$ au-dessus de $U_{0,S}=D(g)$.

**$B_S/p$ est fini sur $A_0=k[t]_g$.**
- Le noyau $J$ de $B_S/p\to A_0$ est nilpotent ($J^r=0$) et de type fini, puisque $B_S/p$ est noethérien.
- Chaque $J^i/J^{i+1}$ est un $B_S/p$-module de type fini tué par $J$, donc un $A_0$-module de type fini.
- $B_S/p$ est donc fini sur $A_0$, via $t\mapsto b_0$. En effet, $g(b_0)$ est inversible modulo le nilpotent $J$, donc inversible dans $B_S/p$.

**Conclusion.** $g(b_0)$ est inversible dans $B_S$ : il l'est modulo $p$, et $1+pB_S$ est formé d'unités dans une algèbre faiblement complète. Par (MW), $B_S$ est fini sur $W\langle t\rangle^\dagger_g$. En particulier, $u_S$ annule un polynôme unitaire
$$Q(X)=X^d+c_1(t)X^{d-1}+\dots+c_d(t),\qquad c_i\in W\langle t\rangle^\dagger_g.\qquad\square$$

### 22.2 Un objet qui n'a de flèche vers aucun objet au-dessus d'un ouvert contenant $0$

On pose
$$T_1=\Bigl(D(t),\ B_1=W\langle t,s,w\rangle^\dagger/(ts-1,\ w^2-ps),\ b_0=t,\ u=w\Bigr),$$
c'est-à-dire $W\langle t,t^{-1}\rangle^\dagger[w]/(w^2-p\,t^{-1})$ ; sous la première forme, c'est un quotient d'une algèbre w.c.f.g., et la liberté de base $1,w$ résulte de la division du § 24.2. *(Corrigé au § 26, point 9.)*

**C'est un objet.** Modulo $p$, on obtient $k[t,t^{-1}][w]/(w^2)$, et le noyau $(w)$ est nilpotent. De plus, $B_1$ est libre de base $1,w$ sur $W\langle t,t^{-1}\rangle^\dagger$.

**Proposition.** Il n'existe aucune flèche $T_1\to S$ dans $C/h_P^2$ avec $0\in U_{0,S}$.

*Preuve.*
- *Hypothèses.* On suppose qu'il existe une telle flèche. Comme $D(t)\subset U_{0,S}\ni0$, on a nécessairement $U_{0,S}=\mathbb A^1$, donc $W\langle t\rangle^\dagger_g=W\langle t\rangle^\dagger$, qui s'injecte dans $W\langle t,t^{-1}\rangle^\dagger$ par le développement de Laurent. *(Corrigé au § 26, point 8.)* Le morphisme $B_S\to B_1$ envoie $b_{0,S}\mapsto t$ et $u_S\mapsto w$, et il commute à l'évaluation des séries surconvergentes en $b_0$ : la queue $\sum_{i\ge N}a_it^i$ est dans $p^{m(N)}W\langle t\rangle^\dagger$ avec $m(N)\to\infty$, et $\bigcap_m p^mB_1=0$ (Krull : $B_1$ est noethérien et $p$ est dans son radical de Jacobson). *(Corrigé au § 26, point 7.)* Par le § 22.1, $Q(w)=0$ dans $B_1$.
- *Séparation des parties paire et impaire.* On écrit $Q(w)=A(t)+wB(t)$ dans la base $1,w$, en utilisant $w^2=p/t$. Le terme dominant $w^d$ tombe :
  - dans $A$ si $d$ est pair, avec la contribution $(p/t)^{d/2}$ ;
  - dans $B$ si $d$ est impair, avec la contribution $(p/t)^{(d-1)/2}$.
- *Cas $d$ pair.* On multiplie $A=0$ par $t^{d/2}$ :
$$\sum_{0\le j\le d/2}c_{d-2j}(t)\,p^{j}\,t^{d/2-j}=0,\qquad c_0=1.$$
C'est une identité dans $W\langle t\rangle^\dagger_g$, qui s'injecte dans $W\langle t,t^{-1}\rangle^\dagger_g$. Comme $g(0)$ est une unité de $W$, on peut évaluer en $t=0$. Seul le terme $j=d/2$ survit, et l'on obtient $p^{d/2}=0$, ce qui est absurde.
- *Cas $d$ impair.* Le même calcul sur $B=0$, multiplié par $t^{(d-1)/2}$, donne $p^{(d-1)/2}=0$. $\square$

### 22.3 $C/h_P^2$ n'est pas filtrante, et $J_0$ n'est pas ind-représentable

On note $T_2=(\mathbb A^1,W\langle t\rangle^\dagger,b_0=t,u=0)$, la diagonale.

**Pas de but commun.** Un but commun $S$ à $T_1$ et $T_2$ devrait vérifier $U_{0,S}\supset\mathbb A^1\ni0$, ce que la proposition du § 22.2 interdit. La catégorie $C/h_P^2$ n'est donc **pas filtrante**.

**Conséquence.** Un préfaisceau est ind-représentable si et seulement si sa catégorie d'éléments est filtrante et essentiellement petite (SGA 4, exposé I, théorème 8.3.3, (i) ⇔ (ii), vérifié le 26 décembre 2026 dans l'édition recomposée de l'exposé I, version 71766d9 du 30 juillet 2024 ; la catégorie d'éléments y est notée $C/F$, 8.3.2). Seul le sens (i) ⇒ (ii) sert ici. La catégorie d'éléments de $h_P^2$ sur $C$, comme celle de $J_0$ sur $C/P$, est $C/h_P^2$. **Ni $h_P^2$ ni $J_0$ ne sont donc ind-représentables.**

**Correction au § 9.3.** Le texte donnait pour raison le caractère cofiltrant, qui n'a rien à voir avec la question. La raison est celle-ci : l'absence de but commun, qui tient à ce que $u$ est entier sur $W\langle t\rangle^\dagger_g$ alors que $w^2=p/t$ a un pôle en $0$.

### 22.4 Pas d'objet faiblement final, même au-dessus d'un ouvert fixé

**Sur toute la catégorie.** Un objet faiblement final $S$ de $C/h_P^2$ recevrait des flèches de $T_1$ et de $T_2$. Il n'en existe donc pas (§ 22.3).

**Au-dessus d'un ouvert fixé.** On restreint aux objets au-dessus de $\mathbb A^1$, et l'on suppose que $S$ y est faiblement final.
- Soit $d$ le degré de $Q$ (§ 22.1). On prend $c$ algébrique sur $K$, de degré $>d$, **dans l'idéal maximal** de $\mathcal O_{K(c)}$, par exemple $c=p^{1/(d+1)}$ (Eisenstein) ; il faut $\bar c=0$ pour que $b_1=t+c$ relève $t$ (§ 6.2). *(Corrigé au § 26, point 1.)* On note $T_c=(\mathbb A^1,W[c]\langle t\rangle^\dagger,b_0=t,u=c)$, la ligne du § 6.2.
- Une flèche $T_c\to S$ envoie $u_S\mapsto c$. On a donc $Q(c)=\sum_ic_i(t)c^{d-i}=0$ dans $K(c)\langle t\rangle^\dagger$.
- En évaluant en $t=0$, on trouve que $c$ annule un polynôme unitaire de degré $d$ à coefficients dans $W$. C'est absurde.

C'est l'argument de degré que proposait la relecture.

### 22.5 Remarque : au-dessus d'un ouvert fixé, des buts communs existent (esquisse)

Pour mémoire, la non-filtrance vient du changement d'ouvert, et pas seulement de la nilpotence. Soient $T_1,T_2$ deux objets au-dessus du **même** ouvert $D(f)$.
- *La construction.* On prend pour $R$ l'image de $W\langle t,w\rangle^\dagger_f$ dans $B_1\times B_2$, par $t\mapsto(b_0,b_0)$ et $w\mapsto(u_1,u_2)$.
- *$R$ est un objet.* Par (MW), $B_1\times B_2$ est fini sur $W\langle t\rangle^\dagger_f$, donc sur $R$, qui est noethérien. Par Artin–Rees, $R\cap p^nB\subset p^{n-c}R$. Donc $w^{N(c+1)}\in p^{c+1}(B_1\times B_2)\cap R\subset pR$, et $R$ est un objet.
- *Conséquences.* $R$ reçoit des flèches de $T_1$ et de $T_2$. Le même argument, appliqué à l'image de $W\langle t,w\rangle^\dagger_f$ dans $B_T$, coégalise deux flèches parallèles $T'\rightrightarrows T$, puisque cette image est contenue dans l'égalisateur.
- *Statut.* Les sous-catégories à ouvert fixé seraient ainsi filtrantes. Nous ne l'utilisons pas, et nous ne l'avons pas vérifié en détail.

### 22.6 Bilan

| | état |
|---|---|
| $u$ entier sur $W\langle t\rangle^\dagger_g$ (§ 22.1) | établi, sous (MW) (démontré au § 23) |
| $T_1$ n'a de flèche vers aucun objet au-dessus d'un ouvert contenant $0$ | établi, sous (MW) |
| $C/h_P^2$ non filtrante ; $h_P^2$ et $J_0$ non ind-représentables | établi, sous (MW) et SGA 4 I 8.3.3 |
| pas d'objet faiblement final, ni globalement ni au-dessus de $\mathbb A^1$ | établi, sous (MW) |
| filtrance des sous-catégories à ouvert fixé | esquissé, non utilisé |

## 23. Le lemme (MW) du § 22 : non localisé dans Monsky–Washnitzer, démontré à partir de résultats localisés

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.*

### 23.1 Ce qui a été cherché

- **Monsky–Washnitzer, *Formal cohomology I*** (Ann. of Math. 88, 1968, p. 181–217). L'article n'est pas en accès libre ; nous ne l'avons pas lu. Le numéro de l'énoncé y reste **non localisé**.
- **M. van der Put, *The cohomology of Monsky and Washnitzer*** (Mém. SMF 23, 1986, p. 33–59), lu dans le scan de numdam. On y trouve :
  - (2.1), la définition des algèbres faiblement complètes de type fini (« w.c.f.g. ») ;
  - (2.2) : « $R\langle x_1,\dots,x_n\rangle^\dagger$ satisfies Weierstrass' preparation and division ». La forme précise n'est pas donnée. Il en déduit que ces anneaux sont noethériens.
  - (2.4.1), l'approximation d'Artin.
  - **Aucun critère de finitude** du type (MW).
- **B. Lazda, *Notes on Monsky–Washnitzer cohomology*** (notes de cours, université de Padoue), lues. On y trouve :
  - Théorème 3.2 : $W_n=R\langle x_1,\dots,x_n\rangle^\dagger$ est noethérien. La preuve renvoie à Fulton, *A note on weakly complete algebras*, Bull. AMS 75 (1969), p. 591–593, non lu.
  - **Lemme 5.2** : « Suppose $f\colon A\to B$ is a map between WCFG $R$-algebras, which is surjective mod $p$. Then $f$ is surjective. » La preuve est faite par division de Weierstrass.
  - Pas non plus de critère de finitude.
- Les notes de Kedlaya (*Weil cohomology*, chapitre 13) et quatre prépublications arXiv qui citent Monsky–Washnitzer : rien de plus.

### 23.2 Preuve de (MW) à partir de ces résultats

**Énoncé.** Soient $A$ et $B$ des algèbres w.c.f.g. sur $W$, et $A\to B$ un morphisme tel que $B/pB$ soit fini sur $A/pA$. Alors $B$ est un $A$-module fini.

Au § 22.1, on l'applique à $A=W\langle t\rangle^\dagger_g=W\langle t,s\rangle^\dagger/(sg-1)$.

**Ce qu'on utilise :**
- (N) : les algèbres w.c.f.g. sont noethériennes (van der Put (2.2), sur un anneau de valuation discrète complet quelconque ; Lazda, th. 3.2). Lazda suppose $k$ fini, mais la preuve de son lemme 5.2 n'utilise que la division de Weierstrass et vaut pour $k$ parfait quelconque. *(Corrigé au § 26, point 6.)* ;
- (S) : le lemme 5.2 de Lazda ;
- (D) : la division de Weierstrass dans $T\langle y\rangle^\dagger$, avec $T$ un $W\langle x_1,\dots,x_n\rangle^\dagger$ (ici $R=W$), par un élément $y$-distingué. On entend « $y$-distingué » au sens usuel : le coefficient de $y^d$ est une unité de norme maximale, et ceux de $y^\nu$, $\nu>d$, sont de norme strictement plus petite. C'est la forme que nous prêtons à van der Put (2.2), qui ne la précise pas. *(Vérifié au § 24 : la forme n'est pas chez van der Put ; elle est chez Grosse-Klönne, § 1.3 (i), sur un corps, et le passage à $W$ est démontré au § 24.2.)*
- Artin–Rees.

*Preuve.*
- *Mise en place.* On relève des générateurs du $A/p$-module $B/p$ en $b_1,\dots,b_m\in B$. Le morphisme $A\langle y_1,\dots,y_m\rangle^\dagger\to B$, $y_i\mapsto b_i$, est surjectif modulo $p$, donc surjectif par (S).
- *Récurrence.* On démontre donc, par récurrence sur $m$, l'énoncé suivant : *si $A\langle y_1,\dots,y_m\rangle^\dagger\to B$ est surjectif et $B/p$ fini sur $A/p$, alors $B$ est fini sur $A$.* Pour $m=0$, $B$ est un quotient de $A$.
- *L'élément distingué.* On note $b_m$ l'image de $y_m$, et $A_{m-1}$ celle de $A\langle y_1,\dots,y_{m-1}\rangle^\dagger$. $b_m$ est entier modulo $p$ sur $A/p$ : il existe $P\in A[X]$ unitaire, de degré $d$, avec $P(b_m)=p\,c$, $c\in B$. On écrit $c$ comme l'image de $r\in A\langle y_1,\dots,y_m\rangle^\dagger$. L'élément $F=P(y_m)-p\,r$ s'annule dans $B$.
- *Division de Weierstrass.*
  - On présente $A\langle y_1,\dots,y_{m-1}\rangle^\dagger$ comme quotient d'un $T=R\langle x,y_1,\dots,y_{m-1}\rangle^\dagger$, et l'on relève $F$ en $\tilde F\in T\langle y_m\rangle^\dagger$, de la même forme.
  - Le coefficient de $y_m^d$ est $1-p(\dots)$. C'est une unité, car $1+pT$ est formé d'unités. Les coefficients d'indice $>d$ sont dans $pT$. $\tilde F$ est donc $y_m$-distingué de degré $d$.
  - Par (D), $T\langle y_m\rangle^\dagger/(\tilde F)$ est engendré sur $T$ par $1,\dots,y_m^{d-1}$.
  - Donc **$B$ est engendré sur $A_{m-1}$ par $1,b_m,\dots,b_m^{d-1}$**.
- *Retour à l'hypothèse de récurrence.*
  - $A_{m-1}$ est noethérien par (N), et $B$ est fini sur $A_{m-1}$. Artin–Rees donne un $c$ tel que $p^{c+1}B\cap A_{m-1}\subset pA_{m-1}$.
  - $B/p^{c+1}B$ est fini sur $A$. En effet, ses gradués $p^iB/p^{i+1}B$ sont des quotients de $B/pB$.
  - $A$ est noethérien, donc le sous-module $A_{m-1}/(p^{c+1}B\cap A_{m-1})$ est fini sur $A$, et son quotient $A_{m-1}/pA_{m-1}$ aussi.
- *Conclusion.* $A\langle y_1,\dots,y_{m-1}\rangle^\dagger\to A_{m-1}$ est surjectif. Par récurrence, $A_{m-1}$ est fini sur $A$, donc $B$ aussi. $\square$

### 23.3 Bilan

| | état |
|---|---|
| numéro de (MW) dans *Formal cohomology I* | **non localisé** (article non lu) |
| (MW) lui-même | **démontré** (§ 23.2) à partir de (N), (S), (D) et Artin–Rees, localisés chez van der Put (2.2) et Lazda (th. 3.2, lemme 5.2) ; (D) est démontrée sur $W$ au § 24.2 |
| unités $1+pB$ (§ 22.1) | $1+pz$ est inversible dans $W\langle z\rangle^\dagger$, d'inverse $\sum(-pz)^n$ ; on applique $z\mapsto x$ (même argument que le lemme 1 d'arXiv math/0510316) |
| conclusions du § 22 | ne dépendent plus d'un énoncé non localisé ; voir § 24.3 et § 26 |

## 24. La division de Weierstrass (D) du § 23 : vérifiée

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.*

### 24.1 Ce que dit van der Put, et ce qu'il ne dit pas

**Chez van der Put.** Le texte de (2.2), relu dans le scan de numdam, se réduit à :

> « (2.2) Proposition. $R\langle x_1,\dots,x_n\rangle^\dagger$ satisfies Weierstrass' preparation and division. The proof of (2.2) contains no surprises. »

Il ne donne ni définition d'élément distingué, ni énoncé de la division. **La forme que le § 23 lui prêtait ne s'y trouve pas.** On ne peut donc pas le citer pour (D) sous cette forme.

**Énoncé précis localisé.** On le trouve chez E. Grosse-Klönne, *Rigid analytic spaces with overconvergent structure sheaf* (J. reine angew. Math. 519, 2000 ; lu sur arXiv:1408.3329, § 1.3). L'auteur l'attribue à U. Güntzer, *Modellringe in der nichtarchimedischen Funktionentheorie*, Indag. Math. 29 (1967), p. 334–342 (= Proc. KNAW, sér. A, 70 ; DOI 10.1016/S1385-7258(67)50047-1 ; Zbl 0146.31502). La notice a été localisée le 26 décembre 2026 ; le texte, dans l'archive libre d'Elsevier, n'a pas pu être téléchargé d'ici, et nous ne l'avons pas lu. Grosse-Klönne se place sur un corps valué complet $k$, avec $W_n=k\langle Y_1,\dots,Y_n\rangle^\dagger$ muni de la norme de Gauss :

> « A power series $g=\sum_m g_m(Y_1,\dots,Y_{n-1})Y_n^m\in W_n$ is called $Y_n$-distinguished of degree $k$ if $g_k$ is a unit in $W_{n-1}$ and $|g|=|g_k|>|g_m|$ for all $m>k$. […] (i) Let $g\in W_n$ be $Y_n$-distinguished of degree $k$. For all $f\in W_n$ there exist unique elements $q\in W_n$, $r\in W_{n-1}[Y_n]$ with $\deg(r)<k$ and $f=gq+r$. »

**Le cadre diffère.** L'énoncé est sur le corps $K$, alors que le § 23 utilise la division sur $T=W\langle x\rangle^\dagger$. Il faut passer de l'un à l'autre (§ 24.2).

### 24.2 De $K$ à $W$

On garde les notations du § 23.2 : $T=W\langle x_1,\dots,x_N\rangle^\dagger$, et
$$\tilde F=\sum_m g_m\,y^m\in T\langle y\rangle^\dagger,\qquad g_d=1-p\,r_d,\qquad g_m\in pT\ (m>d),$$
$\tilde F$ étant unitaire de degré $d$ modulo $p$.

**Énoncé.** Tout $f\in T\langle y\rangle^\dagger$ s'écrit $f=\tilde F q+r$, avec $q\in T\langle y\rangle^\dagger$ et $r\in T[y]$ de degré $<d$.

*Preuve.*
- *$\tilde F$ est distingué au sens de Grosse-Klönne dans $K\langle x,y\rangle^\dagger$.*
  - $g_d$ est une unité de $T$, car $1+pT$ est formé d'unités (§ 22.1), donc une unité de $K\langle x\rangle^\dagger$.
  - On a $|g_d|=1$, puisque $g_d\equiv1\pmod p$.
  - On a $|g_m|\le1$ pour tout $m$, et $|g_m|\le|p|<1$ pour $m>d$.
  - Donc $|\tilde F|=|g_d|>|g_m|$ pour $m>d$.
- *Division sur $K$.* Par 1.3 (i), on a $f=\tilde F q+r$ avec $q\in K\langle x,y\rangle^\dagger$, $r\in K\langle x\rangle^\dagger[y]$ et $\deg r<d$. Comme $K\langle x,y\rangle^\dagger=W\langle x,y\rangle^\dagger[1/p]$, il existe un plus petit $c\ge0$ tel que $p^cq$ et $p^cr$ soient entiers.
- *Les dénominateurs disparaissent.* Si $c>0$, on réduit $p^cf=\tilde F\,(p^cq)+p^cr$ modulo $p$, dans $W\langle x,y\rangle^\dagger/p=k[x,y]$. On obtient $0=\bar P\,\overline{p^cq}+\overline{p^cr}$, avec $\bar P$ unitaire de degré $d$ en $y$ et $\deg\overline{p^cr}<d$. L'unicité de la division euclidienne par un polynôme unitaire dans $k[x][y]$ donne $\overline{p^cq}=\overline{p^cr}=0$. On utilise que la réduction $W\langle x,y\rangle^\dagger\to k[x,y]$ se fait coefficient par coefficient, avec pour noyau $p\,W\langle x,y\rangle^\dagger$ : si $p$ divise tous les coefficients, $f/p$ reste surconvergente. On utilise aussi $K\langle x,y\rangle^\dagger=W\langle x,y\rangle^\dagger[1/p]$, car les coefficients d'une série surconvergente sont bornés. *(Corrigé au § 26, point 11.)* Donc $p^{c-1}q$ et $p^{c-1}r$ sont entiers, ce qui contredit la minimalité de $c$.
- *Conclusion.* $c=0$, et $q$ et $r$ sont entiers : ce sont des séries surconvergentes à coefficients dans $W$, c'est-à-dire des éléments de $W\langle x,y\rangle^\dagger$, resp. de $T[y]$. $\square$

C'est exactement ce dont le § 23.2 a besoin : $T\langle y\rangle^\dagger/(\tilde F)$ est engendré sur $T$ par $1,y,\dots,y^{d-1}$. Le § 23 s'appuyait sur le texte de van der Put pour la noethérianité (N), et c'est le seul usage de (2.2) que nous gardons.

### 24.3 Bilan

| | état |
|---|---|
| forme précise de (D) chez van der Put (2.2) | **absente** : l'énoncé y est nu |
| (D) sur un corps | localisée : Grosse-Klönne, § 1.3 (i), qui l'attribue à Güntzer (non lu) |
| (D) sur $W$, sous la forme utilisée au § 23.2 | **démontrée** (§ 24.2) à partir de la précédente |
| (MW), donc § 22 | ne reposent plus que sur des énoncés localisés et lus : van der Put (2.2) pour (N), Lazda (lemme 5.2), Grosse-Klönne (§ 1.3 (i)), Artin–Rees et SGA 4 I 8.3.3. Les preuves de (N) (Fulton) et de la division (Güntzer) n'ont pas été lues. *(Corrigé au § 26, point 5.)* |

## 25. Le théorème de finitude et le lemme de Poincaré surconvergent de `calcul-droite-affine.md` : localisés, ou démontrés

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.*

`calcul-droite-affine.md` (§§ 5, 7 et 10.2) s'appuie sur deux énoncés attribués à Monsky–Washnitzer, *Formal cohomology I*, et sur l'acyclicité de Tate, attribuée à Grosse-Klönne. *(Corrigé au § 26, point 10.)* Nous n'avons pas pu lire cet article (§ 23.1). Voici où en est chacun.

### 25.1 Le « théorème de finitude » (§ 5, étape 1)

**C'est le lemme (MW)**, démontré au § 23 (avec la division du § 24). Le § 5 en tire de plus que $B''$ est engendré sur $R$ par les monômes $y^\alpha$, $\alpha_i<M$. Il y a deux façons de le voir :
- par (MW), $B''$ est un $R$-module fini. Ces monômes engendrent $B''/p=A_0[y]/(y^M)$, et $p$ est dans le radical de Jacobson de $R$, puisque $1+pR$ est formé d'unités. Nakayama conclut ;
- ~~ou directement, en appliquant $r$ fois le § 24.2~~ : retiré, car $H_i$ dépend de toutes les $y_j$ et l'itération ne se fait pas telle quelle. *(Corrigé au § 26, point 2.)*

### 25.2 Le lemme de Poincaré surconvergent sur $\mathbb A^n$ (§ 7)

**Énoncé.** Le complexe de de Rham $\Omega^\bullet$ de $K\langle x_1,\dots,x_n\rangle^\dagger$ est acyclique en degrés $\ge1$, et $H^0=K$.

**Dans la littérature lue.**
- Kedlaya, *Weil cohomology*, chapitre 13, preuve du théorème 13.1.11. Il esquisse, sous le nom de « form of the Poincaré lemma », l'isomorphisme $H^i_{\mathrm{MW}}(X)\simeq H^i_{\mathrm{MW}}(X\times\mathbb A^1)$, attribué à Monsky–Washnitzer. Avec $X$ un point, on obtient l'énoncé par récurrence. Ce n'est qu'une esquisse, sans numéro propre.
- Grosse-Klönne (arXiv:1408.3329), preuve du lemme 4.7 : « In this case $\Omega^\bullet_X(X)$ is acyclic in positive degrees ». Le cas visé y est l'espace affine analytique entier, pas le polydisque surconvergent : ce passage ne s'applique donc pas.

**Preuve directe.** Elle reprend le § 21 dans le cas sans $\varepsilon$.
- *Le cas homogène.* Soit $\omega$ une $k$-forme, $k\ge1$, à coefficients polynomiaux homogènes de degré $m$. Soit $E=\sum x_i\partial_i$ le champ d'Euler. Sa dérivée de Lie vérifie $L_E\,\omega=(m+k)\,\omega$, et la formule de Cartan donne $L_E=d\,\iota_E+\iota_E\,d$. Si $d\omega=0$, alors $\omega=d\bigl(\iota_E\omega/(m+k)\bigr)$.
- *Le cas général.* Une forme fermée $\omega$ à coefficients dans $K\langle x\rangle^\dagger$ est la somme de ses composantes homogènes $\omega_m$. Chacune est fermée, car $d$ préserve le degré total en $x$ augmenté du degré de la forme. On pose
$$\eta=\sum_m\frac{\iota_E\,\omega_m}{m+k}.$$
- *Surconvergence.* Si les coefficients de $\omega$ vérifient $|c_\alpha|\le C\rho^{|\alpha|}$ avec $\rho<1$, ceux de $\eta$ vérifient $|c'_\beta|\le C\,(|\beta|+k)\,\rho^{|\beta|-1}$, puisque le dénominateur est $m+k=|\beta|+k-1$ et $|1/N|_p\le N$. *(Corrigé au § 26, point 3.)* On a $(|\beta|+k)\rho^{|\beta|}\le C'\rho'^{|\beta|}$ pour tout $\rho'\in(\rho,1)$. Donc $\eta$ est surconvergente, et $d\eta=\omega$.
- *Degré $0$.* $df=0$ force $m\,f_m=0$ pour $m\ge1$, donc $f$ est constante. $\square$

Le cas $n=1$ est celui du § 2 de `calcul-droite-affine.md` et du § 21 : une série surconvergente a une primitive surconvergente.

### 25.3 L'acyclicité de Tate pour les algèbres dagger (§ 1)

Le champ `settle` (i) de la trouvaille `7-noninfinitesimal-site` la citait de Grosse-Klönne « cité, non lu ». Elle est maintenant lue : c'est la **proposition 2.6** de Grosse-Klönne (arXiv:1408.3329) :

> « Let A be a dagger algebra and M an A-module. Every finite covering $X=\mathrm{Sp}(A)=\cup_{i=1}^n U_i$ by affinoid subdomains […] is acyclic for the presheaf $U\mapsto\mathcal O_X(U)\otimes_A M$. »

### 25.4 Bilan

| énoncé utilisé dans `calcul-droite-affine.md` | état |
|---|---|
| finitude (§ 5) | démontrée (§§ 23–24, 25.1) ; numéro dans Monsky–Washnitzer non localisé |
| lemme de Poincaré surconvergent sur $\mathbb A^n$ (§ 7) | démontré (§ 25.2) ; esquissé chez Kedlaya (preuve du th. 13.1.11) ; numéro dans Monsky–Washnitzer non localisé |
| acyclicité de Tate dagger (§ 1) | localisée et lue : Grosse-Klönne, prop. 2.6 |

## 26. Relecture adverse des §§ 22–25

*Même jour. La relecture est faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide un résultat annoncé.** Les corrections ont été faites sur place, chacune marquée « Corrigé au § 26, point n ».

1. **§ 22.4, lacune réelle.**
   - Pour que la ligne $T_c$ soit dans $C/h_P^2$, il faut $\bar c=0$. Le renvoi au § 11.1, qui porte sur des unités, donnait des $c$ qui ne conviennent pas.
   - On prend maintenant $c$ dans l'idéal maximal, par exemple $c=p^{1/(d+1)}$, avec renvoi au § 6.2.
   - L'argument de degré reste valable.
2. **§ 25.1, seconde voie : retirée.**
   - Les $H_i$ dépendent de toutes les variables, donc l'itération du § 24.2 ne se fait pas telle quelle.
   - Il faudrait de plus le relèvement du § 23.2, puisque $R$ est un quotient.
   - La première voie, par (MW) puis Nakayama, suffit.
3. **§ 25.2.** Le dénominateur est $|\beta|+k-1$, pas $|\beta|$ : l'estimation devient $C(|\beta|+k)\rho^{|\beta|-1}$. La conclusion ne change pas.
4. **§ 23.3.** Le bilan disait la forme de (D) supposée ; elle est démontrée au § 24.2.
5. **§§ 23.3, 24.3.** « Localisés et lus » vaut pour les énoncés. Les preuves de la noethérianité (Fulton) et de la division (Güntzer) n'ont pas été lues.
6. **§ 23.2.** Lazda suppose $k$ fini. Le lemme 5.2 n'en dépend pas, et van der Put travaille sur un anneau de valuation discrète complet quelconque.
7. **§ 22.2.** Que $B_S\to B_1$ commute à l'évaluation des séries surconvergentes en $b_0$ est maintenant justifié par Krull. On écrit $b_{0,S}\mapsto t$. Le même fait sert à la coégalisation du § 22.5.
8. **§ 22.2.** $U_{0,S}$ est nécessairement $\mathbb A^1$, ce qui simplifie l'injection utilisée.
9. **§ 22.2.** $T_1$ est présenté comme quotient $W\langle t,s,w\rangle^\dagger/(ts-1,w^2-ps)$, ce qui rend la faible complétude évidente. Sa base $1,w$ vient du § 24.2.
10. **§ 25.** L'acyclicité de Tate est attribuée à Grosse-Klönne, pas à Monsky–Washnitzer. On précise aussi le renvoi à `settle` (i).
11. **§ 24.2.** On précise ce qui est utilisé : la réduction coefficient par coefficient, et $K\langle x,y\rangle^\dagger=W\langle x,y\rangle^\dagger[1/p]$.
12. **§ 23.3.** Les unités $1+pB$ sont justifiées directement par $\sum(-pz)^n$.
13. **§ 23.2.** Notation : $R=W$. On supprime la phrase vague « le cas complet est classique ».

**Ce que la relecture confirme.**
- § 22.1 : l'astuce du déterminant.
- § 22.2 : la séparation paire et impaire, et l'évaluation en $0$, cas $d=0$ compris.
- § 22.3 : la conformité de SGA 4 I 8.3.3 et de la convention de 8.3.2, et l'identification $(C/P)/J_0\simeq C/h_P^2$.
- § 22.5 : l'esquisse.
- § 23.2 : la récurrence, y compris quand $r$ contient $y_m$, et l'étape d'Artin–Rees.
- § 24 : la citation de Grosse-Klönne 1.3, et l'argument du $c$ minimal.
- § 25.1 : la première voie.
- § 25.2 : l'argument d'Euler–Cartan.
- Les citations de Kedlaya (th. 13.1.11), de Grosse-Klönne (lemme 4.7 et prop. 2.6) et de van der Put (2.2).

## 27. La condition (ii) sur un ouvert fixé : réduction à un $\lim^1$ explicite

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. **La condition (ii) n'est toujours pas établie.** Les §§ 9–10 ont donné l'unicité et la trivialité formelle. On calcule ici exactement le $H^1$ de la sous-catégorie à ouvert fixé $C'_U$ de $C'=C/h_P^2$, but d'une restriction depuis $E_1^{1,1}=H^1(C',\mathcal O_K)$ : c'est un $\lim^1$ sur un système explicite d'objets principaux. *(Corrigé au § 28, point 5.)* On montre pourquoi l'argument de Mittag-Leffler n'y suffit pas, et pourquoi le passage d'un ouvert à l'ouvert total n'est pas fait.* *(Le passage de l'ouvert fixé à $C'$ tout entier est fait au § 31.)*

### 27.1 Les objets principaux

On fixe $U=D(f)\subset\mathbb A^1$. On note $C'_U$ la catégorie des objets $(T,b_0,u)$ de $C'$ au-dessus de $U$, avec les seules flèches au-dessus de $\mathrm{id}_U$. Pour $N\ge1$ et $h\in W\langle t,w\rangle^\dagger_f$, on pose
$$F=w^N-p\,h,\qquad \Pi_F=\bigl(U,\ W\langle t,w\rangle^\dagger_f/(F),\ b_0=t,\ u=w\bigr).$$

- **C'est un objet.** Modulo $p$, on obtient $k[t]_f[w]/(w^N)$, et le noyau $(w)$ est nilpotent.
- **Sa fibre générique est libre de rang $N$.** $\Pi_{F,K}$ est libre de base $1,w,\dots,w^{N-1}$ sur $K\langle t\rangle^\dagger_f$.
  - La division du § 24.2, appliquée à un relèvement de $F$ dans $W\langle t,s,w\rangle^\dagger$, donne la génération : $F$ est $w$-distingué de degré $N$.
  - L'indépendance s'obtient fibre à fibre. En un point $a$, $F(a,w)$ est distingué de degré $N$ en une variable, donc le quotient est de dimension $N$. Un $\sum_{i<N}a_iw^i\in(F)$ a donc tous ses $a_i(a)=0$, et $a_i=0$ car $K\langle t\rangle^\dagger_f$ est réduit et de Jacobson.
- **Les flèches entre objets principaux.** Une flèche $\Pi_F\to\Pi_{F'}$ de $C'_U$ existe si et seulement si $F'\in(F)$ dans $W\langle t,w\rangle^\dagger_f$. Elle est alors unique : un morphisme entre algèbres w.c.f.g. qui fixe $t$ et $w$ est déterminé, par continuité (§ 26, point 7).

La sous-catégorie pleine $\mathcal P_U$ des $\Pi_F$ est donc un préordre. Elle est **filtrante** : $\Pi_F$ et $\Pi_{F'}$ s'envoient tous deux dans $\Pi_{FF'}$, puisque
$$FF'=w^{N+N'}-p\,h'',\qquad h''=w^Nh'+w^{N'}h-p\,hh'.$$

### 27.2 Les objets principaux sont cofinaux

**Lemme.** Pour tout objet $T$ de $C'_U$, la catégorie $T/\mathcal P_U$ des flèches $T\to\Pi_F$ est non vide et filtrante. En particulier, elle est contractile.

*Preuve.*
- *Non vide.* Soit $R_T$ l'image de $W\langle t,w\rangle^\dagger_f\to B_T$, $t\mapsto b_0$, $w\mapsto u$. $B_T$ est fini sur $W\langle t\rangle^\dagger_f$ par (MW) (§§ 22.1, 23), donc sur $R_T$, qui est noethérien. On a $u^M\in pB_T$ pour un $M$. Artin–Rees donne un $c$ avec $p^{c+1}B_T\cap R_T\subset pR_T$, donc $u^{M(c+1)}=p\,r$ avec $r\in R_T$. On relève $r$ en $h$, et $F=w^{M(c+1)}-ph$ s'annule en $(b_0,u)$. D'où une flèche $T\to\Pi_F$.
- *Filtrante.* Deux flèches $T\to\Pi_{F_1}$ et $T\to\Pi_{F_2}$ disent que $F_1$ et $F_2$ s'annulent en $(b_0,u)$. Alors $F_1F_2$ aussi, et $T\to\Pi_{F_1F_2}$ est compatible aux deux, par l'unicité du § 27.1. $\square$

**Conséquence.** Par le théorème A de Quillen, sous la forme : une inclusion $\iota$ telle que toutes les $T/\iota$ soient contractiles est homotopiquement cofinale et ne change pas $R\lim$, on obtient, pour tout $b\ge0$,
$$H^b(C'_U,\mathcal O_K)=R^b\lim_{F\in\mathcal P_U^{\mathrm{op}}}\Pi_{F,K}.$$
Les transitions $\Pi_{F',K}\to\Pi_{F,K}$, pour $F'\in(F)$, sont des surjections entre $K\langle t\rangle^\dagger_f$-modules libres de rang fini. Ce calcul n'utilise pas la filtrance de $C'_U$ esquissée au § 22.5 : il suffit du lemme.

### 27.3 Le dictionnaire

On pose $A=K\langle t,w\rangle^\dagger_f$. La suite exacte de systèmes
$$0\to(F\!A)_F\to A\to(\Pi_{F,K})_F\to0,$$
où $A$ est constant, et le fait que $R\lim$ d'un système constant sur un préordre filtrant se réduit à $A$ en degré $0$ donnent :

- **degré 0** : $0\to\bigcap_F F\!A\to A\to\Gamma(C'_U,\mathcal O_K)\to\lim^1_F F\!A\to0$, avec $\bigcap_FF\!A=0$ ;
  - en effet, un élément de l'intersection est divisible par tous les $w-p\lambda$, $\lambda\in W$ ;
  - sur chaque fibre $t=a$, il a donc une infinité de zéros dans $|w|\le|p|$ ;
  - il est donc nul.
- **degré 1** : $H^1(C'_U,\mathcal O_K)=\lim^1_F\Pi_{F,K}\simeq\lim^2_F F\!A$. Chaque $F\!A\simeq A$, puisque $A$ est intègre et $F\neq0$ ; mais les transitions deviennent alors la multiplication par $F'/F$, et le système n'est pas constant. *(Corrigé au § 28, point 6.)*

**Lecture.**
- **$\lim^1_FF\!A\neq0$ (établi).** $\Gamma(C'_U,\mathcal O_K)$ contient strictement $A$.
  - *La section.* On prend $g=\log(1+w)=\sum_n(-1)^{n+1}w^n/n$. Sur un objet où $u^M=ph$, on a $u^{qM+r}=p^qh^qu^r$, de coefficient $p^q/n$, de valuation $\ge q-\log_pn$. La série converge donc dans $B_{T,K}$ par complétude faible, et elle est naturelle par continuité.
  - *Elle ne vient pas de $A$.* Supposons $G\in A$ avec $G\equiv g$ modulo tout $F$. Avec $F=w-p\lambda$, on a $G(a,p\lambda)=\log(1+p\lambda)$ pour tout $\lambda\in W$. Par Strassman sur $|w|\le|p|$, $G(a,\cdot)=\log(1+\cdot)$, dont les coefficients $\pm1/n$ ne sont pas bornés : $G(a,\cdot)$ ne peut pas être dans $L\langle w\rangle^\dagger$.
  - *Plus généralement.* Toute fonction du tube $\{|w|<1\}$, uniformément surconvergente en $t$, donne une section, et $\lim^1_FF\!A$ contient leur quotient par $A$.
  - La version antérieure de ce paragraphe confondait le disque fermé surconvergent $A$ et le tube ouvert, en prenant « $\lim^1_FF\!A=0$ » pour la question (A). *(Corrigé au § 28, point 1.)*
- **Le bon système constant.** Il faut remplacer $A$ par $A_\tau$, l'algèbre des séries $\sum a_n(t)w^n$, $a_n\in K\langle t\rangle^\dagger_f$, uniformément surconvergentes sur chaque $|w|\le r<1$.
  - Il faudrait démontrer que $A_\tau\to\Pi_{F,K}$ a pour noyau $F A_\tau$. Cela demande une division par $F$ dans $A_\tau$, raisonnable puisque les zéros de $F(a,\cdot)$ sont dans $|w|\le|p|^{1/N}$, mais non faite. *(Faite au § 29.)*
  - On aurait alors : (A) du § 6 sur $U$ (et non (a), qui porte sur les primitives de 2-cocycles) équivaut à $\lim^1_FF A_\tau=0$, et $H^1(C'_U)\simeq\lim^2_FF A_\tau$.
- **Le degré 1.** $H^1(C'_U)=\lim^1_F\Pi_{F,K}$ est le $H^1$ de la sous-catégorie $C'_U$, but d'une restriction depuis $E_1^{1,1}$, et non un sous-quotient de $E_1^{1,1}$.

### 27.4 Pourquoi Mittag-Leffler ne suffit pas : pas de sous-système dénombrable cofinal

Un système à transitions surjectives indexé par $\mathbb N$ a $\lim^1=0$ (Mittag-Leffler). Ici, l'ensemble d'indices n'a **aucune partie dénombrable cofinale**.

*Preuve.*
- Supposons que $(F_i)_{i\in\mathbb N}$ soit cofinale : pour tout $F$, il existe $i$ avec $F_i\in(F)$.
- On prend $F=w-p\lambda$, pour $\lambda\in W$. Pour chaque $\lambda$, un $F_i$ s'annule sur la droite $\{w=p\lambda\}$.
- $W$ n'est pas dénombrable, même si $k$ est fini. Un même $F_i$ s'annule donc sur une infinité de ces droites.
- Sur chaque fibre $t=a$, $F_i(a,\cdot)$ a alors une infinité de zéros dans le disque fermé $|w|\le|p|$, donc $F_i(a,\cdot)=0$. Ceci vaut pour tout $a$, donc $F_i=0$.
- Or $F_i\equiv w^{N_i}\not\equiv0$ modulo $p$. Contradiction. $\square$

Au-delà du dénombrable, la surjectivité des transitions ne suffit plus.
- Goblot (*Bull. Sci. Math.* 94, 1970, cité de mémoire) donne l'annulation des $\lim^s$, $s\ge n+2$, sur un ensemble filtrant de cofinalité $\aleph_n$. Pour des transitions surjectives, la borne s'améliore à $s\ge n+1$ (Jensen, *Les foncteurs dérivés de lim*, LNM 254, 1972, cité de mémoire).
- Les exemples de non-nullité sont dus à Mitchell (1972, cité de mémoire).
- Ici, la cofinalité est non dénombrable et au plus égale au continu.
- **La surjectivité ne donne donc pas $\lim^1_F\Pi_{F,K}=0$.** *(Corrigé au § 28, point 2.)*

Fibre à fibre, en un point $a$ de $\operatorname{Sp}K\langle t\rangle^\dagger_f$, le système devient un système de $L$-espaces de dimension finie à transitions surjectives. Ses $\lim^s$, $s\ge1$, sont nuls : c'est un système de modules linéairement compacts (Jensen, LNM 254, numéro non vérifié). Mais $R\lim$ ne commute pas à la réduction en un point. L'obstruction éventuelle n'est donc globale en $t$ qu'**heuristiquement**. *(Corrigé au § 28, point 3.)*

### 27.5 Ce qui manque pour passer à $C'$ tout entier

- **Le changement d'ouvert.** $E_1^{1,1}=H^1(C',\mathcal O_K)$ porte sur $C'$ entier, avec les flèches au-dessus des inclusions d'ouverts. Le § 22.2 montre que des objets au-dessus de $D(t)$, comme $w^2=p/t$, ne s'envoient vers aucun objet au-dessus de $\mathbb A^1$. Les catégories $C'_U$ ne se recollent donc pas simplement, et $H^1(C')$ n'est pas $H^1(C'_{\mathbb A^1})$.
- **Une voie possible, non faite.** On considère la projection $T\mapsto U_{0,T}$ vers les ouverts de Zariski de $\mathbb A^1$, et la suite spectrale de Leray correspondante. L'espace de Zariski de $\mathbb A^1$ est noethérien de dimension $1$. La suite aurait donc deux colonnes, faites de $H^0$ et $H^1$ de Zariski des faisceaux $V\mapsto H^q(C'_{\subset V},\mathcal O_K)$. Il faudrait vérifier que cette projection définit bien un morphisme de topos, et utiliser que la cohomologie de préfaisceaux de $C'$ est sa cohomologie de faisceaux (l'argument de Cartan du § 2 s'applique à $C'$) : la version préfaisceaux est vide, $\mathbb A^1$ étant final parmi les ouverts. Il faudrait aussi calculer les tiges au point générique et aux points fermés. **Les termes de cette suite portent sur $C'_{\subset V}$, avec toutes les flèches, et non sur la catégorie $C'_U$ calculée ici ; aucun lien n'est établi entre les deux.** *(Corrigé au § 28, point 4.)*
- **Le sens de l'implication.** La restriction $H^1(C')\to H^1(C'_U)$ va dans le mauvais sens. Un $\lim^1$ non nul sur un $U$ ne donnerait pas $E_1^{1,1}\neq0$, et un $\lim^1$ nul pour tout $U$ ne donnerait pas $E_1^{1,1}=0$ sans la Leray ci-dessus. *(Le passage à $C'$ est fait au § 31, sans Leray ; § 32, point 7.)*

### 27.6 Bilan

| | état |
|---|---|
| objets principaux $\Pi_F$, $F=w^N-ph$ : objets, de fibre générique libre de rang $N$ | établi |
| $\mathcal P_U$ préordre filtrant ; $T/\mathcal P_U$ contractile pour tout $T$ de $C'_U$ | établi (avec (MW) et Artin–Rees) |
| $H^b(C'_U,\mathcal O_K)=R^b\lim_F\Pi_{F,K}$ | établi |
| $\Gamma(C'_U)/A\simeq\lim^1_FF\!A$ ; $H^1(C'_U)\simeq\lim^1_F\Pi_{F,K}\simeq\lim^2_FF\!A$ | établi |
| pas de partie dénombrable cofinale (Mittag-Leffler dénombrable inapplicable) | établi |
| $\lim^1_FF\!A\neq0$ (via $\log(1+w)$) ; le bon système constant est $A_\tau$ | établi ; la division par $F$ dans $A_\tau$ est faite au § 29 |
| $\lim^1_F\Pi_{F,K}$ ($=H^1(C'_U)$) | **ouvert** ; fibre à fibre, nul (Jensen, cité de mémoire) |
| passage de $C'_U$ à $C'$ | fait au § 31, sans Leray (cofinalité des objets principaux sur tous les ouverts) |
| condition (ii) | **ouverte** |

## 28. Relecture adverse du § 27

*Même jour. La relecture est faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* Les §§ 27.1, 27.2, l'algèbre homologique du § 27.3 et la preuve du § 27.4 tiennent. **Une erreur réelle a été trouvée et corrigée sur place**, comme les autres points (« Corrigé au § 28, point n »).

1. **§ 27.3, la « Lecture », erreur.**
   - Elle disait la nullité de $\lim^1_FF\!A$ ouverte et l'identifiait à la question (A) sur $U$.
   - En fait $\lim^1_FF\!A\neq0$ : $\log(1+w)$ est une section sur $C'_U$ qui ne vient pas de $A=K\langle t,w\rangle^\dagger_f$, par Strassman sur les droites $w=p\lambda$.
   - L'erreur confondait le disque fermé surconvergent et le tube ouvert.
   - Le bon système constant est $A_\tau$, les fonctions du tube. La division par $F$ dans $A_\tau$, nécessaire pour la suite exacte, n'est pas faite.
2. **§ 27.4, citation.** Le théorème de Goblot porte sur l'annulation, pas sur la non-nullité. On a ajouté la borne de Jensen pour les systèmes surjectifs et la mention de Mitchell, tous deux cités de mémoire. La cofinalité de l'ensemble d'indices n'est pas forcément un $\aleph_n$.
3. **§ 27.4, fibres.** $R\lim$ ne commute pas à la réduction en un point. La phrase « l'obstruction est globale en $t$ » devient une heuristique. Jensen est cité pour la compacité linéaire.
4. **§ 27.5, Leray.** Ses termes portent sur $C'_{\subset V}$, avec toutes les flèches, et non sur $C'_U$. Il faut la version faisceautique, puisque la version préfaisceaux est vide. Aucun lien n'est établi avec le calcul du § 27.
5. **Chapeau du § 27.** $H^1(C'_U)$ est le but d'une restriction depuis $E_1^{1,1}$, et non sa « partie à ouvert fixé ».
6. **§ 27.3, mineur.**
   - $F\!A\simeq A$ terme à terme, mais les transitions sont des multiplications.
   - Le degré 0 renvoie à (A) du § 6, et non à (a).

**Confirmé par la relecture.**
- **§ 27.1.**
  - $\Pi_F$ est un objet.
  - $F$ est $w$-distingué même si $h$ dépend de $w$.
  - $\Pi_{F,K}$ est libre de rang $N$, par l'indépendance fibre à fibre (Jacobson).
  - Les flèches vont dans le bon sens, elles sont uniques, et la formule de $h''$ est juste.
- **§ 27.2.**
  - $R_T$, (MW) et Artin–Rees sont correctement utilisés.
  - $T/\mathcal P_U$ est filtrante.
  - Le théorème A est appliqué dans le bon sens.
- **§ 27.3.**
  - La suite exacte de systèmes et les décalages sont exacts.
  - On a bien $\bigcap_FF\!A=0$.
- **§ 27.4.**
  - Il n'y a pas de partie dénombrable cofinale.
  - Les fibres sont de dimension finie, à transitions surjectives.
- **§ 27.5.** Le sens de la restriction est correct.

**Ce que cela change pour (ii).**
- Sur un ouvert fixé, (ii) reste ramenée à $\lim^1_F\Pi_{F,K}=0$, ce qui est ouvert.
- La reformulation par les idéaux principaux doit se faire dans $A_\tau$ et non dans $A$ : avec $A$, le $\lim^1$ est déjà non nul en degré 0, et aucune annulation générale n'est à espérer pour ce système-là.

## 29. La division par $F$ dans l'algèbre du tube $A_\tau$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. Ce paragraphe comble la lacune laissée par la correction du § 28 (point 1). On obtient la suite exacte de systèmes avec $A_\tau$ constant, et donc le dictionnaire du § 27.3 sous sa forme correcte.*

### 29.1 Définitions

On garde $U=D(f)$, $A=K\langle t,w\rangle^\dagger_f$ et $F=w^N-ph$, avec $h\in W\langle t,w\rangle^\dagger_f$, comme au § 27.

**Les algèbres $A_r$.** Pour $r=|p|^{a/b}\in|\bar K^\times|$, $0<r\le1$, on note $A_r$ l'ensemble des séries $\sum_na_n(t)w^n$, $a_n\in K\langle t\rangle^\dagger_f$, telles que $\sum_na_n\varpi^{an}w'^n$ soit dans $K'\langle t,s,w'\rangle^\dagger/(sf-1)$, avec surconvergence conjointe en $(t,s,w')$. Ici $K'=K(\varpi)$ et $\varpi^b=p$. Autrement dit, ce sont les fonctions dagues sur $\{t\in\text{tube de }U,\ |w|\le r\}$, à coefficients dans $K$. La définition ne dépend pas du choix de $\varpi$. Deux choix diffèrent par une racine de l'unité $\zeta$, ce qui change $w'$ en $\zeta w'$, une isométrie. De même, $a/b$ et $ka/kb$ donnent la même condition. Pour $A_r\subset A_{r'}$, on passe à un corps commun et l'on substitue $w'=cw''$ avec $|c|<1$. *(Corrigé au § 30, point 5.)*

Pour $r'<r$, on a $A_r\subset A_{r'}$, et $A_1=A$.

**L'algèbre du tube.** On pose $A_\tau=\bigcap_{r<1}A_r$ : ce sont les séries convergentes sur chaque $|w|\le r<1$ et surconvergentes en $t$, avec un rayon de surconvergence en $t$ qui peut dépendre de $r$. Elle est intègre, car elle est contenue dans $K\langle t\rangle^\dagger_f[[w]]$, et $K\langle t\rangle^\dagger_f$ est intègre. En effet, $K\langle t\rangle^\dagger_f$ s'injecte dans $K\langle t\rangle_f$ : Grosse-Klönne, prop. 1.5, donne $W_n\to T_n$ fidèlement plat, d'où $IT_n\cap W_n=I$. Or $K\langle t\rangle_f$ est intègre, car sa réduction $k[t]_{\bar f}$ l'est, et la norme résiduelle est donc multiplicative. *(Corrigé au § 30, point 3.)*

### 29.2 La division

**Proposition.** Soit $G\in A_\tau$. Il existe un unique couple $(Q,R)$ avec $Q\in A_\tau$, $R\in K\langle t\rangle^\dagger_f[w]$ de degré $<N$, et $G=FQ+R$. Le même énoncé vaut dans chaque $A_r$, pour $|p|^{1/N}<r\le1$.

*Preuve.*
- **$F$ est distingué sur $|w|\le r$ dès que $r>|p|^{1/N}$.**
  - On écrit $w=\varpi^aw'$, avec $|\varpi^a|=r$. Le coefficient de $w'^m$ dans $F$ est $\varpi^{aN}(1-ph_N)$ pour $m=N$, et $-p\,h_m\varpi^{am}$ pour $m\neq N$.
  - Le premier est une unité de norme $r^N$, puisque $1-ph_N$ est une unité.
  - Les autres sont de norme $\le|p|r^m$. Pour $m<N$, on a $|p|r^m\le|p|<r^N$. Pour $m>N$, on a $|p|r^m<r^N$.
  - Donc $|F|=r^N=|g_N|>|g_m|$ pour $m>N$ : c'est la définition de Grosse-Klönne (§ 24.1). On l'applique dans $K''\langle t,s,w'\rangle^\dagger$, $K''$ une clôture galoisienne de $K'$, au relèvement de $F$ par $h$ relevé à $W\langle t,s,w\rangle^\dagger$, les normes ne changeant pas. On passe ensuite au quotient par $sf-1$, ce qui demande un argument pour l'unicité. *(Corrigé au § 30, point 1.)*
  - Si $\tilde F\tilde Q+\tilde R=(sf-1)X$, avec $\deg_{w'}\tilde R<N$, on divise $X=\tilde FQ_X+R_X$. Comme $sf-1$ ne dépend pas de $w'$, $(sf-1)R_X$ est de degré $<N$.
  - L'unicité en amont, appliquée à $0=\tilde F(\tilde Q-(sf-1)Q_X)+(\tilde R-(sf-1)R_X)$, donne $\tilde Q=(sf-1)Q_X$ et $\tilde R=(sf-1)R_X$.
  - Le couple est donc nul dans le quotient, et la division y est unique.
- **Division dans $A_r\otimes_KK''$.** Grosse-Klönne 1.3 (i) donne, pour $G\in A_r$, un unique $(Q_r,R_r)$, avec $R_r$ polynôme en $w$ de degré $<N$.
- **Descente à $K$.** $\mathrm{Gal}(K''/K)$ agit sur les séries en $w$ par les coefficients, et fixe $F$ et $G$.
  - Cette action préserve la surconvergence. On a $\sigma(\varpi)=\zeta\varpi$, et $w'\mapsto\zeta^{-a}w'$ est un automorphisme isométrique.
  - Par unicité, $Q_r$ et $R_r$ sont fixés.
  - Ils sont donc à coefficients dans $(K''\langle t\rangle^\dagger_f)^{\mathrm{Gal}}=K\langle t\rangle^\dagger_f$, puisque $K''\langle t\rangle^\dagger_f=K''\otimes_KK\langle t\rangle^\dagger_f$, $K''$ étant fini sur $K$.
  - On revient enfin à $A_r$, qui est défini sur $K'$. *(Corrigé au § 30, point 4.)*
- **Indépendance en $r$.** Si $|p|^{1/N}<r'<r$, la division dans $A_r$ en est une dans $A_{r'}$. Par unicité dans $A_{r'}$, on a $(Q_{r'},R_{r'})=(Q_r,R_r)$.
- **Passage à $A_\tau$.** Pour $G\in A_\tau$, on obtient un même couple $(Q,R)$ pour tous les $r\in(|p|^{1/N},1)$. Donc $Q\in\bigcap_{r>|p|^{1/N}}A_r=A_\tau$, puisque $A_r\subset A_{r'}$ pour $r'<r$.
- **Unicité dans $A_\tau$.** Elle découle de l'unicité dans un $A_r$. $\square$

### 29.3 La suite exacte de systèmes

**L'application $\rho_F$.** On définit $\rho_F : A_\tau\to\Pi_{F,K}=A/(F)$ par $G\mapsto R\bmod F$.

**Propriétés :**
- **Morphisme d'anneaux, prolongeant $A\to\Pi_{F,K}$.** $F$ est aussi distingué pour $r=1$ (§ 24.2), donc la division vaut dans $A$, et elle est compatible à $A\subset A_r$ par unicité. Pour $G_1,G_2$, on a $G_1G_2\equiv R_1R_2$ modulo $FA_\tau$. On divise $R_1R_2\in A$ par $F$ dans $A$, et l'unicité donne $\rho_F(G_1G_2)=\rho_F(G_1)\rho_F(G_2)$.
- **Surjectif, de noyau $FA_\tau$.** La surjectivité vient de $A\subset A_\tau$, et le noyau se lit sur l'unicité.
- **Compatible aux transitions.** Soit $F'=FE$, avec $E\in W\langle t,w\rangle^\dagger_f$. De $G=F'Q'+R'$, on tire $G=F(EQ')+R'$. On divise ensuite $R'$ par $F$ dans $A$. Donc $\rho_F(G)$ est l'image de $\rho_{F'}(G)$ par $\Pi_{F',K}\to\Pi_{F,K}$.
- **Injectivité globale : $\bigcap_FFA_\tau=0$.** C'est la même preuve qu'au § 27.3 : divisible par tous les $w-p\lambda$, l'élément a, sur chaque fibre $t=a$, une infinité de zéros dans $|w|\le|p|$, et elle y est nulle par Strassman, appliqué dans $L\langle v\rangle$ avec $w=pv$. Tous ses coefficients $a_n$ s'annulent donc en tout point $a$, et $a_n=0$ car $K\langle t\rangle^\dagger_f$ est réduit et de Jacobson. *(Corrigé au § 30, point 7.)*
- **$FA_\tau\simeq A_\tau$** terme à terme, puisque $A_\tau$ est intègre. Les transitions deviennent alors des multiplications par $F'/F$ : le système n'est pas constant. *(Corrigé au § 30, point 8.)*
- **$\rho_F$ est la substitution.** *(Corrigé au § 30, point 2.)*
  - Pour $r>|p|^{1/N}$, la division dans $A_r$ et dans $A$ donne $A_r/FA_r\simeq A/FA=\Pi_{F,K}$ : chaque classe a un unique représentant de degré $<N$. Donc $\rho_F$ est la composée $A_\tau\to A_r\to A_r/FA_r$.
  - Les sommes partielles $\sum_{n\le M}a_nw^n$ tendent vers $G$ pour la norme affinoïde d'un disque $|w|\le r'$, avec $|p|^{1/N}<r'<r$. Elles tendent donc vers $\rho_F(G)$ dans la complétion $\widehat{\Pi}_{F,K}=\widehat A_{r'}/F$, qui est libre de rang $N$ sur $K\langle t\rangle_f$ et dans laquelle $\Pi_{F,K}$ s'injecte.
  - $\rho_F(G)$ est donc la valeur de la série $G(t,w)$, obtenue par convergence. C'est elle qui définit la section de $\log(1+w)$ au § 28.
  - Sur un objet $T$ quelconque de $C'_U$, on passe par une flèche $T\to\Pi_F$. Le morphisme d'anneaux correspondant commute à l'évaluation des séries (§ 26, point 7), et l'image de $\rho_F(G)$ est $G(b_0,u)$.
  - L'application $A_\tau\to\Gamma(C'_U,\mathcal O_K)$ est donc $G\mapsto(T\mapsto G(b_0,u))$, celle de (A) au § 6.

**Conséquence.** On a une suite exacte de systèmes sur $\mathcal P_U^{\mathrm{op}}$,
$$0\to(FA_\tau)_F\to A_\tau\to(\Pi_{F,K})_F\to0,$$
avec $A_\tau$ constant. Comme au § 27.3, elle donne :
$$0\to A_\tau\to\Gamma(C'_U,\mathcal O_K)\to{\lim}^1_FFA_\tau\to0,\qquad H^1(C'_U,\mathcal O_K)={\lim}^1_F\Pi_{F,K}\simeq{\lim}^2_FFA_\tau.$$

### 29.4 Lecture

- **Degré 0.** On appelle (A) sur $U$ l'énoncé : toute section de $\mathcal O_K$ sur $C'_U$ est de la forme $T\mapsto G(b_0,u)$ avec $G\in A_\tau$. Il équivaut à ${\lim}^1_FFA_\tau=0$. L'exemple $\log(1+w)$ du § 28 est maintenant dans $A_\tau$ : il ne contredit plus rien.
- **Degré 1.** $H^1(C'_U)$ est ${\lim}^2$ du même système d'idéaux principaux de $A_\tau$.
- Les deux conditions qui restent sur $U$ portent donc sur un seul système, $(FA_\tau)_F$ : nullité de ses $\lim^1$ et $\lim^2$. Elles restent **ouvertes**.
- **Remarque.** Sur $A_\tau$, la question n'est plus celle du système $(FA)_F$, dont le $\lim^1$ est non nul pour une raison triviale. Nous ne savons pas si $(FA_\tau)_F$ a un $\lim^1$ non nul.

### 29.5 Bilan

| | état |
|---|---|
| division par $F=w^N-ph$ dans $A_r$, $|p|^{1/N}<r\le1$, et dans $A_\tau$ | établi à partir de Grosse-Klönne 1.3 (i), localisé ; la preuve est chez Güntzer, non lue. *(Corrigé au § 30, point 6.)* S'y ajoutent le passage au quotient par $sf-1$, la descente galoisienne et l'unicité |
| $\rho_F(G)=G(t,w)$ (substitution) ; $A_\tau\to\Gamma(C'_U)$ est l'application de (A) | établi (§ 30) |
| $\rho_F : A_\tau\to\Pi_{F,K}$ morphisme surjectif de noyau $FA_\tau$, compatible aux transitions | établi |
| $\Gamma(C'_U)/A_\tau\simeq\lim^1_FFA_\tau$ ; $H^1(C'_U)\simeq\lim^2_FFA_\tau$ | établi |
| (A) sur $U$ $\iff\lim^1_FFA_\tau=0$ | établi |
| nullité de $\lim^1_FFA_\tau$, $\lim^2_FFA_\tau$ | **ouvert** |

## 30. Relecture adverse du § 29

*Même jour. La relecture est faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide un énoncé.** Les corrections sont faites sur place (« Corrigé au § 30, point n »).

1. **Lacune : l'unicité de la division après le quotient par $sf-1$.** Grosse-Klönne la donne seulement en amont. Elle est maintenant démontrée en divisant $X$ par $F$.
2. **Lacune : $\rho_F$ et la substitution.** Il fallait montrer que $\rho_F(G)$ est la valeur de la série $G(t,w)$ dans $\Pi_{F,K}$. C'est fait :
   - par $A_r/FA_r\simeq\Pi_{F,K}$ ;
   - par la convergence des sommes partielles dans la complétion ;
   - et, sur un objet quelconque, par la continuité des morphismes.
   
   L'énoncé (A) sur $U$ est maintenant formulé avec cette application, qui est celle du § 6.
3. **Justification fausse, conclusion juste : l'intégrité de $K\langle t\rangle^\dagger_f$.** « Connexe et réduite » n'implique pas « intègre ». La preuve passe maintenant par la réduction $k[t]_{\bar f}$, qui est intègre, et par l'injection dans la complétion (Grosse-Klönne, prop. 1.5).
4. **Descente galoisienne.** On justifie que l'action préserve la surconvergence et que les invariants sont $K\langle t\rangle^\dagger_f$.
5. **Définitions.** On précise la notation, l'indépendance du choix de $\varpi$, l'inclusion $A_r\subset A_{r'}$, et le fait que le rayon de surconvergence en $t$ peut dépendre de $r$.
6. **Citation.** La division de Grosse-Klönne 1.3 (i) est démontrée chez Güntzer, que nous n'avons pas lu.
7. **Injectivité globale.** Il manquait la dernière étape (réduit et de Jacobson). Strassman est maintenant appliqué sur un disque fermé.
8. **Cohérence.**
   - Le tableau du § 27.6 est mis à jour.
   - On précise que $FA_\tau\simeq A_\tau$ vaut terme à terme, avec des transitions multiplicatives.
9. **Remarque.** La borne $r>|p|^{1/N}$ est seulement suffisante : $r=|p|^{1/N}$ convient aussi.

**Confirmé par la relecture.**
- L'estimation des coefficients de $F$ en $w'$ et la normalisation.
- L'applicabilité du cadre de Grosse-Klönne.
- L'indépendance en $r$, et $\bigcap_{r>|p|^{1/N}}A_r=A_\tau$.
- $\rho_F$ : morphisme d'anneaux, surjectif, de noyau $FA_\tau$, compatible aux transitions.
- $\bigcap_FFA_\tau=0$.
- L'algèbre homologique.
- $\log(1+w)\in A_\tau$.
- Le statut : les deux annulations restent ouvertes.

## 31. Des ouverts fixés à $C'=C/h_P^2$ tout entier

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.* **Le passage est fait.** La cohomologie de $C'$ tout entier a la même forme qu'aux §§ 27–29. Elle s'écrit avec le préordre des objets principaux au-dessus de **tous** les ouverts, et avec l'algèbre du tube au-dessus de $\mathbb A^1$. Le préordre n'est pas filtrant (§ 22), mais cela ne gêne pas : la projection vers les ouverts est cofinale, et les ouverts ont un objet terminal. **Les annulations elles-mêmes restent ouvertes.**

### 31.1 Le préordre $\mathcal P$ de tous les objets principaux

On note $\mathcal O$ l'ensemble ordonné par inclusion des ouverts non vides de $\mathbb A^1_k$. Chacun est de la forme $D(g)$, et $\mathbb A^1$ en est l'élément maximal.

On note $\mathcal P\subset C'$ la sous-catégorie pleine des objets principaux $\Pi_{V,F}=\bigl(V,\ W\langle t,w\rangle^\dagger_V/(F)\bigr)$, avec $V\in\mathcal O$ et $F=w^N-ph$, $h\in W\langle t,w\rangle^\dagger_V$ (§ 27.1).

**Les flèches.**
- Comme aux §§ 27.1–27.2, une flèche $T\to\Pi_{V,F}$ de $C'$ existe si et seulement si $U_T\subset V$ et $F(b_0,u)=0$ dans $B_T$. Elle est alors unique. L'existence vient de ce que $B_T$ est faiblement complète : on envoie $t\mapsto b_0$, $w\mapsto u$, $s\mapsto g_V(b_0)^{-1}$. *(Corrigé au § 32, point 5.)*
  - En effet, $g_V(b_0)$ est inversible dès que $U_T\subset V$ : il l'est modulo le noyau nilpotent, puis par $1+pB$.
  - L'unicité vient de la continuité (§ 26, point 7).
- En particulier, $\mathcal P$ est un préordre : $(V'',F'')\le(V,F)$ si et seulement si $V''\subset V$ et $F|_{V''}\in F''\,W\langle t,w\rangle^\dagger_{V''}$. Deux $F$ qui engendrent le même idéal donnent le même objet : le préordre des couples est équivalent à la sous-catégorie pleine, ce qui suffit pour les nerfs. $\mathcal P$ est un ensemble.
- La restriction $(V,F)\mapsto(V'',F|_{V''})$, pour $V''\subset V$, donne un élément $\le(V,F)$.

**$\mathcal P$ n'est pas filtrant.**
- $(D(t),\,w^2-ps)$, avec $s=t^{-1}$, est l'objet $T_1$ du § 22.2. $(\mathbb A^1,\,w)$ est la diagonale $T_2$.
- Un majorant commun serait au-dessus d'un ouvert contenant $0$. Le § 22.2 l'interdit.

### 31.2 $\mathcal P$ est cofinal dans $C'$

**Lemme.** Pour tout objet $T$ de $C'$, la catégorie $T/\mathcal P$ est contractile.

*Preuve.*
- *Les objets de $T/\mathcal P$.* Ce sont les couples $(V,F)$ avec $U_T\subset V$ et $F(b_0,u)=0$, ordonnés comme dans $\mathcal P$.
- *La sous-catégorie $P_0$.* Soit $P_0$ la partie des couples avec $V=U_T$. Elle est non vide et filtrante, par le § 27.2.
- *La rétraction.* On pose $r(V,F)=(U_T,F|_{U_T})$. C'est bien un élément de $T/\mathcal P$, puisque $F|_{U_T}(b_0,u)=F(b_0,u)=0$, et $r(V,F)\le(V,F)$.
  - $r$ est croissante : si $(V,F)\le(V',F')$, alors $F'|_V\in F\,W\langle t,w\rangle^\dagger_V$, donc $F'|_{U_T}\in F|_{U_T}\,W\langle t,w\rangle^\dagger_{U_T}$.
  - On a $r\circ i=\mathrm{id}_{P_0}$, en notant $i : P_0\hookrightarrow T/\mathcal P$, et une transformation naturelle $i\circ r\Rightarrow\mathrm{id}$.
- *Conclusion.* $i$ est donc une équivalence d'homotopie des nerfs, et $P_0$, filtrante, est contractile. $\square$

**Conséquence.** Par le théorème de cofinalité des limites homotopiques (Bousfield–Kan, LNM 304, XI.9.2, cité de mémoire, non vérifié : si toutes les catégories $u\downarrow j$ sont contractiles, $R\lim$ se restreint le long de $u$), appliqué à $u=\iota^{\mathrm{op}}:\mathcal P^{\mathrm{op}}\to C'^{\mathrm{op}}$, pour lequel $u\downarrow T=(T/\mathcal P)^{\mathrm{op}}$, on obtient *(Corrigé au § 32, point 3.)*
$$H^b(C',\mathcal O_K)=R^b\lim_{\mathcal P^{\mathrm{op}}}\Pi_{V,F,K}\qquad(b\ge0).$$

### 31.3 La projection vers les ouverts est cofinale

Soit $\pi : \mathcal P\to\mathcal O$, $(V,F)\mapsto V$.

**Lemme.** Pour tout $V\in\mathcal O$, la catégorie $V/\pi$ des $(V',F)$ avec $V\subset V'$ est contractile.

*Preuve.* La même rétraction $(V',F)\mapsto(V,F|_V)$ envoie $V/\pi$ sur $\mathcal P_V$, la partie des objets principaux au-dessus de $V$. Cette partie est non vide, car elle contient $(V,w)$, et filtrante (§ 27.1). $\square$

**Conséquence.** Soit $G$ un préfaisceau sur $\mathcal O$. Alors
$$R\lim_{\mathcal P^{\mathrm{op}}}\pi^*G=R\lim_{\mathcal O^{\mathrm{op}}}G=G(\mathbb A^1),$$
concentré en degré $0$. La première égalité est le même théorème de cofinalité, avec $u\downarrow V=V/\pi$. La seconde vient de ce que $\mathbb A^1$ est initial dans $\mathcal O^{\mathrm{op}}$.

### 31.4 La suite exacte globale

On applique ce qui précède à $G=A_\tau$, le préfaisceau $V\mapsto A_\tau(V)$ des algèbres du tube au-dessus de $V$ (§ 29.1, avec $f=g_V$), muni des restrictions.

**Les ingrédients.**
- Pour chaque $(V,F)$, le § 29 donne la suite exacte
$$0\to F\,A_\tau(V)\to A_\tau(V)\xrightarrow{\rho_{V,F}}\Pi_{V,F,K}\to0.$$
- **Compatibilité aux flèches de $\mathcal P$.** Soit $(V'',F'')\le(V,F)$.
  - On écrit $G=FQ+R$ dans $A_\tau(V)$, avec $\deg_wR<N$. Sur $V''$, $F|_{V''}=F''E$ donne $G|_{V''}=F''(E\,Q|_{V''})+R|_{V''}$. On divise $R|_{V''}$ par $F''$ dans $A(V'')$. Donc $\rho_{V'',F''}(G|_{V''})$ est l'image de $\rho_{V,F}(G)$, par un argument purement algébrique. *(Corrigé au § 32, point 2.)*
  - Le préfaisceau $V\mapsto A_\tau(V)$ est bien défini : la restriction $K'\langle t,s,w'\rangle^\dagger/(sg_V-1)\to K'\langle t,s'',w'\rangle^\dagger/(s''g_{V''}-1)$, $s\mapsto s''g_{V''}/g_V$ (où $g_V\mid g_{V''}$ à une unité près, quitte à relever), préserve la surconvergence conjointe ; et $A_\tau(V)$ ne dépend pas du relèvement de $g_V$, deux relèvements donnant des algèbres dagues canoniquement isomorphes.
  - $F\in F''\,W\langle t,w\rangle^\dagger_{V''}$ donne $F\,A_\tau(V)|_{V''}\subset F''A_\tau(V'')$.
- On obtient donc une suite exacte de préfaisceaux sur $\mathcal P$ :
$$0\to\mathfrak F\to\pi^*A_\tau\to\Pi\to0,\qquad\mathfrak F(V,F)=F\,A_\tau(V).$$
- **Annulation de la limite.** $\lim_{\mathcal P^{\mathrm{op}}}\mathfrak F$ est contenu dans $\bigcap_FF\,A_\tau(\mathbb A^1)$ : par exactitude à gauche de $\lim$, il s'injecte dans $\lim\pi^*A_\tau=A_\tau(\mathbb A^1)$ (§ 31.3), et son image est dans chaque $F\,A_\tau(\mathbb A^1)$. *(Corrigé au § 32, point 6.)* Cette intersection est nulle : on prend les $F=w-p\lambda$ au-dessus de $\mathbb A^1$, comme au § 29.3.

**Théorème.** On a
$$0\to A_\tau(\mathbb A^1)\to\Gamma(h_P^2,\mathcal O_K)\to{\lim}^1_{\mathcal P^{\mathrm{op}}}\mathfrak F\to0,\qquad H^b(h_P^2,\mathcal O_K)\simeq{\lim}^{b+1}_{\mathcal P^{\mathrm{op}}}\mathfrak F\quad(b\ge1).$$
En particulier,
- **(A)** (§ 6), sous la forme $\Gamma(h_P^2,\mathcal O_K)=A_\tau(\mathbb A^1)$ par substitution, équivaut à ${\lim}^1_{\mathcal P^{\mathrm{op}}}\mathfrak F=0$ ;
- **$E_1^{1,1}=H^1(h_P^2,\mathcal O_K)\simeq{\lim}^2_{\mathcal P^{\mathrm{op}}}\mathfrak F$**. Sa nullité suffit pour (ii).

*Preuve.* On applique la suite exacte longue de $R\lim_{\mathcal P^{\mathrm{op}}}$. On utilise le § 31.2 ($\Gamma$ et $H^b$ de $C'$), le § 31.3 ($R\lim\pi^*A_\tau=A_\tau(\mathbb A^1)$ en degré $0$) et $C'=C/h_P^2$. $\square$

### 31.5 Ce que cela change, et ce qui reste

- **Ce que le système $\mathfrak F=(F\,A_\tau(V))_{(V,F)}$ contrôle.** *(Corrigé au § 32, point 1.)*
  - (ii) est ramenée à ${\lim}^2\mathfrak F=0$, condition suffisante, pas nécessaire. *Les §§ 33–34 montrent que ${\lim}^1\mathfrak F=0$ et ${\lim}^2\mathfrak F=0$ s'excluent : la route « (A), puis $E_1^{1,1}=0$ » est fermée (§ 35, point 2).*
  - ${\lim}^1\mathfrak F=0$ équivaut à (A) pour $h_P^2$. C'est une étape vers (i), pas (i) : $E_2^{2,0}$ demande aussi l'analogue de (A) pour $h_P^3$, puis l'analyticité (a) de la primitive formelle (§ 4). Et ${\lim}^1\mathfrak F=0$ n'est pas connu comme nécessaire pour $H^2=0$. Les §§ 27–29 en étaient la restriction aux $\mathcal P_U$.
- **Les objets à pôles** du § 22 entrent dans $\mathcal P$ au-dessus des petits ouverts. Ils n'empêchent pas la réduction, car l'algèbre du tube vit au-dessus de $\mathbb A^1$ grâce à la cofinalité de $\pi$.
- **Ce qui reste ouvert.** La nullité de ${\lim}^1$ et ${\lim}^2$ de $\mathfrak F$. Ni Mittag-Leffler ni la filtrance ne s'appliquent : $\mathcal P$ n'est pas filtrant, et même ses fibres $\mathcal P_V$ n'ont pas de partie dénombrable cofinale (§ 27.4).
- **Le cas de $h_P^{n+1}$**, $n\ge2$, devrait se traiter de façon analogue, mais pas à l'identique : le noyau de $A_\tau^{(n)}\to\Pi$ est l'idéal $(F_1,\dots,F_n)$, qui n'est plus principal ; l'ordre est l'inclusion d'idéaux ; et la division successive demande chaque $F_i$ distingué en $w_i$ alors que les $h_i$ dépendent de tous les $w_j$. La cofinalité, elle, passe. Objets principaux *(Corrigé au § 32, point 8.)*, à $n$ variables $w_1,\dots,w_n$ et des idéaux engendrés par des $w_i^{N}-ph_i$. Ce n'est pas fait.

### 31.6 Bilan

| | état |
|---|---|
| $\mathcal P$ (objets principaux sur tous les ouverts) cofinal dans $C'$ | établi sous (MW) (§ 23), via le § 27.2 (rétraction sur l'ouvert de l'objet) |
| $\pi : \mathcal P\to\mathcal O$ cofinal ; $R\lim\pi^*G=G(\mathbb A^1)$ | établi (lemme de cofinalité démontré au § 36, point 1) |
| $\Gamma(h_P^2)/A_\tau(\mathbb A^1)\simeq\lim^1\mathfrak F$ ; $H^b(h_P^2)\simeq\lim^{b+1}\mathfrak F$ ($b\ge1$) | établi |
| (A) $\iff\lim^1\mathfrak F=0$ ; $E_1^{1,1}\simeq\lim^2\mathfrak F$ | établi, sous (MW) et la division de Grosse-Klönne 1.3 (i) (§ 29 ; preuve chez Güntzer, non lue) *(Corrigé au § 32, point 4.)* |
| nullité de $\lim^1\mathfrak F$, $\lim^2\mathfrak F$ | **ouvert** |
| condition (ii) | **ouverte**, ramenée à $\lim^2\mathfrak F=0$ (suffisant) |

## 32. Relecture adverse du § 31

*Même jour. La relecture est faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide le théorème du § 31.4.** Les deux cofinalités vont dans le bon sens, la rétraction est correcte, et l'application de la suite longue est bien la substitution de (A). Les corrections sont faites sur place (« Corrigé au § 32, point n »).

1. **Surénoncé (§ 31.5).** Le texte présentait ${\lim}^1\mathfrak F=0$ et ${\lim}^2\mathfrak F=0$ comme « les deux conditions qui restent pour $H^2$ ». Or (A) pour $h_P^2$ n'est pas la condition (i) : $E_2^{2,0}$ demande aussi (A) pour $h_P^3$ et l'analyticité (a) de la primitive (§ 4). Et ${\lim}^2\mathfrak F=0$ est seulement suffisant pour (ii). Corrigé.
2. **Lacune mineure : compatibilité de $\rho$ aux changements d'ouvert.** Le renvoi à la continuité ne couvrait pas les séries à coefficients dans $K$. L'argument est maintenant algébrique, par la division. On a ajouté la définition du préfaisceau $V\mapsto A_\tau(V)$.
3. **Citation.** L'énoncé utilisé n'est pas le théorème A sur les nerfs, mais la cofinalité des limites homotopiques (Bousfield–Kan, XI.9.2, cité de mémoire, non vérifié). La même remarque vaut pour le § 27.2.
4. **Dépendances.** Le tableau du § 31.6 indique maintenant qu'il repose sur (MW) et sur la division de Grosse-Klönne, dont la preuve est chez Güntzer, non lue.
5. **Rédaction (§ 31.1).** Renvoi aux §§ 27.1–27.2, existence de la flèche par faible complétude, notation $F|_{V''}$, couples et sous-catégorie pleine.
6. **Rédaction (§ 31.4).** On justifie que $\lim\mathfrak F$ s'injecte dans $\bigcap_FF\,A_\tau(\mathbb A^1)$.
7. **Cohérence.** Le chapeau du § 27 et le § 27.5 renvoient maintenant au § 31.
8. **$h_P^{n+1}$.** « Se traiterait de même » devient « devrait se traiter de façon analogue », avec les différences : idéaux non principaux, ordre par inclusion, division successive.

**Confirmé par la relecture.**
- Les flèches vers $\Pi_{V,F}$, leur unicité, et le sens de l'ordre sur $\mathcal P$ ; la non-filtrance par $T_1$ et $T_2$.
- La contractilité de $T/\mathcal P$ et de $V/\pi$, et le sens des catégories $u\downarrow j$.
- $R\lim_{\mathcal O^{\mathrm{op}}}G=G(\mathbb A^1)$.
- La suite exacte longue, $\Gamma(C')=\Gamma(h_P^2)$ et $H^b(C')=E_1^{1,b}$.
- $A_\tau(\mathbb A^1)$ est l'algèbre de (A) au § 6, et l'application est la substitution, y compris sur les objets à pôles.

## 33. Attaque de ${\lim}^2\mathfrak F=0$ : une dichotomie sur un ouvert fixé

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.* **La nullité de ${\lim}^2\mathfrak F$ n'est pas démontrée, et elle n'est pas réfutée.** On obtient en revanche, sur un ouvert fixé $U$, un résultat qui change la stratégie : **(A) sur $U$ et $H^1(C'_U,\mathcal O_K)=0$ sont incompatibles.** L'argument coupe le système $\mathfrak F$ par $t-a$, puis compare avec la fibre en $a$, où la compacité linéaire tue les $\lim^n$ supérieurs mais pas le $\lim^1$. Le passage à $C'$ tout entier est fait au § 34. *(Corrigé au § 35, point 1.)*

### 33.1 Le cadre

- $U=D(f)$ est fixé, $R=K\langle t\rangle^\dagger_f$, et $\mathcal P_U$ est le préordre filtrant des objets principaux au-dessus de $U$ (§ 27.2).
- Sur $\mathcal P_U^{\mathrm{op}}$, on a le système $\mathfrak F_U=(F\,A_\tau)_F$ et la suite exacte $0\to\mathfrak F_U\to A_\tau\to\Pi\to0$ (§ 29.3).
- On a $\Gamma(C'_U,\mathcal O_K)/A_\tau\simeq{\lim}^1\mathfrak F_U$ et $H^1(C'_U,\mathcal O_K)\simeq{\lim}^1\Pi\simeq{\lim}^2\mathfrak F_U$.
- On fixe $a\in W$ dont la réduction est dans $U$, et l'on pose $\pi=t-a\in R$.

### 33.2 La coupure par $t-a$

**Lemme 1.** On a $A_\tau/\pi A_\tau\simeq\mathcal O_a$, l'algèbre des séries à coefficients dans $K$ qui convergent sur le disque ouvert $|w|<1$.

*Preuve.*
- *Surjectivité.* Une série de $\mathcal O_a$, constante en $t$, est dans $A_\tau$.
- *Noyau.* Si $G=\sum a_n(t)w^n\in A_\tau$ vérifie $G(a,w)=0$, alors chaque $a_n$ s'écrit $(t-a)a'_n$ avec $a'_n\in R$.
  - Sur un voisinage affinoïde $X$ du tube, le principe du maximum sur le disque $|t-a|\le|p|$ donne $|a'_n|_X\le|p|^{-1}|a_n|_X$.
  - Cette borne est uniforme en $n$, donc $G'=\sum a'_nw^n$ est dans chaque $A_r$, puis dans $A_\tau$. $\square$

**Lemme 2.** Pour tout $F\in\mathcal P_U$, $F\,A_\tau/\pi F\,A_\tau\simeq F(a,w)\,\mathcal O_a$. On a donc une suite exacte de systèmes sur $\mathcal P_U^{\mathrm{op}}$ :
$$0\to\mathfrak F_U\xrightarrow{\ \pi\ }\mathfrak F_U\to\mathfrak F_a\to0,\qquad\mathfrak F_a(F)=F(a,w)\,\mathcal O_a.$$

*Preuve.*
- $\pi$ est injectif sur $F\,A_\tau$, car $A_\tau$ est intègre.
- Le quotient s'envoie sur $F(a,w)\,\mathcal O_a$. Cette application est injective. Si $F(a,w)G(a,w)=0$, alors $G(a,w)=0$, puisque $F(a,w)$, de réduction $w^N$, est non nul dans l'anneau intègre $\mathcal O_a$. Donc $G\in\pi A_\tau$ par le lemme 1, et $FG\in\pi F\,A_\tau$. C'est l'égalité $F\,A_\tau\cap\pi A_\tau=\pi F\,A_\tau$. *(Corrigé au § 35, point 6.)* $\square$

### 33.3 La fibre : $\lim^1$ non nul, $\lim^{\ge2}$ nuls

- Pour chaque $F$, $F(a,w)$ a ses $N$ zéros dans $|w|\le|p|^{1/N}$ (polygone de Newton). On a $F(a,w)=P_F\cdot E$, avec $P_F\in W[w]$ distingué et $E\in\mathcal O_a^\times$ : préparation de Weierstrass sur chaque $|w|\le r$, puis unicité et recollement. *(Corrigé au § 35, point 9.)*
- Donc $\Pi_a(F):=\mathcal O_a/F(a,w)\mathcal O_a=K[w]/(P_F)$, où $P_F$ est le polynôme distingué associé. C'est un espace de dimension finie.
- On a la suite exacte $0\to\mathfrak F_a\to\mathcal O_a\to\Pi_a\to0$.
  - $\mathcal O_a$ est constant sur un préordre filtrant : son $R\lim$ est $\mathcal O_a$, en degré $0$.
  - $\Pi_a$ est un système d'espaces de dimension finie, à transitions surjectives, sur un préordre filtrant : ses $\lim^n$, $n\ge1$, sont nuls (compacité linéaire ; Jensen, LNM 254, cité de mémoire, comme au § 27.4).
- D'où :
$$\lim\mathfrak F_a=0,\qquad{\lim}^1\mathfrak F_a=\operatorname{coker}\bigl(\mathcal O_a\to\lim_F\Pi_a(F)\bigr),\qquad{\lim}^n\mathfrak F_a=0\ (n\ge2).$$

**Lemme 3.** ${\lim}^1\mathfrak F_a\neq0$.

*Preuve.*
- *Construction.* Soit $\Phi$ l'indicatrice du disque fermé $|w|\le|p|$ sur les points de $\bar K$ du disque ouvert. Elle est localement constante, puisqu'un disque fermé est ouvert, et invariante par Galois.
  - Pour chaque $F$, on prend en chaque zéro $z$ de $P_F$, de multiplicité $m_z$, le germe de $\Phi$ modulo $(w-z)^{m_z}$.
  - Le lemme chinois et la descente galoisienne donnent un élément $\varphi_F\in K[w]/(P_F)$.
  - Si $F'=FE$, alors $P_F\mid P_{F'}$ et $\varphi_{F'}\mapsto\varphi_F$. La famille $(\varphi_F)$ est donc dans $\lim\Pi_a$.
- *Elle ne vient pas de $\mathcal O_a$.*
  - Les $F=w-p\lambda$, $\lambda\in W$, sont dans $\mathcal P_U$. Une série $g\in\mathcal O_a$ qui relève $(\varphi_F)$ vaut donc $1$ aux points $p\lambda$, en nombre infini dans $|w|\le|p|$. Par Strassman sur ce disque, $g=1$.
  - Or $F=w^2-p$ est aussi dans $\mathcal P_U$, et ses zéros $\pm p^{1/2}$ sont hors de $|w|\le|p|$. On devrait donc avoir $g(\pm p^{1/2})=0$. Contradiction. $\square$

*Remarque.* Le même argument, avec toutes les indicatrices de disques fermés, montre que ${\lim}^1\mathfrak F_a$ est de dimension infinie.

### 33.4 La dichotomie

La suite exacte longue de $R\lim$ appliquée au lemme 2 donne, avec ${\lim}^2\mathfrak F_a=0$ :
$${\lim}^1\mathfrak F_U\xrightarrow{\ \pi\ }{\lim}^1\mathfrak F_U\xrightarrow{\ \mathrm{res}_a\ }{\lim}^1\mathfrak F_a\to{\lim}^2\mathfrak F_U\xrightarrow{\ \pi\ }{\lim}^2\mathfrak F_U\to0.$$

**Théorème.** Soit $a\in W$ dont la réduction est dans $U$.
1. $t-a$ agit surjectivement sur $H^1(C'_U,\mathcal O_K)$.
2. On a $H^1(C'_U,\mathcal O_K)[t-a]\simeq\operatorname{coker}\bigl(\Gamma(C'_U,\mathcal O_K)\to\lim_F(\Pi_{F,K}/(t-a))\bigr)$, où $\lim_F(\Pi_{F,K}/(t-a))=\lim_F\Pi_a(F)$ diffère de $\Gamma/(t-a)$. *(Corrigé au § 35, point 8.)* C'est le défaut de relèvement, en sections globales, des familles compatibles de la fibre en $a$.
3. **(A) sur $U$ entraîne $H^1(C'_U,\mathcal O_K)\neq0$.** En effet, si ${\lim}^1\mathfrak F_U=0$, alors ${\lim}^1\mathfrak F_a$, non nul par le lemme 3, s'injecte dans ${\lim}^2\mathfrak F_U$.
4. Par contraposée, et avec en plus la surjectivité de $\mathrm{res}_a$, si $H^1(C'_U,\mathcal O_K)=0$, alors $\mathrm{res}_a$ est surjective et ${\lim}^1\mathfrak F_U\neq0$ : (A) est fausse sur $U$. Toute famille compatible de la fibre en $a$, par exemple l'indicatrice $\Phi$, est alors la restriction d'une section globale sur $C'_U$.

*Preuve.* Le point 1 est le dernier terme de la suite. Pour le point 2, on combine la suite avec ${\lim}^1\mathfrak F_a=\lim\Pi_a/\mathcal O_a$ et $\Gamma/A_\tau={\lim}^1\mathfrak F_U$. Les points 3 et 4 en découlent directement. $\square$

En degré supérieur, on a aussi : $t-a$ est bijectif sur $H^b(C'_U,\mathcal O_K)={\lim}^{b+1}\mathfrak F_U$ pour $b\ge2$, puisque ${\lim}^{b}\mathfrak F_a={\lim}^{b+1}\mathfrak F_a=0$.

### 33.5 Lecture, et ce qui reste

- **Le test du point.** *Le cadre n'est pas encore précisé : avec $X_0=\operatorname{Spec}k$ et $P=(\operatorname{Spec}k,W)$, $h_P^2$ est final et il n'y a pas de disque. Il faut viser les $(B,b_0,u)$ avec $B/p\to k$ à noyau nilpotent, $b_0\equiv a$ et $u$ nilpotent modulo $p$, dont le tube est un bidisque ouvert, et une version de (MW) sans variable.* *(Corrigé au § 35, point 4.)* Au-dessus d'un point ($A_0=k$), les objets sont finis sur $W$ par (MW), et les $\Pi$ sont de dimension finie sur $K$. Les $\lim^n$, $n\ge1$, sont donc nuls, tandis que $\Gamma(h_P^2,\mathcal O_K)$ est formé de « fonctions-germes » sur les points du disque ouvert, comme $\Phi$, et non de fonctions analytiques. Le complexe des $\Gamma(h_P^{n+1})$ est alors un complexe de Čech de fonctions sur les puissances d'un ensemble non vide, qui est acyclique en degré $>0$, et l'on retrouve bien $K$. Au-dessus d'un point, (A) est donc fausse et sans conséquence. *Esquisse, non vérifiée.*
- **Ce que cela suggère sur $U$.** Le théorème montre que, sur un ouvert fixé, la stratégie « (A), puis ${\lim}^2=0$ » est impossible.
  - Le modèle du point **ne transpose pas** : au-dessus d'un point, (A) échoue à cause de fonctions-germes comme $\Phi$, dont la série de Taylor en $0$ est triviale. Sur $U$, le théorème U (§§ 7.1, 8) interdit ce mécanisme, car $\Gamma$ s'injecte dans $R[[w]]$. *(Corrigé au § 35, point 3.)*
  - Un défaut de (A) sur $U$ devrait donc venir de séries formelles naturelles hors de $A_\tau$, ce que les §§ 6–19 ont cherché sans en trouver.
  - Aucune des deux branches n'est donc favorisée par ce qui précède. *(Le § 37 tranche : $E_1^{1,1}\neq0$, et la branche « $H^1=0$ » est vide.)*
- **Portée exacte.** Le théorème porte sur $C'_U$, et non sur $C'$ tout entier.
  - Pour $C'$, la coupure par $t-a$ fonctionne aussi. Le système quotient est porté par la partie $\mathcal P^{\bar a}$ des $(V,F)$ avec $\bar a\in V$, qui est stable vers le haut, et son $R\lim$ se calcule sur $\mathcal P^{\bar a}$ (l'extension par zéro est adjointe à droite de la restriction, qui est exacte).
  - Mais $\mathcal P^{\bar a}$ n'est pas filtrant (§ 22), et la compacité linéaire ne s'applique plus telle quelle. Il faudrait que $\mathcal P^{\bar a}\to\mathcal D$, vers les diviseurs finis du disque ouvert, soit cofinal. *(Fait au § 34.)*
  - Le lien entre (A) au sens global du § 6 et (A) sur $U$ n'est pas fait non plus.
- **Ouvert.** La nullité de ${\lim}^2\mathfrak F$ (sur $U$ et sur $\mathcal P$), et donc la condition (ii), ainsi que la question de savoir laquelle des deux branches de la dichotomie a lieu.

### 33.6 Bilan

| | état |
|---|---|
| coupure $0\to\mathfrak F_U\xrightarrow{t-a}\mathfrak F_U\to\mathfrak F_a\to0$ | établi |
| ${\lim}^{\ge2}\mathfrak F_a=0$ | établi, modulo Jensen (compacité linéaire, cité de mémoire) |
| ${\lim}^1\mathfrak F_a\neq0$ (indicatrice d'un disque fermé) | établi |
| $t-a$ surjectif sur $H^1(C'_U)$, bijectif sur $H^{\ge2}(C'_U)$ | établi, avec ${\lim}^{\ge1}$ nul pour les espaces de dimension finie (preuve par dualité au § 35, point 5) |
| **(A) sur $U$ $\Rightarrow H^1(C'_U,\mathcal O_K)\neq0$** | établi, sous (MW) et Grosse-Klönne 1.3 (i) ; Jensen n'y sert pas *(Corrigé au § 35, point 5.)* |
| au-dessus d'un point : (A) fausse, $H^{\ge1}=0$ | esquisse |
| même dichotomie pour $C'$ tout entier | fait au § 34 (cofinalité vers les diviseurs, par un zigzag) |
| ${\lim}^2\mathfrak F=0$, condition (ii) | **ouvert** |

## 34. Extension de la dichotomie à $C'=C/h_P^2$ tout entier

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. Ce paragraphe s'appuie sur les lemmes 1 à 3 du § 33, relus au § 35 (points 6 et 9).* *(Corrigé au § 36, point 5.)* **L'extension est faite : la condition (A) du § 6 (globale) entraîne $E_1^{1,1}=H^1(h_P^2,\mathcal O_K)\neq0$.** L'obstacle signalé au § 33.5 était que $\mathcal P^{\bar a}$ n'est pas filtrant. Il ne gêne pas les points 2 à 4 du théorème, qui n'utilisent ni la filtrance, ni la compacité linéaire, ni le lemme 5. Le zigzag du lemme 5 sert seulement au point 1, la surjectivité de $t-a$ sur $E_1^{1,1}$ : il montre que $\mathcal P^{\bar a}\to\mathcal D$ est cofinal, sans filtrance. *(Corrigé au § 36, point 3.)*

### 34.1 La coupure globale

On fixe $a\in W$ et l'on pose $\pi=t-a$, élément de toutes les $A_\tau(V)$, compatible aux restrictions.

- **Si $\bar a\in V$**, les lemmes 1 et 2 du § 33, appliqués avec $f=g_V$, donnent $F\,A_\tau(V)/\pi F\,A_\tau(V)\simeq F(a,w)\,\mathcal O_a$.
- **Si $\bar a\notin V$**, $t-\bar a$ divise $g_V$, donc $t-\bar a$ est inversible dans $k[t]_{g_V}$. Il en est de même de $t-a$ dans $W\langle t\rangle^\dagger_V$, par réduction modulo $p$ puis $1+pW\langle t\rangle^\dagger_V$. Le quotient est alors nul.
- D'où une suite exacte de préfaisceaux sur $\mathcal P$ :
$$0\to\mathfrak F\xrightarrow{\ \pi\ }\mathfrak F\to j_!\mathfrak G\to0.$$
  - $j:\mathcal P^{\bar a}\hookrightarrow\mathcal P$ est l'inclusion de la partie $\{(V,F):\bar a\in V\}$, qui est stable vers le haut.
  - $\mathfrak G(V,F)=F(a,w)\,\mathcal O_a$ sur $\mathcal P^{\bar a}$.
  - $j_!$ est l'extension par zéro. *Attention : c'est ici l'adjoint à droite de la restriction ($=\mathrm{Ran}_j=j_*$, nul hors de $\mathcal P^{\bar a}$), et non le $\mathrm{Lan}_j$ usuel.*

**Lemme 4.** $R\lim_{\mathcal P^{\mathrm{op}}}j_!\mathfrak G=R\lim_{(\mathcal P^{\bar a})^{\mathrm{op}}}\mathfrak G$.

*Preuve.*
- Pour un préfaisceau $M$ sur $\mathcal P$, un morphisme $M\to j_!N$ est une famille $M(x)\to N(x)$ pour $x\in\mathcal P^{\bar a}$. Les carrés de naturalité pour $x\le y$ ne portent que sur $x\in\mathcal P^{\bar a}$, donc sur $y\in\mathcal P^{\bar a}$, puisque la partie est stable vers le haut.
- Donc $j_!$ est adjoint à droite de la restriction $j^*$. Comme $j^*$ est exacte, $j_!$ préserve les injectifs, et $j_!$ est exact.
- On conclut par $R\lim_{\mathcal P^{\mathrm{op}}}=R\mathrm{Hom}(\mathbb Z,-)$ et $j^*\mathbb Z=\mathbb Z$. $\square$

### 34.2 Cofinalité vers les diviseurs, sans filtrance

On note $\mathcal D$ l'ensemble des polynômes unitaires $P\in K[w]$ dont les racines sont dans le disque ouvert $|w|<1$, ordonné par divisibilité. C'est un ensemble filtrant, par le ppcm.
- Comme $K$ est absolument non ramifié, un tel $P$ s'écrit $w^N-ph(w)$ avec $h\in W[w]$ : ses coefficients non dominants sont dans l'idéal maximal $pW$.
- $(\mathbb A^1,P)$ est donc un objet principal, constant en $t$.

Soit $\varphi:\mathcal P^{\bar a}\to\mathcal D$, $(V,F)\mapsto P_{F(a,\cdot)}$, le polynôme distingué de $F(a,w)$ (§ 33.3). Il est croissant : si $F|_{V''}=F''E$, alors, en $t=a$, $P_{F''}\mid P_F$. On convient que $\mathcal D$ ne contient pas $P=1$, puisque $(\mathbb A^1,1)$ n'est pas un objet ; la variante $P=w$ du lemme 5 couvre ce cas.

**Lemme 5.** Pour tout $P\in\mathcal D$, la partie $Q_P=\{(V,F)\in\mathcal P^{\bar a}:P\mid P_{F(a,\cdot)}\}$ est contractile. Avec $P=w$, on obtient aussi que $\mathcal P^{\bar a}$ est contractile, en remplaçant $Q_P$ par $\mathcal P^{\bar a}$.

*Preuve.* On définit trois applications croissantes $Q_P\to Q_P$ :
- $\alpha(V,F)=(V,FP)$ ;
- $\beta(V,F)=(V,P)$ ;
- $\gamma(V,F)=(\mathbb A^1,P)$, qui est constante.

Elles sont bien à valeurs dans $Q_P$, et croissantes : si $F'|_V=FE$, alors $F'P|_V=FP\,E$.

On a, point par point, $\mathrm{id}\le\alpha$, $\beta\le\alpha$ et $\beta\le\gamma$.
- $(V,F)\le(V,FP)$, car $F\mid FP$.
- $(V,P)\le(V,FP)$.
- $(V,P)\le(\mathbb A^1,P)$, par restriction.

Une inégalité point par point entre applications croissantes donne une homotopie entre les applications induites sur les nerfs. Donc $\mathrm{id}\simeq\alpha\simeq\beta\simeq\gamma$, qui est constante, et $Q_P$ est contractile. $\square$

*Remarque.* C'est exactement là que la non-filtrance du § 22 cesse de gêner. Deux objets au-dessus d'ouverts différents n'ont pas de majorant commun, mais chacun est relié à $(\mathbb A^1,P)$ par un zigzag $\le\ \ge\ \le$ qui dépend fonctoriellement de l'objet.

**Conséquence.** On applique le lemme de cofinalité, démontré au § 36, point 1, à $u=\varphi^{\mathrm{op}}$, pour lequel la catégorie relative à $P$ est $Q_P^{\mathrm{op}}$. *(Corrigé au § 36, point 1.)*
- Le système $\Pi_a=(K[w]/(P_{F(a,\cdot)}))$ est tiré de $\Pi_{\mathcal D}:P\mapsto K[w]/(P)$, système d'espaces de dimension finie à transitions surjectives sur un ensemble filtrant. Donc
$$R\lim_{(\mathcal P^{\bar a})^{\mathrm{op}}}\Pi_a=R\lim_{\mathcal D^{\mathrm{op}}}\Pi_{\mathcal D}=\lim_{\mathcal D}K[w]/(P)\quad\text{en degré }0$$
  (compacité linéaire, démontrée par dualité au § 35, point 5). *(Corrigé au § 36, point 2.)*
- $\mathcal P^{\bar a}$ étant contractile, $R\lim$ du système constant $\mathcal O_a$ vaut $\mathcal O_a$, en degré $0$.
- Par $0\to\mathfrak G\to\mathcal O_a\to\Pi_a\to0$, on obtient
$$\lim\mathfrak G=0,\qquad{\lim}^1\mathfrak G=\operatorname{coker}\Bigl(\mathcal O_a\to\lim_{P\in\mathcal D}K[w]/(P)\Bigr)\neq0,\qquad{\lim}^{\ge2}\mathfrak G=0.$$
  La non-nullité est celle du lemme 3 du § 33 : l'indicatrice de $|w|\le|p|$, avec $w-p\lambda$ et $w^2-p$ dans $\mathcal D$.

### 34.3 Le théorème global

Par la suite exacte longue et le lemme 4 :
$${\lim}^1\mathfrak F\xrightarrow{\ \pi\ }{\lim}^1\mathfrak F\to{\lim}^1\mathfrak G\to{\lim}^2\mathfrak F\xrightarrow{\ \pi\ }{\lim}^2\mathfrak F\to0.$$

**Théorème.** Les applications sont prises sur $\mathcal P$, avec ${\lim}^1\mathfrak F=\Gamma(h_P^2,\mathcal O_K)/A_\tau(\mathbb A^1)$ et ${\lim}^2\mathfrak F=E_1^{1,1}$ (§ 31.4).
1. Pour tout $a\in W$, $t-a$ agit surjectivement sur $E_1^{1,1}=H^1(h_P^2,\mathcal O_K)$, et bijectivement sur $H^b(h_P^2,\mathcal O_K)$ pour $b\ge2$.
2. On a $E_1^{1,1}[t-a]\simeq\operatorname{coker}\bigl(\Gamma(h_P^2,\mathcal O_K)\to\lim_{\mathcal D}K[w]/(P)\bigr)$, où la flèche est la restriction à la fibre $t=a$.
3. **(A) (§ 6, sous la forme du § 31.4) entraîne $E_1^{1,1}\neq0$.**
La suite donne en fait : (A) entraîne $E_1^{1,1}[t-a]\neq0$ pour **tout** $a\in W$. *(Corrigé au § 36, point 6.)*
4. Par contraposée, et avec en plus la surjectivité de la restriction, si $E_1^{1,1}[t-a]=0$ pour un seul $a$, alors (A) est fausse. Toute famille compatible de jets formels aux points du disque ouvert de la fibre en $a$ (un élément de $\lim_{\mathcal D}K[w]/(P)=\prod_z\widehat{\mathcal O}_z$), par exemple celle de l'indicatrice d'un disque fermé, est alors la restriction d'une section de $\mathcal O_K$ sur $h_P^2$.

*Preuve.* On passe directement par la suite $0\to\Pi\xrightarrow{t-a}\Pi\to j_!\Pi_a\to0$ sur $\mathcal P$. Elle est exacte, car $\Pi_{V,F,K}$ est libre sur un anneau intègre et $t-a$ est inversible quand $\bar a\notin V$. Avec le lemme 4 et la cofinalité, on obtient
$$0\to\Gamma\xrightarrow{t-a}\Gamma\to\lim_{\mathcal D}K[w]/(P)\to E_1^{1,1}\xrightarrow{t-a}E_1^{1,1}\to{\lim}^1\Pi_a=0,$$
d'où les points 1 et 2, sans passer par la naturalité des connectants. Le point 3 n'a besoin que de la famille $\Phi$, qui ne se relève pas, puisque $(\mathbb A^1,w-p\lambda)$ et $(\mathbb A^1,w^2-p)$ sont dans $\mathcal P^{\bar a}$, du lemme 4 et du § 31. La bijectivité en degré $\ge2$ vient de la suite avec $\mathfrak F$ du § 34.1. *(Corrigé au § 36, point 4.)* $\square$

### 34.4 Ce que cela change pour (ii) et pour (i)

- **La condition suffisante $E_1^{1,1}=0$ pour (ii) et la condition (A) s'excluent.** On ne peut pas avoir les deux.
- **(ii) n'est pas réfutée.** Elle demande l'injectivité de $d_2$ sur $E_2^{1,1}$. Comme $E_1^{0,1}=0$, on a $E_2^{1,1}=\ker\bigl(d_1:E_1^{1,1}\to H^1(h_P^3,\mathcal O_K)\bigr)$, un sous-objet de $E_1^{1,1}$ ; (ii) demande donc aussi $H^1(h_P^3)$. *(Corrigé au § 36, point 7.)* Si (A) vaut, $E_1^{1,1}\neq0$, et (ii) doit alors s'établir au niveau de $E_2$.
- **La voie analytique de (i).** La condition (a) (§ 4) portait sur des fonctions du tube. Si $E_1^{1,1}=0$, (A) est fausse : les sections de $\mathcal O_K$ sur $h_P^2$ ne sont pas toutes des fonctions du tube. Par le théorème U, ces sections restent déterminées par leur série de Taylor à la diagonale : il y aurait des séries formelles naturelles, non convergentes sur le tube, que les §§ 6–19 n'ont pas trouvées. Plus précisément, la section $s$ qui relève l'indicatrice a une série $S$ avec $S(a,w)=1$ exactement (sa composante sur les $(\mathbb A^1,w^m)$), alors que $s$ vaut $0$ en $(a,\pm p^{1/2})$ sur $(\mathbb A^1,w^2-p)$. Par le théorème U sur $C'_U$, $S\notin A_\tau(U)$ pour aucun $U\ni\bar a$, bien que sa fibre en $a$ converge : le défaut serait une non-uniformité en $t$ (cf. § 20, point 16). *(Corrigé au § 36, point 6.)* Le modèle du point ne s'applique pas ici (§ 35, point 3).
- **Ce qui reste ouvert.**
  - Laquelle des deux branches a lieu. *(Tranché au § 37 : $E_1^{1,1}\neq0$ ; (A) reste ouverte.)*
  - Le calcul de $E_1^{1,1}$ et de $E_2^{1,1}$.
  - La condition (ii).
  - La condition (i), réexaminée dans l'une ou l'autre branche.

### 34.5 Bilan

| | état |
|---|---|
| coupure globale $0\to\mathfrak F\xrightarrow{t-a}\mathfrak F\to j_!\mathfrak G\to0$ | établi (lemmes 1–2 du § 33, relus au § 35) |
| $R\lim_{\mathcal P}j_!=R\lim_{\mathcal P^{\bar a}}$ | établi (adjonction) |
| $\mathcal P^{\bar a}$ et les $Q_P$ contractiles, malgré la non-filtrance | établi (zigzag $\alpha,\beta,\gamma$) |
| $\lim^1\mathfrak G\neq0$, $\lim^{\ge2}\mathfrak G=0$ | établi (§ 35, point 5 ; § 36, point 1) |
| **(A) $\Rightarrow E_1^{1,1}\neq0$ ; $E_1^{1,1}=0\Rightarrow$ (A) fausse** | établi, sous (MW) et Grosse-Klönne 1.3 (i), avec le lemme 4 et le § 31 ; ni le lemme 5 ni la compacité linéaire n'y servent *(Corrigé au § 36, point 3.)* |
| laquelle des branches | tranché au § 37 ($E_1^{1,1}\neq0$) |
| (ii) ; (i) | **ouvert** |

## 35. Relecture adverse du § 33

*Même jour. La relecture est faite par une autre instance de la même machine, lancée avant le § 34. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide un énoncé du § 33.** Les corrections sont faites sur place (« Corrigé au § 35, point n »).

1. **Surénoncé négatif.** Le § 33 déclarait non fait le passage à $C'$ tout entier. Le § 34 l'a fait entre-temps. La relecture en donne aussi une preuve plus courte, qui passe directement par $0\to\Pi\xrightarrow{t-a}\Pi\to\Pi/(t-a)\to0$ sur $\mathcal P$.
   - Les points 2 à 4 du théorème ne demandent ni la filtrance ni la compacité linéaire.
   - La famille $\Phi$ est dans $\lim_{\mathcal P^{\bar a}}\Pi_a$.
   - Sous (A), l'image de $\Gamma$ est celle de $\mathcal O_a$, et Strassman conclut.
   - Le zigzag du § 34 ne sert donc qu'au point 1 : la surjectivité de $t-a$ sur $E_1^{1,1}$.
2. **Surénoncé, conséquence du point 1.** Plusieurs passages traitaient les deux annulations comme deux étapes compatibles : le § 10.3, les §§ 31.4–31.6 et la trouvaille. Elles s'excluent. Des renvois sont ajoutés.
3. **Surénoncé : l'heuristique du point.**
   - Au-dessus d'un point, (A) échoue par des fonctions-germes dont la série de Taylor est triviale.
   - Sur $U$ et sur $\mathbb A^1$, le théorème U interdit ce mécanisme, car $\Gamma$ s'injecte dans $R[[w]]$.
   - L'heuristique « (A) fausse, $H^1=0$ » est retirée des §§ 33.5 et 34.4, et de la trouvaille. Aucune des deux branches n'est favorisée.
4. **Lacune : le « test du point ».** Son cadre n'est pas défini : pour $X_0=\operatorname{Spec}k$, $h_P^2$ est final. Le cadre à viser est indiqué, et le statut reste « esquisse ».
5. **Citation : Jensen.**
   - L'énoncé est vrai pour tout ensemble ordonné filtrant, même sans surjectivité des transitions. Le complexe de Roos du système $(M_i)$ est le dual du complexe bar du système direct $(M_i^*)$. Comme la colimite filtrante est exacte et que $\operatorname{Hom}_K(-,K)$ l'est aussi, ${\lim}^nM=(L_n\operatorname{colim}M^*)^*=0$ pour $n\ge1$.
   - La référence chez Jensen (LNM 254, théorème sur les modules linéairement compacts) reste à vérifier.
   - Les points 2 à 4 du théorème n'en dépendent pas : seul le point 1 (surjectivité, bijectivité en degré $\ge2$) l'utilise.
6. **Lacune mineure : le lemme 2.** L'injectivité demandait le lemme 1. C'est corrigé.
7. **Lacune mineure : la preuve du point 2.** Elle demandait la naturalité des connectants. La suite $0\to\Pi\to\Pi\to\Pi_a\to0$ donne le point 2 directement, et, avec ${\lim}^{\ge1}\Pi_a=0$, le point 1.
8. **Notation.** $\lim_F(\Pi_{F,K}/(t-a))$ diffère de $\Gamma/(t-a)$.
9. **§ 33.3.** La factorisation $F(a,w)=P_F\cdot E$ est maintenant justifiée par la préparation de Weierstrass sur chaque disque.
10. **Rédaction.** « En degré supérieur ». Le point 4 est une contraposée, pas une équivalence.
11. **Cohérence.** Les §§ 27.4 et 28, point 3, sont compatibles avec le § 33 : celui-ci rend précise l'heuristique « l'obstruction est globale en $t$ ».

**Confirmé par la relecture.**
- Lemme 1 : le disque $|t-a|\le|p|$ est dans $X$, la borne est uniforme, et la surconvergence conjointe passe.
- Lemme 2 (après le point 6), et $F(a,w)\neq0$.
- § 33.3 : les zéros, le quotient $K[w]/(P_F)$, le $R\lim$ du système constant, $\lim\mathfrak F_a=0$.
- Lemme 3 : la compatibilité pour les $F$ qui dépendent de $t$, et Strassman.
- § 33.4 : le sens de la suite longue et les points 1 à 4.
- § 33.5 : l'adjonction de l'extension par zéro et le support du quotient.
- Pas de contradiction avec le théorème U ni avec les §§ 7–10.

## 36. Relecture adverse du § 34

*Même jour. C'est la première relecture du § 34, faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide un énoncé du § 34.** Les corrections sont faites sur place (« Corrigé au § 36, point n »).

1. **Citation remplacée par une preuve : le lemme de cofinalité.** Les §§ 31.2, 31.3 et 34.2 citaient Bousfield–Kan de mémoire. Voici la preuve.
   - Soit $u:I\to J$ un foncteur entre petites catégories et $X$ un foncteur $J\to\mathrm{Ab}$. On a $R\lim_Iu^*X=R\mathrm{Hom}_I(\mathbb Z,u^*X)=R\mathrm{Hom}_J(L\,\mathrm{Lan}_u\mathbb Z,X)$.
   - $(L_q\,\mathrm{Lan}_u\mathbb Z)(j)=H_q\bigl(N(u/j)\bigr)$, où $u/j$ est la catégorie des $(i,\ u(i)\to j)$.
   - Si toutes les $u/j$ sont contractiles, alors $L\,\mathrm{Lan}_u\mathbb Z=\mathbb Z$, et $R\lim_Iu^*X=R\lim_JX$.
   - Ici, $u=\varphi^{\mathrm{op}}$ et $u/P=Q_P^{\mathrm{op}}$. De même aux §§ 31.2 ($u/T=(T/\mathcal P)^{\mathrm{op}}$) et 31.3 ($u/V=(V/\pi)^{\mathrm{op}}$). La variance est donc confirmée.
   - La formule pour $L_q\,\mathrm{Lan}_u$ est le calcul standard de l'extension de Kan à gauche dérivée, par la résolution bar. *Opus 5.5, vérifié par personne.*
2. **Citation de Jensen.** Elle est remplacée par un renvoi à la preuve par dualité du § 35, point 5.
3. **Dépendances mal attribuées.**
   - Le point 3 du théorème (« (A) $\Rightarrow E_1^{1,1}\neq0$ ») n'utilise ni le lemme 5 ni la compacité linéaire. Il lui faut seulement la famille $\Phi$, le lemme 4 et le § 31.
   - Le zigzag ne sert qu'au point 1.
   - Le chapeau et le tableau sont corrigés.
4. **Lacune mineure : la preuve du point 2.** Elle renvoyait au § 33.4, qui demandait la naturalité des connectants. Elle passe maintenant directement par $0\to\Pi\to\Pi\to j_!\Pi_a\to0$.
5. **Mentions périmées.** « en relecture » est remplacé par un renvoi au § 35.
6. **Renforcement et précision.**
   - (A) entraîne $E_1^{1,1}[t-a]\neq0$ pour **tout** $a$. Pour réfuter (A), il suffit donc de $E_1^{1,1}[t-a]=0$ pour un seul $a$.
   - Dans la branche $E_1^{1,1}=0$, la section qui relève l'indicatrice a une série de Taylor dont la fibre en $a$ converge, mais qui n'est dans aucun $A_\tau(U)$. Le défaut serait donc une non-uniformité en $t$.
7. **$E_2^{1,1}$.** Comme $E_1^{0,1}=0$, $E_2^{1,1}=\ker d_1$ est un sous-objet de $E_1^{1,1}$, et non seulement un sous-quotient. (ii) demande aussi $H^1(h_P^3)$.
8. **Rédaction.**
   - La notation $j_!$ désigne ici l'adjoint à droite de la restriction ; un avertissement est ajouté.
   - La croissance de $\varphi$ est écrite dans le cas général.
   - $P=1$ est exclu de $\mathcal D$.
   - On écrit « jets formels » à la place de « germes ».
9. **La trouvaille.**
   - La mention « no adversarial pass » était périmée. Elle est corrigée.
   - L'implication n'est plus attribuée au zigzag.

**Confirmé par la relecture.**
- L'inversibilité de $t-a$ hors de $\mathcal P^{\bar a}$, et le fait que les lemmes 1 et 2 ne demandent que $\bar a\in V$.
- Le lemme 4 : l'adjoint à droite est nul hors de $\mathcal P^{\bar a}$, donc c'est bien l'extension par zéro.
- $\mathcal D$ est filtrant ; ses coefficients sont dans $pW$ ; $\varphi$ est croissante.
- Le lemme 5 : $\alpha$, $\beta$ et $\gamma$, le sens des inégalités, et la variance de la catégorie relative.
- $\Pi_a=\varphi^*\Pi_{\mathcal D}$ strictement, $\lim\mathfrak G=0$, et ${\lim}^1\mathfrak G\neq0$.
- Le sens de la suite longue, la bijectivité en degré $\ge2$, et la linéarité des connectants.
- Le (A) visé est bien celui du § 6.
- (ii) n'est pas réfutée.
- La preuve par dualité du § 35, point 5.

## 37. La torsion de $E_1^{1,1}$ en un point $a$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne.* **Pour tout corps parfait $k$, $E_1^{1,1}[t-a]\neq0$ pour tout $a\in W$, sans hypothèse sur (A).** Donc $E_1^{1,1}=H^1(h_P^2,\mathcal O_K)\neq0$, et la condition suffisante « $E_1^{1,1}=0$ » pour (ii) n'est pas satisfaite. La condition (ii) n'est pas réfutée : elle se décide au niveau de $E_2^{1,1}=\ker d_1$. *(Corrigé au § 39, point 1.)* *Dans ce paragraphe, $S=\sum_ka_k(t)w^k$ désigne la série formelle notée $\Phi$ au § 12 ; $\Phi$ désigne l'indicatrice aux §§ 33–34.*

L'argument assemble deux résultats déjà écrits.
- La formule de torsion des §§ 34.3 et 36.
- La convergence locale en un point : § 15.1 si $k$ est fini, § 7.3 (norme de Gauss) si $k$ est infini.

### 37.1 La torsion en un point est un problème de relèvement de jets

Par le § 34.3, point 2 (avec la preuve du § 36, point 4) :
$$E_1^{1,1}[t-a]\simeq\operatorname{coker}\Bigl(\Gamma(h_P^2,\mathcal O_K)\xrightarrow{\ \mathrm{res}_a\ }\lim_{P\in\mathcal D}K[w]/(P)\Bigr).$$

**Lemme 6.** $\lim_{P\in\mathcal D}K[w]/(P)=\prod_z\widehat{\mathcal O}_z$. Le produit porte sur les orbites galoisiennes $z$ de points de $\bar K$ du disque ouvert $|w|<1$, et $\widehat{\mathcal O}_z$ est le complété de $K[w]$ en l'idéal maximal de $z$.

*Preuve.*
- Un $P\in\mathcal D$ se factorise en $\prod_z\mu_z^{m_z}$, où $\mu_z$ est le polynôme minimal de $z$.
- Le lemme chinois donne $K[w]/(P)=\prod_zK[w]/(\mu_z^{m_z})$.
- Les $\prod_{z\in S}\mu_z^{m}$, pour $S$ fini et $m$ entier, sont cofinaux dans $\mathcal D$. Les $\mu_z$ sont dans $\mathcal D$ par définition (unitaires, racines dans le disque ouvert). La non-ramification de $K$ sert seulement à faire de $(\mathbb A^1,P)$ un objet. *(Corrigé au § 39, point 4.)*
- On passe à la limite. $\square$

**La composante en $z=0$.** Pour $P=w^m$, l'objet $(\mathbb A^1,w^m)$ est le $m$-ième voisinage infinitésimal de la diagonale. La composante de $\mathrm{res}_a(s)$ dans $\widehat{\mathcal O}_0=K[[w]]$ est donc $S(a,w)=\sum_ka_k(a)w^k$, où $S=\sum_ka_k(t)w^k$ est la série formelle de $s$ à la diagonale (§§ 7.1, 12).

Conséquence : **si $E_1^{1,1}[t-a]=0$, toute série formelle $f\in K[[w]]$ est la fibre en $a$ d'une section.** On prend la famille qui vaut $f$ en $0$ et $0$ ailleurs, et on la relève.

### 37.2 Les fibres des sections convergent, pour tout $k$

*Si $k$ est infini* (corrigé au § 39, point 1), on n'a pas besoin d'interpolation. Pour $Q\in K[z]$, $\sup_{z\in W}|Q(z)|=\|Q\|_{\mathrm{Gauss}}$ : on normalise $Q$, sa réduction est un polynôme non nul sur un corps infini, qui a un non-zéro, et on relève. Baire en $\gamma$ (§ 15.1) vaut tel quel, et l'on applique la norme de Gauss à $Q(z)=g_n(w_0+p^sz)$, de degré $\le n/M$. Le terme $j=0$ donne $|a_n(a)|\le Cr_M^{-n}\rho^{-n/M}$, sans perte, comme au § 7.3. *Si $k$ est fini*, on prend $L=K$ au § 14 ($\varpi=p$, $O_L=W$). Dans les deux cas, le § 15.1 (ou sa variante) donne, pour toute section $s$ et tout $a\in W$, des constantes $C_a>0$ et $R_a>0$ avec
$$\sup_{D(a,\theta_a^-)}|a_k|\le C_aR_a^{-k}\qquad\text{pour tout }k.$$
En particulier, $|a_k(a)|\le C_aR_a^{-k}$ : **la série $S(a,w)$ a un rayon de convergence $\ge R_a>0$.**

Rappel de la preuve.
- On utilise les courbes $E_{a,\gamma}=W\langle t,y\rangle^\dagger/(y^M-p\gamma(t-a))$, avec $\gamma\in W^\times$, qui sont des objets principaux.
- La section y est dague sur $|y|\le|p|^{1/M}$.
- Baire en $\gamma$ fournit une boule où ces normes sont uniformément bornées.
- L'interpolation de Newton aux représentants de Teichmüller ($k$ fini), ou la norme de Gauss ($k$ infini), sépare les termes. Le terme $j=0$ donne la borne sur $a_k(a)$.

### 37.3 Le théorème

**Théorème.** Pour tout corps parfait $k$ et tout $a\in W$ :
1. la famille $f_0=(f,0,0,\dots)$, où $f\in K[[w]]$ est de rayon de convergence nul (par exemple $f=\sum_np^{-n^2}w^n$), n'est pas dans l'image de $\mathrm{res}_a$ ;
2. donc $E_1^{1,1}[t-a]\neq0$ ;
3. plus précisément, $E_1^{1,1}[t-a]$ se surjecte sur $K[[w]]/K[[w]]_{>0}$, le quotient de $K[[w]]$ par les séries de rayon de convergence $>0$. Ce quotient est de dimension infinie sur $K$ : les $f_e=\sum_np^{-n^e}w^n$, $e\in\mathbb Z_{\ge2}$, y sont indépendants, car dans une combinaison finie à coefficients non nuls le terme d'exposant $e$ maximal domine à partir d'un certain rang. *(Corrigé au § 39, point 3.)*

En particulier, **$E_1^{1,1}=H^1(h_P^2,\mathcal O_K)\neq0$, sans hypothèse sur (A).**

*Preuve.*
- Les points 1 et 2 découlent des §§ 37.1 et 37.2.
- Pour le point 3, on compose $\lim_{\mathcal D}\to K[[w]]$ (la composante en $0$) avec le quotient par $K[[w]]_{>0}$. L'image de $\Gamma$ y est nulle, par le § 37.2.
- La composante en $0$ est surjective, puisque le produit est direct. $\square$

La même preuve vaut pour $C'_U$, en remplaçant $\Gamma(h_P^2)$ par $\Gamma(C'_U)$ ; les courbes $E_{a,\gamma}$ sont au-dessus de tout ouvert contenant $\bar a$.

### 37.4 Ce que cela change

- **La dichotomie des §§ 33–34 est dépassée, pour tout $k$, sur $C'$ comme sur $C'_U$.** Sa branche « $E_1^{1,1}=0$, donc (A) fausse » est vide. (A) reste ouverte.
- **La voie « $E_1^{1,1}=0$ » vers (ii) est fermée, sans condition.** (ii) demande que $d_2$ soit injective sur $E_2^{1,1}=\ker\bigl(d_1:E_1^{1,1}\to H^1(h_P^3,\mathcal O_K)\bigr)$. La question suivante est donc : **les classes de torsion construites ici sont-elles tuées par $d_1$ ?** Attention : $d_1$ n'est pas linéaire pour l'action de $t$ par $b_0$, puisque la face $\partial_0$ change $b_0$ en $b_1$ (§ 39, point 6). *(Traité au § 38 : non.)*
- **Ce que ces classes représentent.** Un $1$-cocycle sur les flèches (§ 9.1, (R2)), $g(f)=(t-a)^{-1}(f^*\eta_T-\eta_{T'})$, où $\eta_T$ relève sur chaque objet la famille entière ($f$ en $0$, $0$ aux autres points). Il mesure l'impossibilité de choisir ces relèvements de façon naturelle. *(Corrigé au § 39, point 5.)*

### 37.5 Bilan

| | état |
|---|---|
| $E_1^{1,1}[t-a]=\operatorname{coker}(\Gamma\to\prod_z\widehat{\mathcal O}_z)$ ; la composante en $0$ est $S(a,\cdot)$ | établi |
| $S(a,\cdot)$ de rayon $>0$ pour toute section, tout $k$ (§ 15.1 ; § 7.3 pour $k$ infini) | établi, confirmé aux §§ 20 et 39, vérifié par personne |
| **$E_1^{1,1}[t-a]\neq0$, de dimension infinie, pour tout $a\in W$ et tout $k$ ; donc $E_1^{1,1}\neq0$** | établi, sous (MW), Grosse-Klönne 1.3 (i) (§ 29), l'acyclicité de Tate dague (§ 2 ; Grosse-Klönne, prop. 2.6), la cofinalité de $\mathcal P$ (§§ 31.2, 36), le lemme 4, le développement sur les courbes (§ 6.2) et le § 15.1 ; ni le lemme 5 ni la compacité linéaire n'y servent *(Corrigé au § 39, point 2.)* |
| $d_1$ sur ces classes ; $E_2^{1,1}$ ; condition (ii) | **ouvert** |

## 38. $d_1$ sur les classes de torsion du § 37

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. Ce paragraphe s'appuie sur le § 37, relu au § 39.* **Les classes à jet divergent en $0$ du § 37 ne survivent pas à $E_2$ : $d_1$ ne les annule pas.** *(Corrigé au § 41, point 4.)* L'argument repose sur une observation générale, valable pour tout $k$ : **une classe de $\ker d_1$ est antisymétrique pour l'échange des deux points**. Une classe de $(t-a)$-torsion antisymétrique est alors tuée par $u=b_1-b_0$, ce qui exclut un jet divergent en $0$.

### 38.1 Notations

- $E_1^{p,1}=H^1(h_P^{p+1},\mathcal O_K)$, et $d_1=\sum_{i=0}^{2}(-1)^i\partial_i^*:E_1^{1,1}\to E_1^{2,1}$, où $\partial_i:h_P^3\to h_P^2$ oublie $b_i$.
- Comme $E_1^{0,1}=0$, on a $E_2^{1,1}=\ker d_1$ (§ 36, point 7).
- $H^1(X,\mathcal O_K)$ est fonctoriel en le préfaisceau $X$. C'est un module sur $\Gamma(X,\mathcal O_K)$, et les images réciproques respectent cette structure : $\varphi^*(g\xi)=\varphi^*g\cdot\varphi^*\xi$.
- Sur $h_P^2$, on note $b_0,b_1\in\Gamma(h_P^2,\mathcal O_K)$ les deux points, et $u=b_1-b_0$. C'est l'image de $w$ par substitution ; $t$ désigne $b_0$.

### 38.2 Lemme : $\ker d_1$ est formé de classes antisymétriques

Soit $\sigma:h_P^2\to h_P^2$, $(b_0,b_1)\mapsto(b_1,b_0)$, et soit $\tau:h_P^2\to h_P^3$, $(b_0,b_1)\mapsto(b_0,b_1,b_0)$. Ce sont des morphismes de préfaisceaux.

**Lemme 7.** Pour tout $\xi\in E_1^{1,1}$, on a $\tau^*d_1\xi=\sigma^*\xi+\xi$. Donc $\xi\in\ker d_1$ entraîne $\sigma^*\xi=-\xi$.

*Preuve.*
- On calcule les composées : $\partial_0\circ\tau=\sigma$ ; $\partial_1\circ\tau=(b_0,b_0)$, qui se factorise par la diagonale $h_P\to h_P^2$ ; et $\partial_2\circ\tau=\mathrm{id}$.
- Or $H^1(h_P,\mathcal O_K)=H^1(C/P,\mathcal O_K)=0$, puisque $C/P$ a l'objet final $P$.
- D'où $\tau^*d_1\xi=\sigma^*\xi-0+\xi$. $\square$

Ce lemme ne demande ni que $k$ soit fini, ni rien des §§ 22–37.

### 38.3 Les classes de torsion antisymétriques sont tuées par $u$

**Lemme 8.** Si $\xi\in E_1^{1,1}$ vérifie $(b_0-a)\xi=0$ et $\sigma^*\xi=-\xi$, alors $u\,\xi=0$.

*Preuve.*
- $\sigma^*$ échange $b_0$ et $b_1$. Donc $(b_1-a)\sigma^*\xi=\sigma^*\bigl((b_0-a)\xi\bigr)=0$.
- Avec $\sigma^*\xi=-\xi$, on obtient $(b_1-a)\xi=0$.
- Donc $u\,\xi=(b_1-a)\xi-(b_0-a)\xi=0$. $\square$

En combinant les lemmes 7 et 8 : **$\ker d_1\cap E_1^{1,1}[t-a]$ est tué par l'idéal $(b_0-a,\ b_1-a)$ du point $(a,a)$ de la diagonale.**

### 38.4 Application aux classes du § 37

On reprend les notations des §§ 37.1–37.3, pour tout $k$ (§ 39, point 1).

- Soit $\delta_a:\prod_z\widehat{\mathcal O}_z\to E_1^{1,1}[t-a]$ le connectant, surjectif, de noyau $\mathrm{res}_a(\Gamma)$. On pose $\xi_\varphi=\delta_a(\varphi)$.
- **$\delta_a$ est $A_\tau(\mathbb A^1)$-linéaire**, et même $\Gamma(h_P^2,\mathcal O_K)$-linéaire : la multiplication par une section globale commute à $t-a$ sur la suite qui suit. *(Corrigé au § 41, point 6.)* La suite $0\to\Pi\to\Pi\to j_!\Pi_a\to0$ du § 36, point 4, est une suite de systèmes de $A_\tau(\mathbb A^1)$-modules. La structure de module qu'elle induit sur $E_1^{1,1}=R^1\lim\Pi$ est la restriction de celle de $\Gamma(h_P^2,\mathcal O_K)$ par la substitution, puisque $w$ agit sur $\Pi_F$ comme $u$. En particulier, $u\,\xi_\varphi=\xi_{w\varphi}$.
- **L'invariant $\lambda$.** On définit $\lambda:E_1^{1,1}[t-a]\to K[[w]]/K[[w]]_{>0}$ par $\xi_\varphi\mapsto$ la classe de la composante $\varphi_0$ de $\varphi$ en $0$.
  - $\lambda$ est bien défini, par le § 37.2 : l'image de $\Gamma$ a ses composantes en $0$ convergentes.
  - Il est compatible à $w$ : $\lambda(u\xi)=w\,\lambda(\xi)$.
- **Si $\xi\in\ker d_1\cap E_1^{1,1}[t-a]$, alors $\lambda(\xi)=0$.**
  - Par les lemmes 7 et 8, $u\xi=0$, donc $w\lambda(\xi)=0$.
  - Or si $wg$ a un rayon de convergence $>0$, $g$ aussi.

**Théorème.** Soit $k$ parfait quelconque et $a\in W$.
1. Pour toute $f\in K[[w]]$ de rayon de convergence nul, la classe $\xi_f$ du § 37.3 vérifie $d_1\xi_f\neq0$.
2. Plus précisément, $\ker(d_1|_{E_1^{1,1}[t-a]})\subset\ker\lambda$. Donc $d_1$ est injective sur tout sous-espace $V\subset E_1^{1,1}[t-a]$ tel que $V\cap\ker\lambda=0$, par exemple le $K$-espace, de dimension infinie, engendré par les $\xi_{f_e}$ ($d_1$ et $\lambda$ sont $K$-linéaires). *(Corrigé au § 41, point 1.)*
3. Les classes du § 37 ne sont donc pas dans $E_2^{1,1}$. Elles ne gênent pas la condition (ii).

Il y a même un témoin explicite : $\tau^*d_1\xi_f=\xi_f+\sigma^*\xi_f\neq0$ dans $H^1(h_P^2,\mathcal O_K)$.

### 38.5 Ce qui reste pour (ii)

- **Ce que le lemme 7 dit, pour tout $k$.** $E_2^{1,1}$ est contenu dans les classes antisymétriques $\{\xi:\sigma^*\xi=-\xi\}$. Dans la $(t-a)$-torsion, il est tué par l'idéal du point $(a,a)$.
- **Ce qui n'est pas traité.**
  - Les classes de torsion de $\ker\lambda$. Ce sont les $\xi_\varphi$ dont la composante en $0$ converge mais que $\Gamma$ ne relève pas, par exemple à cause des composantes en $z\neq0$.
  - Les classes hors de $\bigcup_{a\in W}E_1^{1,1}[t-a]$ (traité en partie au § 40). $t-a$ est surjectif pour tout $a\in W$ (§ 34.3), donc tout élément de $K\langle t\rangle^\dagger$ dont le polynôme de Weierstrass est scindé sur $W$ agit surjectivement. Rien n'est montré pour les irréductibles de degré $>1$ à racines dans le disque fermé, comme $t^2-p$. *(Corrigé au § 41, point 3.)*
  - *Précisé au § 41, point 2 :* la $(t-a)$-torsion de $E_2^{1,1}$ s'injecte dans $M/(t-a)M$, $M=I_\Delta/u\Gamma$, qui est nul sous (A). Les classes dont le jet en $0$ converge mais que $\Gamma$ ne relève pas ne sont en général pas tuées par $u$, donc pas dans $\ker d_1$.
  - Le noyau de $d_1$ sur ces classes, puis $d_2$ sur ce noyau.
- **Tout $k$.** Depuis le § 39, point 1, l'invariant $\lambda$ est défini pour tout $k$.

### 38.6 Bilan

| | état |
|---|---|
| lemme 7 : $\ker d_1\subset\{\sigma^*\xi=-\xi\}$ (tout $k$) | établi |
| lemme 8 : torsion antisymétrique tuée par $(b_0-a,b_1-a)$ (tout $k$) | établi |
| $\delta_a$ linéaire sur $A_\tau(\mathbb A^1)$ ; $u\xi_\varphi=\xi_{w\varphi}$ | établi |
| **$d_1\xi_f\neq0$ pour $f$ divergente, tout $k$ ; les classes du § 37 ne sont pas dans $E_2^{1,1}$** | établi, sous le § 37 (relu au § 39) |
| $E_2^{1,1}$ : torsion dans $\ker\lambda$, partie sans torsion, $d_2$ ; condition (ii) | **ouvert** |

## 39. Relecture adverse du § 37

*Même jour. La relecture est faite par une autre instance de la même machine, lancée avant le § 38. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide le théorème du § 37. Il vaut pour tout corps parfait $k$, et pas seulement pour $k$ fini.** Les corrections sont faites sur place (« Corrigé au § 39, point n »), aux §§ 37 et 38.

1. **Erreur par défaut : « $k$ infini : ouvert » était faux.**
   - Si $k$ est infini, la norme de Gauss d'un polynôme de $K[z]$ est atteinte sur $W$, et l'interpolation n'est pas nécessaire. Baire en $\gamma$ et la norme de Gauss donnent $|a_n(a)|\le Cr_M^{-n}\rho^{-n/M}$, comme le disait déjà le § 7.3.
   - Le texte se contredisait donc. Le théorème du § 37, et celui du § 38 à sa suite, valent pour tout $k$.
   - Les §§ 14.3 et 15.1 valent aussi pour $k$ infini, avec $\theta=\rho$.
2. **Dépendances.**
   - Il manquait l'acyclicité de Tate dague (§ 2), la cofinalité de $\mathcal P$ (§§ 31.2, 36), le lemme 4 et le développement sur les courbes (§ 6.2).
   - En revanche, ni le lemme 5 ni la compacité linéaire ne servent à la non-annulation : on peut prendre la limite sur $\mathcal P^{\bar a}$ et tirer la famille par $\varphi$, ce qui est injectif. Le lemme 5 ne sert qu'à l'identification exacte avec $\prod_z\widehat{\mathcal O}_z$.
3. **Lacune mineure.** La dimension infinie du quotient $K[[w]]/K[[w]]_{>0}$ est maintenant démontrée par les séries $f_e$.
4. **Lemme 6.** La justification de $\mu_z\in\mathcal D$ était inversée. C'est corrigé.
5. **Interprétation.** Le $1$-cocycle porte sur le relèvement de la famille entière, et pas seulement du jet en $0$.
6. **Remarque.** $d_1$ n'est pas linéaire pour l'action de $t$ par $b_0$. Le § 38 contourne ce point : il tire $d_1$ par $\tau$ et n'utilise la structure de module que face par face.
7. **Rédaction et cohérence.**
   - « n'est pas satisfaite » remplace « est fausse ».
   - $S$ remplace $\Phi$ pour la série formelle.
   - Les questions « laquelle des branches » des §§ 33.5, 34.4 et 34.5 renvoient maintenant au § 37.

**Confirmé par la relecture.**
- Le lemme 6 et la légitimité de la famille $(f,0,0,\dots)$.
- La composante en $0$ est $S(a,w)$, avec la même variable qu'au § 12.
- Le § 15.1 avec $L=K$ : la section est arbitraire, les $E_{a,\gamma}$ sont des objets du site de la page, et la formule de $g_n$ et le terme $j=0$ sont justes.
- Le point 3 du théorème, et le cas de $C'_U$.
- Le dépassement de la dichotomie, et $E_2^{1,1}=\ker d_1$.
- La cohérence avec le modèle du point (pas de courbes au-dessus d'un point), avec $H^1=0$, et avec le site de Zhang.

## 40. La partie sans torsion de $E_1^{1,1}$

*Ajout du même jour, sur demande. Opus 5.5, vérifié par personne. Ce paragraphe s'appuie sur les §§ 37–38, relus aux §§ 39 et 41.* **Le quotient de $E_1^{1,1}$ par sa $K[t]$-torsion est non nul, et même de rang infini sur $K[t]$, pour tout corps parfait $k$.** On en obtient des éléments en appliquant l'échange $\sigma$ des deux points aux classes de torsion du § 37. Ces classes ne sont pas dans $\ker d_1$, et leurs antisymétrisées non plus (§ 40.3, proposition ajoutée au § 42). *(Corrigé au § 42, point 2.)*

Ici, « torsion » s'entend pour la structure de $K[t]$-module donnée par $t=b_0$ (§ 38.1). On note $E=E_1^{1,1}$, $E_{\mathrm{tors}}=\{\xi:\exists\pi\in K[t]\smallsetminus\{0\},\ \pi(b_0)\xi=0\}$, et $\xi_f=\delta_a(f,0,0,\dots)$ comme au § 37.

### 40.1 Un calcul de déplacement

**Lemme 9.** Soit $\pi\in K[t]$, $a\in W$, et $\varphi\in\prod_z\widehat{\mathcal O}_z$. Alors $\pi(b_1)\,\xi_\varphi=\xi_{\pi(a+w)\varphi}$.

*Preuve.*
- Dans $\Gamma(h_P^2,\mathcal O_K)$, on a $\pi(b_0+u)-\pi(a+u)=(b_0-a)\,Q(b_0,u)$, avec $Q$ polynomial.
- Comme $(b_0-a)\xi_\varphi=0$, on obtient $\pi(b_1)\xi_\varphi=\pi(a+u)\xi_\varphi$.
- Or $\pi(a+u)$ est l'image de $\pi(a+w)\in A_\tau(\mathbb A^1)$, constant en $t$. Par la linéarité de $\delta_a$ (§ 38.4), $\pi(a+u)\xi_\varphi=\xi_{\pi(a+w)\varphi}$. $\square$

**Lemme 10.** Si $f\in K[[w]]$ est de rayon nul et $P\in K[w]$ est non nul, alors $Pf$ est de rayon nul.

*Preuve.*
- On écrit $P=w^mP_1$ avec $P_1(0)\neq0$. Alors $P_1$ est inversible parmi les séries convergentes.
- Si $Pf$ convergeait, $w^mf=Pf/P_1$ convergerait, et $f$ aussi. $\square$

### 40.2 Des classes sans torsion

**Théorème.** Soit $k$ parfait, $a\in W$, et $f\in K[[w]]$ de rayon nul. Alors $\eta_f:=\sigma^*\xi_f$ n'est pas de torsion : $\pi(b_0)\eta_f\neq0$ pour tout $\pi\in K[t]$ non nul.

*Preuve.*
- On a $\pi(b_0)\eta_f=\sigma^*\bigl(\pi(b_1)\xi_f\bigr)=\sigma^*\xi_{\pi(a+w)f}$, par le lemme 9.
- $\sigma^*$ est une involution, donc injective.
- Par le lemme 10, $\pi(a+w)f$ est de rayon nul. Donc $\lambda(\xi_{\pi(a+w)f})\neq0$, et $\xi_{\pi(a+w)f}\neq0$ (§ 38.4). $\square$

**Corollaire (dimension).** Soient $f_1,\dots,f_r$ des séries dont aucune combinaison $\sum P_if_i$, $P_i\in K[w]$ non tous nuls, ne converge. C'est le cas, par exemple, de $f_e=\sum_np^{-n^e}w^n$ pour des $e\in\mathbb Z_{\ge2}$ distincts (pour que $p^{-n^e}\in K$) *(Corrigé au § 42, point 3.)*, puisque le terme d'exposant maximal domine. Alors les images des $\eta_{f_i}$ dans $E/E_{\mathrm{tors}}$ sont $K(t)$-linéairement indépendantes.

*Preuve.*
- Si $\pi\sum_i\pi_i(b_0)\eta_{f_i}=0$, on applique $\sigma^*$ et le lemme 9 : $\xi_{\sum_i(\pi\pi_i)(a+w)f_i}=0$.
- Donc $\sum_i(\pi\pi_i)(a+w)f_i$ converge.
- Par hypothèse, $(\pi\pi_i)(a+w)=0$ pour tout $i$, donc $\pi_i=0$. $\square$

En particulier, **$E/E_{\mathrm{tors}}$ est de rang infini sur $K[t]$** : $(E/E_{\mathrm{tors}})\otimes_{K[t]}K(t)$ est de dimension infinie. *(Corrigé au § 42, point 2.)*

**$E/E_{\mathrm{tors}}$ est-il un $K(t)$-espace vectoriel ?** Il faudrait que $E$ soit divisible par tout $\pi\in K[t]$ non nul. *Esquisse, non écrite en détail :*
- pour $\pi=t-a$, $a\in W$, c'est le § 34.3 ;
- pour $\pi$ dont toutes les racines sont de valeur absolue $>1$, $\pi$ est une unité de $K\langle t\rangle^\dagger$ ;
- pour les autres $\pi$ irréductibles, il faudrait refaire les §§ 33–34 avec $K$ remplacé par $L=K[t]/(\pi)$. C'est plausible, mais ce n'est pas fait.

Si c'est le cas, $E\simeq E_{\mathrm{tors}}\oplus E_{\mathrm{tf}}$, avec $E_{\mathrm{tf}}$ un $K(t)$-espace vectoriel : $E_{\mathrm{tors}}$ est alors divisible, donc injectif sur l'anneau principal $K[t]$, et il se scinde.

### 40.3 $d_1$ sur ces classes, et ce qui échappe

- **$d_1\eta_f\neq0$.** Si $d_1\eta_f=0$, le lemme 7 donne $\sigma^*\eta_f=-\eta_f$, c'est-à-dire $\xi_f=-\sigma^*\xi_f$. La classe $\xi_f$ serait alors de $(t-a)$-torsion et antisymétrique, donc tuée par $u$ (lemme 8), ce qui contredit le § 38.4.
- **Les antisymétrisées échappent au test.**
  - Soit $\alpha_f=\xi_f-\sigma^*\xi_f$. Elle est antisymétrique, et elle n'est pas de torsion : $(b_0-a)\pi(b_0)\alpha_f=-(b_0-a)\pi(b_0)\eta_f$. Or $(b_0-a)\pi$ est non nul, donc ce produit est non nul par le théorème.
  - Mais $\tau^*d_1\alpha_f=\alpha_f+\sigma^*\alpha_f=0$ : le test du § 38 ne dit rien.
  - **$d_1\alpha_f\neq0$.** *(Corrigé au § 42, point 1.)* *Preuve de la relecture du § 42, reprise ici ; Opus 5.5, vérifié par personne.*
    - *Un test tordu.* $h_P^n(T)$ est l'ensemble des $n$-uplets de relèvements de $t$, et $u$ est dans le noyau nilpotent. Donc, pour $c\in W$, $\mu_c:(b_0,b_1)\mapsto(b_0,b_0+cu)$ est un morphisme $h_P^2\to h_P^2$, et $\tau_c=(b_0,b_1,b_0+cu)$ un morphisme $h_P^2\to h_P^3$. On a $\partial_0\tau_c=\mu_{1-c}\circ\sigma$, $\partial_1\tau_c=\mu_c$ et $\partial_2\tau_c=\mathrm{id}$, d'où
$$\tau_c^*d_1\xi=\sigma^*\mu_{1-c}^*\xi-\mu_c^*\xi+\xi.$$
      Pour $c=0$, on retrouve le lemme 7. Les huit applications « coordonnées » $\{b_0,b_1\}^3$ ne donnent que ce test-là.
    - **Proposition.** On pose $\ell_0=b_0-a$, $\ell_1=b_1-a$, $\ell_c=b_0+cu-a$. Soient $x_0\in E[\ell_0]$ et $x_1\in E[\ell_1]$. Si $d_1(x_0+x_1)=0$, alors $\lambda(x_0)=0$ et $\lambda(\sigma^*x_1)=0$.
    - *Preuve.*
      - $\mu_c^*$ fixe $b_0$, donc préserve $E[\ell_0]$. De plus, $\mu_c^*x_1$ et $\sigma^*\mu_{1-c}^*x_1$ sont tués par $\ell_c$, et $\sigma^*\mu_{1-c}^*x_0$ par $\ell_1$.
      - La relation $\tau_c^*d_1(x_0+x_1)=0$, multipliée par $\ell_1\ell_c$, donne $\ell_1\ell_c(x_0-\mu_c^*x_0)=0$.
      - Sur $E[\ell_0]$, $g\in\Gamma$ agit par $\mathrm{res}_a(g)$, puisque $\delta_a$ est $\Gamma$-linéaire. Or $\mathrm{res}_a(\ell_1\ell_c)=cw^2$.
      - Pour $c\in W^\times$, $\mu_c$ est un automorphisme qui fixe $b_0$. Il envoie $(V,F)$ sur $(V,c^NF(t,w/c))$, et $\mu_c^*\xi_\varphi=\xi_{\varphi'}$ avec $\varphi'_0(w)=\varphi_0(cw)$.
      - Donc, si $x_0=\xi_\varphi$, la série $cw^2\bigl(\varphi_0(w)-\varphi_0(cw)\bigr)$ converge.
      - On prend $c=1+2p$. On a $|1-c^n|\ge1/(pn)$ (lemme « lifting the exponent »). Les coefficients de $\varphi_0$ sont donc ceux d'une série convergente divisés par des facteurs de taille au plus polynomiale, et $\varphi_0$ converge : $\lambda(x_0)=0$.
      - Pour $x_1$, on applique le même argument à $\sigma^*$ de la relation. $\square$
    - Avec $x_0=\xi_f$ et $x_1=-\eta_f$, on obtient $d_1\alpha_f\neq0$ pour toute $f$ de rayon nul, pour tout $k$. Le § 38 est le cas $x_1=0$.
  - **La question suivante pour (ii)** porte donc sur la partie de $E$ hors de $\sum_a\bigl(E[\ell_0]+E[\ell_1]\bigr)$, et sur les classes de $\ker\lambda$.
- **Les cochaînes alternées.** *(Corrigé au § 42, point 4.)*
  - $S\mapsto H^1(h_P^S,\mathcal O_K)$ est un foncteur sur les ensembles finis non vides et toutes les applications, à valeurs dans les $K$-espaces vectoriels. Dans ce cas, le sous-complexe alterné calcule la même cohomologie.
  - *Preuve.* Le complexe plein est $\mathrm{Hom}(K[S^{\bullet+1}],F)$, et $K[S^{\bullet+1}]\to K$ est une résolution projective de $K$ dans la catégorie des foncteurs. Le complexe alterné est $\mathrm{Hom}(\Lambda^{\bullet+1}K[S],F)$ ; le complexe de Koszul est exact, et ses termes sont projectifs comme facteurs directs, en caractéristique $0$. La projection relève l'identité de $K$, donc c'est un quasi-isomorphisme. *Opus 5.5, vérifié par personne.*
  - Le lemme 7 en est le cas le plus simple. $E_2^{1,1}$ est le noyau de $d_1$ sur les classes alternées.

### 40.4 Bilan

| | état |
|---|---|
| lemme 9 : $\pi(b_1)\xi_\varphi=\xi_{\pi(a+w)\varphi}$ | établi (linéarité du § 38.4, confirmée au § 41) |
| **$\eta_f=\sigma^*\xi_f$ sans torsion ; $E/E_{\mathrm{tors}}$ de rang infini sur $K[t]$, pour tout $k$** | établi, sous les §§ 37–38 |
| $E$ divisible par tout $\pi\in K[t]$ ; $E_{\mathrm{tf}}$ espace vectoriel sur $K(t)$ | esquisse ($t-a$, $a\in W$ : établi ; irréductibles de degré $>1$ comme $t^2-p$ : non fait, § 41, point 3) |
| $d_1\eta_f\neq0$ | établi |
| $d_1\alpha_f\neq0$, et plus généralement $\ker d_1\cap(E[\ell_0]+E[\ell_1])\subset\{\lambda(x_0)=\lambda(\sigma^*x_1)=0\}$ | établi (test $\tau_c$, § 42, point 1) |
| $E_2^{1,1}$ hors de $\sum_a(E[\ell_0]+E[\ell_1])$ et sur $\ker\lambda$ | **ouvert** |
| $E_2^{1,1}$, $d_2$, condition (ii) | **ouvert** |

## 41. Relecture adverse du § 38

*Même jour. La relecture est faite par une autre instance de la même machine, lancée avant le § 40. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide les lemmes 7 et 8, ni le point 1 du théorème du § 38.** La relecture corrige un énoncé mal posé et donne un résultat plus fin. Les corrections sont faites sur place (« Corrigé au § 41, point n »).

1. **Erreur d'énoncé : le point 2 du théorème du § 38.4.** « $d_1$ induit une injection de $E_1^{1,1}[t-a]/\ker\lambda$ » n'est pas bien défini, puisqu'il faudrait $d_1(\ker\lambda)=0$. Ce qui est démontré est $\ker(d_1|_{E_1^{1,1}[t-a]})\subset\ker\lambda$. C'est corrigé.

2. **Résultat plus fin : ce qui reste exactement dans la torsion.** On note $I_\Delta=\ker\bigl(\Delta^*:\Gamma(h_P^2,\mathcal O_K)\to\Gamma(h_P,\mathcal O_K)\bigr)$ l'idéal des sections nulles sur la diagonale, et $M=I_\Delta/u\Gamma$. *Ajout de la relecture, repris ici ; Opus 5.5, vérifié par personne.*

   **Proposition.** $E_1^{1,1}[b_0-a,\,u]\simeq M/(t-a)M$, par $s\mapsto\delta_a(w^{-1}\mathrm{res}_as)$.

   *Preuve.*
   - Si $u\,\delta_a(\varphi)=0$, alors $w\varphi=\mathrm{res}_a(s)$ pour une section $s$.
   - Le terme constant de la composante en $0$ de $\mathrm{res}_a(s)$ est $(\Delta^*s)(a)$, qui est donc nul.
   - On remplace $s$ par $s-\mathrm{pr}_0^*\Delta^*s\in I_\Delta$, qui a la même image par $\mathrm{res}_a$.
   - Comme $w$ est inversible en $z\neq0$, on a $\varphi=w^{-1}\mathrm{res}_a(s)$.
   - Le noyau se calcule avec $\ker\mathrm{res}_a=(t-a)\Gamma$ (§ 34.3) et l'intégrité de $K\langle t\rangle^\dagger$. $\square$

   **Conséquences.**
   - Par les lemmes 7 et 8, $E_2^{1,1}\cap E_1^{1,1}[t-a]\hookrightarrow M/(t-a)M$. Cela contient l'énoncé avec $\lambda$, et c'est plus fin.
   - Les classes dont le jet en $0$ converge mais dont les composantes en $z\neq0$ sont arbitraires ne sont en général pas tuées par $u$. Elles ne sont donc pas dans $\ker d_1$. Le § 38.5 surestimait ce qui reste.
   - **Sous (A)**, $\Gamma=A_\tau(\mathbb A^1)$, et la division par $w$ dans l'algèbre du tube donne $I_\Delta=wA_\tau=u\Gamma$, donc $M=0$. **Sous (A), $E_2^{1,1}$ n'a de $(t-a)$-torsion pour aucun $a\in W$.**

3. **Surénoncé : « $E_1^{1,1}$ est un module divisible ».** Seule la surjectivité de $t-a$, pour $a\in W$, est démontrée. Rien n'est montré pour $t^2-p$ ou pour les autres irréductibles de degré $>1$ à racines dans le disque fermé. De plus, « la partie sans torsion » est un quotient, et non un sous-module.
4. **Surénoncé.** Le chapeau du § 38 et la trouvaille parlaient de « les classes de torsion du § 37 ». Seules les classes à jet divergent en $0$ sont exclues. C'est corrigé.
5. **La trouvaille.**
   - « What remains … torsion with convergent jet at 0 » est remplacé par la description exacte du point 2.
   - Le § 39 relit le § 37, pas le § 38.
6. **Mineur.**
   - $\delta_a$ est $\Gamma(h_P^2,\mathcal O_K)$-linéaire.
   - Le chapeau du document disait encore « aucune passe adverse ». C'est corrigé.

**Conséquence pour le § 40.** Son théorème n'utilise que le lemme 9 et le point 1 du § 38. Il tient donc. La divisibilité par tout polynôme y était déjà marquée comme esquisse ; la ligne du tableau précise maintenant le cas de $t^2-p$.

**Confirmé par la relecture.**
- La suite spectrale est celle du nerf de Čech de $h_P\to e$, avec $d_1=\sum(-1)^i\partial_i^*$.
- $E_1^{0,1}=0$, donc $E_2^{1,1}=\ker d_1$.
- Les composées $\partial_i\tau$, la fonctorialité, et la structure de module avec la semi-linéarité des images réciproques.
- L'identification $R^1\lim\Pi\simeq H^1(h_P^2)$ est compatible aux multiplications.
- $\lambda$ est bien défini, et $d_1\xi_f\neq0$.
- La conclusion « (ii) n'est pas réfutée » est correcte.

## 42. Relecture adverse du § 40

*Même jour. La relecture est faite par une autre instance de la même machine. Opus 5.5, vérifié par personne.* **Aucune erreur n'invalide les lemmes 9 et 10, ni le théorème du § 40.2 et son corollaire.** La relecture tranche la question laissée ouverte. Les corrections sont faites sur place (« Corrigé au § 42, point n »).

1. **La question ouverte est tranchée : $d_1\alpha_f\neq0$.** La relecture introduit les morphismes tordus $\mu_c:(b_0,b_1)\mapsto(b_0,b_0+cu)$ et $\tau_c=(b_0,b_1,b_0+cu)$. Les applications « coordonnées » vers $h_P^3$ ne donnaient que le test $\tau$. La proposition, écrite au § 40.3, montre que $\ker d_1\cap(E[\ell_0]+E[\ell_1])$ ne contient aucune classe dont la composante $x_0$ ou $\sigma^*x_1$ a un jet divergent. L'argument utilise $c=1+2p$ et la minoration $|1-c^n|\ge1/(pn)$, et il vaut pour tout $k$.
2. **Surénoncé.** « Dimension infinie sur $K(t)$ » devient « rang infini sur $K[t]$ », puisque la divisibilité n'est pas démontrée (§ 41, point 3). Le chapeau disait « ses éléments s'obtiennent » ; il dit maintenant « on en obtient des éléments ».
3. **Mineur.** $p^{-n^e}$ n'est dans $K$ que si $n^e$ est entier. On prend donc $e\in\mathbb Z_{\ge2}$, aux §§ 37.3 et 40.2. La domination du terme d'exposant maximal a été vérifiée.
4. **Une citation remplacée par une preuve : les cochaînes alternées.** Le foncteur $S\mapsto H^1(h_P^S,\mathcal O_K)$ est défini sur les ensembles finis et toutes les applications, à valeurs dans des espaces sur $K$, de caractéristique nulle. Le sous-complexe alterné calcule alors la même cohomologie, par la comparaison des résolutions $K[S^{\bullet+1}]$ et $\Lambda^{\bullet+1}K[S]$. La relecture a fait un contrôle numérique sur de petits foncteurs libres.
5. **Mentions périmées.** « Relecture en cours » est remplacé par un renvoi au § 41.
6. **Simplifications possibles, signalées.**
   - Le lemme 9 découle directement de $\mathrm{res}_a(b_1)=a+w$.
   - $d_1\eta_f\neq0$ se voit sans le lemme 8 : sinon $\eta_f=-\xi_f$ serait de torsion.
   - Le théorème vaut pour tout $\xi\in E[t-a]$ avec $\lambda(\xi)\neq0$.
7. **Cohérence avec le § 41.** L'injection $E_2^{1,1}[t-a]\hookrightarrow M/(t-a)M$ ne dit rien de $\eta_f$ ni de $\alpha_f$. En revanche, $\alpha_f$ est tuée par l'élément symétrique $(b_0-a)(b_1-a)$, ce qui rend possible le point 1.
8. **La trouvaille.** Elle dit maintenant « rang infini », et la question de $d_1\alpha_f$ y est tranchée.

**Confirmé par la relecture.**
- Le lemme 9, y compris quand $\pi(a+w)$ n'est pas une unité.
- Le lemme 10.
- Le théorème du § 40.2 : la semi-linéarité, l'injectivité de $\sigma^*$, et $\lambda\neq0\Rightarrow\xi\neq0$.
- Le corollaire.
- L'antisymétrie de $\alpha_f$, le fait qu'elle ne soit pas de torsion, et $\tau^*d_1\alpha_f=0$.
- L'esquisse de divisibilité, qui garde son statut.
- Les morphismes $\mu_c$ et $\tau_c$ sont bien définis.
