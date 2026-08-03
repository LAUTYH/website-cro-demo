"use client";

import { Canvas } from "@react-three/fiber";
import { ParticleField } from "./ParticleField";

export default function HeroScene({ motion }: { motion: boolean }) {
  return (
    <Canvas
      // Cap de DPR: en pantallas retina renderizar a 3x no aporta nada visible
      // en partículas y cuesta mucho fill rate.
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 55 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      // Sin movimiento no hace falta un render loop: un frame y listo.
      frameloop={motion ? "always" : "demand"}
      style={{ position: "absolute", inset: 0 }}
    >
      <ParticleField motion={motion} />
    </Canvas>
  );
}
