"use client";

import { useState } from "react";
import Link from "next/link";
import { ApiError, calculate } from "@/lib/api";
import {
  FILL_PRESETS_MIN,
  PIPE_SIZES,
  SIMPLE_DEFAULTS,
  buildRequest,
  summarise,
  type SimpleErrors,
  type SimpleResult,
  type SimpleValues,
} from "@/lib/simple-calc";
import { TEXT, type Lang } from "@/lib/simple-text";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const fmt = (n: number, d = 0) => n.toLocaleString("en-IN", { maximumFractionDigits: d });

const chip = (active: boolean) =>
  cn(
    "min-h-11 rounded-md border px-3 py-2 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua",
    active ? "border-aqua bg-aqua text-navy-950" : "border-line text-slate-100 hover:bg-navy-700",
  );

type NumKey = "borewell_depth_ft" | "motor_depth_ft" | "pipe_distance_ft" | "tank_height_ft";

export default function SimpleCalculatorPage() {
  const [lang, setLang] = useState<Lang>("kn");
  const [values, setValues] = useState<SimpleValues>(SIMPLE_DEFAULTS);
  const [errors, setErrors] = useState<SimpleErrors>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [result, setResult] = useState<SimpleResult | null>(null);
  const t = TEXT[lang];

  const chooseLang = (l: Lang) => setLang(l);

  const set = <K extends keyof SimpleValues>(k: K, v: SimpleValues[K]) =>
    setValues((p) => ({ ...p, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { errors: errs, request } = buildRequest(values);
    setErrors(errs);
    if (!request) {
      setApiError(null);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setLoading(true);
    setApiError(null);
    try {
      setResult(summarise(await calculate(request)));
    } catch (err) {
      setResult(null);
      setApiError(
        err instanceof ApiError && err.kind === "validation" ? err.message : t.apiDown,
      );
    } finally {
      setLoading(false);
    }
  }

  const numField = (key: NumKey, label: string, hint: string) => {
    const err = errors[key];
    return (
      <div>
        <Label htmlFor={key} className="text-base">{label}</Label>
        <Input
          id={key}
          type="number"
          inputMode="decimal"
          step="any"
          min="0"
          value={values[key]}
          onChange={(e) => set(key, e.target.value)}
          aria-invalid={err ? true : undefined}
          aria-describedby={`${key}-hint${err ? ` ${key}-error` : ""}`}
          className="min-h-11 text-lg"
        />
        <p id={`${key}-hint`} className="mt-1 text-sm text-slate-400">{hint}</p>
        {err && <p id={`${key}-error`} className="mt-1 text-sm text-red-300">{t.errors[err]}</p>}
      </div>
    );
  };

  const fillIsPreset = FILL_PRESETS_MIN.some((m) => String(m) === values.fill_minutes);

  return (
    <div lang={lang} className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{t.title}</h1>
          <p className="mt-2 text-base text-slate-300">{t.intro}</p>
        </div>
        <div role="group" aria-label={t.langLabel} className="flex gap-2">
          <button type="button" lang="kn" className={chip(lang === "kn")} aria-pressed={lang === "kn"} onClick={() => chooseLang("kn")}>
            ಕನ್ನಡ
          </button>
          <button type="button" lang="en" className={chip(lang === "en")} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>
            English
          </button>
        </div>
      </div>

      <Card>
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          {numField("borewell_depth_ft", t.borewellDepth, t.borewellDepthHint)}
          {numField("motor_depth_ft", t.motorDepth, t.motorDepthHint)}
          {numField("pipe_distance_ft", t.pipeDistance, t.pipeDistanceHint)}
          {numField("tank_height_ft", t.tankHeight, t.tankHeightHint)}

          <fieldset>
            <legend className="mb-1 text-base font-medium text-slate-200">{t.pipeSize}</legend>
            <p className="mb-2 text-sm text-slate-400">{t.pipeSizeHint}</p>
            <div className="flex flex-wrap gap-2">
              {PIPE_SIZES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={chip(values.pipe_size === p.id)}
                  aria-pressed={values.pipe_size === p.id}
                  onClick={() => set("pipe_size", p.id)}
                >
                  {p.inch} {t.inch}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-base font-medium text-slate-200">{t.pipeType}</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(values.pipe_type === "plastic")} aria-pressed={values.pipe_type === "plastic"} onClick={() => set("pipe_type", "plastic")}>
                {t.pipePlastic}
              </button>
              <button type="button" className={chip(values.pipe_type === "gi")} aria-pressed={values.pipe_type === "gi"} onClick={() => set("pipe_type", "gi")}>
                {t.pipeGi}
              </button>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-base font-medium text-slate-200">{t.water}</legend>
            <p className="mb-2 text-sm text-slate-400">{t.waterHint}</p>
            <div className="flex flex-wrap gap-2">
              {FILL_PRESETS_MIN.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={chip(values.fill_minutes === String(m))}
                  aria-pressed={values.fill_minutes === String(m)}
                  onClick={() => set("fill_minutes", String(m))}
                >
                  {m} {t.minutes}
                </button>
              ))}
            </div>
            <div className="mt-3 max-w-48">
              <Label htmlFor="fill_minutes">{t.otherMinutes}</Label>
              <Input
                id="fill_minutes"
                type="number"
                inputMode="decimal"
                step="any"
                min="0"
                value={fillIsPreset ? "" : values.fill_minutes}
                onChange={(e) => set("fill_minutes", e.target.value)}
                aria-invalid={errors.fill_minutes ? true : undefined}
                aria-describedby={errors.fill_minutes ? "fill_minutes-error" : undefined}
                className="min-h-11 text-lg"
              />
              {errors.fill_minutes && (
                <p id="fill_minutes-error" className="mt-1 text-sm text-red-300">{t.errors[errors.fill_minutes]}</p>
              )}
            </div>
          </fieldset>

          <Button type="submit" className="min-h-12 w-full text-lg" disabled={loading}>
            {loading ? t.working : t.submit}
          </Button>
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="text-base text-red-300">{t.fixFields}</p>
          )}
        </form>
      </Card>

      <div aria-live="polite" className="space-y-6">
        {loading && <Alert className="text-base">{t.working}</Alert>}
        {apiError && <Alert variant="error" className="text-base">{apiError}</Alert>}
        {!result && !loading && !apiError && (
          <Card className="text-center">
            <p className="text-lg font-medium text-white">{t.emptyTitle}</p>
            <p className="mt-1 text-base text-slate-300">{t.emptyBody}</p>
          </Card>
        )}
        {result && <SimpleAnswer r={result} lang={lang} />}
      </div>

      <p className="text-sm">
        <Link href="/calculator" className="text-aqua underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-aqua">
          {t.advancedLink}
        </Link>
      </p>
    </div>
  );
}

function SimpleAnswer({ r, lang }: { r: SimpleResult; lang: Lang }) {
  const t = TEXT[lang];
  const parts = [
    { label: t.liftDepth, ft: r.depth_lift_ft, color: "bg-sky-400" },
    { label: t.liftTank, ft: r.tank_lift_ft, color: "bg-violet-400" },
    { label: t.liftPipe, ft: r.pipe_loss_ft, color: "bg-amber-400" },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-aqua/60 text-center">
        <p className="text-base text-slate-300">{t.motorNeeded}</p>
        {r.recommended_hp !== null ? (
          <p className="mt-1 text-5xl font-bold text-aqua">
            {r.recommended_hp} <span className="text-2xl text-slate-200">{t.hp}</span>
          </p>
        ) : (
          <>
            <p className="mt-1 text-3xl font-bold text-amber-300">{t.tooBig}</p>
            <p className="mt-2 text-base text-slate-300">{t.tooBigBody}</p>
          </>
        )}
        {r.recommended_hp !== null && (
          <p className="mt-3 text-sm text-slate-400">{t.calcSays(fmt(r.needed_hp, 1))}</p>
        )}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-base text-slate-300">{t.waterGiven}</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {fmt(r.litres_per_minute)} <span className="text-base font-medium text-slate-300">{t.perMinute}</span>
          </p>
          <p className="text-sm text-slate-400">{fmt(r.litres_per_hour)} {t.perHour}</p>
        </Card>
        <Card>
          <p className="text-base text-slate-300">{t.electricity}</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {fmt(r.units_per_hour, 1)} <span className="text-base font-medium text-slate-300">{t.unitsPerHour}</span>
          </p>
        </Card>
      </div>

      <Card>
        <CardTitle className="text-lg">{t.liftTitle}</CardTitle>
        <ul className="space-y-3">
          {parts.map((p) => (
            <li key={p.label}>
              <div className="flex justify-between gap-3 text-base">
                <span className="text-slate-200">{p.label}</span>
                <span className="shrink-0 font-semibold text-white">{fmt(p.ft)} {t.ft}</span>
              </div>
              <div className="mt-1 h-3 rounded bg-navy-950" aria-hidden="true">
                <div className={cn("h-3 rounded", p.color)} style={{ width: `${r.total_lift_ft > 0 ? (p.ft / r.total_lift_ft) * 100 : 0}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-3 text-lg font-bold text-white">
          <span>{t.liftTotal}</span>
          <span>{fmt(r.total_lift_ft)} {t.ft}</span>
        </div>
      </Card>

      {r.tips.length > 0 && (
        <Card className="border-amber-400/50">
          <CardTitle className="text-lg text-amber-200">{t.tipsTitle}</CardTitle>
          <ul className="list-disc space-y-2 pl-5 text-base text-slate-200">
            {r.tips.map((tip) => <li key={tip}>{t.tips[tip]}</li>)}
          </ul>
        </Card>
      )}

      <details className="rounded-lg border border-line bg-navy-800 p-4">
        <summary className="cursor-pointer text-base font-semibold text-aqua focus-visible:outline-2 focus-visible:outline-aqua">
          {t.assumptionsTitle}
        </summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-300">
          {t.assumptions.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </details>

      <Alert variant="warning" className="text-base">{t.disclaimer}</Alert>
    </div>
  );
}
