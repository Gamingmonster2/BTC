"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CopyButton } from "@/components/site/copy-button";
import {
  FastaFormatError,
  analyzeFasta,
  type FastaAnalysis,
} from "@/lib/bio/fasta";

type ErrorKey =
  | "empty"
  | "noHeader"
  | "noSequence"
  | "tooLong"
  | "tooMany";

const EXAMPLE = `>seq1 example DNA
ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG
>seq2 short
GGATCCGAATTCGAATTC`;

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-muted/40 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight">{value}</p>
    </div>
  );
}

export function FastaStats() {
  const t = useTranslations("fasta");
  const [input, setInput] = useState("");
  const [error, setError] = useState<ErrorKey | null>(null);
  const [result, setResult] = useState<FastaAnalysis | null>(null);

  function fail(key: ErrorKey) {
    setError(key);
    setResult(null);
  }

  function run() {
    if (!input.trim()) return fail("empty");

    let analysis: FastaAnalysis;
    try {
      analysis = analyzeFasta(input);
    } catch (caught) {
      if (caught instanceof FastaFormatError) return fail("noHeader");
      throw caught;
    }

    if (analysis.records.length === 0) return fail("empty");
    if (analysis.records.some((record) => !record.sequence)) {
      return fail("noSequence");
    }
    if (analysis.totalLength > 1_000_000) return fail("tooLong");
    if (analysis.records.length > 500) return fail("tooMany");

    setError(null);
    setResult(analysis);
  }

  function clear() {
    setInput("");
    setError(null);
    setResult(null);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="fasta-input">{t("inputLabel")}</Label>
        <Textarea
          id="fasta-input"
          dir="ltr"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(null);
            setResult(null);
          }}
          placeholder={t("inputPlaceholder")}
          className="min-h-40 font-mono text-sm"
          spellCheck={false}
        />
        <Button type="button" variant="link" size="sm" onClick={() => {
          setInput(EXAMPLE);
          setError(null);
          setResult(null);
        }}>
          {t("example")}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={run}>{t("analyze")}</Button>
        <Button variant="outline" onClick={clear}>
          {t("clear")}
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>{t("errors.title")}</AlertTitle>
          <AlertDescription>{t(`errors.${error}`)}</AlertDescription>
        </Alert>
      )}

      {result && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat
              label={t("results.records")}
              value={result.totalRecords.toLocaleString()}
            />
            <Stat
              label={t("results.bases")}
              value={result.totalLength.toLocaleString()}
            />
            <Stat
              label={t("results.gc")}
              value={`${result.combinedGcPercent.toFixed(2)}%`}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                {t("results.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("results.name")}</TableHead>
                    <TableHead className="text-end">
                      {t("results.length")}
                    </TableHead>
                    <TableHead className="text-end">
                      {t("results.gcColumn")}
                    </TableHead>
                    <TableHead className="text-end">
                      {t("results.ambiguous")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.records.map((record, index) => (
                    <TableRow key={`${record.name}-${index}`}>
                      <TableCell dir="ltr" className="max-w-48 truncate font-mono">
                        {record.name}
                      </TableCell>
                      <TableCell className="text-end tabular-nums">
                        {record.length.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-end tabular-nums">
                        {record.gcPercent.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-end tabular-nums">
                        {record.ambiguous}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium">
                {t("results.clean")}
              </CardTitle>
              <CopyButton text={result.normalized} />
            </CardHeader>
            <CardContent>
              <pre
                dir="ltr"
                className="max-h-64 overflow-auto rounded-lg bg-muted/40 p-3 font-mono text-xs leading-relaxed"
              >
                {result.normalized}
              </pre>
            </CardContent>
          </Card>
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">{t("note")}</p>
    </div>
  );
}
