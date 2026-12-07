import Link from "next/link";
import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiCase } from "@/lib/api";

export const metadata = { title: "Case Studies" };
export const dynamic = "force-dynamic";

export default async function CaseStudiesPage() {
  const cases = await fetchPublic<ApiCase[]>("/public/cases");

  return (
    <>
      <PageHero
        title="Case Studies"
        crumbs={[{ label: "Homepage", href: "/" }, { label: "Case Studies" }]}
      />
      <ContentWithSidebar>
        <div className="grid gap-6 sm:grid-cols-2">
          {cases.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={c.name} className="h-48 w-full object-cover object-top" />
              <div className="px-4 py-4">
                <p className="font-semibold">{c.name}</p>
                <p className="mt-2 text-sm text-muted">Details</p>
              </div>
            </Link>
          ))}
        </div>
      </ContentWithSidebar>
    </>
  );
}
