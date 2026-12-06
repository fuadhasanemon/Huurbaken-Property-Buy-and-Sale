"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import {
  HONEYPOT_FIELD,
  STEP_FIELDS,
  UTM_KEYS,
  stepOf,
  validateStep,
  type ErrorCode,
  type FieldErrors,
  type FieldName,
} from "@/lib/lead-schema";

const STORAGE_KEY = "hb-sell";
const UTM_STORAGE_KEY = "hb-utm";
const PREFILL_KEYS = ["pc", "nr", "type"] as const;
const SKIP_PERSIST = new Set<string>([HONEYPOT_FIELD, "locale", ...UTM_KEYS]);

type Saved = { values: Record<string, string>; step: number; qs: string };
type Alert = "invalid" | "rejected" | "rateLimited" | "error" | null;

// useLayoutEffect warns during SSR; this form only needs it in the browser.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function readSaved(): Saved | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function formValues(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    if (typeof v === "string") out[k] = v;
  });
  return out;
}

function setValue(form: HTMLFormElement, name: string, value: string) {
  const el = form.elements.namedItem(name);
  if (!el) return;
  if (el instanceof RadioNodeList) el.value = value;
  else if (el instanceof HTMLInputElement && el.type === "checkbox") el.checked = value === "on";
  else if ("value" in el) (el as HTMLInputElement).value = value;
}

export function SellForm({ locale }: { locale: Locale }) {
  const t = useTranslations();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const headings = useRef<(HTMLHeadingElement | null)[]>([]);
  const focusNext = useRef<"heading" | "error" | null>(null);

  const [step, setStep] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [alert, setAlert] = useState<Alert>(null);

  // Restore state (language switch / reload), apply ?pc=&nr=&type= from the hero form, capture UTM.
  useIsoLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const qs = new URLSearchParams(window.location.search);
    const saved = readSaved();
    // Same query as when saved: the saved values are newer. New query (fresh hero submit): query wins.
    const sameQuery = saved?.qs === window.location.search;
    if (saved) for (const [k, v] of Object.entries(saved.values)) setValue(form, k, v);
    if (!sameQuery) for (const k of PREFILL_KEYS) { const v = qs.get(k); if (v) setValue(form, k, v); }

    let utm: Record<string, string> = {};
    try { utm = JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) ?? "{}"); } catch {}
    for (const k of UTM_KEYS) { const v = qs.get(k); if (v) utm[k] = v.slice(0, 200); }
    for (const [k, v] of Object.entries(utm)) setValue(form, k, v);
    try { sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm)); } catch {}

    setEnhanced(true);
    if (saved && sameQuery && saved.step > 0 && saved.step < STEP_FIELDS.length) setStep(saved.step);
  }, []);

  const persist = (nextStep = step) => {
    const form = formRef.current;
    if (!form) return;
    const values = Object.fromEntries(Object.entries(formValues(form)).filter(([k]) => !SKIP_PERSIST.has(k)));
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ values, step: nextStep, qs: window.location.search } satisfies Saved));
    } catch {}
  };

  // Move focus after the DOM reflects the new step / errors.
  useEffect(() => {
    const target = focusNext.current;
    focusNext.current = null;
    if (target === "heading") headings.current[step]?.focus();
    if (target === "error") formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [step, errors]);

  const goTo = (n: number) => {
    focusNext.current = "heading";
    setStep(n);
    persist(n);
  };

  const check = (n: number): boolean => {
    const errs = validateStep(formValues(formRef.current!), n);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusNext.current = "error";
      return false;
    }
    return true;
  };

  const next = () => {
    if (check(step)) {
      setAlert(null);
      goTo(step + 1);
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    if (step < STEP_FIELDS.length - 1) return next(); // Enter key in an earlier step
    for (let n = 0; n < STEP_FIELDS.length; n++) {
      if (!check(n)) {
        if (n !== step) { setStep(n); }
        return;
      }
    }
    setSending(true);
    setAlert(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        body: new FormData(formRef.current!),
        headers: { Accept: "application/json" },
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; errors?: FieldErrors } | null;
      if (res.ok && body?.ok) {
        try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
        router.push("/bedankt");
        return;
      }
      if (res.status === 400 && body?.errors && Object.keys(body.errors).length) {
        const first = Object.keys(body.errors)[0] as FieldName;
        setErrors(body.errors);
        setAlert("invalid");
        focusNext.current = "error";
        setStep(Math.max(0, stepOf(first)));
      } else if (res.status === 429) setAlert("rateLimited");
      else if (res.status === 422) setAlert("rejected");
      else setAlert("error");
    } catch {
      setAlert("error");
    }
    setSending(false);
  };

  const msg = (code: ErrorCode) =>
    code === "required" ? t("sell.req") : code === "postcode" ? t("quick.err") : t(`form.${code}`);

  /** Props that wire an input to its error and hint for assistive tech. */
  const a11y = (name: FieldName, hint = false) => {
    const ids = [errors[name] ? `f-${name}-err` : null, hint ? `f-${name}-hint` : null].filter(Boolean);
    return {
      "aria-invalid": errors[name] ? (true as const) : undefined,
      "aria-describedby": ids.length ? ids.join(" ") : undefined,
    };
  };
  const err = (name: FieldName) =>
    errors[name] ? <span className="err" id={`f-${name}-err`}>{msg(errors[name]!)}</span> : null;
  const cls = (name: FieldName, base = "field") => `${base}${errors[name] ? " invalid" : ""}`;

  const radios = (name: FieldName, options: readonly (readonly [string, string])[], required = false) => (
    <div className="choices">
      {options.map(([value, label], i) => (
        <label className="choice" key={value}>
          <input
            type="radio"
            name={name}
            value={value}
            required={required && i === 0}
            {...(i === 0 ? a11y(name) : {})}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );

  const legendStyle = { marginBottom: ".5rem", fontWeight: 600, fontSize: "var(--t-sm)" } as const;
  const panel = (i: number, children: ReactNode) => (
    <div className="step-panel" hidden={step !== i} role="group" aria-labelledby={`step-h-${i}`}>
      {children}
    </div>
  );
  const heading = (i: number, key: "sell.s1h" | "sell.s2h" | "sell.s3h") => (
    <h2 id={`step-h-${i}`} tabIndex={-1} ref={(el) => { headings.current[i] = el; }}>
      <span className="sr-only">{t("form.step", { n: i + 1, total: 3 })}: </span>
      {t(key)}
    </h2>
  );

  return (
    <form
      id="sell"
      ref={formRef}
      action="/api/leads"
      method="post"
      noValidate={enhanced}
      onSubmit={onSubmit}
      onChange={() => persist()}
    >
      {/* Without JS: show all three steps as one page and rely on native validation. */}
      <noscript>
        <style>{`#sell .step-panel[hidden]{display:block!important;margin-top:1.5rem}#sell .step-nav [data-next],#sell .step-nav [data-back],#sell .progress{display:none!important}`}</style>
      </noscript>

      <ol className="progress">
        {(["sell.p1", "sell.p2", "sell.p3"] as const).map((k, i) => (
          <li key={k} className={i < step ? "done" : i === step ? "current" : ""} aria-current={i === step ? "step" : undefined}>
            {t(k)}
          </li>
        ))}
      </ol>

      {alert && <p className="form-alert" role="alert">{t(`form.${alert}`)}</p>}

      <input type="hidden" name="locale" value={locale} />
      {UTM_KEYS.map((k) => <input key={k} type="hidden" name={k} defaultValue="" />)}

      {panel(0, <>
        {heading(0, "sell.s1h")}
        <div className="form-row">
          <div className={cls("pc")}>
            <label htmlFor="f-pc">{t("quick.pc")}</label>
            <input id="f-pc" name="pc" type="text" autoComplete="postal-code" pattern="[1-9][0-9]{3}\s?[A-Za-z]{2}" placeholder="1015 AB" required {...a11y("pc")} />
            {err("pc")}
          </div>
          <div className={cls("nr")}>
            <label htmlFor="f-nr">{t("quick.nr")}</label>
            <input id="f-nr" name="nr" type="text" required {...a11y("nr")} />
            {err("nr")}
          </div>
        </div>
        <div className="form-row">
          <div className={cls("street")}>
            <label htmlFor="f-street">{t("sell.street")}</label>
            <input id="f-street" name="street" type="text" autoComplete="address-line1" {...a11y("street")} />
            {err("street")}
          </div>
          <div className={cls("city")}>
            <label htmlFor="f-city">{t("sell.city")}</label>
            <input id="f-city" name="city" type="text" autoComplete="address-level2" {...a11y("city")} />
            {err("city")}
          </div>
        </div>
        <div className={cls("type")}>
          <label htmlFor="f-type">{t("quick.type")}</label>
          <select id="f-type" name="type" required defaultValue="" {...a11y("type")}>
            <option value="">{t("quick.opt0")}</option>
            <option value="apartment">{t("quick.opt1")}</option>
            <option value="house">{t("quick.opt2")}</option>
            <option value="building">{t("quick.opt3")}</option>
            <option value="mixed">{t("quick.opt4")}</option>
          </select>
          {err("type")}
        </div>
        <div className="form-row">
          <div className={cls("units")}>
            <label htmlFor="f-units">{t("sell.units")}</label>
            <input id="f-units" name="units" type="number" min={1} defaultValue={1} inputMode="numeric" {...a11y("units", true)} />
            <span className="hint" id="f-units-hint">{t("sell.unitsHint")}</span>
            {err("units")}
          </div>
          <div className={cls("year")}>
            <label htmlFor="f-year">{t("sell.year")}</label>
            <input id="f-year" name="year" type="number" min={1600} max={2027} placeholder="1930" inputMode="numeric" {...a11y("year", true)} />
            <span className="hint" id="f-year-hint">{t("sell.yearHint")}</span>
            {err("year")}
          </div>
        </div>
        <div className="step-nav">
          <span></span>
          <button type="button" className="btn btn-dark btn-lg" data-next onClick={next}>{t("sell.next")}</button>
        </div>
      </>)}

      {panel(1, <>
        {heading(1, "sell.s2h")}
        <fieldset className={errors.status ? "invalid" : undefined} aria-describedby={errors.status ? "f-status-err" : undefined}>
          <legend style={legendStyle}>{t("sell.status")}</legend>
          {radios("status", [["full", t("sell.st1")], ["partial", t("sell.st2")], ["vacant", t("sell.st3")]], true)}
          {err("status")}
        </fieldset>
        <fieldset>
          <legend style={legendStyle}>{t("sell.sector")}</legend>
          {radios("sector", [["social", t("sell.sec1")], ["mid", t("sell.sec2")], ["private", t("sell.sec3")], ["unknown", t("sell.sec4")]])}
        </fieldset>
        <div className={cls("rent")} style={{ maxWidth: 320 }}>
          <label htmlFor="f-rent">{t("sell.rent")}</label>
          <input id="f-rent" name="rent" type="number" min={0} placeholder="1250" inputMode="numeric" {...a11y("rent", true)} />
          <span className="hint" id="f-rent-hint">{t("sell.rentHint")}</span>
          {err("rent")}
        </div>
        <fieldset>
          <legend style={legendStyle}>{t("sell.when")}</legend>
          {radios("when", [["asap", t("sell.w1")], ["6m", t("sell.w2")], ["exploring", t("sell.w3")]])}
        </fieldset>
        <div className="step-nav">
          <button type="button" className="btn btn-ghost btn-lg" data-back onClick={() => goTo(0)}>{t("sell.back")}</button>
          <button type="button" className="btn btn-dark btn-lg" data-next onClick={next}>{t("sell.next")}</button>
        </div>
      </>)}

      {panel(2, <>
        {heading(2, "sell.s3h")}
        <div className={cls("name")}>
          <label htmlFor="f-name">{t("sell.name")}</label>
          <input id="f-name" name="name" type="text" autoComplete="name" required {...a11y("name")} />
          {err("name")}
        </div>
        <div className="form-row">
          <div className={cls("email")}>
            <label htmlFor="f-email">{t("sell.email")}</label>
            <input id="f-email" name="email" type="email" autoComplete="email" required {...a11y("email")} />
            {err("email")}
          </div>
          <div className={cls("phone")}>
            <label htmlFor="f-phone">{t("sell.phone")}</label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" required {...a11y("phone")} />
            {err("phone")}
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-role">{t("sell.role")}</label>
          <select id="f-role" name="role" defaultValue="owner">
            <option value="owner">{t("sell.r1")}</option>
            <option value="heir">{t("sell.r2")}</option>
            <option value="adviser">{t("sell.r3")}</option>
          </select>
        </div>
        <div className={cls("message")}>
          <label htmlFor="f-msg">{t("sell.msg")}</label>
          <textarea id="f-msg" name="message" rows={3} maxLength={2000} {...a11y("message")} />
          {err("message")}
        </div>
        <div className={cls("consent", "check-wrap")}>
          <label className="check">
            <input type="checkbox" name="consent" required {...a11y("consent")} />
            <span>{t("sell.consent")}</span>
          </label>
          {err("consent")}
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="f-company-website">Company website</label>
          <input id="f-company-website" type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </div>
        <div className="step-nav">
          <button type="button" className="btn btn-ghost btn-lg" data-back onClick={() => goTo(1)}>{t("sell.back")}</button>
          <button type="submit" className="btn btn-primary btn-lg" disabled={sending} aria-busy={sending || undefined}>
            {sending ? t("form.sending") : t("sell.submit")}
          </button>
        </div>
        <p className="privacy-note">{t("sell.privacy")}</p>
      </>)}
    </form>
  );
}
