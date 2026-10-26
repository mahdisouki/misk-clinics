import { EnquireButton } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Patient Guide" };

export default function PatientGuidePage() {
  const steps = [
    {
      t: "1 · Before You Fly",
      b: "Online consultation, scalp photos, and a written plan and price. No payment and no commitment at this stage.",
    },
    {
      t: "2 · Day 1 in Tunisia",
      b: "Face-to-face examination, blood test, and final hairline design with a named surgeon.",
    },
    {
      t: "3 · Day 2 · The Procedure",
      b: "Six to eight hours under local anaesthetic: extraction then implantation. Evening return to the hotel.",
    },
    {
      t: "4 · Day 3 · First Wash",
      b: "The medical team performs the first wash with you so you can repeat it at home.",
    },
    {
      t: "5 · 12 Months of Follow-Up",
      b: "Remote photo check-ins while transplanted hairs shed, grow from month three, and settle by month 12–18.",
    },
  ];
  return (
    <>
      <PageHero
        title="Patient Guide"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Patient Guide" }]}
      />
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12">
        {steps.map((s) => (
          <article key={s.t} className="rounded-2xl bg-soft p-6">
            <h2 className="text-lg font-bold">{s.t}</h2>
            <p className="mt-2 text-muted leading-7">{s.b}</p>
          </article>
        ))}
        <EnquireButton />
      </section>
    </>
  );
}
