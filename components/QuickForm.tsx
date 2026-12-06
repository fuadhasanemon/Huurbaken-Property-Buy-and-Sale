"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { isPostcode } from "@/lib/postcode";

/** Lights the owner's window in the hero skyline (same DOM contract as the design prototype). */
function setSkylineLit(lit: boolean) {
  document.querySelectorAll(".skyline .mine").forEach((w) => w.classList.toggle("lit", lit));
  document.querySelectorAll(".skyline .glow").forEach((g) => g.classList.toggle("on", lit));
}

export function QuickForm({ action }: { action: string }) {
  const t = useTranslations("quick");
  const router = useRouter();
  const pcRef = useRef<HTMLInputElement>(null);
  const [invalid, setInvalid] = useState(false);

  // Autofill / back-navigation can restore a value before hydration.
  useEffect(() => {
    if (pcRef.current) setSkylineLit(isPostcode(pcRef.current.value));
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const pc = String(data.get("pc") ?? "").trim();
    if (!isPostcode(pc)) {
      setInvalid(true);
      pcRef.current?.focus();
      return;
    }
    const query: Record<string, string> = { pc };
    for (const k of ["nr", "type"] as const) {
      const v = String(data.get(k) ?? "").trim();
      if (v) query[k] = v;
    }
    router.push({ pathname: "/verkopen", query });
  };

  return (
    <form className="quick" id="quick" action={action} method="get" noValidate onSubmit={onSubmit}>
      <h2>{t("h")}</h2>
      <p>{t("p")}</p>
      <div className="form-row">
        <div className={`field${invalid ? " invalid" : ""}`}>
          <label htmlFor="q-pc">{t("pc")}</label>
          <input
            ref={pcRef}
            id="q-pc"
            name="pc"
            type="text"
            inputMode="text"
            autoComplete="postal-code"
            placeholder="1015 AB"
            required
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "q-pc-err" : undefined}
            onChange={(e) => {
              const ok = isPostcode(e.target.value);
              setSkylineLit(ok);
              if (ok) setInvalid(false);
            }}
          />
          {invalid && <span className="err" id="q-pc-err">{t("err")}</span>}
        </div>
        <div className="field">
          <label htmlFor="q-nr">{t("nr")}</label>
          <input id="q-nr" name="nr" type="text" inputMode="numeric" autoComplete="off" placeholder="12" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="q-type">{t("type")}</label>
        <select id="q-type" name="type" defaultValue="">
          <option value="">{t("opt0")}</option>
          <option value="apartment">{t("opt1")}</option>
          <option value="house">{t("opt2")}</option>
          <option value="building">{t("opt3")}</option>
          <option value="mixed">{t("opt4")}</option>
        </select>
      </div>
      <button className="btn btn-primary btn-lg btn-block" type="submit">{t("btn")}</button>
      <p className="privacy-note">{t("note")}</p>
    </form>
  );
}
