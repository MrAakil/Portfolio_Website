import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import GitHubShowcase from "@/components/GitHubShowcase";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <GitHubShowcase />
      <Skills />
      <Achievements />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
