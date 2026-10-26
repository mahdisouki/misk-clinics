import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Press Releases" };

export default function PressPage() {
  return (
    <>
      <PageHero
        title="Press Releases"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Press Releases" }]}
      />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-12 leading-7 text-muted">
        <p>
          Misk Hair Clinics has been covered by international press including NPR and a BBC documentary following a
          UK patient&apos;s treatment from consultation through to regrowth. For press enquiries contact{" "}
          info@Miskhairclinic.com.
        </p>
      </section>
    </>
  );
}
