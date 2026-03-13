"use client";

import FadeIn from "./FadeIn";

// ─── CASE STUDIES ────────────────────────────────────────────────────────────

export function CaseStudies() {
  const cases = [
    {
      title: "Fixing F1 Visa Slot Scarcity with a User-Centric Alerting Tool",
      subtitle: "User Research · Prioritization · Launch · Growth",
      badge: "CIVIC TECH",
      metrics: [
        { val: "100+", key: "active users" },
        { val: "40%", key: "slot reduction" },
        { val: "0→1", key: "full launch" },
      ],
      rows: [
        { label: "Problem", text: "Students competing for scarce F1 visa slots with no reliable alerting system, causing high anxiety and missed opportunities." },
        { label: "Solution", text: "Built a Python-based Google API alert platform, prioritizing features through user feedback loops from the student community." },
        { label: "Impact", text: "100+ students successfully secured appointments; became a trusted tool within the Columbia international student network." },
      ],
    },
    {
      title: "Pivoting a Carpooling Startup Around a Bengaluru Regulation Ban",
      subtitle: "Product-Market Fit · Regulatory Strategy · Pivot · Stakeholder Pitch",
      badge: "STARTUP",
      metrics: [
        { val: "1st", key: "best startup" },
        { val: "15", key: "competing teams" },
        { val: "Pivot", key: "in final week" },
      ],
      rows: [
        { label: "Problem", text: "A new Bengaluru law banned commercial carpooling — threatening our validated startup days before our VC pitch." },
        { label: "Solution", text: "Restructured the model to a fuel-cost-split framework (non-commercial), maintaining user value while achieving legal compliance." },
        { label: "Impact", text: "Won Best Startup out of 15 teams. A real lesson in product resilience, regulatory thinking, and rapid stakeholder alignment." },
      ],
    },
  ];

  return (
    <section id="casestudies" style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 3rem" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.14em", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          05 — Case Studies
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
          Thinking like a PM.
        </h2>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))", gap: "1.5rem", marginTop: "2.5rem" }}>
        {cases.map((c) => (
          <FadeIn key={c.title}>
            <div style={{ background: "var(--surface)", border: "0.5px solid var(--border)", borderRadius: "8px", padding: "2rem", transition: "border-color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border2)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem", gap: "1rem" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.5rem", lineHeight: 1.2 }}>{c.title}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--text3)" }}>{c.subtitle}</div>
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", padding: "3px 10px", borderRadius: "2px", background: "rgba(99,153,34,0.1)", color: "var(--green)", border: "0.5px solid rgba(99,153,34,0.3)", whiteSpace: "nowrap", letterSpacing: "0.06em" }}>{c.badge}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", margin: "1.5rem 0", padding: "1rem", background: "var(--bg2)", borderRadius: "4px", border: "0.5px solid var(--border)" }}>
                {c.metrics.map((m) => (
                  <div key={m.key} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "var(--green-mid)" }}>{m.val}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--text3)", letterSpacing: "0.06em", marginTop: "2px" }}>{m.key}</div>
                  </div>
                ))}
              </div>
              {c.rows.map((r) => (
                <div key={r.label} style={{ display: "flex", gap: "6px", alignItems: "flex-start", marginBottom: "8px", fontSize: "14px", color: "var(--text2)" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", minWidth: "70px", marginTop: "3px" }}>{r.label}</span>
                  {r.text}
                </div>
              ))}
              <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "1.5rem", fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--green-mid)", textDecoration: "none" }}>
                Read full case study →
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── PUBLICATIONS ─────────────────────────────────────────────────────────────

export function Publications() {
  const pubs = [
    { venue: "IEEE ACCESS", title: "Blockchain in the Electronics Industry for Supply Chain Management: A Survey", doi: "10.1109/ACCESS.2024.3351370" },
    { venue: "ICCCNT 2024", title: "ScrapeAI: A Multi-Modal Approach to Detect Dark Patterns", doi: "10.1109/ICCCNT61001.2024.10723319" },
    { venue: "ICICCT 2024", title: "A Blockchain Solution to Counterfeiting in the Semiconductor Supply Chain", doi: "10.1007/978-981-97-7710-5_14" },
  ];

  return (
    <section id="publications" style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 3rem" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.14em", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          04 — Research
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
          Peer-reviewed work.
        </h2>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.5rem" }}>
        {pubs.map((p) => (
          <FadeIn key={p.doi}>
            <div style={{ background: "var(--surface)", border: "0.5px solid var(--border)", borderRadius: "6px", padding: "1rem 1.25rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "var(--green)", background: "rgba(99,153,34,0.08)", padding: "3px 8px", borderRadius: "2px", whiteSpace: "nowrap", marginTop: "3px", border: "0.5px solid rgba(99,153,34,0.2)" }}>{p.venue}</span>
              <div>
                <div style={{ fontSize: "14px", color: "var(--text)", fontWeight: 500, lineHeight: 1.4, marginBottom: "3px" }}>{p.title}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text3)" }}>{p.doi}</div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── AWARDS ───────────────────────────────────────────────────────────────────

export function Awards() {
  const awards = [
    { title: "JN Tata Endowment Scholar", org: "Tata Foundation", result: "Top 20 · 2024" },
    { title: "HyperHack Finalist", org: "Hyperledger Foundation (Linux Foundation)", result: "Top 10 · 2024" },
    { title: "Dark Patterns Buster Hackathon", org: "Dept. of Consumer Affairs, Govt. of India", result: "Top 10 Nationwide · 2024" },
    { title: "Best Startup", org: "CIE, PES University", result: "1st of 15 Teams · Dec 2023" },
    { title: "Prof. CNR Rao Merit Scholarship", org: "PES University", result: "Batch Topper (800+ students) · 2021" },
    { title: "Novice Debate Winners", org: "VIVAAD APD, Indraprastha College", result: "2022" },
  ];

  return (
    <section id="awards" style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 3rem" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.14em", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          06 — Recognition
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
          Highlights.
        </h2>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginTop: "2.5rem" }}>
        {awards.map((a) => (
          <FadeIn key={a.title}>
            <div style={{ background: "var(--surface)", border: "0.5px solid var(--border)", borderRadius: "6px", padding: "1rem 1.25rem", transition: "border-color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border2)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
            >
              <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--text)", marginBottom: "4px", lineHeight: 1.4 }}>{a.title}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", marginBottom: "2px" }}>{a.org}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text3)" }}>{a.result}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────

export function Blog() {
  const posts = [
    {
      date: "Coming Soon",
      tags: ["Product", "Blockchain"],
      title: "Why Blockchain Products Keep Failing Users (Even When the Tech Works)",
      excerpt: "Three years building in Web3 taught me that the hardest problem isn't the consensus mechanism — it's the onboarding flow. Here's what most blockchain PMs get wrong.",
    },
    {
      date: "Coming Soon",
      tags: ["Career", "Pivot"],
      title: "From Engineer to PM: The Mental Model Shift Nobody Tells You About",
      excerpt: "Going from \"how do I build this?\" to \"should we build this at all?\" is harder than it sounds. A reflection on my own transition and the questions that changed how I think.",
    },
    {
      date: "Coming Soon",
      tags: ["Data", "Operations"],
      title: "What Mortgage Origination Taught Me About Data-Driven Roadmapping",
      excerpt: "Consulting for Long Run Partners exposed a gap between what ops teams feel is broken and what the data says is broken. They're rarely the same thing.",
    },
  ];

  return (
    <section id="blog" style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 3rem" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.14em", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          07 — Blog
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
          Writing to think.
        </h2>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginTop: "2.5rem" }}>
        {posts.map((p) => (
          <FadeIn key={p.title}>
            <div style={{ background: "var(--surface)", border: "0.5px solid var(--border)", borderRadius: "8px", padding: "1.5rem", transition: "border-color 0.2s", cursor: "pointer" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border2)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text3)", letterSpacing: "0.06em", marginBottom: "0.75rem" }}>{p.date}</div>
              <div>
                {p.tags.map((t) => (
                  <span key={t} style={{ display: "inline-block", fontFamily: "var(--font-mono)", fontSize: "10px", padding: "2px 8px", borderRadius: "2px", background: "var(--bg2)", color: "var(--text3)", border: "0.5px solid var(--border)", marginRight: "4px", marginBottom: "10px" }}>{t}</span>
                ))}
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.3, marginBottom: "0.75rem" }}>{p.title}</div>
              <div style={{ fontSize: "14px", color: "var(--text2)", lineHeight: 1.6, marginBottom: "1rem" }}>{p.excerpt}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.04em" }}>Read more →</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

export function Contact() {
  return (
    <section id="contact" style={{ maxWidth: "700px", margin: "0 auto", padding: "6rem 3rem", textAlign: "center" }}>
      <FadeIn>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--green)", letterSpacing: "0.14em", marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <span style={{ display: "inline-block", width: "16px", height: "1px", background: "var(--green)" }} />
          08 — Contact
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
          Let&apos;s build something
          <br />
          worth using.
        </h2>
        <p style={{ fontSize: "16px", color: "var(--text2)", margin: "1rem 0 2.5rem", lineHeight: 1.7 }}>
          I&apos;m actively looking for PM internship opportunities — especially in fintech, data products, B2B SaaS, or anything at the intersection of deep tech and user impact. If you see a fit, I&apos;d love to talk.
        </p>
        <a
          href="mailto:thanushree.r@columbia.edu"
          style={{ fontFamily: "var(--font-mono)", fontSize: "13px", background: "var(--green)", color: "var(--bg)", border: "none", padding: "12px 28px", borderRadius: "4px", textDecoration: "none", letterSpacing: "0.04em", fontWeight: 500 }}
        >
          Say Hello →
        </a>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "2rem", marginTop: "1.5rem" }}>
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/thanushree-r/" },
            { label: "GitHub", href: "https://github.com/Tanulr" },
            { label: "ORCID", href: "https://orcid.org/0009-0009-1193-2093" },
            { label: "Resume (PDF)", href: "/Thanushree_Resume_PM.pdf" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text3)", textDecoration: "none", letterSpacing: "0.06em", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-mid)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text3)")}
            >
              {l.label}
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer style={{ borderTop: "0.5px solid var(--border)", padding: "1.5rem 3rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text3)" }}>
        Thanushree R · Product Manager
      </span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--text3)", letterSpacing: "0.04em" }}>
        Built with <span style={{ color: "var(--green)" }}>Next.js</span> · Deployed on <span style={{ color: "var(--green)" }}>Vercel</span>
      </span>
    </footer>
  );
}
