import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Recruitment } from "@/components/Recruitment";
import { JobsBoard } from "@/components/JobsBoard";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Stats />
      <About />
      <Recruitment />
      <JobsBoard />
      <Events />
      <Gallery />
      <Contact />
    </div>
  );
}
