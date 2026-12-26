# Dossier 7, p. 17 : le site de Grothendieck sur $\mathbb A^1$, $\mathbb A^n$ et $\mathbb G_m$

*Calcul de l'édition (Opus 5.6, 26 décembre 2026), relu par deux passes adverses de la même machine, corrigé selon leurs remarques. Ni une personne ni un texte imprimé ne l'ont vérifié : c'est une étape propre de l'édition, pas un résultat établi.*

## 0. Ce qui est calculé, et sous quelles hypothèses

Soient $k$ un corps parfait de caractéristique $p$, $W = W(k)$, $K = W[1/p]$ et $X_0 = \mathbb A^1_k = \operatorname{Spec} k[t]$.

**Le site $C$ de la p. 17.**

- **Objets.** Un objet $T$ est la donnée $(U_0, B, B \to A_0)$, où :
  - $U_0 = D(f)$ est un ouvert affine de $X_0$, d'anneau $A_0 = k[t]_f$ ;
  - $B$ est une algèbre de Washnitzer–Monsky sur $W$, c'est-à-dire faiblement complète et de type fini ;
  - $B \to A_0$ est un $W$-homomorphisme surjectif, et le noyau de $B/pB \to A_0$ est nilpotent.

**Trois hypothèses, que la page ne fixe pas :**

- **(H1) Morphismes.** Un morphisme $T' \to T$ est donné par une inclusion $U_0' \subseteq U_0$ et un $W$-homomorphisme $B_T \to B_{T'}$ compatible avec les applications vers $A_0 \to A_0'$.
- **(H2) Topologie.** Les recouvrements d'un objet $T$ sont les familles de ses restrictions de Zariski $T|_{V_i}$, où les $V_i$ recouvrent $U_0$. C'est la « variante convenable de la zariskienne » ; c'est aussi la convention du site cristallin.
- **(H3) Faisceau.** On prend $\mathcal O_K : T \mapsto B_T \otimes K$. On ne traite pas $H(\mathcal O)\otimes K$, qui peut différer.

**Résultat.** Sous (H1) à (H3) :

$$H^0(C, \mathcal O_K) = K, \qquad H^1(C, \mathcal O_K) = 0.$$

Ce sont les valeurs de la cohomologie de Monsky–Washnitzer de $\mathbb A^1$. Le test a) est donc passé en degrés $0$ et $1$. **Les degrés $\geq 2$ ne sont pas calculés.** Or le test exige qu'ils soient nuls.

Le mécanisme tient en une phrase : les épaississements nilpotents de la diagonale, que la page admet (« pas purement infinitésimaux », mais infinitésimaux compris), donnent un lemme de Poincaré formel. C'est ce qui manque au site des relèvements plats d'Arabia–Mebkhout, où $H^1(\mathcal O_K) \neq 0$ (th. 8.3.1).

## 1. Réduction à la cohomologie de Čech

**L'objet $P$.** Soit $P = (\mathbb A^1, W\langle t\rangle^\dagger, t \mapsto t)$. Pour tout objet $T$, un relèvement $b \in B_T$ de $t|_{U_0}$ définit un morphisme $T \to P$, par $t \mapsto b$ (complétude faible). Ainsi :

- $h_P \to e$ est un épimorphisme ;
- $h_P^{n}(T)$ est l'ensemble des $n$-uplets de relèvements de $t$ dans $B_T$.

**$\mathcal O_K$ est un faisceau.** Pour un objet $T$ et un recouvrement $U_0=\bigcup D(\bar g_i)$, les restrictions sont $B\langle 1/\hat g_i\rangle^\dagger$ ; elles ne dépendent pas du relèvement $\hat g_i$, car un élément de $B$ dont l'image dans $A_0$ est inversible est inversible ($1+j$ avec $j$ nilpotent modulo $p$ est inversible dans une algèbre faiblement complète). Les domaines $\{|\hat g_i|\geq 1\}$ sont des domaines de Laurent qui recouvrent $\operatorname{Sp} B_K$, puisque les $\bar g_i$ engendrent l'idéal unité ; le théorème d'acyclicité de Tate pour les algèbres « dague » (Große-Klönne, *J. reine angew. Math.* 519, 2000) donne l'exactitude de $B_K\to\prod B\langle 1/\hat g_i\rangle^\dagger_K\rightrightarrows\cdots$. Les restrictions sont des monomorphismes, et $T|_V\times_T T'=T'|_{V\cap U_0'}$ : (H2) est une prétopologie.

**La suite spectrale.** La suite spectrale de Čech pour $h_P \to e$ donne
$$0 \to \check H^1 \to H^1(C,\mathcal O_K) \to H^1(h_P, \mathcal O_K).$$

**Nullité du dernier terme.** $P$ est final dans $C/P$. Donc $H^1(h_P,\mathcal O_K) = H^1(C/P, \mathcal O_K)$, qui est le $H^1$ de Čech sur les recouvrements de $P$. Par (H2), ce sont les recouvrements de Zariski $\{P|_{V_i}\}$, et $P|_{V_i}\times_P P|_{V_j} = P|_{V_i\cap V_j}$. On obtient donc le $H^1$ de Zariski du faisceau structural surconvergent $\otimes K$ sur $\mathbb A^1$. Il est nul : c'est l'acyclicité de Tate pour les algèbres dague (Große-Klönne 2000), appliquée à un recouvrement de $\operatorname{Sp}K\langle t\rangle^\dagger$ par des domaines de Laurent.

**Conclusion de l'étape.** $H^1(C,\mathcal O_K)$ est le $H^1$ du complexe
$$\Gamma(h_P,\mathcal O_K) = K\langle t\rangle^\dagger \to \Gamma(h_P^2,\mathcal O_K) \to \Gamma(h_P^3,\mathcal O_K).$$
Un 1-cocycle $\varphi$ associe à tout objet $T$ et à tout couple $(b_1,b_2)$ un élément $\varphi_T(b_1,b_2)\in B_{T,K}$. Cette association est naturelle en $T$ et vérifie
$$\varphi(b_1,b_3)=\varphi(b_1,b_2)+\varphi(b_2,b_3).$$

## 2. Les objets infinitésimaux

Posons :

- $D_m = (\mathbb A^1,\ W\langle t\rangle^\dagger[\varepsilon]/(\varepsilon^m))$, avec le couple $(t,\ t+\varepsilon)$ ;
- $E_m = (\mathbb A^1,\ W\langle t\rangle^\dagger[\varepsilon,\eta]/(\varepsilon,\eta)^m)$, avec le triplet $(t,\ t+\varepsilon,\ t+\varepsilon+\eta)$.

Ce sont des objets : modulo $p$, le noyau vers $k[t]$ est $(\varepsilon)$, resp. $(\varepsilon,\eta)$, qui est nilpotent.

**La série formelle $\Phi$.** On écrit $\varphi(D_m) = \sum_{k<m} a_k(t)\,\varepsilon^k$, avec $a_k \in K\langle t\rangle^\dagger$. Ces valeurs sont compatibles quand $m$ varie, d'où une série formelle $\Phi(t,\varepsilon)$, et $a_0 = 0$.

**L'équation de cocycle.** Elle se lit sur $E_m$. Le couple $(t+\varepsilon,\ t+\varepsilon+\eta)$ vient du morphisme $E_m \to D_m$ donné par $t \mapsto t+\varepsilon$ et $\varepsilon \mapsto \eta$. Ce morphisme est bien défini, car les coefficients de Taylor $g^{(k)}/k!$ d'une série entière surconvergente sont entiers. On obtient
$$\Phi(t,\varepsilon+\eta)=\Phi(t,\varepsilon)+\Phi(t+\varepsilon,\eta).$$

**Résolution.** Le coefficient de $\eta$ donne $a_k = a_1^{(k-1)}/k!$. Soit $F \in K\langle t\rangle^\dagger$ une primitive de $a_1$ : la primitive d'une série surconvergente est surconvergente, c'est le $H^1$ nul de Monsky–Washnitzer. Alors $\Phi(t,\varepsilon) = F(t+\varepsilon)-F(t)$.

**Le cocycle $\psi$.** Posons $\psi = \varphi - \delta F$, où $(\delta F)(b_1,b_2) = F(b_2)-F(b_1)$ ; cette expression a un sens par complétude faible. Alors $\psi$ est un cocycle, nul sur tous les $D_m$. Il reste à montrer que $\psi = 0$.

## 3. Nullité au voisinage de la diagonale

Soient $T = (B, b_1, b_2)$ et $u = b_2 - b_1$ ; $u$ appartient au noyau $J_0$ de $B\to A_0$.

**Les quotients $T_m$.** Pour tout $m$, $T_m = (U_0, B/u^mB)$ est un objet : c'est un quotient faiblement complet, et la surjection vers $A_0$ est conservée car $u \in J_0$. On dispose de deux morphismes :

- $T_m \to T$, par la projection $B \to B/u^m B$ ;
- $T_m \to D_m$, par $t\mapsto b_1$ et $\varepsilon\mapsto u$ ; il envoie le couple $(t,t+\varepsilon)$ sur $(b_1,b_2)$.

Par naturalité, l'image de $\psi_T$ dans $B_K/u^mB_K$ est nulle. Donc
$$\psi_T \in \bigcap_m u^m B_K.$$

## 4. L'astuce des points intermédiaires

Posons $R = W\langle t, 1/f\rangle^\dagger$. Alors $R_K$ est intègre et noethérien, et $B$ est une $R$-algèbre via $b_1$, car $f(b_1)$ est inversible.

**Hypothèse provisoire.** Supposons $B_K$ **fini et sans torsion** comme $R_K$-module ; le § 5 se ramène à ce cas. (La finitude est nécessaire : le théorème de Krull s'applique au $R_K$-module de type fini $B_K$, sur l'anneau noethérien $R_K$, et donne un élément $1+g_1a$ avec $a\in R_K$, non dans $B_K$.)

**Deux non-unités comaximales.** On choisit deux idéaux maximaux distincts $(\bar g_1)$ et $(\bar g_2)$ de $A_0 = k[t]_f$, et des relèvements $g_1, g_2 \in R$. L'idéal $(g_1,g_2)$ contient un élément $1+pr$, qui est inversible, donc $c_1g_1+c_2g_2 = 1$ avec $c_i \in R$, à coefficients entiers. Les $g_i$ ne sont pas des unités de $R_K$ : si $g_ih'=p^s$ dans $R$, on réduit modulo $p$ de proche en proche ($R$ est sans $p$-torsion et $\bar g_i$ n'est pas un diviseur de zéro) jusqu'à $g_ih''=1$, ce qui contredit $\bar g_i$ non inversible.

**Le point intermédiaire.** Posons $\delta_i = c_i g_i u$. Alors $\delta_1+\delta_2 = u$, et $b_3 = b_1+\delta_1 \in B$ est un troisième relèvement de $t$. Le cocycle donne
$$\psi(b_1,b_2) = \psi(b_1, b_1+\delta_1) + \psi(b_1+\delta_1, b_2).$$
Appliqué au couple $(b_1,b_1+\delta_1)$, le § 3 donne
$$\psi(b_1,b_1+\delta_1) \in \bigcap_m \delta_1^m B_K \subseteq \bigcap_m g_1^m B_K.$$

Par le théorème d'intersection de Krull (module de type fini sur l'anneau noethérien $R_K$), cette intersection est formée des $x$ tels que $(1+g_1a)x = 0$ pour un $a\in R_K$. Comme $g_1$ n'est pas une unité, $1+g_1a \neq 0$ dans l'anneau intègre $R_K$ ; comme $B_K$ est sans torsion, l'intersection est nulle. Il en va de même du second terme, avec $g_2$. Donc $\psi_T(b_1,b_2) = 0$.

## 5. Se ramener au cas sans torsion

Un objet général peut avoir des composantes isolées dans sa fibre générique. Par exemple, $W\langle t,e\rangle^\dagger/(et, e^2-pe)$ a un point isolé en $t=0,\ e=p$. On l'atteint par un objet plus gros qui le domine.

**Construction de $B''$.** Écrivons $B = R\langle x_1,\dots,x_r\rangle^\dagger/I$. Soient $g_i\in R$ relevant les images des $x_i$ dans $A_0$, et $y_i = x_i - g_i \in J_0$. Comme $J_0/pB$ est nilpotent, on a $J_0^M \subseteq pB$, donc $y_i^M = p\,h_i$ dans $B$. On relève $h_i$ en $H_i \in R\langle y\rangle^\dagger$ et l'on pose
$$B'' = R\langle y\rangle^\dagger/(y_i^M - pH_i)_i \twoheadrightarrow B.$$

**$B''$ est un objet.** On a $B''/p = A_0[y]/(y^M)$, et le noyau vers $A_0$, à savoir $(y)$, est nilpotent. On relève $u$ en $U \in \ker(B''\to A_0)$ ; le morphisme $T \to T'' = (B'', b_1, b_1+U)$ respecte les couples. Il suffit donc de traiter $T''$.

**$B''_K$ est libre de rang $M^r$ sur $R_K$.**

1. Par le théorème de finitude de Monsky–Washnitzer, comme $B''/p$ est fini sur $R/p$, $B''$ est fini sur $R$, engendré par les monômes $y^\alpha$ avec $\alpha_i<M$.
2. **La fibre en un point $a$ de $\operatorname{Sp} R_K$**, de corps résiduel $L$, est $\mathcal O_L[[y]]/(y_i^M - pH_i(a,y))\otimes L$. L'anneau $\mathcal O_L[[y]]$ est local régulier de dimension $r+1$. Le quotient par $(\pi, y_i^M - pH_i)$ est artinien. Donc $(\pi, y_i^M - pH_i)$ est un système de paramètres, donc une suite régulière. Ainsi $\pi$ n'est pas un diviseur de zéro sur le quotient, qui est libre de rang $\dim k_L[[y]]/(y^M) = M^r$.
3. **Conclusion.** On a une surjection $R_K^{M^r}\to B''_K$ dont toutes les fibres sont de dimension $M^r$. Son noyau est contenu dans $\bigcap_{\mathfrak m}\mathfrak m R_K^{M^r} = 0$, car $R_K$ est un anneau de Jacobson intègre.

On applique alors le § 4 à $T''$, ce qui donne $\psi_{T''} = 0$, puis $\psi_T = 0$.

## 6. Conclusion

- **Degré 1.** Tout 1-cocycle est un cobord $\delta F$ avec $F\in K\langle t\rangle^\dagger$. Donc $H^1(C,\mathcal O_K) = 0$.
- **Degré 0.** $H^0(C,\mathcal O_K) = \{f\in K\langle t\rangle^\dagger : f(b_1)=f(b_2)\}$. Sur $D_2$, la condition s'écrit $f'(t)\varepsilon = 0$, donc $f$ est constante : $H^0 = K$.

## 7. L'espace affine $\mathbb A^n_k$

Même cadre, avec $X_0=\mathbb A^n_k$, $P=(\mathbb A^n, W\langle x_1,\dots,x_n\rangle^\dagger)$ ; les couples deviennent des couples de $n$-uplets de relèvements $(b_1,b_2)$, et $u=b_2-b_1$ a ses $n$ coordonnées dans $J_0$.

- **§ 1** passe tel quel (acyclicité de Tate sur $\operatorname{Sp}K\langle x\rangle^\dagger$).
- **§ 2.** Sur $D_m=W\langle x\rangle^\dagger[\varepsilon_1..\varepsilon_n]/(\varepsilon)^m$, on obtient $\Phi(x,\varepsilon)=\sum_\alpha a_\alpha(x)\varepsilon^\alpha$, et l'équation de cocycle sur $E_m$ s'écrit encore $\Phi(x,\varepsilon+\eta)=\Phi(x,\varepsilon)+\Phi(x+\varepsilon,\eta)$. Le terme linéaire en $\eta$ donne $\partial_{\varepsilon_i}\Phi(x,\varepsilon)=a_i(x+\varepsilon)$, où $a_i=a_{e_i}$. L'égalité des dérivées croisées impose $\partial_ja_i=\partial_ia_j$ : la forme $\omega=\sum a_i\,dx_i$ est **fermée**. Comme $H^1_{\mathrm{MW}}(\mathbb A^n)=0$ (lemme de Poincaré surconvergent, Monsky–Washnitzer), $\omega=dF$ avec $F\in K\langle x\rangle^\dagger$, et $\Phi(x,\varepsilon)=F(x+\varepsilon)-F(x)$ (les deux membres s'annulent en $\varepsilon=0$ et ont mêmes dérivées en $\varepsilon$).
- **§ 3** : $T_m=(U_0, B/(u_1,\dots,u_n)^m)$, avec $T_m\to D_m$, $\varepsilon_i\mapsto u_i$. On obtient $\psi_T\in\bigcap_m (u)^mB_K$.
- **§ 4** : avec $R=W\langle x,1/f\rangle^\dagger$, on choisit deux idéaux maximaux distincts $\mathfrak m_1,\mathfrak m_2$ de $A_0$, puis (restes chinois) $\bar g_1\in\mathfrak m_1$ avec $\bar g_1\equiv1$ modulo $\mathfrak m_2$, et $\bar g_2=1-\bar g_1\in\mathfrak m_2$ : deux non-unités de somme $1$, que l'on relève dans $R$. Alors $\delta_1=c_1g_1u$ et $\bigcap_m(\delta_1)^mB_K\subseteq\bigcap_m g_1^mB_K$. Rien n'utilisait la dimension $1$.
- **§ 5** est indépendant de la dimension de $R$.

**Conclusion.** $H^0(C_{\mathbb A^n},\mathcal O_K)=K$ et $H^1(C_{\mathbb A^n},\mathcal O_K)=0$ pour tout $n\ge1$.

## 8. Un test non trivial : le tore $\mathbb G_{m,k}$

Ici $X_0=\operatorname{Spec}k[t,t^{-1}]$ et $P=(\mathbb G_m, W\langle t,t^{-1}\rangle^\dagger)$ ; tout relèvement $b$ de $t$ est inversible (même argument qu'au § 1). Les §§ 1 à 5 passent tels quels, avec $R=W\langle t,t^{-1},1/f\rangle^\dagger$. Ils donnent :

**(a) Injectivité.** L'application $\varphi\mapsto[a_1\,dt]$ va de $H^1(C,\mathcal O_K)$ dans $H^1_{\mathrm{MW}}(\mathbb G_m)=K\langle t,t^{-1}\rangle^\dagger dt\,/\,dK\langle t,t^{-1}\rangle^\dagger$. Elle est bien définie ($\delta F\mapsto dF$) et injective : si $a_1=F'$, alors $\varphi-\delta F$ s'annule sur les $D_m$, donc partout (§§ 3–5).

**(b) Surjectivité.** $H^1_{\mathrm{MW}}(\mathbb G_m)=K\cdot dt/t$. On pose
$$\lambda(b_1,b_2)=\log(b_2/b_1)=\log\bigl(1+u/b_1\bigr).$$
- *Convergence.* $j=u/b_1$ est nilpotent modulo $p$ : $j^N=p\,h$ avec $h\in B$. Alors $\log(1+j)=\sum_{r<N}\sum_{m\ge0}\pm\,j^{r}p^mh^m/(r+Nm)$, à un signe près pour chaque terme, est l'évaluation en $(j,h)$ d'une série en deux variables dont les coefficients décroissent comme $p^m/(r+Nm)$ : elle est surconvergente (rayon $|p|^{-1}>1$ en $h$), donc s'évalue dans $B_K$ : le coefficient $p^m/(r+Nm)$ a une valuation $\ge m-\log_p(r+Nm)$, minorée par une constante et croissant linéairement en $m$, si bien que la série est dans $p^{-c}W\langle j,h\rangle^\dagger$ pour un $c$ fixe.
- *Cocycle.* $\log(b_3/b_1)=\log(b_2/b_1)+\log(b_3/b_2)$. Soit $S=W\langle t^{\pm1},j_1,j_2,h_1,h_2\rangle^\dagger/(j_i^N-p\,h_i)$, avec $b_2=t(1+j_1)$, $b_3=b_2(1+j_2)$ ; $S$ s'envoie dans tout objet muni d'un triplet (choix des $h_i$), et $j_3=j_1+j_2+j_1j_2$ vérifie $j_3^{2N-1}\in pS$. $S_K=K\langle t^{\pm1},j,h\rangle^\dagger/(j_i^N-ph_i)$ est lisse ($\partial/\partial h_i=-p$ est une unité de $K$), donc réduit : il suffit de vérifier l'identité en chaque point, où $|j_i|\le|p|^{1/N}<1$ et où l'identité classique du logarithme vaut. On la transporte dans $B_K$ par naturalité.
- *Choix de $h$.* Si $B$ a de la $p$-torsion, $h$ n'est pas unique ; deux choix diffèrent d'un élément de $p$-torsion, et les deux évaluations diffèrent d'un multiple de cet élément, nul dans $B_K$. De même pour chacun des trois logarithmes du cocycle.
- *Naturalité* : évidente, $\lambda$ est donnée par une série universelle.
- *Image* : sur $D_2$, $\lambda(t,t+\varepsilon)=\varepsilon/t$, donc $a_1\,dt=dt/t$.

**Conclusion.** $H^1(C_{\mathbb G_m},\mathcal O_K)=K\cdot[\lambda]\simeq H^1_{\mathrm{MW}}(\mathbb G_m)$ et $H^0=K$. Le site de la p. 17 redonne, en degrés $0$ et $1$, la cohomologie de Monsky–Washnitzer du tore.

## 9. Ce que cela dit de la classe d'Arabia–Mebkhout

**L'application de restriction.** Le site d'Arabia–Mebkhout (déf. 3.1.1) a pour objets des relèvements plats $U^\dagger$ au-dessus d'ouverts quelconques, et pour recouvrements les familles dont les ouverts recouvrent ; il ne s'envoie donc pas tel quel dans $C$. Mais pour $X$ séparé son topos est celui du sous-site affine (A–M, th. 3.3.2), et pour $\mathbb A^n$ et $\mathbb G_m$ les ouverts affines sont des $D(f)$. Les objets affines $(D(f),A^\dagger)$ (plats, noyau $pA^\dagger$, donc noyau nul modulo $p$) sont des objets de $C$ ; le foncteur d'inclusion $u$ est pleinement fidèle (les morphismes d'A–M sont exactement les homomorphismes relevant la restriction, rem. 3.1.3) ; il est continu (il préserve $T|_V\times_TT'=T'|_{V\cap U'}$) et cocontinu (tout recouvrement de $u(T)$ dans $C$ est formé de restrictions de Zariski, qui sont plates). Il induit donc un morphisme de topos, et des applications de restriction
$$H^q(C,\mathcal O_K)\longrightarrow H^q_{\mathrm{inf}}(X/K,\mathcal O_{/K})\qquad(q\ge0),$$
où $\mathcal O_K\circ u=\mathcal O_{/K}$ (sections sur un affine noethérien : $A^\dagger\otimes K$).

**Sur $\mathbb A^n$.** La source est nulle en degré $1$ (§ 7) et le but ne l'est pas (A–M, th. 8.3.1 et cor. 8.3.6). Ce qui compte est cette inégalité $H^1(C)=0\neq H^1_{\mathrm{inf}}$ ; il en découle formellement que **la classe du lemme 8.3.4 ne provient pas du site de la p. 17**. *Heuristique, non démontrée :* sur le cocycle, $\delta(g)=\operatorname{Log}\det(\partial g(x_i)/\partial x_j)$ demande que le premier point soit un système de coordonnées, ce que n'est pas un couple $(t,t+\varepsilon)$ de $D_2$ ; mais la démonstration utilise aussi les quotients non plats $B/u^m$ et l'astuce des points intermédiaires, tous absents du site d'A–M.

**Sur $\mathbb G_m$** (remarque du relecteur, non vérifiée jusqu'au bout) : la restriction est injective en degré $1$. Pour l'automorphisme $g(t)=(1+p)t$ du relèvement, $\lambda$ donne $\log(1+p)\neq0$, alors que tout $f(g(t))-f(t)$ avec $f\in K\langle t^{\pm1}\rangle^\dagger$ a un terme constant nul ; dans la description par cohomologie de groupe (A–M, th. 8.1.3), l'image de $\lambda$ n'est donc pas un cobord. La compatibilité de cette description avec l'application de restriction n'a pas été vérifiée.

Pour la question de la trouvaille `7-noninfinitesimal-site` : sur $\mathbb A^n$ et $\mathbb G_m$, en degrés $\le1$ et pour $\mathcal O_K=\mathcal O\otimes K$ pris comme faisceau, le site de la p. 17 se range du côté de Zhang, pas du côté d'Arabia–Mebkhout.

## 10. Ce qui reste à vérifier ou à faire

1. **Les degrés $\geq 2$.** Il faut les $H^b(h_P^{n}, \mathcal O_K)$ pour $n \geq 2$ (non représentables : $P\times P$ n'est pas un objet) et le reste de la suite spectrale. Non fait.
2. **Les références à localiser.** Le numéro du théorème de finitude de Monsky–Washnitzer (*Formal cohomology I*, Ann. of Math. 88, 1968, § 1, selon le relecteur, sans numéro sûr) ; le lemme de Poincaré surconvergent pour $\mathbb A^n$ dans le même article. *(Mise à jour, Opus 5.5, vérifié par personne : les numéros restent non localisés, l'article n'étant pas lu ; les deux énoncés sont démontrés dans `degres-superieurs-droite-affine.md`, §§ 23–25, et l'acyclicité de Tate du § 1 est localisée chez Grosse-Klönne, prop. 2.6.)*
3. **Les hypothèses.** Avec une topologie plus lâche que (H2), l'étape $H^1(h_P)=0$ est à refaire. Le faisceau $\mathcal O$ entier, dont la cohomologie serait ensuite tensorisée par $K$, n'est pas traité ; la p. 17 ne dit pas lequel des deux elle vise.
4. **Une $X_0$ lisse affine quelconque.** Il faudrait que tout objet reçoive un morphisme du relèvement de Monsky–Washnitzer de $X_0$ (propriété de relèvement des algèbres très lisses, le long d'un noyau nilpotent modulo $p$), puis refaire le § 2 avec les voisinages infinitésimaux de la diagonale et la surjectivité du § 8 avec des primitives locales. On s'attend à $H^1(C,\mathcal O_K)\simeq H^1_{\mathrm{MW}}(X_0)$ ; ce n'est pas démontré.
5. **Le test b)** de la p. 18 (relèvement propre et lisse) n'est pas abordé.
