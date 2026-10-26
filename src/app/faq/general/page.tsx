import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { generalFaqs } from "@/data/faqs";

export const metadata = { title: "General FAQ" };

export default function GeneralFaqPage() {
  return (
    <>
      <PageHero title="General" crumbs={[{ label: "Homepage", href: "/" }, { label: "General" }]} />
      <ContentWithSidebar>
        <h2 className="mb-6 text-xl font-bold tracking-wide">GENERAL</h2>
        <FaqAccordion items={generalFaqs} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 8 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
