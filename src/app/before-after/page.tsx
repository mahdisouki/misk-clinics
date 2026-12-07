"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { apiUrl } from "@/lib/api-url";
import type { ApiResult } from "@/lib/api";

const types = ["Afro Hair Transplant", "Beard Transplantation", "Eyebrow Transplant", "Hair Transplant"];

export default function BeforeAfterPage() {
  const [type, setType] = useState("Hair Transplant");
  const [grafts, setGrafts] = useState("All");
  const [results, setResults] = useState<ApiResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${apiUrl()}/public/results`)
      .then(async (res) => {
        const payload = (await res.json()) as ApiResult[] | { error?: string };
        if (!res.ok) {
          throw new Error(
            typeof payload === "object" && payload && "error" in payload && payload.error
              ? payload.error
              : `Request failed (${res.status})`,
          );
        }
        setResults(payload as ApiResult[]);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Failed to load results");
      });
  }, []);

  const filtered = useMemo(
    () =>
      results.filter((r) => {
        const typeOk = r.operationType === type;
        const graftsOk = grafts === "All" || r.grafts === grafts;
        return typeOk && graftsOk;
      }),
    [results, type, grafts],
  );

  return (
    <>
      <PageHero
        title="Hair Transplant Before After"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Hair Transplant Before After" }]}
      />
      <p className="mx-auto max-w-4xl px-4 py-6 text-center text-sm text-muted">
        Every photo tells a story. Browse real before and after results from our patients and see how advanced FUE
        and Sapphire FUE techniques deliver natural hairlines, optimal density, and lasting transformation. Most
        images capture results one year post-procedure, reflecting full growth and hair transplantation.
      </p>
      {error ? <p className="mx-auto max-w-6xl px-4 pb-4 text-sm text-red-700">{error}</p> : null}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4">
          <div className="rounded-2xl bg-soft p-5">
            <p className="font-medium text-sky">Operation type</p>
            <ul className="mt-3 space-y-2 text-sm">
              {types.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => setType(t)}
                    className={`w-full rounded-lg px-2 py-2 text-left ${type === t ? "bg-white font-semibold" : ""}`}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-soft p-5">
            <p className="font-medium text-sky">Number of grafts</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {["3000", "3500", "4000", "4500", "5000", "All"].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrafts(g)}
                  className={`rounded-full px-3 py-1 ${grafts === g ? "bg-orange text-white" : "bg-white"}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <article key={r.id} className="overflow-hidden rounded-2xl bg-navy">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.image} alt={`${r.grafts} grafts result`} className="h-72 w-full object-cover" />
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl space-y-6 px-4 pb-16 text-muted leading-7">
        <h2 className="text-2xl font-bold text-navy">Why Hair Transplant Before After Photos Can Trick You?</h2>
        <p>
          Hair transplant before-after photos can look misleading for simple reasons. Hair lengths change the look of
          density more than most people expect, a short, wet, freshly washed &quot;before&quot; next to a dry, styled
          &quot;after&quot; will make any clinic look better. Lighting or camera lighting can make the scalp look
          denser or thinner.
        </p>
        <h2 className="text-2xl font-bold text-navy">What a Natural After Result Looks Like Up Close</h2>
        <p>
          Natural hairlines are not straight rows. They have calibrated irregularity, with a soft transition at the
          front so the hairline behaves like existing hair rather than a stamped edge. Density should be planned
          around your donor, not maxed out in the first centimetre.
        </p>
      </section>
    </>
  );
}
