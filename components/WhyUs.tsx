"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  WHY US — image paths & layout
 * ═══════════════════════════════════════════════════════════════════
 *
 *  CENTER CIRCLE → lib/assets.ts → assetPaths.whyUs.centerCircle
 *    Circle size: `h-[420px] w-[420px]`
 *    Border:      `border-[28px]`
 *    Image:       `fill object-cover object-center`
 *
 *  SIDE REASON CARDS (desktop):
 *    Vertical position: `positionClass` top-[8%] | top-[38%] | top-[68%]
 *    Icon circle:       `h-[80px] w-[80px]` lg:`h-[100px] w-[100px]`
 *    Text card:         `max-w-[210px]`
 *
 *  MOBILE: stacked grid — no position classes
 * ═══════════════════════════════════════════════════════════════════
 */

type WhyUsReasonKey =
  | "trustedExperience"
  | "quality"
  | "expertTeam"
  | "sustainable"
  | "savings"
  | "support";

const reasonIconClasses = "h-[80px] w-[80px] lg:h-[100px] lg:w-[100px]";

type WhyUsReason = {
  title: string;
  desc: string;
  icon: string;
  imageKey: WhyUsReasonKey;
  iconSizeClass?: string;
  positionClass: string;
};

const leftReasons: WhyUsReason[] = [
  {
    title: "Trusted Experience",
    desc: "Years of Experience in delivering high quality of solar solutions across diverse sectors.",
    imageKey: "trustedExperience",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[45px] lg:w-[45px]",
    icon: "🏅",
    positionClass: "top-[8%]",
  },
  {
    title: "Quality You Can Rely",
    desc: "We use premium components and follow strict quality standards for long lasting performance.",
    imageKey: "quality",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[45px] lg:w-[45px]",
    icon: "🛡️",
    positionClass: "top-[38%]",
  },
  {
    title: "Expert Team",
    desc: "Our skilled professionals ensures seamless execution from design to installation and support.",
    imageKey: "expertTeam",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[45px] lg:w-[45px]",
    icon: "👥",
    positionClass: "top-[68%]",
  },
];

const rightReasons: WhyUsReason[] = [
  {
    title: "Sustainable Solutions",
    desc: "We are committed to a greener planet by providing clean , renewable and sustainable energy solutions.",
    imageKey: "sustainable",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[50px] lg:w-[50px]",
    icon: "🌍",
    positionClass: "top-[8%]",
  },
  {
    title: "Better Savings",
    desc: "Our systems are designed to maximize energy savings and deliver excellent return on investment.",
    imageKey: "savings",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[45px] lg:w-[45px]",
    icon: "💰",
    positionClass: "top-[38%]",
  },
  {
    title: "End to End Support",
    desc: "From Consultation to after-sales services , we are with you at every step of your solar journey.",
    imageKey: "support",
    iconSizeClass: "h-[28px] w-[28px] lg:h-[45px] lg:w-[45px]",
    icon: "🎧",
    positionClass: "top-[68%]",
  },
];

function ReasonItem({
  title,
  desc,
  icon,
  imageSrc,
  iconSizeClass,
  side,
  delay,
}: {
  title: string;
  desc: string;
  icon: string;
  imageSrc?: string;
  iconSizeClass?: string;
  side: "left" | "right";
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`flex items-center gap-4 ${
        side === "right" ? "flex-row-reverse text-right" : ""
      }`}
    >
      <div className={`relative flex ${reasonIconClasses} shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-blue shadow-lg`}>
        {imageSrc ? (
          <div className={`relative ${iconSizeClass ?? "h-7 w-7 lg:h-8 lg:w-8"}`}>
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-white">
            {icon}
          </div>
        )}
      </div>
      <div
        className={`max-w-60 rounded-2xl bg-white p-4 shadow-card ${
          side === "left" ? "rounded-tl-sm" : "rounded-tr-sm"
        }`}
      >
        <h3 className="font-abhaya text-[14px] text-brand-blue">{title}</h3>
        <div
          className={`my-1.5 h-0.5 w-10 bg-brand-green ${
            side === "right" ? "ml-auto" : ""
          }`}
        />
        <p className="font-afacad text-[11px] leading-snug text-black/70">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyUs() {
  const [centerImageOk, setCenterImageOk] = useState(false);
  const centerImageSrc = images.whyUs.centerCircle;

  return (
    <section id="why-us" className="relative overflow-hidden py-16 lg:py-14.25">
      <div className="absolute inset-0 z-0">
        <Image
          src={images.whyUs.background}
          alt="Why us background"
          fill
          className="object-cover opacity: 20"
          unoptimized
        />
      </div>

      <div className="relative mx-auto max-w-360 px-6 lg:px-4">
        <SectionHeading
          label="WHY US"
          lineSrc={images.products.line}
          title="Why Choose Suryashakti Energies ?"
          subtitle="Delivering Reliable Solar Solutions with Trust , Quality and Innovation"
        />

        {/* Desktop radial layout */}
        <div className="relative mx-auto hidden min-h-155 max-w-300 lg:block">
          {/* Center circle — replace /images/why-us-center.png with your upload */}
          <div className="absolute left-1/2 top-1/2 z-10 h-105 w-105 -translate-x-1/2 -translate-y-1/2">
            <div className="relative h-full w-full overflow-hidden rounded-full border-24 border-brand-green/40 shadow-[0_0_80px_rgba(22,190,48,0.28)]">
              <div className="absolute inset-0 rounded-full bg-brand-blue/10" />
              <div className="relative h-full w-full overflow-hidden rounded-full bg-brand-blue/10">
                {centerImageSrc ? (
                  <Image
                    src={centerImageSrc}
                    alt="Suryashakti Energies"
                    fill
                    className={`object-cover transition-opacity ${centerImageOk ? "opacity-100" : "opacity-0"}`}
                    onLoad={() => setCenterImageOk(true)}
                    onError={() => setCenterImageOk(false)}
                    unoptimized
                  />
                ) : null}
                {(!centerImageSrc || !centerImageOk) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-4">
                      <p className="font-abhaya text-[28px] text-brand-navy">
                        Suryashakti
                      </p>
                      <p className="font-abhaya text-[22px] text-brand-green">
                        Energies
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Left column — 3 pointers toward center */}
          <div className="absolute left-0 top-0 h-full w-85">
            {leftReasons.map((reason, i) => (
              <div
                key={reason.title}
                className={`absolute left-0 w-full -translate-y-1/2 ${reason.positionClass}`}
              >
                <ReasonItem
                  title={reason.title}
                  desc={reason.desc}
                  icon={reason.icon}
                  imageSrc={images.whyUs[reason.imageKey as keyof typeof images.whyUs]}
                  iconSizeClass={reason.iconSizeClass}
                  side="left"
                  delay={i * 0.1}
                />
              </div>
            ))}
          </div>

          {/* Right column — 3 pointers toward center */}
          <div className="absolute right-0 top-0 h-full w-85">
            {rightReasons.map((reason, i) => (
              <div
                key={reason.title}
                className={`absolute right-0 w-full -translate-y-1/2 ${reason.positionClass}`}
              >
                <ReasonItem
                  title={reason.title}
                  desc={reason.desc}
                  icon={reason.icon}
                  imageSrc={images.whyUs[reason.imageKey as keyof typeof images.whyUs]}
                  iconSizeClass={reason.iconSizeClass}
                  side="right"
                  delay={0.3 + i * 0.1}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile stacked layout */}
        <div className="grid grid-cols-1 gap-6 lg:hidden">
          {[...leftReasons, ...rightReasons].map((reason, i) => (
            <ReasonItem
              key={reason.title}
              title={reason.title}
              desc={reason.desc}
              icon={reason.icon}
              imageSrc={images.whyUs[reason.imageKey as keyof typeof images.whyUs]}
              iconSizeClass={reason.iconSizeClass}
              side="left"
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
