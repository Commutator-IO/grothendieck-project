# Transcrire Grothendieck avec un modèle de langage : combien de carbone ?

Article (#121) : ce qu'ont coûté en énergie et en CO₂e la transcription et la lecture du fonds Grothendieck par des modèles de langage, comparé à l'empreinte des personnes qui éditent le même corpus.

- `article.tex` : version française, soumise à *Humanités numériques* (la charte éthique v1.4 demande des textes rédigés en français ; titre, résumé et 5 mots-clés en français et en anglais). Totaux de jetons du 7 novembre 2026 ; mise à jour du 12 décembre 2026 avec le rapport d'OpenAI sur l'énergie et l'eau par requête (décembre 2026) et Terminal-Bench 4.1, puis avec le rapport final du Shift Project sur l'IA et les centres de données (2025), et enfin (#272) avec les bornes de la part du dixième le plus lourd des requêtes, un paragraphe sur le prix et le plafond (Pigou, Montgomery, Weitzman) et un seuil de rentabilité sociale à la valeur du carbone de la commission Quinet (2019), chaque énoncé lié à son fichier Lean de `lean/Carbon`, sans nouveau décompte de jetons. Version du 12 décembre 2026 après la seconde relecture (`review/peer-review-2026-12-12.md`, section « Suites données ») : hypothèse d'intensité carbone dans les résumés et la conclusion, seuil de rentabilité posé comme une condition (avec le matériel et un exemple à 50 € de l'heure), paragraphe prix-plafond resserré, perte partielle des historiques signalée, noms des énoncés Lean imprimés sans lien.
- `article-en.tex` : version anglaise antérieure (chiffres de la revue du 7 novembre au matin), conservée pour référence.
- `article.bib` : bibliographie commune ; la revue applique son propre style CSL (Chicago auteur-date).
- `review/` : rapport de relecture et vérification des références.

Compiler avec `tectonic -X compile article.tex` (et `article-en.tex`). Plus aucun élément « À vérifier » (7 novembre 2026).
