"use client";

import { useEffect, useMemo, useState } from "react";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/reactbits/CircularCarousel";
import { FARM_GRAPES } from "@/data/farmData";

export default function GrapeCatalog() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const carouselItems: CircularCarouselItem[] = useMemo(
    () =>
      FARM_GRAPES.map((grape) => ({
        src: grape.image,
        alt: `${grape.name} from Costwolds farm`,
        title: grape.name,
      })),
    []
  );

  const activeGrape = FARM_GRAPES[activeIndex] ?? FARM_GRAPES[0];

  return (
    <div className="text-white">
      {/* React Bits 3D Circular Carousel Stage with Responsive Card Sizing */}
      <div className="h-[320px] w-full sm:h-[420px] lg:h-[460px]">
        {mounted ? (
          <CircularCarousel
            items={carouselItems}
            preset="cylinder"
            intro="rise"
            cardWidth={isMobile ? 165 : 220}
            aspectRatio={1}
            gap={isMobile ? 22 : 36}
            cornerRadius={12}
            autoplay="drift"
            speed={14}
            draggable={true}
            momentum={0.6}
            snap={true}
            pauseOnHover={true}
            focusOnClick={true}
            depthFade={0.55}
            fadeColor="#000000"
            captions={false}
            onChange={(index) => setActiveIndex(index)}
            onItemClick={(_item, index) => setActiveIndex(index)}
          />
        ) : (
          <div className="h-full w-full" aria-hidden="true" />
        )}
      </div>

      {/* Active Grape Statement Synced With Carousel */}
      <div className="px-4 py-6 text-center sm:px-10 sm:py-8">
        <h3 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {activeGrape.name}
        </h3>

        <p className="mx-auto mt-3 max-w-xl font-serif text-sm leading-relaxed text-white/90 sm:text-base">
          {activeGrape.summary}
        </p>

        <p className="mt-4 text-xs font-medium text-white/65">
          Drag or click any grape in the carousel to inspect it
        </p>
      </div>
    </div>
  );
}
