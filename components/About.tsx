import { aboutFacts, siteConfig } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-[90px]">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">About</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-fg">A little about me</h2>
        </div>
        <div>
          <p className="text-base leading-relaxed text-fgMuted">{siteConfig.summary}</p>
          <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {aboutFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-fgMuted">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
