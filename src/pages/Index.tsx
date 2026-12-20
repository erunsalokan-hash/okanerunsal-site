import Hero from "../components/Hero";
import SelectedWorks from "../components/SelectedWorks";
import About from "../components/About";
import Filmography from "../components/Filmography";
import AiWorks from "../components/AiWorks";
import StoryFirst from "../components/StoryFirst";
import Frames from "../components/Frames";
import Contact from "../components/Contact";
import Consult from "../components/Consult";

export default function Index({ ready }: { ready: boolean }) {
  return (
    <main>
      <Hero ready={ready} />
      <SelectedWorks />
      <Filmography />
      <StoryFirst />
      <AiWorks />
      <Consult />
      <About />
      <Frames />
      <Contact />
    </main>
  );
}
