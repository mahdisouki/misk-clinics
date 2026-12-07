import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiPost } from "@/lib/api";

export const metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await fetchPublic<ApiPost[]>("/public/posts");

  return (
    <>
      <PageHero title="Blog" crumbs={[{ label: "Homepage", href: "/" }, { label: "Blog" }]} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" className="h-48 w-full object-cover" />
            <div className="p-5">
              <p className="text-xs text-muted">{new Date(p.publishedAt).toLocaleDateString()}</p>
              <h2 className="mt-2 font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
