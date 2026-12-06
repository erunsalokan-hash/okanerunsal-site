import Hero from "../components/Hero";
import SelectedWorks from "../components/SelectedWorks";
import About from "../components/About";
import Filmography from "../components/Filmography";
import Frames from "../components/Frames";
import Stats from "../components/Stats";
import Contact from "../components/Contact";

export default function Index({ ready }: { ready: boolean }) {
  return (
    <main>
      <Hero ready={ready} />
      <SelectedWorks />
      <About />
      <Filmography />
      <Frames />
      <Stats />
      <Contact />
    </main>
  );
}
