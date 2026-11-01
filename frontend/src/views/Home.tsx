import { About } from "@/components/sections/About";
import { AmlMlops } from "@/components/sections/AmlMlops";
import { AnimeRecommender } from "@/components/sections/AnimeRecommender";
import { BlogPlatform } from "@/components/sections/BlogPlatform";
import { Architecture } from "@/components/sections/Architecture";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { HoloAR } from "@/components/sections/HoloAR";
import { Projects } from "@/components/sections/Projects";
import { Showcase } from "@/components/sections/Showcase";
import { Skills } from "@/components/sections/Skills";
import { StockNova } from "@/components/sections/StockNova";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <AmlMlops />
      <HoloAR />
      <AnimeRecommender />
      <StockNova />
      <BlogPlatform />
      <Architecture />
      <Certifications />
      <Education />
      <Contact />
    </>
  );
}
