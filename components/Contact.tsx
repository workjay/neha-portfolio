import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="bg-surfaceAlt">
      <div className="mx-auto max-w-[720px] px-6 py-20 text-center md:px-10 md:py-[90px]">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Contact</p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-fg">Let&apos;s work together</h2>
        <p className="mt-4 text-base leading-relaxed text-fgMuted">
          {siteConfig.contactTagline}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {siteConfig.phone}
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
