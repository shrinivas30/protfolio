import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Analytics from "./components/Analytics";
import Research from "./components/Research";
import Workflow from "./components/Workflow";
import Experience from "./components/Experience";
import Explore from "./components/Explore";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink font-body antialiased">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Analytics />
        <Research />
        <Workflow />
        <Experience />
        <Explore />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
