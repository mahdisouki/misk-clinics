import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiFaq } from "@/lib/api";

export const metadata = { title: "Post Operation FAQ" };
export const dynamic = "force-dynamic";

export default async function PostOpPage() {
  const faqs = await fetchPublic<ApiFaq[]>("/public/faqs?category=post-operation");

  return (
    <>
      <PageHero
        title="Post Operation"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Post Operation" }]}
      />
      <ContentWithSidebar>
        <p className="mb-4 font-semibold">Table of Contents</p>
        <FaqAccordion items={faqs.map((item) => ({ q: item.question, a: item.answer }))} />
        <p className="mt-6 text-right text-xs text-muted">Last Update: 16 April 2026</p>
      </ContentWithSidebar>
    </>
  );
}
