import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-[90px]">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Experience</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-fg">Where I&apos;ve worked</h2>
      </div>

      <div className="mt-12 space-y-10">
        {experience.map((entry) => (
          <div
            key={entry.company}
            className="relative grid grid-cols-1 gap-4 border-l-2 border-accent/30 pl-6 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-accent" />
            <div className="text-sm text-fgMuted">
              <p className="font-medium text-fg">{entry.period}</p>
              <p>{entry.location}</p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-fg sm:text-xl">{entry.role}</h3>
              <p className="mt-1 text-sm font-bold text-accent">{entry.company}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fgMuted">
                {entry.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
