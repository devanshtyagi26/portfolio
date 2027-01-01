import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Projects from "@/components/portfolio/Projects";
import Research from "@/components/portfolio/Research";
import Experience from "@/components/portfolio/Experience";
import Skills from "@/components/portfolio/Skills";
import Education from "@/components/portfolio/Education";
import Contact from "@/components/portfolio/Contact";

function Portfolio() {
  return (
    <main className="relative z-10 min-h-screen overflow-hidden bg-background/80 text-foreground antialiased">
      {/* <Nav /> */}
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}

export default Portfolio;
