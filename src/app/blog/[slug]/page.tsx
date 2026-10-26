import { notFound } from "next/navigation";
import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/data/content";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        title={post.title}
        crumbs={[
          { label: "Homepage", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <ContentWithSidebar>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt="" className="h-80 w-full rounded-3xl object-cover" />
        <p className="mt-3 text-xs text-muted">
          {post.author} · Publish Date: {post.date} · {post.readTime}
        </p>
        <div className="mt-6 rounded-xl bg-soft p-4 text-sm">
          <p className="font-semibold">Table of Contents</p>
          <ol className="mt-2 list-decimal pl-5 text-muted">
            <li>What is MSM?</li>
            <li>How MSM is thought to support hair growth</li>
            <li>What the evidence actually shows</li>
          </ol>
        </div>
        <article className="mt-8 space-y-4 leading-7 text-muted">
          <p>
            {post.excerpt} At Misk Hair Clinics we review supplements the same way we review surgical claims: what
            is the mechanism, and what has actually been shown in people.
          </p>
          <h2 className="text-2xl font-bold text-navy">What is MSM (methylsulfonylmethane)?</h2>
          <p>
            Methylsulfonylmethane, commonly called MSM, is an organic sulfur-containing compound. Small amounts
            occur naturally in certain foods and also in the body, while concentrated MSM is widely sold as a dietary
            supplement.
          </p>
          <h2 className="text-2xl font-bold text-navy">How MSM is thought to support hair growth</h2>
          <p>
            Several explanations have been proposed: as a sulfur donor toward hair, as a keratin-biologically
            plausible, but much has not yet been confirmed in strong hair-loss trials.
          </p>
          <p>
            For someone mainly interested in healthier-looking hair, dietary MSM may be an optional conversation in
            clinic. When the hairline is receding, the current path is restoring lost follicles with surgery or
            supporting remaining hair medically — not waiting on a supplement.
          </p>
        </article>
      </ContentWithSidebar>
    </>
  );
}
