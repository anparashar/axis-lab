import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Publications from "./components/Publications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Faculty from "./components/Faculty";
import Stats from "./components/Stats";
import Events from "./components/Events";
function App() {
  return (
    <div className="bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <Stats/>
      <About />
      <Research />
      <Publications />
      <Projects />
      <Faculty />
      <Events />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;