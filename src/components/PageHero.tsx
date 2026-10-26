export function PageHero({
  title,
  crumbs,
}: {
  title: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-soft py-14 text-center">
      <h1 className="text-4xl font-semibold text-sky-dark md:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">
        {crumbs.map((c, i) => (
          <span key={c.label}>
            {i > 0 && <span className="mx-1.5">»</span>}
            {c.href ? (
              <a href={c.href} className="hover:text-navy">
                {c.label}
              </a>
            ) : (
              c.label
            )}
          </span>
        ))}
      </p>
    </section>
  );
}
