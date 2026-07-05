import Image from "next/image";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-content grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-[90px]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
          Hello, I&apos;m
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-fg sm:text-[52px]">
          {siteConfig.name}
        </h1>
        <p className="mt-3 text-xl text-fgMuted sm:text-[22px]">{siteConfig.role}</p>
        <p className="mt-5 max-w-prose text-base leading-relaxed text-fgMuted">
          {siteConfig.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-fg transition-colors hover:bg-surfaceAlt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="order-first flex justify-center md:order-last">
        <div className="flex h-60 w-60 items-center justify-center rounded-full bg-accent/10">
          <div className="relative overflow-hidden rounded-full" style={{ height: 200, width: 200 }}>
            <Image
              src="/neha-bera-asp-net-developer.png"
              alt="Neha Bera"
              width={200}
              height={200}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
