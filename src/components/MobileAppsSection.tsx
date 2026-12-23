"use client";

import Link from "next/link";
import { mobileApps } from "@/data/mobileApps";

interface WorkMetric {
  value: string;
  label: string;
}

interface WorkPresentation {
  theme: "dark" | "light";
  subtitle: string;
  stats: WorkMetric[];
}

const PRESENTATION_BY_SLUG: Record<"kyro" | "crave", WorkPresentation> = {
  kyro: {
    theme: "dark",
    subtitle: "Cards and payments wallet",
    stats: [
      { value: "5", label: "core screens" },
      { value: "3", label: "card networks" },
      { value: "3", label: "platforms" },
    ],
  },
  crave: {
    theme: "light",
    subtitle: "Food delivery with live tracking",
    stats: [
      { value: "10+", label: "app routes" },
      { value: "4", label: "tracking stages" },
      { value: "5", label: "menu filters" },
    ],
  },
};

export default function MobileAppsSection() {
  return (
    <section className="work" id="mobile-apps" aria-label="Featured mobile work">
      <header>
        <h2>From pocket to platform</h2>
        <Link href="/mobile-apps">View all projects</Link>
      </header>

      <div className="work-grid">
        {mobileApps.map((app) => {
          const meta = PRESENTATION_BY_SLUG[app.slug];
          return (
            <article key={app.slug} className={meta.theme}>
              <h3>{app.name}</h3>
              <p>{meta.subtitle}</p>
              {app.homeScreenshotSrc && (
                <img
                  src={app.homeScreenshotSrc}
                  alt={`${app.name} home screen`}
                  loading="lazy"
                />
              )}
              <div className="work-stats">
                {meta.stats.map((st) => (
                  <div key={st.label}>
                    <b>{st.value}</b>
                    {st.label}
                  </div>
                ))}
              </div>
              <div className="work-links">
                <Link className="main" href={`/mobile-apps/${app.slug}`}>
                  View case study
                </Link>
                <a href={app.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live app
                </a>
                <a href={app.repoUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
