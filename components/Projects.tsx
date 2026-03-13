"use client";

import FadeIn from "./FadeIn";

const projects = [
  {
    num: "01",
    title: "F1 Visa Slot Tracker",
    tags: ["Python", "Google APIs"],
    desc: "Built and launched a platform enabling 100+ students to secure scarce F1 visa appointments amid a 40% reduction in slot availability. Prioritized features using real user feedback and analytics.",
    impact: "100+ active users · Reduced appointment anxiety at scale",
    links: [{ label: "GitHub →", href: "https://github.com/Tanulr" }],
  },
  {
    num: "02",
    title: "NFT Warranty System",
    tags: ["Blockchain", "Next.js"],
    desc: "Blockchain-based e-commerce system with NFT warranties that auto-decay after product warranty periods. Solved a real counterfeit and warranty fraud problem using Web3 primitives.",
    impact: "Published in IEEE · Web3.js + IPFS storage",
    links: [{ label: "GitHub →", href: "https://github.com/Tanulr" }],
  },
  {
    num: "03",
    title: "ScrapeAI — Dark Patterns Detector",
    tags: ["NLP", "CV"],
    desc: "Multi-modal AI tool to detect deceptive UI patterns at scale. Built for India's Dept. of Consumer Affairs hackathon — reached national Top 10 finalists out of thousands of teams.",
    impact: "Top 10 Nationally · Published ICCCNT 2024",
    links: [
      { label: "Paper →", href: "https://doi.org/10.1109/ICCCNT61001.2024.10723319" },
    ],
  },
  {
    num: "04",
    title: "Dementia Companion Robot",
    tags: ["Robotics", "CV"],
    desc: "Smart spectacle + robotic assistant to help dementia patients. Inspired by a visit to an old age home — used real geriatric feedback to iterate on features. Won best startup out of 15 in entrepreneurship cohort.",
    impact: "Best Startup · CIE, PES University 2023",
    links: [
      { label: "GitHub →", href: "https://github.com/Tanulr/Hallothon" },
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 3rem" }}
    >
      <FadeIn>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--green)",
            letterSpacing: "0.14em",
            marginBottom: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          03 — Projects
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "var(--text)",
          }}
        >
          Built, shipped, and
          <br />
          learned from.
        </h2>
      </FadeIn>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginTop: "2.5rem",
        }}
      >
        {projects.map((p) => (
          <FadeIn key={p.num}>
            <div
              className="project-card"
              style={{
                background: "var(--surface)",
                border: "0.5px solid var(--border)",
                borderRadius: "8px",
                padding: "1.5rem",
                transition: "border-color 0.2s, transform 0.2s",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border2)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text3)" }}>
                  {p.num}
                </span>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        padding: "4px 12px",
                        borderRadius: "2px",
                        border: "0.5px solid var(--border2)",
                        color: "var(--text2)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.5rem" }}>
                {p.title}
              </div>
              <div style={{ fontSize: "14px", color: "var(--text2)", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                {p.desc}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
                {p.impact}
              </div>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem", paddingTop: "1rem", borderTop: "0.5px solid var(--border)" }}>
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--text3)",
                      textDecoration: "none",
                      letterSpacing: "0.04em",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-mid)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text3)")}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
