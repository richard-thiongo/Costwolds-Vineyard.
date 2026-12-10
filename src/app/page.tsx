import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import GrapeCatalog from "@/components/GrapeCatalog";
import Navbar from "@/components/Navbar";
import PageDriftBackground from "@/components/PageDriftBackground";
import Reveal from "@/components/Reveal";
import ShinyText from "@/components/reactbits/ShinyText";
import { FARM_INFO, FARM_SHOWCASES } from "@/data/farmData";

export default function Home() {
  return (
    <div className="relative min-h-screen text-white">
      <PageDriftBackground />
      <Navbar />

      <main className="relative z-10">
        {/* Hero: Borderless Crest, Costwolds Name, and Italic Slogan */}
        <section
          id="top"
          className="mx-auto flex min-h-[64vh] max-w-7xl items-center justify-center px-4 pb-12 pt-24 sm:min-h-[70vh] sm:px-6 sm:pb-16 sm:pt-32 lg:px-8"
        >
          <div className="w-full max-w-2xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white p-2.5 shadow-xl sm:h-28 sm:w-28 sm:p-3">
              <Image
                src="/android-chrome-512x512.png"
                alt={`${FARM_INFO.name} Crest`}
                width={112}
                height={112}
                preload={true}
                className="h-full w-full object-contain"
              />
            </div>

            <h1 className="mt-5 font-serif text-5xl font-bold leading-none tracking-tight sm:mt-6 sm:text-6xl lg:text-7xl">
              <ShinyText
                text={FARM_INFO.name}
                color="#ffffff"
                shineColor="#d6e8ff"
                speed={3.2}
                delay={0.8}
              />
            </h1>

            <div
              className="mx-auto mt-5 flex w-24 items-center justify-center gap-2 sm:mt-6"
              aria-hidden="true"
            >
              <span className="h-0.5 flex-1 bg-[#800020]" />
              <span className="h-0.5 flex-1 bg-[#208000]" />
              <span className="h-0.5 flex-1 bg-[#002080]" />
            </div>

            <p className="mt-5 font-serif text-lg italic tracking-wide text-white/95 sm:mt-6 sm:text-2xl">
              {FARM_INFO.slogan}
            </p>
          </div>
        </section>

        {/* About Costwolds: Responsive Two-Column Editorial Split */}
        <section
          id="about"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="border-t border-white/15 py-10 sm:py-16 lg:py-20">
            <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-14">
              <Reveal
                direction="left"
                className="border-l-2 border-[#800020] pl-4 sm:pl-6 lg:col-span-5 lg:border-l-0 lg:pl-0"
              >
                <h2 className="font-serif text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {FARM_INFO.aboutSection.title}
                </h2>
                <div
                  className="mt-5 hidden h-0.5 w-16 bg-[#800020] lg:block"
                  aria-hidden="true"
                />
              </Reveal>

              <Reveal
                direction="right"
                delay={120}
                className="lg:col-span-7 lg:border-l lg:border-white/20 lg:pl-10"
              >
                <p className="font-serif text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
                  {FARM_INFO.aboutSection.description}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* The Farm: Responsive Mobile Stack & Desktop Alternating 3:2 Staggered Layout */}
        <section
          id="vineyard"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="border-t border-white/15 py-10 sm:py-16 lg:py-20">
            <Reveal direction="up" className="mb-8 max-w-2xl sm:mb-12 lg:mb-16">
              <h2 className="font-serif text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {FARM_INFO.vineyardSection.title}
              </h2>
              <div className="mt-4 h-0.5 w-16 bg-[#208000] sm:mt-5" aria-hidden="true" />
            </Reveal>

            <div className="space-y-12 sm:space-y-16 lg:space-y-24">
              {FARM_SHOWCASES.map((item, idx) => {
                const reverse = idx % 2 === 1;
                const accentBar = reverse ? "bg-[#002080]" : "bg-[#208000]";
                const mobileBorder = reverse
                  ? "border-[#002080]"
                  : "border-[#208000]";

                return (
                  <article
                    key={item.id}
                    className="grid items-center gap-6 border-b border-white/10 pb-10 text-white last:border-b-0 last:pb-0 sm:gap-8 lg:grid-cols-12 lg:gap-14 lg:border-b-0 lg:pb-0"
                  >
                    {/* Image always stacks first on mobile, alternates on desktop */}
                    <Reveal
                      direction={reverse ? "right" : "left"}
                      className={`order-1 lg:col-span-7 ${
                        reverse ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="group relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
                        <div
                          aria-hidden="true"
                          className={`absolute bottom-0 left-2.5 right-0 top-2.5 sm:left-3.5 sm:top-3.5 ${
                            reverse ? "bg-[#002080]/45" : "bg-[#208000]/45"
                          }`}
                        />
                        <div className="relative border border-white/25 bg-white/10 p-2 shadow-2xl backdrop-blur-xs sm:p-3">
                          <div className="relative aspect-[3/2] w-full overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-black/10"
                            />
                          </div>
                        </div>
                      </div>
                    </Reveal>

                    {/* Text sits below image on mobile with vertical color rail, alternates on desktop */}
                    <Reveal
                      direction={reverse ? "left" : "right"}
                      delay={140}
                      className={`order-2 flex flex-col justify-center border-l-2 pl-4 sm:pl-6 lg:col-span-5 lg:border-l-0 lg:pl-0 ${mobileBorder} ${
                        reverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div
                        className={`mb-5 hidden h-0.5 w-12 lg:block ${accentBar}`}
                        aria-hidden="true"
                      />
                      <h3 className="font-serif text-xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 font-serif text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
                        {item.summary}
                      </p>
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Grapes: All 7 Farm Varieties */}
        <section
          id="grapes"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-14 pt-6 sm:px-6 sm:pb-20 lg:px-8"
        >
          <Reveal direction="up" className="mb-4 text-center sm:mb-10 sm:text-left">
            <h2 className="font-serif text-2xl font-bold text-white sm:text-4xl lg:text-5xl">
              {FARM_INFO.grapesSection.title}
            </h2>
          </Reveal>

          <Reveal direction="zoom" delay={120}>
            <GrapeCatalog />
          </Reveal>
        </section>
      </main>

      {/* Transparent Responsive Footer with Hero Crest & Contact Details */}
      <footer className="relative z-10 border-t border-white/15 text-white">
        <Reveal direction="up">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:flex-row lg:px-8">
            <a
              href="#top"
              aria-label="Back to top"
              className="flex items-center gap-4"
            >
              <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md sm:h-20 sm:w-20 sm:p-2.5">
                <Image
                  src="/android-chrome-512x512.png"
                  alt={`${FARM_INFO.name} Crest`}
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {FARM_INFO.name}
              </span>
            </a>

            <div className="grid w-full max-w-xl gap-3.5 text-xs text-white/95 sm:grid-cols-2 sm:gap-4 sm:text-sm lg:w-auto lg:max-w-none lg:gap-x-10">
              <a
                href={`tel:${FARM_INFO.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2.5 transition hover:text-white hover:underline sm:justify-start"
              >
                <Phone className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{FARM_INFO.contact.phone}</span>
              </a>

              <a
                href={`mailto:${FARM_INFO.contact.email}`}
                className="inline-flex items-center justify-center gap-2.5 break-all transition hover:text-white hover:underline sm:justify-start"
              >
                <Mail className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{FARM_INFO.contact.email}</span>
              </a>

              <span className="inline-flex items-center justify-center gap-2.5 text-center sm:justify-start sm:text-left">
                <MapPin className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{FARM_INFO.contact.location}</span>
              </span>

              <span className="inline-flex items-center justify-center gap-2.5 text-center sm:justify-start sm:text-left">
                <Clock className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{FARM_INFO.contact.hours}</span>
              </span>
            </div>
          </div>

          <div className="border-t border-white/15 py-4 text-center text-xs text-white/75">
            {FARM_INFO.contact.copyright}
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
