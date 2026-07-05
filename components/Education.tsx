import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-content px-6 py-20 text-center md:px-10 md:py-[90px]">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Education</p>
      <h2 className="mt-3 font-heading text-3xl font-bold text-fg">Academic background</h2>

      <div className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2">
        {education.map((entry) => (
          <div key={entry.degree} className="rounded-card border border-border bg-surface p-6">
            <p className="text-sm font-bold text-accent">{entry.period}</p>
            <h3 className="mt-2 font-heading text-lg font-bold text-fg sm:text-xl">
              {entry.degree}
            </h3>
            <p className="mt-1 text-sm text-fgMuted">{entry.school}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
