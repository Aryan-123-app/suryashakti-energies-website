"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SpringLink from "@/components/SpringLink";
import SpringButton from "@/components/SpringButton";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  HERO — image paths & layout (lib/assets.ts → assetPaths.hero)
 * ═══════════════════════════════════════════════════════════════════
 *
 *  BACKGROUNDS: waterHeaterBg | solarPvBg | streetLightBg
 *  CARD THUMBS: solarWaterHeater | solarPv | streetLightCard (or reuse bg)
 *
 *  BG Image:     `fill object-cover object-center` | darken `bg-black/40`
 *  Section:      `min-h-[803px]`
 *  Card thumb:   box `h-[72px] w-[74px]` | Image `object-cover object-center`
 *  Cards row:    `lg:absolute lg:bottom-[20px] lg:right-[89px]`
 * ═══════════════════════════════════════════════════════════════════
 */
const heroSlides = [
  {
    id: "water-heater",
    cardTitle: "Experience the power of Solar Water Heaters",
    cardImage: images.hero.waterHeaterBg,
    background: images.hero.waterHeaterBg,
    headline:
      "Smarter Heating, Greener Living with Advanced Solar Water Heating Solutions for Everyday Comfort.",
    description:
      "Our high-efficiency solar water heating systems harness the power of the sun to deliver consistent, cost-effective hot water for homes and businesses—reducing electricity dependence, lowering utility bills, and ensuring reliable performance with eco-friendly technology.",
  },
  {
    id: "pv-systems",
    cardTitle: "Experience the power of Solar PV Systems",
    cardImage: images.hero.solarPvBg,
    background: images.hero.solarPvBg,
    headline:
      "Power Your Future with High-Efficiency Solar PV Systems for Homes and Businesses.",
    description:
      "Generate your own clean electricity and achieve energy independence with our high-efficient solar power systems—designed for maximum output, long-term savings, and a sustainable tomorrow powered by the sun.",
  },
  {
    id: "street-lights",
    cardTitle: "Experience the power of Solar Street Lights",
    cardImage: images.hero.streetLightBg,
    background: images.hero.streetLightBg,
    headline:
      "Brighter Streets, Safer Communities with Smart Solar Street Lighting Solutions.",
    description:
      "Smart, reliable and autonomous lighting solutions for safer streets and communities—zero electricity bills, automatic dusk-to-dawn operation, and eco-friendly illumination that works even during power outages.",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide];

  return (
    <section id="home" className="relative min-h-200.75 w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* BG: local file → lib/assets.ts streetLightBg (spaces in filename are OK) */}
          <Image
            src={slide.background}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
            unoptimized
          />
          {images.hero.overlay ? (
            <Image
              src={images.hero.overlay}
              alt=""
              fill
              className="object-cover"
              unoptimized
            />
          ) : null}
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative mx-auto flex min-h-200.75 max-w-360 flex-col px-6 pb-30 pt-28 lg:px-22.25 lg:pb-25 lg:pt-45">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="max-w-197.75"
          >
            <h1 className="font-abhaya text-[32px] leading-tight text-[#e9d5ae] text-shadow-hero sm:text-[40px] lg:text-[50px]">
              {slide.headline}
            </h1>

            <div className="relative mt-8 max-w-223.75 lg:mt-10">
              <div className="absolute inset-0 rounded-[20px] bg-[rgba(255,238,238,0.2)] blur-[25px]" />
              <p className="relative font-afacad text-[15px] leading-normal text-[#d9d9d9] text-shadow-hero lg:text-[17px]">
                {slide.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:mt-11.25">
              <SpringLink
                href="#contact"
                className="group relative flex h-11 w-full max-w-74.75 items-center justify-center overflow-hidden rounded-[15px] border-2 border-[#d9d9d9] shadow-[0px_4px_20px_0px_rgba(174,255,227,0.21)]"
              >
                <div className="absolute inset-0 bg-linear-to-r from-brand-blue to-accent-blue" />
                <span className="relative z-10 flex w-full items-center justify-center gap-3 px-4 text-white transition-all duration-500 ease-out group-hover:justify-between">
                  <span className="flex-1 text-center font-abhaya text-[18px] group-hover:text-left">
                    Get your Solar Quotation
                  </span>
                  <span className="flex shrink-0 items-center opacity-0 transition-opacity duration-2000 ease-out group-hover:opacity-100">
                    <Image
                      src={images.hero.ctaIcon}
                      alt=""
                      width={20}
                      height={20}
                      className="object-contain"
                      unoptimized
                    />
                  </span>
                </span>
              </SpringLink>
              <SpringLink
                href="#products"
                className="group flex h-11 w-full max-w-74.75 items-center justify-center rounded-[20px] bg-[rgba(0,255,38,0.2)] font-abhaya text-[18px] text-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
              >
                <span className="relative z-10 flex w-full items-center justify-center gap-3 px-4 transition-all duration-2000 ease-out group-hover:justify-between">
                  <span className="flex-1 text-center group-hover:text-left">
                    Explore More
                  </span>
                  <span className="flex shrink-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 text-white">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-white">
                      <path d="M12 16.5l-7-7 1.4-1.4L12 13.7l5.6-5.6L19 9.5z" />
                    </svg>
                  </span>
                </span>
              </SpringLink>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom selector cards — position via lg:bottom / lg:right on this wrapper */}
        <div className="mt-auto flex flex-col items-stretch gap-3 pt-10 sm:flex-row sm:flex-wrap sm:justify-end lg:absolute lg:bottom-25 lg:right-4.75 lg:pt-0">
          {heroSlides.map((item, index) => {
            const isActive = activeSlide === index;
            return (
              <SpringButton
                key={item.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-pressed={isActive}
                className={`relative flex h-20.5 w-full shrink-0 items-stretch overflow-hidden rounded-[15px] border-2 text-left backdrop-blur-sm transition-colors sm:w-50.25 ${
                  isActive
                    ? "border-accent-green bg-white/20"
                    : "border-[#d9d9d9]/40 bg-white/10 hover:bg-white/15"
                }`}
              >
                {/* Thumb box size: h-[72px] w-[74px] — Image object-cover for crop */}
                <div className="relative m-1.25 h-18 w-18.5 shrink-0 overflow-hidden rounded-[10px] border-2 border-accent-green">
                  {item.cardImage ? (
                    <Image
                      src={item.cardImage}
                      alt=""
                      fill
                      sizes="74px"
                      className="object-cover object-center"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white/10 font-afacad text-[8px] text-white/50">
                      Add image
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between py-2.5 pr-3">
                  <p className="font-abhaya text-[11px] leading-tight text-white">
                    {item.cardTitle}
                  </p>
                  <div className="flex items-center">
                    <span className="inline-flex h-3.25 items-center rounded-[20px] bg-brand-blue px-3 font-abhaya text-[10px] leading-none text-white">
                      Get Started
                    </span>
                  </div>
                </div>
              </SpringButton>
            );
          })}
        </div>
      </div>
    </section>
  );
}
