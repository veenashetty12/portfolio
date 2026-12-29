import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import CursorReticle from "../components/CursorReticle";
import "./globals.css";
import "./evolution.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-murex-beta-50.vercel.app";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Veena M | Software Developer & Full-Stack Engineer",
  description:
    "Veena M's developer portfolio: Full-Stack systems (React, Next.js, Node.js, Java/Spring Boot, PostgreSQL) and AI agent security.",
  keywords: [
    "Veena M",
    "Software Developer",
    "Full-Stack Developer",
    "Java Backend",
    "Next.js",
    "Spring Boot",
    "AI Security",
    "VVCE Mysuru",
  ],
  openGraph: {
    title: "Veena M | Software Developer & Full-Stack Engineer",
    description:
      "MCA student and full-stack developer building reliable web applications, Java/Node backends, and AI security systems.",
    type: "website",
    url: "/",
    siteName: "Veena M",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veena M | Software Developer & Full-Stack Engineer",
    description:
      "Full-stack systems, Java/Spring Boot backends, and AI agent security by Veena M.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070B12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload("/assets/hardware_laptop.glb", { as: "fetch", crossOrigin: "anonymous" });
  preload("/assets/textures/Mac Keyboard.jpg", {
    as: "image",
    crossOrigin: "anonymous",
  });

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);`}
        </Script>
        <div className="grain-overlay" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Veena M",
              url: SITE_URL,
              jobTitle: "Software Developer",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Vidyavardhaka College of Engineering, Mysuru",
              },
              sameAs: [
                "https://github.com/veenashetty12",
                "https://linkedin.com/in/veena-m-b84558392",
                "https://leetcode.com/u/veenaaaa",
              ],
            }),
          }}
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CursorReticle />
      </body>
    </html>
  );
}
