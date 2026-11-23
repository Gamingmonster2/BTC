// Exact-match search for common restriction enzyme recognition sites.

import { sanitizeSequence } from "./dna";

export interface RestrictionEnzyme {
  id: string;
  /** Recognition sequence on the top strand (all entries here are palindromic). */
  site: string;
  /** Number of top-strand bases before the cut, e.g. G^AATTC -> 1. */
  cutAfter: number;
}

/** Small, verifiable set of type II enzymes with palindromic recognition sites. */
export const RESTRICTION_ENZYMES: RestrictionEnzyme[] = [
  { id: "EcoRI", site: "GAATTC", cutAfter: 1 },
  { id: "BamHI", site: "GGATCC", cutAfter: 1 },
  { id: "HindIII", site: "AAGCTT", cutAfter: 1 },
  { id: "SmaI", site: "CCCGGG", cutAfter: 3 },
  { id: "NotI", site: "GCGGCCGC", cutAfter: 2 },
];

export interface RestrictionSite {
  enzyme: string;
  site: string;
  /** 1-based position of the first base of the recognition site. */
  start: number;
  /** 1-based position of the last base of the recognition site. */
  end: number;
  /** 1-based position of the last base before the cut on the top strand. */
  cutAfter: number;
}

/** Normalise a raw DNA input to uppercase ACGT (RNA U is treated as T). */
export function normalizeRestrictionSequence(input: string): string {
  return sanitizeSequence(input).replace(/U/g, "T");
}

/** True only for unambiguous DNA — the search is exact string matching. */
export function isValidRestrictionSequence(sequence: string): boolean {
  return /^[ACGT]+$/.test(sequence);
}

/**
 * Find all selected recognition sites, including overlapping matches.
 * Because every listed site is palindromic, the same search covers both strands.
 */
export function findRestrictionSites(
  sequence: string,
  enzymeIds: string[]
): RestrictionSite[] {
  const selected = RESTRICTION_ENZYMES.filter((enzyme) =>
    enzymeIds.includes(enzyme.id)
  );

  const sites: RestrictionSite[] = [];
  for (const enzyme of selected) {
    for (let i = 0; i + enzyme.site.length <= sequence.length; i++) {
      if (!sequence.startsWith(enzyme.site, i)) continue;
      sites.push({
        enzyme: enzyme.id,
        site: enzyme.site,
        start: i + 1,
        end: i + enzyme.site.length,
        cutAfter: i + enzyme.cutAfter,
      });
    }
  }

  return sites.sort(
    (a, b) => a.start - b.start || a.enzyme.localeCompare(b.enzyme)
  );
}
