import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroScroll from "./components/sections/HeroScroll";
import ThreeScene from "./components/sections/ThreeScene";
import SpaceMorph from "./components/sections/SpaceMorph";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Contact from "./components/sections/Contact";
import SocialProof from "./components/sections/SocialProof";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen text-white">
      <Navbar />
      
      <HeroScroll />
      <ThreeScene />
      <SpaceMorph />
      <Projects />
      <About />
      <Services />
      <SocialProof />
      <Contact />
      
      <Footer />
    </main>
  );
}
