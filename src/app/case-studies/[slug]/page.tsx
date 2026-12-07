import Link from "next/link";
import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiCase } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await fetchPublic<ApiCase>(`/public/cases/${slug}`);
  return { title: item.name };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [item, cases] = await Promise.all([
    fetchPublic<ApiCase>(`/public/cases/${slug}`),
    fetchPublic<ApiCase[]>("/public/cases"),
  ]);

  return (
    <>
      <PageHero title={item.name} crumbs={[{ label: "Homepage", href: "/" }, { label: item.name }]} />
      <ContentWithSidebar>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} className="h-72 w-full rounded-3xl object-cover object-top" />
        <p className="mt-3 text-xs text-muted">Publish Date: {item.date}</p>
        <h2 className="mt-6 text-xl font-bold">Patient Profile and Background</h2>
        <p className="mt-3 leading-7 text-muted">{item.body}</p>
        <h3 className="mt-6 font-semibold">Hair Transplant Strategy</h3>
        <p className="mt-2 leading-7 text-muted">
          A tailored strategy utilised a total of {item.grafts} grafts to restore the hairline and crown.
        </p>
        <h3 className="mt-10 text-center text-2xl font-bold">Other Patient Galleries</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {cases
            .filter((c) => c.slug !== slug)
            .slice(0, 3)
            .map((c) => (
              <Link key={c.slug} href={`/case-studies/${c.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.name} className="h-36 w-full rounded-2xl object-cover" />
                <p className="mt-2 text-sm">{c.name}</p>
              </Link>
            ))}
        </div>
      </ContentWithSidebar>
    </>
  );
}
