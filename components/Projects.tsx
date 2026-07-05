import Image from "next/image";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-surfaceAlt">
      <div className="mx-auto max-w-content px-6 py-20 text-center md:px-10 md:py-[90px]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Projects</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-fg">Selected work</h2>

        <div className="mt-12 grid grid-cols-1 gap-8 text-left sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="overflow-hidden rounded-card border border-border bg-surface"
            >
              <div className="relative h-[210px] w-full bg-imageFrame">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  className="object-contain p-4"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-fg sm:text-xl">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fgMuted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs font-medium text-fgMuted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-sm font-semibold text-accent hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Visit site →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
