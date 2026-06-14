"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SpringButton from "@/components/SpringButton";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  PRODUCTS — customize each card image (size / position / alignment)
 * ═══════════════════════════════════════════════════════════════════
 *
 *  IMAGE FILES → lib/assets.ts → assetPaths.products
 *    rooftop      → pvSol
 *    water-heater → swh
 *    street-lights / domestic-lights → streetLight
 *    inverter     → inverterImg
 *
 *  PER-CARD LAYOUT → edit `imageLayout` on each item in `products[]` below:
 *
 *    boxClass   — wrapper div around the product photo
 *      • Size:     h-[180px] w-full max-w-[257px]
 *      • Position: mt-6 mx-auto | mt-0 ml-auto mr-4 | absolute right-4 top-4
 *      • Align:    mx-auto (center) | ml-0 mr-auto (left) | ml-auto mr-0 (right)
 *
 *    imageClass — Next/Image with fill (crop inside the box)
 *      • Fit:      object-contain | object-cover | object-fill
 *      • Align:    object-center | object-top | object-bottom | object-left | object-right
 *      • Scale:    scale-90 | scale-110 (optional)
 *
 *  CARD / GRID (shared for all cards unless you add col-span per card):
 *    • Grid columns:  search "Product cards grid" → grid-cols-*
 *    • Card height:   h-[456px] on <motion.article>
 *    • Text block:    px-5 text-center → change to text-left + items-start
 *
 *  FILTER TAB ICONS → width={26} height={26} in filter buttons
 *  SECTION BG → opacity-50 + object-cover on section background Image
 * ═══════════════════════════════════════════════════════════════════
 */

type ProductFilter =
  | "all"
  | "rooftop"
  | "water-heater"
  | "street-lights"
  | "domestic-lights"
  | "cooker"
  | "inverter";

/** Tailwind classes for this card's product image only */
interface ProductImageLayout {
  /** Outer box: size + position on the card (default: centered, 180px tall) */
  boxClass?: string;
  /** Image crop/alignment inside the box (default: object-contain) */
  imageClass?: string;
}

interface Product {
  id: ProductFilter;
  title: string;
  titleLine2?: string;
  subtitle: string;
  feature1: { label: string; value: string; icon: string };
  feature2: { label: string; value: string; icon: string };
  image: string;
  /** Edit per product — see comment block at top of file */
  imageLayout?: ProductImageLayout;
}

const filters: { id: ProductFilter; label: string; icon?: string }[] = [
  { id: "all", label: "All Products" },
  { id: "rooftop", label: "Rooftop PV Panel", icon: images.products.solarPanel },
  {
    id: "water-heater",
    label: "Water Heater",
    icon: images.products.waterHeater,
  },
  {
    id: "street-lights",
    label: "Street Lights",
    icon: images.products.streetLamp,
  },
  { id: "inverter", label: "Inverter", icon: images.products.inverter },
];

const products: Product[] = [
  {
    id: "rooftop",
    title: "Solar Rooftop",
    titleLine2: "PV Panel",
    subtitle: "Generate Clean Energy from your Rooftop",
    feature1: {
      label: "High Efficiency",
      value: "upto 20-22%",
      icon: images.products.thunder,
    },
    feature2: {
      label: "Long Warranty",
      value: "25 Years",
      icon: images.products.warranty,
    },
    image: images.products.pvSol,
    imageLayout: {
      // boxClass: "relative mx-auto mt-6 h-[180px] w-full max-w-[257px]",
      // imageClass: "object-contain object-center",
      boxClass: "relative mx-auto mt-6 h-[200px] w-full max-w-[307px]",
      imageClass: "object-fill object-center",
    },
  },
  {
    id: "water-heater",
    title: "Solar",
    titleLine2: "Water Heater",
    subtitle: "Hot Water Powered by Sun",
    feature1: {
      label: "Capacity",
      value: "100-300 LPD",
      icon: images.products.capacity,
    },
    feature2: {
      label: "Saves upto",
      value: "70% Electricity",
      icon: images.products.solarEnergy,
    },
    image: images.products.swh,
    imageLayout: {
      // Example: taller image, aligned to bottom-right
      // boxClass: "relative ml-auto mr-4 mt-4 h-[220px] w-[200px]",
      // imageClass: "object-contain object-bottom object-right",
      boxClass: "relative mx-auto mt-6 h-[200px] w-full max-w-[307px]",
      imageClass: "object-fill object-center",
    },
  },
  {
    id: "street-lights",
    title: "Solar",
    titleLine2: "Street Lights",
    subtitle: "Smart Lighting for safer and brighter streets",
    feature1: {
      label: "Auto",
      value: "On-Off Sensor",
      icon: images.products.sensor,
    },
    feature2: {
      label: "Backup",
      value: "10-12 Hours",
      icon: images.products.backup,
    },
    image: images.products.streetLight,
    imageLayout: {
      boxClass: "relative mx-auto mt-6 h-[180px] w-full max-w-[257px]",
      imageClass: "object-contain object-center",
    },
  },
  {
    id: "domestic-lights",
    title: "Solar",
    titleLine2: "Inverter",
    subtitle: "Efficient power consumption for your home",
    feature1: {
      label: "High Efficiency",
      value: "95-98%",
      icon: images.products.dynamic,
    },
    feature2: {
      label: "Smart",
      value: "Monitoring",
      icon: images.products.monitoring,
    },
    image: images.products.inverterImg,
    imageLayout: {
      boxClass: "relative mx-auto mt-6 h-[200px] w-full max-w-[257px]",
      imageClass: "object-contain object-center",
    },
  },
  {
    id: "cooker",
    title: "Solar",
    titleLine2: "Cooker",
    subtitle: "Cook with clean solar energy",
    feature1: {
      label: "Zero Fuel",
      value: "Cost Cooking",
      icon: images.products.solarEnergy,
    },
    feature2: {
      label: "Eco",
      value: "Friendly",
      icon: images.products.capacity,
    },
    image: images.products.swh,
    imageLayout: {
      boxClass: "relative mx-auto mt-6 h-[180px] w-full max-w-[257px]",
      imageClass: "object-contain object-center",
    },
  },
  {
    id: "inverter",
    title: "Solar",
    titleLine2: "Inverter",
    subtitle: "Efficient Power Conversion for your Home",
    feature1: {
      label: "High Efficiency",
      value: "95-98%",
      icon: images.products.dynamic,
    },
    feature2: {
      label: "Smart",
      value: "Monitoring",
      icon: images.products.monitoring,
    },
    image: images.products.inverterImg,
    imageLayout: {
      boxClass: "relative mx-auto mt-6 h-[180px] w-full max-w-[257px]",
      imageClass: "object-contain object-center",
    },
  },
];

const trustBadges = [
  {
    title: "Premium Quality",
    subtitle: "Reliable and Certified Products",
    icon: images.products.checkmark,
  },
  {
    title: "Upto 25 Years Warranty",
    subtitle: "Long - Lasting Performance",
    icon: images.products.premium,
  },
  {
    title: "Fast and Safe Delivery",
    subtitle: "Pan - India Delivery",
    icon: images.products.delivery,
  },
  {
    title: "Expert Support",
    subtitle: "24/7 Technical Support",
    icon: images.products.headset,
  },
];

export default function Products() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("all");

  const visibleProducts =
    activeFilter === "all"
      ? products.slice(0, 4)
      : products.filter((p) => p.id === activeFilter);

  return (
    <section id="products" className="relative overflow-hidden py-16 lg:py-14.25">
      {/* Section background — change opacity-50 or object-cover / object-center */}
      <div className="absolute inset-0 opacity-50">
        <Image
          src={images.products.back}
          alt=""
          fill
          className="object-cover object-center"
          unoptimized
        />
      </div>

      <div className="relative mx-auto max-w-360 px-6 lg:px-27.75">
        <SectionHeading
          label="OUR PRODUCTS"
          lineSrc={images.products.line}
          title={
            <>
              Explore Our{" "}
              <span className="text-brand-green">Solar Products</span>
            </>
          }
          subtitle="Smart , efficient and future-ready energy solutions"
        />

        {/* Filter tabs — icon size: width={26} height={26} */}
        <div className="mx-auto mb-8 max-w-307 rounded-[10px] bg-[rgba(0,255,38,0.11)] px-4 py-2 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.48)]">
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8">
            {filters.map((filter) => (
              <SpringButton
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 rounded-[10px] px-4 py-2 font-afacad text-[18px] tracking-[1.44px] transition ${
                  activeFilter === filter.id
                    ? "bg-brand-green text-white"
                    : "text-brand-blue hover:text-brand-green"
                }`}
              >
                {filter.icon && (
                  <Image
                    src={filter.icon}
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                  />
                )}
                {filter.label}
              </SpringButton>
            ))}
          </div>
        </div>

        {/*
          Product cards grid
          • Columns: grid-cols-1 | sm:grid-cols-2 | xl:grid-cols-4
          • Gap:     gap-6
          For bento-style spans add to each card: lg:col-span-2 lg:row-span-2
          and switch parent to: lg:grid-cols-12
        */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {visibleProducts.map((product, i) => {
            const layout = product.imageLayout ?? {};
            const boxClass =
              layout.boxClass ??
              "relative mx-auto mt-6 h-[180px] w-full max-w-[257px]";
            const imageClass =
              layout.imageClass ?? "object-contain object-center";

            return (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              /* Card shell — height h-[456px], padding via inner blocks */
              className="relative h-114 overflow-hidden rounded-[20px] bg-[#f5f5f5] shadow-card"
            >
              {/*
                PRODUCT IMAGE — edit this card in products[].imageLayout
                boxClass  → wrapper size & position
                imageClass → object-contain / object-cover + object-top etc.
              */}
              <div className={boxClass}>
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 257px"
                  className={imageClass}
                  unoptimized
                />
              </div>
              {/* Title block — text-center; use text-left + items-start for left align */}
              <div className="px-5 text-center">
                <h3 className="font-abhaya text-[20px] tracking-[1.6px] text-brand-blue">
                  {product.title}
                  {product.titleLine2 && (
                    <>
                      <br />
                      {product.titleLine2}
                    </>
                  )}
                </h3>
                <p className="mt-2 font-afacad text-[10px] tracking-[0.8px] text-black/33">
                  {product.subtitle}
                </p>
                <div className="mt-4 flex justify-center gap-8">
                  {/* Feature icons — size width={17} height={17} */}
                  <div className="text-left">
                    <div className="mb-1 flex items-center gap-1">
                      <Image
                        src={product.feature1.icon}
                        alt=""
                        width={17}
                        height={17}
                        unoptimized
                      />
                    </div>
                    <p className="font-afacad text-[10px] text-black/66">
                      {product.feature1.label}
                      <br />
                      {product.feature1.value}
                    </p>
                  </div>
                  <div className="text-left">
                    <div className="mb-1 flex items-center gap-1">
                      <Image
                        src={product.feature2.icon}
                        alt=""
                        width={17}
                        height={17}
                        unoptimized
                      />
                    </div>
                    <p className="font-afacad text-[10px] text-black/66">
                      {product.feature2.label}
                      <br />
                      {product.feature2.value}
                    </p>
                  </div>
                </div>
                <SpringButton
                  type="button"
                  className="mx-auto mt-6 flex h-8 w-41 items-center justify-center rounded-[15px] bg-brand-blue font-afacad text-[14px] font-bold tracking-[1.12px] text-white hover:bg-[#16165a]"
                >
                  View Details
                </SpringButton>
              </div>
            </motion.article>
            );
          })}
        </div>

        {/* Trust banner — badge icons width={27} height={27} */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 flex max-w-264.75 flex-wrap items-center justify-between gap-6 rounded-[20px] px-8 py-4"
          style={{
            background:
              "linear-gradient(86deg, rgb(13, 13, 62) 1.57%, rgb(34, 34, 164) 73.8%)",
          }}
        >
          {trustBadges.map((badge) => (
            <div key={badge.title} className="flex items-center gap-3">
              <Image
                src={badge.icon}
                alt=""
                width={27}
                height={27}
                unoptimized
              />
              <div>
                <p className="font-abhaya text-[18px] tracking-[1.44px] text-white">
                  {badge.title}
                </p>
                <p className="font-abhaya text-[12px] text-accent-green">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
