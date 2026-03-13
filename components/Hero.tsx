"use client";
import Link from "next/link";
import FadeIn from "./FadeIn";


const stats = [
  { num: "3", label: "IEEE Publications" },
  { num: "99%", label: "CVE Analysis Time Saved" },
  { num: "300+", label: "PM Community Built" },
  { num: "9.06", label: "Undergrad GPA / 10" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 3rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="hero-grid-bg" />
      <div className="hero-glow" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "860px" }}>
        <FadeIn>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--green)",
              letterSpacing: "0.12em",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "24px",
                height: "1px",
                background: "var(--green)",
              }}
            />
            Product Manager · Columbia MS&E · Blockchain & Data Systems
          </p>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              marginBottom: "1.5rem",
              color: "var(--text)",
            }}
          >
            Building products
            <br />
            at the edge of
            <br />
            <span style={{ color: "var(--green-mid)" }}>tech & people.</span>
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "var(--text2)",
              maxWidth: "600px",
              lineHeight: 1.6,
              marginBottom: "2.5rem",
              fontWeight: 300,
            }}
          >
            CS engineer turned product thinker. From HPE to Columbia — I&apos;ve
            shipped pipelines, led teams, and published research. Now I want to
            define{" "}
            <span style={{ color: "var(--text)", fontWeight: 400 }}>what</span>{" "}
            gets built and{" "}
            <span style={{ color: "var(--text)", fontWeight: 400 }}>why</span>.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link
              href="#projects"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                background: "var(--green)",
                color: "var(--bg)",
                border: "none",
                padding: "12px 28px",
                borderRadius: "4px",
                textDecoration: "none",
                letterSpacing: "0.04em",
                fontWeight: 500,
              }}
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                background: "transparent",
                color: "var(--text2)",
                border: "0.5px solid var(--border2)",
                padding: "12px 28px",
                borderRadius: "4px",
                textDecoration: "none",
                letterSpacing: "0.04em",
              }}
            >
              Get In Touch
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "3rem",
              marginTop: "4rem",
              paddingTop: "2rem",
              borderTop: "0.5px solid var(--border)",
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "var(--green-mid)",
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "var(--text3)",
                    letterSpacing: "0.08em",
                    marginTop: "2px",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
