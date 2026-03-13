import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import {
  CaseStudies,
  Publications,
  Awards,
  Blog,
  Contact,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <hr className="section-divider" />
        <About />
        <hr className="section-divider" />
        <Experience />
        <hr className="section-divider" />
        <Projects />
        <hr className="section-divider" />
        <Publications />
        <hr className="section-divider" />
        <CaseStudies />
        <hr className="section-divider" />
        <Awards />
        <hr className="section-divider" />
        <Blog />
        <hr className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
