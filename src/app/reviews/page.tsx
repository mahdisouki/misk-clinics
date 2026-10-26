import { PageHero } from "@/components/PageHero";
import { reviews } from "@/data/reviews";

export const metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return (
    <>
      <PageHero title="Reviews" crumbs={[{ label: "Homepage", href: "/" }, { label: "Reviews" }]} />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy px-6 py-5 text-white">
          <div className="flex flex-wrap gap-6 text-sm">
            <span>All Reviews 4.9</span>
            <span>Trustpilot 4.8</span>
            <span>Google 4.8</span>
          </div>
          <div className="text-right">
            <p className="text-sm">Overall Rating</p>
            <p className="text-3xl font-bold">4.9 ★★★★★</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {reviews.map((r, i) => (
            <article key={`${r.name}-${i}`} className="rounded-2xl bg-white p-4 shadow-[0_8px_24px_rgb(0,0,0,0.05)]">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-soft text-xs font-bold">
                  {r.name.slice(0, 1)}
                </span>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-[11px] text-muted">
                    {r.time} · {r.source}
                  </p>
                </div>
              </div>
              <p className="mt-1 text-orange">★★★★★</p>
              <p className="mt-2 text-sm leading-5 text-muted">{r.text}</p>
              <button type="button" className="mt-2 text-xs text-navy">
                Read more
              </button>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button type="button" className="rounded-full border border-line px-6 py-2 text-sm">
            Load More
          </button>
        </div>
      </section>
    </>
  );
}
