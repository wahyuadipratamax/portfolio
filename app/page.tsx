import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SignalBar from "@/components/sections/SignalBar";
import Principles from "@/components/sections/Principles";
import SelectedWork from "@/components/sections/SelectedWork";
import Impact from "@/components/sections/Impact";
import Currently from "@/components/sections/Currently";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <SignalBar />
        <Principles />
        <SelectedWork />
        <Impact />
        <Currently />
        <Contact />
      </main>
      <Footer />
    </>
  );
}