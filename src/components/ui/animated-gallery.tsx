"use client";

import * as React from "react";
import {
  type HTMLMotionProps,
  type MotionValue,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Galería con scroll animado (adaptada de 21st.dev @youcefbnm/animated-scroll-gallery).
 *
 * Cambios respecto del original: sin shadcn/Button/lucide, `cn` local, y los
 * rangos de parallax están pensados para RECORRER columnas altas (no sólo 4
 * imágenes): al scrollear, la grilla "se para" en 3D (rotateX) y después las tres
 * columnas se desplazan a distinta velocidad para mostrar TODAS las fotos.
 */

interface ContainerScrollContextValue {
  scrollYProgress: MotionValue<number>;
}

const ContainerScrollContext = React.createContext<ContainerScrollContextValue | undefined>(
  undefined,
);

function useContainerScrollContext() {
  const ctx = React.useContext(ContainerScrollContext);
  if (!ctx) throw new Error("useContainerScrollContext debe usarse dentro de <ContainerScroll>");
  return ctx;
}

export const ContainerScroll = ({
  children,
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollRef });

  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress }}>
      <div
        ref={scrollRef}
        className={cn("relative", className)}
        style={{ perspective: "1200px", perspectiveOrigin: "center top", ...style }}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  );
};
ContainerScroll.displayName = "ContainerScroll";

export const ContainerSticky = ({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("sticky left-0 top-0 w-full overflow-hidden", className)}
    style={{
      perspective: "1200px",
      perspectiveOrigin: "center top",
      transformStyle: "preserve-3d",
      ...style,
    }}
    {...props}
  />
);
ContainerSticky.displayName = "ContainerSticky";

export const GalleryContainer = ({
  children,
  className,
  style,
  ...props
}: HTMLMotionProps<"div">) => {
  const { scrollYProgress } = useContainerScrollContext();
  // La grilla arranca "acostada" (75°) y se para al frente durante el primer
  // tramo del scroll; además crece un poco.
  const rotateX = useTransform(scrollYProgress, [0, 0.35], [75, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.35], [1.15, 1]);

  return (
    <motion.div
      className={cn("relative grid size-full grid-cols-3 gap-2 md:gap-3", className)}
      style={{ rotateX, scale, transformStyle: "preserve-3d", ...style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
GalleryContainer.displayName = "GalleryContainer";

export const GalleryCol = ({
  className,
  style,
  yRange = ["0%", "-60%"],
  ...props
}: HTMLMotionProps<"div"> & { yRange?: [string, string] }) => {
  const { scrollYProgress } = useContainerScrollContext();
  // Una vez parada la grilla, la columna se desplaza para revelar sus fotos.
  const y = useTransform(scrollYProgress, [0.25, 1], yRange);

  return (
    <motion.div
      className={cn("relative flex w-full flex-col gap-2 md:gap-3", className)}
      style={{ y, ...style }}
      {...props}
    />
  );
};
GalleryCol.displayName = "GalleryCol";
