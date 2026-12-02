import About from "@/components/About";
import Events from "@/components/Events";
import Hero from "@/components/Hero";
import Moments from "@/components/Moments";
import Releases from "@/components/Releases";
import StageWindow from "@/components/StageWindow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Releases />
      <StageWindow />
      <Events />
      <Moments />
      <About />
    </>
  );
}
