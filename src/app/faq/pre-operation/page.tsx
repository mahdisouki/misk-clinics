import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiFaq } from "@/lib/api";

export const metadata = { title: "Pre Operation FAQ" };
export const dynamic = "force-dynamic";

export default async function PreOpPage() {
  const faqs = await fetchPublic<ApiFaq[]>("/public/faqs?category=pre-operation");

  return (
    <>
      <PageHero
        title="Pre Operation"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Pre Operation" }]}
      />
      <ContentWithSidebar>
        <FaqAccordion items={faqs.map((item) => ({ q: item.question, a: item.answer }))} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 15 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
