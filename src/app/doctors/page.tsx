import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiDoctor } from "@/lib/api";

export const metadata = { title: "Doctors" };
export const dynamic = "force-dynamic";

export default async function DoctorsPage() {
  const doctors = await fetchPublic<ApiDoctor[]>("/public/doctors");

  return (
    <>
      <PageHero
        title="Doctors"
        crumbs={[
          { label: "Homepage", href: "/" },
          { label: "Doctor Category" },
          { label: "Doctors" },
        ]}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((d) => (
          <Link
            key={d.slug}
            href={`/doctors/${d.slug}`}
            className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
          >
            <div className="h-72 bg-[#dce8f0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image} alt={d.name} className="h-full w-full object-contain object-top" />
            </div>
            <div className="px-4 py-5 text-center">
              <p className="text-lg font-bold">{d.name}</p>
              <p className="mt-1 text-sm text-muted">{d.role}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
