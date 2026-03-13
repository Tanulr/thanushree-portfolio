import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const syne = Syne({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Thanushree R — Product Manager",
  description:
    "CS engineer turned product thinker. Columbia MS&E. HPE, blockchain research, IEEE publications. Seeking PM internships in fintech and data products.",
  openGraph: {
    title: "Thanushree R — Product Manager",
    description:
      "CS engineer turned product thinker. Columbia MS&E. Seeking PM internships.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmMono.variable} ${dmSans.variable} ${syne.variable} bg-[#0a0f07] text-[#e8f0d8] font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
