import { HeroIntro } from "@/components/HeroIntro";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Novedades } from "@/components/sections/Novedades";
import { Shows } from "@/components/sections/Shows";
import { NuevosLanzamientos } from "@/components/sections/NuevosLanzamientos";
import { Music } from "@/components/sections/Music";
import { Barderos } from "@/components/sections/Barderos";
import { Press } from "@/components/sections/Press";
import { Photos } from "@/components/sections/Photos";
import { TuFoto } from "@/components/sections/TuFoto";
import { Shop } from "@/components/sections/Shop";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <HeroIntro />
      <AnnouncementBar />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Novedades />
        <Shows />
        <NuevosLanzamientos />
        <Music />
        <Barderos />
        <Press />
        <Photos />
        <TuFoto />
        <Shop />
      </main>
      <Footer />
    </>
  );
}
