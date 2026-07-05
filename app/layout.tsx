import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Neha Bera — ASP.NET Full Stack Developer",
  description:
    "Portfolio of Neha Bera, an ASP.NET / .NET Core full stack developer based in Ahmedabad, India. Skills, experience, and projects.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Neha Bera — ASP.NET Full Stack Developer",
    description:
      "Portfolio of Neha Bera, an ASP.NET / .NET Core full stack developer based in Ahmedabad, India. Skills, experience, and projects.",
    url: siteConfig.url,
    siteName: "Neha Bera",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neha Bera — ASP.NET Full Stack Developer",
    description:
      "Portfolio of Neha Bera, an ASP.NET / .NET Core full stack developer based in Ahmedabad, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  sameAs: [siteConfig.linkedin, siteConfig.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${poppins.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="theme-transition font-sans bg-bg text-fg">{children}</body>
    </html>
  );
}
