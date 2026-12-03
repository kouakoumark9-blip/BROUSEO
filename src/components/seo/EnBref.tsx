export function EnBref({ title = "En bref", items }: { title?: string; items: [string, string][] }) {
  return (
    <section aria-label={title} className="mx-auto max-w-7xl px-4 pt-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-medium text-ink">{title}</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          {items.map(([k, v]) => (
            <div key={k}><dt className="font-medium text-ink">{k}</dt><dd className="text-slate-700">{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
