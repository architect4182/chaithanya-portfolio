"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CredentialItem {
  mark: string;
  logo: string;
  title: string;
  subtitle: string;
  href: string;
  color: string;
  cardBg?: string;
  count?: string;
  variant?: "big" | "wide";
}

const MICROSOFT_CARD_BG =
  "radial-gradient(circle at 12% 16%, rgba(242, 80, 34, 0.26), transparent 44%), radial-gradient(circle at 36% 14%, rgba(127, 186, 0, 0.22), transparent 42%), radial-gradient(circle at 18% 46%, rgba(0, 164, 239, 0.34), transparent 52%), radial-gradient(circle at 42% 40%, rgba(255, 185, 0, 0.18), transparent 44%), linear-gradient(165deg, rgba(0, 164, 239, 0.28), #0b0d14 64%), #0b0d14";

const CREDENTIALS: CredentialItem[] = [
  {
    mark: "Microsoft",
    logo: "https://api.companyenrich.com/logo/microsoft.com",
    title: "AB-100 - Agentic AI Business Solutions Architect Expert",
    subtitle: "Expert",
    href: "https://learn.microsoft.com/en-us/users/chaithanyapedhagali-6544/credentials/e71bec39af4b81eb?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    color: "0 164 239",
    cardBg: MICROSOFT_CARD_BG,
    variant: "big",
  },
  {
    mark: "Microsoft",
    logo: "https://api.companyenrich.com/logo/microsoft.com",
    title: "AI-103 - Azure AI Apps and Agents Developer Associate",
    subtitle: "Associate",
    href: "https://learn.microsoft.com/en-us/users/ChaithanyaPedhagali-6544/credentials/5DC9A0BDE6777F27?ref=https%3a%2f%2fwww.linkedin.com%2f",
    color: "0 164 239",
    cardBg: MICROSOFT_CARD_BG,
  },
  {
    mark: "Skillsoft",
    logo: "https://api.companyenrich.com/logo/skillsoft.com",
    title: "Verified Digital Badge Wallet",
    subtitle: "Verified certifications",
    count: "200+",
    href: "https://skillsoft.digitalbadges.skillsoft.com/profile/chaithanyapedhagali653656/wallet",
    color: "42 78 148",
    variant: "wide",
  },
  {
    mark: "IBM",
    logo: "https://api.companyenrich.com/logo/ibm.com",
    title: "Introduction to Artificial Intelligence",
    subtitle: "Coursera, Aug 2020",
    href: "https://coursera.org/verify/6KWARKMGZ8BT",
    color: "84 139 237",
  },
  {
    mark: "DataCamp",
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

    const glowHandlers = cards.map((card) => {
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

    const step = 360 / cards.length;
    const state = { a: 0, row: 0 };

    const render = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const baseW = Math.min(540, vw * 0.86);
      const baseH = Math.min(310, vh * 0.56);
      const radius = baseW * 0.92;
      const row = state.row;
      const isDesktopOrTablet = vw >= 700;

      cards.forEach((c, i) => {
        const deg = i * step - state.a;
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

        if (isDesktopOrTablet) {
          const gap = 18;
          const topRow = i < 3;
          const cols = topRow ? 3 : 2;
          const colIdx = topRow ? i : i - 3;
          const availW = Math.min(1200, vw * 0.92);
          const targetW = (availW - gap * 2) / 3;
          const maxVertScale = (vh * 0.33) / baseH;
          rowScale = Math.min(0.76, targetW / baseW, maxVertScale);
          const cellStep = baseW * rowScale + gap;
          const rowHeight = baseH * rowScale;
          rowX = (colIdx - (cols - 1) / 2) * cellStep;
          rowY = (topRow ? -0.52 : 0.52) * (rowHeight + gap) + 12;
        } else {
          const gap = 10;
          const rowIdx = Math.floor(i / 2);
          const cols = rowIdx < 2 ? 2 : 1;
          const colIdx = i % 2;
          const availW = vw * 0.92;
          const targetW = (availW - gap) / 2;
          const maxVertScale = (vh * 0.21) / baseH;
          rowScale = Math.min(0.56, targetW / baseW, maxVertScale);
          const cellStep = baseW * rowScale + gap;
          const rowHeight = baseH * rowScale;
          rowX = (colIdx - (cols - 1) / 2) * cellStep;
          rowY = (rowIdx - 1) * (rowHeight + gap) + 14;
        }

        const x = rx + (rowX - rx) * row;
        const y = rowY * row;
        const z = rz * (1 - row);
        const ryDeg = rRotY * (1 - row);
        const sc = 1 + (rowScale - 1) * row;
        const op = smooth + (1 - smooth) * row;

        c.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ryDeg}deg) scale(${sc})`;
        c.style.opacity = String(op);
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
          scrub: 0.4,
          invalidateOnRefresh: true,
          onRefresh: render,
        },
      });
      tl.to(
        state,
        {
          a: step * (cards.length - 1),
          duration: 0.72,
          ease: "none",
          onUpdate: render,
        },
        0
      ).to(
        state,
        {
          row: 1,
          duration: 0.2,
          ease: "power2.inOut",
          onUpdate: render,
        },
        0.74
      ).to({}, { duration: 0.06 }, 0.94);

      if (giantEl) {
        tl.fromTo(
          giantEl,
          { x: 0, opacity: 1 },
          { x: () => -window.innerWidth * 0.85, opacity: 0.35, duration: 0.94, ease: "none" },
          0
        );
      }
    }, section);

    render();

    const focusHandlers = cards.map((card, i) => {
      const onFocus = () => {
        if (!card.matches(":focus-visible")) return;
        const st = tl?.scrollTrigger;
        if (!st) return;
        window.scrollTo(
          0,
          st.start + (st.end - st.start) * ((0.72 * i) / (cards.length - 1))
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
              style={
                {
                  "--c": cred.color,
                  ...(cred.cardBg ? { background: cred.cardBg } : {}),
                } as React.CSSProperties
              }
            >
              <div className="creds-top">
                <span className="creds-mark">
                  <img src={cred.logo} alt={cred.mark} loading="lazy" />
                </span>
                <span className="creds-arrow" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </div>
              <div>
                {cred.count ? (
                  <div className="creds-count">{cred.count}</div>
                ) : null}
                <h3>{cred.title}</h3>
                <p>{cred.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
