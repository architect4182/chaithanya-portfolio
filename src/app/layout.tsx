import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "../fonts/geist-sans-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const sora = localFont({
  src: "../fonts/sora-latin.woff2",
  variable: "--font-sora",
  weight: "300 600",
  display: "swap",
});

const outfit = localFont({
  src: "../fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "300 700",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const mulish = localFont({
  src: "../fonts/mulish-latin.woff2",
  variable: "--font-mulish",
  weight: "600 700",
  display: "swap",
});

const instrumentSans = localFont({
  src: "../fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
  display: "swap",
});

const sourceCodePro = localFont({
  src: "../fonts/source-code-pro-latin.woff2",
  variable: "--font-source-code-pro",
  weight: "500",
  display: "swap",
});

const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "400 800",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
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
      className={`theme-light ${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${sora.variable} ${spaceGrotesk.variable} ${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable} ${bricolage.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("portfolio-theme")==="dark"){document.documentElement.classList.remove("theme-light")}var h=location.hostname;if(h==="localhost"||h==="127.0.0.1"||h==="::1"){document.documentElement.classList.add("perf-lite")}}catch(e){}`,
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
