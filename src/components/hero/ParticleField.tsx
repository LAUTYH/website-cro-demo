"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import * as THREE from "three";

// Un enjambre, no una nube de polvo: los murciélagos son grandes y con forma, así
// que van muchos menos que las viejas partículas (eran 1100).
const COUNT = 80;
const RADIUS = 13;
/** Opacidad máxima del enjambre. Es atmósfera detrás del retrato, no protagonista. */
const MAX_ALPHA = 0.62;
/** Radio de influencia del puntero, al cuadrado (evita un sqrt por bicho). */
const CURSOR_R2 = 10;

/**
 * PRNG determinístico (mulberry32).
 *
 * Math.random() es impuro y el React Compiler lo rechaza en render. Con semilla
 * fija el enjambre sale idéntico en cada carga, así que un cambio visual siempre
 * es culpa del código y no del azar.
 */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Dibuja una silueta de murciélago centrada en (0,0) en coordenadas normalizadas.
 * `lift` in [-1..1] levanta las puntas de las alas: -1 alas abajo, +1 alas arriba.
 * Con dos frames (abajo/arriba) el shader alterna y simula el aleteo.
 */
function drawBat(ctx: CanvasRenderingContext2D, lift: number) {
  ctx.beginPath();
  // Cuerpo.
  ctx.ellipse(0, 0.02, 0.085, 0.24, 0, 0, Math.PI * 2);
  // Orejas.
  ctx.moveTo(-0.075, -0.2);
  ctx.lineTo(-0.04, -0.4);
  ctx.lineTo(-0.005, -0.19);
  ctx.moveTo(0.075, -0.2);
  ctx.lineTo(0.04, -0.4);
  ctx.lineTo(0.005, -0.19);

  // Alas (derecha, y luego espejada).
  for (const s of [1, -1]) {
    const tipY = -0.08 - 0.34 * lift;
    ctx.moveTo(s * 0.05, -0.1);
    ctx.quadraticCurveTo(s * 0.5, -0.42 - 0.22 * lift, s * 0.98, tipY);
    // Borde inferior festoneado: los "dedos" de la membrana.
    ctx.quadraticCurveTo(s * 0.86, 0.06, s * 0.7, -0.04 - 0.18 * lift);
    ctx.quadraticCurveTo(s * 0.58, 0.17, s * 0.44, -0.02 - 0.14 * lift);
    ctx.quadraticCurveTo(s * 0.32, 0.2, s * 0.2, 0.04 - 0.1 * lift);
    ctx.quadraticCurveTo(s * 0.12, 0.18, s * 0.05, 0.14);
    ctx.closePath();
  }
  ctx.fill();
}

/** Atlas de 2 frames (alas abajo | alas arriba) en blanco sobre transparente. */
function makeBatTexture() {
  const F = 128; // lado de cada frame
  const cv = document.createElement("canvas");
  cv.width = F * 2;
  cv.height = F;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";

  const lifts = [-0.9, 0.9];
  for (let f = 0; f < 2; f++) {
    ctx.save();
    // Centro del frame; el bicho ocupa ~0.9 del semilado.
    ctx.translate(F * f + F / 2, F / 2);
    ctx.scale(F * 0.5 * 0.92, F * 0.5 * 0.92);
    drawBat(ctx, lifts[f]);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

interface ParticleFieldProps {
  /** false = prefers-reduced-motion: un frame fijo, sin aleteo ni deriva. */
  motion: boolean;
}

export function ParticleField({ motion }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const scroll = useRef(0);
  /** Lo tensa GSAP en la entrada: el enjambre converge y aparece. */
  const intro = useRef({ spread: motion ? 1.8 : 1, alpha: motion ? 0 : MAX_ALPHA });

  const { viewport } = useThree();

  const texture = useMemo(() => makeBatTexture(), []);

  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uColor: { value: new THREE.Color("#9aa0ad") },
      uAccent: { value: new THREE.Color("#e50914") },
      uOpacity: { value: motion ? 0 : MAX_ALPHA },
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [texture, motion],
  );

  const { positions, sizes, base, seeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const seeds = new Float32Array(COUNT);

    const rand = mulberry32(0x43524f);

    for (let i = 0; i < COUNT; i++) {
      // Disco achatado y ancho: raíz cuadrada para densidad uniforme.
      const r = Math.sqrt(rand()) * RADIUS;
      const theta = rand() * Math.PI * 2;

      positions[i * 3] = Math.cos(theta) * r * 1.25;
      positions[i * 3 + 1] = Math.sin(theta) * r * 0.62;
      positions[i * 3 + 2] = (rand() - 0.7) * 8;

      // Tamaños variados: unos pocos cerca y grandes, la mayoría chicos y lejos.
      sizes[i] = rand() * rand() * 2.6 + 0.9;
      seeds[i] = rand();
    }

    return { positions, sizes, base: positions.slice(), seeds };
  }, []);

  useGSAP(() => {
    if (!motion) return;
    const tl = gsap.timeline({ delay: 0.15 });
    tl.to(intro.current, { spread: 1, duration: 2.8, ease: "power3.out" }).to(
      intro.current,
      { alpha: MAX_ALPHA, duration: 1.6, ease: "power2.out" },
      0,
    );
    return () => {
      tl.kill();
    };
  }, [motion]);

  useEffect(() => {
    if (!motion) return;
    const onScroll = () => {
      scroll.current = Math.min(window.scrollY / window.innerHeight, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [motion]);

  useFrame((state) => {
    const points = pointsRef.current;
    const mat = materialRef.current;
    if (!points || !mat) return;

    // Se muta a través del ref, no del objeto memoizado (regla de inmutabilidad
    // del React Compiler): son las mismas uniforms, pero por otra referencia.
    mat.uniforms.uOpacity.value = intro.current.alpha;
    mat.uniforms.uPixelRatio.value = Math.min(state.gl.getPixelRatio(), 1.75);

    // Con reduced-motion: posiciones base, sin aleteo (uTime queda en 0).
    if (!motion) return;

    const t = state.clock.elapsedTime;
    mat.uniforms.uTime.value = t;

    const attr = points.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    const mx = (state.pointer.x * viewport.width) / 2;
    const my = (state.pointer.y * viewport.height) / 2;

    const spread = intro.current.spread;
    // Al scrollear el enjambre se abre y se va hacia atrás.
    const burst = 1 + scroll.current * 1.6;
    const depth = scroll.current * -8;

    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      const s = seeds[i];

      // Deriva lenta con un poco de aleteo vertical: parecen volar, no flotar.
      let x = (base[ix] * spread + Math.sin(t * 0.28 + s * 6.28) * 0.6) * burst;
      let y = (base[ix + 1] * spread + Math.sin(t * 1.6 + s * 5.13) * 0.22) * burst;
      const z = base[ix + 2] + Math.sin(t * 0.2 + s * 4.1) * 0.6 + depth;

      // Repulsión del puntero, con caída suave: espantás a los murciélagos.
      const dx = x - mx;
      const dy = y - my;
      const d2 = dx * dx + dy * dy;
      if (d2 < CURSOR_R2 && d2 > 0.0001) {
        const f = (1 - d2 / CURSOR_R2) ** 2 * 2.2;
        x += dx * f;
        y += dy * f;
      }

      arr[ix] = x;
      arr[ix + 1] = y;
      arr[ix + 2] = z;
    }

    attr.needsUpdate = true;
    points.rotation.z = Math.sin(t * 0.04) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
      />
    </points>
  );
}

const VERTEX = /* glsl */ `
  attribute float size;
  attribute float seed;
  uniform float uPixelRatio;
  varying float vSeed;

  void main() {
    vSeed = seed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // Atenuación por distancia: los de atrás salen más chicos.
    gl_PointSize = size * uPixelRatio * (240.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  uniform float uTime;
  varying float vSeed;

  void main() {
    // Aleteo: alterna entre los dos frames del atlas a un ritmo propio de cada bicho.
    float flap = step(0.5, fract(uTime * (2.5 + vSeed * 3.5) + vSeed * 10.0));
    // gl_PointCoord tiene el origen arriba: invierto Y para que las orejas apunten arriba.
    vec2 uv = vec2(gl_PointCoord.x * 0.5 + flap * 0.5, 1.0 - gl_PointCoord.y);
    vec4 tex = texture2D(uMap, uv);
    if (tex.a < 0.15) discard;

    // Unos pocos en color de acento para que el enjambre "prenda".
    vec3 col = mix(uColor, uAccent, step(0.9, vSeed));
    gl_FragColor = vec4(col, tex.a * uOpacity);
  }
`;
