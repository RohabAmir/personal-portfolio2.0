
import AIEcosystem from "@/components/AIEcosystem";
import Approaches from "@/components/Approaches";
import Certifications from "@/components/Certifications";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import FeaturedProject from "@/components/FeaturedProject";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import ProfessionalExperience from "@/components/ProfessionalExperience";
import RecentProjects from "@/components/RecentProjects";
import TechStack from "@/components/TechStack";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { navItems } from "@/data";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  return (
    <main className="relative bg-[#F3F3F3] dark:bg-black-100 bg-dot-black/[0.08] dark:bg-dot-white/[0.15] flex justify-center items-center flex-col mx-auto sm:px-10 px-5 overflow-clip transition-colors duration-300">
      <FloatingNav navItems={navItems}/>
      <div className="relative -mx-5  w-[calc(100%+2.5rem)] sm:-mx-10 sm:w-[calc(100%+5rem)]">
        <Hero/>
        <Grid/>
      </div>
      <div className="max-w-7xl w-full">
        <Reveal><FeaturedProject/></Reveal>
        <Reveal><RecentProjects/></Reveal>
        <Reveal><ProfessionalExperience/></Reveal>
        <Reveal><AIEcosystem/></Reveal>
        <Reveal><Experience/></Reveal>
        <Reveal><Clients/></Reveal>
        <Reveal><Certifications/></Reveal>
        <Reveal><TechStack /></Reveal>
        <Reveal><Approaches/></Reveal>
        <Reveal><Contact/></Reveal>
      </div>
      <div className="relative -mx-5 w-[calc(100%+2.5rem)] sm:-mx-10 sm:w-[calc(100%+5rem)]">
        <Footer />
      </div>
    </main>
  );
}