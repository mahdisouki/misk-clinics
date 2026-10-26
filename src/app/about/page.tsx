import Link from "next/link";
import { EnquireButton } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="About" crumbs={[{ label: "Homepage", href: "/" }, { label: "About" }]} />
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 leading-7 text-muted">
        <h2 className="text-3xl font-bold text-navy">Doctor-Founded Hair Transplants in Tunisia</h2>
        <p>
          Misk Hair Clinic was founded in 2018 by{" "}
          <Link href="/doctors/mohamed-mhiri" className="text-navy underline">
            Dr. Mohamed Mhiri
          </Link>{" "}
          and Dr Mahdi Mhiri. We are one of the few clinics in Tunisia founded and managed by doctors.
        </p>
        <p>
          For over 8 years we have been performing Sapphire FUE and DHI procedures under surgeon supervision. Since
          our founding we have performed over 30,000 procedures and serve approximately 5,000 international patients
          annually.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/hero-doctors.png" alt="Founders" className="h-80 w-full rounded-3xl bg-[#dce8f0] object-contain object-bottom" />
        <p>
          Hairline design and the key surgical steps are performed by named surgeons. On accreditation, we hold a
          TEMOS A-Rating Accreditation, the first ever awarded to a hair transplant clinic anywhere in the world and
          still the only one in Tunisia.
        </p>
        <EnquireButton />
      </section>
    </>
  );
}
