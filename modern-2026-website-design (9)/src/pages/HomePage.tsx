import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Stats from "../components/Stats";
import Clients from "../components/Clients";
import TestimonialsNews from "../components/TestimonialsNews";
import CTA from "../components/CTA";
import { useReveal } from "../hooks/useReveal";

export default function HomePage() {
  useReveal();
  const location = useLocation();

  // Si llegan con un hash (ej. /#contacto), hace scroll a esa sección
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Clients />
      <TestimonialsNews />
      <CTA />
    </>
  );
}
