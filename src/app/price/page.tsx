import Link from "next/link";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiPackage } from "@/lib/api";

export const metadata = { title: "Hair Transplant Tunisia Cost" };
export const dynamic = "force-dynamic";

export default async function PricePage() {
  const packages = await fetchPublic<ApiPackage[]>("/public/packages");

  return (
    <>
      <PageHero
        title="Hair Transplant Tunisia Cost"
        crumbs={[
          { label: "Homepage", href: "/" },
          { label: "Hair Transplant Tunisia Cost" },
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-center text-sky">KEY PACKAGES</p>
        <h2 className="mt-2 text-center text-3xl font-bold">
          Choose the right package for your hair transplant journey
        </h2>
        <p className="mt-2 text-center text-sm text-muted">All packages include VIP Transfer, Comprehensive Care</p>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-4 md:grid-cols-3">
            {packages.map((p) => (
              <article
                key={p.slug}
                className={`rounded-3xl p-6 text-center shadow-sm ${
                  p.slug === "diamond" ? "bg-navy text-white" : "bg-white"
                }`}
              >
                <p className={`text-sm font-semibold tracking-[0.2em] ${p.slug === "gold" ? "text-gold" : ""}`}>
                  {p.name}
                </p>
                <p className="mt-2 text-3xl font-extrabold">{p.price}</p>
                <ul className="mt-6 space-y-3 text-left text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-6 inline-flex w-full justify-center rounded-full py-2 text-sm font-semibold ${
                    p.slug === "diamond" ? "bg-orange text-white" : "bg-navy text-white"
                  }`}
                >
                  Select {p.name.charAt(0) + p.name.slice(1).toLowerCase()}
                </Link>
              </article>
            ))}
          </div>
          <ConsultationForm />
        </div>
        <article className="prose mt-16 max-w-none space-y-6 text-muted leading-7">
          <h3 className="text-2xl font-bold text-navy">Are There Any Hidden Fees for Hair Transplant in Tunisia?</h3>
          <p>
            What patients are hunting is not more grafts. They are hunting a doctor-led clinic in an experienced
            doctor and the consistency of a surgical team that has worked together for years. Every package below
            lists the same clinical elements as standard. The difference is the hotel band and extras such as PRP.
          </p>
          <p>
            On the side of hidden extras, Tunisia is still a free market. Some clinics quote a low graft price then
            add hotel upgrades, extra grafts, or medication. Misk Hair Clinic packages are quoted as all-inclusive
            figures: surgery, accommodation, transfers, and aftercare counted in.
          </p>
          <h3 className="text-2xl font-bold text-navy">Why Doctor Involvement Defines the Price?</h3>
          <p>
            This is usually one of the topics that most people do not talk about. Our founding doctors are senior
            doctors themselves, used to a consultant rhythm of patients every day. That is a deliberately clinical
            decision, not a marketing ornament. It allows them to dedicate significant clinic time to consultation,
            hairline design, and the doctor — not the technician — remaining accountable for the work.
          </p>
          <h3 className="text-2xl font-bold text-navy">Why Are Hair Transplants So Affordable in Tunisia?</h3>
          <p>
            Tunisia continues to offer some of the most affordable hair transplant prices in the world. The primary
            reason is the same as any high-volume medical corridor: volume, exchange rate, and a lower operating-cost
            base — not a cheaper version of Sapphire FUE or DHI.
          </p>
          <h3 className="text-2xl font-bold text-navy">What is the Hair Transplant Tunisia Cost Per Graft?</h3>
          <p>
            We quote all-inclusive packages rather than a per-graft rate that only becomes final once the session is
            over. Gold at £2,390, Platinum at £3,290, and Diamond at £5,790 cover surgery, hotel, transfers,
            medication, and follow-up.
          </p>
        </article>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/norwood.jpg" alt="Norwood scale" className="mt-10 w-full rounded-3xl object-cover" />
      </section>
    </>
  );
}
