"use client";

import FadeIn from "./FadeIn";

const skills = [
  { label: "Product Strategy", green: true },
  { label: "Data Analysis", green: true },
  { label: "User Research", green: true },
  { label: "Blockchain", green: true },
  { label: "Python", green: false },
  { label: "SQL", green: false },
  { label: "Figma", green: false },
  { label: "React", green: false },
  { label: "Solidity", green: false },
  { label: "Agile / Scrum", green: false },
];

const highlights = [
  {
    icon: "EDU",
    title: "M.S. Management Science & Engineering",
    text: "Columbia University · Expected Dec 2026 · Joint: Columbia Business School & Engineering",
  },
  {
    icon: "EDU",
    title: "B.Tech Computer Science & Engineering",
    text: "PES University · GPA 9.06/10 · Batch Topper · JN Tata Endowment Scholar (Top 20, 2024)",
  },
  {
    icon: "EXP",
    title: "Systems Software Engineer — HPE",
    text: "Automated CVE tool saving 99% analysis time · Culture Ambassador for 1,500 employees",
  },
  {
    icon: "PM",
    title: "VP of Community — Columbia PM Club",
    text: "Growing a community of 300+ aspiring PMs · Biweekly events · Board of 10",
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "5rem 3rem",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "4rem",
        alignItems: "start",
      }}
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
          01 — About
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: "1rem",
            color: "var(--text)",
          }}
        >
          Engineer by training.
          <br />
          Product builder
          <br />
          by conviction.
        </h2>
        <div style={{ fontSize: "15px", color: "var(--text2)", marginTop: "1.5rem", lineHeight: 1.8 }}>
          <p>
            I&apos;m a graduate student in Management Science & Engineering at Columbia — a joint program between Columbia Business School and Columbia Engineering. My CS background lets me go deep with technical teams, but what drives me is the &ldquo;why&rdquo; behind what we build.
          </p>
          <p style={{ marginTop: "1rem" }}>
            My pivot to PM is rooted in years of shipping real things: a CVE pipeline at HPE, blockchain research at IISc, a carpooling startup that had to pivot around regulation — and winning anyway. I&apos;ve always been in the business of solving hard problems with data and empathy.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "2rem" }}>
          {skills.map((s) => (
            <span
              key={s.label}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                padding: "4px 12px",
                borderRadius: "2px",
                border: s.green ? "0.5px solid var(--green)" : "0.5px solid var(--border2)",
                color: s.green ? "var(--green-mid)" : "var(--text2)",
                background: s.green ? "rgba(99,153,34,0.06)" : "transparent",
                letterSpacing: "0.04em",
              }}
            >
              {s.label}
            </span>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={150}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1rem" }}>
          {highlights.map((h) => (
            <div
              key={h.title}
              style={{
                background: "var(--surface)",
                border: "0.5px solid var(--border)",
                borderRadius: "6px",
                padding: "1rem 1.25rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "var(--green)",
                  background: "rgba(99,153,34,0.1)",
                  padding: "4px 8px",
                  borderRadius: "3px",
                  whiteSpace: "nowrap",
                  marginTop: "2px",
                }}
              >
                {h.icon}
              </span>
              <div>
                <div style={{ fontWeight: 500, color: "var(--text)", marginBottom: "2px", fontSize: "14px" }}>
                  {h.title}
                </div>
                <div style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.5 }}>
                  {h.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
