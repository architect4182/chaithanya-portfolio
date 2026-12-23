import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Instrument_Sans,
  Mulish,
  Outfit,
  Sora,
  Source_Code_Pro,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "500", "700"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

import SmoothScroll from "../components/SmoothScroll";
import GlassEnvironment from "../components/GlassEnvironment";
import LetsCollabButton from "../components/LetsCollabButton";

export const metadata: Metadata = {
  title: "Chaithanya | Portfolio",
  description: "Portfolio of Chaithanya Pedhagali, Full Stack Developer and Data Analyst",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${sora.variable} ${spaceGrotesk.variable} ${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        <div id="launch" aria-hidden="true">
          <svg viewBox="0 0 800 600" preserveAspectRatio="none" fill="#fff">
            <path d="M0 0H800V560Q700 600 600 560T400 560T200 560T0 560Z" />
          </svg>
          <b>PORTFOLIO</b>
        </div>
        <GlassEnvironment />
        <SmoothScroll>{children}</SmoothScroll>
        <LetsCollabButton />
      </body>
    </html>
  );
}
