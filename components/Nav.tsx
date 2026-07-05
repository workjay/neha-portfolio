import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";
import ThemeToggle from "@/components/ThemeToggle";
import MobileMenu from "@/components/MobileMenu";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-content items-center justify-between px-6 md:px-10">
        <Link href="#" className="flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-accent font-heading text-sm font-bold text-white">
            NB
          </span>
          <span className="font-heading text-lg font-bold text-fg">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-fgMuted transition-colors hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="/neha-bera-asp-net-developer-resume.pdf"
            download
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-block"
          >
            Resume
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
