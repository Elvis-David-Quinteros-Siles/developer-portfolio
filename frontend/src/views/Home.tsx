import { StickyCta } from "@/components/layout/StickyCta";
import { About } from "@/components/sections/About";
import { Architecture } from "@/components/sections/Architecture";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Lab } from "@/components/sections/Lab";
import { Projects } from "@/components/sections/Projects";
import { BootIntro } from "@/features/live-system/BootIntro";
import { SystemTour } from "@/features/live-system/SystemTour";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Writing } from "@/components/sections/Writing";

/**
 * Orden de la portada pensado para quien decide (efecto de posición serial):
 * primero lo más convincente (trayectoria y proyectos en producción), luego
 * las demos y una llamada a la acción en el pico de interés; el detalle
 * (stack, arquitectura, historia, credenciales) después; los artículos como
 * prueba de criterio justo antes del contacto, que va al final.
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
      <Lab />
      <CtaBand />
      <Skills />
      <Architecture />
      <About />
      <Credentials />
      <Writing />
      <Contact />
      <StickyCta />
    </>
  );
}
