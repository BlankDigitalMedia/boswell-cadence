export default function PageShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
        {description && (
          <p className="text-muted-foreground mb-8">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}
