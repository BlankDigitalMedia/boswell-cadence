export default function PageShell({
  title,
  description,
  children,
  accent = "red",
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  accent?: "red" | "gold" | "blue";
}) {
  const accentClass = accent === "gold" ? "bg-client-gold" : accent === "blue" ? "bg-client-blue" : "bg-brand-red";

  return (
    <>
      {/* Page header */}
      <div className="bg-brand-dark border-b border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-6 bg-brand-red" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40">
              Sam Boswell Automotive Group
            </span>
          </div>
          <h1
            className="text-4xl md:text-6xl font-extrabold uppercase leading-tight text-white tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h1>
          {description && (
            <p className="text-white/50 mt-3 max-w-xl text-base">{description}</p>
          )}
          <div className={`mt-6 h-1 w-16 ${accentClass}`} />
        </div>
      </div>

      <section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-5xl px-6">
          {children}
        </div>
      </section>
    </>
  );
}
