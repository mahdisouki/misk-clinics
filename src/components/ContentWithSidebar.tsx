import type { ReactNode } from "react";
import Link from "next/link";
import { ConsultationForm } from "./ConsultationForm";

export function ContentWithSidebar({
  children,
  showSearch = true,
}: {
  children: ReactNode;
  showSearch?: boolean;
}) {
  return (
    <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 lg:grid-cols-[1fr_340px] lg:px-8">
      <div>{children}</div>
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        {showSearch && (
          <form action="/blog" className="flex overflow-hidden rounded-full border border-line bg-white">
            <input
              name="q"
              placeholder="Search.."
              className="flex-1 px-5 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="m-1 flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white"
              aria-label="Search"
            >
              🔍
            </button>
          </form>
        )}
        <ConsultationForm />
      </aside>
    </div>
  );
}

export function EnquireButton({ href = "/contact" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-hover"
    >
      Enquire Now <span className="ml-1">›</span>
    </Link>
  );
}
