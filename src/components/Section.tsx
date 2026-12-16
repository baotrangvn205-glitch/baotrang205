export default function Section({
  id,
  title,
  children,
  className = "",
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`container-page py-16 md:py-24 ${className}`}>
      <div className="grid gap-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-14 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <h2 id={`${id}-title`} className="display text-3xl font-bold leading-tight md:sticky md:top-24 md:self-start md:text-4xl">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
