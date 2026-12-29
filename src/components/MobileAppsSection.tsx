"use client";

import Link from "next/link";
import IPhone18ProMaxFrame from "./IPhone18ProMaxFrame";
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
        <h2>
          From pocket to <span>platform</span>
        </h2>
        <Link href="/mobile-apps">View all projects</Link>
      </header>

      <div className="ex">
        {mobileApps.map((app) => {
          const meta = PRESENTATION_BY_SLUG[app.slug];
          return (
            <article
              key={app.slug}
              tabIndex={0}
              className={app.slug === "kyro" ? "k" : "c"}
            >
              <div>
                <h3>{app.name}</h3>
                <p>{meta.subtitle}</p>
                <ul>
                  {meta.stats.map((st) => (
                    <li key={st.label}>
                      <b>{st.value}</b> {st.label}
                    </li>
                  ))}
                </ul>
                <p className="l">
                  <Link className="b" href={`/mobile-apps/${app.slug}`}>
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
                </p>
              </div>
              {app.homeScreenshotSrc && (
                <IPhone18ProMaxFrame
                  src={app.homeScreenshotSrc}
                  alt={`${app.name} home screen`}
                  className="iphone-18-pm-work"
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
