"use client";

import FadeIn from "./FadeIn";

const experiences = [
  {
    title: "Student Consultant",
    company: "Long Run Partners · Columbia University",
    period: "Aug 2025 – Present",
    bullets: [
      "Mapped end-to-end mortgage origination journeys to identify operational bottlenecks impacting seller performance.",
      "Built Python dashboards highlighting worst-performing segments, enabling targeted, data-backed prioritization for their tech team.",
    ],
  },
  {
    title: "Student Consultant",
    company: "Kering · Columbia University",
    period: "Aug 2025 – Present",
    bullets: [
      "Identified cost, risk, and efficiency tradeoffs worth $15M — translated into roadmap inputs for future tooling investments.",
      "Proposed process improvements to automate customs documentation, saving a month's worth of labour per year.",
    ],
  },
  {
    title: "Systems Software Engineer",
    company: "Hewlett Packard Enterprises — Frame Link Module, Synergy R&D",
    period: "Sept 2024 – Aug 2025",
    bullets: [
      "Automated CVE vulnerability analysis tool on Jenkins — reduced analysis time by 99%, handling 3,000+ CVEs.",
      "Selected as Culture Ambassador; planned and executed a week-long program for 1,500 employees, increasing engagement by 22%.",
      "Designed onboarding documentation cutting new-hire ramp-up time from 3 days to 3 hours.",
      "Launched Friday Connects — a weekly knowledge-sharing initiative with 15+ senior engineers to improve cross-team alignment.",
    ],
  },
  {
    title: "Research Intern",
    company: "DREAM Lab, IISc (Indian Institute of Science)",
    period: "Nov 2023 – Feb 2024",
    bullets: [
      "Contributed to NPCI's Falcon project — scaling Hyperledger Fabric to decentralize bank transactions.",
      "Set up on-premise Kubernetes multinode cluster; ran experiments to identify HLF performance bottlenecks.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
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
          02 — Experience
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
          Where I&apos;ve shipped things.
        </h2>
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2.5rem" }}>
        {experiences.map((exp) => (
          <FadeIn key={exp.title + exp.company}>
            <div
              className="exp-card"
              style={{
                background: "var(--surface)",
                border: "0.5px solid var(--border)",
                borderRadius: "8px",
                padding: "1.5rem 2rem",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--border2)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                  gap: "1rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "var(--text)",
                    }}
                  >
                    {exp.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "12px",
                      color: "var(--green)",
                      marginTop: "2px",
                    }}
                  >
                    {exp.company}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--text3)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {exp.period}
                </div>
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {exp.bullets.map((b, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: "14px",
                      color: "var(--text2)",
                      lineHeight: 1.6,
                      padding: "3px 0",
                      display: "flex",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: "var(--green)", fontSize: "16px", lineHeight: 1.4, flexShrink: 0 }}>›</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
