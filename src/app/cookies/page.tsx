import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <>
      <PageHero
        title="Website Cookie Policy"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Website Cookie Policy" }]}
      />
      <section className="mx-auto max-w-3xl space-y-4 px-4 py-12 leading-7 text-muted">
        <p>
          This website may use essential cookies to keep the site working and optional analytics cookies to
          understand which pages are useful. You can control non-essential cookies in your browser settings.
        </p>
      </section>
    </>
  );
}
