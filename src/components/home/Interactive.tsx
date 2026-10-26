"use client";

import Link from "next/link";
import { useState } from "react";
import { doctors } from "@/data/doctors";
import { homeFaqs } from "@/data/reviews";

export function DoctorCarousel() {
  const [i, setI] = useState(0);
  const visible = 3;
  const max = Math.max(0, doctors.length - visible);
  const slice = doctors.slice(i, i + visible);

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {slice.map((d) => (
          <Link
            key={d.slug}
            href={`/doctors/${d.slug}`}
            className="group overflow-hidden rounded-[28px] bg-soft shadow-sm"
          >
            <div className="relative h-[340px] overflow-hidden bg-[#dce8f0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.image}
                alt={d.name}
                className="h-full w-full object-contain object-top transition group-hover:scale-[1.03]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/doctor-wave.png"
                alt=""
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[72px] w-full object-cover"
              />
            </div>
            <div className="-mt-8 relative bg-navy px-5 pb-6 pt-10 text-center text-white">
              <p className="font-semibold">{d.name}</p>
              <p className="mt-1 text-sm text-white/80">{d.role.replace("Hair Transplant Surgeon", "Hair Transplant Surgeon").split(",")[0]}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: max + 1 }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Doctors slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition ${idx === i ? "w-6 bg-navy" : "w-2 bg-navy/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function PhilosophyList() {
  const items = [
    {
      title: "True Planning",
      body: "Donor analysis, graft count, and a hairline that will still fit your face as native hair continues to thin.",
    },
    {
      title: "True Hair Line Design",
      body: "Design is done on the day by a named surgeon, matching angle, density, and facial proportions — not a template.",
    },
    {
      title: "True Execution",
      body: "Sapphire FUE or DHI performed under medical supervision, with extraction kept inside safe donor limits.",
    },
    {
      title: "True Innovation",
      body: "Needle-free anaesthesia options, unshaven techniques where they fit, and 12-month remote aftercare.",
    },
  ];
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-navy/20">
      {items.map((item, idx) => (
        <div key={item.title}>
          <button
            type="button"
            className="flex w-full items-center gap-4 py-4 text-left"
            onClick={() => setOpen(open === idx ? null : idx)}
          >
            <span className="h-3 w-3 rounded-full bg-navy" />
            <span className="flex-1 text-lg font-semibold">{item.title}</span>
            <span className="text-xl">{open === idx ? "–" : "+"}</span>
          </button>
          {open === idx && <p className="pb-4 pl-7 text-sm leading-6 text-muted">{item.body}</p>}
        </div>
      ))}
    </div>
  );
}

export function CostTabs() {
  const tables: Record<string, { rows: [string, string, string][]; save: string }> = {
    USA: {
      save: "Save up to 70% vs. the USA",
      rows: [
        ["Tunisia (typical market)", "Fixed inclusive package", "£1,800 – £ 5,500"],
        ["Misk Hair Clinic", "Fixed inclusive package", "£ 2,390 – £ 5,790"],
        ["United States", "Per graft", "£2,000 to £5,000"],
      ],
    },
    UK: {
      save: "Save up to 65% vs. the UK",
      rows: [
        ["Tunisia (typical market)", "Fixed inclusive package", "£1,800 – £ 5,500"],
        ["Misk Hair Clinic", "Fixed inclusive package", "£ 2,390 – £ 5,790"],
        ["United Kingdom", "Per graft / package", "£4,000 to £10,000"],
      ],
    },
    Ireland: {
      save: "Save up to 60% vs. Ireland",
      rows: [
        ["Tunisia (typical market)", "Fixed inclusive package", "£1,800 – £ 5,500"],
        ["Misk Hair Clinic", "Fixed inclusive package", "£ 2,390 – £ 5,790"],
        ["Ireland", "Typical clinic quote", "£4,500 to £9,000"],
      ],
    },
    Canada: {
      save: "Save up to 68% vs. Canada",
      rows: [
        ["Tunisia (typical market)", "Fixed inclusive package", "£1,800 – £ 5,500"],
        ["Misk Hair Clinic", "Fixed inclusive package", "£ 2,390 – £ 5,790"],
        ["Canada", "Per graft", "£3,500 to £9,000"],
      ],
    },
    Australia: {
      save: "Save up to 72% vs. Australia",
      rows: [
        ["Tunisia (typical market)", "Fixed inclusive package", "£1,800 – £ 5,500"],
        ["Misk Hair Clinic", "Fixed inclusive package", "£ 2,390 – £ 5,790"],
        ["Australia", "Typical clinic quote", "£6,000 to £15,000"],
      ],
    },
  };
  const keys = Object.keys(tables);
  const [tab, setTab] = useState("USA");
  const data = tables[tab];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium ${
              tab === k ? "bg-soft text-navy shadow-sm" : "bg-white text-muted"
            }`}
          >
            {k === "USA" && "🇺🇸 "}
            {k === "UK" && "🇬🇧 "}
            {k === "Ireland" && "🇮🇪 "}
            {k === "Canada" && "🇨🇦 "}
            {k === "Australia" && "🇦🇺 "}
            {k}
          </button>
        ))}
      </div>
      <h3 className="mt-6 text-lg font-semibold">Tunisia vs. {tab}</h3>
      <span className="mt-2 inline-block rounded-full bg-navy px-3 py-1 text-xs text-white">
        {data.save}
      </span>
      <div className="mt-4 overflow-hidden rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              <th className="px-4 py-3 font-medium">Country</th>
              <th className="px-4 py-3 font-medium">Typical Model</th>
              <th className="px-4 py-3 font-medium">Approx. Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, idx) => (
              <tr
                key={row[0]}
                className={idx === 1 ? "bg-soft font-semibold border-l-4 border-orange" : "bg-white"}
              >
                <td className="px-4 py-3">{row[0]}</td>
                <td className="px-4 py-3">{row[1]}</td>
                <td className="px-4 py-3">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FaqGrid() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {homeFaqs.map((item, idx) => (
        <div key={item.q}>
          <button
            type="button"
            onClick={() => setOpen(open === idx ? null : idx)}
            className="w-full rounded-2xl bg-navy px-6 py-5 text-left text-sm font-medium text-white"
          >
            {item.q}
          </button>
          {open === idx && (
            <p className="px-3 py-3 text-sm leading-6 text-muted">{item.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function GuideTabs() {
  const steps = [
    {
      n: "1",
      title: "Before the Process",
      body: "What to consider before having a hair transplant is one of the most important questions in the minds of many hair transplant candidates. For those who have not had this experience before, the unknown may cause anxiety, but this is completely natural. As Misk Hair Clinic, we have prepared a detailed pre-operation guide so that you can feel safe at every stage of the process. Being informed about all processes will allow you to prepare for the day of the operation more comfortably and consciously.",
    },
    {
      n: "2",
      title: "Operation Day",
      body: "You arrive for a face-to-face examination, blood test, and final hairline design. The procedure is performed under local anaesthesia. Extraction and implantation run through the day, and by evening you return to the hotel with a cap and written instructions.",
    },
    {
      n: "3",
      title: "After Operation",
      body: "The first wash is done with the medical team so you can see how it is done properly. Aftercare continues for 12 months with remote photo check-ins. Transplanted hairs typically shed, then new growth shows from months three to six.",
    },
  ];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative mx-auto mb-10 mt-8 max-w-3xl">
        <div className="absolute top-7 right-8 left-8 h-px bg-navy" />
        <div className="relative flex justify-between">
          {steps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              onClick={() => setActive(idx)}
              className="flex flex-col items-center gap-3"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold text-white ${
                  idx === 2 ? "bg-orange" : idx === 1 ? "bg-sky-dark" : "bg-navy"
                } ${active === idx ? "ring-4 ring-navy/15" : ""}`}
              >
                {s.n}
              </span>
              <span className="max-w-[140px] text-center text-sm font-semibold">{s.title}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="mx-auto max-w-4xl text-center text-muted leading-7">{steps[active].body}</p>
    </div>
  );
}
