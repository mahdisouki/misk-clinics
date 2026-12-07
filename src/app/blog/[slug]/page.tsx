import { ContentWithSidebar } from "@/components/ContentWithSidebar";
import { PageHero } from "@/components/PageHero";
import { fetchPublic, type ApiPost } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchPublic<ApiPost>(`/public/posts/${slug}`);
  return { title: post.title };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchPublic<ApiPost>(`/public/posts/${slug}`);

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
          {post.author} · Publish Date: {new Date(post.publishedAt).toLocaleDateString()} · {post.readTime}
        </p>
        <article className="mt-8 space-y-4 leading-7 text-muted">
          {post.body.split(/\n{2,}/).map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="text-2xl font-bold text-navy">
                {block.slice(3)}
              </h2>
            ) : (
              <p key={i}>{block}</p>
            ),
          )}
        </article>
      </ContentWithSidebar>
    </>
  );
}
