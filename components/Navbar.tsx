"use client";

import Link from "next/link";

const navLinks = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#casestudies", label: "case studies" },
  { href: "#blog", label: "blog" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 3rem",
        background: "rgba(10,15,7,0.88)",
        backdropFilter: "blur(12px)",
        borderBottom: "0.5px solid var(--border)",
      }}
    >
      <Link
        href="#hero"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          color: "var(--green)",
          letterSpacing: "0.08em",
          textDecoration: "none",
        }}
      >
        thanushree.r
      </Link>

      <ul style={{ display: "flex", alignItems: "center", gap: "2rem", listStyle: "none" }}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "var(--text2)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--green-mid)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text2)")
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <a
            href="/Thanushree_Resume_PM.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--green)",
              border: "0.5px solid var(--green)",
              padding: "6px 16px",
              borderRadius: "4px",
              textDecoration: "none",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--green)";
              e.currentTarget.style.color = "var(--bg)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--green)";
            }}
          >
            resume.pdf
          </a>
        </li>
      </ul>
    </nav>
  );
}
