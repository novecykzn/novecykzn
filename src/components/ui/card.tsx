export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`app-panel ${className}`}>{children}</div>;
}

export function CardHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-[color:var(--color-border)] px-6 py-4">
      <h2 className="font-serif text-lg text-novecy-navy">{title}</h2>
      {description ? <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">{description}</p> : null}
    </div>
  );
}
