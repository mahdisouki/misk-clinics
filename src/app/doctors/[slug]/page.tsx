import { notFound } from "next/navigation";
import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { doctors } from "@/data/doctors";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = doctors.find((x) => x.slug === slug);
  return { title: d?.name ?? "Doctor" };
}

export default async function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = doctors.find((x) => x.slug === slug);
  if (!d) notFound();

  return (
    <>
      <PageHero
        title={d.name}
        crumbs={[
          { label: "Homepage", href: "/" },
          { label: d.name },
        ]}
      />
      <ContentWithSidebar>
        <div className="relative overflow-hidden rounded-3xl bg-[#e8f3fb]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={d.image}
            alt={d.name}
            className="h-[340px] w-full object-contain object-top"
          />
          <span className="absolute bottom-4 left-4 rounded-md bg-navy px-4 py-2 text-sm text-white">
            {d.name}
          </span>
        </div>
        <p className="mt-3 text-xs text-muted">
          Publish Date: 03.09.2024 · Last Update: 01.09.2026 · 2 min read
        </p>
        <h2 className="mt-6 text-2xl font-bold">{d.name}</h2>
        <p className="text-muted">{d.role}</p>
        <p className="mt-4 leading-7 text-muted">{d.bio}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Box title="EDUCATION" items={d.education} />
          <Box title="CERTIFICATIONS" items={d.certifications} />
          <Box title="FOREIGN LANGUAGES" items={d.languages} />
        </div>
        <h3 className="mt-10 text-xl font-bold">Professional Experience</h3>
        <ol className="mt-4 space-y-4 border-l-2 border-navy/20 pl-5">
          {d.experience.map((e) => (
            <li key={e.years}>
              <p className="text-xs text-sky">{e.years}</p>
              <p className="font-semibold">{e.org}</p>
              <p className="text-sm text-muted">{e.title}</p>
              {e.details && <p className="mt-1 text-sm text-muted">{e.details}</p>}
            </li>
          ))}
        </ol>
        <h3 className="mt-10 text-xl font-bold">Areas of Expertise</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {d.expertise.map((x) => (
            <span key={x} className="rounded-full bg-soft px-3 py-1 text-sm">
              {x}
            </span>
          ))}
        </div>
        <h3 className="mt-10 text-xl font-bold">Scientific Interests</h3>
        <ul className="mt-3 list-disc pl-5 text-sm text-muted">
          {d.interests.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {d.memberships.length > 0 && (
          <>
            <h3 className="mt-10 text-xl font-bold">Professional Memberships</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {d.memberships.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </>
        )}
      </ContentWithSidebar>
    </>
  );
}

function Box({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-line p-4">
      <p className="text-xs font-semibold tracking-wide text-sky">{title}</p>
      <ul className="mt-2 space-y-2 text-sm text-muted">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
