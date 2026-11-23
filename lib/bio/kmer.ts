// Overlapping k-mer counting for DNA and protein sequences.

import { reverseComplement, sanitizeSequence } from "./dna";

export type SequenceAlphabet = "dna" | "protein";

const DNA = /^[ACGT]+$/;
const PROTEIN = /^[ACDEFGHIKLMNPQRSTVWY]+$/;

/** Normalise raw input for the chosen alphabet (RNA U becomes T for DNA). */
export function normalizeKmerSequence(
  input: string,
  alphabet: SequenceAlphabet
): string {
  const clean = sanitizeSequence(input);
  return alphabet === "dna" ? clean.replace(/U/g, "T") : clean;
}

/** Strict validation: ambiguous codes are excluded so counts stay unambiguous. */
export function isValidKmerSequence(
  sequence: string,
  alphabet: SequenceAlphabet
): boolean {
  return (alphabet === "dna" ? DNA : PROTEIN).test(sequence);
}

export interface KmerCount {
  kmer: string;
  count: number;
  frequency: number;
}

export interface KmerAnalysis {
  k: number;
  total: number;
  distinct: number;
  top: KmerCount[];
}

/**
 * Count every overlapping window of length `k`.
 *
 * For double-stranded DNA, `mergeReverseComplement` folds a word and its
 * reverse complement into one canonical (lexicographically smaller) key. That
 * makes the counts strand-independent, which is what most motif scans want.
 */
export function analyzeKmers(
  sequence: string,
  k: number,
  alphabet: SequenceAlphabet,
  mergeReverseComplement = false
): KmerAnalysis {
  const counts = new Map<string, number>();
  let total = 0;

  for (let i = 0; i + k <= sequence.length; i++) {
    let word = sequence.slice(i, i + k);
    if (alphabet === "dna" && mergeReverseComplement) {
      const rc = reverseComplement(word);
      if (rc < word) word = rc;
    }
    counts.set(word, (counts.get(word) ?? 0) + 1);
    total++;
  }

  const top = [...counts.entries()]
    .map(([kmer, count]) => ({
      kmer,
      count,
      frequency: total === 0 ? 0 : (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count || a.kmer.localeCompare(b.kmer))
    .slice(0, 25);

  return { k, total, distinct: counts.size, top };
}
