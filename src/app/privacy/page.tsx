import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: "Homepage", href: "/" }, { label: "Privacy Policy" }]} />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-12 leading-7 text-muted">
        <p>
          Misk Hair Clinics collects the name, email, and phone number you submit on consultation forms so our
          medical coordination team can respond. We do not sell this information. You can ask us to delete it at any
          time by writing to info@Miskhairclinic.com.
        </p>
        <p>
          Photos you send for an online assessment are used only to estimate graft count and plan. They are stored
          securely and are not published without written consent.
        </p>
      </section>
    </>
  );
}
