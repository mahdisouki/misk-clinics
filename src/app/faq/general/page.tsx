import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiFaq } from "@/lib/api";

export const metadata = { title: "General FAQ" };
export const dynamic = "force-dynamic";

export default async function GeneralFaqPage() {
  const faqs = await fetchPublic<ApiFaq[]>("/public/faqs?category=general");

  return (
    <>
      <PageHero title="General" crumbs={[{ label: "Homepage", href: "/" }, { label: "General" }]} />
      <ContentWithSidebar>
        <h2 className="mb-6 text-xl font-bold tracking-wide">GENERAL</h2>
        <FaqAccordion items={faqs.map((item) => ({ q: item.question, a: item.answer }))} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 8 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
