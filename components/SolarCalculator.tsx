"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SpringButton from "@/components/SpringButton";
import { images } from "@/lib/assets";
import {
  calculateSolarSavings,
  formatIndianCurrency,
  sliderFillPercent,
  type PropertyType,
} from "@/lib/solarCalculator";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SOLAR CALCULATOR — image paths & layout controls
 * ═══════════════════════════════════════════════════════════════════
 *
 *  IMAGE PATHS → lib/assets.ts → assetPaths.calculator
 *
 *  SECTION BACKGROUND
 *    Wrapper: `opacity-20` | Image: `fill object-cover object-center`
 *
 *  INPUT ROW ICONS (wallet, houseIcon, location, roof, protect)
 *    Box:  `h-[61px] w-[62px]`
 *    Icon: `width={40}` `height={41}` (change per icon)
 *
 *  PROPERTY TYPE BUTTON ICONS
 *    homeSmall: width={13} | building: width={16}
 *
 *  RESULT HEADER — house illustration (top-right)
 *    Box:  `h-[157px] w-[231px]` (search "Header house")
 *    Image: `object-contain object-right-top`
 *
 *  METRIC ICONS (4 tiles)
 *    Circle: `h-[46px] w-[46px]` | Icon: `width={30} height={30}`
 *
 *  CHART
 *    Height: svg `h-[220px]` | Padding: chart.pad in useMemo
 *    Great Investment card: `lg:w-[168px]` `p-4`
 *
 *  SLIDERS — fill color via globals.css `.calc-slider` + --slider-fill
 * ═══════════════════════════════════════════════════════════════════
 */

const INDIAN_STATES = [
  "Maharashtra",
  "Gujarat",
  "Rajasthan",
  "Madhya Pradesh",
  "Karnataka",
  "Tamil Nadu",
  "Uttar Pradesh",
  "Delhi",
  "Punjab",
  "Kerala",
  "West Bengal",
  "Andhra Pradesh",
  "Telangana",
];

export default function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(4500);
  const [propertyType, setPropertyType] = useState<PropertyType>("home");
  const [state, setState] = useState("Maharashtra");
  const [roofArea, setRoofArea] = useState(800);

  const result = useMemo(
    () =>
      calculateSolarSavings({
        monthlyBill,
        propertyType,
        state,
        roofArea,
      }),
    [monthlyBill, propertyType, state, roofArea],
  );

  const maxProjection = Math.max(
    ...result.projectionData.map((d) => d.cumulative),
    1,
  );

  const chart = useMemo(() => {
    const width = 420;
    const height = 220;
    const pad = { top: 20, right: 16, bottom: 36, left: 58 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const lastIndex = Math.max(result.projectionData.length - 1, 1);

    const points = result.projectionData.map((d, i) => ({
      x: pad.left + (i / lastIndex) * plotW,
      y: pad.top + plotH - (d.cumulative / maxProjection) * plotH,
      year: d.year,
      cumulative: d.cumulative,
    }));

    const linePath = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");

    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
      ratio,
      value: Math.round(maxProjection * ratio),
      y: pad.top + plotH - ratio * plotH,
    }));

    return { width, height, pad, plotW, plotH, points, linePath, areaPath, yTicks };
  }, [result.projectionData, maxProjection]);

  const yearsAfterPayback =
    Math.round(Math.max(0, 25 - result.paybackYears) * 10) / 10;

  const billFill = sliderFillPercent(monthlyBill, 500, 20000);
  const roofFill = sliderFillPercent(roofArea, 100, 5000);

  const billSliderRef = useRef<HTMLInputElement>(null);
  const roofSliderRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    billSliderRef.current?.style.setProperty("--slider-fill", `${billFill}%`);
  }, [billFill]);

  useEffect(() => {
    roofSliderRef.current?.style.setProperty("--slider-fill", `${roofFill}%`);
  }, [roofFill]);

  return (
    <section id="calculator" className="relative overflow-hidden py-16 lg:py-14.25">
      {/* Section bg — opacity-20, object-cover */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src={images.calculator.back}
          alt=""
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="relative mx-auto max-w-360 px-6 lg:px-23.5">
        <SectionHeading
          label="SOLAR CALCULATOR"
          lineSrc={images.calculator.line}
          title={
            <>
              Calculate your{" "}
              <span className="text-brand-green">Solar Savings</span> in 30
              seconds !
            </>
          }
          subtitle="Get an estimate of your savings , system size and environmental impacts in just a few clicks."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[556px_1fr] lg:gap-8">
          {/* Left - Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[20px] bg-[rgba(174,255,227,0.28)] border border-brand-green/10 p-6 shadow-card backdrop-blur-[5px] lg:p-5.5"
          >
            <h3 className="font-abhaya text-[30px] text-brand-blue">
              Tell Us About Your Energy Usage
            </h3>
            <p className="mt-2 font-afacad text-[15px] text-black/80">
              Adjust the options below to see your potential savings
            </p>

            {/* Monthly Bill */}
            <div className="mt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-15.25 w-15.5 shrink-0 items-center justify-center rounded-[5px] bg-brand-blue">
                  <Image
                    src={images.calculator.wallet}
                    alt=""
                    width={40}
                    height={41}
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-abhaya text-[25px] text-brand-blue">
                      Monthly Electricity Bill
                    </p>
                    <span className="text-[9px] text-black">i</span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-afacad text-[30px] font-bold text-brand-green">
                      ₹{formatIndianCurrency(monthlyBill)}
                    </span>
                    <span className="font-afacad text-[16px] text-brand-blue">
                      / month
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative mt-6 px-1">
                <input
                  ref={billSliderRef}
                  type="range"
                  min={500}
                  max={20000}
                  step={100}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  aria-label="Monthly electricity bill in rupees"
                  className="calc-slider w-full"
                />
                <div className="mt-2 flex justify-between font-afacad text-[13px] text-black/80">
                  <span>₹500</span>
                  <span>₹20,000</span>
                </div>
                <div className="mt-2 inline-block rounded-[5px] bg-[rgba(217,217,217,0.5)] px-3 py-1 font-afacad text-[12px] text-black/80">
                  Most Users : ₹2000 - ₹5000
                </div>
              </div>
            </div>

            {/* Property Type */}
            <div className="mt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-15.25 w-15.5 shrink-0 items-center justify-center rounded-[5px] bg-brand-blue">
                  <Image
                    src={images.calculator.houseIcon}
                    alt=""
                    width={58}
                    height={58}
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <p className="font-abhaya text-[25px] text-brand-blue">
                    Property Type
                  </p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <SpringButton
                      type="button"
                      onClick={() => setPropertyType("home")}
                      className={`flex h-9.5 w-full items-center justify-center gap-2 rounded-[5px] border border-black/40 font-afacad text-[12px] sm:w-37 ${
                        propertyType === "home"
                          ? "bg-white"
                          : "bg-transparent"
                      }`}
                    >
                      <Image
                        src={images.calculator.homeSmall}
                        alt=""
                        width={13}
                        height={13}
                        unoptimized
                      />
                      Home
                    </SpringButton>
                    <SpringButton
                      type="button"
                      onClick={() => setPropertyType("commercial")}
                      className={`flex h-9.5 w-full items-center justify-center gap-2 rounded-[5px] border border-black/40 font-afacad text-[12px] sm:w-37 ${
                        propertyType === "commercial"
                          ? "bg-white"
                          : "bg-transparent"
                      }`}
                    >
                      <Image
                        src={images.calculator.building}
                        alt=""
                        width={16}
                        height={16}
                        unoptimized
                      />
                      Commercial
                    </SpringButton>
                  </div>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="mt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-15.25 w-15.5 shrink-0 items-center justify-center rounded-[5px] bg-brand-blue">
                  <Image
                    src={images.calculator.location}
                    alt=""
                    width={39}
                    height={39}
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <p className="font-abhaya text-[25px] text-brand-blue">
                    Location
                  </p>
                  <div className="relative mt-3">
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      aria-label="Select your state"
                      className="h-8.5 w-full max-w-66.75 appearance-none rounded-[10px] bg-white px-4 font-abhaya text-[15px] text-black/74"
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <Image
                      src={images.calculator.chevron}
                      alt=""
                      width={22}
                      height={22}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Roof Area */}
            <div className="mt-8">
              <div className="flex items-start gap-4">
                <div className="flex h-15.25 w-15.5 shrink-0 items-center justify-center rounded-[5px] bg-brand-blue">
                  <Image
                    src={images.calculator.roof}
                    alt=""
                    width={39}
                    height={39}
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <p className="font-abhaya text-[25px] text-brand-blue">
                    Available Roof Area
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-afacad text-[20px] font-bold text-brand-green">
                      {roofArea}
                    </span>
                    <span className="font-afacad text-[20px] font-bold text-brand-green">
                      sq.ft
                    </span>
                  </div>
                  <div className="relative mt-4">
                    <input
                      ref={roofSliderRef}
                      type="range"
                      min={100}
                      max={5000}
                      step={50}
                      value={roofArea}
                      onChange={(e) => setRoofArea(Number(e.target.value))}
                      aria-label="Available roof area in square feet"
                      className="calc-slider w-full"
                    />
                    <div className="mt-2 flex justify-between font-afacad text-[13px] text-black/80">
                      <span>100 sq.ft</span>
                      <span>5000 sq.ft</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-[10px] bg-[rgba(22,190,48,0.18)] px-4 py-3">
              <Image
                src={images.calculator.protect}
                alt=""
                width={23}
                height={23}
                unoptimized
              />
              <p className="font-afacad text-[10px] text-black/80">
                Our calculator uses real solar data and government subsidy
                information to provide accurate estimates.
              </p>
            </div>
          </motion.div>

          {/* Right - Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {/* Header card — house image box: h-[157px] w-[231px] */}
            <div className="relative overflow-visible rounded-t-[20px] shadow-[0px_4px_10px_0px_#0d0dff]">
              <div className="calc-results-header relative flex items-center gap-3 px-6 py-5">
                <div className="relative flex h-9.5 w-9.5 items-center justify-center rounded-full bg-white/10">
                  <Image
                    src={images.calculator.thunder}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                  />
                </div>
                <h3 className="relative z-20 font-abhaya text-[20px] text-white">
                  Your Solar Savings Estimate
                </h3>
              </div>
              <div className="relative rounded-b-[10px] bg-[#fffdf9] px-6 py-5 shadow-card flex items-center justify-between gap-2 sm:block">
                <div className="flex-1">
                  <p className="font-afacad text-[17px] text-black/80">
                    You can save
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-afacad text-[35px] font-bold text-brand-green">
                      ₹{formatIndianCurrency(result.yearlySavings)}
                    </span>
                    <span className="font-afacad text-[12px] text-brand-blue">
                      / year
                    </span>
                  </div>
                  <p className="mt-1 font-afacad text-[12px] text-brand-blue">
                    This is equal to ₹
                    {formatIndianCurrency(result.monthlySavings)} per month !
                  </p>
                </div>
                
                {/* Mobile-only image container: sits entirely in the vertical length of the white rectangle */}
                <div className="relative w-28 h-24 shrink-0 pointer-events-none sm:hidden">
                  <Image
                    src={images.calculator.house}
                    alt=""
                    fill
                    className="object-contain object-right"
                    unoptimized
                  />
                </div>
              </div>

              {/* Desktop/Tablet-only image container: overlaps header and white box */}
              <div className="hidden sm:block absolute right-4 -top-16 sm:h-90 sm:w-80 lg:right-6 lg:-top-16.25 lg:h-89.25 lg:w-82.75 pointer-events-none z-30">
                <Image
                  src={images.calculator.house}
                  alt=""
                  fill
                  className="object-contain object-top-right"
                  unoptimized
                />
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-0 rounded-[10px] bg-[#fffdf9] shadow-card lg:grid-cols-4">
              {[
                {
                  icon: images.calculator.solarPanel,
                  label: "Recommended System Size",
                  value: `${result.systemSizeKw} kW`,
                  sub: "On - Grid System",
                },
                {
                  icon: images.calculator.money,
                  label: "25 years savings",
                  value: `₹${formatIndianCurrency(result.total25YearSavings)}`,
                  sub: "Total Estimated Savings",
                },
                {
                  icon: images.calculator.leaf,
                  label: "CO2 Reduction",
                  value: `${result.co2ReductionTons}`,
                  sub: "Tons per year",
                },
                {
                  icon: images.calculator.lightning,
                  label: "Payback Period",
                  value: `${result.paybackYears}`,
                  sub: "Years",
                },
              ].map((metric, i) => (
                <div
                  key={metric.label}
                  className={`flex flex-col items-center px-4 py-5 text-center ${
                    i < 3 ? "border-r border-black/10" : ""
                  }`}
                >
                  <div className="mb-2 flex h-11.5 w-11.5 items-center justify-center rounded-full bg-brand-blue/5">
                    <Image
                      src={metric.icon}
                      alt=""
                      width={30}
                      height={30}
                      unoptimized
                    />
                  </div>
                  <p className="font-afacad text-[12px] text-brand-blue">
                    {metric.label}
                  </p>
                  <p className="font-afacad text-[22px] font-bold text-brand-blue">
                    {metric.value}
                  </p>
                  <p className="font-afacad text-[12px] text-brand-blue">
                    {metric.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart — updates when sliders change; icon sizes via width/height on Image below */}
            <div className="rounded-[10px] bg-[#fffdf9] p-5 shadow-card sm:p-6">
              <div className="mb-1 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-brand-green" />
                <p className="font-afacad text-[12px] text-brand-blue">
                  Cumulative Savings
                </p>
              </div>
              <h4 className="font-abhaya text-[22px] text-brand-blue sm:text-[25px]">
                25 Years Savings Projection
              </h4>

              <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-5">
                <div className="relative min-h-55 flex-1">
                  <svg
                    viewBox={`0 0 ${chart.width} ${chart.height}`}
                    className="h-55 w-full"
                    role="img"
                    aria-label="25 year cumulative solar savings projection"
                  >
                    {chart.yTicks.map((tick) => (
                      <g key={tick.ratio}>
                        <line
                          x1={chart.pad.left}
                          y1={tick.y}
                          x2={chart.width - chart.pad.right}
                          y2={tick.y}
                          stroke="#e8e8e8"
                          strokeWidth="1"
                        />
                        <text
                          x={chart.pad.left - 8}
                          y={tick.y + 4}
                          textAnchor="end"
                          className="chart-svg-label fill-[#666] text-[9px]"
                        >
                          {tick.value >= 100000
                            ? `₹${(tick.value / 100000).toFixed(1)}L`
                            : `₹${formatIndianCurrency(tick.value)}`}
                        </text>
                      </g>
                    ))}

                    <motion.path
                      d={chart.areaPath}
                      fill="url(#savingsGradient)"
                      initial={false}
                      animate={{ d: chart.areaPath }}
                      transition={{ type: "spring", stiffness: 90, damping: 22 }}
                    />

                    <motion.path
                      d={chart.linePath}
                      fill="none"
                      stroke="#16be30"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={{ d: chart.linePath }}
                      transition={{ type: "spring", stiffness: 90, damping: 22 }}
                    />

                    {chart.points.map((p) => (
                      <motion.circle
                        key={p.year}
                        cx={p.x}
                        cy={p.y}
                        r="5"
                        fill="#16be30"
                        stroke="#fff"
                        strokeWidth="2"
                        initial={false}
                        animate={{ cx: p.x, cy: p.y }}
                        transition={{ type: "spring", stiffness: 90, damping: 22 }}
                      />
                    ))}

                    {chart.points.map((p) => (
                      <text
                        key={`year-${p.year}`}
                        x={p.x}
                        y={chart.height - 10}
                        textAnchor="middle"
                        className="chart-svg-label fill-brand-blue text-[9px]"
                      >
                        Y{p.year}
                      </text>
                    ))}

                    <defs>
                      <linearGradient
                        id="savingsGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#16be30" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#16be30" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="flex shrink-0 flex-col justify-center rounded-[10px] bg-[rgba(22,190,48,0.15)] p-4 lg:w-42">
                  <p className="font-afacad text-[14px] font-semibold leading-snug text-[#0c6619]">
                    Great Investment !
                  </p>
                  <p className="mt-2 font-afacad text-[10px] leading-relaxed text-black/80">
                    You break even in{" "}
                    <span className="font-semibold text-[#0c6619]">
                      {result.paybackYears} years
                    </span>{" "}
                    and enjoy pure savings for the next{" "}
                    <span className="font-semibold text-[#0c6619]">
                      {yearsAfterPayback} years
                    </span>
                    !
                  </p>
                  <p className="mt-3 border-t border-brand-green/20 pt-3 font-afacad text-[10px] text-brand-blue">
                    Total 25-yr savings:{" "}
                    <span className="font-bold text-brand-green">
                      ₹{formatIndianCurrency(result.total25YearSavings)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
