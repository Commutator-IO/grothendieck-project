# Peer-review working draft — CARBON-2026-12-12

> Simulated referee report, requested by the author on his own manuscript (docs/carbon/article.tex, version of 7 November 2026 updated on 12 December 2026; compiled PDF published on the project site). Second round; the first is peer-review-2026-11-07.md. Working draft: the author must check every number and source before relying on it. No editorial decision is made or implied.

## Intake record

- Reviewer capacity: `author_requested_reader`
- Authorization: `author_request`, documented (the author owns the manuscript and asked for the reading); material status `public_preprint` (the PDF is on the project site)
- Peer-review model: `open` (pre-submission reading; the venue's own model has not been applied)
- Declared processing plan: `approved_ai_assistance`. The target venue (*Humanités numériques*) publishes an ethics charter but no AI policy, as the article itself says; the `ai_use.policy` field was set to `permitted_with_disclosure` on the strength of the owner's permission, and the article carries an AI statement.
- Intake validated with the skill's `validate_review_intake.py`: READY_FOR_LOCAL_REVIEW (warnings: no confidential-notes channel, competence limits, specialist review).
- Conflicts: none identified.
- Competence limits: data-centre engineering (power draw of specific accelerators, PUE of specific sites); environmental economics beyond the textbook results the article cites.

# Comments to authors

## Evidence-bounded summary

The manuscript estimates the energy use and greenhouse-gas emissions of a three-month project (7 August – 7 November 2026) in which one researcher used Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5 through Claude Code to transcribe 9,414 pages of Grothendieck's notes, write modernised readings, check statements in Lean and draft articles. Tokens logged from 24 September to 7 November (44 of 92 days) are weighted by list price, completed by an estimate for 478 subagents whose logs were deleted, multiplied by 0.5–5 mWh per output-equivalent token and 0.2–0.4 kgCO2e/kWh, and extrapolated by ×1.2–2.5. The headline is about 180 kgCO2e (20 kg – 2.1 t); a Mistral life-cycle cross-check gives five to nine times more. Since the first round the article added OpenAI's per-query energy and water report (December 2026), the Shift Project's 2025 final report, Terminal-Bench 4.1, sharp top-decile bounds proved in Lean, a water estimate, a breakdown by activity, a social break-even at the Quinet (2019) carbon value, and a paragraph on prices versus caps (Pigou, Montgomery, Weitzman) with Lean statements.

## Response to the first round

| Point (2026-11-07) | Status on 12 December |
|---|---|
| M1 price weights (cache read 0.01) | Addressed: published ratios used, 0.02 kept for the high weighting. Ratios re-checked on the pricing page today. |
| M2 extrapolation ×2–3 | Addressed: ×1.2–2.5, central ×1.5, with the repository proxies stated. |
| M3 central estimate undefined | Addressed: Method item 6 states every central parameter; `headline.py` reproduces every inference figure. |
| M4 CI from wall-clock time | Addressed, and improved beyond the request: job times from the API for 1,541 runs (271.5 h), Cloud Carbon Footprint coefficients, workload described correctly, Benaben et al. cited for the method only. |
| M5 Mistral cross-check | Addressed, with the right scope (marginal inference, hardware included, training not stated). |
| M6 ranges of the researcher comparison | Addressed in the body (0.4 % to a full year; 0.6 % to more than three times the group). Not carried into the conclusion (see m1 below). |
| M7 per-page comparison | Addressed: allocation, addition to human work and upper-bound character are all stated. |
| m1–m6 | All addressed (PUE vs grid intensity, Shift 2030 figure, per-token anchors cited, Haiku added, laptop 15–30 kWh, water now estimated). Figures were added and the scripts are in `computations/carbon/`. |

## Strengths

- Every number in Tables 1–3 and Figures 2–4 can be traced to `computations/carbon/headline.txt` and `activity.txt`; rerunning `headline.py` today reproduces all the derived figures exactly (see R1 for the one part that no longer reproduces).
- The OpenAI report is used carefully: its allocation key is described, its scope matched to the article's, its pretraining figure reported with the authors' own caveat, and its numbers are not converted into a per-token energy that the report does not support.
- The top-decile bound is a genuinely useful addition: three published statistics are turned into a sharp lower bound, proved in Lean, with the attaining distribution. All fifteen `\lean{File}{name}` links point to declarations that exist in `lean/Carbon/*.lean`; the Lean CI run on the last Carbon commit (12 December) succeeded and the files contain no `sorry`.
- The sensitivity sentence on grid intensity (0.52 kg/kWh gives about 310 kg) is exactly the kind of transparency a reader needs.

## Major comments

### Major comment R1

*the token table can no longer be reproduced from the logs*

- Location: Data, Table 1; Method item 6; `computations/carbon/headline.py`.
- Observation: Rerun today, `headline.py` reproduces every derived figure from `activity.txt`, but its optional recount of Table 1 from the local logs gives 17,266 messages and 126.3 M output-equivalent tokens instead of 19,235 and 133.0 M. Part of the logs from the start of the window has gone since 7 November, although the text says the retention period was lengthened that day.
- Evidence or criterion: Reproducibility of the primary data. The derived numbers are reproducible only from `activity.txt`, which is itself an output.
- Why it matters: Table 1 is the only measured input of the whole estimate. If the remaining logs keep shrinking, nobody, including the author, will be able to check it.
- Requested action: Export now a per-message token table (timestamp, model, the four token counts, activity label; no content) for 24 September – 7 November from whatever logs remain, commit it under `computations/carbon/`, and say in the Data section that the 19,235-message count was taken on 7 November and that part of the raw logs has since been lost. Check why logs older than the new retention setting disappeared.

### Major comment R2

*the carbon-intensity range now sits below the one direct comparison the article has*

- Location: Method item 3; Limits; Abstract; Conclusion.
- Observation: The article keeps 0.2–0.4 kgCO2e/kWh while the only in-production measurement it cites (OpenAI, U.S. sites, location-based, July 2026) gives about 0.52, and the Shift report quotes 458 g/kWh (2023) and 312 g/kWh (2030, Stated Policies) for the world mix (pp. 13–14). The text discusses this honestly but leaves the range unchanged, so the headline (180 kg) and its upper bound (2.1 t) are both conditional on servers sitting in grids cleaner than the U.S. or world average, for which the article has no evidence (the region field is "global" or "not_available").
- Evidence or criterion: Consistency between the stated uncertainty and the cited evidence.
- Why it matters: Readers will quote the central figure. The article's own numbers suggest it is more likely low than high.
- Requested action: (author's decision) either widen the range to 0.2–0.5 (central 0.35 would give about 210 kg; this changes the headline and must be recomputed with `headline.py`), or keep it and add one sentence to the abstract and conclusion that the central value assumes a grid cleaner than the U.S. average.

### Major comment R3

*the social break-even paragraph sits uneasily with the rest of the argument*

- Location: Section "Ordres de grandeur", paragraph "Un seuil de rentabilité sociale".
- Observation: (a) The paragraph values the damage of the central 0.18 t only; the hardware cross-check (×5–9) is mentioned, but training and the human checking time that the previous paragraph says every machine page still needs are not counted. (b) It speaks of the time the project "épargne", while the rebound section says the 180 kg "s'ajoutent à ce qui se serait fait sans eux" and that the machine reading does not replace a human edition. Both cannot be the frame at once. (c) "Le projet a une valeur sociale positive dès qu'il épargne … plus de 33 €" is a strong normative statement resting on a single price (the Quinet value) and an unknown (hours saved).
- Evidence or criterion: Internal consistency; M7 of the first round.
- Why it matters: Of all paragraphs added on 12 December, this one is the most likely to be quoted against the author by a reader who shares the ACNB's objection.
- Requested action: (author's decision) state the threshold as a condition ("si l'on admet que…") rather than as a conclusion, give it at the upper bound with hardware (about 0.83–1.5 t, i.e. 150–280 €), and say that the time spent checking machine pages counts against the time saved.

### Major comment R4

*the price-or-cap paragraph is long relative to what the article needs*

- Location: Section "L'effet rebond", paragraph "Un prix ou un plafond" and its footnote.
- Observation: The paragraph states five theorems (Pigou, least-cost cap, equal marginal benefit, supporting price, Weitzman) in a footprint article for a digital-humanities journal. The statements are correct as summarised (Weitzman's criterion is quoted the right way round), but only the last sentence connects them to the project. The footnote describes matheconlib pull request 595 as "encore en cours d'examen": on 12 December it is open and has received no review yet.
- Evidence or criterion: Proportion to the article's question; accuracy of the footnote.
- Why it matters: Reviewers of *Humanités numériques* may read the paragraph as off-topic, and the Lean links make it look heavier than it is.
- Requested action: (author's decision) shorten to the Weitzman point (uncertain abatement cost, which is this project's situation) and move the rest to a footnote or the Lean appendix; reword the footnote as "encore ouverte".

## Minor comments

### Minor comment m1

*the conclusion still gives only the centre of the researcher comparison*

- Location: Conclusion, first paragraph.
- Observation: "quelques pour cent de l'empreinte professionnelle annuelle d'un chercheur" holds at the centre; the body gives 0.4 % to about a full year.
- Evidence or criterion: Section "Ordres de grandeur", third paragraph.
- Why it matters: First-round M6.
- Requested action: Add "(de moins de 1 % à environ une année dans les cas extrêmes)".

### Minor comment m2

*page counts and batch counts do not add up*

- Location: Section 2; per-page paragraphs.
- Observation: 638 batches of twenty pages would be 12,760 pages, against 9,414 transcribed; `activity.txt` counts 9,528 page markers (2,630 before the window, 6,898 in it), against 9,414 "au 18 octobre" used as the per-page denominator.
- Evidence or criterion: Consistency between sections and with `activity.txt`.
- Why it matters: A reader can check these.
- Requested action: Say that batches are of at most twenty pages, and either use 9,528 (7 November) as the denominator or say why 9,414 (18 October) is kept. The per-page figure changes by about 1 %.

### Minor comment m3

*Splitwise does not state that energy per token falls with batch size*

- Location: Section 3, paragraph "Traitement par lots".
- Observation: "Plus le lot est grand, plus l'énergie par jeton baisse, jusqu'à ce que la mémoire soit pleine \citep{patel2024}". Patel et al. show that token-phase throughput rises with batch size until the machine runs out of memory (Section III-D) and that token-phase power barely varies (Section III-F); lower energy per token follows, but the paper does not say it.
- Evidence or criterion: Claim–source alignment.
- Why it matters: The sentence attributes to the source an inference the source does not make.
- Requested action: "le débit augmente avec la taille du lot jusqu'à ce que la mémoire soit pleine, à puissance presque constante, si bien que l'énergie par jeton baisse".

### Minor comment m4

*Shift Project figures need their scope*

- Location: Section 1.
- Observation: (a) The 630–920 MtCO2e for 2030 include data-centre construction and hardware manufacture (p. 12), not only electricity. (b) The 9 %/year growth (p. 14) is stated for the Stated Policies electricity case (about 600 Mt in 2030), not for the 630–920 Mt range in general. (c) The 200 TWh ceiling (p. 15) assumes a 90/10 use/manufacture split.
- Evidence or criterion: The Shift Project 2025, pp. 12–15, read in full text.
- Why it matters: The figures are quoted correctly but without the conditions that produce them.
- Requested action: Add "fabrication comprise" after the 630–920 Mt and "dans le scénario des politiques annoncées" after the 9 %.

### Minor comment m5

*OpenAI's water details*

- Location: paragraph "L'eau".
- Observation: (a) The report allocates reservoir evaporation to hydropower by the LBNL "primary-purpose" rule and uses gross evaporation; "toute l'évaporation des retenues" overstates it slightly. (b) The report suspects that its 0.002 mL median comes from a non-evaporatively cooled site that also reports domestic withdrawals (footnote 3, p. 5).
- Evidence or criterion: OpenAI report, Sections 3.1.2 and 3.4 (pp. 5, 10).
- Why it matters: Small accuracy points in a paragraph that already warns about scope.
- Requested action: "l'évaporation brute des retenues dont la production d'électricité est l'usage principal"; keep the closed-loop sentence.

### Minor comment m6

*rounding at two places*

- Location: Method item 5 and Table 2 (CI); section "Ordres de grandeur", last paragraph.
- Observation: 25.25 W × 420 h = 10.6 kWh, given as "5 à 10 kWh" (the carbon bound 4.2 kg uses 10.6); 5 t / 400 pages = 12.5 kg per page, given as "2 à 12 kg". Both are rounding choices, not errors; they were left unchanged.
- Evidence or criterion: Recomputation from the stated inputs.
- Why it matters: A reader who recomputes will find the upper value.
- Requested action: Optionally write 11 kWh and 13 kg.

### Minor comment m7

*Cloud Carbon Footprint gives two Azure PUE values*

- Location: Method item 5; Section 3 "Du serveur au bâtiment".
- Observation: The methodology page lists 1.185 in its PUE section and 1.125 in Appendix I (Microsoft's trailing average and its newest designs). The article uses 1.185, the more conservative.
- Evidence or criterion: cloudcarbonfootprint.org/docs/methodology, PUE section and Appendix I.
- Why it matters: A reader checking the appendix will find the other value.
- Requested action: None needed; optionally say "1,185 (moyenne sur douze mois)".

### Minor comment m8

*naming in the acknowledgements*

- Location: Remerciements.
- Observation: The body refers to "la réponse de l'ACNB" without naming anyone (first-round note). The acknowledgements now thank a named person for "la question qu'elle a posée sur le coût environnemental", which lets a reader link the two.
- Evidence or criterion: First-round ethics note; project rule of not naming private persons beyond need.
- Why it matters: The link is easy to make for readers who know the correspondence.
- Requested action: (author's decision) confirm that the person agrees to be named in this context.

## Methods, statistics, and reproducibility

All arithmetic in the abstract, Tables 1–3, the four figures, the text and the conclusion was recomputed from the stated inputs and from `headline.txt` and `activity.txt`; every figure agrees within the stated rounding (details: window 83–2,072 kWh and 16.7–829 kg; project 100–5,179 kWh and 20–2,072 kg; central 585 kWh, 175.6 kg, total 179 kg; Mistral 556–1,010 kg and 834–1,514 kg, ratio 4.8–8.6; water 33 L–1.7 m³ onsite and 0.2–20 m³ for electricity; CI 18.2–25.3 W from the CCF coefficients; top-decile bounds 57.07 %, 58.66 %, 55.86 %, 60.79 %, 55 % and top half 94.3 %; Quinet 2026 value 184.7 €, damage 33 € (4–390 €); OpenAI intensity 0.517 kg/kWh, central at 0.52 about 309 kg, high 2.7 t). Only m6's two roundings could be read either way. The four uncertain factors are still combined by extremes, which the text now says. The subagent estimate (one third of the central value) rests on a calibration over 24 logged subagents (0.67–1.87); that spread is carried into the bounds, which is the right choice. Reproducibility of Table 1 itself: see R1.

## Ethics, transparency, figures, tables, and citations

- Figures 1–4 match the tables and text; the log scales are stated in the captions.
- The AI statement is complete and matches what was done.
- Lean: every `\lean` link resolves to an existing declaration; the Lean CI passed on 12 December.
- Citations: see docs/carbon/review/citations-2026-12-12.md. One metadata correction was made (Pope et al. author list).

## Limitations of this review

The usage logs were not re-read beyond the rerun of `headline.py`. The Shift Project, OpenAI, Quinet and De Paepe et al. documents were read in full text; the other sources through their abstract pages, HTML versions or metadata records. Two economics references (Pigou, Montgomery) were checked for metadata only.

# Confidential comments to editor

## Reviewer disclosures

- Conflicts and editor clearance: none identified; the review was requested by the author.
- Competence limits or specialist review needed: data-centre engineering; environmental economics.
- Assistance or tools used and required disclosure: AI-assisted (Claude Code), at the author's request.
- Confidentiality or retention issue: none; the file stays in the author's repository.

## Editorial-process or integrity concerns

None.

# Suites données (12 décembre 2026)

- **R1** (historiques) : la section « Données » dit que les totaux ont été comptés le 7 novembre au soir, qu'une partie des historiques bruts a disparu depuis (recompte du 12 décembre : 17 266 messages et 126,3 M jusqu'à 18 h 43, 17 497 et 127,5 M jusqu'à la fin du 7 novembre, contre 19 235 et 133,0 M), que l'article garde les décomptes du 7 novembre, et que les jetons par message (sans contenu) sont exportés dans `computations/carbon/tokens-per-message-2026-12-12.csv.gz` par `export_tokens.py`. Chiffres du 7 novembre et `headline.txt` inchangés.
- **R2** (intensité carbone) : fourchette 0,2–0,4 et 180 kg gardés ; l'hypothèse et la sensibilité (0,52 kg/kWh → ≈ 310 kg, 2,7 t en haut) sont dans les deux résumés et la conclusion ; les Limites citent la moyenne mondiale du Shift Project (458 g/kWh en 2023, 312 g en 2030, politiques annoncées, p. 13–14).
- **R3** (seuil) : posé comme une condition (« n'a une valeur sociale positive que si… »), avec la fourchette, le dommage avec le matériel (0,83–1,5 t → 150–280 €, nouveau théorème `damage_hardware`), le temps de vérification compté du côté des coûts, et un exemple à 50 € de l'heure présenté comme hypothèse d'illustration (≈ 40 min au centre, 5 min à 7,7 h sur la fourchette, 3,1 à 5,6 h avec le matériel ; `threshold_fifty`). Liens Lean gardés.
- **R4** (prix ou plafond) : texte réduit au point de Weitzman ; Pigou, plafond de moindre coût, bénéfice marginal égal, prix de soutien et Montgomery passent dans une seule note avec leurs énoncés Lean. Demande de fusion 595 : « encore ouverte ».
- **m1** : fourchette ajoutée dans la conclusion. **m2** : les lots couvrent au plus vingt pages de l'inventaire, seules les pages portant des mathématiques sont transcrites ; 9 414 est le nombre de pages distinctes (recompté : 9 415 aujourd'hui), 9 528 celui des marques de page, qui comptent deux fois une page marquée dans deux lots et les marques sans numéro ; dénominateur inchangé. **m3** : phrase sur Splitwise réécrite (débit, puissance presque constante, d'où l'énergie par jeton). **m4** : « construction et fabrication du matériel comprises », 9 %/an rattaché au scénario des politiques annoncées, hypothèse 90/10 du plafond de 200 TWh. **m5** : évaporation brute des retenues à usage principal hydroélectrique ; médiane de 0,002 mL attribuée à un site refroidi sans évaporation qui compterait des prélèvements domestiques. **m6** : 5 à 11 kWh déjà corrigé ; « 2 à 12,5 kg » par page. **m7**, **m8** : sans changement (décision de l'auteur).
- **Knowles et al. 2025** : texte intégral lu (PDF DROPS) ; les deux affirmations y sont (résumé p. 2, développement p. 7, renvoi au paradoxe de Jevons). Citation précisée « p. 2 et 7 », formulation rapprochée du texte (« s'en remettre aux seuls gains d'efficacité n'a pas suffi »).
- **Bénaben et al. 2024** : phrase et entrée bibliographique supprimées.
- **Dépôt** : la macro `\lean` imprime le nom de l'énoncé en chasse fixe, sans lien ; la Méthode dit que `lean/Carbon`, les scripts et les jetons par message (`computations/carbon`) sont publiés avec le projet et accessibles depuis grothendieck.commutator.io. Plus aucune URL du dépôt dans l'article (l'URL de matheconlib reste).
- **Éléments non achevés** : paragraphe du ticket #116 et du livre remplacé par « Les leviers sont connus : … » ; « sera mesurée » (Données) remplacé par le point R1 ; « brouillons d'articles » devenu « des articles » ; « tickets du dépôt » retiré de la définition du pilotage. Déclaration sur l'IA inchangée.
- **Ajout de l'auteur** (transcription à la main) : une phrase donne, avec les mêmes hypothèses, l'ordre de grandeur pour tout le corpus (1 900 à 4 700 jours, 9 à 24 années de chercheur, 19 à 118 t contre ≈ 0,18 t), présentée comme un ordre de grandeur et non une économie ; vérifiée dans `handTranscription_values`.
