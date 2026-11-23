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
  analyzeKmers,
  isValidKmerSequence,
  normalizeKmerSequence,
  type KmerAnalysis,
  type SequenceAlphabet,
} from "@/lib/bio/kmer";

type ErrorKey = "empty" | "invalid" | "tooShort" | "tooLong";

const K_VALUES = [2, 3, 4, 5, 6];

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-muted/40 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight">{value}</p>
    </div>
  );
}

export function KmerCounter() {
  const t = useTranslations("kmer");
  const [input, setInput] = useState("");
  const [alphabet, setAlphabet] = useState<SequenceAlphabet>("dna");
  const [k, setK] = useState(3);
  const [merge, setMerge] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [result, setResult] = useState<KmerAnalysis | null>(null);

  function clearResult() {
    setError(null);
    setResult(null);
  }

  function changeAlphabet(next: SequenceAlphabet) {
    setAlphabet(next);
    if (next === "protein") setMerge(false);
    clearResult();
  }

  function changeK(next: number) {
    setK(next);
    clearResult();
  }

  function run() {
    const sequence = normalizeKmerSequence(input, alphabet);
    if (!sequence) return setErrorAndClear("empty");
    if (!isValidKmerSequence(sequence, alphabet)) {
      return setErrorAndClear("invalid");
    }
    if (sequence.length < k) return setErrorAndClear("tooShort");
    if (sequence.length > 20_000) return setErrorAndClear("tooLong");

    setError(null);
    setResult(analyzeKmers(sequence, k, alphabet, alphabet === "dna" && merge));
  }

  function setErrorAndClear(key: ErrorKey) {
    setError(key);
    setResult(null);
  }

  function clear() {
    setInput("");
    clearResult();
  }

  const tsv = result
    ? [
        "kmer\tcount\tfrequency%",
        ...result.top.map(
          (row) => `${row.kmer}\t${row.count}\t${row.frequency.toFixed(2)}`
        ),
      ].join("\n")
    : "";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="kmer-input">{t("inputLabel")}</Label>
        <Textarea
          id="kmer-input"
          dir="ltr"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            clearResult();
          }}
          placeholder={t("inputPlaceholder")}
          className="min-h-28 font-mono text-sm"
          spellCheck={false}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium">{t("alphabetLabel")}</p>
          <div className="flex flex-wrap gap-2">
            {(["dna", "protein"] as const).map((value) => (
              <Button
                key={value}
                type="button"
                size="sm"
                variant={alphabet === value ? "default" : "outline"}
                onClick={() => changeAlphabet(value)}
              >
                {value === "dna" ? t("alphabetDna") : t("alphabetProtein")}
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t("kLabel")}</p>
          <div className="flex flex-wrap gap-2">
            {K_VALUES.map((value) => (
              <Button
                key={value}
                type="button"
                size="sm"
                variant={k === value ? "default" : "outline"}
                onClick={() => changeK(value)}
              >
                {value}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="kmer-merge"
          type="checkbox"
          checked={merge}
          disabled={alphabet !== "dna"}
          onChange={(e) => {
            setMerge(e.target.checked);
            clearResult();
          }}
          className="size-4 rounded border"
        />
        <Label
          htmlFor="kmer-merge"
          className="cursor-pointer text-sm font-normal"
        >
          {t("mergeLabel")}
        </Label>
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
          <div className="grid grid-cols-2 gap-3">
            <Stat
              label={t("results.total")}
              value={result.total.toLocaleString()}
            />
            <Stat
              label={t("results.distinct")}
              value={result.distinct.toLocaleString()}
            />
          </div>

          {result.top.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("results.none")}</p>
          ) : (
            <Card>
              <CardHeader className="flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-medium">
                  {t("results.title")}
                </CardTitle>
                <CopyButton text={tsv} />
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("results.kmer")}</TableHead>
                      <TableHead className="text-end">
                        {t("results.count")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("results.frequency")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.top.map((row) => (
                      <TableRow key={row.kmer}>
                        <TableCell dir="ltr" className="font-mono font-medium">
                          {row.kmer}
                        </TableCell>
                        <TableCell className="text-end tabular-nums">
                          {row.count.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-end tabular-nums">
                          {row.frequency.toFixed(2)}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">{t("note")}</p>
    </div>
  );
}
