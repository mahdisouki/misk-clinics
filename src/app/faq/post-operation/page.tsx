import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { postOpFaqs } from "@/data/faqs";

export const metadata = { title: "Post Operation FAQ" };

export default function PostOpPage() {
  return (
    <>
      <PageHero
        title="Post Operation"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Post Operation" }]}
      />
      <ContentWithSidebar>
        <p className="mb-4 font-semibold">Table of Contents</p>
        <FaqAccordion items={postOpFaqs} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 16 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
