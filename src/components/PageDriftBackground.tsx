"use client";

import { useEffect, useState } from "react";
import DriftWall, { type DriftWallItem } from "@/components/reactbits/DriftWall";
import { FARM_GRAPES } from "@/data/farmData";

const WALL_ITEMS: DriftWallItem[] = [
  ...FARM_GRAPES.map((grape) => ({
    image: grape.image,
    title: grape.name,
  })),
  { image: "/images/body-1.jpg", title: "Green Vineyard Clusters" },
  { image: "/images/body-2.jpg", title: "Ripening Clusters" },
  { image: "/images/body-3.jpg", title: "Harvest Vines" },
  { image: "/images/hero.jpg", title: "Sunlit Grapes" },
];

export default function PageDriftBackground() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {mounted && (
        <DriftWall
          items={WALL_ITEMS}
          columns={isMobile ? 3 : 6}
          tileWidth={isMobile ? 140 : 210}
          tileHeight={isMobile ? 105 : 150}
          gap={isMobile ? 12 : 18}
          radius={12}
          tilt={14}
          turn={-12}
          speed={24}
          variance={0.4}
          parallax={isMobile ? 0.15 : 0.35}
          dim={0.55}
          fade={0.35}
          overlayColor="#000000"
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
    </div>
  );
}
