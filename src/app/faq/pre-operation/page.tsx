import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { preOpFaqs } from "@/data/faqs";

export const metadata = { title: "Pre Operation FAQ" };

export default function PreOpPage() {
  return (
    <>
      <PageHero
        title="Pre Operation"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Pre Operation" }]}
      />
      <ContentWithSidebar>
        <FaqAccordion items={preOpFaqs} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 15 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
