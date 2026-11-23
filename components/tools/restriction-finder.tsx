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
import {
  RESTRICTION_ENZYMES,
  findRestrictionSites,
  isValidRestrictionSequence,
  normalizeRestrictionSequence,
  type RestrictionSite,
} from "@/lib/bio/restriction";

type ErrorKey = "empty" | "invalid" | "tooShort" | "tooLong" | "noEnzyme";

export function RestrictionFinder() {
  const t = useTranslations("restriction");
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string[]>(
    RESTRICTION_ENZYMES.map((enzyme) => enzyme.id)
  );
  const [error, setError] = useState<ErrorKey | null>(null);
  const [result, setResult] = useState<RestrictionSite[] | null>(null);

  function clearResult() {
    setError(null);
    setResult(null);
  }

  function toggleEnzyme(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );
    clearResult();
  }

  function run() {
    const sequence = normalizeRestrictionSequence(input);
    if (!sequence) return fail("empty");
    if (!isValidRestrictionSequence(sequence)) return fail("invalid");
    if (sequence.length < 6) return fail("tooShort");
    if (sequence.length > 50_000) return fail("tooLong");
    if (selected.length === 0) return fail("noEnzyme");

    setError(null);
    setResult(findRestrictionSites(sequence, selected));
  }

  function fail(key: ErrorKey) {
    setError(key);
    setResult(null);
  }

  function clear() {
    setInput("");
    setSelected(RESTRICTION_ENZYMES.map((enzyme) => enzyme.id));
    clearResult();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="restriction-input">{t("inputLabel")}</Label>
        <Textarea
          id="restriction-input"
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

      <div className="space-y-2">
        <p className="text-sm font-medium">{t("enzymesLabel")}</p>
        <div className="flex flex-wrap gap-2">
          {RESTRICTION_ENZYMES.map((enzyme) => {
            const active = selected.includes(enzyme.id);
            return (
              <Button
                key={enzyme.id}
                type="button"
                size="sm"
                variant={active ? "default" : "outline"}
                aria-pressed={active}
                onClick={() => toggleEnzyme(enzyme.id)}
              >
                {enzyme.id}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={run}>{t("find")}</Button>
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
        <div className="space-y-4">
          <p className="text-sm font-medium">
            {t("results.count", { count: result.length })}
          </p>

          {result.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("results.none")}</p>
          ) : (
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
                      <TableHead>{t("results.enzyme")}</TableHead>
                      <TableHead>{t("results.site")}</TableHead>
                      <TableHead className="text-end">
                        {t("results.position")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("results.end")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("results.cutAfter")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.map((site, index) => (
                      <TableRow key={`${site.enzyme}-${site.start}-${index}`}>
                        <TableCell className="font-medium">
                          {site.enzyme}
                        </TableCell>
                        <TableCell dir="ltr" className="font-mono">
                          {site.site}
                        </TableCell>
                        <TableCell className="text-end tabular-nums">
                          {site.start}
                        </TableCell>
                        <TableCell className="text-end tabular-nums">
                          {site.end}
                        </TableCell>
                        <TableCell className="text-end font-semibold tabular-nums">
                          {site.cutAfter}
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
