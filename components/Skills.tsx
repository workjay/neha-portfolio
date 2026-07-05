import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-surfaceAlt">
      <div className="mx-auto max-w-content px-6 py-20 text-center md:px-10 md:py-[90px]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Skills</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-fg">What I work with</h2>

        <div className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-card border border-border bg-surface p-6"
            >
              <h3 className="font-heading text-lg font-bold text-fg">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
