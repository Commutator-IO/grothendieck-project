# Dossier 7, p. 17 : les degrés ≥ 2 sur $\mathbb A^1$ — réduction et obstacle

*Note de l'édition (Opus 5.5, 26 décembre 2026). Personne ne l'a vérifiée, et aucune passe adverse ne l'a relue. Elle **ne calcule pas** $H^q$ pour $q\ge2$. Elle établit deux choses. D'abord, une réduction à la cohomologie de la catégorie $C$. Ensuite, une suite spectrale où la moitié des termes s'annule. Elle montre enfin pourquoi la méthode de* `calcul-droite-affine.md` *(§§ 3–5) ne passe pas au degré 2.*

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

**Le début de la méthode passe.** Soit $\varphi$ un 2-cocycle naturel. Restreint aux objets infinitésimaux $E_m$ (triplets $t$, $t+\varepsilon$, $t+\varepsilon+\eta$), il donne un 2-cocycle du complexe de Čech–Alexander formel $K\langle t\rangle^\dagger[[\varepsilon_1,\dots,\varepsilon_n]]$. En caractéristique 0, ce complexe calcule la cohomologie de De Rham de $K\langle t\rangle^\dagger$, nulle en degré $\ge1$. C'est la comparaison du site infinitésimal avec De Rham (Grothendieck, « Crystals… », *Dix exposés*, § 4, numéro non vérifié). Formellement, $\varphi=\delta\Theta$, avec $\Theta(t,\varepsilon)$ une série formelle. Deux étapes manquent ensuite.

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
La série converge pour $|y|\le|p|^{1/M}$. Tout point $(a',c)$ de $Q$ tel que $|c|^M\le|p|$ est sur une telle courbe : on prend $a=a'-c^M/(p\gamma)$, quand $a$ est dans $W$, ou sur une variante sur un ordre. On a alors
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
| analyticité le long de toute courbe-objet, avec le développement de Taylor imposé à la diagonale | établi |
| analyticité conjointe sur le tube, condition (A) | **ouvert** : il manque une borne uniforme en $\gamma$ |
| objets non réduits hors de la diagonale | **ouvert** |
