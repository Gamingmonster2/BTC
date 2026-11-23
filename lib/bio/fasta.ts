// Minimal FASTA parser and per-record statistics, computed entirely in the browser.

import { gcContent, sanitizeSequence } from "./dna";

export interface FastaRecord {
  header: string;
  name: string;
  sequence: string;
}

export interface FastaRecordStats extends FastaRecord {
  length: number;
  gcPercent: number;
  ambiguous: number;
}

export interface FastaAnalysis {
  records: FastaRecordStats[];
  totalRecords: number;
  totalLength: number;
  combinedGcPercent: number;
  /** Clean 60-column FASTA text (also used by the copy button). */
  normalized: string;
}

/** Thrown when sequence text appears before the first `>` header. */
export class FastaFormatError extends Error {
  constructor() {
    super("FASTA_HEADER_REQUIRED");
    this.name = "FastaFormatError";
  }
}

/** Parse plain FASTA text into records, ignoring blank lines and line numbers. */
export function parseFasta(input: string): FastaRecord[] {
  const lines = input.replace(/\r\n?/g, "\n").split("\n");
  const records: FastaRecord[] = [];
  let current: FastaRecord | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith(">")) {
      const header = line.slice(1).trim();
      current = {
        header,
        name: header.split(/\s+/)[0] ?? `sequence_${records.length + 1}`,
        sequence: "",
      };
      records.push(current);
      continue;
    }

    if (!current) throw new FastaFormatError();
    current.sequence += sanitizeSequence(line);
  }

  return records;
}

/** Wrap a sequence at 60 columns, the conventional FASTA line width. */
export function wrapSequence(sequence: string, width = 60): string {
  const lines: string[] = [];
  for (let i = 0; i < sequence.length; i += width) {
    lines.push(sequence.slice(i, i + width));
  }
  return lines.join("\n");
}

/** Parse and summarise a whole FASTA file. */
export function analyzeFasta(input: string): FastaAnalysis {
  const parsed = parseFasta(input);
  const records = parsed.map((record) => ({
    ...record,
    length: record.sequence.length,
    gcPercent: gcContent(record.sequence),
    ambiguous: (record.sequence.match(/[^ACGT]/g) ?? []).length,
  }));

  const totalLength = records.reduce((sum, record) => sum + record.length, 0);
  const gcBases = records.reduce(
    (sum, record) =>
      sum +
      (record.sequence.match(/[GC]/g) ?? []).length,
    0
  );

  return {
    records,
    totalRecords: records.length,
    totalLength,
    combinedGcPercent: totalLength === 0 ? 0 : (gcBases / totalLength) * 100,
    normalized: records
      .map((record) => `>${record.header}\n${wrapSequence(record.sequence)}`)
      .join("\n"),
  };
}
