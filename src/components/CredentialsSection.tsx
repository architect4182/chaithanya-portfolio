"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CredentialItem {
  mark: string;
  seal: string;
  logo: string;
  title: string;
  subtitle: string;
  href: string;
  color: string;
  variant?: "big" | "wide";
}

const CREDENTIALS: CredentialItem[] = [
  {
    mark: "Microsoft",
    seal: "AB-100",
    logo: "https://api.companyenrich.com/logo/microsoft.com",
    title: "Agentic AI Business Solutions Architect Expert",
    subtitle: "Expert",
    href: "https://learn.microsoft.com/en-us/users/chaithanyapedhagali-6544/credentials/e71bec39af4b81eb?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    color: "0 164 239",
    variant: "big",
  },
  {
    mark: "Microsoft",
    seal: "AI-103",
    logo: "https://api.companyenrich.com/logo/microsoft.com",
    title: "Azure AI Apps and Agents Developer Associate",
    subtitle: "Associate",
    href: "https://learn.microsoft.com/en-us/users/ChaithanyaPedhagali-6544/credentials/5DC9A0BDE6777F27?ref=https%3a%2f%2fwww.linkedin.com%2f",
    color: "0 164 239",
  },
  {
    mark: "Skillsoft",
    seal: "200+",
    logo: "https://api.companyenrich.com/logo/skillsoft.com",
    title: "Verified Digital Badge Wallet",
    subtitle: "Verified certifications",
    href: "https://skillsoft.digitalbadges.skillsoft.com/profile/chaithanyapedhagali653656/wallet",
    color: "42 78 148",
    variant: "wide",
  },
  {
    mark: "IBM",
    seal: "AI",
    logo: "https://api.companyenrich.com/logo/ibm.com",
    title: "Introduction to Artificial Intelligence",
    subtitle: "Coursera",
    href: "https://coursera.org/verify/6KWARKMGZ8BT",
    color: "84 139 237",
  },
  {
    mark: "DataCamp",
    seal: "Python",
    logo: "https://api.companyenrich.com/logo/datacamp.com",
    title: "Introduction to Python",
    subtitle: "Verified",
    href: "https://www.datacamp.com/completed/statement-of-accomplishment/course/6004d9aef8eeac2762313d46d643901664b33c06",
    color: "3 218 92",
  },
];

export default function CredentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const giantEl = giantRef.current;
    if (!section) return;

    const cards = cardRefs.current.filter(
      (c): c is HTMLAnchorElement => c !== null
    );
    if (cards.length === 0) return;

    const still = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const perfLite = document.documentElement.classList.contains("perf-lite");

    const glowHandlers =
      perfLite || still
        ? []
        : cards.map((card) => {
      let glowRaf: number | null = null;
      let gx = 0;
      let gy = 0;
      const onPointerMove = (e: PointerEvent) => {
        gx = e.clientX;
        gy = e.clientY;
        if (glowRaf !== null) return;
        glowRaf = window.requestAnimationFrame(() => {
          glowRaf = null;
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${((gx - r.left) / r.width) * 100}%`);
          card.style.setProperty("--my", `${((gy - r.top) / r.height) * 100}%`);
        });
      };
      card.addEventListener("pointermove", onPointerMove, { passive: true });
      return {
        card,
        onPointerMove,
        cancel: () => {
          if (glowRaf !== null) window.cancelAnimationFrame(glowRaf);
        },
      };
    });

    if (still) {
      return () => {
        glowHandlers.forEach(({ card, onPointerMove, cancel }) => {
          cancel();
          card.removeEventListener("pointermove", onPointerMove);
        });
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    section.classList.add("ring");

    const h2El = section.querySelector("h2");
    const step = 360 / cards.length;
    const state = { a: 0, row: 0 };

    const render = () => {
      const vw = section.clientWidth || window.innerWidth;
      const vh = section.clientHeight || window.innerHeight;
      const baseW = cards[0]?.offsetWidth || Math.min(540, vw * 0.86);
      const baseH = cards[0]?.offsetHeight || Math.min(310, vh * 0.56);
      const radius = baseW * 0.92;
      const row = state.row;

      const h2Bottom = h2El
        ? h2El.offsetTop + h2El.offsetHeight
        : vw <= 640
          ? 56
          : 72;
      const safeTop = h2Bottom + (vw <= 640 ? 14 : 20);
      const safeBottom = vw <= 640 ? 74 : 78;
      const safeH = Math.max(220, vh - safeTop - safeBottom);
      const centerOffsetY = safeTop + safeH / 2 - vh * 0.54;

      cards.forEach((c, i) => {
        // Normalize angle to [-180, 180] so cards always stay front-facing and unwind smoothly
        const rawDeg = i * step - state.a;
        const deg = ((((rawDeg + 180) % 360) + 360) % 360) - 180;
        const rad = (deg * Math.PI) / 180;
        const cos = Math.cos(rad);
        const vis = Math.max(0, Math.min(1, (cos - 0.34) / 0.66));
        const smooth = vis * vis * (3 - 2 * vis);

        const rx = Math.sin(rad) * radius;
        const rz = (cos - 1) * radius;
        const rRotY = deg * 0.6;

        let rowX = 0;
        let rowY = 0;
        let rowScale = 1;

        if (vw >= 960) {
          const gap = 18;
          const topRow = i < 3;
          const cols = topRow ? 3 : 2;
          const colIdx = topRow ? i : i - 3;
          const availW = Math.min(1200, vw * 0.92);
          const targetW = (availW - gap * 2) / 3;
          const maxVertScale = (safeH - gap) / (baseH * 2);
          rowScale = Math.max(
            0.35,
            Math.min(0.78, targetW / baseW, maxVertScale)
          );
          const cellStep = baseW * rowScale + gap;
          const rowHeight = baseH * rowScale;
          rowX = (colIdx - (cols - 1) / 2) * cellStep;
          rowY = (topRow ? -0.5 : 0.5) * (rowHeight + gap) + centerOffsetY;
        } else {
          const gap = vw <= 640 ? 10 : 16;
          const rowIdx = Math.floor(i / 2);
          const cols = rowIdx < 2 ? 2 : 1;
          const colIdx = i % 2;
          const availW = vw * 0.92;
          const targetW = (availW - gap) / 2;
          const maxVertScale = (safeH - gap * 2) / (baseH * 3);
          rowScale = Math.max(
            0.32,
            Math.min(0.68, targetW / baseW, maxVertScale)
          );
          const cellStep = baseW * rowScale + gap;
          const rowHeight = baseH * rowScale;
          rowX = (colIdx - (cols - 1) / 2) * cellStep;
          rowY = (rowIdx - 1) * (rowHeight + gap) + centerOffsetY;
        }

        const x = rx + (rowX - rx) * row;
        const y = rowY * row;
        const z = rz * (1 - row);
        const ryDeg = rRotY * (1 - row);
        const sc = 1 + (rowScale - 1) * row;
        const op = smooth + (1 - smooth) * row;

        c.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${ryDeg.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        c.style.opacity = op.toFixed(4);
        c.style.zIndex = String(
          row > 0.5 ? 20 + i : Math.round(Math.max(0, cos) * 100)
        );
        c.style.pointerEvents = op > 0.2 ? "auto" : "none";
      });
    };

    let tl: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2200",
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          onRefresh: render,
        },
      });
      tl.to(
        state,
        {
          a: step * (cards.length - 1),
          duration: 0.68,
          ease: "none",
          onUpdate: render,
        },
        0
      )
        .to(
          state,
          {
            row: 1,
            duration: 0.2,
            ease: "power2.inOut",
            onUpdate: render,
          },
          0.7
        )
        .to({}, { duration: 0.1 }, 0.9);

      if (giantEl) {
        tl.fromTo(
          giantEl,
          { x: 0, opacity: 1 },
          {
            x: () => -window.innerWidth * 0.85,
            opacity: 0.35,
            duration: 0.9,
            ease: "none",
          },
          0
        );
      }
    }, section);

    render();

    let refreshRaf: number | null = null;
    let lastBodyHeight = document.body.scrollHeight;
    const scheduleRefresh = () => {
      if (refreshRaf !== null) return;
      refreshRaf = window.requestAnimationFrame(() => {
        refreshRaf = null;
        ScrollTrigger.refresh();
        render();
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight;
      if (Math.abs(nextHeight - lastBodyHeight) > 2) {
        lastBodyHeight = nextHeight;
        scheduleRefresh();
      } else {
        render();
      }
    });
    resizeObserver.observe(document.body);
    resizeObserver.observe(section);

    const onWindowLoad = () => {
      lastBodyHeight = document.body.scrollHeight;
      scheduleRefresh();
    };
    window.addEventListener("load", onWindowLoad);
    if ("fonts" in document) {
      void document.fonts.ready.then(() => {
        lastBodyHeight = document.body.scrollHeight;
        scheduleRefresh();
      });
    }

    const focusHandlers = cards.map((card, i) => {
      const onFocus = () => {
        if (!card.matches(":focus-visible")) return;
        const st = tl?.scrollTrigger;
        if (!st) return;
        window.scrollTo(
          0,
          st.start + (st.end - st.start) * ((0.68 * i) / (cards.length - 1))
        );
      };
      card.addEventListener("focus", onFocus);
      return { card, onFocus };
    });

    let lastX: number | null = null;
    let moved = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button === 0) {
        lastX = e.clientX;
        moved = 0;
      }
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if (lastX === null) return;
      const dx = lastX - e.clientX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      const st = tl?.scrollTrigger;
      if (!st) return;
      window.scrollTo({
        top: Math.min(st.end, Math.max(st.start, window.scrollY + dx * 2.5)),
        behavior: "auto",
      });
    };

    const onPointerEnd = () => {
      lastX = null;
    };

    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 8) e.preventDefault();
    };

    window.addEventListener("resize", render);
    section.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    section.addEventListener("dragstart", onDragStart);
    section.addEventListener("click", onClickCapture, true);

    return () => {
      if (refreshRaf !== null) window.cancelAnimationFrame(refreshRaf);
      resizeObserver.disconnect();
      window.removeEventListener("load", onWindowLoad);
      glowHandlers.forEach(({ card, onPointerMove, cancel }) => {
        cancel();
        card.removeEventListener("pointermove", onPointerMove);
      });
      focusHandlers.forEach(({ card, onFocus }) => {
        card.removeEventListener("focus", onFocus);
      });
      window.removeEventListener("resize", render);
      section.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      section.removeEventListener("dragstart", onDragStart);
      section.removeEventListener("click", onClickCapture, true);
      ctx.revert();
      section.classList.remove("ring");
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.opacity = "";
        c.style.zIndex = "";
        c.style.pointerEvents = "";
      });
    };
  }, []);

  return (
    <div id="credentials" className="creds-pin-host">
      <section
        ref={sectionRef}
        className="creds"
        aria-label="Verified credentials"
      >
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <defs>
            <filter id="creds-metal-noise">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.004 0.9"
                numOctaves={3}
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
        </svg>
        <h2>Verified credentials</h2>
        <div ref={giantRef} className="creds-giant" aria-hidden="true">
          CERTIFIED &bull; CERTIFIED &bull; CERTIFIED
        </div>
        <div className="creds-grid">
          {CREDENTIALS.map((cred, index) => (
            <a
              key={cred.href}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              href={cred.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`creds-card${cred.variant ? ` ${cred.variant}` : ""}`}
              style={{ "--c": cred.color } as React.CSSProperties}
            >
              <svg className="creds-noise" aria-hidden="true">
                <rect
                  width="100%"
                  height="100%"
                  filter="url(#creds-metal-noise)"
                />
              </svg>
              <span className="creds-glare" aria-hidden="true" />
              <div className="creds-top">
                <span className="creds-mark">
                  <img src={cred.logo} alt={cred.mark} loading="lazy" />
                </span>
                <span className="creds-seal">{cred.seal}</span>
              </div>
              <div className="creds-content">
                <h3>{cred.title}</h3>
                <div className="creds-bottom">
                  <p>{cred.subtitle}</p>
                  <span className="creds-verify">
                    Verify credential
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
