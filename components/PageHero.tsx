/** Title band at the top of the inner pages. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title} <em>{highlight}</em>
        </h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
