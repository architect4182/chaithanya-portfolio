"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import IPhone18ProMaxFrame from "@/components/IPhone18ProMaxFrame";
import { mobileApps } from "@/data/mobileApps";

interface AppPageMeta {
  subtitle: string;
  tech: string;
  stats: { value: string; label: string }[];
}

const APP_PAGE_META: Record<"kyro" | "crave", AppPageMeta> = {
  kyro: {
    subtitle: "Cards and payments wallet",
    tech: "Expo, NativeWind, Zustand",
    stats: [
      { value: "5", label: "core screens" },
      { value: "3", label: "card networks" },
      { value: "3", label: "platforms" },
    ],
  },
  crave: {
    subtitle: "Food delivery with live tracking",
    tech: "Expo Router, React Native Reanimated",
    stats: [
      { value: "10+", label: "app routes" },
      { value: "4", label: "tracking stages" },
      { value: "5", label: "menu filters" },
    ],
  },
};

export default function MobileAppsPage() {
  return (
    <>
      <FloatingDock />
      <div className="projects-nav-container">
        <Navbar />
      </div>

      <main className="apps">
        <h1>
          Mobile <i>apps</i>
        </h1>

        {mobileApps.map((app) => {
          const meta = APP_PAGE_META[app.slug];
          return (
            <article key={app.slug} className={app.slug}>
              <div className="stage">
                {app.homeScreenshotSrc && (
                  <IPhone18ProMaxFrame
                    src={app.homeScreenshotSrc}
                    alt={`${app.name} home screen`}
                    className="iphone-18-pm-apps"
                  />
                )}
              </div>

              <div className="info">
                <h2>{app.name}</h2>
                <p>{meta.subtitle}</p>
                <p className="tech">{meta.tech}</p>

                <div className="stats">
                  {meta.stats.map((st) => (
                    <div key={st.label}>
                      <b>{st.value}</b>
                      {st.label}
                    </div>
                  ))}
                </div>

                <div className="links">
                  <Link className="main" href={`/mobile-apps/${app.slug}`}>
                    View case study
                  </Link>
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live app
                  </a>
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </main>

      <Footer />
    </>
  );
}
