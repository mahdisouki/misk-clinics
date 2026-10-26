import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { cases } from "@/data/content";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <>
      <PageHero title={item.name} crumbs={[{ label: "Homepage", href: "/" }, { label: item.name }]} />
      <ContentWithSidebar>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} className="h-72 w-full rounded-3xl object-cover object-top" />
        <p className="mt-3 text-xs text-muted">
          Publish Date: {item.date} · Last Update: 05.09.2025 · 2 Min Read
        </p>
        <h2 className="mt-6 text-xl font-bold">Patient Profile and Background</h2>
        <p className="mt-3 leading-7 text-muted">
          {item.name}, a patient at Misk Hair Clinics, began experiencing hair loss that receded his hairline and
          thinned the crown. Determined to find a lasting solution, he chose Misk Clinic, driven by the clinic&apos;s
          strong reputation and success stories.
        </p>
        <h3 className="mt-6 font-semibold">Hair Transplant Strategy</h3>
        <p className="mt-2 leading-7 text-muted">
          A tailored strategy was developed to restore his hairline and crown, utilising a total of {item.grafts}{" "}
          grafts. Of these, most grafts were meticulously transplanted to reconstruct and redefine the hairline, while
          the remaining grafts were concentrated on the crown area.
        </p>
        <h3 className="mt-6 font-semibold">The Results</h3>
        <p className="mt-2 leading-7 text-muted">
          The results have been transformative. Once receding hairline is now fully restored, providing a natural
          frame to his face, while the crown area has gained significant density. He wholeheartedly recommends Misk
          Clinic to anyone struggling with hair loss.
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
