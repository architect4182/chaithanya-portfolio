import type { Metadata } from "next";
import localFont from "next/font/local";
import {
  Geist,
  Geist_Mono,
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

const instrumentSans = localFont({
  src: "../fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

import SmoothScroll from "../components/SmoothScroll";
import GlassEnvironment from "../components/GlassEnvironment";
import LetsCollabButton from "../components/LetsCollabButton";
import LaunchCurtain from "../components/LaunchCurtain";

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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${sora.variable} ${spaceGrotesk.variable} ${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("portfolio-theme")==="light"){document.documentElement.classList.add("theme-light")}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        <LaunchCurtain />
        <GlassEnvironment />
        <SmoothScroll>{children}</SmoothScroll>
        <LetsCollabButton />
      </body>
    </html>
  );
}
