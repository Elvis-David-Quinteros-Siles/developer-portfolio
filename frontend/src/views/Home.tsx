import { StickyCta } from "@/components/layout/StickyCta";
import { About } from "@/components/sections/About";
import { AmlMlops } from "@/components/sections/AmlMlops";
import { AnimeRecommender } from "@/components/sections/AnimeRecommender";
import { BlogPlatform } from "@/components/sections/BlogPlatform";
import { Architecture } from "@/components/sections/Architecture";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { LabIntro } from "@/components/sections/LabIntro";
import { HoloAR } from "@/components/sections/HoloAR";
import { Projects } from "@/components/sections/Projects";
import { BootIntro } from "@/features/live-system/BootIntro";
import { SystemTour } from "@/features/live-system/SystemTour";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { StockNova } from "@/components/sections/StockNova";

/**
 * Orden de la portada pensado para quien decide (efecto de posición serial):
 * primero lo más convincente (trayectoria y proyectos en producción), luego
 * las demos y una llamada a la acción en el pico de interés; el detalle
 * (stack, arquitectura, historia, credenciales) después; contacto al final.
 */
export default function Home() {
  return (
    <>
      <BootIntro />
      <Hero />
      <SystemTour />
      <Services />
      <Experience />
      <Projects />
      <LabIntro />
      <AmlMlops />
      <HoloAR />
      <AnimeRecommender />
      <StockNova />
      <BlogPlatform />
      <CtaBand />
      <Skills />
      <Architecture />
      <About />
      <Certifications />
      <Education />
      <Contact />
      <StickyCta />
    </>
  );
}
