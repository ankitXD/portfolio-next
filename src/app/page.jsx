import HeroSection from "@/sections/HeroSection";
import Projects from "@/sections/Projects";
import AboutMe from "@/sections/AboutMe";
import GetInTouch from "@/sections/GetInTouch";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Projects />
      <AboutMe />
      <GetInTouch />
    </div>
  );
}
