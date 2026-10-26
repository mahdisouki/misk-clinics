import { EnquireButton } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Hair Transplant" };

export default function HairTransplantPage() {
  return (
    <>
      <PageHero
        title="Hair Transplant"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Hair Transplant" }]}
      />
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-12 leading-7 text-muted">
        <h2 className="text-3xl font-bold text-navy">Denser Packing and Finer Incisions With Sapphire FUE</h2>
        <p>
          Sapphire FUE follows the same extraction process as standard FUE, but recipient sites are opened with
          blades made from sapphire crystal rather than steel. The finer, V-shaped incision this creates can support
          denser graft packing and a more precise hairline, which is why it is our default technique for most
          patients.
        </p>
        <ul className="space-y-2">
          {[
            "Sapphire blades create narrower, V-shaped incisions",
            "Supports denser graft packing in the recipient area",
            "Comfortable for larger sessions above 3,000 grafts",
            "Default technique for full hairline rebuilds and crown coverage",
          ].map((t) => (
            <li key={t}>✓ {t}</li>
          ))}
        </ul>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/procedure-marking.jpg" alt="Sapphire FUE" className="h-80 w-full rounded-3xl object-cover" />
        <h3 className="text-2xl font-bold text-navy">Also available</h3>
        <p>DHI, Manuel FUE, unshaven and long-FUE options, beard, eyebrow, female, and Afro hair transplants.</p>
        <EnquireButton />
      </section>
    </>
  );
}
