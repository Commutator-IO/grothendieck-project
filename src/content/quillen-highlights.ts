/**
 * The years and notebooks of Quillen's that meet the Grothendieck fonds.
 *
 * Marked in red on the Quillen page. A year is marked for what the fonds says
 * — a page of Grothendieck's that names Quillen, a letter, a date. A notebook
 * is marked for what Glenys Luke's index of the notebooks says it holds (the
 * Clay's own catalogue, quoted in « »). Three notebooks were read on
 * 18 October 2026 (1968-13, 1968-14, 1969-17); what that reading adds is said
 * in a few words of ours, and no transcription is published (#36, #42).
 */

export const YEAR_NOTES: Record<string, string> = {
  '1968':
    "Grothendieck's « Tapis de Quillen », his notes of September 1968 on what Quillen explained to him (folder 162-5, notes of 6.9.68; a third copy in 111). Folder 162-5 also holds Quillen's typescript « On a conjecture of Adams », printed as « Some remarks on etale homotopy theory and a conjecture of Adams », Topology 7 (1968), 111–116. In Luke's index, December 1968 is the month of motives (1968-13, 1968-14).",
  '1969':
    'The year after the « Tapis »: the model categories the fonds takes up by name in folders 105, 108 and 117; and, in 1969-17, a typed paper on tubular neighbourhoods in locally ringed topoi.',
  '1971':
    "Quillen at work in Grothendieck's language: torsors and bundles over a topos, « Mather's theorem for general stacks », fibred topoi (1971-4, 1971-5), « Grothendieck's filtration » (1971-11).",
  '1983':
    'À la poursuite des champs begins in February 1983 as a letter to Quillen (folders 134-1 to 134-8, edited by Maltsiniotis). Luke\'s index of the 1983 notebooks names neither Grothendieck nor stacks: Quillen was then on index theory and cyclic homology.',
  '1984':
    "Folder 134-1 holds correspondence with Quillen of 1984 (the inventory's title). Luke's index of the 1984 notebooks does not mention it.",
};

export const NOTEBOOK_NOTES: Record<string, string> = {
  '1968/1968-13':
    "Fall 1968, « Every simplical set is homotopy equivalent to the singular complex of a category »; 10 December, « Construction of the category of motives over a point ». Read: from 1 to 18 December Quillen builds a category of motives for bordism theories, and names Grothendieck twice on p. 55 — Grothendieck's version, he notes, seldom occurs in topology, where base change is a tensor product; and Galois descent. No page is dated September, so the notebook does not hold the « Tapis ».",
  '1968/1968-14':
    '24 December 1968: « More motives. Motives over a base manifold. » Read: motives over a base, 24–31 December, with Grothendieck\'s six operations carried into bordism; Quillen marks his own construction « mostly incorrect » and refutes his base change.',
  '1969/1969-17':
    'A typed paper, in French: « Voisinages tubulaires dans a topos localement annelés ». Read: the typescript (pp. 1–4) is in another hand than Quillen\'s, author unknown; pp. 5–8 are his notes on a talk by May.',
  '1970/1970-15': '20 September 1970: « Let G be a group in a topos T. When is the cohomology of the discrete group Γ(G) the same as the cohomology of TG? »',
  '1971/1971-4': 'March 1971: « For a small category C, to define C-bundles over a topos and prove a classifying theorem »; C-torsors and Mather\'s theorem.',
  '1971/1971-5': "April 1971: « Pull back of torsors in Topos T. Mather's theorem for general stacks »; 14 April, « Fibred topos ».",
  '1971/1971-11': "5 August 1971: « Grothendieck's filtration »; then simplicial sheaves over simplicial sets.",
  '1972/1972-5':
    "13–15 June 1972: « Fibration problem. Grothendieck's approach to the fundamental groupoid of a category ».",
  '1982/1982-7': "25 June 1982: « Grothendieck Riemann Roch. Hodge Index theorem ».",
  // Windows dated by the fonds (#42, 2026-10-03): notebooks whose dates meet
  // a dated letter or typescript of Grothendieck's; red for where to look, not
  // for what Luke's index says they hold.
  '1968/1968-1':
    "Undated 1968 notebook: one of the three that could hold September 1968, when the « Tapis de Quillen » notes in folders 111 and 162-5 were typed (6–10 Sept.). A window from the fonds' dates (#42), not an entry of Luke's index.",
  '1968/1968-15':
    "Undated 1968 notebook: one of the three that could hold September 1968, when the « Tapis de Quillen » notes in folders 111 and 162-5 were typed (6–10 Sept.). A window from the fonds' dates (#42), not an entry of Luke's index.",
  '1968/1968-16':
    "Undated 1968 notebook: one of the three that could hold September 1968, when the « Tapis de Quillen » notes in folders 111 and 162-5 were typed (6–10 Sept.). A window from the fonds' dates (#42), not an entry of Luke's index.",
  '1983/1983-2':
    "January–March 1983: the weeks of the letter that opens À la poursuite des champs (folder 134-2, « Les Aumettes 19.2.1983 », continued to 25.2). A window for a reply (#42); Luke's index names neither Grothendieck nor stacks here.",
  '1983/1983-3':
    "March–April 1983: just after the letter of 19–25 February 1983 that opens À la poursuite des champs. A window for a reply (#42); Luke's index names neither Grothendieck nor stacks here.",
  '1983/1983-4':
    "April–May 1983: the last of the three notebooks after the letter of February 1983. A window for a reply (#42); Luke's index names neither Grothendieck nor stacks here.",
  '1983/1983-14':
    "End of 1983: the typescript of À la poursuite des champs went out in instalments, one « Sent 19/12/83 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1983/1983-15':
    "End of 1983: the typescript of À la poursuite des champs went out in instalments, one « Sent 19/12/83 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1984/1984-1':
    "Early 1984: the instalments of À la poursuite des champs, one « Sent 6/2/84 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1984/1984-2':
    "Early 1984: the instalments of À la poursuite des champs, one « Sent 6/2/84 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1984/1984-3':
    "Early 1984: the instalments of À la poursuite des champs, one « Sent 6/2/84 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1984/1984-4':
    "Early 1984: the instalments of À la poursuite des champs, one « Sent 6/2/84 » (folder 109). A window (#42), not an entry of Luke's index.",
  '1984/1984-5':
    "Early 1984: the instalments of À la poursuite des champs, one « Sent 6/2/84 » (folder 109). A window (#42), not an entry of Luke's index.",
};
