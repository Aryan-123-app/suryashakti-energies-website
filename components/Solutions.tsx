"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SpringLink from "@/components/SpringLink";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SOLUTIONS (bento grid) — per-card image layout
 * ═══════════════════════════════════════════════════════════════════
 *
 *  IMAGE PATHS → lib/assets.ts → assetPaths.solutions
 *
 *  Edit each card below in `solutionImageLayouts`:
 *    boxClass   — wrapper size/position (h-[268px] w-[308px], mx-auto, etc.)
 *    imageClass — object-contain | object-cover + object-top/left/right
 *
 *  BENTO GRID (parent):
 *    `lg:grid-cols-12` | per card `lg:col-span-*` `lg:row-span-2` `lg:min-h-[251px]`
 *
 *  SMALL ICONS (in card headers): width={34} height={34} on each Image
 *  SECTION BG: `fill object-cover opacity-90`
 *  CTA icons: phone width={24}, arrow width={14}
 * ═══════════════════════════════════════════════════════════════════
 */

const solutionImageLayouts = {
  waterHeater: {
    boxClass: "relative mx-auto mt-5 h-[300px] w-[330px] overflow-hidden",
    imageClass: "object-cover object-top",
  },
  pvSol: {
    boxClass: "relative h-[300px] w-[350px] max-w-[350px] overflow-hidden mx-auto lg:mx-0 lg:ml-[-40px]",
    imageClass: "object-contain object-center lg:object-right",
  },
  streetLight: {
    boxClass: "relative h-[320px] w-[320px] shrink-0 mx-auto lg:mx-0",
    imageClass: "object-contain object-center lg:object-top",
  },
  helmetPaper: {
    helmetClass: "object-contain",
    helmetSize: { width: 300, height: 200 },
    paperSize: { width: 120, height: 120 },
  },
  earth: {
    boxClass: "relative h-[260px] w-[260px] shrink-0 mx-auto lg:mx-0",
    imageClass: "object-contain object-center",
  },
  qualityTag: {
    boxClass: "relative h-[220px] w-[220px] shrink-0 mx-auto lg:mx-0",
    imageClass: "object-contain object-center",
  },
} as const;

export default function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden py-16 lg:py-17">
      <div className="absolute inset-0">
        {/* Section bg — opacity-90, object-cover */}
        <Image
          src={images.solutions.back}
          alt=""
          fill
          className="object-cover opacity-90"
          unoptimized
        />
      </div>

      <div className="relative mx-auto max-w-360 px-6 lg:px-22.25">
        <SectionHeading
          label="OUR SOLUTIONS"
          lineSrc={images.solutions.line}
          title={
            <>
              Smart Solutions .{" "}
              <span className="text-brand-green">Powered By the Sun.</span>
            </>
          }
          subtitle="At Suryashakti Energies , we deliver innovative solar solutions that help you save more , live better, and build a sustainable solutions."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Card 1 — Water Heater | lg:col-span-4 lg:row-span-2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="solutions-card-water-heater relative overflow-hidden rounded-[29px] shadow-card lg:col-span-4 lg:row-span-2 lg:min-h-133.75"
          >
            <div className={solutionImageLayouts.waterHeater.boxClass}>
              <Image
                src={images.solutions.waterHeater}
                alt="Solar Water Heater"
                fill
                className={solutionImageLayouts.waterHeater.imageClass}
                unoptimized
              />
            </div>
            <div className="px-5 pb-8 pt-4">
              <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-green/20">
                <span className="text-2xl text-brand-green">💧</span>
              </div>
              <h3 className="font-abhaya text-[25px] text-white">
                Solar Water Heater
              </h3>
              <div className="my-2 h-0.75 w-9.25 bg-brand-green" />
              <p className="font-afacad text-[17px] text-white">
                Heat water naturally with the power of the sun and reduce
                electricity bills upto 70 %.
              </p>
            </div>
          </motion.div>

          {/* Solar PV Systems - wide top */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="relative overflow-hidden rounded-[20px] bg-[#fffdf9] p-6 shadow-card lg:col-span-8 lg:min-h-62.75"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-93.5">
                <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-blue/10">
                  <Image
                    src={images.solutions.solarPanel}
                    alt=""
                    width={34}
                    height={34}
                    unoptimized
                  />
                </div>
                <h3 className="font-abhaya text-[25px] text-brand-blue">
                  Solar PV Systems
                </h3>
                <div className="my-2 h-0.75 w-9.5 bg-brand-green" />
                <p className="font-afacad text-[17px] text-black/74">
                  Generate your own clean electricity and achieve energy
                  independence with our high-efficient solar power systems.
                </p>
              </div>
              <div className={solutionImageLayouts.pvSol.boxClass}>
                <Image
                  src={images.solutions.pvSol}
                  alt="Solar PV"
                  fill
                  className={solutionImageLayouts.pvSol.imageClass}
                  unoptimized
                />
              </div>
            </div>
          </motion.div>

          {/* Street Lights + End to End row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden rounded-[20px] bg-[#fffdf9] p-6 shadow-card lg:col-span-5 lg:min-h-62.75"
          >
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="flex-1">
                <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-blue/10">
                  <Image
                    src={images.solutions.streetLamp}
                    alt=""
                    width={38}
                    height={38}
                    unoptimized
                  />
                </div>
                <h3 className="font-abhaya text-[25px] text-brand-blue">
                  Solar Street Lights
                </h3>
                <div className="my-2 h-0.75 w-9.5 bg-brand-green" />
                <p className="font-afacad text-[17px] text-black/74">
                  Smart , reliable and autonomous lighting solutions for safer
                  streets and communities.
                </p>
              </div>
              <div className={solutionImageLayouts.streetLight.boxClass}>
                <Image
                  src={images.solutions.streetLight}
                  alt="Street Light"
                  fill
                  className={solutionImageLayouts.streetLight.imageClass}
                  unoptimized
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative overflow-hidden rounded-[20px] bg-[#fffdf9] p-6 shadow-card lg:col-span-3 lg:min-h-62.75"
          >
            <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-blue/10">
              <Image
                src={images.solutions.gear}
                alt=""
                width={39}
                height={39}
                unoptimized
              />
            </div>
            <h3 className="font-abhaya text-[22px] text-brand-blue">
              End - To - End Solutions
            </h3>
            <div className="my-2 h-0.75 w-9.5 bg-brand-green" />
            <p className="font-afacad text-[17px] text-black/74">
              From consultation and design to installation and maintainence - we
              have got you covered.
            </p>
            <div className="relative mt-4 flex h-36 lg:h-30 items-end justify-center lg:justify-end gap-2">
              <Image
                src={images.solutions.helmet}
                alt=""
                width={solutionImageLayouts.helmetPaper.helmetSize.width}
                height={solutionImageLayouts.helmetPaper.helmetSize.height}
                className={solutionImageLayouts.helmetPaper.helmetClass}
                unoptimized
              />
            </div>
          </motion.div>

          {/* Bottom row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-[20px] bg-[#fffdf9] p-6 shadow-card lg:col-span-7 lg:min-h-62.75"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex-1">
                <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-blue/10">
                  <Image
                    src={images.solutions.leaf}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                  />
                </div>
                <h3 className="font-abhaya text-[25px] text-brand-blue">
                  Save More , Go Green
                </h3>
                <div className="my-2 h-0.75 w-9.5 bg-brand-green" />
                <p className="font-afacad text-[17px] text-black/74">
                  Lower your carbon footprints and contribute to a cleaner ,
                  greener planet for future generations.
                </p>
              </div>
              <div className={solutionImageLayouts.earth.boxClass}>
                <Image
                  src={images.solutions.earth}
                  alt="Green Earth"
                  fill
                  className={solutionImageLayouts.earth.imageClass}
                  unoptimized
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="relative overflow-hidden rounded-[20px] bg-[#fffdf9] p-6 shadow-card lg:col-span-5 lg:min-h-62.75"
          >
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="flex-1">
                <div className="mb-3 flex h-12.5 w-13 items-center justify-center rounded-full bg-brand-blue/10">
                  <Image
                    src={images.solutions.quality}
                    alt=""
                    width={37}
                    height={37}
                    unoptimized
                  />
                </div>
                <h3 className="font-abhaya text-[25px] text-brand-blue">
                  High Performance & Quality
                </h3>
                <div className="my-2 h-0.75 w-9.5 bg-brand-green" />
                <p className="font-afacad text-[17px] text-black/74">
                  We use premium quality components and advanced technology to
                  ensure maximum performance and durability.
                </p>
              </div>
              <div className={solutionImageLayouts.qualityTag.boxClass}>
                <Image
                  src={images.solutions.qualityTag}
                  alt="Quality"
                  fill
                  className={solutionImageLayouts.qualityTag.imageClass}
                  unoptimized
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-8 overflow-hidden rounded-[20px] bg-linear-to-r from-brand-blue to-accent-blue px-6 py-5 lg:mt-10 lg:flex lg:items-center lg:justify-between lg:px-10 lg:py-6"
        >
          <div className="flex items-start gap-4 lg:items-center">
            <div className="flex h-12.5 w-12.5 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Image
                src={images.solutions.phone}
                alt=""
                width={24}
                height={24}
                unoptimized
              />
            </div>
            <div>
              <h3 className="font-abhaya text-[25px] text-white">
                Ready to Switch to Solar ?
              </h3>
              <p className="font-afacad text-[17px] text-[#e9d5ae]">
                Get a free consultation and customized quotation for your home
                or business today!
              </p>
            </div>
          </div>
          <SpringLink
            href="#contact"
            className="mt-4 inline-flex h-10.75 items-center gap-2 rounded-[20px] bg-white px-6 font-abhaya text-[15px] text-brand-blue lg:mt-0"
          >
            Get a Free Quote
            <Image
              src={images.solutions.arrow}
              alt=""
              width={14}
              height={14}
              unoptimized
            />
          </SpringLink>
        </motion.div>
      </div>
    </section>
  );
}
