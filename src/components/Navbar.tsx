"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Grape, Home, Info, Menu, Sprout, X } from "lucide-react";
import { FARM_INFO } from "@/data/farmData";

const LINK_ICONS = {
  top: Home,
  about: Info,
  vineyard: Sprout,
  grapes: Grape,
} as const;

const NAVBAR_OFFSET = 88;
const ACTIVE_LINE_Y = 160;

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const targetScrollRef = useRef<{ id: string; top: number; expires: number } | null>(
    null
  );

  useEffect(() => {
    const getSections = () =>
      FARM_INFO.navLinks
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

    const updateActiveFromScroll = () => {
      const pending = targetScrollRef.current;
      if (pending) {
        if (
          Math.abs(window.scrollY - pending.top) <= 12 ||
          Date.now() > pending.expires
        ) {
          targetScrollRef.current = null;
        } else {
          return;
        }
      }

      const sections = getSections();
      if (sections.length === 0) return;

      if (window.scrollY <= 40) {
        setActiveId("top");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(FARM_INFO.navLinks[FARM_INFO.navLinks.length - 1].id);
        return;
      }

      let current = FARM_INFO.navLinks[0].id;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= ACTIVE_LINE_Y) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    const handleHashChange = () => {
      const hashId = window.location.hash.replace("#", "");
      if (FARM_INFO.navLinks.some((item) => item.id === hashId)) {
        setActiveId(hashId);
      }
    };

    const handleScrollEnd = () => {
      if (targetScrollRef.current) {
        targetScrollRef.current = null;
        updateActiveFromScroll();
      }
    };

    const initialHash = window.location.hash.replace("#", "");
    if (FARM_INFO.navLinks.some((item) => item.id === initialHash)) {
      setActiveId(initialHash);
    } else {
      updateActiveFromScroll();
    }
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd);
    window.addEventListener("resize", updateActiveFromScroll, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("resize", updateActiveFromScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileOpen(false);

    let targetTop = 0;
    if (id !== "top") {
      const el = document.getElementById(id);
      if (el) {
        targetTop = Math.max(
          0,
          Math.round(el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET)
        );
      }
    }

    targetScrollRef.current = {
      id,
      top: targetTop,
      expires: Date.now() + 1400,
    };

    window.history.replaceState(null, "", href);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const currentItem =
    FARM_INFO.navLinks.find((item) => item.id === activeId) ??
    FARM_INFO.navLinks[0];
  const CurrentIcon =
    LINK_ICONS[currentItem.id as keyof typeof LINK_ICONS] ?? Home;

  return (
    <header className="fixed left-1/2 top-3 z-40 w-[calc(100vw-1.5rem)] max-w-fit -translate-x-1/2 sm:top-4">
      {/* Desktop Segmented Dark Glass Pill Track */}
      <nav
        aria-label="Primary Navigation"
        className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/55 p-1 shadow-xl backdrop-blur-md md:flex"
      >
        {FARM_INFO.navLinks.map((item) => {
          const Icon =
            LINK_ICONS[item.id as keyof typeof LINK_ICONS] ?? Home;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={(e) => handleLinkClick(e, item.id, item.href)}
              className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-1.5 text-sm transition-all duration-200 ${
                isActive
                  ? "font-bold text-white"
                  : "font-semibold text-white/90 hover:text-white"
              }`}
            >
              <Icon
                className="h-3.5 w-3.5 text-white/85"
                aria-hidden="true"
              />
              <span
                className={
                  isActive
                    ? "underline decoration-2 underline-offset-4"
                    : "group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
                }
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Responsive Floating Pill & Clean Pill Menu */}
      <div className="flex w-full flex-col items-center md:hidden">
        <div className="flex w-full min-w-[230px] max-w-[340px] items-center justify-between gap-4 rounded-full border border-white/15 bg-black/65 py-1.5 pl-4 pr-1.5 text-white shadow-xl backdrop-blur-md">
          <span className="inline-flex items-center gap-2 text-xs font-semibold">
            <CurrentIcon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            <span>{currentItem.label}</span>
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#800020] text-white"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="mt-2 flex w-full max-w-[340px] flex-wrap items-center justify-center gap-2"
          >
            {FARM_INFO.navLinks.map((item) => {
              const Icon =
                LINK_ICONS[item.id as keyof typeof LINK_ICONS] ?? Home;
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleLinkClick(e, item.id, item.href)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-black/80 px-4 py-2 text-xs shadow-lg backdrop-blur-md transition ${
                    isActive
                      ? "font-bold text-white"
                      : "font-semibold text-white/90 hover:text-white"
                  }`}
                >
                  <Icon
                    className="h-3.5 w-3.5 text-white/85"
                    aria-hidden="true"
                  />
                  <span
                    className={
                      isActive
                        ? "underline decoration-2 underline-offset-4"
                        : undefined
                    }
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
